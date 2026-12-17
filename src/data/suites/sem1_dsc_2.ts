import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dsc_2',
  code: 'DSC 2',
  semester: 1,
  title: 'Greek Philosophy',
  guideWords: 'EIDOS — OUSIA — NOUS',
  orientation: {
    simpleOverview:
      'What makes an action truly good, how can we learn something we do not already know, and what separates an individual thing—like a horse or a human—from its color or size? Greek Philosophy takes us to classical Athens, where Plato and Aristotle turned everyday conversations into the bedrock of Western thought. First, Socrates questions confident experts in Plato’s Euthyphro and chooses moral integrity over prison escape in Crito. Next, in Meno, Plato asks whether virtue can be taught and explores learning as ’recollection.’ Then Aristotle’s Categories builds a crisp map of being, putting concrete individuals first. Finally, De Anima asks how mind and living body fit together.',
    simpleOverviewHi:
      'क्या चीज़ किसी काम को सच में अच्छा बनाती है, जो बात हम बिल्कुल नहीं जानते उसे हम खोजें कैसे, और एक असली घोड़े व उसके सफेद रंग या ऊँचाई में क्या फर्क है? **Greek Philosophy** हमें पुराने एथेंस ले जाती है, जहाँ **Plato** और **Aristotle** ने आम बातचीत को Western philosophy की बुनियाद बना दिया। पहले Socrates **Euthyphro** में पक्के जानकारों की परिभाषाओं की जांच करते हैं और **Crito** में जान बचाने के लिए जेल से भागने के बजाय नैतिक सिद्धांत चुनते हैं। फिर **Meno** पूछता है कि क्या virtue सिखाया जा सकता है और सीखने को ’recollection’ से जोड़ता है, जबकि **Aristotle** अपनी **Categories** में ठोस व्यक्तियों को पहली जगह देते हैं और **De Anima** में mind और living body के जुड़ाव को समझाते हैं।',
    whatIsIt:
      'Greek Philosophy (DSC 2) traces the decisive birth of systematic Western philosophy in Classical Athens through two foundational architects: Plato and Aristotle. Beginning with Socrates on the steps of the Athenian court and in his prison cell (*Euthyphro*, *Crito*), moving into the aporetic and epistemological turning point of the *Meno*, and progressing into Aristotle\'s rigorous ontology (*Categories*) and philosophy of mind (*De Anima* Books II–III), the paper asks four enduring questions: What makes an action or character genuinely good? How is discovery possible if we do not yet know what we seek? What are the fundamental kinds of things that exist? And what is the mind—neither a ghost in a machine nor inert matter, but the living form and rational capacity of an embodied organism?',
    whyItMatters:
      'Every major debate in modern ethics, epistemology, metaphysics, and cognitive science still speaks the conceptual grammar forged in these four texts. Plato\'s *Euthyphro* frames the autonomy of moral value against divine-command voluntarism; *Crito* anchors theories of civil disobedience and tacit political obligation; *Meno* inaugurates internalist rationalism, nativism, and the distinction between true belief and justified knowledge (*epistēmē* vs. *orthē doxa*); Aristotle\'s *Categories* supplies the predication framework underlying formal ontology and analytic metaphysics; and *De Anima* anticipates non-reductive physicalism, functionalism, and the hard problem of how physical organs sustain perceptual and rational intentionality.',
    unitArc:
      'The four units unfold as a single tightly connected dialectical arc. Unit 1 (*Euthyphro*, *Crito*) establishes Socratic methodology—testing claims by *elenchus*, insisting on universal definitions (*eidos*) prior to moral judgment, and submitting conduct to reasoned argument (*logos*). Unit 2 (*Meno*) tests whether that Socratic demand for definition makes inquiry impossible (Meno\'s Paradox), forcing Plato to introduce recollection (*anamnēsis*), geometric hypothesis, and the epistemic tether of *aitias logismos*. Unit 3 (*Categories*) shows Aristotle rejecting transcendent Platonic Forms in favor of concrete individual primary substances (*prōtai ousiai*) classified across a tenfold ontological scheme. Unit 4 (*De Anima* II–III) applies that Aristotelian hylomorphism to living beings, defining soul (*psuchē*) as the first actuality of an organic body while confronting the puzzle of immaterial *nous*.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Vocabulary & Methodological Questions',
        competency:
          'Distinguish examples from universal definitions (*eidos*), recognize Socratic *elenchus* and *aporia*, classify homonymy/synonymy/paronymy, and state Aristotle\'s first-actuality definition of *psuchē*.',
        diagnosticCheck:
          'Can you explain why "prosecuting one\'s father" fails as a definition of piety and why a sleeping person still possesses soul?',
      },
      {
        tier: 'Intermediate',
        focus: 'Core Textual Arguments & Conceptual Architecture',
        competency:
          'Reconstruct the *Euthyphro* gods-disagreement refutation, the *Crito* tacit-contract case, the slave-boy geometry proof in *Meno*, the fourfold ontological square in *Categories* 2, and perception as receiving form without matter.',
        diagnosticCheck:
          'Can you trace how the diagonal solves the slave-boy\'s square-doubling impasse and distinguish "said of" from "present in" a subject?',
      },
      {
        tier: 'Advanced',
        focus: 'Dialectical Controversies & Formal Structural Moves',
        competency:
          'Analyze the causal-explanatory asymmetry of *Euthyphro* 10a–11b, evaluate the hypothetical method and *aitias logismos* in *Meno*, defend primary *ousia* priority (`Cat.` 2b5–6), and explain why *nous* lacks a bodily organ (`De Anima` III.4).',
        diagnosticCheck:
          'Can you demonstrate formally why *theophiles* is a *pathos* rather than the *ousia* of piety, and why receiving contraries is *malista idion* of substance?',
      },
      {
        tier: 'Expert',
        focus: 'Interpretive Frontiers & Contemporary Philosophical Bridges',
        competency:
          'Navigate the *Crito* vs. *Apology* obedience puzzle, the incommensurability insight in *Meno* 84–85, the tension between *Categories* primary *ousia* and *Metaphysics* Z form, and the *nous poiētikos* / literalism-vs.-spiritualism debates in *De Anima*.',
        diagnosticCheck:
          'Can you adjudicate Burnyeat\'s spiritualism vs. Sorabji\'s literalism on `De Anima` II.12 and explain why *nous* in III.5 resists straightforward functionalist reduction?',
      },
    ],
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Introduction to Plato',
      whatThisUnitCovers:
        'Grounds Plato\'s early Socratic dialogues—*Euthyphro* and *Crito* (Reeve 2012)—exploring the priority of definition, the mechanics of Socratic questioning (*elenchus*), the *Euthyphro* dilemma on piety and divine love, the moral authority of reason (*logos*) over majority opinion, non-retaliation, and the personified Laws\' argument for civic obligation.',
      simpleIntro:
        'Imagine someone bragging they know all about justice or religion—until a single polite question makes their definition collapse. That is Socrates’ famous method (elenchus): testing beliefs by asking ’What is it, really?’ rather than accepting a list of examples. In Plato’s Euthyphro, Socrates asks whether something is pious because the gods love it, or loved by the gods because it is pious—a puzzle still argued in ethics today. Then, sitting in prison in Crito, Socrates refuses to break the law to save his own life, showing why moral principles outrank public opinion or revenge.',
      simpleIntroHi:
        'सोचिए कोई बड़े दावे कर रहा हो कि उसे धर्म या न्याय सब पता है—और तभी एक विनम्र सवाल उसकी पूरी परिभाषा को हिला दे! यही Socrates का मशहूर तरीका (**elenchus**) है: उदाहरणों की लिस्ट के बजाय पूछना कि ’आखिर वह चीज़ असल में है क्या?’। **Euthyphro** में Socrates पूछते हैं कि कोई काम पवित्र (pious) इसलिए है क्योंकि देवता उससे प्यार करते हैं, या देवता इसलिए प्यार करते हैं क्योंकि वह पवित्र है। वहीं जेल में बैठे **Crito** में Socrates जान बचाने के लिए कानून तोड़ने से मना कर देते हैं, दिखाते हुए कि सही तर्क (**logos**) भीड़ की राय से हमेशा बड़ा होता है।',
      readingGuides: [
        {
          citation: 'Plato — Euthyphro and Crito (C. D. C. Reeve Ed., 2012, A Plato Reader)',
          simpleTakeaway:
            'In Euthyphro, Socrates refuses to settle for mere examples (’piety is prosecuting wrongdoers’) and pushes for one clear standard explaining what makes all pious acts pious. In Crito, facing unfair execution, he refuses his friend’s escape plan, arguing that two wrongs never make a right and that citizens owe reasoned respect to their city’s laws.',
          deepInsight:
            'Euthyphro establishes Socratic elenchus and the priority of definition—seeking the single explanatory Form (eidos) as a paradigm—culminating in the Euthyphro Dilemma separating intrinsic essence (ousia) from relational affection (pathos). Crito articulates early social-contract reasoning via the personified Nomoi (Laws), grounding political obligation in voluntary residence and strict non-retaliation.',
          simpleTakeawayHi:
            '**Euthyphro** में Socrates सिर्फ उदाहरणों (’गलत करने वाले पर केस करना पवित्रता है’) से संतुष्ट नहीं होते, बल्कि एक ऐसा साफ मापदंड मांगते हैं जो हर पवित्र काम को समझा सके। **Crito** में, गलत मौत की सजा के सामने भी वे अपने दोस्त का भागने का प्लान ठुकरा देते हैं—यह कहते हुए कि अन्याय का बदला अन्याय से नहीं दिया जाता और नागरिकों को अपने शहर के कानूनों का तर्कसंगत सम्मान करना चाहिए।',
          deepInsightHi:
            '**Euthyphro** Socratic **elenchus** और definition की priority स्थापित करता है—एक ऐसे explanatory Form (**eidos**) की खोज जो **paradeigma** बने—और **Euthyphro Dilemma** पर पहुँचता है जो intrinsic essence (**ousia**) को relational affection (**pathos**) से अलग करता है। **Crito** मानवीकृत **Nomoi** (Laws) के ज़रिए शुरुआती social-contract reasoning रखता है, जो स्वेच्छा से शहर में रहने और strict non-retaliation पर टिकी है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Socratic Elenchus & the Rejection of Mere Examples',
          tier: 'Basic',
          simpleBasicsHi:
            'Socratic **elenchus** सवाल-जवाब की वह मिलजुलकर चलने वाली जांच है जिसमें Socrates सामने वाले से किसी शब्द की पक्की परिभाषा (’What is F?’) मांगते हैं और फिर उसी की दूसरी बातों से दिखाते हैं कि उसकी परिभाषा में contradiction है। अगर कोई पूछे ’पत्ता क्या होता है?’ और आप एक सूखा पत्ता उठाकर दिखा दें, तो यह सिर्फ एक उदाहरण है, परिभाषा नहीं—यही गलती Euthyphro अपने पिता पर केस चलाने को पवित्रता बताकर करता है।',
          simpleDeepHi:
            '**Euthyphro** (5c–6e) में यह method तीन कदमों में चलता है: पहले Socrates एक ऐसा सामान्य गुण (**eidos / idea**) मांगते हैं जो हर पवित्र काम में साझा हो। फिर जब Euthyphro अपनी खुद की कार्रवाई को उदाहरण बनाकर देता है, तो Socrates उसकी अन्य मान्यताओं (जैसे देवताओं के बीच के झगड़े) को सामने रखकर दिखाते हैं कि एक ही उदाहरण कभी पूरे **eidos** को नहीं समझा सकता।',
          layer1_whatIsIt:
            'Socratic *elenchus* (cross-examination) is a cooperative logical test in which Socrates asks an interlocutor for a universal definition ("What is F?"), draws out their other firmly held beliefs, and exposes a contradiction between the proposed definition and those beliefs. Crucially, listing concrete instances of F (such as "prosecuting wrongdoers") does not answer the *ti esti* ("what is it?") question.',
          layer2_whyItMattersAndAnalogy:
            'Imagine asking a botanist "What makes a leaf a leaf?" and being handed a single fallen oak leaf. Showing an instance cannot tell you how to recognize unfamiliar leaves, let alone justify calling border cases leaves. In Athens, Euthyphro is prosecuting his own father for manslaughter (`4b–d`) while claiming infallible religious expertise; if he cannot state the unifying nature of piety, his lethal legal certainty rests on unexamined impulse rather than reason.',
          layer3_deepMechanism:
            'In *Euthyphro* `5c–6e` (Reeve 2012), the method operates in three steps: (1) Socrates asks for the single character (*eidos* or *idea*) that all pious actions share (`5d`, `6d–e`), not one or two pious deeds (`6d`). (2) When Euthyphro offers his own prosecution of his father (`5d–e`), Socrates notes there are many other pious acts (praying, sacrificing, honoring parents) that are not prosecutions, so the proposed formula is too narrow—it fails to cover the whole extension of piety. (3) In *Crito* `46b`, Socrates links *elenchus* directly to life conduct: he refuses to accept even urgent emotional appeals unless they survive the test of the best available *logos* (reasoned argument).',
          layer4_dialecticalObjections:
            'A common objection (raised by sophists and later skeptics) is that *elenchus* is merely destructive: it refutes Euthyphro\'s five definitions (`5d`–`15c`) without establishing a positive definition of piety, leaving the dialogue in *aporia* (`15e`). Plato\'s implicit reply across *Euthyphro* and *Crito* is twofold: first, clearing away false conceit of knowledge (*pseudēs oiesis*) is essential moral therapy; second, *elenchus* is not purely negative because in *Crito* (`46b–49e`) it yields stable, action-guiding rational principles—never do injustice (`49a`), never retaliate (`49c`), and keep just agreements (`49e`)—that have survived repeated testing.',
          layer5_expertFrontierAndTrap:
            'Scholarly debate (Gregory Vlastos\'s "Problem of the Elenchus") asks how *elenchus* can prove a thesis *false* rather than merely showing that a speaker\'s belief-set is inconsistent. In *Euthyphro*, notice that Socrates treats the premises Euthyphro concedes (e.g., that piety is invariant and loved *because* it is pious) as shared endoxa carrying dialectical weight, not arbitrary concessions. Exam trap: do NOT confuse Euthyphro\'s *first* definition ("doing what I am doing now", `5d`) with a mere grammatical mistake; Socrates rejects it because an *example* cannot serve as the explanatory standard (*paradeigma*) needed to judge disputed cases.',
          primarySource: 'Plato, Euthyphro 5c–6e; Crito 46b (Reeve 2012)',
          recallAnchor: 'Elenchus exposes contradiction; examples fail because a single *eidos* must cover and explain *all* pious acts.',
        },
        {
          id: 'u1_c2',
          name: 'Priority of Definition & the Form (Eidos) as Paradigm',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Priority of Definition** का सिद्धांत कहता है कि जब तक आप यह नहीं जानते कि कोई गुण असल में *क्या है* (उसका एक साझा **Form / eidos**), तब तक आप पक्के तौर पर यह फैसला नहीं कर सकते कि कोई खास काम पवित्र या न्यायपूर्ण है या नहीं। जैसे बिना एक पक्के मीटर-पैमाने के दो व्यापारी कपड़े की लंबाई पर लड़ते ही रहेंगे, वैसे ही Euthyphro और उसके रिश्तेदार बिना सही मापदंड (**paradeigma**) के लड़ रहे थे कि पिता पर केस करना सही है या गलत।',
          simpleDeepHi:
            '**Euthyphro** 6d–e में Plato परिभाषा के दो स्तंभ रखते हैं: पहला ontological unity—सारी पवित्र चीज़ें एक ही **eidos** (*heni eidei*) से पवित्र होती हैं; दूसरा epistemic **paradeigma**—उस Form को एक कसौटी की तरह इस्तेमाल करके हम किसी भी नए या विवादित काम को परख सकते हैं। इसी वजह से आगे चलकर Middle Plato की Theory of Forms का रास्ता खुलता है।',
          layer1_whatIsIt:
            'The Socratic Priority of Definition thesis holds that to know reliably whether any particular action is F (pious, just, virtuous) or what qualities F possesses, one must first know *what F itself is*—namely, the one identical Form (*eidos* / *idea*) by which all F things are F and which serves as a standard (*paradeigma*) for judgment.',
          layer2_whyItMattersAndAnalogy:
            'Without a calibrated meter-stick in Paris, two merchants arguing over whether a bolt of cloth is a meter long have no objective referee. Euthyphro wants to bring his father to trial for impiety (`4b–e`) while his relatives call that very act impious (`4d`). Unless Euthyphro grasps the *paradeigma* (`6e`) of piety itself, he has no impartial court of appeal beyond family tradition or personal self-confidence.',
          layer3_deepMechanism:
            'At *Euthyphro* `6d–e` (Reeve 2012), Socrates states the ontological and epistemological core of early Platonic definition: (1) Ontological unity—all pious things are pious *by one single Form* (*heni eidei*, `6d11`) and impious things by its opposite. (2) Epistemic paradigm—Socrates asks Euthyphro to teach him that *idea* itself so that, "looking to it and using it as a model (*paradeigma*), I may say that any action of yours or another\'s that is like it is pious, and any that is not is not" (`6e4–6`). (3) Priority check (`15d–e`)—at the dialogue\'s close, Socrates insists that if Euthyphro did not clearly know what the pious and impious are, he could never responsibly prosecute his own elderly father for murder.',
          layer4_dialecticalObjections:
            'Critics (such as Peter Geach, labeling it the "Socratic Fallacy", and later Wittgenstein in his critique of essentialism) object that we routinely identify honest acts, games, or pious deeds without being able to formulate a closed necessary-and-sufficient definition; demanding definitions first would paralyze ordinary moral life. Plato\'s response—already foreshadowed by how Socrates relies on shared moral intuitions inside *elenchus* and explicitly developed in *Meno*—is that we *do* possess dim true beliefs (*doxai*) about instances, yet *authoritative moral expertise* (especially when overriding serious prima facie duties like filial loyalty) requires the explanatory *paradeigma* rather than ungrounded guesswork.',
          layer5_expertFrontierAndTrap:
            'Distinguish carefully between the *immanent Form* in early Socratic dialogues (*Euthyphro* `6d–e`) and the *transcendent, separate Forms* of middle-period Plato (*Phaedo*, *Republic*). In *Euthyphro*, *eidos* and *idea* denote the essential character present in pious acts by which they are pious (`5d`: "is not the pious itself the same as itself in every action?"), without yet asserting a separate intelligible realm (*chōrismos*) that Aristotle attacks in *Categories* and *Metaphysics*. Exam trap: never equate *Euthyphro*\'s *paradeigma* with the full Two-World metaphysics of *Republic* VI–VII without noting this textual restraint.',
          primarySource: 'Plato, Euthyphro 5d, 6d–e, 15d–e (Reeve 2012)',
          recallAnchor: '*Eidos* is the single character making pious acts pious; *paradeigma* is the epistemic standard by which disputed cases are judged.',
        },
        {
          id: 'u1_c3',
          name: 'The Euthyphro Dilemma: Essence (Ousia) vs. Affection (Pathos)',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Euthyphro** 10a पर Socrates अपना सबसे मशहूर सवाल पूछते हैं: ’क्या कोई चीज़ पवित्र इसलिए है क्योंकि सभी देवता उसे प्यार करते हैं, या देवता उससे प्यार इसलिए करते हैं क्योंकि वह पवित्र है?’ फर्क समझिए—हीरा जौहरियों के तारीफ करने से सख्त नहीं बनता, बल्कि वह अपनी अंदरूनी मजबूती की वजह से तारीफ पाता है। यहाँ ’देवताओं का प्यार पाना’ सिर्फ एक बाहरी घटना (**pathos**) है, पवित्रता का असली स्वभाव (**ousia**) नहीं।',
          simpleDeepHi:
            'Socrates `10a–11b` में ’देखे जाने/देखने’ और ’उठाए जाने/उठाने’ जैसे participles से एक causal asymmetry साबित करते हैं: कोई चीज़ ’देखी हुई’ तब कहलाती है जब कोई उसे देखता है, न कि पहले से देखी हुई होने के कारण कोई उसे देखता है। इसलिए **theophiles** (god-loved) होना केवल एक passive **pathos** है, जो पवित्रता की असली **ousia** को explain नहीं कर सकता।',
          layer1_whatIsIt:
            'At *Euthyphro* `10a`, Socrates confronts Euthyphro\'s third definition ("the pious is what all the gods love", `9e`) with a decisive fork: "Is the pious being loved by the gods *because* it is pious, or is it pious *because* it is being loved by the gods?" Plato uses this dilemma to show that being god-loved (*theophiles*) is merely something that *happens* to piety—an affection (*pathos*)—not its defining essence (*ousia*, `11a`).',
          layer2_whyItMattersAndAnalogy:
            'Consider the difference between a diamond being hard and a diamond being admired by jewelers. Jewelers admire the diamond *because* of its crystalline hardness and brilliance; the diamond does not become structurally harder simply because a crowd starts admiring it. Similarly, if the gods love piety because it is intrinsically good and just, then morality is grounded in objective rational standards independent of arbitrary decree; if something is pious *solely* because the gods choose to love it, morality threatens to become capricious voluntarism.',
          layer3_deepMechanism:
            'Socrates\' refutation (`10a–11b`, cf. Miller 2013) runs via a tight linguistic-causal deduction: (1) Step 1 (`10a–c`): Using participles—carried/carrying, led/leading, seen/seeing—Socrates establishes an explanatory asymmetry: a thing is not being seen *because* it is a seen thing; rather, it is a seen thing *because* it is being seen (the passive state results from the action, not vice versa). (2) Step 2 (`10d`): Applying this to loving, something is "god-loved" (*theophiles*) *because* the gods love it. (3) Step 3 (`10d`): Euthyphro agrees that the gods love the pious *because* it is pious (the first horn). (4) Step 4 (`10e–11a`): If "the pious" (*to hosion*) and "the god-loved" (*to theophiles*) were identical in essence, substituting them would yield two incompatible claims: the pious would be loved because it is god-loved (reversing the dependency of Step 2), and the god-loved would be god-loved because it is pious (reversing Step 3). (5) Conclusion (`11a–b`): Therefore, *theophiles* and *hosion* are not the same; Euthyphro gave only an extrinsic attribute (*pathos*), not the essence (*ousia*).',
          layer4_dialecticalObjections:
            'Theistic voluntarists (and later medieval/modern Divine Command Theorists) object that the dilemma presents a false dichotomy if divine goodness is identical with God\'s own immutable nature (so God\'s loving is neither arbitrary whim nor subservient to an external law above God). Within the Greek text, Euthyphro\'s polytheistic mythology already forecloses that escape because his gods quarrel (`7b–8b`); even after amending the definition to *unanimous* divine love (`9e`), Euthyphro cannot embrace the second horn ("pious merely because loved") without draining piety of any rational reason *why* all the gods love it—a point that prepares his fourth definition linking piety to justice (`11e–12e`).',
          layer5_expertFrontierAndTrap:
            'Look closely at the *logical scope* of Socrates\' refutation (`10d–11a`): strictly speaking, Socrates does *not* prove that "pious" and "god-loved" are extensionally different (all pious things might indeed be god-loved, and vice versa!). Rather, he proves they are *intensionally* and *explanatorily* distinct: "because" (*hoti*) is irreflexive and asymmetric, so co-extensional terms cannot substitute salva veritate inside "X is F *because* X is G" if their explanatory directions point opposite ways. Exam trap: avoid claiming Socrates rejects the *second* horn by saying "the gods don\'t love pious things"; Socrates accepts that the gods love piety, and refutes Euthyphro using Euthyphro\'s *own* admission of the first horn!',
          primarySource: 'Plato, Euthyphro 9e–11b (Reeve 2012); Miller (2013)',
          recallAnchor: '`10a` dilemma + `10d` asymmetry: "god-loved" is a passive *pathos* caused by loving, whereas piety is the *ousia* that explains *why* the gods love it.',
        },
        {
          id: 'u1_c4',
          name: 'Supremacy of Reason, Non-Retaliation, and the Nomoi Contract in Crito',
          tier: 'Expert',
          simpleBasicsHi:
            '**Crito** में जेल के अंदर Socrates अपने दोस्त की भागने की सलाह तीन बड़े कारणों से ठुकरा देते हैं: पहली बात, हमें हमेशा भीड़ (**hoi polloi**) की राय के बजाय सबसे सही तर्क (**logos**) मानना चाहिए; दूसरी बात, अन्याय का बदला कभी अन्याय से नहीं लेना चाहिए (**no retaliation**); और तीसरी बात, जिंदगी भर एथेंस के कानूनों (**Nomoi**) के फायदे लेने के बाद मुसीबत में भागना शहर से किया गया समझौता तोड़ना होगा।',
          simpleDeepHi:
            'Socrates का नैतिक आधार (46b–49e) कहता है कि अहमियत सिर्फ जिंदा रहने (**zēn**) की नहीं, बल्कि सही और न्याय से जीने (**eu zēn**) की है, क्योंकि गलत काम करने से खुद की आत्मा को नुकसान पहुँचता है। फिर 51b–52d में कानूनों का **peithein ē poiein** (’मनाओ या मानो’) सिद्धांत एक tacit social contract सामने रखता है: चूंकि वे स्वेच्छा से वहीं रहे, इसलिए कानूनी रास्ते से कानून न बदल पाने पर उन्हें उसे मानना ही होगा।',
          layer1_whatIsIt:
            'In *Crito* (`46b–54d`), Plato shifts from conceptual definition to moral and political reasoning under life-or-death urgency: Socrates rejects Crito\'s plea to escape prison by defending three interlocking principles—(1) follow only the best *logos*, never majority opinion (*hoi polloi*); (2) never commit injustice or return injustice for injustice (*antadikein*); and (3) honor one\'s tacit civic agreement (*homologia*) with the Laws (*Nomoi*) by either persuading them or obeying them.',
          layer2_whyItMattersAndAnalogy:
            'Suppose an Olympic athlete ignores her coach and follows a cheering stadium crowd on diet and training; she wrecks her body (`47a–d`). Now suppose a citizen has lost an unjust lawsuit: if every disappointed litigant shreds court verdicts whenever convenient, the legal order dissolves (`50b`). Socrates frames obedience to *logos* and the Laws not as blind conformism, but as protecting the integrity of the soul (*47d–48b*) and keeping faith with a lifelong civic compact.',
          layer3_deepMechanism:
            'Socrates\' reasoning unfolds across two movements: (1) *Moral Foundation (`46b–49e`)*: Value lies not in mere survival (*zēn*), but in living well (*eu zēn*, `48b`), meaning living justly. From the premise that injustice always harms the wrongdoer\'s own soul (`47d–48a`), Socrates derives an absolute prohibition (`49a–d`): one must *never* act unjustly (*oudamōs dei adikein*), even in retaliation (*antadikein*) against wrong done by others, and one must fulfill just agreements (`49e`). (2) *Speech of the Laws (`50a–54d`)*: Personified *Nomoi* argue that escaping violates Socrates\' lifelong tacit agreement (*ergō*, in deed, `52d`). Having grown up under Athens\' marriage and education laws (`50d–e`), having had full adult freedom to emigrate with his property (`51d–e`), and having stayed 70 years while praising well-governed cities (`52b–e`), Socrates implicitly agreed to **persuade or obey** (*peithein ē poiein*, `51b–c`). Crucially, the Laws note (`54b–c`) that Socrates was wronged by *human jurors*, not by the Laws themselves.',
          layer4_dialecticalObjections:
            'Two classical objections challenge the *Crito*: First, the **Autonomy vs. Authoritarianism Tension**—the Laws\' parent/master analogy (`50e–51c`) seems to place citizens in permanent subordination where if persuasion fails, one must obey *whatever* the city commands. Second, the **Crito vs. Apology Contradiction**—in *Apology* `29d`, Socrates vows to disobey the jury if ordered to stop philosophizing ("I will obey the god rather than you"), yet in *Crito* `51b–c` he demands obedience even to an unjust execution! A coherent resolution lies in distinguishing *doing injustice* from *suffering injustice*: in *Apology*, ceasing philosophy would mean committing an impiety/injustice against Apollo\'s command (`49a` blocks obeying an order to act unjustly!), whereas in *Crito*, submitting to execution means *suffering* a human error without *doing* injustice by subverting the courts (`54b–c`).',
          layer5_expertFrontierAndTrap:
            'Pay exact attention to *why* Socrates refuses escape at `49e–50a`: Crito is asked whether breaking out harms those one ought least to harm (the laws and community) without a just excuse. Notice that the tacit-consent argument (`51d–53a`) does *not* ground political obligation in sheer brute power; it requires (a) genuine benefits conferred (birth, nurture, education), (b) a fair exit option without penalty (`51d`: "take his possessions and go wherever he likes"), and (c) procedural opportunity to persuade (`51b–c`). Exam trap: students frequently claim *Crito* advocates uncritical legal positivism ("whatever the state says is just"); in fact, the Laws explicitly allow citizens to challenge and *persuade* them about justice (`51b–c`, `51e–52a`), and Socrates\' overarching rule (`49a–d`) forbids obeying any law that would compel him to *commit* an injustice.',
          primarySource: 'Plato, Crito 46b–54d (Reeve 2012)',
          recallAnchor: '*Crito* pairs `49a–c` (no retaliation, protect the soul) with `51b–52d` (lifelong exit-free stay = tacit agreement to *peithein ē poiein*).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'The Euthyphro Refutation of Divine-Love Identity',
          proponent: 'Socrates',
          sourceWork: 'Plato, Euthyphro 10a–11b (Reeve 2012)',
          premises: [
            'P1 (Explanatory direction of passive states): For any action-state pair (e.g., being carried / carrying; being loved / loving), a thing is in the passive condition (being god-loved, *theophiles*) *because* the agent performs the action (the gods love it), not vice versa (`10a–d`).',
            'P2 (Euthyphro\'s concession on piety): The pious (*to hosion*) is being loved by the gods *because* it is pious; it is not pious because it is being loved (`10d`).',
            'P3 (Hypothesis for reductio): Suppose "the pious" and "the god-loved" have the same essence (*ousia*) and are identical (`10e`).',
          ],
          bridgeRule:
            'Substitution of putative identicals inside asymmetric causal-explanatory ("because", *hoti*) contexts preserves truth.',
          conclusion:
            'Substituting "god-loved" for "pious" in P2 yields "the god-loved is loved because it is god-loved" (contradicting P1), and substituting "pious" for "god-loved" in P1 yields "the pious is pious because the gods love it" (contradicting P2). Hence *hosion* ≠ *theophiles*; being god-loved is only an affection (*pathos*), not the essence (*ousia*) of piety (`11a–b`).',
          classicObjection:
            'A divine-command theorist might reject P2 instead of P3, embracing the second horn: nothing is intrinsically pious prior to God\'s will, so piety literally *is* whatever God loves/commands.',
          counterReply:
            'Embracing the second horn within Plato\'s dialectic makes divine love arbitrary (there is no reason *why* the gods love justice over cruelty, or why all gods would agree at `9e` after quarreling at `7b–8b`) and reduces moral properties to contingent attitudes rather than intelligible standards (*paradeigma*).',
          simpleSummaryHi:
            'Socrates समझाते हैं कि ‘ढोया जा रहा होना’ जैसी निष्क्रिय अवस्था इसलिए होती है क्योंकि कोई उसे ढो रहा है—यानी देवताओं द्वारा प्रिय होना (*theophiles*) प्यार करने की क्रिया का नतीजा (*pathos*) है। जब Euthyphro मान लेता है कि देवता किसी चीज़ से इसलिए प्यार करते हैं क्योंकि वह पवित्र (*hosion*) है, तो अगर *hosion* और *theophiles* एक ही होते, तो ‘देव-प्रिय इसलिए प्यारा होता क्योंकि वह देव-प्रिय है’—जो कारण-दिशा को उलट देता है। अगर कोई भगवान की मर्जी को ही पहला आधार मान ले, तो न्याय और क्रूरता में कोई अंदरूनी फर्क न बचेगा और नैतिकता मनमानी बन जाएगी।',
        },
        {
          id: 'u1_arg2',
          title: 'The Laws\' Civic Obligation & Non-Retaliation Argument',
          proponent: 'Socrates / The Personified Laws (*Nomoi*)',
          sourceWork: 'Plato, Crito 49a–54d (Reeve 2012)',
          premises: [
            'P1 (Non-retaliation principle): One must never commit injustice willingly, nor return injustice for injustice (*antadikein*) even when wronged (`49a–d`).',
            'P2 (Fidelity to just agreements): One must fulfill agreements (*homologēmena*) one has made, provided they are just (`49e`).',
            'P3 (Tacit civic agreement *ergō*): By remaining in Athens for seventy years despite a genuine, penalty-free option to emigrate upon seeing how the city adjudicates (`51d–52d`), Socrates entered a just agreement in deed to abide by the city\'s laws and court verdicts unless he successfully persuades the city otherwise (`51b–c`).',
            'P4 (Destructive consequence of escape): Escaping prison without persuading the city attempts to nullify judicial verdicts and destroy the laws (`50b`), harming the city and its laws in return for a perceived wrong.',
          ],
          bridgeRule:
            'Universal Moral Prohibition + Fulfilled Condition of Just Tacit Consent → Moral Prohibition of the Specific Act.',
          conclusion:
            'Escaping prison violates both P1 (by retaliating against the city) and P2 (by breaking Socrates\' lifelong civic agreement under P3); therefore, escaping is unjust and Socrates must accept execution (`54b–e`).',
          classicObjection:
            'An individual unjustly condemned to death was never justly obligated to agree to self-destruction, and *Apology* `29d` shows Socrates himself refusing civic obedience when ordered to abandon philosophy.',
          counterReply:
            'The Laws distinguish *their own institution* from the unjust verdict of *human jurors* (`54b–c`): Socrates was wronged by men, not by the Laws. Unlike an order to cease philosophizing (which commands Socrates to *commit* impiety), submitting to execution means *suffering* injustice without *doing* injustice.',
          simpleSummaryHi:
            'Socrates दो बुनियादी नियमों से चलते हैं: कभी जानबूझकर अन्याय नहीं करना और अन्याय के बदले भी अन्याय (*antadikein*) नहीं लौटाना (`49a–e`), तथा किए गए न्यायपूर्ण समझौतों को निभाना। सत्तर साल तक बिना रोक-टोक एथेंस छोड़कर जाने की आज़ादी होने के बावजूद वहीं रहकर उन्होंने काम से (*ergō*) कानूनों को मानने या उन्हें राजी करने का समझौता किया है—इसलिए जेल से भागना कानून व्यवस्था को तोड़ना होगा। *Apology* `29d` से टकराव पर कानून स्पष्ट करते हैं कि Socrates के साथ अन्याय खुद कानूनों ने नहीं बल्कि इंसानी जजों ने किया है, और भागना निजी बदला होगा।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ἔλεγχος',
          transliteration: 'elenchos',
          tradition: 'Socratic / Early Plato',
          literalMeaning: 'Test, examination, cross-questioning, refutation',
          technicalMeaning:
            'Dialectical refutation in which Socrates elicits an interlocutor\'s definition and demonstrates its inconsistency with other beliefs the interlocutor accepts.',
          simpleMeaningHi:
            'Socrates की जिरह और जांच करने की संवाद-शैली, जिसमें वे सामने वाले की परिभाषा लेकर उसी के दूसरे स्वीकार किए गए विचारों से उसमें अंतर्विरोध दिखा देते हैं। यह सोफिस्टों के दिखावटी भाषण (*epideixis*) के बिल्कुल उलट है।',
          contrastTerm: 'ἐπίδειξις (epideixis, sophistic display speech)',
          sourceAnchor: 'Euthyphro 5c–9e; Crito 46b',
        },
        {
          term: 'Εἶδος / Ἰδέα',
          transliteration: 'eidos / idea',
          tradition: 'Plato (Early Dialogues)',
          literalMeaning: 'Visible shape, look, character',
          technicalMeaning:
            'The single intelligible character or essence shared by all instances of a virtue/property (e.g., piety) that explains why they are what they are and serves as a *paradeigma* for judging cases.',
          simpleMeaningHi:
            'किसी गुण या सद्गुण (जैसे *piety*) की वह एकल साझा प्रकृति या सार जो उसके हर उदाहरण में मौजूद रहती है और एक पैमाने (*paradeigma*) की तरह सही-गलत तय करती है। यह किसी एक या दो अकेले उदाहरणों से बिल्कुल अलग है।',
          contrastTerm: 'παράδειγμα instance / mere example',
          sourceAnchor: 'Euthyphro 5d, 6d–e',
        },
        {
          term: 'Οὐσία vs. Πάθος',
          transliteration: 'ousia vs. pathos',
          tradition: 'Plato (Early Dialogues)',
          literalMeaning: 'Being/essence vs. undergoing/affection',
          technicalMeaning:
            '*Ousia* denotes what a thing essentially is (its real nature stated in a definition), whereas *pathos* denotes an extrinsic attribute, condition, or something done to it (such as being loved by the gods).',
          simpleMeaningHi:
            '*Ousia* बताता है कि कोई चीज़ असल में क्या है (उसकी परिभाषा वाला सार), जबकि *pathos* का मतलब उस पर पड़ने वाला कोई बाहरी असर या अवस्था है (जैसे देवताओं द्वारा प्यार किया जाना)। *Euthyphro* में यही फर्क *to hosion* और *to theophiles* को अलग करता है।',
          contrastTerm: 'τὸ ὅσιον vs. τὸ θεοφιλές',
          sourceAnchor: 'Euthyphro 11a–b',
        },
        {
          term: 'Λόγος',
          transliteration: 'logos',
          tradition: 'Plato (*Crito*)',
          literalMeaning: 'Word, speech, account, reason',
          technicalMeaning:
            'Reasoned argument or reflective rational account—the sole authority Socrates commits to obeying even under threat of death, over against the unreflective opinion of the many (*hoi polloi*).',
          simpleMeaningHi:
            'तर्कपूर्ण विचार, कारण और सुसंगत समझ—जिसे Socrates मौत के खतरे के सामने भी अपना एकमात्र मार्गदर्शक मानते हैं। यह आम भीड़ की बिना सोची-समझी राय (*doxa tōn pollōn*) के सीधे खिलाफ खड़ा है।',
          contrastTerm: 'δόξα τῶν πολλῶν (opinion of the many)',
          sourceAnchor: 'Crito 46b, 47a–48b',
        },
        {
          term: 'Ἀνταδικεῖν',
          transliteration: 'antadikein',
          tradition: 'Socratic Ethics (*Crito*)',
          literalMeaning: 'To do injustice in return; retaliate',
          technicalMeaning:
            'Returning wrong for wrong or harm for harm—strictly forbidden in Socratic ethics on the ground that *any* unjust act damages the moral agent\'s own soul regardless of provocation.',
          simpleMeaningHi:
            'अन्याय के बदले अन्याय करना या बुराई का बदला बुराई से लेना, जिसे सुकराती नीतिशास्त्र पूरी तरह मना करता है क्योंकि हर अन्याय खुद करने वाले की आत्मा को नुकसान पहुंचाता है। इसका उलटा अच्छा और न्यायपूर्ण जीवन (*eu zēn*) जीना है।',
          contrastTerm: 'εὖ ζῆν (living well / justly)',
          sourceAnchor: 'Crito 48b, 49a–d',
        },
      ],
    },
    {
      unitNumber: 2,
      unitTitle: 'Plato on Virtue',
      whatThisUnitCovers:
        'Examines Plato\'s transitional dialogue *Meno* (Reeve 2012), tracing the inquiry into whether virtue (*aretē*) can be taught, the demand for a unified definition of virtue over a "swarm," Meno\'s Paradox of Inquiry, the Theory of Recollection (*anamnēsis*) demonstrated via the slave-boy geometry proof, the hypothetical method, and the distinction between knowledge (*epistēmē*) and true belief (*orthē doxa*).',
      simpleIntro:
        'Suppose you want to find a stranger in a crowded airport—how can you search if you have zero idea what they look like, and why search if you already know? That puzzle is Meno’s Paradox, and it strikes at the heart of how anyone learns. In Plato’s Meno, Socrates first clears away a ’swarm’ of examples of virtue, leaving Meno puzzled (aporia) so genuine inquiry can begin. Then, guiding an uneducated boy through a geometry puzzle using only questions, Socrates argues that learning awakens truths already within the soul, separating lucky guesses from real knowledge.',
      simpleIntroHi:
        'मान लीजिए आपको भीड़ भरे एयरपोर्ट में किसी अनजान इंसान को ढूंढना है—अगर आपको उसका चेहरा बिल्कुल नहीं पता तो आप ढूंढेंगे कैसे, और अगर पता है तो ढूंढने की ज़रूरत क्या? यही **Meno’s Paradox** है, जो सीधे सीखने के तरीके पर सवाल उठाता है। Plato के **Meno** में पहले Socrates गुणों के ’झुंड’ को हटाकर Meno को उलझन (**aporia**) में लाते हैं ताकि सच्ची खोज शुरू हो सके। फिर वे एक अनपढ़ गुलाम लड़के से सिर्फ सवाल पूछकर एक geometry का सवाल हल करवाते हैं और दिखाते हैं कि सीखना असल में आत्मा के भीतर पहले से छिपे सच को जगाना (**anamnēsis**) है।',
      readingGuides: [
        {
          citation: 'Plato — Meno (C. D. C. Reeve Ed., 2012, A Plato Reader)',
          simpleTakeaway:
            'Meno asks whether virtue can be taught, then springs a riddle: how can you search for what you don’t know? Socrates responds by asking a slave boy simple questions until the boy discovers how to double a square’s area himself. This shows learning isn’t pouring facts into an empty bucket—it’s uncovering understanding, and true knowledge needs reasons, not lucky guesses.',
          deepInsight:
            'Meno moves from Socratic definition (hen eidos against a ’swarm’ of virtues) through productive aporia to the theory of recollection (anamnēsis) demonstrated via the geometry proof. Introducing the hypothetical method, Plato concludes by distinguishing orthē doxa (true belief, unstable like Daedalus’s statues) from epistēmē (knowledge tethered by aitias logismos, an account of why it is true).',
          simpleTakeawayHi:
            'Meno पूछता है कि क्या virtue सिखाया जा सकता है, और फिर एक पहेली फेंकता है: जो चीज़ पता ही न हो उसे खोजा कैसे जाए? जवाब में Socrates एक गुलाम लड़के से छोटे-छोटे सवाल पूछते हैं जब तक लड़का खुद नहीं खोज लेता कि किसी square का area दोगुना कैसे करें। इससे साबित होता है कि सीखना खाली घड़े में जानकारी भरना नहीं है, बल्कि समझ को भीतर से बाहर लाना है—और सच्चे ज्ञान (**epistēmē**) को तुक्के के बजाय कारण की डोर चाहिए।',
          deepInsightHi:
            '**Meno** Socratic definition (**hen eidos**) से शुरू होकर उपयोगी **aporia** के ज़रिए **anamnēsis** (theory of recollection) तक जाता है, जिसे geometry के proof से दिखाया जाता है। आखिर में **hypothetical method** का इस्तेमाल करते हुए Plato **orthē doxa** (सही राय, जो Daedalus की मूर्तियों की तरह भाग जाती है) और **epistēmē** (जिसे **aitias logismos** यानी कारणों का तर्क बांधकर रखता है) के बीच फर्क साफ करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Unity of Virtue (Hen Eidos) & Critique of the "Swarm"',
          tier: 'Basic',
          simpleBasicsHi:
            'इससे पहले कि हम पूछें कि virtue (**aretē**) सिखाकर आता है या अभ्यास से, Socrates कहते हैं कि हमें पहले यह जानना होगा कि virtue खुद क्या है। जब Meno मर्द, औरत, बच्चे और गुलाम के अलग-अलग गुणों का एक ’झुंड’ (**smēnos aretōn**) गिना देता है, तो Socrates मधुमक्खियों की मिसाल देते हैं: जैसे कई तरह की मधुमक्खियां होने पर भी एक गुण उन सबको मधुमक्खी बनाता है, वैसे ही सभी सद्गुणों में एक साझा **eidos** होना चाहिए।',
          simpleDeepHi:
            '71e–79e में Meno की तीनों कोशिशें नाकाम होती हैं: पहली में गुणों का झुंड गिनाना; दूसरी (’लोगों पर शासन करने की क्षमता’) में न्याय जोड़े बिना कमी रहना और ’बच्चे/गुलाम’ पर लागू न होना; और तीसरी (’अच्छी चीज़ों की चाह और उन्हें न्याय से पाना’) में **circularity** आ जाना—क्योंकि न्याय खुद virtue का ही एक हिस्सा है, और पूरे को उसके टुकड़े से परिभाषित नहीं कर सकते।',
          layer1_whatIsIt:
            'Before asking *how* virtue (*aretē*) is acquired—by teaching, practice, or nature (*Meno* `70a`)—Socrates insists we must first identify the single defining Form (*hen ge ti eidos*, `72c`) that all forms of human virtue share, rather than listing a "swarm of virtues" (*smēnos aretōn*, `72a`) or splitting virtue into isolated pieces like courage or justice.',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone asks "What makes a musical instrument an instrument?" and you reply: "A flute for wind players, a drum for percussionists, a sitar for string players." You have given a catalogue of roles, not what makes every item in the list an *instrument*. Likewise, Meno lists civic leadership for men and household thrift for women (`71e`), missing the underlying moral quality—justice and temperance (`73a–b`)—by which any human being is good.',
          layer3_deepMechanism:
            'Plato builds the standards for definition through three failed attempts (`71e–79e`, Reeve 2012): (1) *First attempt (`71e–73c`)*: Meno enumerates role-specific virtues (man, woman, child, elder, slave). Using the **bee analogy** (`72b`), Socrates argues that although bees differ in size and beauty, there is one *ousia* in respect of which all are bees; similarly, managing a city or household well both require acting *temperately and justly* (`73a–b`), proving all humans share a single basis for goodness. (2) *Second attempt (`73c–74a`)*: "Virtue is being able to rule over people"—fails for children/slaves and collapses when Meno adds "justly," because justice is only a *part* of virtue (illustrated by Socrates\' definitions of shape as "what always accompanies color" or "limit of a solid", `74b–76a`). (3) *Third attempt (`77b–79e`)*: "Desiring fine/good things and having power to acquire them"—the first clause is redundant because **nobody desires bad things knowing they are bad** (`77b–78b`: Socratic intellectualism holds all desire aims at perceived good), and the second clause again requires adding "justly and piously" (`78d–e`), breaking virtue into fragments (`79a–c`).',
          layer4_dialecticalObjections:
            'A serious rival view (articulated later by Aristotle in *Politics* I.13 and *Nicomachean Ethics*, and by feminist care ethicists) objects that Plato homogenizes virtue by erasing socially situated roles—surely the excellence of a child, citizen, or magistrate involves genuinely distinct duties! Plato\'s implicit reply (`73a–c`) is not that social roles carry identical *tasks*, but that *moral excellence itself*—acting justly, temperately, and with wisdom (*phronēsis*)—remains univocal across roles: tyrannical "excellence" (`73d`) or clever fraud (`78d`) is not virtue at all.',
          layer5_expertFrontierAndTrap:
            'Watch carefully how Socrates uses *shape* (*schēma*) and *color* (`74b–76e`) as methodological models for definition! Socrates gives *two* definitions of shape: (a) "the only thing that always follows/accompanies color" (`75b`—coextensive, easily understood using terms already known to the interlocutor), and (b) "the limit of a solid" (`76a`—strictly geometric and dialectically superior to Gorgias\' Empedoclean "effluences" definition of color at `76c–d`). Exam trap: students often overlook Socratic intellectualism (`77b–78b`): Socrates does *not* deny that people pursue things that are *actually* harmful; he argues they pursue them *believing* they are good, because no one knowingly wills their own misery.',
          primarySource: 'Plato, Meno 70a–79e (Reeve 2012)',
          recallAnchor: 'Reject the "swarm" (`72a`) and fragments (`79a`); every genuine definition seeks the single *eidos* using non-circular, agreed terms.',
        },
        {
          id: 'u2_c2',
          name: 'Meno\'s Paradox of Inquiry & the Pedagogical Value of Aporia',
          tier: 'Intermediate',
          simpleBasicsHi:
            'जब Socrates के सवालों से Meno बिल्कुल चकरा जाता है और उनकी तुलना सुन्न कर देने वाली torpedo fish (**narkē**) से करता है, तो वह **Meno’s Paradox** रखता है: आप जो बिल्कुल नहीं जानते उसे खोजेंगे कैसे, और मिल भी जाए तो पहचानेंगे कैसे? लेकिन Plato दिखाते हैं कि यह उलझन (**aporia**) बुरी नहीं, बल्कि बहुत काम की है—जब तक झूठे ज्ञान का घमंड नहीं टूटता, इंसान सच सीखने के लिए तैयार ही नहीं होता।',
          simpleDeepHi:
            '80d–e में Meno के सवाल के दो हिस्से हैं—खोज का निशाना कैसे लगाएं (aiming) और मिलने पर पहचानें कैसे (recognition)—जिसे Socrates और पैना करते हैं कि कोई चीज़ या तो पूरी तरह जानी हुई होगी या बिल्कुल अनजानी। इसका हल यह है कि हमारी अज्ञानता शून्य नहीं होती; **aporia** (84b–c) गलत विश्वास साफ करके दिमाग में सच्ची जिज्ञासा और सीखने की जगह बनाती है।',
          layer1_whatIsIt:
            'After Socrates reduces Meno to speechless perplexity—comparing him to a numbing torpedo fish (*narkē*, `80a`)—Meno poses a famous skeptical challenge (`80d`): How can you search for what you do not know at all, and even if you stumbled upon it, how would you recognize it as what you did not know? Plato counters this paralysis by showing that *aporia* (perplexity) is not an endpoint, but a liberating threshold that clears false certainty and awakens genuine inquiry.',
          layer2_whyItMattersAndAnalogy:
            'Think of looking up a word in a dictionary when you do not know how it starts, or searching a crowded airport for someone whose face you have never seen. If inquiry required *total* ignorance or *complete* knowledge, learning from scratch would be logically impossible. Yet just as a medical diagnosis of "I do not know what is causing this fever" motivates testing rather than despair, Socrates\' *narkē* shock strips away arrogant guessing (`84a–c`) so real discovery can begin.',
          layer3_deepMechanism:
            'Examine both versions of the paradox carefully (`80d–e`, Scott 2006): (1) *Meno\'s three questions (`80d`)* target (a) *aiming* the search ("what sort of thing among those you don\'t know will you set before yourself to search for?") and (b) *recognition* ("even if you happen right upon it, how will you know this is the thing you didn\'t know?"). (2) *Socrates\' reformulated "eristic" dilemma (`80e`)* sharpens it into a deductive trap: for any target *X*, either you know *X* or you do not know *X*; if you know *X*, you have no need to search; if you do not know *X*, you do not even know what to search for; therefore inquiry is either pointless or impossible. (3) *The Value of Aporia (`84a–c`)*: Midway through the slave-boy geometry scene, once the boy realizes his `4`-foot and `3`-foot guesses fail and admits "By Zeus, Socrates, I do not know" (`84a`), Socrates turns to Meno and asks whether numbing him did him any *harm* (`84b`). Before, the boy spoke fluently and falsely before a crowd; now, realizing his ignorance, he gladly longs to discover the truth (`84b–c`).',
          layer4_dialecticalObjections:
            'Empiricists and contemporary cognitive scientists object that you do not need pre-natal recollection to defeat the eristic dilemma (`80e`): the dilemma commits a **fallacy of total ignorance vs. total knowledge** (a false binary), because inquiry operates on *partial knowledge*—knowing a definite description ("the square whose area is 8") without yet knowing its referent ("the square on the diagonal"). Plato would partly agree at the level of *method* (which is why Socrates uses *hypothesis* at `86e`!), yet insists in *Meno* that *purely a priori* truths like geometry cannot be distilled from empirical sensation alone—requiring an internal rational standard by which the mind recognizes necessity.',
          layer5_expertFrontierAndTrap:
            'Distinguish **Meno\'s version (`80d`)** from **Socrates\' eristic version (`80e`)** (highlighted by Dominic Scott 2006, Suggested Reading 7)! Meno\'s phrasing presupposes *complete* ignorance ("when you do not know *at all* what it is"), leaving open partial-specification searches; Socrates reformulates it into a stark binary ("either know or not know") specifically to motivate an *all-or-nothing* theory of latent knowledge (*anamnēsis*). Exam trap: never describe *aporia* in *Meno* as skeptical defeat; Socrates explicitly endorses numbing the slave boy (`84b–c`) as an epistemic *cure* (*ēnēsen*, "benefited him").',
          primarySource: 'Plato, Meno 79e–80e, 84a–c (Reeve 2012); Scott (2006)',
          recallAnchor: 'Meno asks how to aim and recognize (`80d`); Socrates sharpens the binary (`80e`) and defends *aporia* as freeing the learner from false conceit (`84b–c`).',
        },
        {
          id: 'u2_c3',
          name: 'Theory of Recollection (Anamnēsis) & the Slave-Boy Geometry Proof',
          tier: 'Advanced',
          simpleBasicsHi:
            'Meno की पहेली को हराने के लिए Plato **Anamnēsis** (Theory of Recollection) लाते हैं: सीखना बाहर से दिमाग में जानकारी ठूंसना नहीं, बल्कि हमारी अमर आत्मा में पहले से सोए हुए सच को याद करना है। इसे साबित करने के लिए Socrates एक अनपढ़ लड़के को बिना कुछ बताए सिर्फ सवाल पूछकर सिखाते हैं कि 2×2 के square का क्षेत्रफल दोगुना (8) करने के लिए 4 या 3 की नहीं, बल्कि उसके **diagonal (diametros)** की लंबाई का square बनाना होगा।',
          simpleDeepHi:
            '82b–85d के इस **Slave-Boy Demonstration** के कई कदम हैं: पहले लड़का सहज होकर गलत जवाब ’4’ (area 16) और ’3’ (area 9) देता है; फिर गलत साबित होने पर **aporia** (84a) में आता है; और अंत में चार squares के **diagonal** पर बना नया square सही साबित होता है। Plato 86b–c में मानते हैं कि इसका सबसे बड़ा फायदा नैतिक है—यह हमें आलसी बनने के बजाय खोज करने का हौसला देता है।',
          layer1_whatIsIt:
            'To defeat Meno\'s Paradox, Plato advances the Theory of Recollection (*anamnēsis*, `81a–86c`): learning is not pouring information into an empty mind from outside, but recovering truth already latent within an immortal soul (*psuchē*). Plato illustrates this empirically by guiding Meno\'s uneducated slave boy through questions alone to discover how to double the area of a square.',
          layer2_whyItMattersAndAnalogy:
            'Notice what happens when you solve a logic puzzle or recognize a mathematical theorem after someone asks you two well-placed questions: nobody *told* you the answer, yet something inside your own reason clicks into certainty ("Yes, that *must* be true!"). Plato argues that geometric proof cannot come merely from staring at chalk dust—a chalk line is crooked and thick, whereas the equality of diagonal half-triangles is seen by inner reason recovering pre-existing rational truth.',
          layer3_deepMechanism:
            'Follow the exact mathematical steps of the **Slave-Boy Demonstration (`82b–85d`, Reeve 2012)**: (1) *Setup (`82b–d`)*: Socrates draws a `2 × 2` square (area = `4` sq ft) and asks for the side of a square with *double* the area (`8` sq ft). (2) *Guess 1 (`82e`)*: The boy says "double the side" (`4` ft), which yields `4 × 4 = 16` sq ft—four times, not double. (3) *Guess 2 (`83e`)*: Guided between `2` and `4`, the boy tries `3` ft, yielding `3 × 3 = 9` sq ft—still wrong, bringing him to *aporia* (`84a`). (4) *Solution (`84d–85b`)*: Socrates lays out four `2 × 2` squares to form a `4 × 4` square (`16` sq ft) and draws the **diagonal** (*diametros*, `85b`) across each `2 × 2` corner square, cutting each `4`-sq-ft corner in half (`2` sq ft each). The inner tilted square formed by the four diagonals therefore encloses `4 × 2 = 8` sq ft. (5) *Epistemic Payoff (`85c–86b`)*: Socrates insists he merely questioned without teaching (`84c–d`, `85d`); the boy pulled true beliefs (*doxai*, `85c`) from inside himself, which repeated questioning will convert into stable knowledge (*epistēmē*, `85d`). Since he was never taught geometry in this life (`85e`), his soul must always have possessed the truth (`86a`).',
          layer4_dialecticalObjections:
            'The classic objection (raised from Aristotle\'s *Posterior Analytics* II.19 through modern pedagogy) is **leading questions**: Socrates draws the auxiliary `4×4` grid and the diagonals (`84d–85a`), practically handing the boy the visual trick! How can this count as pure recollection? Plato\'s reply (`85b–d`) distinguishes *triggering conditions* from *epistemic justification*: pointing to a diagram can remind the boy, but it cannot *compel assent* to necessary mathematical truth unless the boy possesses an internal rational capacity to see *why* four halves equal eight—and notice, Socrates points out (`85c–d`) the boy has *not* yet attained full *epistēmē*, only freshly awakened true beliefs (*doxai*) needing repeated drilling.',
          layer5_expertFrontierAndTrap:
            'Why couldn\'t the slave boy simply *name* the length of the required side in arithmetic (`83e–84a`)? Because the side of a square of area `8` is `√8 = 2√2`—an **irrational (incommensurable)** number! Greek mathematics before Eudoxus expressed incommensurable magnitudes geometrically rather than as decimal real numbers, which is why Socrates tells the boy at `84a`: "if you don\'t want to count it, *point* to it," and finishes with the *diametros* (`85b`). Exam trap: note Socrates\' remarkable epistemic modesty at `86b–c`: he refuses to assert dogmatically the pre-natal myth, saying the *one* point he would fight for in word and deed is that believing inquiry is possible makes us braver, better, and less lazy than succumbing to eristic defeatism.',
          primarySource: 'Plato, Meno 81a–86c (Reeve 2012); Scott (2006)',
          recallAnchor: 'Guesses `4` (`16`) and `3` (`9`) fail → *aporia* (`84a`) → diagonal (*diametros*, `85b`) doubles `4` to `8` without teaching; `86b–c` stresses moral duty to inquire.',
        },
        {
          id: 'u2_c4',
          name: 'Hypothetical Method, Aitias Logismos, and Epistēmē vs. Orthē Doxa',
          tier: 'Expert',
          simpleBasicsHi:
            'Meno की जिद पर यह जांचने के लिए कि क्या virtue सिखाया जा सकता है, Socrates गणित की **method of hypothesis** लेते हैं: मान लें अगर virtue ज्ञान (**knowledge**) है, तो उसे सिखाया जा सकेगा—वरना नहीं। लेकिन एथेंस में गुणों का कोई पक्का शिक्षक न मिलने पर वे आखिर में बड़ा फर्क समझाते हैं: सही रास्ता बताने वाला तुक्का (**orthē doxa**) भी मंज़िल तक पहुँचा सकता है, पर सच्चा ज्ञान (**epistēmē**) कारणों से बंधा होने के कारण कभी भागता नहीं।',
          simpleDeepHi:
            '86e–96c में ’virtue is knowledge’ वाली hypothesis तब अटकती है जब Anytus के साथ चर्चा में दिखता है कि बड़े नेता भी अपने बेटों को गुणी नहीं बना पाए। तब 98a में Plato **epistēmē** और **orthē doxa** का प्रसिद्ध अंतर करते हैं: बिना कारण के सही राय Daedalus की भाग जाने वाली मूर्तियों जैसी अस्थायी होती है, जबकि **aitias logismos** (कारण का हिसाब) उसे बांधकर पक्का ज्ञान बनाता है।',
          layer1_whatIsIt:
            'Pressed by Meno to determine whether virtue is teachable before defining what virtue is, Socrates borrows the geometer\'s **method of hypothesis** (`86e–89a`), testing "virtue is knowledge" against empirical evidence (`89c–96c`). When the lack of teachers seems to refute teachability, Socrates pivots (`96d–100b`) to distinguish **knowledge** (*epistēmē*) from **true belief** (*orthē doxa*)—arguing that true belief suffices for right action (like knowing the road to Larisa), but only knowledge is stabilized by an **explanatory account of the cause** (*aitias logismos*, `98a`).',
          layer2_whyItMattersAndAnalogy:
            'Imagine a traveler taking a correct turn toward Larisa because of a reliable rumor versus someone who has actually walked the road and read the map (`97a–b`). Both arrive at Larisa! So why prize knowledge over lucky or hearsay true belief? Because true beliefs are like the **statues of Daedalus** (`97d–e`)—marvelous while they remain, yet liable to slip away when challenged unless chained down by understanding *why* they are true (`98a`).',
          layer3_deepMechanism:
            'Track the two-stage closing dialectic (`86d–100b`): (1) *Hypothetical Method (`86e–96c`)*: Just as a geometer assesses whether an area can be inscribed in a circle *by stipulating a condition*, Socrates proposes: **Virtue is teachable iff Virtue is knowledge** (`87b–c`). He then argues *for* the antecedent (`87d–89a`): virtue is invariably beneficial, whereas wealth, health, and even boldness harm unless guided by wisdom (*phronēsis* / *nous*, `88b–d`); therefore virtue is wisdom/knowledge. Yet empirical testing (`89d–96c`, with Anytus) finds no reliable teachers—neither Sophists (`91c–92b`) nor great Athenian statesmen like Pericles or Aristides, who failed to pass virtue to their own sons (`93c–94e`). (2) *Knowledge vs. True Belief (`96d–100b`)*: Resolving the paradox, Socrates notes that right action does *not* require *epistēmē*; **true belief (*orthē doxa*)** guides statesmen equally well (`97a–c`, `99b–c`), though it differs from *epistēmē* because *epistēmē* binds true beliefs with **aitias logismos** ("an account of the reason why", `98a`, identified with *anamnēsis*). Because Athenian statesmen lack this *aitias logismos*, their civic virtue comes neither by nature nor by teaching, but by **divine dispensation (*theia moira*)**, like inspired poets and prophets (`99c–100a`).',
          layer4_dialecticalObjections:
            'Contemporary epistemology (Edmund Gettier and reliabilism vs. internalism) notes that even "true belief + explanatory reasoning" (*aitias logismos*) leaves open how deeply one must grasp the cause to block epistemic luck, and whether *orthē doxa* is genuinely distinct from *epistēmē* in practical reliability if the Daedalus metaphor treats belief as psychologically unstable. Plato\'s response (`98a–b`) is that the difference is not merely psychological stickiness, but *rational grounding*: a speaker holding *orthē doxa* collapses under sophistical cross-examination (*elenchus*) or changing circumstances, whereas one who has worked out *aitias logismos* grasps the invariant explanatory link—and cannot accidentally forfeit truth.',
          layer5_expertFrontierAndTrap:
            'Notice the **crucial irony** at the close of *Meno* (`99e–100b`): Plato is *not* genuinely endorsing an anti-intellectualist theory that virtue is irrational divine inspiration (*theia moira*)! At `100a`, Socrates explicitly inserts a conditional escape clause: political virtue comes by *theia moira* **"unless there should be someone among the statesmen capable of making another a statesman"**—like Tiresias alone possessing *nous* among shadows! And at `100b`, he resets the whole conclusion as provisional until we first answer *"what virtue is in itself"* (`auto kath\' hauto`). Exam trap: never treat `98b` as Plato saying *epistēmē* is useless; Socrates says distinguishing *epistēmē* from *orthē doxa* is one of the *very few* truths he claims to **know** (`98b`), and the *aitias logismos* tether (`98a`) is precisely what defines knowledge.',
          primarySource: 'Plato, Meno 86d–100b (Reeve 2012); Harte (2008); Scott (2006)',
          recallAnchor: 'Hypothesis (`87c`: teachable ↔ knowledge) clashes with teacherlessness (`96b`); *epistēmē* = *orthē doxa* tethered by *aitias logismos* (`98a`), leaving conventional virtue to *theia moira* (`99e`) provisionally.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'The Recollection Response to Meno\'s Paradox',
          proponent: 'Socrates',
          sourceWork: 'Plato, Meno 80d–86c (Reeve 2012)',
          premises: [
            'P1 (Meno\'s Eristic Dilemma): Either one already knows *X* (so inquiry is unnecessary) or one does not know *X* at all (so one cannot aim at *X* or recognize *X* upon finding it) (`80e`).',
            'P2 (Empirical Refutation via the Slave Boy): An uneducated slave boy who had never been taught geometry corrects his false area-doubling guesses (`4` ft, `3` ft) and assents to the diagonal (`diametros`) solution solely through questioning (`82b–85b`), drawing beliefs (*doxai*) from within himself (`85c`).',
            'P3 (Condition for Internal Recovery): A person cannot recover mathematical truths from within himself without prior teaching unless his soul already possessed those truths (`85d–86a`).',
          ],
          bridgeRule:
            'Existence of Counter-Instance (*anamnēsis* / latent knowledge) refutes the false binary ("complete knowledge vs. total blankness") underlying P1.',
          conclusion:
            'Learning and inquiry are possible as recollection (*anamnēsis*); the soul is immortal (`81b–c`, `86b`), and we have a moral duty to inquire rather than yield to eristic laziness (`86b–c`).',
          classicObjection:
            'Socrates asks strongly leading questions and constructs the auxiliary `4×4` figure and diagonals (`84d–85a`), suggesting the boy acquires a brand-new perceptual insight rather than recovering pre-natal knowledge.',
          counterReply:
            'The diagram serves only as an occasioning cue; no sensory drawing could verify universal geometric necessity (e.g., that *every* diagonal square equals double the base square), nor could questions induce genuine conviction unless the mind already possessed latent rational standards to recognize necessity.',
          simpleSummaryHi:
            'Meno का चालाकी भरा सवाल है कि अगर तुम किसी चीज़ को पहले से जानते हो तो खोजने की क्या ज़रूरत, और बिल्कुल नहीं जानते तो उसे पहचानोगे कैसे (`80e`)। Socrates एक अनपढ़ गुलाम लड़के को ज्यामिति सिखाए बिना उससे सही `8` वर्ग फुट का वर्ग (विकर्ण यानी *diametros* पर) निकलवा कर दिखाते हैं कि ज्ञान का न होना पूरा खालीपन नहीं बल्कि दबे हुए ज्ञान को जगाना (*anamnēsis*) है। भले ही कोई कहे कि Socrates ने इशारे वाले सवाल पूछे, पर कागज़ की रेखाएं केवल याद दिलाने का बहाना हैं—गणितीय सच्चाई लड़का अपने भीतर से ही पहचानता है।',
        },
        {
          id: 'u2_arg2',
          title: 'The Hypothetical Argument on Virtue, Knowledge, and True Belief',
          proponent: 'Socrates',
          sourceWork: 'Plato, Meno 87b–99e (Reeve 2012)',
          premises: [
            'P1 (Guiding Hypothesis): Virtue is teachable if and only if virtue is knowledge (*epistēmē*) (`87c`, `89d`).',
            'P2 (Wisdom Argument): Virtue is always good and beneficial; non-rational traits (wealth, health, courage) benefit only when guided by wisdom (*phronēsis*), and harm under folly; hence virtue must be wisdom/knowledge (`87d–89a`).',
            'P3 (Empirical Counter-Test): If anything is teachable, there must be teachers and learners of it; yet neither Sophists (`91c–92b`) nor celebrated Athenian statesmen (`93c–94e`) can reliably transmit virtue, so virtue has no teachers (`96b–c`).',
            'P4 (Epistemic Bridge): Right practical guidance requires only *orthē doxa* (true belief), not *epistēmē* (true belief tethered by *aitias logismos*, `97a–98b`).',
          ],
          bridgeRule:
            'Modus Tollens on P3 (`¬Teachers → ¬Teachable`) + Biconditional P1 (`¬Teachable → ¬Knowledge`) + P4 (sufficiency of *orthē doxa* for civic success).',
          conclusion:
            'Ordinary civic virtue is neither innate nor taught as *epistēmē*, but operates through true belief granted by *theia moira* (divine dispensation, `99e`)—until someone discovers what virtue is in itself (`100b`).',
          classicObjection:
            'P2 and P3 yield a flat contradiction if P2 proves virtue is *epistēmē* while P3 proves it is not teachable.',
          counterReply:
            'Socrates resolves the clash by tightening P2 via P4 (`97a–99a`): wisdom/knowledge is not the *sole* guide to right action—*orthē doxa* also guides well, explaining how untaught statesmen act rightly without possessing teachable *epistēmē* (`99b–c`).',
          simpleSummaryHi:
            'Socrates परिकल्पना बनाते हैं कि सद्गुण (*aretē*) तभी सिखाया जा सकता है जब वह ज्ञान (*epistēmē*) हो (`87c`)। चूंकि सद्गुण हमेशा भला करता है, वह बुद्धि से जुड़ा होना चाहिए—पर जब वे देखते हैं कि न तो सोफिस्ट और न ही बड़े एथेंस के राजनेता अपने बेटों को सद्गुण सिखा पाए, तो लगता है कि सद्गुण सिखाया नहीं जा सकता। इसका हल वे *epistēmē* और *orthē doxa* (सच्ची राय) के फर्क से निकालते हैं: सही काम चलाने के लिए *orthē doxa* भी काफी है जो फिलहाल नेताओं को दैवी कृपा (*theia moira*) से मिलती दिखती है, पर पक्के ज्ञान के लिए कारण की समझ (*aitias logismos*) ज़रूरी है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ἀρετή',
          transliteration: 'aretē',
          tradition: 'Plato (*Meno*)',
          literalMeaning: 'Excellence, goodness of function',
          technicalMeaning:
            'Human moral and civic excellence—initially fragmented by Meno into role-specific duties ("a swarm") and provisionally analyzed by Socrates as wisdom (*phronēsis*) or true-belief-guided character.',
          simpleMeaningHi:
            'इंसान के चरित्र और कर्म की उत्कृष्टता या सद्गुण, जिसे Meno पहले भूमिकाओं के हिसाब से कई टुकड़ों (‘मधुमक्खियों के झुंड’) में बांट देता है, और Socrates अंत में बुद्धि (*phronēsis*) से जोड़ते हैं। यह बुराई या दुर्गुण (*kakia*) के विपरीत है।',
          contrastTerm: 'κακία (kakia, vice / badness)',
          sourceAnchor: 'Meno 70a, 72a–73c, 87d–89a',
        },
        {
          term: 'Ἀπορία',
          transliteration: 'aporia',
          tradition: 'Socratic / Plato',
          literalMeaning: 'No way out; impasse, perplexity',
          technicalMeaning:
            'Productive state of recognized ignorance (symbolized by the torpedo fish *narkē*) that dissolves false conceit of knowledge and sparks genuine desire to inquire.',
          simpleMeaningHi:
            'बौद्धिक उलझन या ऐसा सार्थक गतिरोध (जिसे टॉरपीडो मछली *narkē* के झटके से जोड़ा गया है) जो झूठे ज्ञान का घमंड तोड़कर सच खोजने की असली प्यास जगाता है। यह सब कुछ जानने के झूठे भ्रम (*pseudēs oiēsis*) का इलाज है।',
          contrastTerm: 'ψευδὴς οἴησις (false conceit of knowing)',
          sourceAnchor: 'Meno 80a–d, 84a–c',
        },
        {
          term: 'Ἀνάμνησις',
          transliteration: 'anamnēsis',
          tradition: 'Plato (*Meno*)',
          literalMeaning: 'Recollection, calling back to mind',
          technicalMeaning:
            'Process by which an immortal soul recovers latent *a priori* truths already possessed within itself when prompted by systematic questioning, breaking Meno\'s Paradox.',
          simpleMeaningHi:
            'अमर आत्मा के भीतर पहले से दबे हुए ज्ञान को सही सवालों के ज़रिए याद करके बाहर लाना, जो Meno के विरोधाभास का जवाब देता है। यह बाहर से रटकर सीखने (*mathēsis exōthen*) से बिल्कुल अलग प्रक्रिया है।',
          contrastTerm: 'μάθησις ἐξωθεν (external rote instruction)',
          sourceAnchor: 'Meno 81c–d, 85d–86b, 98a',
        },
        {
          term: 'Ἐπιστήμη vs. Ὀρθὴ δόξα',
          transliteration: 'epistēmē vs. orthē doxa',
          tradition: 'Plato (*Meno*)',
          literalMeaning: 'Knowledge/understanding vs. right/true opinion',
          technicalMeaning:
            'Both guide action equally well (as on the road to Larisa), yet *orthē doxa* is fleeting like an untethered Daedalus statue, whereas *epistēmē* is stabilized through explanatory understanding.',
          simpleMeaningHi:
            'सही काम करने में दोनों एक जैसे कारगर होते हैं (जैसे लारिसा का रास्ता जानना), पर *orthē doxa* बिना बंधी Daedalus की मूर्ति की तरह टिकती नहीं, जबकि *epistēmē* कारण की समझ से पक्की और टिकाऊ होती है।',
          contrastTerm: 'ἀληθὴς δόξα (true belief untethered)',
          sourceAnchor: 'Meno 97a–98b',
        },
        {
          term: 'Αἰτίας λογισμός',
          transliteration: 'aitias logismos',
          tradition: 'Plato (*Meno*)',
          literalMeaning: 'Calculation/reckoning of the cause or explanation',
          technicalMeaning:
            'The rational "tether" (*desmos*)—identified with *anamnēsis*—that explains *why* a true belief holds, transforming mutable true opinion into permanent *epistēmē*.',
          simpleMeaningHi:
            'कारण या तर्क का वह हिसाब (*desmos*)—जिसे *anamnēsis* कहा गया है—जो बताता है कि कोई बात सच *क्यों* है, और अस्थायी सच्ची राय को पक्के ज्ञान (*epistēmē*) में बांध देता है। यह बिना समझे मिलने वाली दैवी कृपा (*theia moira*) से अलग है।',
          contrastTerm: 'θεία μοῖρα (theia moira, divine dispensation without understanding)',
          sourceAnchor: 'Meno 98a, 99e–100a',
        },
      ],
    },
    {
      unitNumber: 3,
      unitTitle: 'Introduction to Aristotle',
      whatThisUnitCovers:
        'Presents Aristotle\'s foundational metaphysics and classification in the *Categories* (Barnes 1991, *Complete Works*): linguistic-ontological distinctions (homonymy, synonymy, paronymy), the fourfold ontological division ("said of" vs. "present in" a subject), the ten categories, and the primacy and six distinctive marks of substance (*ousia*).',
      simpleIntro:
        'Look around your room: there is a wooden desk, its brown color, its three-foot height, and its place beside the window. Notice a simple difference: ’brown’ or ’three feet’ cannot float in midair on their own—they need a desk or a cat to belong to! While Plato treated abstract Forms like ’Beauty’ as the most real things, his student Aristotle flipped the picture in his Categories. Concrete individual things—this horse, this person—are the bedrock of reality (primary substance), while qualities and sizes depend on them. Here we learn how Aristotle sorts everything into ten neat boxes.',
      simpleIntroHi:
        'अपने कमरे के चारों ओर देखिए: वहां एक लकड़ी की मेज है, उसका भूरा रंग है, तीन फीट ऊँचाई है और खिड़की के पास उसकी जगह है। एक सीधी बात पर गौर कीजिए: ’भूरापन’ या ’तीन फीट’ हवा में अकेले नहीं तैर सकते—उन्हें टिकने के लिए किसी मेज या बिल्ली का सहारा चाहिए! जहाँ Plato ने ’Beauty’ जैसे abstract Forms को सबसे ज्यादा real माना, वहीं उनके शिष्य **Aristotle** ने **Categories** में तस्वीर पलट दी। उनके लिए ठोस व्यक्तिगत चीज़ें—यह घोड़ा, यह इंसान—ही असली बुनियाद (**primary substance**) हैं, और बाकी सब उन पर निर्भर करते हैं।',
      readingGuides: [
        {
          citation: 'Aristotle — Categories (J. Barnes Ed., 1991, Complete Works, pp. 2–27)',
          simpleTakeaway:
            'Aristotle starts by sorting how words connect to things, then maps out ten basic ways anything can exist—such as what something is (a horse), its quality (white), its size (five feet), or where it is. Above all, he insists individual concrete things (this human, this horse) come first, because without them, colors and sizes would have nowhere to live.',
          deepInsight:
            'Categories 1–5 introduces homonymy, synonymy, and paronymy before constructing the fourfold ontological square via two cross-cutting relations: ’said-of’ (essential predication) and ’present-in’ (inherence). Aristotle’s anti-Platonic priority thesis elevates individual particulars as prōtē ousia (primary substance) over universals (deuterai ousiai) and identifies six marks of substance, including tode ti (’this somewhat’) and receiving contraries.',
          simpleTakeawayHi:
            'Aristotle पहले यह साफ करते हैं कि शब्द चीज़ों से कैसे जुड़ते हैं, और फिर किसी भी चीज़ के मौजूद होने के दस बुनियादी खाने (**Ten Categories**) बनाते हैं—जैसे वह क्या है (घोड़ा), उसका गुण (सफेद), उसका नाप (पाँच फीट) या वह कहाँ है। सबसे बढ़कर वे इस बात पर अड़ जाते हैं कि ठोस व्यक्तिगत चीज़ें (यह इंसान, यह घोड़ा) सबसे पहले आती हैं, क्योंकि उनके बिना रंग और आकार के रहने की कोई जगह ही नहीं बचेगी।',
          deepInsightHi:
            '**Categories** 1–5 **homonymy, synonymy** और **paronymy** को समझाने के बाद ’said-of’ (essential predication) और ’present-in’ (inherence) के ज़रिए चार खानों का **ontological square** बनाता है। Aristotle की anti-Platonic priority thesis व्यक्तिगत प्राणियों को **prōtē ousia** (primary substance) का दर्जा देती है और **deuterai ousiai** (universals) को दूसरे नंबर पर रखती है, साथ ही substance की छह निशानियाँ (जैसे **tode ti** और विरोधियों को ग्रहण करना) बताती है।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Homonymy, Synonymy, Paronymy & the Ten Categories',
          tier: 'Basic',
          simpleBasicsHi:
            'Aristotle **Categories** की शुरुआत शब्दों और चीज़ों के तीन रिश्तों से करते हैं: **homonymy** (नाम एक पर परिभाषा अलग, जैसे उड़ने वाला ’bat’ और क्रिकेट का ’bat’), **synonymy** (नाम भी एक और परिभाषा भी एक, जैसे शेर और हाथी दोनों ’animal’ हैं), और **paronymy** (नाम से जुड़ा बदला रूप, जैसे ’grammar’ से ’grammarian’)। फिर Chapter 4 में वे हर अकेले शब्द को **Ten Categories**—substance, quantity, quality, relation, place, time आदि—में बांटते हैं।',
          simpleDeepHi:
            'Aristotle के यहाँ *homōnyma* और *synōnyma* सिर्फ शब्द नहीं, बल्कि वे वास्तविक चीज़ें हैं जिनके नाम जुड़ते हैं (`1a1–15`)। Chapter 4 (`1b25–2a10`) में वे दिखाते हैं कि ये दस categories अकेले शब्द हैं जो किसी वाक्य में जुड़े बिना न सच होते हैं न झूठ—सत्य या असत्य सिर्फ तब पैदा होता है जब आप इन शब्दों को मिलाकर कोई दावा (जैसे ’Socrates दौड़ता है’) बनाते हैं।',
          layer1_whatIsIt:
            'Aristotle opens the *Categories* (`1a1–15`) by distinguishing three ways words connect to real things: *homonymy* (same name, different definition), *synonymy* (same name AND same definition), and *paronymy* (name derived with a grammatical inflection). In Chapter 4 (`1b25–2a10`), he classifies every uncombined word into **ten irreducible categories** of being and predication: Substance, Quantity, Quality, Relative, Where, When, Posture, Having, Doing, and Being-affected.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two objects are both called "bat"—a nocturnal flying mammal and a wooden cricket bat. Treating them as the same kind of thing commits a verbal blunder (*homonymy*). By contrast, both a lion and an elephant are called "animal" in the exact same biological sense (*synonymy*), and a person with *bravery* is called *brave* (*paronymy*). Sorting words before doing metaphysics prevents philosophers—including Platonists, Aristotle thinks!—from assuming that every single shared word ("good", "being", "white") names one single identical Form.',
          layer3_deepMechanism:
            'Trace Chapters 1 and 4 systematically (Barnes 1991, `1a1–2a10`): (1) **Linguistic-Ontological Trio (`1a1–15`)**: Note that in Aristotle\'s Greek, homonyms, synonyms, and paronyms are *things* (not merely words!): things are *homonymous* (*homōnyma*) when they share a name but differ in the account of being (*logos tēs ousias*) corresponding to that name (e.g., a real human and a painted portrait both called "animal"); *synonymous* (*synōnyma*) when both name and definition match (man and ox both called "animal"); *paronymous* (*parōnyma*) when named derivatively by inflection (grammarian from grammar). (2) **Uncombined Terms & Ten Categories (`1b25–2a10`)**: Expressions said *without combination* fall into ten maximally general kinds (*katēgoriai*): *ousia* (man, horse), *poson* (four-foot), *poion* (white, grammatical), *pros ti* (double, larger), *pou* (in the Lyceum), *pote* (yesterday), *keisthai* (sitting), *echein* (wearing shoes), *poiein* (cutting), *paschein* (being cut). Only when items are *combined* into an assertion (`2a4–10`, e.g., "man runs") does truth or falsity arise.',
          layer4_dialecticalObjections:
            'Later philosophers (including Kant in the *Critique of Pure Reason* and Gilbert Ryle) objected that Aristotle\'s list of ten categories looks empirically gathered from Greek grammar rather than deduced from a single principle, and that several categories (like Posture *keisthai* and Having *echein*) seem redundant subclasses of Relation or Quality. Defenders note that Aristotle\'s tenfold scheme maps directly onto the distinct *questions* one can ask about a primary individual ("What is it?", "How big?", "What sort?", "Related to what?", "Where?", "When?", etc.) and resists reducing non-substantial modes of being into one flat heap.',
          layer5_expertFrontierAndTrap:
            'Exam trap #1: In modern English, "synonym" means *two different words with the same meaning* (e.g., "big" and "large"). In Aristotle\'s *Categories* `1a6–12`, **synonymous things are two different entities sharing ONE name AND ONE definition** (Socrates and Bucephalus are synonymous *animals*)! Exam trap #2: Notice why Chapter 1 precedes Chapter 5: Aristotle later proves (`3a33–b9`) that secondary substances (species/genera) and differentiae are predicated **synonymously** of primary substances—meaning "man" gives Socrates not just a nickname, but his very essence (*logos tēs ousias*).',
          primarySource: 'Aristotle, Categories ch. 1 (1a1–15) & ch. 4 (1b25–2a10) (Barnes 1991)',
          recallAnchor: 'Aristotelian *synōnyma* = two things sharing *one* name + *one* definition (`1a6`); uncombined terms divide into 10 categories without truth-value (`1b25–2a10`).',
        },
        {
          id: 'u3_c2',
          name: 'The Fourfold Ontological Square: "Said Of" vs. "Present In"',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Chapter 2 में Aristotle दुनिया की हर चीज़ को दो आसान सवालों से चार खानों में बांटते हैं: (1) क्या यह किसी पर **’said of’** होता है (यानी उसकी असली जाति बताता है, जैसे Socrates पर ’Human’), और (2) क्या यह किसी में **’present in’** होता है (यानी उसमें चिपके हुए गुण की तरह है, जैसे Socrates में ’सफेदी’)? दोनों के हाँ-न मिलाने से चार साफ वर्ग बन जाते हैं।',
          simpleDeepHi:
            'Aristotle ’in a subject’ की कड़ी शर्त (`1a24–25`) रखते हैं कि वह चीज़ हिस्से की तरह नहीं होनी चाहिए और अपने आधार के बिना अलग नहीं रह सकती। इन दो पैमानों से चारों खाने साफ दिखते हैं: न said-of न in = **Primary Substance** (यह व्यक्ति); said-of पर in नहीं = **Secondary Substance** (Human जाति); in पर said-of नहीं = **Individual Accident** (यह खास सफेदी); और दोनों = **Universal Accident** (सफेदी सामान्य रूप से)।',
          layer1_whatIsIt:
            'In *Categories* Chapter 2 (`1a16–1b9`), Aristotle classifies everything that exists using two cross-cutting relations: **being said of a subject** (*kath\' hypokeimenou legesthai*, universal classification) and **being present in a subject** (*en hypokeimenō einai*, accidental inherence). Combining Yes/No along both axes produces a clean four-part ontological map of reality: (1) universal substances, (2) particular accidents, (3) universal accidents, and (4) primary individual substances.',
          layer2_whyItMattersAndAnalogy:
            'Think of describing Socrates: calling him "human" tells us *what kind of thing he essentially is* ("said of" him—essential predication), whereas calling him "tanned" or "knowing grammar" tells us *a non-essential trait riding on top of him* ("present in" him—inherence). Aristotle\'s matrix stops us from confusing essential kinds (which tell us *what* exists) with dependent properties (which need a host substance in order to exist at all).',
          layer3_deepMechanism:
            'Check the exact definitions and four cells (`1a20–1b9`, Barnes 1991): Aristotle strictly defines **"in a subject"** at `1a24–25` as *"what is in something, not as a part, and cannot exist separately from what it is in."* Cross-tabulating both relations yields four exhaustive classes: (1) **Said of a subject, NOT in a subject** → *Secondary/Universal Substances* (e.g., *Man* is said of individual Socrates, not in Socrates as an accident). (2) **In a subject, NOT said of a subject** → *Non-substantial Particulars / Individual Accidents* (e.g., *this particular instance of white* in this paper, or *this individual grammatical knowledge* in Socrates\' soul—individually dependent on its host and not universally predicable of anything below it). (3) **Both said of a subject AND in a subject** → *Universal Accidents / Secondary Non-substances* (e.g., *Knowledge* in general is *in* the soul and *said of* grammar). (4) **Neither in a subject NOR said of a subject** → *Primary Substances* (*prōtai ousiai*, e.g., the individual man Socrates, the individual horse—numerically one and indivisible, *atomon*, `1b6–9`).',
          layer4_dialecticalObjections:
            'A major interpretive controversy (Ackrill vs. Owen/Frede) disputes Cell 2 (*non-substantial particulars* like "this white" or "this individual grammar"). Ackrill reads `1a24–25` ("cannot exist separately from *what it is in*") strictly: Socrates\' particular whiteness is non-transferable and unique to Socrates (like modern *tropes*). Owen counters that "a certain white" might just mean a determinate shade like *chalk-white*, which cannot exist without *some* body or other, not uniquely *this* body. Either way, `1a24–25` proves that non-substances depend asymmetrically on substances for their existence.',
          layer5_expertFrontierAndTrap:
            'Two deadly exam traps lurk in `1a20–1b9`: First, **bodily parts are NOT "in a subject"**! Aristotle explicitly writes `"not as a part"` (`1a24`) because a hand or head is a *substantial part* of an animal, not an accident (`3a29–32`). Second, look at Aristotle\'s careful qualifier at `1b6–9`: "Things that are individual and numerically one are, without exception, not said of a subject, *yet nothing prevents some of them from being in a subject*—for the individual knowledge-of-grammar is one of the things in a subject." Thus "not said of a subject" holds of *both* Cell 2 and Cell 4; **only Cell 4 satisfies BOTH negatives (`¬SaidOf ∧ ¬In`)**!',
          primarySource: 'Aristotle, Categories ch. 2 (1a16–1b9) & ch. 3 (1b10–24) (Barnes 1991)',
          recallAnchor: '`¬SaidOf ∧ ¬In` = Primary Substance; `SaidOf ∧ ¬In` = Secondary Substance; `¬SaidOf ∧ In` = Individual Accident; `SaidOf ∧ In` = Universal Accident.',
        },
        {
          id: 'u3_c3',
          name: 'Primary vs. Secondary Ousia & the Anti-Platonic Priority Thesis',
          tier: 'Advanced',
          simpleBasicsHi:
            'Plato के लिए ’Horsehood’ का अमूर्त Form खेत में दौड़ते किसी असली घोड़े से ज्यादा real था, लेकिन Aristotle ने इसे उलट दिया। वे कहते हैं कि ठोस व्यक्तिगत चीज़ें (यह इंसान, यह घोड़ा) ही **Primary Substance (prōtai ousiai)** हैं, जबकि ’Human’ (species) या ’Animal’ (genus) जैसी जातियाँ केवल **Secondary Substances (deuterai ousiai)** हैं। अगर दुनिया में एक भी असली घोड़ा न बचे, तो ’Horsehood’ भी कहीं नहीं बचेगा।',
          simpleDeepHi:
            '`2b5–6` में Aristotle अपनी famous **anti-Platonic priority thesis** रखते हैं: अगर primary substances न हों, तो बाकी किसी भी चीज़ का होना नामुमकिन है (क्योंकि बाकी सब या तो इन्हीं पर टिके हैं या इन्हीं की जाति बताते हैं)। साथ ही वे species को genus से ज्यादा substance मानते हैं (`2b7–22`), क्योंकि ’Human’ कहना ’Animal’ कहने से ज्यादा सटीक जानकारी देता है (ध्यान दें: बाद की *Metaphysics* Z में यह बहस form की ओर मुड़ती है)।',
          layer1_whatIsIt:
            'In *Categories* Chapter 5 (`2a11–3a6`), Aristotle overturns Plato\'s ontology of transcendent Forms by naming concrete, everyday individuals (this horse, this human being) **primary substances** (*prōtai ousiai*), while demoting universal species ("human") and genera ("animal") to **secondary substances** (*deuterai ousiai*). Everything else in the universe exists only because it is predicated of or inheres in primary substances (`2b5–6`).',
          layer2_whyItMattersAndAnalogy:
            'For Plato, the eternal Form of Horsehood is more real than any living horse in a meadow, which merely "participates" in the Form. Aristotle flips the telescope around: without living horses like Secretariat and Bucephalus running around in the world, "Horsehood" and "Animality" would be empty abstractions with nothing to exemplify them. Primary substances are the concrete load-bearing pillars of reality; universals and qualities are features or classifications of those pillars.',
          layer3_deepMechanism:
            'Aristotle establishes the ontological hierarchy in three precision steps (`2a11–2b22`, Barnes 1991): (1) *Definition of Primary vs. Secondary (`2a11–19`)*: Primary *ousia*—that which is called substance most strictly, primarily, and most of all—is what is neither said of a subject nor in a subject. Secondary *ousiai* are the *species* (*eidē*) to which primary substances belong, plus the *genera* (*genē*) containing those species. (2) *The Dependence Thesis (`2a34–2b6`)*: All other items are either *said of* primary substances as subjects (species/genera) or *present in* primary substances as subjects (qualities, quantities, etc., e.g. color is in a body, hence in an *individual* body). Consequently, **"if the primary substances did not exist it would be impossible for any of the other things to exist"** (`2b5–6`). (3) *Species Prior to Genus (`2b7–22`)*: Within secondary substances, the species ("man") is *more* substance than the genus ("animal") because it lies nearer to primary substance and gives a more informative, distinctive answer to "What is this individual?"—while still standing to the genus just as primary substance stands to all else (`2b15–22`).',
          layer4_dialecticalObjections:
            'A Platonist (or *Metaphysics* Z critic) objects: how can concrete, perishable individuals like Socrates be ontologically primary if scientific knowledge (*epistēmē*) and definition target immutable universals, and if Aristotle himself later asks *what makes* Socrates a substance in *Metaphysics* Z (answering: his immanent substantial *form*, *eidos*)? Within the *Categories*, Aristotle brackets hylomorphic analysis of matter vs. form (Lewis 2009), working at a pre-physical level of predication where the indivisible individual (*atomon*) is the basic subject of all true statements; in *Metaphysics* Z, he deepens this by explaining *why* that individual has unity via its form without reverting to Platonic separated Forms.',
          layer5_expertFrontierAndTrap:
            'Compare *Categories* `2a11–2b6` directly with *Metaphysics* Z (VII) to avoid an Advanced/Expert confusion: in *Categories*, **the individual composite** (this human) is `prōtē ousia` and the species (*eidos*) is `deutera ousia`. In *Metaphysics* Z, **substantial form** (*eidos*) is called `prōtē ousia`! Why? Because *Categories* treats the unanalyzed empirical individual as the ultimate logical-ontological *subject* (`hypokeimenon`), whereas *Metaphysics* Z investigates the internal *cause of being* of that composite individual. Exam trap: note also that *Categories* `2a19–34` distinguishes how names/definitions transmit: things *said of* a subject (secondary substances) transmit **both** name and definition, whereas things merely *in* a subject (like "white") transmit usually at best the name (e.g., "white" body), never the definition of whiteness ("a certain color").',
          primarySource: 'Aristotle, Categories ch. 5 (2a11–3a6) (Barnes 1991); Lewis (2009)',
          recallAnchor: '`2b5–6`: without primary *ousiai* nothing else can exist; species > genus (`2b7–22`); *Categories* `prōtē ousia` = individual (contrast *Metaphysics* Z = form).',
        },
        {
          id: 'u3_c4',
          name: 'The Six Marks of Substance: Tode Ti, No Contraries, Receiving Contraries',
          tier: 'Expert',
          simpleBasicsHi:
            'Aristotle substance की छह खास निशानियाँ परखते हैं, जैसे किसी ’यह खास चीज़’ (**tode ti**) की तरह दिखना, या किसी के उल्टा (contrary) न होना। लेकिन अंत में वे बताते हैं कि substance का सबसे अनोखा गुण (`malista idion`) यह है कि वह खुद वही रहते हुए अपने अंदर विपरीत गुणों को बदल-बदल कर धारण कर सकता है—जैसे एक ही पत्ता वसंत में हरा और पतझड़ में लाल हो सकता है, या एक ही इंसान कभी शांत तो कभी गुस्सा हो सकता है।',
          simpleDeepHi:
            'पहली पाँच निशानियाँ substance के लिए पूरी तरह exclusive नहीं बैठतीं: ’not in a subject’ होना **differentiae** (’दो पैरों वाला’) पर भी लागू होता है, और कोई opposite न होना या ’कम-ज्यादा’ न होना **quantity** (जैसे ’तीन फीट’) में भी मिलता है। छठा परीक्षण (`4a10–4b19`) ही सटीक है: कोई बयान या राय भी सच से झूठ हो सकती है, पर वह खुद नहीं बदलती बल्कि दुनिया बदलती है; केवल **primary ousia** खुद भीतर से बदलकर विपरीत गुण लेती है।',
          layer1_whatIsIt:
            'After defining primary and secondary substance, Aristotle tests six diagnostic marks (`3a7–4b19`) to isolate what uniquely characterizes substance (*ousia*). While lacking inherence, having no contraries, and refusing degrees ("more or less") belong to substance alongside certain other categories, Aristotle concludes (`4a10–4b19`) that **the single most distinctive mark** (*malista idion*) of substance is its capacity, while remaining **numerically one and the same**, to receive contraries through its own change.',
          layer2_whyItMattersAndAnalogy:
            'An individual oak leaf can turn from green in spring to crimson in autumn while remaining *the exact same leaf*; an individual person can shift from ignorant to knowledgeable, or calm to angry, while staying one continuous person. By contrast, "greenness" itself can never become crimson, and a sentence like "Socrates is sitting" does not internally mutate from true to false—rather, Socrates himself gets up! Persistence through qualitative change is what anchors identity in the physical world.',
          layer3_deepMechanism:
            'Audit all six marks across *Categories* `3a7–4b19` (Barnes 1991) and notice which fail to be *exclusive* (*idion*) to substance: (1) **Not in a subject (`3a7–28`)**: true of all substances *and* their parts, *yet also true of differentiae* (e.g., "footed", "two-footed"), so not unique. (2) **Synonymous predication (`3a33–3b9`)**: shared by secondary substances and differentiae. (3) **Signifying a "this something" (*tode ti*, `3b10–23`)**: genuinely holds of **primary substance** (an indivisible numerical unit); secondary substances appear by grammatical form to signify a *tode ti*, yet actually signify **a certain qualification (*poion ti*)**—not a mere quality like "white", which qualifies nothing else, but an *essential* qualification marking off a kind of substance (`3b18–21`). (4) **No contrary (`3b24–32`)**: true of primary and secondary substances (nothing is the opposite of "man" or "Socrates"), *yet also true of definite quantities* like "two cubits" (`3b29`, `5b11`). (5) **No degrees (`3b33–4a9`)**: one human is not more human than another, nor more human today than yesterday (unlike white being more or less white). (6) **Most Distinctive Mark (`malista idion`, `4a10–4b19`)**: What is numerically one and the same can receive contraries (*tōn enantiōn dektikon*) by changing *in itself*.',
          layer4_dialecticalObjections:
            'Aristotle himself anticipates the sharpest counterexample (`4a21–4b13`): surely a **statement** (*logos*) or **belief** (*doxa*)—"he is sitting"—also remains numerically one and receives contraries, being *true* while Socrates sits and *false* after he stands! Aristotle delivers a brilliant realist reply (`4a34–b13`): even if we grant that statements/beliefs change truth-value, they do so **not by undergoing any alteration in themselves**, but wholly because the external *thing* (*pragma*)—the primary substance—changes! By contrast, a primary substance receives contraries *precisely because it changes within itself* (cold → hot, wicked → good).',
          layer5_expertFrontierAndTrap:
            'Notice two razor-sharp qualifications in Chapter 5: First, at `3b13–23`, why does Aristotle warn that secondary substance signifies *poion ti* rather than *poion* simpliciter? Because calling Socrates "man" does not assign an accidental quality like "pale"; it circumscribes *what kind of substance* he is (*poion ti* = a qualified essence). Second, at `4a10–21`, strictly speaking it is **primary substance** (not secondary substance, since "human" as a universal cannot turn pale and dark in itself, and an individual color cannot turn black without ceasing to exist!) that satisfies the *malista idion* criterion. Exam trap: never claim "not being in a subject" or "having no contraries" is *unique* (*idion*) to substance—Aristotle explicitly disqualifies both because differentiae aren\'t in a subject (`3a21`) and definite quantities lack contraries (`3b29`)!',
          primarySource: 'Aristotle, Categories ch. 5 (3a7–4b19) (Barnes 1991)',
          recallAnchor: '`tode ti` (primary) vs. `poion ti` (secondary, `3b10–23`); only primary *ousia* passes `malista idion` (`4a10–4b19`): changing *in itself* to receive contraries (unlike `logos`/`doxa`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'The Ontological Dependence Proof for Primary Ousia',
          proponent: 'Aristotle',
          sourceWork: 'Aristotle, Categories ch. 5, 2a34–2b6 (Barnes 1991)',
          premises: [
            'P1 (Exhaustive Classification): Everything other than primary substances is either *said of* primary substances as subjects (species and genera) or *present in* primary substances as subjects (qualities, quantities, and non-substantial universals, `2a34–35`).',
            'P2 (Illustration across both axes): "Animal" is predicated of "man" only because it is predicated of individual men (`2a36–b1`); "color" is in body only because it is in an individual body (`2b1–3`).',
            'P3 (Asymmetric Existential Dependence): Nothing *said of* a subject or *in* a subject can exist independently of its ultimate subjects (`1a24–25`, `2b3–5`).',
          ],
          bridgeRule:
            'Universal Instantiation + Asymmetric Ontological Dependence (`∀x (¬PrimaryOusia(x) → DependsOn(x, PrimaryOusia))`).',
          conclusion:
            'If primary substances did not exist, it would be impossible for any of the other things (secondary substances or any of the other nine categories) to exist (`2b5–6`).',
          classicObjection:
            'A Platonist counters that the *universal Form* ("Man Itself") explains *why* individual humans belong to a kind and retains intelligible being even if all terrestrial exemplars perish.',
          counterReply:
            'In the *Categories*, Aristotle rejects uninstantiated "separated" universals: a kind ("animal") has no detached reality apart from concrete individuals (`1b3–9`, `2b5–6`), and even species (`2b7–14`) are more genuinely substance than genera precisely because they stand closer to individual primary substances.',
          simpleSummaryHi:
            'Aristotle दिखाते हैं कि प्राथमिक द्रव्यों (*primary substances* जैसे यह खास इंसान या यह खास घोड़ा) के अलावा दुनिया की बाकी हर चीज़ या तो उनके बारे में जाति-प्रजाति के रूप में कही जाती है (*said of*, जैसे ‘मनुष्य’ या ‘पशु’) या उनके भीतर गुण की तरह मौजूद रहती है (*in*, जैसे इस शरीर में रंग)। चूंकि न कोई जाति और न कोई गुण बिना किसी ठोस आधार के अलग हवा में टिक सकता है, इसलिए अगर प्राथमिक द्रव्य न रहें तो बाकी नौ श्रेणियां और सार्वभौम जातियां भी अस्तित्व में नहीं रह सकतीं (`2b5–6`)। प्लेटोवादी जब अलग रहने वाले Forms की बात करते हैं, तो Aristotle *Categories* में उन्हें ठोस व्यक्तियों से अलग मानने से साफ इनकार करते हैं।',
        },
        {
          id: 'u3_arg2',
          title: 'Why Receiving Contraries Belongs Most Distinctively to Substance',
          proponent: 'Aristotle',
          sourceWork: 'Aristotle, Categories ch. 5, 4a10–4b19 (Barnes 1991)',
          premises: [
            'P1 (Criterion of *Malista Idion*): A mark belongs most distinctively (*idion*) to substance if and only if it belongs to substance and to no non-substance (`4a10–12`).',
            'P2 (Failure of non-substances): Individual non-substances (like this individual white color or this individual action) cannot remain numerically identical while receiving their contraries—this white cannot become black (`4a12–17`).',
            'P3 (Apparent counterexample of statements/beliefs): A numerically single statement or belief ("Socrates is sitting") seems to receive contraries by being true at one time and false at another (`4a21–28`).',
            'P4 (Internal-change asymmetry): A statement or belief undergoes *no internal change* when its truth-value flips; rather, the *thing itself* (*pragma*) changes (`4a34–b13`).',
          ],
          bridgeRule:
            'Refinement of Criterion (*receiving contraries via internal change of the subject itself*) eliminates the only rival candidate.',
          conclusion:
            'Being numerically one and capable of receiving contraries *by changing within itself* belongs uniquely to primary substance (`4b17–19`).',
          classicObjection:
            'Does a composite substance actually stay "numerically identical" when it gains or loses intrinsic properties, or does one substratum persist while a compound of substance + accident perishes?',
          counterReply:
            'Aristotle distinguishes between essential identity (which remains invariant—a human does not become *more or less* human, `3b33–4a9`) and accidental qualifications: Socrates remains *tode ti* (the same primary substance) while taking on successive contrary qualities.',
          simpleSummaryHi:
            'Aristotle पूछते हैं कि द्रव्य की सबसे खास पहचान (*malista idion*) क्या है—ऐसी विशेषता जो सिर्फ उसी में हो और कहीं न हो। सफेदी जैसा कोई एक गुण अपनी संख्या में एक रहते हुए काला नहीं हो सकता, पर विरोधी कह सकते हैं कि ‘Socrates बैठा है’ जैसा एक ही कथन या विश्वास पहले सच और फिर झूठ हो जाता है। Aristotle इसका करारा जवाब देते हैं कि कथन के अंदर खुद कोई बदलाव नहीं होता—बदलाव तो बाहर असल वस्तु में (बैठने से खड़े होने पर) होता है, इसलिए संख्या में एक रहते हुए अपने भीतर से विरोधी गुण ग्रहण करना केवल प्राथमिक द्रव्य का अनोखा गुण है (`4b17–19`)।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Οὐσία (Πρώτη vs. Δευτέρα)',
          transliteration: 'ousia (prōtē vs. deutera)',
          tradition: 'Aristotle (*Categories*)',
          literalMeaning: 'Being, entity, substance (first vs. second)',
          technicalMeaning:
            'Primary *ousia* (`prōtē ousia`) is the concrete individual (this human, this horse) that is neither said of nor in a subject; secondary *ousia* (`deutera ousia`) comprises its species and genus.',
          simpleMeaningHi:
            'प्राथमिक *ousia* (`prōtē ousia`) का मतलब यह खास ठोस व्यक्ति या घोड़ा है जो न किसी का गुण है न किसी पर कहा जाता है; द्वितीयक *ousia* (`deutera ousia`) उसकी प्रजाति और जाति को कहते हैं। इनका फर्क गैर-द्रव्य गुणों (*symbebēkos*) से है।',
          contrastTerm: 'συμβεβηκός (symbebēkos, accident / non-substance)',
          sourceAnchor: 'Categories ch. 5, 2a11–19, 2b5–22',
        },
        {
          term: 'Τόδε τι vs. Ποιόν τι',
          transliteration: 'tode ti vs. poion ti',
          tradition: 'Aristotle (*Categories*)',
          literalMeaning: 'A "this something" vs. a "such / certain qualification"',
          technicalMeaning:
            'Primary substance signifies an indivisible, numerically one *tode ti* ("this something"); secondary substance looks grammatically like a *tode ti* but actually signifies a *poion ti* (essential qualification of a kind).',
          simpleMeaningHi:
            'प्राथमिक द्रव्य एक खास, संख्या में एक ठोस चीज़ (*tode ti*) दिखाता है, जबकि द्वितीयक द्रव्य (‘मनुष्य’) व्याकरण में वैसा दिखते हुए भी असल में एक प्रकार की आवश्यक योग्यता (*poion ti*) बताता है, जो महज़ किसी आकस्मिक गुण (*poion*) से अलग है।',
          contrastTerm: 'ποιόν (accidental quality simpliciter)',
          sourceAnchor: 'Categories ch. 5, 3b10–23',
        },
        {
          term: 'Ὁμώνυμα / Συνώνυμα / Παρώνυμα',
          transliteration: 'homōnyma / synōnyma / parōnyma',
          tradition: 'Aristotle (*Categories*)',
          literalMeaning: 'Same-named / shared-definition-named / inflected-named',
          technicalMeaning:
            'Three ways *things* (not merely words) receive names: *homōnyma* share only a name (`1a1`); *synōnyma* share both name and essence-definition (`1a6`); *parōnyma* take a modified ending from another term (`1a12`).',
          simpleMeaningHi:
            'Aristotle शब्दों को नहीं बल्कि *चीज़ों* को तीन तरह से बांटते हैं: *homōnyma* (सिर्फ नाम एक, परिभाषा अलग), *synōnyma* (नाम और सार की परिभाषा दोनों एक), और *parōnyma* (दूसरे शब्द के रूप में बदलाव से बना नाम)।',
          contrastTerm: 'πολλαχῶς λεγόμενα (things said in many ways)',
          sourceAnchor: 'Categories ch. 1, 1a1–15',
        },
        {
          term: 'Καθ’ ὑποκειμένου vs. Ἐν ὑποκειμένῳ',
          transliteration: "kath' hypokeimenou vs. en hypokeimenō",
          tradition: 'Aristotle (*Categories*)',
          literalMeaning: 'Said of an underlying subject vs. present in a subject',
          technicalMeaning:
            'The two cross-cutting relations of Ch. 2: essential universal predication (*said of*, transmitting name and definition) versus non-part ontological dependence (*in a subject*, unable to exist separately).',
          simpleMeaningHi:
            'अध्याय 2 के दो मुख्य संबंध: ‘किसी विषय के बारे में कहा जाना’ (सार्वभौम जाति-प्रजाति का संबंध) और ‘किसी विषय में मौजूद रहना’ (आश्रित गुण जो अलग नहीं रह सकता)। इसमें शरीर के हिस्से (*meros ousias*) शामिल नहीं होते।',
          contrastTerm: 'μέρος οὐσίας (substantial part, excluded by `1a24`)',
          sourceAnchor: 'Categories ch. 2, 1a20–1b9',
        },
        {
          term: 'Κατηγορίαι',
          transliteration: 'katēgoriai',
          tradition: 'Aristotle (*Categories*)',
          literalMeaning: 'Predications, types of assertion',
          technicalMeaning:
            'The ten highest, irreducible kinds signified by uncombined expressions: Substance, Quantity, Quality, Relative, Where, When, Posture, Having, Doing, and Being-affected.',
          simpleMeaningHi:
            'बिना जुड़े अकेले शब्दों से बताए जाने वाले दस सबसे ऊंचे और मूल वर्ग: द्रव्य, मात्रा, गुण, संबंध, स्थान, समय, स्थिति, धारण, कर्म और प्रभावित होना। इनका फर्क पूरे वाक्यों (*ta kata symplokēn legomena*) से किया जाता है।',
          contrastTerm: 'τὰ κατὰ συμπλοκὴν λεγόμενα (assertions with combination)',
          sourceAnchor: 'Categories ch. 4, 1b25–2a10',
        },
      ],
    },
    {
      unitNumber: 4,
      unitTitle: 'Aristotle on the Nature of the Mind',
      whatThisUnitCovers:
        'Explores Aristotle\'s hylomorphic philosophy of mind in *De Anima* Books II–III (Shields trans., pp. 50–73): soul (*psuchē*) as the first actuality of an organic natural body, the nested hierarchy of life capacities, sense perception (*aisthēsis*) as receiving form without matter, imagination (*phantasia*), receptive vs. productive intellect (*nous*), and Aristotle\'s relevance to modern philosophy of mind.',
      simpleIntro:
        'Is your mind a separate ghost trapped inside a flesh-and-blood machine, or is it just electrical sparks in brain tissue? Aristotle offers a refreshing third option in De Anima (’On the Soul’). Think of an eye and its power to see, or an axe and its power to chop: you cannot separate the chopping power from the iron blade as a second physical object, yet the power isn’t just raw metal either. For Aristotle, soul (psuchē) is the living organization and active capacity of a natural body. In this unit, we trace life’s layered powers up to human intellect (nous).',
      simpleIntroHi:
        'क्या आपका मन शरीर नाम की मशीन में बैठा कोई अलग भूत है, या सिर्फ दिमाग के अंदर दौड़ती हुई बिजली की चिंगारियाँ? Aristotle **De Anima** (’On the Soul’) में एक ताज़ा तीसरा रास्ता दिखाते हैं। एक आंख और उसकी देखने की ताकत, या एक कुल्हाड़ी और उसकी काटने की ताकत के बारे में सोचिए: आप लोहे के ब्लेड से ’काटने की ताकत’ को खींचकर अलग जेब में नहीं रख सकते, फिर भी वह ताकत सिर्फ कच्चा लोहा नहीं है। Aristotle के लिए **soul (psuchē)** एक जीवित शरीर की अंदरूनी बनावट और काम करने की क्षमता है।',
      readingGuides: [
        {
          citation: 'Aristotle — De Anima (Christopher Shields Trans., 2016, pp. 50–73)',
          simpleTakeaway:
            'Aristotle explains that body and soul are like wax and the shape stamped into it—not two separate things glued together, but matter and its living form. Plants have souls that nourish and grow; animals add sensation and desire; humans add reason. Even more striking, while eyes need eyeballs to see, pure thinking (nous) grasps forms without needing one dedicated bodily organ.',
          deepInsight:
            'In De Anima II–III, Aristotle develops hylomorphism, defining psuchē as the first actuality (entelecheia) of an organic body potentially having life, structured as nested capacities where perception receives sensible form without matter. Book III.4–5 analyzes receptive intellect (nous) as unmixed and impassive (apathēs)—lacking a bodily organ—and raises the enduring debate over nous poiētikos (productive intellect) versus nous pathētikos.',
          simpleTakeawayHi:
            'Aristotle समझाते हैं कि शरीर और आत्मा मोम और उस पर लगी मुहर के आकार की तरह हैं—दो अलग चीज़ें जिन्हें चिपकाया गया हो ऐसा नहीं, बल्कि matter और उसका जीवित form। पौधों की आत्मा बढ़ने और पोषण का काम करती है; जानवरों में महसूस करने और चलने की ताकत जुड़ती है; और इंसानों में तर्क और विचार (**nous**) जुड़ता है। हैरानी की बात यह है कि देखने के लिए आंख चाहिए, पर शुद्ध सोच (**nous**) बिना किसी खास शारीरिक अंग के ही विचारों को पकड़ लेती है।',
          deepInsightHi:
            '**De Anima** II–III में Aristotle **hylomorphism** विकसित करते हैं, जहाँ **psuchē** को जीवन की क्षमता वाले प्राकृतिक **organic body** की **first actuality (entelecheia)** कहा गया है, और perception बिना matter के sensible form ग्रहण करता है। Book III.4–5 में **receptive nous** को बिना अंग के और **apathēs** (अप्रभावित) दिखाया जाता है, जिससे **nous poiētikos** (active intellect) बनाम **nous pathētikos** की लंबी बहस जन्म लेती है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Hylomorphism of Soul (Psuchē) as First Actuality of an Organic Body',
          tier: 'Basic',
          simpleBasicsHi:
            '**De Anima** II.1 में Aristotle न तो Plato की तरह आत्मा को शरीर से अलग भूत मानते हैं और न Democritus की तरह उसे महज़ भौतिक कण कहते हैं। इसके बजाय वे **Hylomorphism** देते हैं: आत्मा (**psuchē**) किसी प्राकृतिक **organic body** का **form** और उसकी **first actuality (entelecheia)** है। जैसे आंख का देखना आंख की आत्मा है—अगर देखना हमेशा के लिए चला जाए, तो वह आंख सिर्फ नाम की आंख रह जाती है।',
          simpleDeepHi:
            'Aristotle `412a6–413a10` में **first actuality** (जैसे भाषा जानना, भले अभी बोल न रहे हों) और **second actuality** (अभी बोलना) में फर्क करते हैं; आत्मा **first actuality** है क्योंकि वह सोते समय भी जीवित शरीर को संभाले रखती है। कुल्हाड़ी और आंख के उदाहरणों से वे साबित करते हैं कि आत्मा और शरीर का रिश्ता मोम और उसके आकार की तरह एक है—एक मृत आंख केवल **homonymously** ही आंख कहलाती है (`412b20`)।',
          layer1_whatIsIt:
            'In *De Anima* II.1 (`412a3–413a10`, Shields trans.), Aristotle rejects both Platonic substance-dualism (soul as a detachable ghost) and Democritean materialism (soul as fine physical atoms). Instead, he defines the soul (*psuchē*) hylomorphically as the **form** (*eidos*) and **first actuality** (*entelecheia hē prōtē*) of a natural **organic body** (*sōma physikon organikon*) that potentially has life.',
          layer2_whyItMattersAndAnalogy:
            'Think of the relationship between a piece of wax and the shape stamped into it, or an axe and its capacity to chop (`412b6–17`). You cannot pry the "chopping-ness" off a steel blade and lock it in a jar, nor is chopping-ness identical to raw iron ore. Likewise, asking whether soul and body are one makes as little sense as asking whether wax and its seal-shape are one (`412b6–9`): the soul is the unified organizational capacity that makes a living body alive.',
          layer3_deepMechanism:
            'Trace Aristotle\'s four precision moves in `II.1, 412a6–413a10`: (1) *Three Senses of Substance (`412a6–11`)*: Matter (*hylē*) is potentiality (*dynamis*); form (*eidos/morphē*) is actuality (*entelecheia*); the living creature is the hylomorphic composite. (2) *First vs. Second Actuality (`412a22–28`)*: Just as possessing knowledge (*epistēmē*) differs from actively contemplating (*theōrein*), soul is **first actuality** (possessing life-capacities, preserved even in deep sleep), whereas waking life activities (digesting, seeing, thinking) are *second actualities*. (3) *Organic Body (`412b5–6`)*: *Organikon* does not mean "made of organic carbon"—it means **equipped with organs/instruments** (roots and leaves in plants; eyes, heart, limbs in animals) serving life-functions. (4) *Eye & Axe Analogies (`412b10–413a1`)*: If an eye were an independent animal, *sight* would be its soul and the eyeball its matter; once sight disappears, a dead eye or carved stone eye is an "eye" only **homonymously** (`412b20–22`, recalling *Categories* `1a1`!).',
          layer4_dialecticalObjections:
            'Dualists object that *De Anima* II.1 reduces mental life to mere biological structure, while reductive physicalists complain that calling soul "form" adds nothing causal beyond physiological matter. Aristotle answers both in `II.1` (`412b6–9`) and `II.4` (`415b8–28`): first, form is not epiphenomenal—soul is the formal, final, and efficient **cause** (*archē*) of an organism\'s unified development and goal-directed behavior; second, unlike crude materialism, form explains why the exact same chemical matter turns into a corpse the moment functional organization collapses (so a corpse is a body only *homonymously*).',
          layer5_expertFrontierAndTrap:
            'Look at the startling parenthetical riddle at the very end of `II.1` (`413a8–9`): after saying soul is inseparable from body, Aristotle adds, *"Still, it is unclear whether the soul is the actuality of a body in the way a sailor is of a ship."* Why reopen that door immediately after slamming dualism? Because he anticipates *nous* (`III.4–5`), which lacks a bodily organ! Exam trap: NEVER say Aristotle defines soul as "actual perceiving/thinking" (that would be *second* actuality, meaning a sleeping person would lose their soul!); soul is **first actuality** (*entelecheia hē prōtē*, `412a27`). Also translate *organikon* accurately as "having functional organs / instrumental," NOT "organic chemistry."',
          primarySource: 'Aristotle, De Anima II.1, 412a3–413a10 (Shields trans., pp. 50–73)',
          recallAnchor: 'Soul = *first actuality* (*entelecheia hē prōtē*) of a natural *organic* (organ-equipped) body; wax/axe/eye analogies; dead eye = homonymous (`412b20`).',
        },
        {
          id: 'u4_c2',
          name: 'Nested Soul Capacities & Perception as Receiving Form Without Matter',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Aristotle जीवन की क्षमताओं को एक सीढ़ी (**nested hierarchy**) की तरह देखते हैं: पौधों में पोषण की शक्ति, जानवरों में उसमें जुड़कर महसूस करने व चलने की शक्ति, और इंसानों में इन सबके ऊपर सोचने की शक्ति। जब आपकी आंख लाल गुलाब देखती है, तो आंख खुद लाल नहीं हो जाती, बल्कि वह ठीक वैसे ही सिर्फ आकार और रंग को पकड़ लेती है जैसे मोम बिना लोहे की बने अंगूठी की छाप ले लेती है।',
          simpleDeepHi:
            'Book II.3 (`414b20`) में इस क्रम की तुलना triangle, quadrilateral और pentagon से की गई है, जहाँ पिछला रूप अगले के भीतर समाया रहता है। Book II.5 में **aisthēsis** (perception) को नुकसान पहुँचाने वाले बदलाव के बजाय अपनी क्षमता को बचाने वाला सुधार (**preservative actualization**) बताया गया है, और II.12 (`424a19–24`) में यह **logos** (अनुपात) के रूप में बिना matter के ग्रहण होता है—इसीलिए तेज शोर या चमक इंद्रिय का संतुलन बिगाड़ देती है।',
          layer1_whatIsIt:
            'Aristotle organizes living beings along a **nested hierarchy** of soul capacities (`II.2–4`)—nutritive (plants), perceptive/desiderative/locomotive (animals), and rational (humans)—and explains **sense perception** (*aisthēsis*, `II.5`, `II.12`) as a preservative transition from first actuality to active awareness in which a sense organ **receives the perceptible form without the matter**, like wax taking a gold ring\'s impression without absorbing any gold.',
          layer2_whyItMattersAndAnalogy:
            'When you see a scarlet rose, your eye does not sprout petals or become heavier with rose-petals, yet it genuinely grasps the rose\'s color and shape. Likewise, when wax takes a signet ring\'s crest (`424a19–21`), it captures the exact pattern *without* becoming gold or iron. This metaphor launched centuries of debate over how physical sense organs encode information about external objects without literally becoming those objects.',
          layer3_deepMechanism:
            'Unpack three interconnected doctrines (`II.2–5, II.12`, Shields trans.; Hamlyn 1993): (1) **Geometric Figure Hierarchy (`II.3, 414b20–33`)**: Just as triangle, quadrilateral, and pentagon form an ordered series with no separated generic "Figure" over and above them, and just as a triangle is potentially contained inside a quadrilateral, the nutritive capacity is presupposed inside the perceptive, and the perceptive inside the rational (for mortal beings). (2) **Methodological Order (`II.4, 415a14–22`)**: To study capacities (*dynameis*), examine their active exercises (*energeiai*), and prior to those, their correlative objects (*antikeimena*—food, color/sound, intelligibles). (3) **Two Kinds of Alteration & Receiving Form (`II.5, 417a21–b16`; `II.12, 424a17–b3`)**: Ordinary physical alteration (*alloiōsis*) destroys one contrary by its opposite (hot destroying cold). By contrast, moving from *possessing* sense-capacity (first actuality) to *actively perceiving* (second actuality) is a **preservation (*sōtēria*)** (`417b3`), not destruction. Because the sense organ rests at a **ratio/mean (*logos*, `424a2–10`, `424a24–28`)**, it receives form without matter—which explains why plants (lacking such a mean) cannot perceive and why blinding light or deafening thunder destroys perception by shattering the organ\'s ratio (`424a28–32`).',
          layer4_dialecticalObjections:
            'Modern Aristotle scholarship divides sharply over `II.12` (`424a17–24`, Nussbaum & Rorty 1995): **Literalists** (Richard Sorabji) argue that the eye-jelly (*korē*) literally takes on color qualitatively during perception ("ordinary physical change"), which functionalists adapt as physical realization; **Spiritualists** (Myles Burnyeat) counter that `II.5` (`417b2–16`) proves perceiving is *not* an ordinary physiological alteration at all—receiving form without matter means pure conscious awareness without material change in the organ, making Aristotelian mind incompatible with modern physicalism! A middle-ground reading notes that physical transduction inside the organ occurs *as a necessary condition*, yet perceiving itself is the formal awareness (*logos*) of the sensible.',
          layer5_expertFrontierAndTrap:
            'Be sure to distinguish Aristotle\'s three objects of perception (`II.6, 418a7–25`) and *phantasia* (`III.3, 427a17–429a9`): (1) **Proper perceptibles** (*idia*—color for sight, sound for hearing, where error is minimal); (2) **Common perceptibles** (*koina*—motion, rest, number, figure, magnitude, grasped across senses via the *common sense* `III.1–2`); (3) **Incidental perceptibles** (*kata symbebēkos*—seeing "the son of Diares" because this white shape happens to be him). And **phantasia** (`III.3`) is neither perception nor belief (*doxa*)—the sun *appears* a foot across even when astronomical *doxa* knows it is huge (`428b2–4`), defined (`429a1–2`) as a motion generated by actual sense perception. Exam trap: plants do *not* perceive in *De Anima* `424a32–b3` because they receive warmth/moisture *with* their matter rather than via a neutral *logos*!',
          primarySource: 'Aristotle, De Anima II.2–6, II.12, III.3 (Shields trans., pp. 50–73); Nussbaum & Rorty (1995)',
          recallAnchor: 'Geometric nesting (`414b20`); `II.5` = preservative actualization (`417b3`); `II.12` = wax/ring (`424a19`) + *logos* ratio (`424a24`); `III.3` = foot-wide sun (`428b3`).',
        },
        {
          id: 'u4_c3',
          name: 'Receptive Nous, Impassivity, and the Absence of a Bodily Organ',
          tier: 'Advanced',
          simpleBasicsHi:
            'Book III.4 में Aristotle सोचने की ताकत (**nous**) को समझाते हैं: अगर आपकी आंखों पर हमेशा के लिए हरा चश्मा चढ़ा हो, तो आप बाकी रंग साफ नहीं देख पाएंगे। चूंकि हमारी बुद्धि हर तरह के विचार और रूप को समझ सकती है, इसलिए **nous** खुद किसी भी भौतिक गुण से मिला हुआ नहीं (**amigēs**) हो सकता और न ही इसका आंख या कान जैसा कोई एक तय शारीरिक अंग होता है।',
          simpleDeepHi:
            'Anaxagoras की तर्ज पर Aristotle (`429a18–b5`) कहते हैं कि सबको जानने के लिए **nous** को **unmixed** और **apathēs** होना होगा। वे एक बड़ा सबूत देते हैं: तेज रोशनी देखने के बाद आंख चौंधिया जाती है (organ overload), पर कोई बहुत गहरा और कठिन विचार सोचने के बाद बुद्धि कमजोर नहीं होती बल्कि और तेज़ हो जाती है! इसलिए विचार करने से पहले बुद्धि किसी कोरी स्लेट (**unwritten tablet**, `429b31`) जैसी होती है।',
          layer1_whatIsIt:
            'In *De Anima* III.4 (`429a10–430a9`), Aristotle turns from perception to thought/intellect (*nous*). Just as sight must be receptive to all colors without being inherently colored, *nous* thinks *all* intelligible forms—and therefore must be **unmixed** (*amigēs*) with body, **impassive** (*apathēs*), possess **no bodily organ**, and exist prior to actual thought merely as potentiality, like an **unwritten writing tablet** (*grammateion*).',
          layer2_whyItMattersAndAnalogy:
            'If you put permanently green-tinted sunglasses on your eyes, everything looks muddy green and you cannot perceive pure blue or red clearly. Aristotle argues that if *nous* were inherently hot, wet, neural, or tied to a dedicated physical organ (like the eye or ear), that fixed physical nature would intrude like tinted glass (`429a20–21`) and restrict what it could think. Moreover, a loud bang deafens your ears afterward, whereas solving a brilliant mathematical proof leaves your intellect *sharper*, not exhausted, for simpler ideas (`429a29–b5`).',
          layer3_deepMechanism:
            'Trace the four-part argument of `III.4` (`429a13–430a9`, Shields trans.; Cohoe 2014): (1) *Analogy & Divergence with Perception (`429a13–24`)*: Thinking resembles perceiving insofar as both involve being impassively receptive of form (*apathēs*, `429a15`), yet unlike each sense (restricted to one sensory range), *nous* thinks *all things*. Endorsing **Anaxagoras** (`429a18–20`), to know all things *nous* must be **unmixed** (*amigēs*) so nothing alien hinders or blocks it. (2) *No Bodily Organ Argument (`429a24–b5`)*: *Nous* has no nature of its own except *being potential* (`429a21–22`), and cannot be mixed with body—otherwise it would have a physical quality (hot/cold) or a bodily organ (*organon*, `429a26`). Aristotle offers empirical proof from sensory overload (`429a29–b5`): excessive sensibles (dazzling light, crashing noise) impair the sense organ\'s capacity to perceive subtle objects immediately afterward, whereas thinking an *exceedingly intelligible* object leaves *nous* **better able** to think lesser objects! (3) *Writing Tablet Analogy (`429b30–430a2`)*: Before actively thinking, *nous* is actually none of existing things, "just as on a writing tablet (*grammateion*) on which nothing is actually written." (4) *Mind-Object Identity (`430a2–5`)*: In objects *without matter*, what thinks and what is thought are **identical** (*to auto esti to nooun kai to nooumenon*).',
          layer4_dialecticalObjections:
            'Contemporary neuroscientists and functionalists object forcefully: surely human thinking *does* suffer cognitive overload, brain injury, and anesthetic disruption—doesn\'t clinical neurology refute `429a29–b5`? Aristotle\'s own philosophy supplies a nuanced reply (highlighted in `I.4, 408b18–29` and `III.7–8, 431a16–17`): human discursive thinking depends on **phantasmata** (mental images provided by embodied *phantasia* and the brain/heart system); when the body ages or gets injured, *phantasia* and memory break down, *not* *nous* itself—explaining why mental fatigue feels real even if pure intellectual grasping of universal form has no single dedicated sense-organ like the retina.',
          layer5_expertFrontierAndTrap:
            'Carefully notice `429b10–22` (one of the densest passages in `III.4`): how does *nous* discriminate *water* (hylomorphic composite of form + matter) from *being-water* (the essence/form alone)? Aristotle suggests the intellect operates either via two distinct faculties or like a single line that is both straight and bent—using *phantasia*/perception for the concrete individual, and abstracting the intelligible form alone for its essence. Exam trap: **do NOT confuse Aristotle\'s "unwritten tablet" (`grammateion`, `429b31`) with John Locke\'s empiricist *tabula rasa*!** Locke\'s blank slate passively receives *sensory impressions* from outside; Aristotle\'s tablet illustrates *pure formal potentiality* that activates intelligible essences *with* the aid of productive *nous* (`III.5`), not passive sensory imprinting.',
          primarySource: 'Aristotle, De Anima III.4, 429a10–430a9 (Shields trans., pp. 50–73); Cohoe (2014)',
          recallAnchor: 'Anaxagoras unmixed (`429a18`) → no organ (`429a26`) → overload contrast (`429a29–b5`) → unwritten tablet (`429b31`) → immaterial identity (`430a3`).',
        },
        {
          id: 'u4_c4',
          name: 'Nous Poiētikos vs. Nous Pathētikos & Contemporary Philosophy of Mind',
          tier: 'Expert',
          simpleBasicsHi:
            '**De Anima** III.5 के बेहद छोटे हिस्से में Aristotle बुद्धि के दो रूप अलग करते हैं: एक जो सब कुछ ग्रहण करके बन जाती है (जिसे बाद में **nous pathētikos** कहा गया) और दूसरी जो सब कुछ रौशन करके सक्रिय करती है (**nous poiētikos**)। सोचिए एक अंधेरे कमरे में रंगीन पेंटिंग टंगी है—आपकी आंख ठीक होने पर भी बिना **light** के कुछ नहीं दिखता; वैसे ही सोए हुए विचारों को जगाने के लिए रोशनी जैसी सक्रिय बुद्धि चाहिए।',
          simpleDeepHi:
            '`430a10–25` में Aristotle प्रकृति के सामान्य नियम (matter बनाम efficient cause) को आत्मा के भीतर लागू करते हैं: **nous poiētikos** अलग हो सकने वाला (**chōristos**), **apathēs**, **amigēs** और शुद्ध गतिशीलता (**energeia**) वाला है जो मरता नहीं। इसके उलट **passive nous** नाशवान (**phthartos**) है, और Aristotle के प्रसिद्ध शब्द *ou mnēmoneuomen* (’हमें याद नहीं रहता’) के पीछे यही कारण है कि मृत्यु के बाद व्यक्तिगत स्मृतियाँ क्यों नहीं टिकतीं।',
          layer1_whatIsIt:
            'In the famously compressed five paragraphs of *De Anima* III.5 (`430a10–25`), Aristotle applies his universal nature dichotomy (matter vs. efficient cause) to intellect itself, distinguishing the intellect that **becomes all things** (later called *nous pathētikos*, passive/receptive intellect) from an intellect that **makes all things** (later called *nous poiētikos*, productive/active intellect)—likened to **light** turning potential colors into actual colors, and described as **separable, impassive, unmixed, essentially activity, and alone immortal and eternal**. This chapter marks the exact frontier where Aristotelian hylomorphism both anticipates and resists modern philosophy of mind.',
          layer2_whyItMattersAndAnalogy:
            'Even if your eyes are healthy and a painting hangs on the wall in a pitch-black gallery, you see zero colors. You need **light** to activate the painting\'s potential colors into actually visible colors (`430a15–17`). Similarly, latent concepts on the mind\'s "writing tablet" cannot think themselves into actual understanding without an intrinsic illuminating principle of intellectual activity (*nous poiētikos*).',
          layer3_deepMechanism:
            'Read every clause of `430a10–25` with precision (Shields trans.; Cohoe 2014): (1) *Universal Principle (`430a10–14`)*: In every class of things in nature, there is something functioning as **matter** (potentially all things in that genus) and another functioning as **causal/productive principle** (*to aition kai poiētikon*, like craft *technē* to material); therefore these differences must exist in the soul (*en tē psuchē*). (2) *Two Intellects (`430a14–17`)*: One intellect is such by **becoming all things**; the other by **making all things** (*tō panta poiein*), like a state (*hexis*) such as **light** (*phōs*), which makes potential colors into actual colors. (3) *Properties of Productive Nous (`430a17–25`)*: This intellect is **separable** (*chōristos*), **impassive** (*apathēs*), and **unmixed** (*amigēs*), being in its essence **activity** (*tē ousia ōn energeia*)—always superior to what is passive (`430a18–19`). (4) *Immortality & Memory Caveat (`430a22–25`)*: When separated, it alone is just what it is, and **"this alone is immortal and eternal"** (*touto monon athanaton kai aidion*). Yet **"we do not remember"** (*ou mnēmoneuomen*), because this principle is impassive, whereas the **passive intellect (*pathētikos nous*) is perishable (*phthartos*)**, and without this [or: without passive intellect / without productive intellect] nothing thinks (`430a24–25`).',
          layer4_dialecticalObjections:
            'For 2,300 years, commentators have split over **who/what productive *nous* is**: (a) **Alexander of Aphrodisias & Averroes** identify *nous poiētikos* with a single cosmic or divine Mind (Aristotle\'s Unmoved Mover of *Metaphysics* XII) illuminating all human minds from outside—which neatly preserves personal mortality while explaining `430a23` ("immortal and eternal"). (b) **Thomas Aquinas & contemporary defenders (like Caleb Cohoe 2014)** argue Aristotle explicitly states both differences exist *"in the soul"* (`430a13`), making productive *nous* an intrinsic faculty of each human soul responsible for abstracting universal concepts from sensory *phantasmata*. Meanwhile, in **modern philosophy of mind** (Nussbaum & Rorty 1995), Aristotle is widely celebrated as a precursor to **non-reductive functionalism** (mind as functional organization of organic matter, `II.1`), yet `III.4–5` explodes neat physicalist functionalism: Aristotle denies that higher rational understanding (*nous*) is realized by any bodily organ, placing a stark dualist-leaning ceiling on hylomorphism!',
          layer5_expertFrontierAndTrap:
            'Watch three elite textual subtleties in `III.5`: First, **Aristotle never actually writes the exact phrase *nous poiētikos* in `430a10–25`**—he uses the verbal phrase *"the intellect by making all things"* (*ho tō panta poiein*, `430a15`), whereas *pathētikos nous* appears explicitly at `430a24`! Second, the closing clause (`430a25`, *kai aneu toutou outhen noei*, "and without this nothing thinks") is syntactically ambiguous: does `toutou` refer to *passive intellect* (meaning individual human thinking requires perishable *phantasia*/passive intellect, explaining why we lose personal episodic memory after death) or to *productive intellect* (meaning no thought happens without active illumination)? Third, explain why **computational functionalism** only captures Aristotle *partially*: functionalism treats psychological states as *substrate-neutral* software runnable equally on silicon or carbon, whereas Aristotle\'s hylomorphism insists biological soul-functions require *specifically suited organic matter* (`I.3, 407b20–26`—no Pythagorean transmigration into arbitrary bodies!), while *nous* goes the opposite way by needing *no bodily organ at all*.',
          primarySource: 'Aristotle, De Anima III.5, 430a10–25 (Shields trans., pp. 50–73); Cohoe (2014); Nussbaum & Rorty (1995)',
          recallAnchor: '`III.5` (`430a10–25`): `en tē psuchē` split + *light* analogy → *chōristos, apathēs, amigēs, energeia* → `phthartos` passive *nous* explains `ou mnēmoneuomen`.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'The Hylomorphic Axe/Eye Argument Against Dualism & Materialism',
          proponent: 'Aristotle',
          sourceWork: 'Aristotle, De Anima II.1, 412a19–413a9 (Shields trans.)',
          premises: [
            'P1 (Ontological Division): Every natural living body is a composite of *matter* (potentiality, `dynamis`) and *form* (actuality, `entelecheia`), and the body\'s matter possesses life potentially (`412a6–21`).',
            'P2 (Levels of Actuality): An organism remains alive even when asleep without exercising its capacities; hence soul is *first actuality* (possession of capacities), not *second actuality* (active exercise, `412a22–28`).',
            'P3 (Axe & Eye Analogies): Just as "being an axe" is the functional essence of an axe and "sight" is the formal essence of an eye—leaving a dead eye an eye only *homonymously* (`412b10–22`)—life-capacities cannot exist as an independent substance apart from the organized body, nor can raw chemical matter constitute a living eye without form (`412b6–9`).',
          ],
          bridgeRule:
            'Hylomorphic Unity (`Matter + First-Actuality Form = One Living Composite`) rules out both separable corpse-ghost dualism and bare material aggregation.',
          conclusion:
            'The soul is the first actuality of a natural organic body (`412b5–6`), and soul and body are one in the way wax and its stamped shape are one (`412b6–9`)—except for any intellectual capacity lacking a bodily organ (`413a4–9`).',
          classicObjection:
            'Reductive physicalists argue that "first actuality" simply supervenes on neurochemical micro-structure, while Cartesian dualists object that subjective consciousness could exist without any physical body.',
          counterReply:
            'Against reductivism, Aristotle shows a corpse preserves identical chemical elements moments after death yet lacks *every* psychological predicate except homonymously (`412b20–22`). Against Cartesianism, emotions like anger (`I.1, 403a16–28`) are essentially *enmattered accounts* (*logoi enhyloi*)—both desire for retaliation and boiling of blood around the heart.',
          simpleSummaryHi:
            'हर जीवित शरीर पदार्थ (*matter* = क्षमता) और रूप (*form* = वास्तविकता, *entelecheia*) का मेल है, और सोते समय भी जीवित रहने का मतलब है कि आत्मा पहली वास्तविकता (*first actuality*—क्षमता का होना, न कि हर पल उसका सक्रिय इस्तेमाल) है। कुल्हाड़ी और आंख के उदाहरण से Aristotle समझाते हैं कि जैसे आंख की देखने की ताकत ही उसका असली रूप है और मरी हुई आंख केवल नाम मात्र की (*homonymously*) आंख रह जाती है, वैसे ही आत्मा शरीर से अलग कोई भूत नहीं बल्कि जीवित शरीर की कार्यात्मक व्यवस्था है। रासायनिक पदार्थ तो मौत के तुरंत बाद भी वही रहते हैं, पर आत्मा के बिना वे जीवित कर्म नहीं कर सकते।',
        },
        {
          id: 'u4_arg2',
          title: 'The Anaxagorean Argument That Nous Has No Bodily Organ',
          proponent: 'Aristotle',
          sourceWork: 'Aristotle, De Anima III.4, 429a13–429b5 (Shields trans.)',
          premises: [
            'P1 (Scope of Intellect): Unlike each sensory faculty (restricted to color, sound, or flavor), *nous* is capable of thinking *all* intelligible forms (`429a18`).',
            'P2 (Anaxagorean Interference Principle): Anything that possesses a determinate intrinsic nature or is mixed with a bodily quality intrudes upon and blocks alien forms—just as a colored fluid or fixed bodily organ limits what a sense can register (`429a18–24`).',
            'P3 (Sensory vs. Intellectual Overload Test): Intense perceptibles (blinding light, loud sound) temporarily impair a sense\'s bodily organ, whereas grasping an intensely intelligible object enhances rather than degrades *nous*\'s capacity to think lesser objects (`429a29–b5`).',
          ],
          bridgeRule:
            'Universal Cognitive Receptivity + Empirical Divergence from Organ-Dependent Overload (`P1 + P2 + P3`).',
          conclusion:
            '*Nous* must be unmixed (*amigēs*), impassive (*apathēs*), and **without any bodily organ** (`429a24–27`), existing prior to thought as pure potentiality (the unwritten tablet, `429b31`).',
          classicObjection:
            'Brain damage, drunkenness, and aging manifestly impair human reasoning, contradicting the claim that thought has no bodily organ.',
          counterReply:
            'Aristotle explains (`I.4, 408b18–29`; `III.7, 431a16–17`) that human reasoning depends on sensory *phantasmata* stored in bodily organs; damage impairs the embodied imagination/memory substrate that feeds *nous*, not *nous*\'s own organ-free formal receptivity.',
          simpleSummaryHi:
            'हर इंद्रिय सिर्फ अपने खास विषय (रंग या आवाज़) तक सीमित है, पर बुद्धि (*nous*) सभी बुद्धिगम्य रूपों को सोच सकती है। Anaxagoras के सिद्धांत से Aristotle तर्क देते हैं कि अगर *nous* का अपना कोई तय भौतिक स्वभाव या शरीर का अंग होता, तो वह बीच में आकर बाकी रूपों को समझने में रुकावट डालता—और बहुत तेज़ रोशनी से आंख तो चौंधिया जाती है, पर गहरी सच्चाई समझने के बाद बुद्धि और तेज़ होती है (`429a29–b5`)। बुढ़ापे या शराब से सोच कमजोर पड़ने की आपत्ति पर Aristotle कहते हैं कि दिमाग की चोट कल्पना (*phantasmata*) वाले अंगों को बिगाड़ती है, खुद *nous* का कोई शारीरिक अंग नहीं है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ψυχή',
          transliteration: 'psuchē',
          tradition: 'Aristotle (*De Anima*)',
          literalMeaning: 'Breath, life-principle, soul',
          technicalMeaning:
            'Not an immaterial ghost, but the form (*eidos*) and first actuality of an organic natural body—the integrated principle of nutrition, perception, locomotion, and thought.',
          simpleMeaningHi:
            'Aristotle के लिए आत्मा कोई अलग भूत नहीं बल्कि अंगों वाले प्राकृतिक शरीर का रूप (*eidos*) और पहली वास्तविकता है—जो पोषण, संवेदन, गति और सोचने का एकीकृत सिद्धांत है। यह क्षमता रूपी शरीर (*sōma*) का पूरक है।',
          contrastTerm: 'σῶμα (sōma, natural body as potentiality / matter)',
          sourceAnchor: 'De Anima II.1, 412a19–b9',
        },
        {
          term: 'Ἐντελέχεια ἡ πρώτη',
          transliteration: 'entelecheia hē prōtē',
          tradition: 'Aristotle (*De Anima*)',
          literalMeaning: 'First actuality / state of complete possession',
          technicalMeaning:
            'Possessing an organized capacity (like knowing grammar while asleep or having sight), distinguished from *second actuality* (actively contemplating or seeing).',
          simpleMeaningHi:
            'किसी क्षमता का पूरी तरह हासिल होना (जैसे सोते समय भी व्याकरण जानना या देखने की शक्ति रखना), जो उसके सक्रिय इस्तेमाल यानी दूसरी वास्तविकता (*energeia / theōrein*) से अलग स्तर है।',
          contrastTerm: 'ἐνέργεια / θεωρεῖν (second actuality / active exercise)',
          sourceAnchor: 'De Anima II.1, 412a22–28',
        },
        {
          term: 'Αἴσθησις',
          transliteration: 'aisthēsis',
          tradition: 'Aristotle (*De Anima*)',
          literalMeaning: 'Sensation, sense perception',
          technicalMeaning:
            'Preservative actualization of a sensory ratio (*logos*) in which an organ receives the perceptible form without the matter, analogous to wax receiving a signet ring\'s impression.',
          simpleMeaningHi:
            'इंद्रिय-ज्ञान एक सुरक्षित पूर्णता है जिसमें इंद्रिय अंग बिना पदार्थ को अंदर लिए केवल वस्तु का संवेद्य रूप ग्रहण करता है—जैसे मोम अंगूठी का सोना लिए बिना उसकी छाप ले लेता है। यह किसी वस्तु को नष्ट करने वाले बदलाव (*alloiōsis phthartikē*) से अलग है।',
          contrastTerm: 'ἀλλοίωσις φθαρτική (destructive ordinary alteration)',
          sourceAnchor: 'De Anima II.5, 417b2–16; II.12, 424a17–b3',
        },
        {
          term: 'Φαντασία',
          transliteration: 'phantasia',
          tradition: 'Aristotle (*De Anima*)',
          literalMeaning: 'Appearing, imagination, mental representation',
          technicalMeaning:
            'A movement produced by actual sense perception—distinct from both perception (can occur in sleep, often false) and belief (*doxa*, requires no conviction, as the sun appears a foot wide).',
          simpleMeaningHi:
            'सक्रिय इंद्रिय-ज्ञान से पैदा होने वाली मानसिक छवि या प्रतीति—जो प्रत्यक्ष से अलग है (सपने में भी दिखती है और अक्सर गलत होती है) और विश्वास (*doxa*) से भी अलग है (सूरज एक फुट चौड़ा *दिखता* है, भले हम *मानते* न हों)।',
          contrastTerm: 'δόξα / ὑπόληψις (belief / judgment with conviction)',
          sourceAnchor: 'De Anima III.3, 427a17–429a9',
        },
        {
          term: 'Νοῦς ποιητικός / Νοῦς παθητικός',
          transliteration: 'nous poiētikos / nous pathētikos',
          tradition: 'Aristotle (*De Anima* III.5)',
          literalMeaning: 'Productive/active intellect vs. passive/receptive intellect',
          technicalMeaning:
            'The twofold distinction inside the soul (`430a10–25`): the intellect that *makes all things* (like light—separable, impassive, unmixed, eternal) versus the perishable intellect that *becomes all things*.',
          simpleMeaningHi:
            'आत्मा के भीतर की दोहरी बुद्धि (`430a10–25`): एक *सक्रिय बुद्धि* जो रोशनी की तरह सब कुछ स्पष्ट करती है (अलग, निर्विकार, अमर) और दूसरी *निष्क्रिय बुद्धि* जो सब कुछ बनती है और नश्वर है।',
          contrastTerm: 'γραμματεῖον (the unwritten tablet of III.4)',
          sourceAnchor: 'De Anima III.4–5, 429b30–430a25',
        },
      ],
    },
  ],
  assessments: {
    mcqs: [
      {
        id: 'sem1_dsc2_mcq_01',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Rejection of Euthyphro\'s First Definition & the Nature of Eidos',
        sourceAnchor: 'Plato, Euthyphro 5d–6e (Reeve 2012)',
        stem: 'When Euthyphro first defines piety as "doing what I am doing now: prosecuting the wrongdoer" (`Euthyphro` 5d–e), why does Socrates reject his answer?',
        stemHi: 'जब Euthyphro पहली बार पवित्रता (*piety*) की परिभाषा देता है कि ‘जो मैं अभी कर रहा हूं—गलत करने वाले पर मुकदमा चलाना—वही पवित्रता है’ (`Euthyphro` 5d–e), तो Socrates उसका जवाब क्यों ठुकरा देते हैं?',
        options: [
          'Because Euthyphro\'s own action against his father is demonstrably impious under Athenian homicide law.',
          'Because an example does not state the single Form (*eidos*) present in all pious acts that serves as a standard (*paradeigma*) for judging disputed cases.',
          'Because piety cannot be defined in language at all and is strictly an ineffable mystical state.',
          'Because only the King Archon, not private citizens, has authority to define religious concepts.',
        ],
        optionsHi: [
          'क्योंकि एथेंस के हत्या कानून के तहत अपने पिता पर मुकदमा चलाना खुद Euthyphro का अधर्म है',
          'क्योंकि एक अकेला उदाहरण वह एकल रूप (*eidos*) नहीं बताता जो सभी पवित्र कामों में मौजूद हो और विवादित मामलों को परखने का पैमाना (*paradeigma*) बने',
          'क्योंकि पवित्रता को भाषा में परिभाषित ही नहीं किया जा सकता और वह केवल एक रहस्यमय अनुभव है',
          'क्योंकि धार्मिक शब्दों की परिभाषा केवल King Archon दे सकता है, आम नागरिक नहीं',
        ],
        correctIndex: 1,
        correctExplanation:
          'At `6d–e`, Socrates explains that he did not ask for one or two of the many pious acts, but for the single Form (*eidos* / *idea*) itself by which all pious acts are pious, so that he can use it as a standard (*paradeigma*) to test any disputed act.',
        teachingTakeaway:
          'Socratic definition seeks the universal essence (*ti esti*) that covers and explains every instance—never an isolated specimen.',
        explanationHi:
          '`6d–e` पर Socrates साफ कहते हैं कि उन्होंने एक-दो उदाहरण नहीं मांगे थे, बल्कि वह एकल रूप (*eidos / idea*) मांगा था जिसकी वजह से हर पवित्र काम पवित्र कहलाता है और जिसे पैमाने (*paradeigma*) की तरह इस्तेमाल किया जा सके। सुकराती परिभाषा हमेशा किसी एक नमूने के बजाय सार्वभौम सार (*ti esti*) की मांग करती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Premature Moral Verdict Trap',
            whyTempting:
              'Euthyphro\'s relatives strongly condemn his prosecution (`4d–e`), making it look like Socrates thinks the act is obviously impious.',
            refutation:
              'Socrates explicitly refuses to judge whether prosecuting his father is pious until he first learns the definition of piety (`5c–d`, `15d–e`).',
          },
          2: {
            trapName: 'Anti-Rationalist Mysticism Trap',
            whyTempting:
              'The dialogue ends in *aporia* (`15e`), tempting readers to think Socrates believes piety is undefinable.',
            refutation:
              'Socrates never abandons the demand for a reasoned account (*logos*); in `6d–e`, he insists there *is* one identical *eidos* that ought to be articulated.',
          },
          3: {
            trapName: 'Legal Conventionalism Trap',
            whyTempting:
              'The dialogue takes place at the King Archon\'s porch (`2a`), where impiety trials are filed.',
            refutation:
              'Socrates never defers conceptual definitions to civic magistrates; *elenchus* tests any claimant—priest, politician, or citizen—by rational consistency alone.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_02',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Gods\' Disagreement & Value vs. Measurement',
        sourceAnchor: 'Plato, Euthyphro 7a–8b (Reeve 2012)',
        stem: 'How does Socrates refute Euthyphro\'s second definition ("what is dear to the gods is pious", `Euthyphro` 7a)?',
        stemHi: 'Socrates Euthyphro की दूसरी परिभाषा (‘जो देवताओं को प्रिय है, वही पवित्र है’, `Euthyphro` 7a) का खंडन कैसे करते हैं?',
        options: [
          'He argues that gods disagree over moral values like justice and goodness (unlike calculable number or weight), making the same thing both loved and hated by different gods—and thus both pious and impious.',
          'He demonstrates that the Homeric gods do not exist and therefore cannot love or hate human actions.',
          'He shows that Euthyphro\'s father committed no crime, proving the gods have no reason to be angry.',
          'He argues that if all gods loved the same act, humans would have no free will to choose piety.',
        ],
        optionsHi: [
          'वे तर्क देते हैं कि देवता गिनती या वजन के बजाय न्याय और भलाई जैसे नैतिक मूल्यों पर आपस में झगड़ते हैं, जिससे एक ही काम कुछ देवताओं को प्रिय और कुछ को अप्रिय—यानी एक साथ पवित्र और अपवित्र—बन जाता है',
          'वे साबित करते हैं कि होमर के देवता अस्तित्व में ही नहीं हैं, इसलिए वे किसी काम से प्यार या नफरत नहीं कर सकते',
          'वे दिखाते हैं कि Euthyphro के पिता ने कोई अपराध नहीं किया था, इसलिए देवताओं के गुस्से की कोई वजह नहीं है',
          'वे कहते हैं कि अगर सभी देवता एक ही काम को पसंद करेंगे तो इंसानों के पास चुनने की आज़ादी नहीं बचेगी',
        ],
        correctIndex: 0,
        correctExplanation:
          'At `7b–8b`, Socrates gets Euthyphro to agree that gods quarrel not over number, size, or weight (settled easily by counting, measuring, or weighing, `7b–c`), but over the just and unjust, noble and shameful (`7d`). Hence the same act can be loved by Zeus and hated by Cronus, becoming simultaneously pious and impious (`8a`).',
        teachingTakeaway:
          'Plato uses the distinction between objective measurement and contested value disputes (`7b–d`) to defeat unqualified divine-approval definitions.',
        explanationHi:
          '`7b–8b` पर Socrates यह मनवा लेते हैं कि देवता संख्या, आकार या वजन पर नहीं झगड़ते (क्योंकि उन्हें नाप-तौलकर सुलझाया जा सकता है), बल्कि न्याय-अन्याय और अच्छे-बुरे पर बंटते हैं। इसलिए एक ही काम अलग-अलग देवताओं को प्यारा और नफरत लायक दोनों हो सकता है, जिससे वह एक साथ पवित्र और अपवित्र हो जाएगा।',
        distractorAnalysis: {
          1: {
            trapName: 'Atheistic Projection Trap',
            whyTempting:
              'Socrates expresses skepticism about traditional myths of divine war (`6a–c`), leading some readers to assume he denies gods exist.',
            refutation:
              'Socrates does not deny divine existence; on the contrary, he accepts the premise of Euthyphro\'s own theology (`7b`, `8a`) to generate an internal contradiction.',
          },
          2: {
            trapName: 'Factual Innocence Trap',
            whyTempting:
              'Students recall the unusual facts of the dependent laborer\'s death in Naxos (`4c–d`).',
            refutation:
              'Socrates accepts the case facts provisionally and tests *the definition* itself—even a different act could trigger divine disagreement under Euthyphro\'s formula (`8a`).',
          },
          3: {
            trapName: 'Anachronistic Free-Will Trap',
            whyTempting:
              'Later Christian theology debates divine foreknowledge and human freedom.',
            refutation:
              'Free will plays zero role in `7a–8b`; the logical flaw is strictly that polytheistic conflict turns one act into both *hosion* and *anhosion*.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_03',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Reason, the Expert vs. Many, and Living Well in Crito',
        sourceAnchor: 'Plato, Crito 46b–48b (Reeve 2012)',
        stem: 'Consider the following statements regarding Plato\'s *Crito* (`46b–48b`):\nAssertion [A]: Socrates insists that Crito should disregard what the majority (*hoi polloi*) think about escaping prison and heed only the expert who understands justice.\nReason [R]: Just as following ignorant crowd advice over a skilled trainer ruins the body, following unjust majority opinion damages the soul—which is far more precious than mere biological survival (*zēn*).',
        stemHi: 'प्लेटो के *Crito* (`46b–48b`) के बारे में नीचे दिए गए कथनों पर विचार करें:\nAssertion [A]: Socrates ज़ोर देते हैं कि Crito को जेल से भागने के बारे में भीड़ (*hoi polloi*) की राय की परवाह छोड़ देनी चाहिए और केवल न्याय के जानकार विशेषज्ञ की बात सुननी चाहिए।\nReason [R]: जैसे अनजान भीड़ के कहने पर चलने से और प्रशिक्षक की अनदेखी से शरीर बर्बाद हो जाता है, वैसे ही अन्यायपूर्ण बहुमत की बात मानने से आत्मा को नुकसान पहुंचता है—जो केवल जीवित रहने (*zēn*) से कहीं अधिक कीमती है।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the exact explanation for [A].',
          'Both [A] and [R] are true, but [R] does not explain [A].',
        ],
        optionsHi: [
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सटीक व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की व्याख्या नहीं करता',
        ],
        correctIndex: 2,
        correctExplanation:
          'At `47a–48b`, Socrates pairs the trainer/doctor analogy (`47a–d`) with the claim that injustice mutilates the part of us concerned with justice and injustice (`47d–e`), concluding (`48b`) that what matters most is not merely living (*zēn*), but living well/justly (*eu zēn*). [R] directly explains [A].',
        teachingTakeaway:
          'Socrates\' rejection of public opinion in *Crito* is grounded in moral psychology: injustice harms the agent\'s own soul more gravely than death harms the body.',
        explanationHi:
          '`47a–48b` में Socrates डॉक्टर या व्यायाम-गुरु के उदाहरण के साथ जोड़कर दिखाते हैं कि अन्याय हमारी उस आंतरिक शक्ति (आत्मा) को विकृत कर देता है जो न्याय-अन्याय से जुड़ी है, इसलिए सिर्फ ज़िंदा रहना (*zēn*) नहीं बल्कि अच्छा जीवन (*eu zēn*) सबसे ज़रूरी है। इस तरह [R], [A] का सटीक नैतिक आधार देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Split-Reasoning Trap',
            whyTempting:
              'Socrates says "the many can put us to death" (`48a`), which might tempt one to think survival outweighs [R].',
            refutation:
              'Socrates immediately counters Crito\'s fear of death (`48a–b`) by insisting that life is not worth living with a ruined, unjust soul (`47e`).',
          },
          1: {
            trapName: 'Democratic Populism Trap',
            whyTempting:
              'Readers sometimes expect Athens\' famous citizen-philosopher to respect democratic majority judgment.',
            refutation:
              'At `46d–47d`, Socrates explicitly rejects valuing all opinions equally, arguing we must esteem only the good opinions of the wise.',
          },
          3: {
            trapName: 'Disconnected Analogy Trap',
            whyTempting:
              'Students recognize both claims from the text yet miss the deductive bridge connecting the trainer analogy to `eu zēn`.',
            refutation:
              'The trainer analogy (`47a–d`) and soul-harm thesis (`47d–e`) provide the exact justificatory basis for ignoring the majority in `47a–48b`.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_04',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Explanatory Asymmetry in the Euthyphro Dilemma',
        sourceAnchor: 'Plato, Euthyphro 10a–11a (Reeve 2012); Miller (2013)',
        stem: 'Let `P(x)` mean "`x` is pious", `L(x)` mean "`x` is being loved by the gods", `G(x)` mean "`x` is god-loved", and `B(φ, ψ)` mean "`φ` holds because `ψ` holds" (an irreflexive, asymmetric explanatory relation). Which formal diagnosis captures Socrates\' refutation at `Euthyphro` 10d–11a?',
        stemHi: 'मान लें `P(x)` = ‘`x` पवित्र है’, `L(x)` = ‘देवता `x` से प्यार कर रहे हैं’, `G(x)` = ‘`x` देव-प्रिय है’, और `B(φ, ψ)` = ‘`φ` इसलिए है क्योंकि `ψ` है’ (एक असममित व्याख्यात्मक संबंध)। `Euthyphro` 10d–11a पर Socrates के खंडन का सही तार्किक रूप क्या है?',
        options: [
          'Socrates proves `∃x (P(x) ∧ ¬G(x))`, showing that some pious acts are actually hated by all the gods.',
          'Socrates proves `∀x ¬L(x)`, showing that the gods are completely indifferent to human piety.',
          'Socrates rejects the biconditional `∀x (P(x) ↔ G(x))` because the gods only love actions performed inside temples.',
          'From `B(G(x), L(x))` and `B(L(x), P(x))`, assuming `P = G` in essence yields `B(G(x), G(x))` / `B(P(x), L(x))`—contradicting explanatory asymmetry and proving `P` (*ousia*) ≠ `G` (*pathos*).',
        ],
        optionsHi: [
          'Socrates सिद्ध करते हैं `∃x (P(x) ∧ ¬G(x))`, यानी कुछ पवित्र कामों से सभी देवता नफरत करते हैं',
          'Socrates सिद्ध करते हैं `∀x ¬L(x)`, यानी देवता इंसान की पवित्रता से बिल्कुल उदासीन हैं',
          'Socrates `∀x (P(x) ↔ G(x))` को खारिज करते हैं क्योंकि देवता केवल मंदिर के अंदर हुए कामों को पसंद करते हैं',
          '`B(G(x), L(x))` और `B(L(x), P(x))` से, अगर `P = G` मान लिया जाए तो `B(G(x), G(x))` / `B(P(x), L(x))` निकलता है—जो कारण-दिशा की असमानता के खिलाफ है और साबित करता है कि `P` (*ousia*) ≠ `G` (*pathos*)',
        ],
        correctIndex: 3,
        correctExplanation:
          'At `10d–11a`, Socrates establishes that `G(x)` holds *because* `L(x)` (passive state results from loving), while Euthyphro concedes `L(x)` holds *because* `P(x)`. Treating *hosion* (`P`) and *theophiles* (`G`) as identical allows substitution inside the asymmetric *hoti* ("because") operator, generating an immediate contradiction—showing `P` and `G` differ in essence (*ousia* vs. *pathos*) even if co-extensive.',
        teachingTakeaway:
          'The Euthyphro refutation is hyperintensional: two predicates can share the same set of instances yet fail to be identical if their explanatory order runs in opposite directions.',
        explanationHi:
          '`10d–11a` पर Socrates दिखाते हैं कि `G(x)` इसलिए है क्योंकि `L(x)` (निष्क्रिय अवस्था क्रिया से आती है), जबकि Euthyphro मानता है कि `L(x)` इसलिए है क्योंकि `P(x)`। ‘क्योंकि’ (*hoti*) जैसे संदर्भ में बराबर माने गए पदों को बदलने पर दिशा उलट जाती है, जिससे साबित होता है कि सार (*ousia*) और बाहरी अवस्था (*pathos*) एक नहीं हो सकते।',
        distractorAnalysis: {
          0: {
            trapName: 'Extensional Counterexample Trap',
            whyTempting:
              'When two definitions are shown distinct, we usually look for a concrete case falling under one and not the other.',
            refutation:
              'In `10d–11a`, Socrates never claims there is a pious act the gods fail to love; his refutation succeeds even if *every* pious thing is god-loved!',
          },
          1: {
            trapName: 'Epicurean Indifference Trap',
            whyTempting:
              'Later Hellenistic schools held that the gods do not care about mortals.',
            refutation:
              'Socrates explicitly accepts that the gods love pious things (`10d`), using that very premise to overturn Euthyphro\'s identification.',
          },
          2: {
            trapName: 'Ritualistic Restriction Trap',
            whyTempting:
              'Euthyphro later tries to narrow piety to prayer and sacrifice (`14b`).',
            refutation:
              'At `10a–11a`, the argument relies purely on participle logic and causal order (`10a–d`), not temple ritual.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_05',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Non-Retaliation and Tacit Civic Agreement in Crito',
        sourceAnchor: 'Plato, Crito 49a–52d (Reeve 2012)',
        stem: 'Which of the following statements accurately represent the position of Socrates and the personified Laws (*Nomoi*) in Plato\'s *Crito*?\nI. Even when a person has suffered a grave wrong, returning injustice for injustice (*antadikein*) is never permissible.\nII. The Laws contend that a citizen who stays in Athens into adulthood, after observing how the city governs and having been free to emigrate with his property, has agreed *in deed* (*ergō*) to obey or persuade them.\nIII. The Laws claim that every court verdict passed by Athenian juries is infallibly just and divinely inspired.\nIV. Socrates admits that escaping would destroy his lifelong claim to care for virtue and lawfulness.',
        stemHi: 'प्लेटो के *Crito* में Socrates और मानवीकृत कानूनों (*Nomoi*) के पक्ष को इनमें से कौन-से कथन सही ढंग से दिखाते हैं?\nI. भारी अन्याय सहने के बाद भी बदले में अन्याय करना (*antadikein*) कभी सही नहीं है।\nII. कानूनों का तर्क है कि जो नागरिक बालिग होने के बाद भी शहर की व्यवस्था देखकर अपनी संपत्ति लेकर बाहर जाने की पूरी आज़ादी होने पर एथेंस में ही रुक जाता है, उसने काम से (*ergō*) कानूनों को मानने या उन्हें तर्क से बदलने का समझौता किया है।\nIII. कानून दावा करते हैं कि एथेंस की अदालत का हर फैसला हमेशा त्रुटिहीन और दैवी प्रेरणा से होता है।\nIV. Socrates मानते हैं कि भाग जाने से गुण और कानून के सम्मान की उनकी पूरी ज़िंदगी की साख खत्म हो जाएगी।',
        options: [
          'I, II, and IV only',
          'I and III only',
          'II and III only',
          'I, II, III, and IV',
        ],
        optionsHi: [
          'केवल I, II और IV',
          'केवल I और III',
          'केवल II और III',
          'I, II, III और IV सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I (`49a–d`), II (`51d–52d`), and IV (`53b–54a`) are directly endorsed in *Crito*. Statement III is false: at `54b–c`, the Laws explicitly acknowledge that Socrates was *wronged*—not by the Laws themselves, but by *human beings* (the jurors).',
        teachingTakeaway:
          'In *Crito*, civic fidelity rests on non-retaliation and tacit agreement, NOT on pretending that human verdicts are infallible.',
        explanationHi:
          'कथन I (`49a–d`), II (`51d–52d`) और IV (`53b–54a`) सीधे *Crito* के पाठ में मौजूद हैं। कथन III गलत है क्योंकि `54b–c` में कानून खुद मानते हैं कि Socrates के साथ अन्याय हुआ है—पर वह अन्याय *कानूनों* ने नहीं बल्कि *इंसानों* (न्यायाधीशों) ने किया है।',
        distractorAnalysis: {
          1: {
            trapName: 'Legal Infallibility Trap',
            whyTempting:
              'The Laws\' strong parent/master language (`50e–51c`) sounds like they claim absolute moral perfection.',
            refutation:
              'At `54b–c`, the Laws themselves state Socrates goes to Hades "having been wronged, not by us the laws, but by human beings," ruling out III.',
          },
          2: {
            trapName: 'Incomplete Selection Trap',
            whyTempting:
              'II is famously remembered as the social-contract core of *Crito*.',
            refutation:
              'Selecting II and III both drops the essential non-retaliation premise (I, `49a–d`) and misreads the Laws as claiming jury infallibility (III).',
          },
          3: {
            trapName: 'Blanket Endorsement Trap',
            whyTempting:
              'When three statements are clearly textual, students often assume all four hold.',
            refutation:
              'Statement III contradicts `54b–c` and ignores why the Laws allow citizens to *persuade* them when laws or judgments err (`51b–c`).',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_06',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Piety as Part of Justice, Service (Therapeia), and Circular Collapse',
        sourceAnchor: 'Plato, Euthyphro 11a–b, 11e–15c (Reeve 2012)',
        stem: 'In the final movement of the *Euthyphro* (`11e–15c`), why does Euthyphro\'s fourth definition—piety as the part of justice concerned with caring for (*therapeia*) or ministering to (*hypēretikē*) the gods—ultimately collapse?',
        stemHi: '*Euthyphro* के आखिरी हिस्से (`11e–15c`) में Euthyphro की चौथी परिभाषा—पवित्रता न्याय का वह हिस्सा है जो देवताओं की देखभाल (*therapeia*) या अधीन सेवा (*hypēretikē*) से जुड़ा है—आखिर में क्यों ढह जाती है?',
        options: [
          'Because Socrates demonstrates that justice and piety are totally unrelated concepts that share no common ground.',
          'Because Euthyphro refuses to admit that mortals owe any duty or gratitude whatsoever to the Olympian gods.',
          'Because "care" (*therapeia*) implies improving its object (impossible for gods), and when revised to subordinate service (*hypēretikē*), Euthyphro fails to name the gods\' splendid work (*ergon*) and relapses into trading/pleasing the gods (*theophiles*).',
          'Because Socrates proves that piety is actually the *whole* of justice, making the part-whole relation inverted.',
        ],
        optionsHi: [
          'क्योंकि Socrates साबित कर देते हैं कि न्याय और पवित्रता आपस में बिल्कुल जुड़े नहीं हैं',
          'क्योंकि Euthyphro यह मानने से मना कर देता है कि इंसानों पर देवताओं का कोई फर्ज़ या एहसान है',
          'क्योंकि ‘देखभाल’ (*therapeia*) का मतलब किसी चीज़ को बेहतर बनाना होता है (जो देवताओं के लिए असंभव है), और अधीन सेवा (*hypēretikē*) कहने पर भी Euthyphro देवताओं के उस शानदार काम (*ergon*) का नाम नहीं बता पाता, जिससे वह फिर से लेन-देन और *theophiles* पर लौट आता है',
          'क्योंकि Socrates दिखा देते हैं कि पवित्रता असल में न्याय का *पूरा* हिस्सा है, हिस्से-पूरे का रिश्ता उलटा है',
        ],
        correctIndex: 2,
        correctExplanation:
          'At `12e–13c`, Socrates refutes *therapeia* (like horse-care or dog-care) because mortals cannot make gods *better*. When Euthyphro amends it to subordinate service (*hypēretikē*, like slaves serving masters, `13d`), Socrates asks what noble *ergon* (work/product) the gods achieve using humans (`13e–14a`); Euthyphro cannot specify it (`14a–b`), turns piety into a commercial skill of prayer and sacrifice (`14c–e`, *empōrikē technē*), and admits that what gods get from our gifts is gratification—returning straight to the already-refuted *theophiles* (`15b–c`).',
        teachingTakeaway:
          'Every *Euthyphro* attempt after `11e` fails unless it specifies the *distinctive good work* (*ergon*) that human piety accomplishes in partnership with the divine.',
        explanationHi:
          '`12e–13c` में घोड़े या कुत्ते की देखभाल के उदाहरण से *therapeia* टूट जाती है क्योंकि इंसान देवताओं को और अच्छा नहीं बना सकते। फिर अधीन सेवा (*hypēretikē*, `13d`) कहने पर Socrates पूछते हैं कि देवता हमारी मदद से कौन-सा महान काम (*ergon*) पूरा करते हैं—जिसे न बता पाने पर Euthyphro फिर से प्रार्थना-बलि के व्यापार और पुरानी *theophiles* वाली गलती पर फिसल जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Reversed Relation Trap',
            whyTempting:
              'Since the fourth definition fails, students might think Plato rejects *all* connection between piety and justice.',
            refutation:
              'It is *Socrates himself* who nudges Euthyphro (`11e–12d`) to recognize that piety is a proper subset/part of justice (just as odd is a part of number and reverence of fear).',
          },
          1: {
            trapName: 'Character Inversion Trap',
            whyTempting:
              'Euthyphro rushes away at the end (`15e`), suggesting hostility to duty.',
            refutation:
              'Euthyphro is excessively confident about religious duty (`4e–5a`, `14b`), boasting that piety saves cities and families—his failure is conceptual, not irreligious.',
          },
          3: {
            trapName: 'Inverted Part-Whole Trap',
            whyTempting:
              'Socrates explores part-whole asymmetry (`12a–d`: fear vs. reverence; number vs. odd), which is easy to invert from memory.',
            refutation:
              'Socrates explicitly states that *where there is piety, there is justice, though not everywhere justice is piety* (`12d`), making piety a *part* of justice, not the reverse.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_07',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'The "Swarm of Virtues" & Bee Analogy in Meno',
        sourceAnchor: 'Plato, Meno 71e–73c (Reeve 2012)',
        stem: 'When Meno opens his attempt to define virtue (*aretē*) by listing distinct excellences for a man, a woman, a child, and a slave (`Meno` 71e), what point does Socrates illustrate with the analogy of a swarm of bees (`72a–b`)?',
        stemHi: 'जब Meno पुरुष, स्त्री, बच्चे और गुलाम के लिए अलग-अलग गुण गिनाकर सद्गुण (*aretē*) की परिभाषा शुरू करता है (`Meno` 71e), तो Socrates मधुमक्खियों के झुंड (*72a–b*) के उदाहरण से क्या बात समझाते हैं?',
        options: [
          'That human virtues are too biologically diverse to share any common moral feature across social roles.',
          'That despite differences among individuals, all instances of virtue must share one identical Form (*hen eidos*) by which they are virtues—namely, acting justly and temperately.',
          'That only political rulers of the polis possess true virtue, just as only the queen bee rules the hive.',
          'That virtue is transmitted purely by natural instinct (*physei*) rather than by teaching or reasoning.',
        ],
        optionsHi: [
          'कि इंसानी गुण जैविक रूप से इतने बंटे हुए हैं कि सामाजिक भूमिकाओं में कोई साझा नैतिक तत्व नहीं हो सकता',
          'कि व्यक्तियों में फर्क होने के बावजूद सभी सद्गुणों में एक जैसा रूप (*hen eidos*) होना ही चाहिए जिसकी वजह से वे सद्गुण कहलाते हैं—यानी न्याय और संयम से काम करना',
          'कि केवल शहर के शासकों में ही असली सद्गुण होता है जैसे छत्ते पर केवल रानी मधुमक्खी राज करती है',
          'कि सद्गुण सिखाने या तर्क से नहीं बल्कि केवल प्राकृतिक सहज प्रवृत्ति (*physei*) से मिलता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'At `72a–c`, Socrates jokes that he found a whole "swarm of virtues" (*smēnos aretōn*). Just as bees differ in size and appearance yet do not differ insofar as they are *bees* (sharing one *ousia*), all human virtues share one Form (*hen ge ti eidos*, `72c`). At `73a–b`, Socrates shows that governing a city or managing a household well both require acting temperately (*sōphronōs*) and justly (*dikaiōs*), proving all human beings are good in the same way (`73c`).',
        teachingTakeaway:
          'Plato rejects role-relativized checklists of virtue; different social functions do not alter the single moral character (*justice and temperance*) that makes any human act virtuous.',
        explanationHi:
          '`72a–c` पर Socrates मज़ाक में कहते हैं कि उन्हें ‘सद्गुणों का पूरा झुंड’ मिल गया, पर जैसे आकार-प्रकार में अलग होने के बाद भी सारी मधुमक्खियां ‘मधुमक्खी’ होने में एक ही *ousia* साझा करती हैं, वैसे ही हर भूमिका में सद्गुण बनने के लिए न्याय और संयम जैसा एक ही साझा *eidos* होना ज़रूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Essentialist Trap',
            whyTempting:
              'Meno\'s own speech (`71e`) endorses role-relativized virtues, and Aristotle later highlights differentiated civic roles.',
            refutation:
              'The bee analogy (`72b–c`) directly *refutes* Meno\'s relativistic list by demanding the single shared *eidos*.',
          },
          2: {
            trapName: 'Aristocratic Hierarchy Trap',
            whyTempting:
              'Meno\'s second definition says virtue is "ruling over human beings" (`73c–d`), echoing aristocratic ideals.',
            refutation:
              'Socrates uses the bee analogy (`72b`) to defend *universal* sameness across men, women, children, and slaves (`73a–c`), explicitly rejecting rule-only exclusivism at `73d`.',
          },
          3: {
            trapName: 'Naturalism Trap',
            whyTempting:
              'Bees act by nature (*physei*), and `70a` asks whether virtue comes by nature.',
            refutation:
              'The bee analogy (`72b`) concerns the *semantic/ontological unity* of a kind\'s essence, not how humans acquire virtue.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_08',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Socratic Intellectualism in Refuting Meno\'s Third Definition',
        sourceAnchor: 'Plato, Meno 77b–78b (Reeve 2012)',
        stem: 'Why does Socrates eliminate the first half of Meno\'s third definition of virtue—"desiring fine/good things (*kalōn*) and having the power to acquire them" (`Meno` 77b)?',
        stemHi: 'Socrates Meno की तीसरी परिभाषा—‘अच्छी/सुंदर चीज़ों (*kalōn*) की चाह रखना और उन्हें पाने की ताकत होना’ (`Meno` 77b)—के पहले हिस्से को बेकार मानकर क्यों हटा देते हैं?',
        options: [
          'Because virtuous individuals transcend all human desires and cultivate Stoic apathy.',
          'Because "fine things" (*kala*) are purely aesthetic pleasures unrelated to moral goodness.',
          'Because Meno cannot provide a geometric definition of "power" (*dynamis*) comparable to "limit of a solid."',
          'Because everyone desires what they believe to be good—nobody desires bad things knowing they are bad and harmful to oneself (`77b–78b`)—so desiring the good does not distinguish virtuous people from non-virtuous people.',
        ],
        optionsHi: [
          'क्योंकि सद्गुणी लोग हर तरह की मानवीय इच्छा से ऊपर उठकर स्टोइक उदासीनता अपना लेते हैं',
          'क्योंकि ‘सुंदर चीज़ें’ (*kala*) केवल कलात्मक सुख हैं जिनका नैतिक भलाई से कोई नाता नहीं है',
          'क्योंकि Meno ‘ताकत’ (*dynamis*) की वैसी ज्यामितीय परिभाषा नहीं दे पाता जैसी ‘ठोस की सीमा’ की दी गई थी',
          'क्योंकि हर इंसान वही चाहता है जिसे वह भला समझता है—कोई भी जानबूझकर ऐसी बुरी चीज़ नहीं चाहता जिससे उसे खुद नुकसान हो (`77b–78b`)—इसलिए भलाई चाहना अच्छे और बुरे लोगों में फर्क नहीं करता',
        ],
        correctIndex: 3,
        correctExplanation:
          'At `77b–78b`, Socrates demonstrates that those who appear to desire bad things either mistakenly *think* those things are good (desiring a perceived good) or know they harm the possessor—which would mean wanting to be wretched and miserable (*athlios*), an impossibility since no one wants to be miserable (`78a`). Because *everyone* desires good things, the first clause fails to separate the virtuous from anyone else (`78b`).',
        teachingTakeaway:
          'Socratic intellectualism holds that vice stems from *ignorance* of what is genuinely good/beneficial, never from desiring harm under the description "harmful to me."',
        explanationHi:
          '`77b–78b` में Socrates साबित करते हैं कि जो लोग बुरी चीज़ें चाहते दिखते हैं, वे या तो गलती से उन्हें *भला* समझ बैठते हैं या जानते हैं कि नुकसान होगा—पर कोई जानबूझकर दुखी और बर्बाद होना नहीं चाहता। सुकराती बौद्धिकतावाद मानता है कि बुराई का कारण असली भलाई का अज्ञान है, न कि जानबूझकर अपना नुकसान चाहना।',
        distractorAnalysis: {
          0: {
            trapName: 'Stoic Asceticism Trap',
            whyTempting:
              'Plato sometimes criticizes bodily appetites in *Phaedo* or *Republic*.',
            refutation:
              'In `77c–78b`, Socrates affirms that *all* human beings desire good things and happiness (*eudaimonia*)—virtue differs in judgment and justice, not in annihilating desire.',
          },
          1: {
            trapName: 'Aesthetic-Moral Split Trap',
            whyTempting:
              'In English, *kalon* is sometimes translated "beautiful/fine."',
            refutation:
              'At `77b–c`, Meno and Socrates immediately equate "desiring *kala*" with "desiring *agatha* (good things)."',
          },
          2: {
            trapName: 'Wrong Analogy Transfer Trap',
            whyTempting:
              '"Limit of a solid" (`76a`) is a prominent geometric sample definition right before `77b`.',
            refutation:
              'Shape (`76a`) illustrates what a non-circular definition looks like; `77b–78b` targets the *psychological premise* about universal desire for the good.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_09',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'The Torpedo Fish (Narkē) & Pedagogical Function of Aporia',
        sourceAnchor: 'Plato, Meno 79e–80b, 84a–c (Reeve 2012)',
        stem: 'Examine the following Assertion and Reason concerning Socrates\' elenctic effect in *Meno*:\nAssertion [A]: Socrates welcomes Meno\'s comparison of him to a flat torpedo fish (*narkē*)—provided the torpedo fish is itself perplexed—and deliberately induces perplexity (*aporia*) in the slave boy at `84a`.\nReason [R]: Reducing an interlocutor from false confidence to recognized ignorance (*aporia*) removes the conceit of knowing and creates the genuine longing needed to search for truth (`84b–c`).',
        stemHi: '*Meno* में Socrates के जिरह वाले असर के बारे में इन कथनों को परखें:\nAssertion [A]: Socrates Meno की इस तुलना को मान लेते हैं कि वे चपटी टॉरपीडो मछली (*narkē*) जैसे हैं—बशर्ते वह मछली खुद भी सुन्न हो—और `84a` पर जानबूझकर गुलाम लड़के में उलझन (*aporia*) पैदा करते हैं।\nReason [R]: झूठे आत्मविश्वास को तोड़कर किसी व्यक्ति को अपनी अनजानगी मानने (*aporia*) तक लाना उसके झूठे घमंड को खत्म करता है और सच खोजने की सच्ची लगन जगाता है (`84b–c`)।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are false.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों गलत हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'At `80c`, Socrates accepts the *narkē* comparison only if the torpedo fish numbs others *while being numb itself* (sharing perplexity, not pretending expertise). At `84a–c`, when the slave boy confesses "By Zeus, Socrates, I do not know," Socrates stresses that numbing him *benefited* him by stripping away confident false guesses and motivating inquiry. Thus [A] and [R] are true and [R] explains [A].',
        teachingTakeaway:
          'Socratic *aporia* is not skeptical nihilism; it is an epistemic clearing-house that converts arrogant illusion into genuine curiosity.',
        explanationHi:
          '`80c` पर Socrates *narkē* वाली तुलना तभी स्वीकार करते हैं जब वे खुद भी उसी उलझन में शामिल हों, और `84a–c` पर जब गुलाम लड़का मान लेता है कि ‘मुझे नहीं पता’, तो Socrates दिखाते हैं कि यही *aporia* उसे झूठे अनुमान छोड़कर सच जानने को तैयार करती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Cynical Sophist Trap',
            whyTempting:
              'Meno portrays Socrates (`80a–b`) as someone who mischievously paralyzes speakers just to win debates.',
            refutation:
              'Socrates explicitly rejects Meno\'s malicious reading at `80c–d` and proves at `84b–c` that perplexity actively assists discovery.',
          },
          2: {
            trapName: 'Fake-Expertise Trap',
            whyTempting:
              'Since Socrates directs the slave boy\'s geometry (`82b–85b`), readers sometimes think he secretly claims not to be perplexed himself.',
            refutation:
              'In `80c`, Socrates explicitly accepts the simile *only* on condition that the fish is itself numb; he genuinely professes ignorance on the *definition of virtue* (`71a–b`, `80d`).',
          },
          3: {
            trapName: 'Blanket Negation Trap',
            whyTempting:
              'None unless one confuses Plato\'s constructive use of *aporia* with Pyrrhonian suspension of belief.',
            refutation:
              'Both [A] and [R] summarize explicit text at `80c` and `84a–c`.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_10',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Breaking Meno\'s Eristic Dilemma via Latent Knowledge',
        sourceAnchor: 'Plato, Meno 80d–86c (Reeve 2012); Scott (2006)',
        stem: 'Socrates restates Meno\'s Paradox as an eristic dilemma (`Meno` 80e): `∀x (Knows(a, x) ∨ ¬Knows(a, x))`; if `Knows(a, x)` then inquiry is pointless; if `¬Knows(a, x)` then inquiry cannot aim at or recognize `x`. Which logical assumption inside this dilemma does Plato\'s Theory of Recollection (*anamnēsis*) directly reject?',
        stemHi: 'Socrates Meno के विरोधाभास को इस द्वंद्व (`Meno` 80e) में रखते हैं: `∀x (Knows(a, x) ∨ ¬Knows(a, x))`; अगर जानते हो तो खोज बेकार है, और नहीं जानते तो पहचानोगे कैसे? प्लेटो का स्मरण सिद्धांत (*anamnēsis*) इस द्वंद्व की किस छुपी हुई मान्यता को सीधे खारिज करता है?',
        options: [
          'Plato rejects the Law of Non-Contradiction, holding that a soul simultaneously knows and does not know the exact same proposition in the exact same respect.',
          'Plato rejects the existence of mathematical truths altogether, converting inquiry into pragmatic convention.',
          'Plato rejects the tacit dichotomy treating "knowing" as an all-or-nothing binary, distinguishing *latent/dormant knowledge* (stirred as *doxai* via questioning) from *occurrent, fully articulated epistēmē*.',
          'Plato accepts the conclusion of the eristic dilemma for moral concepts like virtue, restricting *anamnēsis* exclusively to triangles and squares.',
        ],
        optionsHi: [
          'प्लेटो विरोधाभास के नियम को खारिज करते हैं कि आत्मा एक ही समय और एक ही पहलू से किसी बात को जानती भी है और नहीं भी जानती',
          'प्लेटो गणितीय सच्चाइयों के अस्तित्व को ही नकारकर खोज को एक व्यावहारिक परंपरा बना देते हैं',
          'प्लेटो इस झूठे बंटवारे को तोड़ते हैं जो ‘जानने’ को सिर्फ ‘सब कुछ या शून्य’ मानता है—वे भीतर सोए हुए दबे ज्ञान (जिसे सवालों से *doxai* की तरह जगाया जाए) और सक्रिय, स्पष्ट *epistēmē* के बीच फर्क करते हैं',
          'प्लेटो सद्गुण जैसी नैतिक बातों के लिए इस द्वंद्व को मान लेते हैं और *anamnēsis* को केवल त्रिभुजों-वर्गों तक सीमित रखते हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'Socrates\' eristic binary (`80e`) assumes that every state of mind is either *full explicit possession* (no need to search) or *total cognitive blankness* (impossible to aim/recognize). By introducing *anamnēsis* (`81c–86b`), Plato inserts an intermediate state: the soul possesses **latent truth** that can be awakened as dreamlike true beliefs (`85c`) and brought to explicit *epistēmē* through *aitias logismos* (`85d`, `98a`).',
        teachingTakeaway:
          'Meno\'s Paradox fails because cognitive possession admits degrees: *latent implicit grasp* explains both why we must search and how we recognize truth when found.',
        explanationHi:
          '`80e` की चालाकी इस बात पर टिकी है कि मन में या तो पूरा खुला ज्ञान होगा या बिल्कुल कोरा खालीपन। *Anamnēsis* (`81c–86b`) बीच की एक अवस्था जोड़ता है: आत्मा में सच्चाइयां सुप्त रूप में मौजूद रहती हैं, जिन्हें सवालों से जगाकर सच्ची राय (*orthē doxa*) और फिर पक्के ज्ञान (*epistēmē*) तक लाया जा सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Paraconsistent Misreading Trap',
            whyTempting:
              'Saying someone "both knows and doesn\'t know" looks superficially contradictory.',
            refutation:
              'Plato does not violate non-contradiction (`Sophist`/`Republic` IV explicitly forbid knowing and not-knowing in the same respect); distinguishing *latent memory* from *occurrent explicit knowledge* resolves the appearance of contradiction.',
          },
          1: {
            trapName: 'Conventionalist Trap',
            whyTempting:
              'Modern nominalists treat geometry as axiomatic convention.',
            refutation:
              'Plato treats mathematical relations (`85a–b`) as eternal, necessary truths discovered inside the soul (`86a`), not invented conventions.',
          },
          3: {
            trapName: 'Domain-Restriction Trap',
            whyTempting:
              'The concrete demonstration (`82b–85b`) uses geometry rather than ethics.',
            refutation:
              'At `81c–d`, Plato explicitly declares *"all nature is akin"* (*syngenēs*), so recollecting one truth enables discovering *everything else*—explicitly applying recollection to **virtue** at `81c` and `98a`!',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_11',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Slave-Boy Geometry, Hypothetical Method & Failure of Statesmen',
        sourceAnchor: 'Plato, Meno 82b–96c (Reeve 2012)',
        stem: 'Evaluate the following claims about the middle and late arguments of Plato\'s *Meno*:\nI. In the slave-boy geometry exercise (`82b–85b`), doubling the side (`4` ft) yields an area of `16` sq ft, while a `3`-ft side yields `9` sq ft; the true `8`-sq-ft square is built on the **diagonal** (*diametros*) of the original `2×2` square.\nII. When pressed to investigate whether virtue is teachable before knowing what it is, Socrates adopts the geometric **method of hypothesis** (`86e–87c`), testing: *Virtue is teachable iff Virtue is knowledge*.\nIII. In the discussion with Anytus (`90a–95a`), Anytus defends the Sophists as the city\'s best teachers of civic excellence.\nIV. At `85c–d`, Socrates explicitly states that by the end of the single questioning round, the slave boy already possesses perfected, unshakable *epistēmē*.',
        stemHi: 'प्लेटो के *Meno* के बीच और आखिरी तर्कों के बारे में इन दावों को जांचें:\nI. गुलाम लड़के वाले प्रयोग (`82b–85b`) में `4` फुट भुजा से `16` वर्ग फुट और `3` फुट से `9` वर्ग फुट क्षेत्रफल मिलता है; सही `8` वर्ग फुट का वर्ग मूल `2×2` वर्ग के **विकर्ण** (*diametros*) पर बनता है।\nII. सद्गुण क्या है यह जाने बिना उसके सिखाए जाने की जांच करने पर Socrates ज्यामिति की **परिकल्पना विधि** (*method of hypothesis*, `86e–87c`) अपनाते हैं: *सद्गुण सिखाने योग्य है iff सद्गुण ज्ञान है*।\nIII. Anytus के साथ चर्चा (`90a–95a`) में Anytus सोफिस्टों को शहर के सबसे अच्छे नैतिक शिक्षक बताकर उनका बचाव करता है।\nIV. `85c–d` पर Socrates साफ कहते हैं कि एक बार की पूछताछ से ही गुलाम लड़के को पूरा और अडिग *epistēmē* मिल गया है।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I and IV only',
          'I and II only',
          'II and III only',
          'I, II, and IV only',
        ],
        optionsHi: [
          'केवल I और IV',
          'केवल I और II',
          'केवल II और III',
          'केवल I, II और IV',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I (`82e`, `83e`, `85b`) and II (`86e–87c`) accurately report the text. Statement III is false because Anytus violently *denounces* Sophists as corrupting plagues (`91c–92b`), claiming any Athenian gentleman (*kaloi kagathoi*, `92e`) teaches virtue. Statement IV is false because Socrates explicitly says (`85c–d`) the boy currently has newly awakened *true beliefs* (*doxai*) like a dream, and will attain *epistēmē* only after being questioned repeatedly in many ways.',
        teachingTakeaway:
          'One dialectical demonstration awakens *orthē doxa*, not full *epistēmē*; and Anytus is a fierce traditionalist enemy of the Sophists.',
        explanationHi:
          'कथन I और II पाठ के बिल्कुल अनुरूप हैं। कथन III गलत है क्योंकि Anytus सोफिस्टों का भारी विरोध करता है और उन्हें युवाओं को बिगाड़ने वाला कहता है (`91c–92b`), और कथन IV गलत है क्योंकि `85c–d` में Socrates कहते हैं कि लड़के में अभी केवल सपने जैसी सच्ची राय (*doxai*) जगी है, पूरा *epistēmē* बार-बार अभ्यास से बनेगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Premature-Epistēmē Trap',
            whyTempting:
              'Because the boy answers correctly at `85b`, readers assume the demonstration immediately exhibits completed *epistēmē*.',
            refutation:
              '`85c–d` carefully states the boy currently holds *opinions* (*doxai*), whereas *epistēmē* requires repeated questioning (`85c9–d1`).',
          },
          2: {
            trapName: 'Anytus-Confusion Trap',
            whyTempting:
              'Meno respects Gorgias (`71c`, `95c`), tempting readers to think Anytus also praises Sophists.',
            refutation:
              'Anytus hates Sophists (`91c–92b`)—admitting he has never even met one (`92b–c`)—and foreshadows his later role in Socrates\' trial (`94e–95a`).',
          },
          3: {
            trapName: 'Three-of-Four Trap',
            whyTempting:
              'I and II are solid, and students frequently overlook the *doxa* vs. *epistēmē* distinction at `85c`.',
            refutation:
              'IV directly contradicts `85c–d`, where Plato explicitly separates first-pass true belief from repeated-inquiry *epistēmē*.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_12',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Statues of Daedalus, Aitias Logismos & Provisionality of Theia Moira',
        sourceAnchor: 'Plato, Meno 97a–100b (Reeve 2012); Scott (2006)',
        stem: 'In the concluding synthesis of *Meno* (`97a–100b`), which interpretation accurately captures Plato\'s position on *epistēmē*, *orthē doxa*, and *theia moira* (divine dispensation)?',
        stemHi: '*Meno* के अंतिम निष्कर्ष (`97a–100b`) में *epistēmē*, *orthē doxa* और दैवी कृपा (*theia moira*) पर प्लेटो का सही रुख कौन-सा विकल्प दिखाता है?',
        options: [
          'True belief (*orthē doxa*) is completely useless for practical political action compared to *epistēmē*, just as guessing the road to Larisa always gets travelers lost.',
          'Socrates concludes with absolute certainty that virtue can *never* be taught and that *theia moira* is Plato\'s final, unqualified definition of moral knowledge.',
          'Socrates admits he cannot tell whether *epistēmē* differs from *orthē doxa* at all, declaring both equally provisional.',
          '*Epistēmē* surpasses *orthē doxa* because it ties true beliefs down via *aitias logismos* (identified with *anamnēsis*, `98a`); statesmanly virtue appears to come by *theia moira* only *provisionally*, pending the prior definition of virtue (`100a–b`).',
        ],
        optionsHi: [
          'व्यावहारिक राजनीति में *epistēmē* के मुकाबले सच्ची राय (*orthē doxa*) बिल्कुल बेकार है, जैसे लारिसा के रास्ते का अंदाज़ा लगाने वाले हमेशा भटक जाते हैं',
          'Socrates पक्के तौर पर फैसला सुनाते हैं कि सद्गुण कभी सिखाया नहीं जा सकता और *theia moira* ही उनकी अंतिम परिभाषा है',
          'Socrates मान लेते हैं कि उन्हें *epistēmē* और *orthē doxa* में कोई फर्क नहीं दिखता',
          '*Epistēmē* इसलिए *orthē doxa* से बढ़कर है क्योंकि वह कारण की समझ (*aitias logismos*, यानी *anamnēsis*, `98a`) से सच्ची राय को बांध देता है; राजनेताओं का सद्गुण *theia moira* से आता *दिखता* तो है, पर यह केवल अस्थायी बात है जब तक पहले सद्गुण की असली परिभाषा न मिल जाए (`100a–b`)',
        ],
        correctIndex: 3,
        correctExplanation:
          'At `97a–c`, Socrates grants that *orthē doxa* guides action just as effectively as *epistēmē* (road to Larisa), yet at `97d–98a` shows why *epistēmē* is far more prized: like Daedalus\' statues tied down, true beliefs become stable knowledge when bound by **aitias logismos** (an explanatory account of the reason why, i.e. *anamnēsis*). At `99e–100b`, *theia moira* explains *untaught Athenian politicians*, yet Socrates expressly adds the caveat (`100a`: *unless* a true statesman arises who can teach another) and insists at `100b` that clarity requires first defining *what virtue itself is*.',
        teachingTakeaway:
          'Distinguish Plato\'s *confident epistemic claim* (`98b`: *epistēmē* ≠ *orthē doxa* via *aitias logismos*) from his *provisional dialectical conclusion* on *theia moira* (`99e–100b`).',
        explanationHi:
          '`97a–c` पर Socrates मानते हैं कि रास्ता बताने में *orthē doxa* भी *epistēmē* जितना ही काम आती है, पर `97d–98a` में Daedalus की मूर्तियों से दिखाते हैं कि कारण की समझ (*aitias logismos*) से बंधी *epistēmē* ही टिकती है। अंत में `99e–100b` पर *theia moira* वाला निष्कर्ष अधूरा व अनंतिम है क्योंकि सद्गुण *क्या है* यह अभी भी तय नहीं हुआ।',
        distractorAnalysis: {
          0: {
            trapName: 'Practical-Worthlessness Trap',
            whyTempting:
              'Knowing *epistēmē* is "more prized" (`98a`), students infer *orthē doxa* fails in action.',
            refutation:
              'At `97b–c`, Socrates explicitly establishes that true belief is *no less beneficial or useful* for right action than knowledge while it stays put.',
          },
          1: {
            trapName: 'Irony-Blind Trap',
            whyTempting:
              'Readers taking `99e` at face value report "Plato\'s theory of virtue is divine dispensation."',
            refutation:
              'The conditional escape clause at `100a` (likening a true teacher-statesman to Tiresias among shadows) and the closing reset at `100b` show *theia moira* diagnoses *non-philosophical civic virtue*, not ultimate moral wisdom.',
          },
          2: {
            trapName: 'Global Skepticism Trap',
            whyTempting:
              'The dialogue ends without defining virtue (`100b`), encouraging skeptical flattening.',
            refutation:
              'At `98b`, Socrates specifically remarks that the distinction between knowledge and true belief is one of the *very few things* he claims to **know**, not merely guess!',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_13',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Homonymy, Synonymy & Paronymy in Categories Chapter 1',
        sourceAnchor: 'Aristotle, Categories ch. 1, 1a1–15 (Barnes 1991)',
        stem: 'According to *Categories* Chapter 1 (`1a1–15`), if both a living human being and an ox are called "animal", what relation holds between them?',
        stemHi: '*Categories* अध्याय 1 (`1a1–15`) के अनुसार, अगर एक जीवित मनुष्य और एक बैल दोनों को ‘पशु’ (*animal*) कहा जाए, तो उनके बीच क्या संबंध होगा?',
        options: [
          'They are **synonymous** (*synōnyma*), because they share both the name "animal" and the same definition of being corresponding to that name.',
          'They are **homonymous** (*homōnyma*), because a human and an ox belong to different biological species.',
          'They are **paronymous** (*parōnyma*), because the word "animal" derives grammatically from "animate."',
          'They are **accidental** (*symbebēkota*), because neither belongs to the category of substance.',
        ],
        optionsHi: [
          'वे **समानार्थक** (*synōnyma*) हैं, क्योंकि वे ‘पशु’ नाम और उस नाम से जुड़ी सार की एक ही परिभाषा दोनों साझा करते हैं',
          'वे **समनमी** (*homōnyma*) हैं, क्योंकि मनुष्य और बैल अलग-अलग जैविक प्रजातियां हैं',
          'वे **व्युत्पन्न** (*parōnyma*) हैं, क्योंकि ‘पशु’ शब्द व्याकरण से बना है',
          'वे **आकस्मिक** (*symbebēkota*) हैं, क्योंकि कोई भी द्रव्य के वर्ग में नहीं आता',
        ],
        correctIndex: 0,
        correctExplanation:
          'At `1a6–12`, Aristotle defines things as *synonymous* (*synōnyma*) when they have *both* the name in common *and* the exact same account of being (*logos tēs ousias*) corresponding to that name—giving **"a man and an ox"** both called "animal" as his exact textbook example (`1a8–10`). By contrast, a real man and a painted picture of a man are *homonymous* (`1a1–6`).',
        teachingTakeaway:
          'In Aristotle, *synonymy* applies to distinct entities sharing one genus/species name and definition—never to two words with one meaning.',
        explanationHi:
          '`1a6–12` पर Aristotle ठीक यही उदाहरण (‘मनुष्य और बैल’ दोनों का ‘पशु’ कहलाना) देकर *synōnyma* समझाते हैं: जब दो चीज़ों का नाम भी एक हो और उस नाम के अनुसार उनकी सत्ता की परिभाषा (*logos tēs ousias*) भी एक हो। ध्यान रहे कि Aristotle यह लेबल शब्दों को नहीं बल्कि असल चीज़ों को देते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Species-Difference Trap',
            whyTempting:
              'Because human and ox are different species with distinct specific definitions (*man* vs. *ox*), one might assume they share only a name.',
            refutation:
              'Aristotle stipulates (`1a9–12`) that the definition corresponding to the *common name "animal"* is identical for both, which defines *synōnyma*.',
          },
          2: {
            trapName: 'Etymology Trap',
            whyTempting:
              'Students recall "animal" is etymologically linked to *anima* / animate.',
            refutation:
              'Paronyms (`1a12–15`) take a changed ending from another noun (e.g., *grammarian* from *grammar*, *brave* from *bravery*), not a shared genus name.',
          },
          3: {
            trapName: 'Category-Error Trap',
            whyTempting:
              'Genus terms are universals rather than concrete individuals.',
            refutation:
              '"Man", "ox", and "animal" all belong inside the category of *ousia* (substance, ch. 5), not accidental categories.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_14',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'The Fourfold Ontological Square in Categories Chapter 2',
        sourceAnchor: 'Aristotle, Categories ch. 2, 1a20–1b9 (Barnes 1991)',
        stem: 'Using Aristotle\'s binary predicates `SaidOf(x, y)` and `In(x, y)` in *Categories* Chapter 2 (`1a20–1b9`), which ontological cell accurately classifies **this individual piece of grammatical knowledge** inside a specific human soul?',
        stemHi: '*Categories* अध्याय 2 (`1a20–1b9`) में `SaidOf(x, y)` और `In(x, y)` के मानदंडों के हिसाब से किसी एक खास इंसान की आत्मा में मौजूद **यह खास व्याकरण-ज्ञान** किस वर्ग में आएगा?',
        options: [
          '`SaidOf` a subject AND NOT `In` a subject (Secondary Substance)',
          'NEITHER `SaidOf` a subject NOR `In` a subject (Primary Substance)',
          'NOT `SaidOf` a subject AND `In` a subject (Individual Non-Substance / Particular Accident)',
          '`SaidOf` a subject AND `In` a subject (Universal Non-Substance / Universal Accident)',
        ],
        optionsHi: [
          'किसी विषय के बारे में कहा जाता है (*SaidOf*) और उसमें मौजूद नहीं है (द्वितीयक द्रव्य)',
          'न किसी विषय के बारे में कहा जाता है न उसमें मौजूद है (प्राथमिक द्रव्य)',
          'किसी विषय के बारे में कहा नहीं जाता (`¬SaidOf`), लेकिन एक विषय में मौजूद है (`In`) — यानी व्यक्तिगत गुण/गैर-द्रव्य',
          'किसी विषय के बारे में कहा भी जाता है और उसमें मौजूद भी है (सार्वभौम गुण/गैर-द्रव्य)',
        ],
        correctIndex: 2,
        correctExplanation:
          'At `1a23–29` and `1b6–9`, Aristotle explicitly names *"the individual knowledge-of-grammar"* (*hē tis grammatikē*) as his paradigm example of things **present in a subject** (the soul) and **not said of any subject**—because it is numerically one individual accident (`atomon`), not a universal kind.',
        teachingTakeaway:
          'Do not treat "individual" (`atomon`) as exclusive to primary substance: non-substantial particulars (`1a23–29`, `1b6–9`) are also numerically one, yet they are *in* a subject.',
        explanationHi:
          '`1a23–29` और `1b6–9` में Aristotle ‘यह खास व्याकरण-ज्ञान’ (*hē tis grammatikē*) को ठीक इसी चौथे वर्ग का उदाहरण बनाते हैं: यह संख्या में एक होने से किसी और पर *कहा नहीं जाता*, पर आत्मा रूपी विषय में *मौजूद* है और उससे अलग नहीं रह सकता। इसलिए हर ‘व्यक्तिगत’ (*atomon*) चीज़ प्राथमिक द्रव्य नहीं होती।',
        distractorAnalysis: {
          0: {
            trapName: 'Knowledge-Reification Trap',
            whyTempting:
              'Universal "man" or "animal" falls in the `SaidOf ∧ ¬In` cell.',
            refutation:
              'Grammatical knowledge cannot exist separately from a soul (`1a24–25`), so it is *in* a subject rather than a secondary substance.',
          },
          1: {
            trapName: 'Individual-Equivalence Trap',
            whyTempting:
              'At `1b6–7`, Aristotle says individuals are not said of a subject—tempting students to equate all individuals with primary substances.',
            refutation:
              'In the very next sentence (`1b7–9`), Aristotle adds the crucial caveat: *"yet nothing prevents some [individuals] from being in a subject—for the individual knowledge-of-grammar is in a subject."*',
          },
          3: {
            trapName: 'Universal-vs-Particular Accident Trap',
            whyTempting:
              'At `1b1–3`, Aristotle uses **"knowledge"** (*epistēmē*) as his example of `SaidOf ∧ In`!',
            refutation:
              '*General* "knowledge" is in the soul and said of grammar (`SaidOf ∧ In`), whereas *this individual* knowledge-of-grammar (`1a25–28`) is said of nothing below it (`¬SaidOf ∧ In`).',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_15',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Ten Categories, Primary vs. Secondary Ousia, and Species vs. Genus',
        sourceAnchor: 'Aristotle, Categories ch. 4–5, 1b25–2b22 (Barnes 1991)',
        stem: 'Which of the following statements accurately capture Aristotle\'s doctrine in *Categories* Chapters 4–5?\nI. Expressions spoken *without combination* (such as "man", "four-foot", "in the Lyceum") are by themselves neither true nor false (`2a4–10`).\nII. Among secondary substances, the **genus** ("animal") is more substance than the **species** ("man"), because it covers a wider domain.\nIII. Primary substances (*prōtai ousiai*) are individual entities like this particular horse or human (`2a11–14`).\nIV. "Having" (*echein*, e.g., wearing shoes) and "Being-in-a-position" (*keisthai*, e.g., sitting) are distinct items among the ten categories (`1b26–2a3`).',
        stemHi: '*Categories* अध्याय 4–5 के बारे में इनमें से कौन-से कथन Aristotle के सिद्धांत को सही दिखाते हैं?\nI. बिना किसी मेल के अकेले बोले गए शब्द (जैसे ‘मनुष्य’, ‘चार फुट’, ‘लाइसीयम में’) अपने आप में न सच होते हैं न झूठ (`2a4–10`)।\nII. द्वितीयक द्रव्यों में **जाति** (‘पशु’) **प्रजाति** (‘मनुष्य’) से ज़्यादा द्रव्य है क्योंकि उसका दायरा बड़ा है।\nIII. प्राथमिक द्रव्य (*prōtai ousiai*) यह खास घोड़ा या यह खास मनुष्य जैसी व्यक्तिगत चीज़ें हैं (`2a11–14`)।\nIV. ‘धारण करना’ (*echein*, जैसे जूते पहनना) और ‘किसी स्थिति में होना’ (*keisthai*, जैसे बैठना) दस श्रेणियों में दो अलग-अलग वर्ग हैं (`1b26–2a3`)।',
        options: [
          'I and III only',
          'I, III, and IV only',
          'II and IV only',
          'I, II, III, and IV',
        ],
        optionsHi: [
          'केवल I और III',
          'केवल I, III और IV',
          'केवल II और IV',
          'I, II, III और IV सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I (`2a4–10`), III (`2a11–14`), and IV (`1b26–2a3`) are all verbatim teachings of *Categories* 4–5. Statement II reverses Aristotle\'s explicit ranking at `2b7–22`: the **species** (*eidos*, "man") is *more* substance than the **genus** (*genos*, "animal") because it is closer to primary substance and gives a more proper, informative answer to "what is it?"',
        teachingTakeaway:
          'In *Categories* 5 (`2b7–22`), ontological priority runs bottom-up: Primary Individual > Species > Genus.',
        explanationHi:
          'कथन I, III और IV सीधे *Categories* 4–5 से लिए गए हैं। कथन II बिल्कुल उलटा लिखा है क्योंकि `2b7–22` में Aristotle साफ कहते हैं कि द्वितीयक द्रव्यों में **प्रजाति** (*eidos*, ‘मनुष्य’) जाति (*genos*, ‘पशु’) से *अधिक* द्रव्य है क्योंकि वह प्राथमिक द्रव्य के ज़्यादा करीब है।',
        distractorAnalysis: {
          0: {
            trapName: 'Canonical-Reduction Trap',
            whyTempting:
              'In *Posterior Analytics* and *Metaphysics*, Aristotle often lists fewer than ten categories, omitting *keisthai* and *echein*.',
            refutation:
              'In *Categories* Chapter 4 (`1b25–2a4`), all ten—explicitly including *keisthai* (sitting/lying) and *echein* (wearing shoes/armor)—are listed.',
          },
          2: {
            trapName: 'Platonic-Scope Inversion Trap',
            whyTempting:
              'In Platonic dialectic, higher, broader Forms (like Being or Animal) can seem architectonically superior.',
            refutation:
              'Aristotle explicitly inverts that at `2b7–14`: species is *more* substance than genus because it lies nearer to the concrete individual.',
          },
          3: {
            trapName: 'All-True Trap',
            whyTempting:
              'Three statements are true and II sounds plausible if one remembers genera are "higher."',
            refutation:
              'Statement II directly contradicts `2b7–8` ("Of the secondary substances the species is more a substance than the genus").',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_16',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Ontological Priority of Primary Substance Over Universals and Accidents',
        sourceAnchor: 'Aristotle, Categories ch. 5, 2a34–2b6 (Barnes 1991)',
        stem: 'Consider the following Assertion and Reason from *Categories* Chapter 5:\nAssertion [A]: In Aristotle\'s *Categories*, if primary substances did not exist, it would be impossible for any secondary substances or non-substantial properties to exist (`2b5–6`).\nReason [R]: Everything other than primary substances is either *said of* primary substances as subjects or *present in* primary substances as subjects, and neither universal predicates nor dependent accidents can exist apart from their ultimate subjects.',
        stemHi: '*Categories* अध्याय 5 से जुड़े इस Assertion और Reason पर विचार करें:\nAssertion [A]: Aristotle के *Categories* में अगर प्राथमिक द्रव्य न रहें, तो किसी भी द्वितीयक द्रव्य या अन्य गुण-धर्मों का अस्तित्व असंभव हो जाएगा (`2b5–6`)।\nReason [R]: प्राथमिक द्रव्यों के अलावा बाकी सब कुछ या तो उन पर विधेय रूप में कहा जाता है (*said of*) या उनके भीतर मौजूद रहता है (*present in*), और न सार्वभौम जातियां न आश्रित गुण अपने अंतिम आधार से अलग रह सकते हैं।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, but [R] does not explain [A].',
          'Both [A] and [R] are true, and [R] is the exact justification for [A].',
        ],
        optionsHi: [
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की व्याख्या नहीं करता',
          '[A] और [R] दोनों सही हैं, और [R], [A] का सटीक आधार है',
        ],
        correctIndex: 3,
        correctExplanation:
          'At `2a34–2b6`, Aristotle proves that secondary substances are *said of* primary substances (e.g., "animal" of "man" and hence of individual men) while accidents are *in* primary substances (e.g., color is in an *individual* body), concluding directly (`2b5–6`) that without primary substances nothing else could exist. [R] is Aristotle\'s explicit premise justifying [A].',
        teachingTakeaway:
          '`2b5–6` is Aristotle\'s anti-Platonic cornerstone: universals and properties depend for their existence on concrete individual substances, not vice versa.',
        explanationHi:
          '`2a34–2b6` पर Aristotle यही दिखाते हैं कि ‘पशु’ इसलिए मनुष्य पर लागू होता है क्योंकि वह ठोस व्यक्तियों पर लागू होता है, और ‘रंग’ शरीर में इसलिए है क्योंकि वह किसी ठोस शरीर में है—अतः प्राथमिक द्रव्यों के बिना कुछ भी नहीं टिक सकता। यही प्लेटो के अलग रहने वाले Forms के खिलाफ Aristotle का सबसे बड़ा आधार है।',
        distractorAnalysis: {
          0: {
            trapName: 'Metaphysics-Z Backprojection Trap',
            whyTempting:
              'Because *Metaphysics* Z investigates universal form (*eidos*), readers sometimes think Aristotle allows uninstantiated forms.',
            refutation:
              'Both *Categories* (`2a34–2b6`) and *Metaphysics* reject separated Platonic Forms; in *Categories*, [R] literally restates `2a34–b5`.',
          },
          1: {
            trapName: 'Platonist Inversion Trap',
            whyTempting:
              'Plato holds that Forms exist independently of sensory particulars.',
            refutation:
              'The prompt asks explicitly about *Categories* `2b5–6`, where Aristotle defends [A] verbatim.',
          },
          2: {
            trapName: 'Missed-Entailment Trap',
            whyTempting:
              'Students recognize [A] and [R] separately without noticing the logical link `hence` (`oun`, `2b5`).',
            refutation:
              'Aristotle connects `2a34–b5` to `2b5–6` with an explicit inferential particle ("so if the primary substances did not exist...").',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_17',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Tode Ti vs. Poion Ti and Why Parts & Differentiae Are Not "In a Subject"',
        sourceAnchor: 'Aristotle, Categories ch. 5, 3a7–3b23 (Barnes 1991)',
        stem: 'Which subtle distinction does Aristotle draw in *Categories* Chapter 5 (`3a7–3b23`) regarding substantial parts, differentiae, and primary vs. secondary substance?',
        stemHi: '*Categories* अध्याय 5 (`3a7–3b23`) में द्रव्य के हिस्सों, विभेदकों (*differentiae*) और प्राथमिक बनाम द्वितीयक द्रव्य के बारे में Aristotle कौन-सा बारीक फर्क करते हैं?',
        options: [
          'Bodily parts like a hand or head are "in a subject" just like whiteness, whereas secondary substances signify a numerically singular *tode ti*.',
          'Both primary substances and secondary substances strictly signify a *tode ti* ("this something"), whereas only non-substances signify *poion ti*.',
          'Neither bodily parts nor differentiae (e.g., "footed") are "in a subject"; and while primary substance signifies an indivisible *tode ti*, secondary substance signifies a certain essential qualification (*poion ti*), not a mere quality.',
          'Differentiae are predicated *homonymously* of species and individuals, whereas secondary substances are predicated *paronymously*.',
        ],
        optionsHi: [
          'हाथ या सिर जैसे शारीरिक हिस्से सफेदी की तरह ‘किसी विषय में मौजूद’ होते हैं, जबकि द्वितीयक द्रव्य एक अकेला *tode ti* दिखाते हैं',
          'प्राथमिक और द्वितीयक दोनों द्रव्य सख्ती से *tode ti* (‘यह खास एक चीज़’) दिखाते हैं, केवल गुण ही *poion ti* दिखाते हैं',
          'न शारीरिक हिस्से और न ही विभेदक (जैसे ‘दो पैरों वाला’) ‘किसी विषय में मौजूद’ हैं; और जहां प्राथमिक द्रव्य एक अविभाज्य *tode ti* दिखाता है, वहीं द्वितीयक द्रव्य एक खास सार-योग्यता (*poion ti*) दिखाता है, न कि महज़ कोई सामान्य गुण',
          'विभेदक प्रजातियों पर *homonymously* लागू होते हैं जबकि द्वितीयक द्रव्य *paronymously* लागू होते हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'At `3a21–32`, Aristotle insists that *differentiae* (such as "footed" or "two-footed") and *parts of substances* (like hand or head, recalling `1a24` "not as a part") are **not in a subject**, and at `3a33–b9` both secondary substances and differentiae are predicated **synonymously**. Then at `3b10–23`, he notes that every primary substance signifies a **"this something"** (*tode ti*), whereas secondary substance only *appears* by linguistic form to do so—in reality it signifies **a certain qualification** (*poion ti*) marking off a substance-kind (distinct from bare quality *poion* like "white").',
        teachingTakeaway:
          'Never treat "not in a subject" as exclusive to substance (differentiae share it, `3a21`), and distinguish primary substance (*tode ti*) from secondary substance (*poion ti*, `3b10–23`).',
        explanationHi:
          '`3a21–32` पर Aristotle स्पष्ट करते हैं कि शरीर के हिस्से और विभेदक दोनों ‘किसी विषय में मौजूद’ नहीं हैं (इसलिए ‘विषय में न होना’ केवल द्रव्य की अनोखी पहचान नहीं बन सकता), और `3b10–23` में बताते हैं कि प्राथमिक द्रव्य *tode ti* (ठोस व्यक्ति) है जबकि द्वितीयक द्रव्य एक तरह की सार-योग्यता (*poion ti*) बताता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Part-Inherence Confusion Trap',
            whyTempting:
              'Everyday English says "the hand is *in* the body", tempting students to place parts under "in a subject."',
            refutation:
              '`1a24` and `3a29–32` explicitly exclude parts from "in a subject"; parts of substances are themselves substances.',
          },
          1: {
            trapName: 'Grammatical-Surface Trap',
            whyTempting:
              'Aristotle himself admits at `3b13–15` that "man" and "animal" *seem* by grammatical form to signify a *tode ti*!',
            refutation:
              'At `3b15–18`, Aristotle immediately corrects that surface illusion: *"No, that is not true, rather it signifies a certain qualification (*poion ti*), for the subject is not, as the primary substance is, one."* ',
          },
          3: {
            trapName: 'Mixed-Predication Trap',
            whyTempting:
              'Students mix Chapter 1 terminology (*homōnyma*, *parōnyma*) with Chapter 5.',
            refutation:
              'At `3a33–b9`, Aristotle explicitly argues that *all* things from secondary substances and differentiae are predicated **synonymously** (*synōnymōs*), transmitting both name and definition.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_18',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Receiving Contraries (Malista Idion) & Categories vs. Metaphysics Z',
        sourceAnchor: 'Aristotle, Categories ch. 5, 4a10–4b19 (Barnes 1991); Lewis (2009)',
        stem: 'Why does Aristotle conclude that "being numerically one and able to receive contraries" (`Categories` 4a10–4b19) is the *most distinctive mark* (*malista idion*) of primary substance, even against the counterexample of statements (*logoi*) and beliefs (*doxai*)?',
        stemHi: 'Aristotle क्यों निष्कर्ष निकालते हैं कि ‘संख्या में एक रहते हुए विरोधी गुणों को ग्रहण कर पाना’ (`Categories` 4a10–4b19) प्राथमिक द्रव्य का *सबसे अनोखा लक्षण* (*malista idion*) है—कथनों (*logoi*) और विश्वासों (*doxai*) के उदाहरण के बावजूद?',
        options: [
          'Because a statement or belief flips between true and false *without undergoing any internal alteration in itself* (only the external fact changes), whereas a primary substance receives contraries by changing *within itself*.',
          'Because statements and beliefs are never true or false at different times, only eternally invariant.',
          'Because unlike statements, secondary substances such as "man" and "animal" also turn pale and dark in themselves.',
          'Because primary substances possess no contrary *other than* secondary substances.',
        ],
        optionsHi: [
          'क्योंकि कोई कथन या विश्वास बिना अपने भीतर कोई बदलाव लाए सिर्फ बाहरी तथ्य बदलने से सच और झूठ होता है, जबकि प्राथमिक द्रव्य *अपने अंदर* बदलकर विरोधी गुण ग्रहण करता है',
          'क्योंकि कथन और विश्वास कभी अलग-अलग समय पर सच या झूठ होते ही नहीं',
          'क्योंकि कथनों के उलट, ‘मनुष्य’ और ‘पशु’ जैसे द्वितीयक द्रव्य भी खुद अंदर से गोरे या काले होते रहते हैं',
          'क्योंकि प्राथमिक द्रव्यों का द्वितीयक द्रव्यों के अलावा कोई विरोधी होता ही नहीं',
        ],
        correctIndex: 0,
        correctExplanation:
          'At `4a21–4b13`, Aristotle concedes that a single statement ("he is sitting") or belief seems to receive contraries (true, then false). His decisive reply (`4a34–b13`) is that statements and beliefs remain wholly unchanged *in themselves*—they become false simply because the *thing* (*pragma*) moves! By contrast, an individual primary substance receives contraries precisely by undergoing internal change (e.g., warming up or growing pale). (Note also Lewis 2009: *Metaphysics* Z later analyzes *how* this persisting composite can change via form and matter.)',
        teachingTakeaway:
          'Statements flip truth-value extrinsically (*Cambridge change*); only primary substances persist numerically while undergoing genuine *internal* alteration (`4a34–b19`).',
        explanationHi:
          '`4a21–4b13` पर Aristotle खुद मानते हैं कि ‘वह बैठा है’ जैसा एक कथन कभी सच और कभी झूठ लगता है, पर तुरंत जवाब देते हैं कि कथन के अंदर खुद कोई बदलाव नहीं होता—बदलाव बाहर बैठने वाले इंसान में आता है। इसलिए अपने भीतर बदलते हुए भी संख्या में एक बने रहना सिर्फ प्राथमिक द्रव्य की पहचान है।',
        distractorAnalysis: {
          1: {
            trapName: 'Eternal-Proposition Trap',
            whyTempting:
              'Modern logic often treats propositions as timelessly time-indexed ("Socrates sits at t1").',
            refutation:
              'Aristotle treats token statements/beliefs as temporally evaluable (`4a23–28`)—granting they flip from true to false—and refutes the counterexample via *extrinsic vs. intrinsic change*.',
          },
          2: {
            trapName: 'Universal-Alteration Trap',
            whyTempting:
              'We loosely say "mankind changes" or "animals turn hot and cold."',
            refutation:
              'Strictly speaking (`4a10–21`), a universal kind does *not* undergo alteration in itself; concrete primary individuals do.',
          },
          3: {
            trapName: 'Contrariety Confusion Trap',
            whyTempting:
              'At `3b24–32`, Aristotle mentions substance has no contrary.',
            refutation:
              'Secondary substances are species/genera of primary substances, never their contraries; and lacking contraries (`3b24`) is disqualified as *unique* because definite quantities also lack contraries (`3b29`).',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_19',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Soul as First Actuality & the Eye/Axe Analogies in De Anima II.1',
        sourceAnchor: 'Aristotle, De Anima II.1, 412a22–b22 (Shields trans., pp. 50–73)',
        stem: 'In *De Anima* II.1 (`412a22–b22`, Shields trans.), what do Aristotle\'s distinctions between first/second actuality and the eye/axe analogies establish about the soul (*psuchē*)?',
        stemHi: '*De Anima* II.1 (`412a22–b22`) में पहली/दूसरी वास्तविकता और आंख/कुल्हाड़ी के उदाहरणों से Aristotle आत्मा (*psuchē*) के बारे में क्या साबित करते हैं?',
        options: [
          'The soul is identical to active waking consciousness (*second actuality*), so a person in dreamless sleep temporarily lacks a soul.',
          'The soul is an immortal immaterial substance using the body like a tool, separable from flesh without altering what flesh is.',
          'The soul is a fine material vapor dispersed through the lungs that vanishes into air at death.',
          'The soul is the *first actuality* of a natural organic body (possessing life-capacities even while asleep); once soul departs, a body or eye remains an eye only *homonymously*, like a stone eye.',
        ],
        optionsHi: [
          'आत्मा केवल जागती हुई सक्रिय चेतना (*second actuality*) है, इसलिए गहरी नींद में इंसान के पास अस्थायी रूप से आत्मा नहीं होती',
          'आत्मा एक अमर अभौतिक तत्व है जो शरीर को एक औज़ार की तरह चलाती है और शरीर के बिना मांस-हड्डी वैसी ही बनी रहती है',
          'आत्मा फेफड़ों में बहने वाली एक बारीक हवा है जो मौत के समय हवा में उड़ जाती है',
          'आत्मा एक अंग-युक्त प्राकृतिक शरीर की *पहली वास्तविकता* (सोते समय भी मौजूद जीवन-क्षमता) है; आत्मा निकलते ही शरीर या आंख केवल नाम मात्र (*homonymously*) के रह जाते हैं, जैसे पत्थर की आंख',
        ],
        correctIndex: 3,
        correctExplanation:
          'At `412a22–28`, Aristotle distinguishes possessing knowledge (*first actuality*) from exercising it (*second actuality*), defining soul as **first actuality** (*entelecheia hē prōtē*) of an organic natural body (`412b5–6`)—preserved even during sleep. With the axe (`412b12–17`) and eye (`412b18–22`) analogies, he shows that soul is a body\'s defining functional form: without sight/soul, a dead eye or body is no longer an eye or human body except **homonymously** (`412b20–22`).',
        teachingTakeaway:
          'Aristotelian *psuchē* is neither a ghost inside a machine nor bare chemical stuff; it is the *first-actuality functional form* constitutive of an organ-equipped living body.',
        explanationHi:
          '`412a22–28` में Aristotle ज्ञान रखने (*first actuality*) और उसका अभी इस्तेमाल करने (*second actuality*) का फर्क बताते हैं और आत्मा को शरीर की पहली वास्तविकता (`412b5–6`) कहते हैं, जो सोते हुए भी मौजूद रहती है। कुल्हाड़ी और आंख की उपमा दिखाती है कि आत्मा कोई अलग भूत नहीं बल्कि जीवित अंगों को सार्थक बनाने वाला रूप है।',
        distractorAnalysis: {
          0: {
            trapName: 'Actuality-Level Inversion Trap',
            whyTempting:
              'Knowing Aristotle prioritizes actuality (*energeia*), students forget his vital two-level split inside *II.1*.',
            refutation:
              '`412a24–27` explicitly likens soul to *having* knowledge (analogous to *sleep*, `412a25`), not actively contemplating (analogous to *waking*).',
          },
          1: {
            trapName: 'Cartesian-Dualist Projection Trap',
            whyTempting:
              'Aristotle does mention the *sailor in a ship* question at `413a8–9` and immaterial *nous* in `III.5`.',
            refutation:
              'In `II.1` (`412b6–22`), Aristotle explicitly denies that soul and body are two separate substances (`wax and impression`), insisting a separated corpse is a body only *homonymously*.',
          },
          2: {
            trapName: 'Pre-Socratic Materialism Trap',
            whyTempting:
              'Democritus and Diogenes of Apollonia (reviewed in *De Anima* I) treated soul as fire atoms or air (*pneuma*).',
            refutation:
              'Aristotle systematically refutes materialist soul theories in Book I and defines soul as *form* (*eidos*), not *matter* (*hylē*), at `412a19–21`.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_20',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Nested Soul Capacities & Methodological Priority of Objects',
        sourceAnchor: 'Aristotle, De Anima II.2–4, 413a20–415a22 (Shields trans.)',
        stem: 'Which of the following statements accurately reflect Aristotle\'s account of soul capacities (*dynameis*) in *De Anima* II.2–4?\nI. Plants possess only the nutritive (*threptikon*) soul-capacity, which every mortal living being also possesses.\nII. Soul types form a nested series like geometric figures (triangle inside quadrilateral), so there is no separate generic "soul" over and above specific living kinds (`414b20–33`).\nIII. Wherever sense perception (*aisthēsis*) exists, desire (*orexis*) and awareness of pleasure/pain also exist (`414b1–6`).\nIV. To define any soul faculty, we must first examine the internal faculty itself before looking at its activities (*energeiai*) or objects (`415a14–22`).',
        stemHi: '*De Anima* II.2–4 में आत्मा की क्षमताओं (*dynameis*) के बारे में इनमें से कौन-से कथन सही हैं?\nI. पौधों में केवल पोषण वाली (*threptikon*) क्षमता होती है, जो हर नश्वर जीव में पाई जाती है।\nII. आत्मा के प्रकार ज्यामितीय आकृतियों की तरह एक के भीतर एक क्रम में रहते हैं (जैसे चतुर्भुज में त्रिभुज), इसलिए विशिष्ट जीवों से ऊपर कोई अलग सामान्य ‘आत्मा’ नहीं है (`414b20–33`)।\nIII. जहां भी इंद्रिय-ज्ञान (*aisthēsis*) होता है, वहां इच्छा (*orexis*) और सुख-दुख का एहसास भी होता है (`414b1–6`)।\nIV. किसी भी मानसिक क्षमता को समझने के लिए सबसे पहले उसके बाहरी विषयों से पहले खुद आंतरिक क्षमता को देखना चाहिए (`415a14–22`)।',
        options: [
          'I and IV only',
          'I, II, and III only',
          'II and IV only',
          'I, II, III, and IV',
        ],
        optionsHi: [
          'केवल I और IV',
          'केवल I, II और III',
          'केवल II और IV',
          'I, II, III और IV सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I (`413a31–33`, `415a23–25`), II (`414b20–33`), and III (`414b1–6`) are exact doctrines of `II.2–4`. Statement IV inverts Aristotle\'s explicit methodological rule at `II.4, 415a16–22`: **objects** (*antikeimena*—e.g., food, color) are prior in account to **activities** (*energeiai*—digesting, seeing), which are prior in account to **capacities** (*dynameis*—nutritive, perceptive soul).',
        teachingTakeaway:
          'Aristotle\'s philosophy of mind is "world-first": understand the *object* (color, truth) → understand the *activity* (seeing, thinking) → define the *capacity*!',
        explanationHi:
          'कथन I, II और III सीधे `II.2–4` के सिद्धांत हैं। कथन IV Aristotle के नियम को उल्टा कर देता है क्योंकि `II.4, 415a16–22` में वे साफ कहते हैं कि पहले बाहरी विषयों (खाना, रंग, सत्य) को समझो, फिर क्रिया (देखना, सोचना) को, और उसके आधार पर क्षमता को परिभाषित करो।',
        distractorAnalysis: {
          0: {
            trapName: 'Faculty-First Inversion Trap',
            whyTempting:
              'Modern cognitive psychology often begins inside the mechanism before asking about its environment.',
            refutation:
              '`415a16–22` explicitly specifies the reverse order: objects → actualities → capacities.',
          },
          2: {
            trapName: 'Partial-Recall Trap',
            whyTempting:
              'The geometric figure analogy (II) is memorable, while IV sounds vaguely logical.',
            refutation:
              'Accepting IV directly contradicts `415a16–22`, and omitting I & III misses two bedrock claims of `II.2–3`.',
          },
          3: {
            trapName: 'All-Four Trap',
            whyTempting:
              'I, II, and III are true and IV borrows the right three Aristotelian terms (*capacity, activity, object*).',
            refutation:
              'Statement IV reverses the exact directional order (`objects first → activities → capacities`) prescribed at `415a16–22`.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_21',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Preservative Actualization & Receiving Form Without Matter',
        sourceAnchor: 'Aristotle, De Anima II.5, 417b2–16; II.12, 424a17–b3 (Shields trans.)',
        stem: 'Assess the Assertion and Reason regarding Aristotle\'s theory of sense perception in *De Anima* II.5 and II.12:\nAssertion [A]: Transitioning from possessing a sense capacity (first actuality) to actively perceiving an external object (second actuality) is *not* an ordinary destructive alteration (*alloiōsis*), and involves receiving the object\'s perceptible form without its matter.\nReason [R]: In active perceiving, the sense\'s natural capacity is preserved and brought to completion (*sōtēria*, `417b3`), and its underlying sensory ratio (*logos*) registers formal proportion—like wax taking a signet ring\'s seal without absorbing iron or gold.',
        stemHi: '*De Anima* II.5 और II.12 में इंद्रिय-ज्ञान (*aisthēsis*) पर इस Assertion और Reason को परखें:\nAssertion [A]: इंद्रिय क्षमता रखने (पहली वास्तविकता) से सक्रिय रूप से किसी वस्तु को महसूस करने (दूसरी वास्तविकता) में जाना कोई साधारण नष्ट करने वाला बदलाव (*alloiōsis*) नहीं है, और इसमें वस्तु का रूप बिना उसके पदार्थ के ग्रहण किया जाता है।\nReason [R]: सक्रिय अनुभव में इंद्रिय की प्राकृतिक क्षमता सुरक्षित रहकर पूरी होती है (*sōtēria*, `417b3`), और उसका संतुलित अनुपात (*logos*) रूप को वैसे ही पकड़ता है जैसे मोम लोहे या सोने को लिए बिना अंगूठी की छाप ले लेता है।',
        options: [
          'Both [A] and [R] are true, and [R] correctly explains [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are false.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों गलत हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'In `II.5` (`417b2–16`), Aristotle distinguishes destructive alteration (replacing cold with hot) from **preservation** (*sōtēria*, `417b3–5`) of what is in potentiality by what is in actuality. In `II.12` (`424a17–b3`), he explains perception as receiving perceptible form without matter via the signet-ring/wax analogy and the organ\'s internal *logos* (mean/ratio). Both [A] and [R] are true, and [R] explains [A].',
        teachingTakeaway:
          'Active perceiving is *fulfillment* (`II.5`), not material corruption, mediated by a balanced sensory *logos* receiving form without matter (`II.12`).',
        explanationHi:
          '`II.5` (`417b2–16`) में Aristotle ठंडे से गर्म होने जैसे नाशकारी बदलाव के उलट क्षमता के सुरक्षित विकास (*sōtēria*) की बात करते हैं, और `II.12` (`424a17–b3`) में मोम व अंगूठी के उदाहरण से समझाते हैं कि इंद्रिय का *logos* बिना पदार्थ लिए केवल संवेद्य रूप ग्रहण करता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Crude-Material-Replication Trap',
            whyTempting:
              'Empedocles and Democritus claimed physical effluences literally enter the eye.',
            refutation:
              'Aristotle explicitly denies material transfer via the wax/ring contrast (`424a19–21`) and characterizes `417b3` as preservation (*sōtēria*), making [R] true.',
          },
          2: {
            trapName: 'Ordinary-Alteration Trap',
            whyTempting:
              'In `II.5, 416b33–34`, Aristotle starts by saying perception seems to be a kind of alteration (*alloiōsis tis*).',
            refutation:
              'By `417b2–16`, he qualifies that preliminary remark: active perceiving is either *not* alteration or a distinct *non-destructive* kind of alteration.',
          },
          3: {
            trapName: 'Global Rejection Trap',
            whyTempting:
              'Only tempting if one confuses Aristotle with later behaviorism or Cartesianism.',
            refutation:
              'Both [A] and [R] directly capture `417b2–16` and `424a17–b3`.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_22',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Phantasia Distinguished from Perception & Belief in De Anima III.3',
        sourceAnchor: 'Aristotle, De Anima III.3, 427a17–429a9 (Shields trans.; Hamlyn 1993)',
        stem: 'How does Aristotle distinguish *phantasia* (appearance/imagination) from both sense perception (*aisthēsis*) and belief (*doxa*) in *De Anima* III.3 (`427a17–429a9`)?',
        stemHi: '*De Anima* III.3 (`427a17–429a9`) में Aristotle कल्पना/प्रतीति (*phantasia*) को इंद्रिय-ज्ञान (*aisthēsis*) और विश्वास (*doxa*) दोनों से कैसे अलग करते हैं?',
        options: [
          '*Phantasia* is infallible whenever an object is distant, whereas *aisthēsis* is mostly false and *doxa* is non-rational.',
          '*Phantasia* is a movement caused by actual perception—unlike *aisthēsis* (it occurs in dreams and is mostly false) and unlike *doxa* (it lacks rational conviction, so the sun *appears* a foot across even when we *believe* it is larger than the inhabited earth).',
          '*Phantasia* is identical to true belief (*orthē doxa*) in Plato\'s *Meno*, except that animals possess *doxa* without *phantasia*.',
          '*Phantasia* is an intellectual capacity of *nous* completely independent of any prior sense perception.',
        ],
        optionsHi: [
          'दूर की वस्तु होने पर *phantasia* कभी गलत नहीं होती, जबकि *aisthēsis* ज़्यादातर झूठी और *doxa* अतार्किक होती है',
          '*Phantasia* सक्रिय इंद्रिय-ज्ञान से पैदा हुई एक गति है—जो *aisthēsis* से अलग है (यह सपनों में भी होती है और अक्सर झूठी होती है) और *doxa* से भी अलग है (इसमें विश्वास या निर्णय नहीं होता, जैसे सूरज एक फुट चौड़ा *दिखता* है भले हम *मानते* हैं कि वह पृथ्वी से बड़ा है)',
          '*Phantasia* प्लेटो के *Meno* की *orthē doxa* जैसी ही है, बस जानवरों में *phantasia* के बिना *doxa* होती है',
          '*Phantasia* बुद्धि (*nous*) की ऐसी क्षमता है जिसका पहले के किसी इंद्रिय-अनुभव से कोई संबंध नहीं होता',
        ],
        correctIndex: 1,
        correctExplanation:
          'At `428a5–429a2`, Aristotle separates *phantasia* from both perception and belief: (1) vs. *aisthēsis*—perception of proper objects is always true (or minimally false), whereas *phantasia* occurs with eyes shut/in dreams (`428a7–8`) and is mostly false (`428a11–12`); (2) vs. *doxa*—belief entails conviction (*pistis*) and reason (*logos*), which non-human animals lack (`428a19–24`), and as the famous **sun example** (`428b2–4`) proves, the sun *appears* a foot across even while we *believe* it is larger than the inhabited earth! He concludes (`429a1–2`) that *phantasia* is a movement caused by actual sense perception.',
        teachingTakeaway:
          'The "foot-wide sun" case (`428b2–4`) is Aristotle\'s classic proof that *appearing* (*phantasia*) and *judging/believing* (*doxa*) are irreducible faculties.',
        explanationHi:
          '`428a5–429a2` पर Aristotle दिखाते हैं कि आंखें बंद होने या सपने में *aisthēsis* न होने पर भी *phantasia* चलती है और ज़्यादातर गलत होती है; और एक फुट चौड़े दिखने वाले सूरज (`428b2–4`) का उदाहरण साबित करता है कि किसी चीज़ का ‘वैसा दिखना’ (*phantasia*) और ‘सच मानना’ (*doxa*) दो अलग क्षमताएं हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Accuracy-Inversion Trap',
            whyTempting:
              'Reverses the truth-reliability profiles of *aisthēsis* and *phantasia*.',
            refutation:
              'At `428a11–12`, Aristotle says *sensations* (of proper sensibles) are always true, whereas *phantasiai* are mostly false.',
          },
          2: {
            trapName: 'Animal-Belief Confusion Trap',
            whyTempting:
              'Plato discusses *doxa* in *Meno*, and Aristotle credits animals with cleverness.',
            refutation:
              'At `428a19–24`, Aristotle argues that many animals have *phantasia*, yet **none** have *logos* or belief (*doxa*) requiring rational conviction (*pistis*).',
          },
          3: {
            trapName: 'Autonomous-Imagination Trap',
            whyTempting:
              'In modern usage, "imagination" suggests inventing content independent of experience.',
            refutation:
              'Aristotle defines *phantasia* (`429a1–2`) explicitly as a movement (*kinēsis*) **generated by actual sense perception**.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_23',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'The Anaxagorean Unmixed Argument & No-Organ Proof for Nous',
        sourceAnchor: 'Aristotle, De Anima III.4, 429a13–429b5 (Shields trans.); Cohoe (2014)',
        stem: 'Consider the structure of Aristotle\'s argument in *De Anima* III.4 (`429a18–b5`): `P1`: *Nous* can think *all* intelligible forms. `P2`: Anything having a fixed physical nature or bodily organ filters out or suffers impairment from extreme stimuli (as dazzling light blinds the eye). `P3`: Grasping intensely intelligible truths leaves *nous* *better* able, not less able, to grasp lesser truths. Which conclusion follows validly and matches Aristotle\'s text?',
        stemHi: '*De Anima* III.4 (`429a18–b5`) में Aristotle के तर्क की बनावट देखें: `P1`: *Nous* सभी बुद्धिगम्य रूपों को सोच सकता है। `P2`: जिस चीज़ का अपना तय भौतिक स्वभाव या शारीरिक अंग हो, वह तेज़ आघात से कमजोर पड़ती है या बाधा डालती है (जैसे तेज़ चमक आंख को चौंधिया देती है)। `P3`: बहुत गहरे बुद्धिगम्य सत्य को समझने के बाद *nous* छोटी बातों को समझने में कम नहीं बल्कि और *बेहतर* हो जाता है। इससे कौन-सा निष्कर्ष निकलता है?',
        options: [
          '*Nous* is a higher-resolution physical sense organ situated in the pineal gland or brain ventricles.',
          '*Nous* can think only mathematical forms, because physical objects require an organic sensory instrument.',
          '*Nous* actively contains all intelligible forms actually from birth, requiring no potentiality or unwritten tablet.',
          '*Nous* is unmixed (*amigēs*) with body, has no bodily organ (*oude organon*), and exists prior to actual thinking solely as pure potentiality (like an unwritten tablet, `429b31`).',
        ],
        optionsHi: [
          '*Nous* मस्तिष्क के किसी हिस्से में स्थित एक ज़्यादा बारीक भौतिक इंद्रिय-अंग है',
          '*Nous* केवल गणितीय रूप सोच सकता है क्योंकि भौतिक चीज़ों के लिए शारीरिक अंग चाहिए',
          '*Nous* जन्म से ही सक्रिय रूप से सभी रूपों से भरा रहता है और किसी कोरी तख्ती की ज़रूरत नहीं होती',
          '*Nous* शरीर से अमिश्रित (*amigēs*) है, उसका कोई शारीरिक अंग नहीं है (*oude organon*), और असल सोचने से पहले वह केवल शुद्ध क्षमता (जैसे अनलिखी तख्ती, `429b31`) के रूप में होता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Combining `P1` (universal scope, endorsing Anaxagoras at `429a18–20`), `P2` (interference of intrinsic physical properties, `429a20–27`), and `P3` (non-fatigue/enhancement after intense intelligibles vs. sensory dazzling, `429a29–b5`), Aristotle deduces that *nous* is **unmixed** (*amigēs*), **impassive** (*apathēs*), and **without any bodily organ**, being actually nothing before thinking—like an unwritten writing tablet (*grammateion*, `429b30–430a2`).',
        teachingTakeaway:
          'Aristotle\'s sensory-overload test (`429a29–b5`) turns empirical phenomenology into a direct argument against reducing *nous* to a bodily organ.',
        explanationHi:
          '`429a18–b5` में Anaxagoras के अनमिश्रण सिद्धांत और इंद्रियों के चौंधियाने बनाम बुद्धि के और निखरने के अनुभव से Aristotle निष्कर्ष निकालते हैं कि *nous* का कोई शारीरिक अंग नहीं है, और वह पहले से भरे बिना किसी अनलिखी पाटी (*grammateion*) की तरह सभी रूप सोचने की शुद्ध क्षमता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Cartesian/Neuro-Localization Trap',
            whyTempting:
              'Modern students read "mind" and immediately look for the brain (or Descartes\' pineal gland).',
            refutation:
              '`429a24–27` explicitly denies *any* bodily organ to *nous* (*oude organon estin autou*).',
          },
          1: {
            trapName: 'Scope-Narrowing Trap',
            whyTempting:
              '`429b10–22` notes a distinction between concrete natural things (flesh) and abstract essences (straightness).',
            refutation:
              'Both kinds of essence are grasped by *nous* (`429a18`: "it thinks *all* things"); *nous* simply uses perceptual/*phantasia* aid when judging enmattered composites.',
          },
          2: {
            trapName: 'Platonic Innatism Trap',
            whyTempting:
              'Looks back to *Meno*\'s *anamnēsis* of innate knowledge.',
            refutation:
              'At `429a22–24` and `429b30–430a2`, Aristotle rejects pre-loaded actual concepts in receptive *nous*: it is *potentially* all intelligibles, *actually* none before thinking.',
          },
        },
      },
      {
        id: 'sem1_dsc2_mcq_24',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Nous Poiētikos vs. Pathētikos & Contemporary Mind Debates',
        sourceAnchor: 'Aristotle, De Anima III.5, 430a10–25 (Shields trans.); Cohoe (2014); Nussbaum & Rorty (1995)',
        stem: 'In *De Anima* III.5 (`430a10–25`), how does Aristotle characterize the productive intellect (traditionally called *nous poiētikos*) relative to passive intellect (*nous pathētikos*) and contemporary functionalism?',
        stemHi: '*De Anima* III.5 (`430a10–25`) में Aristotle सक्रिय बुद्धि (जिसे परंपरागत रूप से *nous poiētikos* कहा जाता है) को निष्क्रिय बुद्धि (*nous pathētikos*) और आधुनिक functionalism के संदर्भ में कैसे रखते हैं?',
        options: [
          'Productive *nous* is a perishable bodily configuration identical to cerebral blood flow, proving Aristotle was a pure reductive physicalist.',
          'Productive *nous* retains full autobiographical personal memories after biological death because it is identical with *phantasia*.',
          'Analogous to **light** making potential colors actual, productive *nous* is separable (*chōristos*), impassive, unmixed, essentially *energeia*, and alone immortal (`430a23`), whereas passive *nous* is perishable (`phthartos`)—explaining both why "we do not remember" (`430a23–25`) and why Aristotelian mind resists complete physicalist functionalism.',
          'Aristotle coins the exact Greek phrase *nous poiētikos* in `430a15` to identify productive *nous* exclusively with the Democritean world-soul.',
        ],
        optionsHi: [
          'सक्रिय *nous* मस्तिष्क के रक्त-प्रवाह जैसा एक नश्वर शारीरिक ढांचा है, जिससे साबित होता है कि Aristotle विशुद्ध भौतिकवादी थे',
          'सक्रिय *nous* मृत्यु के बाद भी पूरी व्यक्तिगत याददाश्त बचाए रखता है क्योंकि वह *phantasia* के बराबर है',
          'जैसे **रोशनी** छिपे हुए रंगों को असली रंग बनाती है, वैसे ही सक्रिय *nous* अलग हो सकने वाला (*chōristos*), निर्विकार, अमिश्रित, स्वरूप से सक्रिय (*energeia*) और अकेला अमर है (`430a23`), जबकि निष्क्रिय *nous* नश्वर (`phthartos`) है—इसी से साफ होता है कि ‘हम क्यों याद नहीं रखते’ (`430a23–25`) और क्यों *nous* पूरी तरह शारीरिक functionalism में नहीं समाता',
          'Aristotle `430a15` में खुद *nous poiētikos* शब्द गढ़कर उसे Democritus की विश्व-आत्मा से जोड़ते हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'At `430a14–25`, Aristotle likens the intellect that *makes all things* to **light** turning potential colors into actual colors, calling it **separable (*chōristos*), impassive (*apathēs*), unmixed (*amigēs*), essentially activity (*energeia*)**, and **"alone immortal and eternal"** (`430a23`), while declaring **passive intellect (*pathētikos nous*) perishable (*phthartos*)** so that *"we do not remember"* (`430a23–25`). This marks the exact tension in contemporary philosophy of mind (Cohoe 2014; Nussbaum & Rorty 1995): while `II.1–12` inspires non-reductive functionalism, `III.4–5` places higher *nous* beyond bodily realization.',
        teachingTakeaway:
          'Read *De Anima* with both eyes open: hylomorphic functionalism fits biological capacities (`II.1–12`), while *III.5* confronts the irreducible, organ-free luminosity of *nous*.',
        explanationHi:
          '`430a14–25` में सब कुछ बनाने वाली बुद्धि की तुलना **रोशनी** (*phōs*) से की गई है, और इसे *chōristos* (अलग), *apathēs* व अमर बताया गया है, जबकि *nous pathētikos* नष्ट हो जाता है—इसलिए मृत्यु के बाद व्यक्तिगत स्मृतियां नहीं बचतीं और *De Anima* का तीसरा भाग दूसरे भाग के जैविक functionalism से आगे निकल जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Total-Physicalism Trap',
            whyTempting:
              'Materialist readers celebrate `II.1` hylomorphism and try to squeeze `III.5` into brain physiology.',
            refutation:
              '`430a17–23` explicitly calls productive *nous* *chōristos* (separable), *apathēs*, *amigēs*, and *athanaton kai aidion* (immortal and eternal)—impossible for brain tissue.',
          },
          1: {
            trapName: 'Personal-Memory Trap',
            whyTempting:
              'Readers assume "immortal intellect" means surviving with full personal episodic memory.',
            refutation:
              '`430a23–25` explicitly says *"we do not remember"* (*ou mnēmoneuomen*) because passive intellect is perishable (*phthartos*).',
          },
          3: {
            trapName: 'Lexical-Backprojection Trap',
            whyTempting:
              'Secondary textbooks routinely use the label *nous poiētikos*.',
            refutation:
              'Aristotle does *not* write the noun phrase *nous poiētikos* at `430a15` (he writes *ho tō panta poiein*, "the intellect by making all things"), and he certainly never endorses Democritus\' materialist atomism.',
          },
        },
      },
    ],
    matchingColumns: [
      {
        id: 'sem1_dsc2_match_u1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Match: Euthyphro & Crito Core Concepts',
        instruction:
          'Match each concept or textual device from Unit 1 (List I) with its exact philosophical role in Plato\'s *Euthyphro* or *Crito* (List II).',
        instructionHi:
          'Unit 1 (List I) की हर अवधारणा या संवाद-युक्ति को List II में प्लेटो के *Euthyphro* या *Crito* में उसकी सही दार्शनिक भूमिका से मिलाएं।',
        columnAHeader: 'Dialogue Concept / Passage',
        columnBHeader: 'Philosophical Role & Outcome',
        pairs: [
          {
            id: 'u1_m1',
            left: 'Single Form (*eidos*) & Standard (*paradeigma*) (`Euthyphro` 6d–e)',
            right: 'Universal character by which all pious acts are pious and by which disputed cases are judged',
            rationale:
              'Rejecting Euthyphro\'s mere example (`5d–e`), Socrates demands the single *eidos* serving as an objective model (*paradeigma*) to test moral claims (`6e`).',
            rationaleHi:
              'Euthyphro के सिर्फ एक उदाहरण (`5d–e`) को ठुकराकर Socrates वह एकल *eidos* मांगते हैं जो विवादित मामलों को परखने का पैमाना (*paradeigma*) बने (`6e`)।',
          },
          {
            id: 'u1_m2',
            left: 'God-loved (*theophiles*) as *Pathos* (`Euthyphro` 10a–11b)',
            right: 'Passive state caused by divine loving, distinct from the essence (ousia) of piety',
            rationale:
              'Via the active/passive participle argument (`10a–d`), Socrates proves *theophiles* results from loving, whereas the pious is loved *because* it is pious (`10d–11b`).',
            rationaleHi:
              'सक्रिय/निष्क्रिय क्रियाओं के तर्क (`10a–d`) से Socrates साबित करते हैं कि *theophiles* प्यार होने की अवस्था (*pathos*) है, जबकि पवित्र चीज़ अपने सार (*ousia*) की वजह से प्यारी लगती है।',
          },
          {
            id: 'u1_m3',
            left: 'Subordinate Service (*hypēretikē*) (`Euthyphro` 13d–15b)',
            right: 'Attempted part-of-justice definition that collapses for lack of a divine work (ergon)',
            rationale:
              'After *therapeia* fails (`13c`), Euthyphro cannot specify what noble product (*ergon*) gods accomplish with our help (`13e–14b`), falling back into commercial barter (`14e`) and *theophiles* (`15b`).',
            rationaleHi:
              'देवताओं की देखभाल (*therapeia*) टूटने के बाद भी Euthyphro यह नहीं बता पाता कि देवताओं का वह कौन-सा महान काम (*ergon*) है जिसमें हम मदद करते हैं, और फिर *theophiles* पर गिर जाता है।',
          },
          {
            id: 'u1_m4',
            left: 'Anti-Retaliation Rule (`Crito` 49a–d)',
            right: 'Unconditional ban on doing injustice or returning wrong for wrong (antadikein)',
            rationale:
              'Because injustice harms the soul (`47d–48b`), Socrates bars *antadikein* even in response to an unjust judicial conviction (`49a–d`).',
            rationaleHi:
              'अन्याय करने से खुद आत्मा को चोट पहुंचती है (`47d–48b`), इसलिए Socrates अदालत के गलत फैसले के बाद भी अन्याय के बदले अन्याय (*antadikein*) को सख्ती से मना करते हैं।',
          },
          {
            id: 'u1_m5',
            left: 'Persuade or Obey (*peithein ē poiein*) (`Crito` 51b–52d)',
            right: 'Tacit civic duty contracted in deed (ergo) by staying in Athens past adulthood',
            rationale:
              'Having benefited from Athens\' laws and declined the penalty-free exit option (`51d–e`), Socrates is bound in deed to persuade the city or obey its verdicts (`51b–c`, `52d`).',
            rationaleHi:
              'पूरी ज़िंदगी एथेंस में रहकर बाहर जाने का अवसर न चुनने से Socrates ने काम से (*ergō*) यह कर्तव्य स्वीकार किया है कि या तो कानून को तर्क से मनाएं या उसका पालन करें।',
          },
        ],
      },
      {
        id: 'sem1_dsc2_match_u2',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Match: Meno\'s Epistemological & Dialectical Architecture',
        instruction:
          'Match each concept, metaphor, or textual episode in Plato\'s *Meno* (List I) with its exact philosophical function (List II).',
        instructionHi:
          'प्लेटो के *Meno* (List I) की हर अवधारणा, रूपक या प्रसंग को List II में उसके सही दार्शनिक काम से मिलाएं।',
        columnAHeader: 'Meno Concept / Episode',
        columnBHeader: 'Epistemological Function',
        pairs: [
          {
            id: 'u2_m1',
            left: 'Swarm of Virtues & Bee Analogy (`Meno` 71e–73c)',
            right: 'Demonstrates that diverse social roles still share one unified essence of virtue',
            rationale:
              'Just as bees share one *ousia* despite varied appearance (`72b`), men, women, and children are virtuous through the same temperance and justice (`73a–c`).',
            rationaleHi:
              'जैसे आकार में अलग होने के बाद भी सारी मधुमक्खियों का मूल गुण एक है (`72b`), वैसे ही पुरुष, स्त्री और बच्चे सब न्याय व संयम के एक ही सद्गुण में साझेदार हैं।',
          },
          {
            id: 'u2_m2',
            left: 'Torpedo Fish (*narkē*) Shock (`Meno` 80a–84c)',
            right: 'Productive aporia that dissolves false conceit and awakens readiness to inquire',
            rationale:
              'In `84a–c`, numbing the slave boy out of his wrong `4`-ft and `3`-ft guesses turns arrogant error into humble, motivated inquiry.',
            rationaleHi:
              '`84a–c` में `4` और `3` फुट के गलत अनुमान टूटने पर गुलाम लड़के में आई उलझन उसका झूठा आत्मविश्वास हटाकर सच खोजने की असली प्यास जगाती है।',
          },
          {
            id: 'u2_m3',
            left: 'Square on the Diagonal (*diametros*) (`Meno` 84d–85b)',
            right: 'Visual-rational discovery eliciting latent geometric truth without arithmetic naming',
            rationale:
              'Because `√8` is incommensurable, Socrates uses four `2×2` squares cut by diagonals to show four halves yield area `8` sq ft (`85a–b`).',
            rationaleHi:
              'क्योंकि `√8` को सीधी पूर्ण संख्या में नहीं बोला जा सकता, Socrates चार `2×2` वर्गों को विकर्ण (*diametros*) से काटकर दिखाते हैं कि चार आधे हिस्सों से `8` वर्ग फुट का वर्ग बनता है।',
          },
          {
            id: 'u2_m4',
            left: 'Geometer\'s Hypothesis (`Meno` 86e–89a)',
            right: 'Conditional inquiry testing virtue\'s teachability via whether virtue is knowledge',
            rationale:
              'Forced to ask "how" before knowing "what", Socrates stipulates: virtue is teachable iff it is knowledge (`87b–c`), tested via wisdom\'s unconditional benefit (`88b–89a`).',
            rationaleHi:
              'सद्गुण *क्या है* जाने बिना ‘सिखाया जा सकता है या नहीं’ जांचने के लिए Socrates ज्यामिति जैसी शर्त रखते हैं: सद्गुण सिखाने योग्य है iff वह ज्ञान है (`87b–c`)।',
          },
          {
            id: 'u2_m5',
            left: 'Statues of Daedalus & *Aitias Logismos* (`Meno` 97d–98b)',
            right: 'Explanatory reasoning that tethers fleeting true belief (orthe doxa) into episteme',
            rationale:
              'Unlike untethered runaway statues (`97d–e`), *epistēmē* binds *orthē doxa* permanently via *aitias logismos*—explicitly equated with *anamnēsis* at `98a`.',
            rationaleHi:
              'भाग जाने वाली Daedalus की मूर्तियों के उलट (`97d–e`), *epistēmē* कारण की समझ (*aitias logismos*, यानी *anamnēsis*) से सच्ची राय को पक्का बांध देती है।',
          },
        ],
      },
      {
        id: 'sem1_dsc2_match_u3',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Aristotle\'s Categories & Ontology of Ousia',
        instruction:
          'Match each technical category or diagnostic rule in Aristotle\'s *Categories* (List I) with its exact specification or example (List II).',
        instructionHi:
          'Aristotle के *Categories* (List I) के हर तकनीकी वर्ग या नियम को List II में उसके सही उदाहरण या विवरण से मिलाएं।',
        columnAHeader: 'Aristotelian Distinction',
        columnBHeader: 'Canonical Example or Criterion',
        pairs: [
          {
            id: 'u3_m1',
            left: 'Synonymous Things (*synōnyma*, `Cat.` 1a6–12)',
            right: 'A living man and an ox both sharing the name animal and the same essence-account',
            rationale:
              'Aristotle defines *synōnyma* as distinct entities sharing both a common name and the identical *logos tēs ousias* (`1a6–12`), contrasted with a real man and painted man (*homōnyma*, `1a1–6`).',
            rationaleHi:
              'Aristotle *synōnyma* उन्हें कहते हैं जो नाम और सार की परिभाषा (*logos tēs ousias*) दोनों साझा करते हैं—जैसे मनुष्य और बैल दोनों का ‘पशु’ होना (`1a6–12`)।',
          },
          {
            id: 'u3_m2',
            left: '`SaidOf(x, y) ∧ In(x, y)` (`Cat.` 1a29–1b3)',
            right: 'Universal non-substance such as knowledge (in the soul and said of grammar)',
            rationale:
              'General *knowledge* (*epistēmē*) satisfies both axes: it inheres in the soul (`In`) and is predicated universally of specific sciences like grammar (`SaidOf`).',
            rationaleHi:
              'सामान्य ‘ज्ञान’ (*epistēmē*) दोनों शर्तें पूरी करता है: यह आत्मा में मौजूद भी है (`In`) और व्याकरण जैसे खास ज्ञानों पर कहा भी जाता है (`SaidOf`)।',
          },
          {
            id: 'u3_m3',
            left: '`¬SaidOf(x, y) ∧ ¬In(x, y)` (`Cat.` 1b3–9, 2a11–14)',
            right: 'Primary substance (prōtē ousia) such as this individual man or this individual horse',
            rationale:
              'Concrete individuals are the ultimate ontological subjects: neither predicated of anything below them nor dependent in a host subject (`2b5–6`).',
            rationaleHi:
              'यह खास मनुष्य या घोड़ा जैसे ठोस व्यक्ति ही अंतिम आधार हैं—न वे किसी से नीचे कहे जाते हैं और न किसी दूसरे आश्रय में रहते हैं (`2b5–6`)।',
          },
          {
            id: 'u3_m4',
            left: 'Secondary Substance Signification (`Cat.` 3b10–23)',
            right: 'Signifies an essential qualification (poion ti) rather than an indivisible tode ti',
            rationale:
              'While "man" and "animal" look grammatically singular like *tode ti*, Aristotle clarifies (`3b13–23`) they delimit a *poion ti*—an essential kind-qualification.',
            rationaleHi:
              '‘मनुष्य’ और ‘पशु’ शब्द व्याकरण में भले किसी एक ठोस चीज़ (*tode ti*) जैसे लगें, पर वे असल में एक प्रकार की सार-योग्यता (*poion ti*) दिखाते हैं (`3b13–23`)।',
          },
          {
            id: 'u3_m5',
            left: 'Most Distinctive Mark (*malista idion*, `Cat.` 4a10–4b19)',
            right: 'Remaining numerically one while receiving contraries through internal change',
            rationale:
              'Unlike statements or beliefs (which flip truth-value extrinsically when facts move, `4a34–b13`), primary substance itself changes between contraries (`4a10–21`).',
            rationaleHi:
              'कथन तो बाहर के तथ्य हिलने से बिना अंदर बदले सच-झूठ होते हैं (`4a34–b13`), जबकि प्राथमिक द्रव्य खुद संख्या में एक रहकर अंदर से विरोधी गुण ग्रहण करता है।',
          },
        ],
      },
      {
        id: 'sem1_dsc2_match_u4',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Match: De Anima Psychology, Perception & Nous',
        instruction:
          'Match each Aristotelian doctrine or analogy from *De Anima* Books II–III (List I) with its theoretical significance (List II).',
        instructionHi:
          '*De Anima* पुस्तकों II–III (List I) के हर अरिस्टोटेलियन सिद्धांत या उपमा को List II में उसके सैद्धांतिक महत्व से मिलाएं।',
        columnAHeader: 'De Anima Concept / Analogy',
        columnBHeader: 'Philosophical Significance',
        pairs: [
          {
            id: 'u4_m1',
            left: 'First Actuality (*entelecheia hē prōtē*, `DA` II.1, 412a22–b6)',
            right: 'Possessing organized life-capacities even in sleep, like having unexercised knowledge',
            rationale:
              'Distinguishes possessing soul (first actuality, retained when sleeping) from active biological or cognitive functioning (second actuality, `412a22–28`).',
            rationaleHi:
              'यह आत्मा होने (पहली वास्तविकता, जो सोते समय भी रहती है) और उसके सक्रिय इस्तेमाल (दूसरी वास्तविकता, `412a22–28`) के बीच साफ फर्क करती है।',
          },
          {
            id: 'u4_m2',
            left: 'Wax & Signet Ring (`DA` II.12, 424a17–24)',
            right: 'Sense perception receives the perceptible form without absorbing the object\'s matter',
            rationale:
              'Just as wax captures the ring\'s crest without becoming gold or iron, a balanced sensory *logos* (`424a24–b3`) registers perceptible form without material transfer.',
            rationaleHi:
              'जैसे मोम बिना सोना-लोहा सोखे अंगूठी की छाप लेता है, वैसे ही इंद्रिय का संतुलित *logos* बिना पदार्थ लिए केवल संवेद्य रूप ग्रहण करता है (`424a17–b3`)।',
          },
          {
            id: 'u4_m3',
            left: 'Sun Appearing a Foot Across (`DA` III.3, 428b2–4)',
            right: 'Proof that phantasia (appearing) is distinct from rational conviction or belief (doxa)',
            rationale:
              'Even when astronomy gives us the true *doxa* that the sun exceeds the inhabited earth, our *phantasia* still presents it as a foot wide (`428b2–4`).',
            rationaleHi:
              'जब खगोलशास्त्र से हमें सच्चा विश्वास (*doxa*) होता है कि सूरज धरती से बड़ा है, तब भी हमारी *phantasia* में वह एक फुट का ही दिखता है (`428b2–4`)।',
          },
          {
            id: 'u4_m4',
            left: 'Unwritten Writing Tablet (*grammateion*, `DA` III.4, 429b30–430a2)',
            right: 'Receptive nous has no actual pre-loaded nature or bodily organ before thinking',
            rationale:
              'Because *nous* thinks *all* things (`429a18–26`), it must be unmixed (*amigēs*) and purely potential prior to active intellection—not a Lockean sensory tabula rasa.',
            rationaleHi:
              'चूंकि *nous* सब कुछ सोच सकता है (`429a18–26`), इसलिए सोचने से पहले वह अनलिखी पाटी की तरह शरीर से अमिश्रित और शुद्ध क्षमता होना चाहिए।',
          },
          {
            id: 'u4_m5',
            left: 'Light (*phōs*) Analogy (`DA` III.5, 430a14–25)',
            right: 'Separable, impassive productive nous actualizing latent intelligibles while passive nous perishes',
            rationale:
              'As light converts potential colors to actual colors (`430a15–17`), productive intellect actualizes thought—being immortal and eternal (`430a23`), unlike perishable passive *nous* (`430a24–25`).',
            rationaleHi:
              'जैसे रोशनी छिपे रंगों को दिखाती है (`430a15–17`), वैसे ही सक्रिय बुद्धि विचार को साकार करती है—और वह अमर व नित्य है, जबकि निष्क्रिय *nous* नष्ट हो जाता है।',
          },
        ],
      },
    ],
    writtenQAs: [
      {
        id: 'sem1_dsc2_qa_u1_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Why does Socrates reject Euthyphro\'s first definition of piety ("doing what I am doing now", *Euthyphro* 5d–6e), and what does this reveal about the Socratic demand for definition?',
        questionHi:
          'Socrates Euthyphro की पवित्रता की पहली परिभाषा (‘जो मैं अभी कर रहा हूं’, *Euthyphro* 5d–6e) को क्यों खारिज करते हैं, और इससे परिभाषा के बारे में सुकराती मांग का क्या पता चलता है?',
        keyTermsToInclude: [
          'ti esti ("what is it?")',
          'eidos / idea',
          'paradeigma (standard)',
          'elenchus',
          'Euthyphro 5d–6e',
        ],
        answerOutline: [
          'State Socrates\' exact question (*ti esti*, `5c–d`) and Euthyphro\'s instance-based reply (`5d–e`).',
          'Explain why an example is too narrow and lacks universal explanatory power (`6d`).',
          'Explicate *eidos* / *idea* as the single shared character and *paradeigma* (`6d–e`) enabling objective moral judgment.',
        ],
        modelAnswer:
          '**Direct Thesis:** Socrates rejects Euthyphro\'s first definition (*Euthyphro* `5d–e`, Reeve 2012)—"the pious is doing what I am doing now, prosecuting the wrongdoer"—because citing a particular *example* neither covers the full class of pious acts nor states the single explanatory Form (*eidos*) that makes pious acts pious (`6d–e`).\n\n**Mechanism of the Refutation:** At `5c–d`, Socrates asks the foundational *ti esti* ("what is it?") question, insisting that piety must be identical to itself in every pious action. Euthyphro responds by pointing to his own dramatic lawsuit against his father (`4b–d`, `5d–e`). Socrates immediately exposes two fatal flaws (`6d`): first, extensional narrowness—there are many other pious actions (such as praying, sacrificing, or honoring parents) that are not prosecutions; second, explanatory emptiness—an example cannot tell us *what feature* makes both prosecuting a murderer and caring for temples count as pious.\n\n**Primary-Text Grounding & Significance:** At `6d10–e6`, Socrates clarifies his methodological demand: he seeks *"that one Form (eidos / idea) itself by which all pious things are pious,"* so that looking to it as a **standard (*paradeigma*)**, he can test any disputed action—including Euthyphro\'s controversial filial prosecution (`15d–e`). This reveals the core priority of Socratic *elenchus*: moral certainty without universal rational definition rests on dogmatic impulse rather than genuine knowledge.',
        simpleAnswerHi:
          '1. **केवल उदाहरण, परिभाषा नहीं (`5d–e`):** Euthyphro अपने पिता पर मुकदमा चलाने का सिर्फ एक उदाहरण बताता है, जो पवित्रता के बाकी सभी रूपों को समेट नहीं पाता और न ही कारण बताता है।\n2. ***Eidos* और *Paradeigma* (`6d–e`):** Socrates ठीक वही एकल रूप (*eidos / idea*) मांगते हैं जिससे हर पवित्र काम पवित्र बनता है और जो विवादित मामलों को परखने का पक्का पैमाना (*paradeigma*) बन सके।\n3. **सुकराती मांग:** इससे साफ होता है कि सुकराती परिभाषा (*ti esti*) कभी उदाहरणों की सूची से संतुष्ट नहीं होती, बल्कि सार्वभौम सार खोजती है।',
        examinerNote:
          'Award full marks when the candidate distinguishes *example* from *universal essence (eidos)*, cites `Euthyphro 5d–6e`, and explains the epistemic role of *paradeigma* (`6e`) in adjudicating moral disagreement.',
        sourceAnchor: 'Plato, Euthyphro 5c–6e, 15d–e (Reeve 2012)',
      },
      {
        id: 'sem1_dsc2_qa_u1_medium',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Reconstruct and critically evaluate the Euthyphro Dilemma (*Euthyphro* 9e–11b), paying close attention to Socrates\' distinction between essence (*ousia*) and affection (*pathos*).',
        questionHi:
          'Euthyphro द्वंद्व (*Euthyphro* 9e–11b) का पुनर्निर्माण व आलोचनात्मक मूल्यांकन करें, और खासकर सार (*ousia*) तथा अवस्था (*pathos*) के बीच Socrates के फर्क पर ध्यान दें।',
        keyTermsToInclude: [
          'to hosion (the pious)',
          'to theophiles (the god-loved)',
          'ousia vs. pathos',
          'explanatory asymmetry (`10a–d`)',
          'divine command voluntarism',
        ],
        answerOutline: [
          'Contextualize Euthyphro\'s third definition (`9e`) following the polytheistic conflict refutation (`7a–8b`).',
          'State the `10a` dilemma and trace the participle grammar (`10a–d`: carried/carrying, seen/seeing, loved/loving).',
          'Show how substituting *hosion* and *theophiles* inside `hoti` ("because") clauses creates a contradiction (`10e–11a`), proving *theophiles* is merely a *pathos* rather than *ousia* (`11a–b`).',
          'Evaluate the theological dilemma between rational moral autonomy and arbitrary divine voluntarism (Miller 2013).',
        ],
        modelAnswer:
          '**Contextual Framing:** After Socrates refutes Euthyphro\'s second definition ("what is dear to the gods is pious", `7a`) by showing that Homeric gods quarrel over justice and goodness (`7b–8b`), Euthyphro amends the formula at `9e` (Reeve 2012): *"The pious is what all the gods love, and the impious is what all the gods hate."* To test this unanimous-consent criterion, Socrates poses the famous dilemma at `10a`: **Is the pious being loved by the gods because it is pious, or is it pious because it is being loved by the gods?**\n\n**Textual Argument Analysis (`10a–11b`):** Socrates dismantles the supposed identity of *to hosion* (the pious) and *to theophiles* (the god-loved) through a grammatical analysis of active versus passive participles (`10a–d`). Using everyday pairs—*carried* vs. *carrying*, *led* vs. *leading*, *seen* vs. *seeing*—he establishes an **asymmetric explanatory principle**: a thing is not being seen *because* it is a seen thing; rather, it becomes a seen thing *because* an observer is seeing it (`10b–c`). Applying this to divine love (`10d`), an action is "god-loved" (*theophiles*) *because* the gods love it. Crucially, however, Euthyphro concedes the first horn of `10a`: the gods love the pious *because* it is pious, not the reverse (`10d`).\n\nAt `10e–11a`, Socrates performs an identity substitution test. If *to hosion* and *to theophiles* had the same essence (*ousia*), substituting them inside "because" (*hoti*) clauses would preserve truth. Yet substituting "god-loved" into "the pious is loved *because* it is pious" yields *"the god-loved is loved because it is god-loved"*—reversing the causal order established at `10d`. Conversely, substituting "pious" into "the god-loved is god-loved *because* it is loved" yields *"the pious is pious because it is loved"*—contradicting Euthyphro\'s own concession. Socrates concludes (`11a–b`) that Euthyphro has given only an attribute or **affection (*pathos*)** that happens to piety (namely, being loved by the gods), rather than its defining **essence (*ousia*)**.\n\n**Critical Evaluation & Philosophical Stakes:** Notice the hyperintensional precision of Plato\'s argument (Miller 2013): Socrates does not claim that some pious acts lack divine love; even if both terms apply to the exact same set of actions, they remain *explanatorily distinct*. Philosophically, both horns carry profound consequences. Embracing the first horn ("loved *because* pious") anchors morality in objective rational standards independent of divine whim—prompting the religious worry that moral truth stands *above* the gods. Embracing the second horn ("pious *because* loved") yields **divine command voluntarism**, rendering piety arbitrary (gods could hypothetically love cruelty and thereby make cruelty pious) and stripping divine love of any intelligible reason. Contemporary theological ethicists sometimes propose a third route—identifying goodness with God\'s unchanging rational nature rather than arbitrary fiat—yet within Plato\'s dialogue, `10a–11b` cleanly establishes that moral philosophy must seek intrinsic rational grounds (*ousia*) before appealing to divine endorsement.',
        simpleAnswerHi:
          '1. **संदर्भ (`7a–9e`):** देवताओं के आपसी झगड़े की काट से बचने के लिए Euthyphro तीसरी परिभाषा देता है—जिसे *सभी* देवता प्यार करें वही पवित्र है (`9e`)।\n2. **व्याकरणिक तर्क और *Ousia* बनाम *Pathos* (`10a–11b`):** ले जाया जाना/ले जाना और देखा जाना/देखना के कृदंत उदाहरणों से Socrates दिखाते हैं कि ‘देव-प्रिय’ (*theophiles*) प्यार किए जाने का नतीजा या अवस्था (*pathos*) है। चूंकि देवता इसलिए प्यार करते हैं क्योंकि काम पवित्र (*hosion*) है, अगर दोनों एक ही *ousia* होते तो ‘क्योंकि’ (*hoti*) वाले वाक्यों में प्रतिस्थापन करने से आत्म-विरोधाभास आ जाता।\n3. **दार्शनिक दुविधा:** अगर नैतिकता भगवान की मर्जी से पहले है तो वह तर्कसंगत व स्वायत्त है; और अगर सिर्फ भगवान के प्यार से पवित्र बनती है तो नैतिकता मनमानी (*voluntarism*) हो जाएगी—यही नैतिक स्वायत्तता की गहरी बहस की नींव है।',
        examinerNote:
          'Strong 10-mark answers accurately trace the `10a–d` participle steps (carried/led/seen), explain *why* substitution fails inside `because` (`hoti`) clauses without denying co-extension, and clearly contrast *ousia* (`11a`) with *pathos* (`11b`).',
        sourceAnchor: 'Plato, Euthyphro 9e–11b (Reeve 2012); Miller (2013)',
      },
      {
        id: 'sem1_dsc2_qa_u1_long',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Examine Plato\'s defense of the supremacy of reason and civic obligation in the *Crito* (`46b–54d`). How do the principle of non-retaliation and the Speech of the Laws (*Nomoi*) justify Socrates\' refusal to escape, and how can *Crito* be reconciled with *Apology* `29d`?',
        questionHi:
          '*Crito* (`46b–54d`) में तर्क की सर्वोच्चता और नागरिक कर्तव्य के प्लेटो के बचाव की जांच करें। अन्याय न लौटाने का सिद्धांत और कानूनों का भाषण (*Nomoi*) Socrates के न भागने को कैसे सही ठहराते हैं, और *Crito* का *Apology* `29d` से तालमेल कैसे बैठता है?',
        keyTermsToInclude: [
          'logos (`46b`)',
          'eu zēn vs. zēn (`48b`)',
          'antadikein (`49c`)',
          'peithein ē poiein (`51b–c`)',
          'homologia ergō (`52d`)',
          'Apology 29d tension',
        ],
        answerOutline: [
          'Introduction: Dramatic crisis in *Crito* and Socrates\' methodological commitment to reason (*logos*, `46b`) over emotion or fear of death.',
          'Stage 1 (`46b–49e`): Rejection of *hoi polloi*, expert/trainer analogy, primacy of *eu zēn*, and absolute prohibition of injustice and retaliation (*antadikein*).',
          'Stage 2 (`50a–54d`): The Speech of the Laws—institutional collapse (`50b`), asymmetric parent/master analogy (`50d–51c`), *peithein ē poiein*, and tacit agreement *in deed* (`51d–53a`).',
          'Critical Evaluation: Authoritarianism vs. procedural consent, and reconciling *Crito* (`51b–c`) with *Apology* (`29d`) via the doing-vs.-suffering injustice distinction (`54b–c`).',
          'Conclusion: Synthesis of Socratic moral integrity and rule-of-law citizenship.',
        ],
        modelAnswer:
          '**Introduction & Philosophical Problem:** Plato\'s *Crito* (Reeve 2012) tests Socratic philosophy under existential pressure. Sentenced to death by an Athenian court, Socrates awaits execution while Crito arrives before dawn with money, bribed guards, and urgent appeals to friendship, parental duty, and public reputation (`44b–46a`). Rather than treating political obedience as blind deference or treating escape as harmless self-preservation, Socrates transforms his prison cell into an ethical seminar: can a rational citizen break the law to undo an unjust verdict? Across `46b–54d`, Plato constructs a two-tiered defense—first anchoring conduct in the supremacy of *logos* and non-retaliation (`46b–49e`), and then voicing the personified Laws (*Nomoi*) to articulate one of history\'s earliest theories of tacit civic obligation (`50a–54d`).\n\n**1. The Supremacy of Reason & Moral Psychology (`46b–48b`):** Socrates opens with an explicit declaration of rational autonomy (`46b`): *"I am the sort of person who is persuaded by nothing in me except the argument (logos) that appears best to me upon reflection."* Emotional panic or fear of death cannot overrule settled philosophical principles (`46c`). When Crito invokes what *"the many"* (*hoi polloi*) will say if his friends fail to rescue him (`44b–c`), Socrates counters with the **physical trainer/doctor analogy** (`47a–d`): an athlete who ignores an expert coach to chase crowd applause ruins his body. By parity of reasoning, someone who ignores expert moral truth to please the ignorant majority mutilates that part of himself harmed by injustice and benefited by justice—the soul (`47d–48a`). Because life with a ruined soul is worthless, Socrates states his core axiological premise (`48b`): **what matters most is not mere living (*zēn*), but living well (*eu zēn*)**, where living well is identical with living nobly and justly (*kalōs kai dikaiōs*).\n\n**2. Absolute Non-Retaliation & Keeping Agreements (`49a–e`):** From the premise that injustice inherently harms the agent\'s own soul, Socrates derives a radical break with conventional Greek ethics (which permitted harming enemies in return for harm). At `49a–d`, he secures Crito\'s agreement to three universal rules: (a) one must *never* commit injustice willingly (*oudamōs dei adikein*); (b) one must never **return injustice for injustice (*antadikein*)** or harm for harm (*kakōs poiein*), no matter what one has suffered; and (c) one must fulfill **just agreements (*homologēmena*)** (`49e`). Notice why this step already undermines escape before the Laws even speak: if breaking out of prison wrongs the city or breaks a just compact, then the injustice of Socrates\' conviction gives him *zero* moral license to retaliate.\n\n**3. The Speech of the Laws (*Nomoi*): Harm, Asymmetry & Tacit Contract (`50a–54d`):** To show *that* escaping breaks a just agreement and harms the city, Socrates personifies the Laws of Athens (`50a`). Their argument rests on three pillars. First, **institutional destruction (`50b`)**: if private citizens selectively nullify court verdicts whenever outcomes displease them, the legal order itself collapses, because a city cannot survive when its judicial decrees carry no force. Second, **asymmetric gratitude and civic hierarchy (`50d–51c`)**: Athens\' marriage, birth, and education laws nurtured Socrates into adulthood; hence the citizen owes the fatherland even greater respect than a child owes parents, barring violent retaliation. Crucially, the Laws offer a clear procedural alternative (`51b–c`, `51e–52a`): a citizen must either **persuade** the city where true justice lies or **obey** its commands (*peithein ē poiein*).\n\nThird, **tacit consent *in deed* (*ergō*, `51c–53a`)**: Anticipating the objection that Socrates never signed an explicit contract at birth, the Laws introduce strict conditions for tacit agreement. Once an Athenian comes of age and observes how the courts and laws operate (`51d`), he is completely free—without penalty or confiscation—to take his property and move to a colony or another state (`51d–e`). Socrates, however, stayed continuously in Athens for seventy years, leaving only on military campaigns and once to the Isthmian games (`52b`), raised children there, never proposed exile at his trial (`52c`), and routinely praised well-governed cities like Sparta and Crete (`52e`). By choosing Athens *with full knowledge and an open exit*, Socrates entered a binding compact *in deed* (`52d`). Escaping now would brand him a destroyer of laws in neighboring cities, endanger his friends, and turn his lifelong defense of virtue into hypocrisy (`53b–54a`).\n\n**4. Critical Objections & Reconciling *Crito* with *Apology* `29d`:** Critics raise two powerful challenges to *Crito*. First, the **authoritarianism worry**: if the parent/master analogy (`50e–51c`) holds, doesn\'t *peithein ē poiein* force blind obedience whenever a stubborn assembly refuses persuasion? Second, the **cross-dialogue conflict**: in *Apology* `29d`, Socrates famously tells the jury that if acquitted on condition he stop philosophizing, *"I will obey the god rather than you"*—appearing to endorse conscientious disobedience that *Crito* `51b–c` forbids!\n\nA rigorous reading resolves much of this tension by keeping two distinctions clear. First, the Laws do *not* claim judicial infallibility; at `54b–c`, they expressly state that Socrates departs *"having been wronged, not by us, the laws, but by human beings."* Second, *Crito* `49a–d` remains **lexically prior** to civic obedience: because one must *never* commit injustice, no citizen may obey a statute commanding him to *do* an unjust or impious act. In *Apology* `29d`, abandoning Apollo\'s philosophical mission would be *committing* impiety (*doing* injustice); in *Crito*, submitting to the court\'s death sentence involves only *suffering* a wrongful verdict without undermining the rule of law (*doing* injustice). Nevertheless, a genuine interpretive tension lingers in `51b–c`\'s strong phrasing, prompting scholars to debate whether Plato prioritizes procedural legal stability when a democratic verdict does not force the agent to injure another.\n\n**Conclusion:** Plato\'s *Crito* neither preaches unthinking statism nor reduces citizenship to egoistic convenience. By binding moral integrity (*eu zēn*, `48b`), unconditional non-retaliation (`49c`), and voluntary, exit-backed civic commitment (`51d–52d`) under the sovereignty of reflective *logos* (`46b`), Socrates demonstrates that principled refusal to subvert law can itself be an act of supreme philosophical freedom.',
        simpleAnswerHi:
          '1. **तर्क और आत्मा की प्राथमिकता (`46b–49e`):** मौत के सामने भी Socrates केवल तर्क (*logos*, `46b`) की सुनने और भीड़ (*hoi polloi*) की राय छोड़ने पर अड़े रहते हैं। प्रशिक्षक की उपमा से वे दिखाते हैं कि अन्याय शरीर से कीमती आत्मा को बर्बाद करता है, इसलिए अन्याय के बदले भी अन्याय करना (*antadikein*) कभी सही नहीं है।\n2. **कानूनों का भाषण (*Nomoi*, `50a–54d`):** मानवीकृत कानून समझाते हैं कि चुपचाप भागने से अदालत के फैसले और पूरी कानून व्यवस्था ढह जाएगी (`50b`); एथेंस में पूरी उम्र रुककर और बाहर जाने का विकल्प न चुनकर Socrates ने काम से (*ergō*) एक न्यायपूर्ण नागरिक समझौता किया है कि वे या तो कानून को तर्क से राजी करेंगे या उसका पालन करेंगे (*peithein ē poiein*)।\n3. ***Apology* `29d` से सामंजस्य और मूल्यांकन:** *Apology* में Socrates कहते हैं कि वे भगवान की आज्ञा मानकर दर्शन नहीं छोड़ेंगे, चाहे शहर मना करे—और *Crito* से इसका टकराव ऐसे सुलझता है कि जेल से भागना किसी धार्मिक कर्तव्य के बजाय निजी बदला और कानून तोड़ना होगा, जबकि सजा तो *इंसानों* ने गलत दी है (`54b–c`), खुद कानूनों ने नहीं।',
        examinerNote:
          'A 20-mark DU essay should trace all three movements (`46b–48b`, `49a–e`, `50a–54d`), explicitly cite *antadikein*, *peithein ē poiein*, and *ergō* agreement, and directly address the *Apology* `29d` reconciliation using `54b–c` and `49a`.',
        sourceAnchor: 'Plato, Crito 46b–54d; cf. Apology 29d (Reeve 2012)',
      },
      {
        id: 'sem1_dsc2_qa_u2_short',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'State Meno\'s Paradox of Inquiry (*Meno* 80d–e) and explain how Socrates transforms *aporia* into a productive precondition for learning (`84a–c`).',
        questionHi:
          'Meno के जिज्ञासा संबंधी विरोधाभास (*Meno* 80d–e) को स्पष्ट करें और समझाएं कि Socrates `84a–c` में *aporia* को सीखने की एक उपयोगी पूर्व-शर्त कैसे बनाते हैं।',
        keyTermsToInclude: [
          'Meno\'s Paradox (`80d`)',
          'eristic dilemma (`80e`)',
          'narkē (torpedo fish)',
          'aporia (`84a–c`)',
          'false conceit of knowledge',
        ],
        answerOutline: [
          'Distinguish Meno\'s aiming/recognition problem (`80d`) from Socrates\' binary eristic dilemma (`80e`).',
          'Connect Meno\'s torpedo-fish complaint (`80a–b`) to the slave boy\'s numerical impasse (`82e–84a`).',
          'Explain why Socrates calls *aporia* beneficial (`84b–c`): dissolving false certainty creates motivation to seek truth.',
        ],
        modelAnswer:
          '**Direct Thesis:** Meno\'s Paradox (*Meno* `80d–e`, Reeve 2012) challenges the very possibility of philosophical discovery, yet Plato shows in the slave-boy episode (`84a–c`) that induced perplexity (*aporia*) is not skeptical paralysis—it is the indispensable epistemic cure that replaces arrogant illusion with genuine desire to learn.\n\n**Structure of the Paradox:** Stung by Socrates\' repeated refutations, Meno compares him to a numbing torpedo fish (*narkē*, `80a`) and asks (`80d`): how can you search for what you do not know at all—what mark will you aim at, and even if you stumble upon it, how will you recognize it as what you lacked? Socrates sharpens this at `80e` into an *eristic dilemma*: one cannot search for what one knows (already known, hence pointless) nor for what one does not know (one would not know what to look for).\n\n**Pedagogical Transformation (`84a–c`):** Midway through examining Meno\'s slave boy on doubling a `2×2` square, Socrates refutes the boy\'s confident guesses (`4` ft → `16`; `3` ft → `9`) until the boy confesses: *"By Zeus, Socrates, I do not know"* (`84a`). Turning to Meno (`84b–c`), Socrates emphasizes that numbing him has **benefited** him: before, he spouted falsehoods boldly before crowds; now, humbled by recognized ignorance (*aporia*), he gladly longs to discover what lies beyond his present grasp. Thus *aporia* unlocks inquiry.',
        simpleAnswerHi:
          '1. **Meno का विरोधाभास (`80d–e`):** Meno पूछता है कि अनजान चीज़ को खोजोगे कैसे और मिल भी गई तो पहचानोगे कैसे; Socrates इसे द्वंद्व बनाते हैं कि इंसान या तो पहले से जानता है (खोज बेकार) या बिल्कुल नहीं जानता (खोज असंभव)।\n2. **टॉरपीडो मछली और गुलाम लड़का (`80a–84a`):** लड़के के `4` और `3` फुट के गलत अनुमान टूटने पर वह अपनी अनजानगी मान लेता है (*aporia*)।\n3. ***Aporia* का लाभ (`84b–c`):** Socrates दिखाते हैं कि यह सुन्न कर देने वाली उलझन संदेहवाद नहीं बल्कि झूठे ज्ञान के अहंकार को मिटाती है और सच जानने की सच्ची जिज्ञासा पैदा करती है।',
        examinerNote:
          'Reward answers that state both horns of `80d–e` cleanly and cite `84a–c` directly to show how *aporia* transitions from intellectual embarrassment to epistemic benefit.',
        sourceAnchor: 'Plato, Meno 79e–80e, 84a–c (Reeve 2012); Scott (2006)',
      },
      {
        id: 'sem1_dsc2_qa_u2_medium',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze the slave-boy geometry demonstration (*Meno* 82b–86c) as Plato\'s defense of *anamnēsis* (recollection). What does the episode establish, and why does Socrates remain epistemically cautious at `85c–86c`?',
        questionHi:
          '*anamnēsis* (स्मरण) के प्लेटो के बचाव के रूप में गुलाम लड़के के ज्यामिति प्रयोग (*Meno* 82b–86c) का विश्लेषण करें। यह प्रसंग क्या सिद्ध करता है, और `85c–86c` पर Socrates ज्ञान के मामले में सतर्क क्यों रहते हैं?',
        keyTermsToInclude: [
          'anamnēsis (recollection)',
          'diametros (diagonal)',
          'aporia (`84a`)',
          'doxai vs. epistēmē (`85c–d`)',
          'incommensurability',
        ],
        answerOutline: [
          'Frame the geometry task (`82b–d`) and trace the two failed guesses (`4` ft = `16`, `3` ft = `9`) leading to *aporia* (`84a`).',
          'Detail the construction of four `2×2` squares and the diagonal (*diametros*, `84d–85b`) enclosing `8` sq ft.',
          'Examine Socrates\' epistemic distinction at `85c–d` (dreamlike *doxai* vs. repeated-questioning *epistēmē*) and the pragmatic modesty of `86b–c`.',
          'Evaluate the "leading questions" objection and the mathematical significance of `√8`.',
        ],
        modelAnswer:
          '**Contextual Framing:** Immediately after stating Meno\'s Paradox (`80d–e`), Socrates invokes priests and poets (`81a–d`) to propose that the immortal soul has seen all things and that, because all nature is akin (*syngenēs*, `81d`), what humans call "learning" is actually **recollection (*anamnēsis*)**. Rather than resting on mythic poetry, Plato offers a live dialectical experiment (`82b–85d`, Reeve 2012) with an uneducated Greek-speaking slave boy from Meno\'s household.\n\n**Step-by-Step Reconstruction (`82b–85b`):** Socrates draws a `2 × 2` square (area `4` sq ft) and asks for the side-length of a square with double the area (`8` sq ft, `82b–d`). The boy first proposes doubling the side to `4` ft (`82e`), which Socrates shows produces `16` sq ft—quadruple, not double. Guided between `2` and `4`, the boy tries `3` ft (`83e`), yielding `9` sq ft. Brought to genuine *aporia* (`84a`), the boy stops guessing numbers. Why does Socrates then say *"if you don\'t want to count it, point to it"* (`84a`)? Because the side of an `8`-sq-ft square is `√8 = 2√2`—an **incommensurable (irrational) length** that cannot be expressed as a whole integer! Socrates therefore arranges four `2×2` squares into a `4×4` square (`16` sq ft) and draws the **diagonal (*diametros*, `85b`)** across each corner square. Each diagonal halves a `4`-sq-ft corner into `2` sq ft, so the inner square built on the four diagonals contains `4 × 2 = 8` sq ft (`85a–b`).\n\n**What the Demonstration Establishes (`85c–86c`):** Socrates stresses twice (`84c–d`, `85d`) that he merely asked questions without lecturing. Notice, however, his careful **epistemic modesty** at `85c–86c`: (1) At `85c–d`, he explicitly states the boy does **not yet have *epistēmē***—rather, newly awakened **true beliefs (*doxai*)** have been stirred up in him like a dream, which will become full *epistēmē* only after repeated questioning from many angles (`85c–d`). (2) Because the boy never studied geometry in this life (`85e`), his soul must have held these truths before birth (or always, `86a`). (3) Remarkably, at `86b–c`, Socrates refuses to swear by every detail of the pre-natal myth, declaring the *one* point he would defend at all costs is that believing discovery is possible makes us braver, better, and more energetic inquirers than eristic cynicism.\n\n**Critical Assessment:** Critics (such as Dominic Scott 2006) observe that Socrates\' diagram and leading yes/no questions practically steer the boy toward the diagonal (`84d–85a`). Yet Plato\'s philosophical defense remains subtle: external chalk lines can *cue* attention, but sensory figures never prove *universal geometric necessity* (that every diagonal square equals twice its base square). Only the boy\'s own rational grasp—converting dreamlike *doxai* into reasoned understanding—breaks the binary of Meno\'s Paradox (`80e`) by revealing latent cognitive capacity between total ignorance and articulated knowledge.',
        simpleAnswerHi:
          '1. **ज्यामिति प्रयोग का क्रम (`82b–85b`):** अनपढ़ लड़का `2×2=4` वर्ग से दोगुने क्षेत्रफल (`8`) की भुजा पहले `4` (`4×4=16`) और फिर `3` (`3×3=9`) बताकर *aporia* में आता है; फिर चार `2×2` वर्गों के विकर्णों (*diametros*) के ज़रिए वह खुद पहचानता है कि `8` वर्ग फुट का वर्ग विकर्ण पर बनेगा (`√8` की ज्यामितीय समझ)।\n2. **क्या साबित होता है:** बिना बाहर से रटाए लड़के के भीतर से सत्य निकलना दिखाता है कि आत्मा में सुप्त ज्ञान पहले से मौजूद है, जिसे जगाया जा सकता है (*anamnēsis*)—और यही खोज करने की नैतिक हिम्मत देता है (`86b`)।\n3. **Socrates की सतर्कता (`85c–86c`):** एक बार की पूछताछ से केवल सपने जैसी सच्ची राय (*doxai*) जगी है, पक्का ज्ञान (*epistēmē*) बार-बार अभ्यास से ही बनेगा; साथ ही ‘सिखाने वाले सवालों’ की आपत्ति पर भी आकृति केवल एक याद दिलाने वाला संकेत भर है।',
        examinerNote:
          'Top answers cleanly track the exact numbers (`2×2=4`, `4×4=16`, `3×3=9`, `4×2=8` via `diametros`), highlight the *doxa* vs. *epistēmē* qualification at `85c–d`, and note the pragmatic turn at `86b–c`.',
        sourceAnchor: 'Plato, Meno 81a–86c (Reeve 2012); Scott (2006)',
      },
      {
        id: 'sem1_dsc2_qa_u2_long',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Trace the philosophical progression of Plato\'s *Meno* from the problem of virtue\'s teachability (`70a`) through the method of hypothesis (`86d–96d`) to the distinction between *epistēmē* and *orthē doxa* (`96d–100b`). Does Plato genuinely endorse divine dispensation (*theia moira*) as his final account of virtue?',
        questionHi:
          '*Meno* में सद्गुण की सिखाने योग्यता (`70a`) से लेकर परिकल्पना विधि (`86d–96d`) और *epistēmē* बनाम *orthē doxa* (`96d–100b`) तक की दार्शनिक यात्रा को रेखांकित करें। क्या प्लेटो सचमुच दैवी कृपा (*theia moira*) को सद्गुण का अंतिम सिद्धांत मानते हैं?',
        keyTermsToInclude: [
          'priority of definition (`71a–b`)',
          'method of hypothesis (*ex hypotheseōs*)',
          'phronēsis (`88b–d`)',
          'Anytus & statesmen (`90a–95a`)',
          'statues of Daedalus (`97d–e`)',
          'aitias logismos (`98a`)',
          'theia moira (`99e–100b`)',
        ],
        answerOutline: [
          'Introduction: *Meno*\'s opening question (`70a`), Socratic Priority of Definition (`71a–b`), and collapse of Meno\'s three definitions (`71e–79e`).',
          'Stage 1 (`86d–89a`): Adapting the geometer\'s hypothetical method (`Virtue teachable ↔ Virtue is knowledge`) and the conditional-goods wisdom argument.',
          'Stage 2 (`89c–96d`): Empirical counter-evidence with Anytus—failure of Sophists and celebrated statesmen to teach virtue to their sons.',
          'Stage 3 (`96d–98b`): Resolving the deadlock via the road to Larisa, statues of Daedalus, and *aitias logismos* as the tether converting *orthē doxa* to *epistēmē*.',
          'Critical Evaluation (`99a–100b`): Why *theia moira* diagnoses untaught civic habit ironically/provisionally pending the *ti esti* inquiry (`100a–b`).',
        ],
        modelAnswer:
          '**Introduction & Structural Problem:** Plato\'s *Meno* (Reeve 2012) opens with Meno\'s abrupt challenge (`70a`): can virtue (*aretē*) be taught, acquired by practice, or gained by nature? Socrates counters with the **Priority of Definition (`71a–b`)**: if one does not know *what* virtue is, one cannot know *what quality* it has (such as teachability). In the opening elenchus (`71e–79e`), Meno\'s three definitions—the "swarm" of role-virtues (`71e–73c`), "ability to rule justly" (`73c–74a`), and "desiring fine things with power to acquire them" (`77b–79e`)—all fail because Meno substitutes partial traits for the single shared Form (*hen eidos*, `72c`), overlooks Socratic intellectualism (nobody knowingly desires harm, `77b–78b`), and ignores Socrates\' methodological models of shape (*schēma*) as *"that which alone always accompanies color"* (`75b`) or *"limit of a solid"* (`76a`), framed in terms the interlocutor genuinely accepts (`75d`). Even after Socrates turns Meno\'s Paradox (`80d–e`) through *anamnēsis* and the slave-boy diagonal proof (`81a–86c`)—establishing that latent truths can be recovered through *aporia* and questioning—Meno still refuses to define virtue first (`86c–d`). The dialogue\'s brilliant final third (`86d–100b`) shows Plato forging two lasting methodological breakthroughs—the **hypothetical method** and the **knowledge/true-belief distinction**—to evaluate virtue provisionally without abandoning Socratic rigor.\n\n**1. The Method of Hypothesis (*Ex Hypotheseōs*, `86d–89a`):** Yielding to Meno\'s impatience, Socrates proposes investigating teachability **from a hypothesis** (*ex hypotheseōs*, `86e`), modeled on a geometer asking whether a given area can be inscribed as a triangle inside a circle (`86e–87b`). If virtue is to be teachable, what kind of thing must it be? Socrates lays down the guiding hypothesis (`87b–c`): **virtue is teachable if and only if virtue is knowledge (*epistēmē*)**. To test the antecedent, he constructs a tight axiological argument (`87d–89a`): (a) Virtue is unquestionably good and beneficial (`87d–e`); (b) all ordinary goods—health, wealth, strength, and even character traits like boldness or quickness—can *harm* their possessor unless guided by **wisdom/understanding (*phronēsis* / *nous*, `88b–d`)**; (c) therefore, what makes all things beneficial is wisdom, proving virtue must be wisdom, either wholly or in part (`89a`). Since wisdom is not innate by nature (`89b`), virtue provisionally looks teachable!\n\n**2. The Empirical Refutation with Anytus (`89c–96d`):** Immediately, however, Socrates tests the consequent (`89c–e`): if anything is teachable, there must exist recognizable **teachers (*didaskaloi*)** and learners. Bringing the prominent democratic politician **Anytus** into the conversation (`90a`), Socrates examines two candidate groups. First, the **Sophists** (Protagoras, Gorgias) claim to teach virtue for pay (`91a–b`), yet Anytus vehemently denounces them as corrupters (`91c–92b`)—without ever having met one (`92b–c`)! Second, Anytus claims any Athenian gentleman (*kaloi kagathoi*, `92e`) can pass on virtue. Socrates demolishes this complacent traditionalism using Athens\' greatest statesmen—Themistocles, Aristides, Pericles, and Thucydides (`93c–94e`): each spared no expense educating his own sons in horsemanship and athletics, yet **none succeeded in making his own son virtuous** (`94b–e`). Since neither Sophists, statesmen, nor poets (such as Theognis, who contradicts himself on teachability, `95d–96b`) agree, virtue appears to have no teachers—and therefore, by modus tollens on the hypothesis (`87c`, `89d`), **virtue does not seem teachable** (`96b–c`).\n\n**3. Knowledge (*Epistēmē*) vs. True Belief (*Orthē Doxa*, `96d–98b`):** How can virtue be good and guide the city if statesmen lack teachable knowledge? At `96d–98b`, Plato executes one of epistemology\'s most celebrated pivots. Socrates confesses he and Prodicus overlooked an alternative to *epistēmē*: **true belief (*orthē doxa*)**. Through the **road to Larisa analogy (`97a–c`)**, he demonstrates that a guide who merely holds a *true belief* about the path leads travelers to Larisa just as reliably in practice as one who *knows* the road (`97b–c`). Thus, for practical civic success, true belief is *no less useful* than knowledge.\n\nYet why, Meno asks (`97c–d`), is knowledge far more prized (*timiōteron*) than true belief? Socrates answers with the **statues of Daedalus (`97d–e`)**: unless tied down, true beliefs run away from the human soul like Daedalus\' animated sculptures; once tied down, they stay put. What is the tether (*desmos*)? **An explanatory reckoning of the cause (*aitias logismos*, `98a`)**—which Socrates explicitly identifies with **recollection (*anamnēsis*)** (`98a4–5`). Once true belief is bound by understanding *why* it holds, it becomes stable, permanent **knowledge (*epistēmē*)**. Strikingly, Socrates pauses at `98b` to remark that the distinction between knowledge and true belief is one of the *very few* propositions he claims genuinely to **know**, rather than merely conjecture.\n\n**4. Does Plato Endorse *Theia Moira* (`99a–100b`)?** Since celebrated Athenian politicians governed well without *epistēmē* (`99a–b`), Socrates concludes that civic virtue comes neither by nature nor by teaching, but by **divine dispensation (*theia moira*)** without understanding (*nous*, `99e–100a`)—likening statesmen to inspired poets and prophets who utter true things while understanding nothing of what they say (`99c–d`).\n\nTaking `99e` literally as Plato\'s settled doctrine, however, misses two crucial textual warnings (Scott 2006; Harte 2008). First, there is sharp **Socratic irony** directed at Anytus and Athenian politics: equating democratic heroes with ecstatic prophets who lack *nous* explains *why* they cannot teach their sons! Second, at `100a`, Socrates inserts an unmistakable **escape clause**: statesmen possess virtue by divine dispensation *"unless there should be someone among the statesmen capable of making another a statesman"*—someone who would stand among the living like Homer\'s Tiresias, alone retaining *nous* among flitting shadows! Finally, at `100b`, Socrates explicitly flags the entire conclusion as **provisional**, insisting we will never have *clear knowledge* about how virtue is acquired until we return to Socratic priority (`71a–b`) and inquire into **what virtue is in and of itself**.\n\n**Conclusion:** Far from abandoning rational ethics to mystical inspiration, *Meno* diagnoses conventional Athenian civic excellence as unstable *orthē doxa* (*theia moira*), while pointing upward to genuine philosophical virtue—knowledge (*epistēmē*) grounded in the unified essence of virtue and tethered by *aitias logismos*.',
        simpleAnswerHi:
          '1. **प्रारंभिक गतिरोध और परिकल्पना विधि (`70a–89a`):** सद्गुण *क्या है* (परिभाषा की प्राथमिकता, `71a–b`) तय न हो पाने पर Socrates ज्यामिति की परिकल्पना विधि (*ex hypotheseōs*) अपनाते हैं—कि सद्गुण सिखाने योग्य है iff वह ज्ञान (*epistēmē*) है, जिसे बुद्धि की उपयोगिता से जांचा जाता है।\n2. **Anytus और अनुभव की काट (`89c–96d`):** पर जब सोफिस्ट और बड़े एथेंस के राजनेता (Themistocles, Pericles आदि) अपने ही बेटों को सद्गुण नहीं सिखा पाते, तो दिखता है कि समाज में उसके कोई शिक्षक नहीं हैं।\n3. **लारिसा, Daedalus और *Theia Moira* (`96d–100b`):** लारिसा के रास्ते से Socrates मानते हैं कि कर्म में सच्ची राय (*orthē doxa*) भी काम करती है, पर कारण के हिसाब (*aitias logismos*, जो *anamnēsis* है) से बंधी *epistēmē* ही टिकती है। इसलिए राजनेताओं का सद्गुण *theia moira* से आता *कहना* प्लेटो का अंतिम सिद्धांत नहीं बल्कि व्यंग्यात्मक व अनंतिम निष्कर्ष है—जब तक सद्गुण की असली परिभाषा न मिल जाए (`100a–b`)।',
        examinerNote:
          'This flagship 20-mark essay should systematically integrate *ex hypotheseōs* (`86e–89a`), the Anytus/statesmen refutation (`90a–96c`), Larisa & Daedalus (`97a–98b`), *aitias logismos* (`98a`), and the dual caveats (`100a–b`) showing why *theia moira* is provisional and ironic rather than Plato\'s final word.',
        sourceAnchor: 'Plato, Meno 70a–100b (Reeve 2012); Scott (2006); Harte (2008)',
      },
      {
        id: 'sem1_dsc2_qa_u3_short',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish between homonymy, synonymy, and paronymy in Aristotle\'s *Categories* Chapter 1 (`1a1–15`), and explain why this semantic opening matters for ontology.',
        questionHi:
          'Aristotle के *Categories* अध्याय 1 (`1a1–15`) में *homonymy*, *synonymy* और *paronymy* में फर्क करें, और समझाएं कि यह भाषाई शुरुआत सत्तामीमांसा (*ontology*) के लिए क्यों ज़रूरी है।',
        keyTermsToInclude: [
          'homōnyma (`1a1–6`)',
          'synōnyma (`1a6–12`)',
          'parōnyma (`1a12–15`)',
          'logos tēs ousias (account of being)',
          'predication of substance (`3a33–b9`)',
        ],
        answerOutline: [
          'Note that Aristotle classifies *things* (not bare words) across all three relations (`1a1–15`).',
          'Define *homōnyma*, *synōnyma*, and *parōnyma* with Aristotle\'s exact canonical examples.',
          'Explain why synonymy underwrites genuine genus/species taxonomy while homonymy blocks Platonic equivocation.',
        ],
        modelAnswer:
          '**Direct Thesis:** Aristotle opens *Categories* Chapter 1 (`1a1–15`, Barnes 1991) by distinguishing *homonymous*, *synonymous*, and *paronymous* things—laying the semantic foundation required to separate real essential kinds (like biological genera) from merely accidental verbal overlaps.\n\n**Threefold Distinction (`1a1–15`):** Crucially, Aristotle applies these labels to *things* (*onta*) insofar as they bear names, not to isolated words: (1) **Homonyms (*homōnyma*, `1a1–6`)** share only a name, while the **account of being (*logos tēs ousias*)** corresponding to that name differs—for example, a living man and a painted picture of a man are both called "animal," yet one is a sentient organism and the other a painted canvas. (2) **Synonyms (*synōnyma*, `1a6–12`)** share *both* a common name *and* the exact same account of being—for example, a man and an ox are both called "animal" under the same biological definition. (3) **Paronyms (*parōnyma*, `1a12–15`)** derive their name from another entity with a difference in grammatical ending—for example, *grammarian* from *grammar*, or *brave* from *bravery*.\n\n**Ontological Significance:** Chapter 1 directly supports Aristotle\'s theory of substance in Chapter 5 (`3a33–b9`), where secondary substances and differentiae are predicated **synonymously** of individuals, guaranteeing that "Socrates is human" reveals Socrates\' actual essence—whereas Plato\'s assumption that a single word like "good" or "being" always names one single Form misses homonymy.',
        simpleAnswerHi:
          '1. **चीज़ों का वर्गीकरण (`1a1–15`):** ध्यान रहे कि Aristotle यहां शब्दों का नहीं बल्कि *चीज़ों* का बंटवारा करते हैं—*homōnyma* (सिर्फ नाम एक, जैसे असली आदमी और उसकी तस्वीर दोनों को ‘आदमी’ कहना), *synōnyma* (नाम और सार की परिभाषा दोनों एक, जैसे आदमी और बैल दोनों ‘पशु’), और *parōnyma* (व्याकरण के बदलाव से बना नाम, जैसे ‘व्याकरण’ से ‘व्याकरणी’)।\n2. **सत्तामीमांसा के लिए महत्व:** *Synonymy* ही असली जैविक जाति-प्रजाति के वर्गीकरण की नींव रखती है, जबकि *homonymy* प्लेटो के उन भ्रमों को रोकती है जहां एक ही शब्द से अलग-अलग तरह की चीज़ों को एक मान लिया जाता है।',
        examinerNote:
          'Check that the candidate stresses *things* (not English word-pairs!) for *synōnyma*, reproduces Aristotle\'s exact examples (man/painted man; man/ox; grammarian/grammar), and connects Ch. 1 to Ch. 5 synonymous predication.',
        sourceAnchor: 'Aristotle, Categories ch. 1, 1a1–15; ch. 5, 3a33–b9 (Barnes 1991)',
      },
      {
        id: 'sem1_dsc2_qa_u3_medium',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Expound Aristotle\'s fourfold ontological classification in *Categories* Chapter 2 (`1a16–1b9`) using the cross-cutting criteria of "said of a subject" and "present in a subject".',
        questionHi:
          '‘किसी विषय के बारे में कहा जाना’ (*said of*) और ‘किसी विषय में मौजूद होना’ (*present in*) के दोहरे मानदंडों से *Categories* अध्याय 2 (`1a16–1b9`) में Aristotle के चार-वर्गीय सत्ता वर्गीकरण को समझाएं।',
        keyTermsToInclude: [
          'said of a subject (*kath\' hypokeimenou*)',
          'present in a subject (*en hypokeimenō*)',
          'not as a part (`1a24`)',
          'primary substance (`prōtē ousia`)',
          'non-substantial particulars (`1a25–29`, `1b6–9`)',
        ],
        answerOutline: [
          'Contrast expressions *with* and *without* combination (`1a16–19`).',
          'Define the two fundamental ontological axes: universal classification (*said of*) and dependent inherence (*present in*, `1a24–25`).',
          'Map all four resulting cells with Aristotle\'s exact textual examples (`1a20–1b9`).',
          'Highlight two crucial qualifications: exclusion of bodily parts (`1a24`) and individual accidents (`1b6–9`).',
        ],
        modelAnswer:
          '**Contextual Framing:** After distinguishing things *said with combination* ("man runs", true or false) from things *said without combination* ("man", "runs", `1a16–19`), Aristotle constructs in *Categories* Chapter 2 (`1a20–1b9`, Barnes 1991) a systematic four-way ontological classification of all beings (*ta onta*). Rather than listing entities randomly, he cross-tabulates two structural relations toward an underlying subject (*hypokeimenon*).\n\n**The Two Structural Relations:** (1) **Being said of a subject (*kath\' hypokeimenou legesthai*)** tracks *essential universal classification*—a kind or species relation telling us *what* a thing is (such as "man" said of individual Socrates) and transmitting both name and definition (`2a19–27`, transitivity in Ch. 3 `1b10–15`). (2) **Being present in a subject (*en hypokeimenō einai*)** tracks *ontological inherence and dependence*—formally defined at `1a24–25` as *"what is in something, not as a part, and cannot exist separately from what it is in."* Notably, the clause **"not as a part"** explicitly prevents bodily limbs or organs (hand, head) from counting as accidents inhering in a subject (`3a29–32`).\n\n**The Fourfold Ontological Matrix (`1a20–1b9`):** Combining positive and negative values along both axes yields four exhaustive ontological classes:\n\n**(1) Said of a subject, NOT present in a subject (*Secondary / Universal Substances*, `1a20–22`):** For example, *"man"* is said of the individual man (as his species), yet is not in any subject as an accidental property.\n\n**(2) Present in a subject, NOT said of a subject (*Non-Substantial Particulars / Individual Accidents*, `1a23–29`):** Aristotle gives two classic examples—*"the individual knowledge-of-grammar"* (*hē tis grammatikē*) present in a specific soul, and *"the individual white"* (*to ti leukon*) present in a specific body. Such items depend for their existence on a concrete host and are too singular to be predicated universally of anything else.\n\n**(3) Both said of a subject AND present in a subject (*Universal Non-Substances / Universal Accidents*, `1a29–1b3`):** For example, *"knowledge"* (*epistēmē*) in general is *present in* the soul as a subject and *said of* specific sciences like knowledge-of-grammar as its subject.\n\n**(4) Neither present in a subject NOR said of a subject (*Primary Substances*, `1b3–9`):** For example, *"the individual man"* or *"the individual horse"*. Being numerically one and indivisible (*atomon*, `1b6`), primary substances serve as the ultimate foundation on which all other three classes rest (`2b5–6`).\n\n**Critical Nuance & Trap Avoidance:** Aristotle closes Chapter 2 (`1b6–9`) with a vital logical warning: while *all* individual, numerically one entities fail to be *said of* a subject, **not every individual is a primary substance**—because individual accidents (Cell 2, like Socrates\' particular grammatical skill) are *not said of* a subject yet *are present in* a subject. Thus only items satisfying **both negations** (`¬SaidOf ∧ ¬In`) attain the status of primary substance, preparing the ontological priority proof of Chapter 5.',
        simpleAnswerHi:
          '1. **दो मुख्य मानदंड (`1a16–25`):** बिना मेल वाले शब्दों के संदर्भ में Aristotle दो कसौटियां रखते हैं—‘किसी विषय के बारे में कहा जाना’ (*said of*, जो नाम व परिभाषा देने वाला सार्वभौम संबंध है) और ‘किसी विषय में मौजूद होना’ (*present in*, जो अंग के रूप में न होकर आश्रित रहने को दिखाता है, `1a24–25`)।\n2. **चार वर्ग (`1a20–1b9`):** (1) `SaidOf` पर `¬In`: द्वितीयक द्रव्य (जैसे ‘मनुष्य’); (2) `¬SaidOf` पर `In`: व्यक्तिगत गुण (जैसे ‘यह खास व्याकरण-ज्ञान’ या ‘यह खास सफेदी’, `1b6–9`); (3) `SaidOf` और `In` दोनों: सार्वभौम गुण (जैसे ‘ज्ञान’); (4) `¬SaidOf` और `¬In`: प्राथमिक द्रव्य (जैसे ‘यह खास मनुष्य’ या ‘यह खास घोड़ा’)।\n3. **दो बारीक शर्तें:** शरीर के हिस्से (‘हाथ-सिर’) ‘विषय में मौजूद’ नहीं गिने जाते, और व्यक्तिगत गुण भी प्राथमिक द्रव्य से अलग रखे जाते हैं।',
        examinerNote:
          'High-scoring answers explicitly define `"present in"` using `1a24–25` (`not as a part` + existential inseparability), accurately place all 4 classes with Aristotle\'s exact examples (`man`, `this grammar`, `knowledge`, `individual man/horse`), and include the `1b6–9` warning.',
        sourceAnchor: 'Aristotle, Categories ch. 2, 1a16–1b9; ch. 3, 1b10–15 (Barnes 1991)',
      },
      {
        id: 'sem1_dsc2_qa_u3_long',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically analyze Aristotle\'s theory of primary and secondary substance (*ousia*) in *Categories* Chapter 5 (`2a11–4b19`). How does Aristotle establish the ontological primacy of concrete individuals over Platonic universals, why does he isolate receiving contraries as the most distinctive mark (*malista idion*) of substance, and how does this view compare with his later *Metaphysics*?',
        questionHi:
          '*Categories* अध्याय 5 (`2a11–4b19`) में Aristotle के प्राथमिक और द्वितीयक द्रव्य (*ousia*) सिद्धांत का आलोचनात्मक विश्लेषण करें। वे प्लेटो के सार्वभौमों पर ठोस व्यक्तियों की प्राथमिकता कैसे सिद्ध करते हैं, विरोधी गुणों को ग्रहण करने को सबसे अनोखा लक्षण (*malista idion*) क्यों चुनते हैं, और यह बाद की *Metaphysics* से कैसे जुड़ता है?',
        keyTermsToInclude: [
          'prōtē vs. deutera ousia (`2a11–19`)',
          'ontological dependence thesis (`2b5–6`)',
          'species > genus (`2b7–22`)',
          'tode ti vs. poion ti (`3b10–23`)',
          'malista idion (`4a10–4b19`)',
          'Metaphysics Z contrast (Lewis 2009)',
        ],
        answerOutline: [
          'Introduction: Substance (*ousia*) as first among the ten categories (`1b25–27`) and Aristotle\'s anti-Platonic reversal in `2a11–19`.',
          'Stage 1 (`2a34–2b22`): The Ontological Dependence Proof (`2b5–6`) and why species (*eidos*) ranks above genus (*genos*).',
          'Stage 2 (`3a7–4a9`): Audit of the first five marks of substance—showing why "not in a subject" and "no contraries" fail uniqueness, and interpreting *tode ti* vs. *poion ti*.',
          'Stage 3 (`4a10–4b19`): *Malista idion*—persisting numerically while receiving contraries via *internal change*, and the refutation of the statement/belief (*logos/doxa*) counterexample.',
          'Stage 4: Critical bridge to *Metaphysics* Z (Lewis 2009)—how hylomorphic form deepens rather than betrays *Categories* `prōtē ousia`.',
        ],
        modelAnswer:
          '**Introduction & Anti-Platonic Reversal:** After enumerating the ten irreducible categories (*katēgoriai*) in Chapter 4 (`1b25–2a10`), Aristotle devotes *Categories* Chapter 5 (`2a11–4b19`, Barnes 1991)—the longest and philosophically richest chapter of the treatise—to the preeminent category: **substance (*ousia*)**. In Platonic metaphysics, eternal universal Forms ("Man Itself", "Animal Itself") possess supreme reality while concrete sensible things enjoy only derivative existence. Aristotle executes a bold ontological inversion at `2a11–19`: what is called substance *"most strictly, primarily, and most of all"* (**primary substance, *prōtē ousia***) is the concrete, indivisible individual—this particular human, this particular horse—neither said of nor present in any subject. Universal kinds—the **species** (*eidē*, e.g., "man") and **genera** (*genē*, e.g., "animal") in which primary substances belong—are demoted to **secondary substances (*deuterai ousiai*)**.\n\n**1. The Ontological Dependence Proof (`2a34–2b22`):** Why do concrete individuals hold ontological primacy over universals and properties? Aristotle advances an asymmetric dependence proof at `2a34–2b6`: everything other than primary substances is *either* said of primary substances as subjects (species/genera) *or* present in primary substances as subjects (qualities, quantities, etc.—for instance, color is in body, and therefore in an *individual* body). Since universals and inherent traits cannot float independently without subjects (`1a24–25`), Aristotle draws his famous verdict at `2b5–6`: **"So if the primary substances did not exist it would be impossible for any of the other things to exist."** This explicitly depends on the predication architecture of Chapters 2–3: because `SaidOf` transmits both name and definition (`2a19–27`, transitivity `1b10–15`), calling Socrates "man" and "animal" gives his essential species/genus, whereas `In` predicates like "white" transmit at most a name (`2a27–34`) and depend on an individual host.\n\nConsistent with this bottom-up architecture, Aristotle ranks **species above genus** inside secondary substances (`2b7–22`): "man" is *more* substance than "animal" because it lies nearer to primary substance and gives a more informative, proper account when answering *"What is this individual?"* Indeed, primary substance stands to secondary substance just as species stands to genus—namely, as the concrete subject grounding the broader predicate (`2b15–22`), while no non-substantial category can rival them (`2b29–3a6`).\n\n**2. Auditing the Six Marks of Substance (`3a7–4b19`):** To sharpen the boundary between substance and the nine accidental categories, Aristotle evaluates six candidate marks (`3a7–4b19`)—explicitly disqualifying early candidates that fail to be *exclusive* (*idion*) to substance:\n\nFirst, **not being in a subject (`3a7–28`)** holds of all primary and secondary substances (and substantial parts like hands and heads, `3a29–32`, echoing `1a24` *"not as a part"*), *yet also holds of differentiae* (like "footed" or "two-footed"), so it is not unique. Second, **synonymous predication (`3a33–b9`)** likewise extends to both secondary substances and differentiae, since both transmit name and essence-definition to individuals. Third, **signifying a "this something" (*tode ti*, `3b10–23`)** truly belongs to **primary substance**, which picks out an indivisible numerical unit (*atomon*); secondary substances like "man" appear by grammatical surface to signify a *tode ti*, yet Aristotle corrects that illusion (`3b15–23`): they actually signify **a certain qualification (*poion ti*)**—not a bare accidental quality like "white" (which qualifies nothing substantial), but an *essential* qualification marking off a kind of substance. Fourth, **having no contrary (`3b24–32`)** is true of primary and secondary substances (nothing is the opposite of Socrates or "animal"), *yet fails uniqueness* because definite quantities ("four-foot", "five-foot") also have no contraries (`3b29`, `5b11`). Fifth, **not admitting of degrees ("more or less", `3b33–4a9`)** clarifies that one individual human is not *more* human than another (nor more human now than earlier), unlike qualities such as "whiter" or "warmer"—though again, definite quantities and numbers also refuse degrees (`6a19–25`).\n\n**3. *Malista Idion*: Receiving Contraries Through Internal Change (`4a10–4b19`):** Only with the sixth mark (`4a10`) does Aristotle reach what belongs **most distinctively (*malista idion*)** to substance: **while remaining numerically one and the same, substance can receive contraries (*tōn enantiōn dektikon*)**. An individual human becomes pale and dark, hot and cold, wicked and good while staying *one identical person*; by contrast, an individual instance of whiteness cannot turn black without ceasing to exist (`4a12–17`).\n\nAristotle then tests his thesis against its cleverest counterexample (`4a21–4b13`): does a numerically single **statement (*logos*)** or **belief (*doxa*)**—"he is sitting"—also receive contraries by being true while Socrates sits and false after he stands? Aristotle\'s realist refutation (`4a34–b13`) draws a lasting metaphysical distinction between *extrinsic* ("Cambridge") change and *intrinsic* alteration: statements and beliefs undergo **no change whatsoever within themselves**; they flip truth-value solely because the **thing itself (*pragma*)**—the primary substance—changes! Only primary substance receives contraries *by undergoing internal change within itself* (`4b17–19`).\n\n**4. Critical Assessment & Bridge to *Metaphysics* Z:** Two subtle tensions animate Aristotelian scholarship (Lewis 2009). First, the *Categories* treats the concrete individual (Socrates) as unanalyzed `prōtē ousia`—bracketing *matter* (`hylē`) and *form* (`eidos`). Yet in *Metaphysics* Z (VII), when Aristotle asks *what makes* Socrates a unified persisting substance capable of receiving contraries, he identifies **immanent substantial form (*eidos*)** as primary substance! Rather than a simple reversal, this marks a change in level of analysis: *Categories* answers the *logical-predicative* question ("what is the ultimate subject of all predicates?"), while *Metaphysics* Z answers the *explanatory-hylomorphic* question ("what inner principle constitutes that subject\'s being?"), preserving the rejection of Platonic separated Forms across both works.\n\n**Conclusion:** In *Categories* Chapter 5, Aristotle constructs a robust realist ontology rooted in concrete, persisting individuals (`tode ti`). By proving that kinds and accidents depend on primary substances (`2b5–6`), distinguishing essential classification (*poion ti*) from accidental quality, and grounding temporal change in substances capable of internal alteration (`4a10–4b19`), the *Categories* supplies the conceptual scaffolding for both Aristotelian biology and his science of soul in *De Anima*.',
        simpleAnswerHi:
          '1. **प्लेटो-विरोधी प्राथमिकता (`2a34–2b22`):** सभी दस श्रेणियों में द्रव्य पहला है, और `2b5–6` के अस्तित्व-निर्भरता तर्क से Aristotle साबित करते हैं कि अगर प्राथमिक द्रव्य (ठोस व्यक्ति) न हों तो न द्वितीयक द्रव्य टिक सकते हैं और न बाकी नौ श्रेणियां; साथ ही प्रजाति (*eidos*) जाति (*genos*) से अधिक द्रव्य है।\n2. **लक्षणों की जांच (`3a7–4a9`):** ‘विषय में न होना’ विभेदकों में भी है (`3a21`), द्वितीयक द्रव्य *tode ti* नहीं बल्कि *poion ti* दिखाता है (`3b10–23`), और ‘विरोधी न होना’ या ‘कम-ज्यादा न होना’ केवल द्रव्य तक सीमित नहीं—इसलिए पहले पांच लक्षण अनोखे नहीं हैं।\n3. ***Malista Idion* और *Metaphysics* से पुल (`4a10–4b19`):** केवल प्राथमिक द्रव्य ही संख्या में एक रहकर *अपने अंदर बदलाव से* विरोधी गुण ले सकता है (जबकि कथन बिना अंदर बदले केवल बाहरी तथ्य से सच-झूठ होते हैं)। बाद की *Metaphysics* Z में रूप (*form*) को प्राथमिक *ousia* कहना इससे गद्दारी नहीं बल्कि इसी ठोस व्यक्ति की पहचान को गहरा करता है।',
        examinerNote:
          'For full 20-mark credit, ensure the candidate explicitly disqualifies marks 1, 2, and 4 as non-unique, distinguishes *tode ti* from *poion ti* (`3b10–23`), reconstructs the `logos/doxa` counterexample (`4a21–b13`), and connects `Categories` *prōtē ousia* to *Metaphysics* Z (Lewis 2009).',
        sourceAnchor: 'Aristotle, Categories ch. 5, 2a11–4b19 (Barnes 1991); Lewis (2009)',
      },
      {
        id: 'sem1_dsc2_qa_u4_short',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain Aristotle\'s definition of the soul (*psuchē*) as "the first actuality of a natural organic body" (*De Anima* II.1, `412a27–b6`), illustrating it with his wax, axe, and eye analogies.',
        questionHi:
          'Aristotle की आत्मा की परिभाषा—‘अंगों वाले प्राकृतिक शरीर की पहली वास्तविकता’ (*De Anima* II.1, `412a27–b6`)—को उनके मोम, कुल्हाड़ी और आंख के उदाहरणों से समझाएं।',
        keyTermsToInclude: [
          'hylomorphism (hylē + eidos)',
          'first vs. second actuality (`entelecheia hē prōtē`)',
          'organic body (*organikon*)',
          'wax/seal & axe/eye analogies',
          'homonymous eye (`412b20–22`)',
        ],
        answerOutline: [
          'Define *psuchē* via hylomorphism (`412a6–21`) and state `412a27–b6`.',
          'Contrast *first actuality* (possession, like sleeping) with *second actuality* (exercise, like waking contemplation).',
          'Explain *organikon* ("equipped with organs") and apply the wax, axe, and eye analogies (`412b6–22`).',
        ],
        modelAnswer:
          '**Direct Thesis:** In *De Anima* II.1 (`412a3–413a10`, Shields trans.), Aristotle avoids both Cartesian-style soul-body dualism and reductive materialism by defining soul (*psuchē*) hylomorphically as **the first actuality (*entelecheia hē prōtē*) of a natural organic body** (`412a27–b6`)—meaning the unified functional organization that constitutes an organism\'s capacity to live.\n\n**Mechanism & Terminology:** Every natural living thing is a composite of *matter* (potentiality, `dynamis`) and *form* (actuality, `entelecheia`, `412a6–11`). Crucially, Aristotle distinguishes **first actuality**—possessing an organized capacity (like a geometer having knowledge even while asleep, `412a22–28`)—from **second actuality** (actively exercising knowledge while awake). Defining soul as *first* actuality ensures a sleeping animal remains fully ensouled. Furthermore, **"organic" (*organikon*, `412b5–6`)** means *equipped with functional organs/instruments* (roots in plants, eyes and heart in animals).\n\n**The Three Analogies (`412b6–22`):** First, asking whether soul and body are one is as pointless as asking whether **wax and the seal-impression** are one (`412b6–9`). Second, if an **axe** were a natural body, its essence ("being able to chop") would be its soul (`412b12–17`). Third, if the **eye** were an animal, **sight (*opsis*)** would be its soul (`412b18–22`); once sight is lost, a dead or stone eye is called an "eye" only **homonymously**, proving soul is the living body\'s essential functional form.',
        simpleAnswerHi:
          '1. **परिभाषा और दो वास्तविकताएं (`412a22–b6`):** पदार्थ-रूप (*hylomorphism*) के आधार पर आत्मा (*psuchē*) शरीर की **पहली वास्तविकता** (*entelecheia hē prōtē*) है—यानी जीवन जीने की क्षमता का होना (जैसे सोते हुए भी व्याकरण जानना), जो जागते समय उसके सक्रिय इस्तेमाल (*second actuality*) से अलग है।\n2. ***Organikon* और तीनों उपमाएं (`412b6–22`):** *Organikon* का मतलब है काम करने वाले अंगों से लैस शरीर। मोम और मुहर की छाप की तरह आत्मा-शरीर एक हैं; कुल्हाड़ी के लिए ‘काटना’ और आंख के लिए ‘देखना’ ही उनका सार है—आत्मा निकलने पर शरीर या पत्थर की आंख केवल नाम की (*homonymously*) रह जाती है।',
        examinerNote:
          'Ensure accurate translation of *organikon* ("equipped with organs") and sharp contrast between *first* and *second* actuality (`412a22–28`) plus *homonymy* (`412b20`).',
        sourceAnchor: 'Aristotle, De Anima II.1, 412a3–413a10 (Shields trans., pp. 50–73)',
      },
      {
        id: 'sem1_dsc2_qa_u4_medium',
        unitNumber: 4,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Aristotle\'s account of sense perception (*aisthēsis*) as "receiving perceptible form without matter" (*De Anima* II.5, II.12), and outline the modern interpretive debate between Literalism and Spiritualism.',
        questionHi:
          '‘बिना पदार्थ के संवेद्य रूप ग्रहण करने’ के रूप में Aristotle के इंद्रिय-ज्ञान (*aisthēsis*, *De Anima* II.5, II.12) का विश्लेषण करें, और आधुनिक व्याख्याकारों के बीच Literalism बनाम Spiritualism की बहस को संक्षेप में रखें।',
        keyTermsToInclude: [
          'preservative actualization (*sōtēria*, `417b3`)',
          'ordinary alteration (*alloiōsis*)',
          'receiving form without matter (`424a17–24`)',
          'ratio / mean (*logos*, `424a24–b3`)',
          'Literalism vs. Spiritualism (Nussbaum & Rorty 1995)',
        ],
        answerOutline: [
          'Set up `II.5` (`417a21–b16`): distinguish destructive alteration from preservative transition (`first → second actuality`).',
          'Explicate `II.12` (`424a17–b3`): wax/signet ring metaphor, sensory *logos*, and why plants do not perceive / blinding light overwhelms organs.',
          'Present the contemporary *Literalism* (Sorabji) vs. *Spiritualism* (Burnyeat) debate (Nussbaum & Rorty 1995) and evaluate a synthesis.',
        ],
        modelAnswer:
          '**Contextual Framing:** After grounding biological life in `II.1–4`, Aristotle tackles sense perception (*aisthēsis*) in *De Anima* II.5 and II.12 (Shields trans.; Hamlyn 1993). His central puzzle is explaining how external physical objects produce conscious perceptual awareness in an animal without either turning the perceiver\'s eye literally into stone/gold or resorting to Empedoclean material effluences.\n\n**Preservative Actualization (`II.5, 417a21–b16`):** Aristotle begins by challenging the pre-Socratic assumption that perception is a standard physical alteration (*alloiōsis*). In ordinary alteration, one contrary destroys and replaces its opposite (heating destroys cold; learning replaces ignorance with knowledge). By contrast, when a mature perceiver possessing a sensory capacity (**first actuality**) encounters an external perceptible object and begins seeing or hearing (**second actuality**), the transition is not destruction, but a **preservation (*sōtēria*, `417b3`)** and fulfillment of the organ\'s own nature into activity (`417b2–16`).\n\n**Form Without Matter & Sensory Ratio (`II.12, 424a17–b3`):** In `II.12`, Aristotle formulates his canonical definition (`424a17–24`): *"a sense is what is receptive of the perceptible forms without the matter, just as wax receives the signet of the ring without the iron or gold."* The organ captures the exact formal structure (e.g., crimson color, middle-C pitch) while leaving behind the gold or brass substrate of the source object. Why can animals perform this feat while **plants** cannot (`424a32–b3`)? Because perception requires an organ poised at a balanced **ratio or mean (*logos*, `424a2–10`, `424a24–28`)**. Plants lack such a mean, so when heated or cooled they undergo brute material alteration *with* matter; meanwhile, excessively intense stimuli (blinding sun, deafening thunder) destroy human perception by shattering the organ\'s *logos*, like over-strumming a lyre (`424a28–32`).\n\n**The Literalism vs. Spiritualism Debate (Nussbaum & Rorty 1995):** Modern scholarship has turned `II.5` and `II.12` into a flagship battlefield connecting Aristotle to contemporary philosophy of mind:\n\n**(1) Literalism (Richard Sorabji):** Argues that "receiving form without matter" means the sense organ literally takes on the sensible quality physiologically—for example, the transparent *korē* (eye-jelly) literally turns red when seeing a red apple, without absorbing apple-matter. This reading aligns Aristotle smoothly with **functionalism**, where conscious perceiving supervenes on physical realization.\n\n**(2) Spiritualism (Myles Burnyeat):** Counters that `II.5` (`417b2–16`) proves perceiving involves *no* ordinary physical alteration at all: receiving "form without matter" just means becoming *aware* of red as an intentional content (*logos*)—which makes Aristotelian perception incompatible with modern materialist physics and functionalism.\n\n**Synthesis:** Many contemporary interpreters adopt a **hylomorphic coding** reading: while non-destructive material mediation (light acting on transparent media) occurs in the organ as a necessary causal vehicle, "receiving form without matter" denotes the *formal-intentional registration* by the organ\'s balanced *logos* rather than painting the eyeball red or floating free of physical organization.',
        simpleAnswerHi:
          '1. **सुरक्षित पूर्णता (`II.5, 417b2–16`):** सक्रिय अनुभव किसी गुण के नष्ट होने वाला साधारण बदलाव (*alloiōsis*) नहीं, बल्कि क्षमता की सुरक्षा व पूर्णता (*sōtēria*) है।\n2. **मोम और अंगूठी की उपमा (`II.12, 424a17–b3`):** जैसे मोम लोहा लिए बिना अंगूठी का निशान लेता है, वैसे ही इंद्रिय का संतुलित अनुपात (*logos*) बिना पदार्थ लिए रूप ग्रहण करता है; पौधों में यह अनुपात न होने से वे महसूस नहीं करते और बहुत तेज़ आघात *logos* को बिगाड़ देता है।\n3. **Literalism बनाम Spiritualism:** Sorabji (Literalism) मानते हैं कि इंद्रिय अंग भौतिक रूप से थोड़ा उस गुण जैसा बदलता है (जैसे आंख में रंग का असर), जबकि Burnyeat (Spiritualism) कहते हैं कि यह शुद्ध चेतनात्मक जागरूकता है जिसमें कोई निचला शारीरिक बदलाव ज़रूरी नहीं—यहीं *De Anima* की सबसे जीवंत आधुनिक बहस टिकी है।',
        examinerNote:
          'Reward essays that ground the discussion in `417b2–16` (*sōtēria*), `424a17–b3` (wax/ring, *logos*, plants, overload), and accurately contrast Sorabji\'s literalism against Burnyeat\'s spiritualism.',
        sourceAnchor: 'Aristotle, De Anima II.5, 417a21–b16; II.12, 424a17–b3 (Shields trans.); Nussbaum & Rorty (1995)',
      },
      {
        id: 'sem1_dsc2_qa_u4_long',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine Aristotle\'s theory of intellect (*nous*) in *De Anima* III.4–5 (`429a10–430a25`). Why does Aristotle argue that receptive *nous* has no bodily organ, how does productive *nous* (*nous poiētikos*) differ from passive *nous* (*nous pathētikos*), and what challenge does Book III pose to viewing Aristotle as a modern functionalist?',
        questionHi:
          '*De Anima* III.4–5 (`429a10–430a25`) में Aristotle के बुद्धि (*nous*) सिद्धांत की आलोचनात्मक जांच करें। वे क्यों तर्क देते हैं कि ग्रहणशील *nous* का कोई शारीरिक अंग नहीं है, सक्रिय *nous* (*nous poiētikos*) निष्क्रिय *nous* से कैसे अलग है, और पुस्तक III Aristotle को आधुनिक functionalist मानने के सामने क्या चुनौती रखती है?',
        keyTermsToInclude: [
          'amigēs (unmixed, Anaxagoras)',
          'no bodily organ (`429a24–b5`)',
          'grammateion (unwritten tablet, `429b31`)',
          'nous poiētikos vs. pathētikos (`430a10–25`)',
          'light analogy (`phōs`)',
          'chōristos & athanaton (`430a17–23`)',
          'functionalism limits (Cohoe 2014; Nussbaum & Rorty 1995)',
        ],
        answerOutline: [
          'Introduction: The puzzle foreshadowed in `II.1` (`413a8–9` sailor/ship) culminating in *De Anima* III.4–5.',
          'Stage 1 (`III.4, 429a13–430a9`): The Anaxagorean *unmixed* argument, absence of bodily organ, sensory vs. intellectual overload (`429a29–b5`), unwritten tablet (`grammateion`), and mind-object identity (`430a2–5`).',
          'Stage 2 (`III.5, 430a10–25`): Matter vs. productive cause inside the soul; light analogy (`phōs`); attributes of productive *nous* (`chōristos, apathēs, amigēs, energeia`) vs. perishable passive *nous* and loss of memory (`ou mnēmoneuomen`).',
          'Stage 3: Interpretive conflict (Alexander/Averroes external divine *nous* vs. Aquinas/Cohoe 2014 intrinsic human faculty).',
          'Stage 4: Assessment against contemporary philosophy of mind (functionalism, multiple realizability, and why *nous* marks the boundary of physicalist hylomorphism).',
        ],
        modelAnswer:
          '**Introduction & The Structural Tension in *De Anima*:** Throughout *De Anima* Book II (Shields trans., pp. 50–73), Aristotle builds a thoroughly embodied psychology: nutrition, desire, and sense perception are all **first actualities** of organ-equipped bodies (`II.1, 412b5–6`), inseparable from flesh and blood like a seal from wax (`412b6–9`). Yet even at the close of `II.1` (`413a4–9`), Aristotle suspends judgment on whether *"some part"* of the soul—possibly related to the body like a sailor to a ship—might prove **separable (*chōriston*)** precisely because it is the actuality of *no* bodily organ. That postponed crisis arrives in **Book III, Chapters 4–5 (`429a10–430a25`)**, where Aristotle analyzes **intellect (*nous*)**—forcing a dramatic split between receptive and productive intellect that has divided commentators from Alexander of Aphrodisias to contemporary philosophers of mind (Cohoe 2014; Nussbaum & Rorty 1995).\n\n**1. Receptive *Nous*: Unmixed, Organ-Free, and the Unwritten Tablet (`III.4, 429a10–430a9`):** Aristotle opens `III.4` by comparing thinking (*noein*) to perceiving (*aisthanesthai*): both involve being impassively receptive of form (`429a13–17`). Yet a fundamental divergence immediately appears (`429a18–27`). Every sensory faculty is restricted to a narrow physical range (sight to color, hearing to sound) because it operates through a specific bodily organ whose own material constitution sets thresholds. By contrast, **intellect thinks *all* things**—mathematical abstractions, natural essences, and immaterial substances alike (`429a18`). Invoking **Anaxagoras** (`429a18–20`), Aristotle argues that to grasp all forms without distortion, *nous* must be **unmixed (*amigēs*)** with body: if *nous* possessed any intrinsic physical quality (hot, cold, or neural), that built-in nature would intrude like tinted glass and block alien forms (`429a20–24`). Consequently, *nous* has no fixed nature other than *being potential* (`429a21–22`), and **possesses no bodily organ (*oude organon estin autou*, `429a24–27`)**.\n\nAristotle reinforces this conclusion with a striking **phenomenological contrast (`429a29–b5`)**: intense perceptibles (blinding sunlight, crashing thunder) temporarily incapacitate a sense organ so it cannot detect faint sounds or dim colors immediately afterward; yet grasping an *intensely intelligible truth* does not dazzle or exhaust *nous*—instead, it leaves the intellect **better able** to grasp lesser intelligibles! Before actively thinking, therefore, *nous* is actually none of existing things, **"just as on a writing tablet (*grammateion*) on which nothing is actually written"** (`429b30–430a2`)—meaning pure formal potentiality (unlike John Locke\'s passive sensory *tabula rasa*). And once actualized on immaterial objects, **"what thinks and what is thought are the same"** (`430a2–5`).\n\n**2. Productive vs. Passive *Nous* (`III.5, 430a10–25`):** Having established that human intellect begins in pure potentiality (`III.4`), Aristotle faces an acute metaphysical problem in `III.5`: according to his own principles, potentiality never moves itself into actuality without an already-actual **efficient/productive cause**. Applying nature\'s universal duality to the soul itself (`en tē psuchē`, `430a10–14`), he distinguishes two intellectual aspects: (a) an intellect characterized by **becoming all things** (called **passive intellect, *pathētikos nous***, at `430a24`), and (b) an intellect characterized by **making all things** (*ho tō panta poiein*, traditionally named *nous poiētikos*, `430a15`)—acting like a positive state (*hexis*) such as **light (*phōs*)**, which converts potential colors into actually visible colors (`430a15–17`).\n\nNotice four momentous attributes Aristotle assigns to this productive principle (`430a17–25`): it is **separable (*chōristos*)**, **impassive (*apathēs*)**, **unmixed (*amigēs*)**, and **in its essence activity (*tē ousia ōn energeia*)**—always superior to what is passive (`430a18–19`). When separated, *"it alone is just what it is, and **this alone is immortal and eternal** (*touto monon athanaton kai aidion*)"* (`430a22–23`). Yet Aristotle immediately blocks personal-immortality optimism with a haunting sentence (`430a23–25`): **"we do not remember (*ou mnēmoneuomen*), because this is impassive, whereas the passive intellect (*pathētikos nous*) is perishable (*phthartos*), and without this nothing thinks."** (Commentators note Aristotle never actually writes the exact phrase *nous poiētikos*, and that `without this` in `430a25` can plausibly refer either to perishable passive intellect—explaining loss of personal discursive thought—or to productive light).\n\n**3. The Ancient-to-Contemporary Interpretive Conflict (Cohoe 2014):** Why did Aristotle compress the West\'s most disputed 15 lines? Two grand interpretations compete: (a) **External / Divine-Mind Tradition (Alexander of Aphrodisias, Averroes):** Since `III.5` predicates eternal, unmixed *energeia* of productive *nous*, Alexander identifies it with Aristotle\'s **Unmoved Mover** (*Metaphysics* XII)—a single transcendent cosmic intellect illuminating human minds from above, leaving individual humans wholly mortal. (b) **Intrinsic-Faculty Tradition (Thomas Aquinas, Caleb Cohoe 2014):** Points out that `430a13` explicitly locates *both* aspects **"in the soul"** (*en tē psuchē*), arguing that each rational human soul possesses an active abstracting power that draws universal forms out of embodied sensory *phantasmata*, even though personal memory and discursive imagery perish with the body (`430a24–25`).\n\n**4. Aristotle and Contemporary Philosophy of Mind:** DU Course Objective 4 highlights the bridge between *De Anima* and modern debates over mind and body (Nussbaum & Rorty 1995). In `II.1–12`, Aristotle looks astonishingly modern: he anticipates **non-reductive functionalism**, rejecting Cartesian dualism (mind as detachable substance) and reductive atomism alike by identifying mental capacities with formal organization of an organic body—even explaining emotions (`I.1, 403a16–28`) as *enmattered accounts* (*logoi enhyloi*). Yet two sharp fissures separate Aristotle from mainstream computational functionalism:\n\nFirst, **substrate specificity vs. multiple realizability**: modern silicon-inspired functionalism claims the same software runs on arbitrary hardware, whereas Aristotle insists soul-functions require *specifically suited organic matter* (`I.3, 407b20–26`). Second, and far deeper, **Book III.4–5** draws an explicit boundary where functionalism stops: biological nutrition, desire, and sense perception are bodily actualities, *yet higher rational comprehension (`nous`)* has **no bodily organ** (`429a26`) and culminates in separable, eternal activity (`430a22–23`). For Aristotle, the power to grasp universal, context-free necessary truth cannot be squeezed into local physical machinery without losing the very openness ("unmixedness") that makes universal knowledge possible.\n\n**Conclusion:** *De Anima* III.4–5 reveals both the power and the self-imposed limit of Aristotle\'s hylomorphism. Grounding perception and emotion in embodied organic *logos*, while preserving an organ-free, light-like *nous* to account for universal intelligibility, Aristotle leaves contemporary philosophy of mind with an enduring challenge: how physical organisms can achieve genuinely universal, non-local rational thought.',
        simpleAnswerHi:
          '1. **अंग-रहित ग्रहणशील *Nous* (`III.4, 429a13–430a9`):** *II.1* में नाविक और जहाज़ की तरह छोड़े गए संकेत को खोलते हुए Aristotle Anaxagoras के सिद्धांत से दिखाते हैं कि चूंकि *nous* *सब कुछ* सोच सकता है, इसलिए वह शरीर से अमिश्रित (*amigēs*) होना चाहिए, उसका कोई शारीरिक अंग नहीं है (इंद्रियां तेज़ प्रकाश से चौंधियाती हैं, बुद्धि गहरे सत्य से और निखरती है), और सोचने से पहले वह अनलिखी पाटी (*grammateion*, `429b31`) की तरह शुद्ध क्षमता है।\n2. **सक्रिय बनाम निष्क्रिय *Nous* (`III.5, 430a10–25`):** रोशनी (*phōs*) की तरह सक्रिय *nous* संभावित विचारों को असली बनाता है—यह अलग (*chōristos*), निर्विकार और अमर है (`430a23`), जबकि निष्क्रिय *nous* नश्वर है—इसीलिए मृत्यु के बाद ‘हम याद नहीं रखते’ (`430a23–25`, और विद्वान बहस करते हैं कि यह बाहरी ईश्वर है या मानव आत्मा की अपनी शक्ति)।\n3. **Functionalism के लिए चुनौती:** *Book II* का जैविक ढांचा भले ही आधुनिक functionalism और multiple realizability जैसा लगे, पर *III.4–5* का अंग-रहित और अमर *nous* साबित करता है कि Aristotle मन को पूरी तरह भौतिक प्रक्रिया में नहीं घटाते।',
        examinerNote:
          'A premier 20-mark DU essay should cite *De Anima* `429a18–b5`, `429b31`, and `430a10–25` accurately, clarify that Aristotle omits personal memory (`430a23–25`) because *pathētikos nous* is *phthartos*, engage Cohoe (2014) and Nussbaum & Rorty (1995), and explicitly answer Course Objective 4 on Aristotle vs. modern functionalism.',
        sourceAnchor: 'Aristotle, De Anima III.4–5, 429a10–430a25 (Shields trans., pp. 50–73); Cohoe (2014); Nussbaum & Rorty (1995)',
      },
    ],
  },
};

export default suite;
