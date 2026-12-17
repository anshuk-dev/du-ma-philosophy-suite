import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_65',
  code: 'DSE 65',
  semester: 4,
  title: 'On Conditionals',
  guideWords:
    'Truth-Functional Implication, Pragmatic Assertibility, Possible Worlds, and Suppositional Theory',
  orientation: {
    simpleOverview:
      'Everyday speech runs on "if" sentences: "If it rains, the match is cancelled," or "If Oswald hadn’t shot Kennedy, someone else would have." They seem totally ordinary until logic tries to pin down when an "if... then" statement is true! Standard logic treats "If A, then B" as true whenever A is false—meaning "If the moon is made of cheese, then 2+2=5" comes out logically true! Clearly something goes badly wrong when formal logic meets natural conversation. Across four units, this course tests four big attempts to make sense of conditionals: Paul Grice’s conversational rules, Frank Jackson’s probability-based assertibility, Robert Stalnaker’s possible-world scenarios, and Dorothy Edgington’s bold claim that conditionals aren’t really true or false at all—they express hypothetical degrees of confidence.',
    simpleOverviewHi:
      'रोज़मर्रा की बातचीत में हम बार-बार "अगर... तो..." वाले sentences बोलते हैं—जैसे "अगर बारिश हुई, तो मैच cancel हो जाएगा" या "अगर Oswald ने Kennedy को गोली नहीं मारी होती, तो किसी और ने मारी होती।" सुनने में ये एकदम सीधे लगते हैं, लेकिन जब formal logic तय करने बैठता है कि कोई conditional कब सच (true) होगा, तो बड़ी गड़बड़ हो जाती है! Standard logic कहता है कि "If A, then B" (A ⊃ B) तब भी सच है जब A झूठा हो—यानी "अगर चांद पनीर का बना है, तो 2+2=5" भी logically सच निकलता है! इस course के चार units में हम इस gap को समझने की चार बड़ी कोशिशें पढ़ेंगे: Paul Grice के conversational rules, Frank Jackson की conditional probability पर आधारित assertibility, Robert Stalnaker के possible worlds scenarios, और Dorothy Edgington का यह bold विचार कि conditionals सच या झूठ नहीं होते, बल्कि हमारी hypothetical confidence को दिखाते हैं।',
    whatIsIt:
      'DSE 65 investigates one of the most persistent puzzles in philosophy of language and philosophical logic: what do ordinary conditional sentences of the form “If A, then B” mean, and under what conditions are they true, assertible, or rationally credible? Classical propositional logic identifies “if... then...” with the truth-functional material conditional (A ⊃ B, equivalent to ¬A ∨ B). Yet natural-language reasoning immediately resists this identification: we do not ordinarily accept “If the moon is made of green cheese, then Caesar crossed the Rubicon” simply because its antecedent is false, nor do we treat “If Oswald didn’t kill Kennedy, someone else did” and “If Oswald hadn’t killed Kennedy, someone else would have” as interchangeable. Across post-1950s analytic philosophy, four rival research programmes emerged to resolve this tension—ordinary-language critique and Gricean pragmatics, probabilistic assertibility defenses of the material hook, possible-world semantics for indicative and counterfactual conditionals, and non-truth-conditional suppositional theories.',
    whyItMatters:
      'Conditionals sit at the nerve centre of human rationality. Every scientific law, legal rule, causal explanation, moral deliberation, and Bayesian belief update depends on hypothetical reasoning. Resolving the puzzle of conditionals also tests the boundary between semantics (what a sentence literally states as its truth-conditions) and pragmatics (what a speaker conveys or is warranted in asserting in context). If indicative conditionals turn out to lack truth-conditions altogether—as suppositional expressivists contend—then standard truth-conditional semantics faces a deep challenge whenever conditionals are negated, conjoined, disjoined, or quantified over.',
    unitArc:
      'The four units trace a continuous post-1950s dialectical progression. Unit 1 opens with the classical truth-functional hook (A ⊃ B), its notorious paradoxes of material implication, P. F. Strawson’s ordinary-language rejection of the hook, M. Clark’s defence of truth-functional conditionals, and H. P. Grice’s pragmatic rescue via conversational implicature. Unit 2 asks whether Grice’s rescue suffices: Frank Jackson replaces cancellable conversational implicatures with a conventional assertibility condition tied to robustness and conditional probability Pr(B | A), K. A. Appiah challenges Jackson’s pairing of material truth-conditions with probabilistic assertibility, and Adam Rieger mounts a fresh defense of the “simple” material theory. Unit 3 shifts from the material hook to intensional semantics: Robert Stalnaker unifies indicative and counterfactual conditionals via a selection function f(A, w) while separating them pragmatically through the conversational context set, and Kai von Fintel surveys subjunctive/counterfactual semantics, modal horizons, and “fake” past-tense morphology. Unit 4 asks whether conditionals have truth-conditions at all: Dorothy Edgington develops the non-truth-conditional suppositional theory grounded in conditional probability, and Max Kölbel presses the Frege–Geach challenge of conjunctions and quantified compounds of conditionals.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Truth-tables, material paradoxes, and intuitive indicative vs. subjunctive contrasts',
        competency:
          'Distinguish the truth-table of A ⊃ B from everyday conditional usage, state the false-antecedent and true-consequent paradoxes, and recognize the difference between indicative and counterfactual conditionals.',
        diagnosticCheck:
          'Can you explain why ¬A ⊢ A ⊃ B and B ⊢ A ⊃ B hold classically yet strike ordinary speakers as bizarre?'
      },
      {
        tier: 'Intermediate',
        focus: 'Semantics–pragmatics splits, assertibility conditions, and selection functions',
        competency:
          'Reconstruct Grice’s Maxim of Quantity explanation, Jackson’s robustness criterion Pr(B | A), Stalnaker’s selection function f(A, w) plus context set, and Edgington’s suppositional Equation.',
        diagnosticCheck:
          'Can you explain why Pr(A ⊃ B) can approach 1 when Pr(A) is near 0 even though Pr(B | A) is near 0?'
      },
      {
        tier: 'Advanced',
        focus: 'Cross-theory polemics, cancellability tests, and counterfactual morphology',
        competency:
          'Evaluate Jackson’s non-cancellability objection to Grice, Appiah’s critique of Jackson’s Equivalence Thesis, Stalnaker’s account of “reasonable inference” vs. validity, and von Fintel’s analysis of fake past tense.',
        diagnosticCheck:
          'Can you show why Stalnaker treats “A ∨ B, therefore if ¬A then B” as a reasonable inference without making it semantically valid?'
      },
      {
        tier: 'Expert',
        focus: 'Meta-semantic minimalism, Lewisian triviality pressures, and embedding puzzles',
        competency:
          'Assess Rieger’s simplicity defense against intensional alternatives, trace how triviality pressures motivate Edgington’s non-truth-conditionalism, and reconstruct Kölbel’s critique of Edgington on conjunctions and quantified conditionals.',
        diagnosticCheck:
          'Can you articulate why Kölbel thinks quantified conditionals (e.g., “Every student passed if they studied”) pose a deeper problem for Edgington than negated or disjoined conditionals?'
      }
    ]
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Conditionals and Natural Language',
      whatThisUnitCovers:
        'Examines the classical truth-functional analysis of “If P, then Q” as material implication (P ⊃ Q), the paradoxes of material implication, P. F. Strawson’s ordinary-language critique (1952, pp. 78–90), M. Clark’s defence of truth-functional factual conditionals in “Ifs and hooks” (1971), and H. P. Grice’s pragmatic defence of the material conditional via conversational implicature (1989, pp. 22–40 & 58–85).',
      simpleIntro:
        'In your first logic class, you learn a surprising rule for "If A, then B": it is false ONLY when A is true and B is false, and automatically true whenever A is false! That creates wild paradoxes—it makes "If I am a billionaire, then pigs fly" sound true just because I am not a billionaire. Can we fix this gap between textbook logic and normal English? P. F. Strawson thinks the textbook rule simply misses how real people argue. Paul Grice replies with a clever defense: the textbook rule IS right, and we just sound weird saying "If A, then B" when we already know A is false because it breaks everyday rules of helpful conversation.',
      simpleIntroHi:
        'Logic की पहली class में एक चौंकाने वाला rule सिखाया जाता है: "If A, then B" सिर्फ तभी झूठा (false) होता है जब A सच हो और B झूठा—बाकी जब भी A झूठा हो, यह अपने-आप सच मान लिया जाता है! इसी rule से अजीब paradoxes पैदा होते हैं, जैसे अगर मैं billionaire नहीं हूं तो "अगर मैं billionaire हूं, तो सूअर उड़ते हैं" भी सच कहलाएगा। क्या textbook logic और आम बोलचाल के बीच की यह दूरी मिट सकती है? P. F. Strawson मानते हैं कि textbook rule असल बातचीत के तरीके को पकड़ ही नहीं पाता, जबकि Paul Grice कहते हैं कि textbook rule तो बिल्कुल सही है—बस झूठे A के साथ "If A, then B" बोलना अजीब इसलिए लगता है क्योंकि वह मददगार बातचीत (Cooperative Principle) के rules तोड़ता है।',
      readingGuides: [
        {
          citation: 'Strawson, P. F. (1952). Truth Functional Constants and Ordinary Words (Introduction to Logical Theory).',
          simpleTakeaway:
            'P. F. Strawson warns against forcing crisp courtroom logic symbols onto messy everyday English words. When we say "If it rains, the streets get wet," we mean there is a genuine connection or reason linking rain to wetness—not merely that "it isn’t raining" happens to be a fact in the universe.',
          deepInsight:
            'Strawson critiques truth-functional reductionism by arguing that ordinary indicative "if" requires a non-truth-functional ground or inferential link between antecedent and consequent. Treating "if" as the material conditional (A ⊃ B) collapses crucial semantic distinctions and generates the paradoxes of material implication.',
          simpleTakeawayHi:
            'P. F. Strawson समझाते हैं कि आम बोलचाल के messy और लचीले शब्दों पर courtroom जैसी सख्त logic symbols थोपना गलत है। जब हम कहते हैं "अगर बारिश होगी, तो सड़कें गीली होंगी," तो हमारा मतलब होता है कि बारिश और गीलेपन के बीच कोई असली reason या connection है—न कि बस यह कि "अभी बारिश नहीं हो रही" है।',
          deepInsightHi:
            'Strawson truth-functional reductionism की आलोचना करते हुए दिखाते हैं कि आम indicative "if" में antecedent और consequent के बीच एक non-truth-functional ground या inferential link जरूरी होता है। "If" को material conditional (A ⊃ B) मान लेने से ज़रूरी semantic फर्क मिट जाते हैं और paradoxes of material implication पैदा होते हैं।',
        },
        {
          citation: 'Grice, H. P. (1989). Logic and Conversation & Indicative Conditionals (Studies in the Way of Words).',
          simpleTakeaway:
            'Paul Grice defends textbook logic using conversational etiquette! Suppose I know my keys are in my pocket, yet I tell you, "If my keys aren’t in my pocket, they’re on Mars." Technically true, says Grice—just terribly misleading, because helpful speakers shouldn’t give weaker, confusing hints when they already know the stronger direct truth.',
          deepInsight:
            'Grice separates semantic truth-conditions (identifying "if" with A ⊃ B) from pragmatic conversational implicature governed by the Cooperative Principle and Maxim of Quantity. His "Indirectness Condition" explains why asserting "If A, B" implicates non-truth-functional evidence connecting A and B without changing the underlying truth-table semantics.',
          simpleTakeawayHi:
            'Paul Grice बातचीत के नियमों (conversational etiquette) से textbook logic का बचाव करते हैं! मान लीजिए मुझे पता है कि मेरी चाबियां जेब में हैं, फिर भी मैं कहूं "अगर मेरी चाबियां जेब में नहीं हैं, तो वे मंगल ग्रह पर हैं"—Grice के मुताबिक यह technically सच है, लेकिन गुमराह करने वाला है। मददगार इंसान जब सीधा सच जानता है, तो वह कमजोर और उलझाने वाला hint नहीं देता।',
          deepInsightHi:
            'Grice semantic truth-conditions (जहां "if" का अर्थ A ⊃ B है) को pragmatic conversational implicature से अलग करते हैं, जो Cooperative Principle और Maxim of Quantity से चलते हैं। उनकी "Indirectness Condition" बताती है कि "If A, B" बोलने से A और B को जोड़ने वाले non-truth-functional evidence का संकेत मिलता है, बिना मूल truth-table semantics को बदले।',
        },
        {
          citation: 'Clark, M. (1971). Ifs and Hooks.',
          simpleTakeaway:
            'Wait—can Grice’s politeness rules really rescue the textbook "hook" symbol (A ⊃ B)? Michael Clark argues no! Even when a speaker follows every rule of honesty and helpfulness, calling "If Germany wins the World Cup, the sun will vanish" true just because Germany lost still clashes deeply with what English speakers actually mean.',
          deepInsight:
            'Clark challenges Grice’s pragmatic rescue of the material conditional by testing embedded contexts, negations, and unasserted beliefs. He shows that speakers reject paradoxical material conditionals as genuinely false—not merely conversationally odd—even in private thought where Cooperative-Principle maxims of assertion do not apply.',
          simpleTakeawayHi:
            'क्या Grice की बातचीत की शालीनता वाले rules सचमुच textbook के "hook" symbol (A ⊃ B) को बचा सकते हैं? Michael Clark कहते हैं—नहीं! अगर जर्मनी World Cup हार गया हो, तो "अगर जर्मनी World Cup जीतेगा, तो सूरज गायब हो जाएगा" को सच मान लेना आम English speakers की समझ से सीधी टक्कर खाता है, चाहे बोलने वाला कितना भी ईमानदार और मददगार क्यों न हो।',
          deepInsightHi:
            'Clark Grice के pragmatic बचाव को embedded contexts, negations और अनबोले beliefs पर परखकर चुनौती देते हैं। वे दिखाते हैं कि लोग paradoxical material conditionals को सिर्फ बातचीत में अजीब नहीं मानते, बल्कि मन ही मन सचमुच झूठा मानते हैं—जहां Cooperative-Principle के assertion maxims लागू ही नहीं होते।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'The Truth-Functional Account (A ⊃ B) and Ordinary Usage',
          tier: 'Basic',
          simpleBasicsHi:
            'Truth-functional account के मुताबिक आम वाक्य "If A, then B" की truth-conditions बिल्कुल classical material conditional A ⊃ B (यानी ¬(A ∧ ¬B) या ¬A ∨ B) जैसी होती हैं। आसान शब्दों में, यह सिर्फ एक ही हाल में झूठा (false) होता है जब A सच हो और B झूठा—बाकी तीनों combinations में यह सच (true) माना जाता है। इससे logic काफी आसान हो जाता है, क्योंकि सिर्फ A और B के सच-झूठ से पूरे वाक्य का सच-झूठ तय हो जाता है।',
          simpleDeepHi:
            'P. F. Strawson की किताब Introduction to Logical Theory (1952) में truth-functional constants (¬, ∧, ∨, ⊃) की तुलना रोज़मर्रा के शब्दों (not, and, or, if... then...) से की गई है। Strawson मानते हैं कि "If A, then B" बोलने वाला यह मानता है कि अगर A सच है तो B झूठा नहीं हो सकता, लेकिन वे तर्क देते हैं कि जब A झूठा हो या दोनों के बीच कोई कारण-संबंध न हो, तो A ⊃ B की truth-table हमारी आम समझ से टकराती है।',
          layer1_whatIsIt:
            'On the truth-functional account of conditionals, an indicative sentence “If A, then B” has the exact same truth-conditions as the classical material conditional A ⊃ B (equivalently ¬(A ∧ ¬B) or ¬A ∨ B). It is false when A is true and B is false, and true in the remaining three truth-value combinations.',
          layer2_whyItMattersAndAnalogy:
            'Truth-functionality makes logic extraordinarily tractable: just as the truth of “A ∧ B” is completely determined by the truth-values of A and B, knowing the truth-values of antecedent and consequent would automatically settle the conditional. Think of A ⊃ B as a minimum legal compliance check (“No case where A is on and B is off”): if the alarm switch A is off, the rule “no A without B” is trivially unbroken.',
          layer3_deepMechanism:
            'In P. F. Strawson’s Introduction to Logical Theory (1952, pp. 78–90), the truth-functional constants (¬, ∧, ∨, ⊃) are systematically compared with their ordinary-language counterparts (“not”, “and”, “or”, “if... then...”). Strawson grants that asserting “If A, then B” commits the speaker to ruling out A ∧ ¬B—which matches the sole falsity row of A ⊃ B. However, he argues that ordinary uses of “if” carry further preconditions: typically, the speaker does not already know A to be false or B to be true, and relies on a non-accidental ground or connection (causal, inferential, or rule-governed) linking A to B. M. Clark (1971, “Ifs and hooks”) scrutinizes this ordinary-language orthodoxy, distinguishing variable or lawlike conditionals from non-variable factual conditionals and defending the coherence of truth-functional evaluation in factual contexts where no extra modal connection is demanded.',
          layer4_dialecticalObjections:
            'Strawson’s critique initiates the central anti-materialist tradition: if A ⊃ B were the full meaning of “if”, knowing ¬A would entitle us to assert “If A, then B”, whereas in ordinary speech discovering ¬A often renders an indicative conditional inappropriate or shifts us to a counterfactual. Conversely, defenders of the hook—first Clark (1971) on factual conditionals and later Grice (1989) via pragmatics—warn against confusing conditions for appropriate utterance or epistemic grounding with semantic truth-conditions.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Do not claim Strawson says “If A, then B” can be true when A is true and B is false. Strawson agrees that A ∧ ¬B falsifies “If A, then B”; his disagreement concerns the other three rows—specifically whether ¬A or B alone suffices for the truth of an ordinary conditional, and whether truth-value gaps or inappropriateness arise when no connection holds between A and B.',
          primarySource:
            'Strawson, P. F. (1952), Introduction to Logical Theory, pp. 78–90; Clark, M. (1971), “Ifs and hooks”, Analysis 32(2), 33–39.',
          recallAnchor:
            'Hook A ⊃ B = ¬(A ∧ ¬B): agrees on falsity (T/F → F), clashes with ordinary intuition on ¬A and B rows.'
        },
        {
          id: 'u1_c2',
          name: 'Paradoxes of Material Implication and “Ifs and Hooks”',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Paradoxes of material implication वे अजीब नतीजे हैं जो A ⊃ B की truth-table से तो सही निकलते हैं, लेकिन आम भाषा में बिल्कुल बेतुके लगते हैं—जैसे सिर्फ ¬A से (या सिर्फ B से) "If A, then B" निकाल लेना। मान लीजिए डॉक्टर कहे, "क्योंकि मरीज़ ने ज़हर नहीं खाया (¬A), इसलिए अगर उसने ज़हर खाया तो वह गायब हो गई (A ⊃ B)"—तो हर कोई इस तर्क को गलत कहेगा। यही अजीब नतीजे conditionals के हर नए सिद्धांत को जन्म देते हैं।',
          simpleDeepHi:
            'A ⊃ B ≡ ¬A ∨ B से चार मुख्य anomalies निकलती हैं: (1) False antecedent: ¬A ⊢ A ⊃ B; (2) True consequent: B ⊢ A ⊃ B; (3) Disjunction-to-conditional: ¬A ∨ B ⊢ A ⊃ B; और (4) Negated conditional equivalence: ¬(A ⊃ B) ⊢ A ∧ ¬B। Michael Clark दिखाते हैं कि यह दिक्कत केवल बोलने की नहीं, बल्कि सोच और negation में भी दिखती है, क्योंकि जब ¬A सच हो तो A ⊃ B और A ⊃ ¬B दोनों एक साथ सच हो जाते हैं।',
          layer1_whatIsIt:
            'The paradoxes of material implication are classically valid inferences involving A ⊃ B that sound absurd or invalid when translated into ordinary English “If A, then B” sentences—most famously, inferring “If A, then B” solely from ¬A, or solely from B.',
          layer2_whyItMattersAndAnalogy:
            'If a doctor says, “Since the patient didn’t take the poison (¬A), it follows that if she took the poison, she turned invisible (A ⊃ B),” everyone rejects the reasoning. The paradoxes are the primary empirical data driving every rival theory of conditionals—pragmatic, possible-world, and suppositional alike.',
          layer3_deepMechanism:
            'Four canonical anomalies arise from A ⊃ B ≡ ¬A ∨ B: (1) False antecedent: ¬A ⊢ A ⊃ B; (2) True consequent: B ⊢ A ⊃ B; (3) Disjunction-to-conditional: ¬A ∨ B ⊢ A ⊃ B; (4) Negated conditional equivalence: ¬(A ⊃ B) ⊢ A ∧ ¬B. Why do these trouble natural language? Take (4): if someone says “It is not the case that if you strike the match, it will light,” they normally mean striking the match does not ensure lighting—not that you definitely struck the match and it failed to light! In “Ifs and hooks” (1971), Michael Clark examines standard anti-hook arguments resting on negated conditionals, true-consequent cases, and false-antecedent cases, arguing that for singular factual conditionals the ordinary-language reluctance to assign truth does not automatically refute truth-functional semantics once epistemic uncertainty and conversational context are separated from truth-value.',
          layer4_dialecticalObjections:
            'Anti-materialists object that paradoxes cannot all be dismissed as isolated conversational quirks: negated conditionals, antecedent strengthening (A ⊃ B ⊢ (A ∧ C) ⊃ B), and contraposition failures appear systematically inside valid and invalid patterns of ordinary reasoning. Moreover, when two speakers disagree over “If A, then B” and “If A, then ¬B”, the material account implies that whenever A is false, both speakers said something true—an uncomfortable result for truth-functionalists.',
          layer5_expertFrontierAndTrap:
            'Subtle distinction: The “paradoxes of material implication” are NOT logical contradictions inside classical logic; they are semantically valid classical theorems (¬A ⊨ A ⊃ B and B ⊨ A ⊃ B) that clash with natural-language inferential intuition. Also remember that ¬(A ⊃ B) ⊢ A ∧ ¬B implies that denying a material conditional entails affirming its antecedent A—a key diagnostic test in Unit 1 and Unit 4.',
          primarySource:
            'Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39; Grice (1989), pp. 58–85.',
          recallAnchor:
            'Four material anomalies: ¬A ⊢ A ⊃ B, B ⊢ A ⊃ B, ¬(A ⊃ B) ⊢ A ∧ ¬B, and joint truth of A ⊃ B and A ⊃ ¬B when ¬A.'
        },
        {
          id: 'u1_c3',
          name: 'Gricean Conversational Implicature and the Indirectness Condition',
          tier: 'Advanced',
          simpleBasicsHi:
            'H. P. Grice (1989) truth-functional "if" को बचाने के लिए शब्द के literal मतलब (semantics) और बातचीत के असर (pragmatics) को अलग कर देते हैं। मान लीजिए आपने Priya को library में जाते देखा है, फिर भी आप कहें "वो या तो library में है या café में"—आपका वाक्य technically सच है, पर गुमराह करने वाला है क्योंकि आपने पूरी बात छिपाई। इसी तरह, जब कोई सिर्फ ¬A जानकर "If A, B" बोलता है, तो वाक्य सच होते हुए भी बातचीत के नियम तोड़ता है।',
          simpleDeepHi:
            'Grice के Cooperative Principle में चार maxims हैं—Quantity, Quality, Relation और Manner। "Indicative conditionals" में वे Indirectness Condition जोड़ते हैं: "If A, B" बोलना तभी सही (assertible) है जब speaker के पास सीधे ¬A या B बोलने का पक्का आधार न हो और A से B को जोड़ने वाला कोई non-truth-functional ground हो। चूंकि यह conversational implicature cancellable और non-detachable होती है, इसलिए literal अर्थ A ⊃ B ही रहता है।',
          layer1_whatIsIt:
            'H. P. Grice defends the truth-functional meaning of “if” by separating what a conditional literally says (A ⊃ B) from what uttering it conversationally implicates under rational rules of communication (most notably, that the speaker lacks sufficient grounds to assert ¬A or B outright and has a non-truth-functional ground connecting A to B).',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone asks where Priya is and you reply, “Either she is in the library or she is in the café,” when you actually watched her walk into the library. Your disjunction is literally true, yet misleading because you withheld stronger, equally concise information. Grice treats paradoxical material conditionals in the exact same way: literally true, pragmatically defective.',
          layer3_deepMechanism:
            'In “Logic and conversation” (Grice 1989, pp. 22–40), Grice formulates the Cooperative Principle and four maxims: Quantity (be as informative as required), Quality (be truthful and have adequate evidence), Relation (be relevant), and Manner (be perspicuous). In “Indicative conditionals” (Grice 1989, pp. 58–85), he applies this apparatus to A ⊃ B: Step 1 (Quantity + Quality): A speaker who already knows ¬A or knows B can make a stronger, more informative statement (“¬A” or “B”) using fewer or no more words; asserting “If A, then B” instead violates Quantity and misleads the hearer into thinking the speaker does not know whether A or B holds. Step 2 (Indirectness Condition): Because a speaker normally cannot rule out A ∧ ¬B without knowing ¬A or B unless they possess some non-truth-functional inferential bridge from A to B, uttering “If A, then B” conversationally implicates the existence of such a non-truth-functional ground (the Indirectness Condition). Step 3 (Tests): Unlike semantic entailments, conversational implicatures are cancellable (“If the key is in the box, it’s in the garden—though in fact I know it isn’t in the box”) and non-detachable (any logically equivalent way of saying ¬A ∨ B carries similar Quantity pressure).',
          layer4_dialecticalObjections:
            'Grice’s pragmatic defense faces two sharp objections (which motivate Units 2 and 4). First, Frank Jackson (1979) objects that the unassertibility of “If the sun explodes tomorrow, I’ll win the lottery” does NOT disappear even if you try to cancel it, and that conditional assertion tracks Pr(B | A) rather than Pr(A ⊃ B). Second, if “or” and “if... then...” had the same truth-conditions as ¬A ∨ B, it remains puzzling why negations of conditionals behave completely differently from negations of disjunctions.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Do NOT collapse Grice’s “Indirectness Condition” into a semantic truth-condition. For Grice, the non-truth-functional ground (from A to B) is conversationally implicated, NOT part of what is said. If the speaker turns out to have no such ground—say, because ¬A simply happened to be true—the conditional sentence is still semantically true on Grice’s view, though pragmatically unwarranted or misleading.',
          primarySource:
            'Grice, H. P. (1989), “Logic and conversation” (pp. 22–40) and “Indicative conditionals” (pp. 58–85), Studies in the Way of Words.',
          recallAnchor:
            'Grice splits Semantics (what is said = A ⊃ B) from Pragmatics (Quantity + Indirectness Condition; cancellable & non-detachable).'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Strawson’s Non-Truth-Functional Critique of the Hook',
          proponent: 'P. F. Strawson',
          sourceWork: 'Introduction to Logical Theory (1952), pp. 78–90',
          premises: [
            'P1: If ordinary “If A, then B” were synonymous with the truth-functional hook A ⊃ B, then establishing ¬A alone or B alone would be sufficient to establish the truth of “If A, then B”.',
            'P2: In primary ordinary-language usage, speakers refuse to accept “If A, then B” as established merely because ¬A or B holds; they require a grounding connection (causal, logical, or rule-based) whereby A would provide a reason for B.',
            'P3: When A is known to be false, speakers do not evaluate the indicative conditional as trivially true, but either withhold endorsement or shift to a counterfactual construction.'
          ],
          bridgeRule:
            'Difference in truth-evaluative and grounding criteria between expressions entails non-identity of logical meaning (Leibniz-style semantic divergence).',
          conclusion:
            'Therefore, the ordinary indicative “if... then...” is not identical in meaning to the truth-functional material conditional A ⊃ B.',
          classicObjection:
            'Grice (1989) and Clark (1971) reply that Strawson mistakes conditions of warranted utterance or conversational appropriateness for semantic truth-conditions: we refuse to utter “If A, then B” upon knowing ¬A not because it is false, but because asserting the weaker conditional when one knows ¬A violates conversational norms of informativeness.',
          counterReply:
            'Anti-materialists rejoin that even in silent belief or private evaluation—where no hearer is being misled—a rational agent does not assign high credibility to “If it rains, the match will be held” merely upon becoming certain it will not rain.',
          simpleSummaryHi:
            'Strawson का तर्क है कि अगर आम बोलचाल का ’If A, then B’ सिर्फ truth-functional hook (A ⊃ B) के बराबर होता, तो सिर्फ ¬A या सिर्फ B के सच होने से ही पूरा conditional साबित मान लिया जाता। लेकिन असल जीवन में लोग ¬A जानकर ’If A, then B’ को यूं ही सच नहीं मान लेते, बल्कि A और B के बीच कोई जोड़ने वाला आधार (grounding connection) चाहते हैं या subjunctive में चले जाते हैं। Grice (1989) और Clark (1971) कहते हैं कि Strawson बोलने की उपयुक्तता को semantic truth-conditions समझ रहे हैं, पर anti-materialists जवाब देते हैं कि अकेले मन में सोचते वक्त भी कोई समझदार व्यक्ति सिर्फ ¬A जानकर ’If A, then B’ पर पूरा भरोसा नहीं करता।',
        },
        {
          id: 'u1_a2',
          title: 'Grice’s Maxim-of-Quantity Rescue of A ⊃ B',
          proponent: 'H. P. Grice',
          sourceWork: 'Studies in the Way of Words (1989), pp. 22–40 & 58–85',
          premises: [
            'P1: Assume indicative “If A, then B” has the semantic truth-conditions of the material conditional A ⊃ B (i.e. ¬A ∨ B).',
            'P2: Under the Cooperative Principle, the Maxim of Quantity requires a speaker to make their contribution as informative as is required for the current purposes of the exchange.',
            'P3: Both ¬A and B are strictly more informative (logically stronger) than A ⊃ B, yet require no greater linguistic effort to assert.',
            'P4: Therefore, asserting A ⊃ B when one has adequate evidence for ¬A or for B violates Quantity (and invites the hearer to infer the speaker lacks truth-functional grounds for either ¬A or B, possessing instead an indirect, non-truth-functional ground).'
          ],
          bridgeRule:
            'Systematic violation of conversational maxims generates conversational implicatures that explain utterance oddity without altering literal truth-conditions.',
          conclusion:
            'The apparent absurdity of asserting “If A, then B” solely on the basis of ¬A or B is a cancellable conversational implicature, leaving the material-conditional semantics intact.',
          classicObjection:
            'Frank Jackson (1979) objects that Grice’s implicature fails the cancellability test: one cannot make “If the sun explodes tomorrow, I will be happy” felicitous simply by adding “...and I say this solely because the sun won’t explode.” Furthermore, Grice cannot explain why “If A, then B” is unassertible when A is merely improbable rather than known false.',
          counterReply:
            'Neo-Griceans (including later defenders like Rieger 2006) contend that Quantity and epistemic-strength norms still constrain conditional assertion under uncertainty, or that some apparent failure of cancellation reflects conflicting conversational pressures rather than semantic falsehood.',
          simpleSummaryHi:
            'Grice material conditional (A ⊃ B, यानी ¬A ∨ B) को बचाने के लिए Cooperative Principle और Maxim of Quantity का इस्तेमाल करते हैं। चूंकि ¬A और B दोनों A ⊃ B से ज्यादा जानकारी देने वाले (logically stronger) हैं और बोलने में भी छोटे हैं, इसलिए जब आपको ¬A या B पता हो तब कमजोर A ⊃ B बोलना Maxim of Quantity तोड़ता है और सुनने वाले को गुमराह करता है। इससे यह साफ होता है कि ऐसे वाक्य का अजीब लगना एक cancellable conversational implicature है, जबकि literal truth-condition A ⊃ B ही रहता है; Frank Jackson (1979) इस पर आपत्ति उठाते हैं कि यह implicature cancel नहीं होता, जबकि Neo-Griceans (जैसे Rieger 2006) कहते हैं कि Quantity और epistemic नियम फिर भी conditional assertion को नियंत्रित करते हैं।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Material Conditional (Hook)',
          transliteration: 'A ⊃ B',
          tradition: 'Classical Propositional Logic / Analytic Philosophy',
          literalMeaning: 'Truth-functional horseshoe connective',
          technicalMeaning:
            'The binary truth-function false if and only if A is true and B is false; equivalent to ¬A ∨ B and ¬(A ∧ ¬B).',
          simpleMeaningHi:
            'Material Conditional (Hook, A ⊃ B) वह truth-functional संयोजक है जो केवल तभी गलत होता है जब A सच हो और B गलत हो; यह ¬A ∨ B और ¬(A ∧ ¬B) के बिल्कुल बराबर है और Strict या Variably Strict Conditional से अलग है।',
          contrastTerm: 'Strict Implication / Variably Strict Conditional',
          sourceAnchor: 'Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39'
        },
        {
          term: 'Paradoxes of Material Implication',
          tradition: 'Philosophical Logic',
          literalMeaning: 'Counterintuitive validities of ⊃',
          technicalMeaning:
            'Classical entailments such as ¬A ⊢ A ⊃ B and B ⊢ A ⊃ B that are semantically valid for ⊃ yet rejected in ordinary indicative reasoning.',
          simpleMeaningHi:
            'Paradoxes of Material Implication classical logic की वे valid नियम-कड़ियाँ हैं (जैसे ¬A ⊢ A ⊃ B और B ⊢ A ⊃ B) जो ⊃ के लिए तो सच हैं, पर आम indicative बोलचाल में बेहद अटपटी लगती हैं; Grice इन्हें सिर्फ conversational oddity मानते हैं।',
          contrastTerm: 'Conversational Oddity (Grice)',
          sourceAnchor: 'Strawson (1952), pp. 78–90; Grice (1989), pp. 58–85'
        },
        {
          term: 'Conversational Implicature',
          tradition: 'Gricean Pragmatics',
          literalMeaning: 'Content implied by saying, not what is said',
          technicalMeaning:
            'Non-truth-conditional meaning inferred from a speaker’s observance or exploitation of the Cooperative Principle and conversational maxims; characteristically cancellable and calculable.',
          simpleMeaningHi:
            'Conversational Implicature वह अतिरिक्त अर्थ है जो किसी वाक्य के सीधे शब्दों (’what is said’) से नहीं, बल्कि Cooperative Principle और बातचीत के नियमों से निकलता है; इसकी खास पहचान यह है कि यह cancellable और calculable होता है।',
          contrastTerm: 'What Is Said / Conventional Implicature',
          sourceAnchor: 'Grice (1989), pp. 22–40'
        },
        {
          term: 'Indirectness Condition',
          tradition: 'Gricean Theory of Conditionals',
          literalMeaning: 'Non-truth-functional ground linking A and B',
          technicalMeaning:
            'Grice’s requirement that asserting “If A, then B” conversationally implicates that the speaker has a non-truth-functional basis (inferential or causal) for ruling out A ∧ ¬B without independently knowing ¬A or B.',
          simpleMeaningHi:
            'Indirectness Condition Grice की यह शर्त है कि ’If A, then B’ बोलने से यह implication निकलता है कि वक्ता के पास ¬A या B का सीधा सबूत नहीं है, बल्कि A और B के बीच कोई गैर-truth-functional (तार्किक या कारण-कार्य) रिश्ता है।',
          contrastTerm: 'Direct Truth-Functional Grounds (¬A or B)',
          sourceAnchor: 'Grice (1989), pp. 58–85'
        }
      ]
    },
    {
      unitNumber: 2,
      unitTitle: 'Asserting Conditionals',
      whatThisUnitCovers:
        'Traces the debate over whether pairing material truth-conditions with a tailored theory of conditional assertion can save the original truth-functional account: Frank Jackson’s conventional-implicature and robustness theory (1979), K. A. Appiah’s critique of Jackson on the material conditional (1984), and Adam Rieger’s “simple theory of conditionals” (2006).',
      simpleIntro:
        'Grice tried saving the simple textbook "if" by blaming conversation rules—yet critics kept finding cases where Grice’s rules didn’t explain why we reject weird conditionals. Frank Jackson stepped in with a fresh upgrade: maybe an "if" sentence keeps the simple textbook truth-table, EXCEPT you are only entitled to assert "If A, then B" when B stays likely even after imagining A is true (what logicians call high conditional probability, P(B given A)). That explains why "If the sun explodes, then grass is green" feels silly to say—even if both parts are true, they aren’t connected! In this unit, Kwame Anthony Appiah challenges Jackson’s fix, while Adam Rieger tries a simpler rescue.',
      simpleIntroHi:
        'Grice ने बातचीत के नियमों से "If A, B" को बचाने की कोशिश की, लेकिन आलोचकों ने कई ऐसे मामले दिखाए जहां Grice के नियम काम नहीं करते। तब Frank Jackson एक नया सुधार लाए: मान लीजिए कि "if" वाक्य की truth-table वही पुरानी textbook वाली (A ⊃ B) है, लेकिन आप "If A, then B" तभी बोल सकते हैं जब A को मान लेने के बाद भी B के होने की probability ज्यादा रहे—जिसे conditional probability P(B | A) कहते हैं। यही बताता है कि "अगर सूरज फट गया, तो घास हरी है" बोलना क्यों अजीब लगता है, भले ही दोनों हिस्से अलग-अलग सच हों। इस unit में Kwame Anthony Appiah Jackson के इस समाधान पर सवाल उठाते हैं, जबकि Adam Rieger पुरानी theory को और सरल तरीके से बचाने की कोशिश करते हैं।',
      readingGuides: [
        {
          citation: 'Jackson, F. (1979). On Assertion and Indicative Conditionals.',
          simpleTakeaway:
            'Why can’t I say "If I win the lottery, I’ll stay broke" even if I’m 99% sure I’ll lose and stay broke? Frank Jackson says asserting "If A, B" signals something extra: even if A surprises you and turns out true, you’d still bet on B. Technically, the conditional must remain robust when you learn A.',
          deepInsight:
            'Jackson keeps material truth-conditions (A ⊃ B) while replacing Grice’s Quantity story with a conventional assertibility condition: P(B | A) must be high (Adams’ Thesis), guaranteeing "robustness" of P(A ⊃ B) with respect to learning A. This explains why low P(B | A) ruins assertibility even when P(A ⊃ B) is near 1.',
          simpleTakeawayHi:
            'मैं यह क्यों नहीं कह सकता कि "अगर मैं lottery जीत गया, तो मैं कंगाल ही रहूंगा," भले ही मुझे 99% यकीन हो कि मैं हारूंगा और कंगाल ही रहूंगा? Frank Jackson बताते हैं कि "If A, B" बोलने के लिए सिर्फ P(A ⊃ B) का ज्यादा होना काफी नहीं, बल्कि A सच निकल आने पर भी आपकी दांव लगाने की हिम्मत यानी robustness बनी रहनी चाहिए।',
          deepInsightHi:
            'Jackson material truth-conditions (A ⊃ B) को बचाए रखते हुए Grice की Quantity वाली कहानी की जगह एक conventional assertibility condition रखते हैं: P(B | A) का ऊंचा होना (Adams’ Thesis), जो A को जानने के बाद भी P(A ⊃ B) की robustness सुनिश्चित करता है। इससे साफ होता है कि P(A ⊃ B) के 1 के करीब होने पर भी कम P(B | A) वाक्य को बोलने लायक क्यों नहीं छोड़ता।',
        },
        {
          citation: 'Appiah, K. (1984). Jackson on the Material Conditional.',
          simpleTakeaway:
            'Kwame Anthony Appiah spots a snag in Jackson’s clever compromise. If "If A, B" really just meant the textbook truth-table, then believing "If A, B" should match how likely that truth-table is to be true—yet our minds simply don’t judge "if" statements that way! Appiah shows Jackson’s assertibility rule pulls apart from the truth-table he claims to defend.',
          deepInsight:
            'Appiah presses Lewis’s Triviality-style and probabilistic tensions against Jackson: separating truth-conditions (which make P(A ⊃ B) high whenever P(¬A) is high) from assertibility conditions (requiring high P(B | A)) leaves unexplained why internal belief—and not merely public speech—tracks conditional probability rather than material truth.',
          simpleTakeawayHi:
            'Kwame Anthony Appiah Jackson के इस चतुर समझौते में एक बड़ी खामी पकड़ते हैं। अगर "If A, B" का असली मतलब सचमुच textbook की truth-table होता, तो उस वाक्य पर हमारा भरोसा (belief) भी उस truth-table की probability के हिसाब से चलता—पर हमारा दिमाग कभी ऐसे काम नहीं करता! Appiah दिखाते हैं कि Jackson का assertibility rule उनकी अपनी मानी हुई truth-table से बिल्कुल अलग दिशा में जाता है।',
          deepInsightHi:
            'Appiah Jackson के खिलाफ Lewis के Triviality-जैसे और probabilistic तनाव सामने रखते हैं: truth-conditions (जहां P(¬A) बड़ा होने पर P(A ⊃ B) खुद बढ़ जाता है) को assertibility conditions (जहां उच्च P(B | A) चाहिए) से अलग करने पर यह रहस्य अनसुलझा रह जाता है कि निजी सोच और belief भी material truth के बजाय conditional probability को ही क्यों पकड़ते हैं।',
        },
        {
          citation: 'Rieger, A. (2006). A Simple Theory of Conditionals.',
          simpleTakeaway:
            'After seeing so many fancy theories trip over themselves, Adam Rieger asks: what if we keep things clean and simple? He argues a few small tweaks to how we think about falsity and relevance can save the classic material account from paradoxes without needing exotic possible worlds or giving up truth altogether.',
          deepInsight:
            'Rieger defends a rehabilitated material/simple conditional theory against both Stalnaker’s possible-worlds semantics and Edgington’s non-factualism, analyzing how relevance expectations, falsity intuitions when antecedents fail, and truth-value judgments interact in ordinary reasoning without sacrificing classical truth-functional elegance or compositionality.',
          simpleTakeawayHi:
            'इतनी सारी जटिल theories को आपस में उलझते देख Adam Rieger पूछते हैं: क्यों न चीजों को साफ और सरल रखा जाए? वे तर्क देते हैं कि अगर हम falsity और relevance की अपनी कुछ आम आदतों को ठीक से समझ लें, तो बिना exotic possible worlds या सच-झूठ छोड़े ही classic material account को paradoxes से बचाया जा सकता है।',
          deepInsightHi:
            'Rieger Stalnaker के possible-worlds semantics और Edgington के non-factualism दोनों के मुकाबले एक सुधरा हुआ simple material theory पेश करते हैं। वे दिखाते हैं कि relevance की उम्मीदें, झूठे antecedent पर falsity का अहसास, और truth-value judgments बिना classical truth-functional compositionality खोए भी समझाए जा सकते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Jackson’s Assertibility Theory, Conditional Probability, and Robustness',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Frank Jackson (1979) Equivalence Thesis—कि "If P, then Q" की truth-conditions P ⊃ Q जैसी ही हैं—को एक नए नियम से बचाते हैं। उदाहरण के लिए, "अगर जुलाई में दिल्ली में बर्फ पड़ी, तो मैच खेला जाएगा" में जुलाई में बर्फ पड़ने की संभावना लगभग शून्य है, इसलिए Pr(P ⊃ Q) करीब 1 है—पर आप यह वाक्य तब तक नहीं बोल सकते जब तक बर्फ पड़ने की हालत में भी मैच होने की conditional probability Pr(Q | P) ज्यादा न हो। इसी टिके रहने को वे robustness कहते हैं।',
          simpleDeepHi:
            'Jackson (1979) का तर्क तीन कदमों में चलता है: पहले वे दिखाते हैं कि Grice की conversational implicature cancel हो सकती है, जबकि कम Pr(Q | P) वाले वाक्य की गड़बड़ी cancel नहीं होती—इसलिए यह conventional rule है। दूसरे, assertibility Pr(P ⊃ Q) पर नहीं बल्कि P मानने पर उसकी robustness यानी Pr(P ⊃ Q | P) = Pr(Q | P) पर टिकती है। तीसरे, इस तरह material truth-conditions और Adams’ Thesis एक साथ बैठ जाते हैं।',
          layer1_whatIsIt:
            'Frank Jackson (1979) defends the Equivalence Thesis—that indicative “If P, then Q” has the truth-conditions of P ⊃ Q—by proposing that its assertibility is governed not by Pr(P ⊃ Q), nor by Gricean conversational implicature, but by a conventional rule requiring high conditional probability Pr(Q | P), explained as the robustness of P ⊃ Q with respect to P.',
          layer2_whyItMattersAndAnalogy:
            'Consider “If it snows in Delhi in July, the match will be played.” Since snow in Delhi in July is nearly impossible (Pr(P) ≈ 0), Pr(P ⊃ Q) = Pr(¬P ∨ Q) is close to 1! Yet you cannot sensibly assert that conditional unless you still expect the match to be played even if snow miraculously arrived. Assertibility demands resilience under supposition—what Jackson calls robustness.',
          layer3_deepMechanism:
            'Jackson’s 1979 argument moves in three steps: Step 1 (Critique of Grice): Conversational implicatures can be explicitly cancelled, whereas the impropriety of asserting “If P, then Q” when Pr(P) is tiny and Pr(Q | P) is low cannot be cancelled away; therefore, the constraint must be conventional (built into the linguistic convention of using “if”). Step 2 (Adams’s Assertibility Rule): An indicative conditional “If P, then Q” is assertible to the extent that the speaker’s conditional probability Pr(Q | P) is high. Step 3 (Robustness Bridge): How can a sentence whose truth-condition is P ⊃ Q conventionally demand high Pr(Q | P)? Because asserting P ⊃ Q via “If P, then Q” conventionally signals that one’s high degree of belief in P ⊃ Q is robust with respect to P—meaning that learning P would not destroy one’s belief in P ⊃ Q. Mathematically, Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P). Thus, robustness with respect to P automatically equals high conditional probability Pr(Q | P), explaining why we do not assert “If P, then Q” solely because ¬P is likely, even though P ⊃ Q remains its truth-condition.',
          layer4_dialecticalObjections:
            'Appiah (1984) and Edgington (1986) challenge the plausibility of this split: if speakers’ credence, assertion, acceptance, and rejection of “If P, then Q” ALWAYS track Pr(Q | P) and NEVER track Pr(P ⊃ Q) when they diverge, what explanatory work is the material proposition P ⊃ Q still doing? Moreover, robustness fails to explain negated or embedded conditionals where no assertion of the conditional takes place.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Do NOT confuse Jackson (1979) with Adams or Edgington! Adams and Edgington reject truth-conditions for indicative conditionals altogether, whereas Jackson keeps the classical Equivalence Thesis (truth-condition = P ⊃ Q) and treats the Pr(Q | P) rule as a conventional condition on assertion (conventional implicature), not truth.',
          primarySource:
            'Jackson, F. (1979), “On assertion and indicative conditionals”, Philosophical Review 88(4), 565–589.',
          recallAnchor:
            'Jackson: Truth = P ⊃ Q; Assertibility = robustness of P ⊃ Q under P, i.e. Pr(P ⊃ Q | P) = Pr(Q | P).'
        },
        {
          id: 'u2_c2',
          name: 'Appiah’s Critique of Jackson on the Material Conditional',
          tier: 'Advanced',
          simpleBasicsHi:
            'K. A. Appiah (1984) Jackson के इस दोहरे मॉडल की कड़ी आलोचना करते हैं। मान लीजिए कोई कहे कि एक thermometer असल में हवा का pressure मापता है, बस एक rule है कि उसे तभी पढ़ना है जब वह कमरे के temperature से मेल खाए—तो आप कहेंगे कि pressure वाली बात तो बेकार की सजावट बन गई! Appiah के मुताबिक, Jackson के मॉडल में भी material truth-conditions (A ⊃ B) दिमाग के किसी काम की नहीं रह जातीं।',
          simpleDeepHi:
            'Appiah तीन मोर्चों पर हमला करते हैं: (1) Semantic–epistemic disconnect—वाक्य में विश्वास की डिग्री Pr(A ⊃ B) और उसे बोलने या स्वीकारने की डिग्री Pr(B | A) अलग-अलग हो जाती हैं; (2) Private thought—मन में हम बिना कुछ बोले ही paradoxes को खारिज करते हैं, जहां conventional assertion rules लागू नहीं होते; और (3) Probability के नियमों के साथ तनाव, जो दिखाता है कि material truth-condition सिर्फ नाम मात्र की रह जाती है।',
          layer1_whatIsIt:
            'In “Jackson on the material conditional” (1984), K. A. Appiah challenges Jackson’s effort to salvage the Equivalence Thesis (that “If A, then B” has material truth-conditions A ⊃ B) by bolting on a conventional-implicature condition of robustness.',
          layer2_whyItMattersAndAnalogy:
            'Imagine claiming that a thermometer literally measures air pressure, while adding a “conventional rule” that you are only allowed to read it aloud when it matches the room temperature. At some point, the supposed literal content looks epiphenomenal—doing no real semantic or psychological work compared to what speakers actually track.',
          layer3_deepMechanism:
            'Appiah presses Jackson’s framework on three interrelated fronts: (1) Semantic–epistemic disconnect: On Jackson’s account, a speaker’s degree of belief in the proposition allegedly expressed by “If A, then B” (namely Pr(A ⊃ B)) systematically diverges from the degree to which the speaker takes the conditional to be assertible or acceptable (Pr(B | A)). Appiah argues that truth-conditions should constrain rational belief and inference, not stand detached behind an ad hoc assertibility filter. (2) Problems with robustness and belief revision: Robustness requires that high credence in A ⊃ B would survive updating on A; yet in cases of low antecedent probability or zero-probability antecedents, or when evaluating conditional bets and unasserted conditionals inside embeddings, Jackson’s conventional-implicature story struggles to account for how speakers grasp and reason with conditionals without computing A ⊃ B at all. (3) Comparison with probabilistic/non-material theories: Once Pr(B | A) is acknowledged as the genuine cognitive and communicative norm governing conditionals, Appiah argues that Jackson’s insistence on retaining material truth-conditions adds unnecessary tension rather than explanatory clarity.',
          layer4_dialecticalObjections:
            'Defenders of Jackson respond that truth-conditions are still needed to validate classical deductive rules such as Modus Ponens and to give compositional semantics when conditionals occur embedded in truth-functional compounds like disjunctions or under negation—precisely the terrain where purely non-truth-conditional theories later face Kölbel’s critique in Unit 4.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Appiah (1984) is NOT defending Grice against Jackson! Both Appiah and Jackson agree that Grice’s conversational-implicature defense fails; Appiah’s target is specifically Jackson’s hybrid solution—keeping A ⊃ B as truth-conditions while making Pr(B | A) a matter of conventional assertibility.',
          primarySource:
            'Appiah, K. A. (1984), “Jackson on the material conditional”, Australasian Journal of Philosophy 62(1), 77–81.',
          recallAnchor:
            'Appiah vs. Jackson: Splitting truth-conditions Pr(A ⊃ B) from assertibility Pr(B | A) makes material truth-conditions semantically idle.'
        },
        {
          id: 'u2_c3',
          name: 'Rieger’s “Simple Theory” and Saving the Material Account',
          tier: 'Expert',
          simpleBasicsHi:
            'Adam Rieger (2006) "A simple theory of conditionals" में पुरानी material implication वाली theory को फिर से मजबूत करते हैं। हर अजीब वाक्य को देखकर possible worlds या नई probability spaces जैसी भारी मशीन बनाने के बजाय, वे पूछते हैं कि क्या सबसे सरल engine—classical A ⊃ B और थोड़ी सी pragmatics—ज्यादा बेहतर और व्यवस्थित नहीं है।',
          simpleDeepHi:
            'Rieger (2006) इस आम राय को चुनौती देते हैं कि Stalnaker–Lewis या Adams/Edgington ने material conditional को खत्म कर दिया है। वे दो आधार रखते हैं: पहले, semantic parsimony और classical inference rules (जैसे Modus Ponens और Contraction) को बचाए रखना; दूसरे, यह समझाना कि लोग ¬A होने पर कब वाक्य को झूठा महसूस करते हैं और कब pragmatics से relevance तय करते हैं।',
          layer1_whatIsIt:
            'Adam Rieger’s “A simple theory of conditionals” (2006) revives and defends the classical material-conditional analysis of indicative conditionals against possible-world and probabilistic rivals, arguing that a minimal material semantics coupled with pragmatic explanation remains superior on grounds of theoretical simplicity and systematicity.',
          layer2_whyItMattersAndAnalogy:
            'Instead of building an elaborate new engine (closest possible worlds or non-classical probability spaces) every time an ordinary sentence behaves oddly, Rieger asks whether the simplest existing engine—classical material implication plus conversational pragmatics—already handles the core semantic facts once putative counterexamples are properly diagnosed.',
          layer3_deepMechanism:
            'Rieger (2006, pp. 233–240) tackles the consensus that material implication was decisively refuted by the paradoxes, Stalnaker–Lewis semantics, and Adams/Edgington probability arguments. His strategy has two pillars: Step 1 (Semantic Parsimony & Inference): The material conditional A ⊃ B provides a clean, fully compositional, two-valued semantics that validates standard deductive patterns (Modus Ponens, Contraposition, Hypothetical Syllogism, and disjunction-to-conditional equivalence ¬A ∨ B ↔ (A ⊃ B)) without inventing modal similarity metrics or abandoning truth-conditions. Step 2 (Pragmatic Diagnosis of Counterexamples): Rieger revisits alleged counterexamples—such as “paradoxical” assertions based on ¬A or B, unasserted conditionals, and probabilistic mismatches—arguing that speakers’ reluctance to endorse such conditionals reflects pragmatic norms of assertion, informativeness, and conversational relevance (in the broad Gricean–Jacksonian lineage) rather than falsity of A ⊃ B. By shifting the burden of proof back onto non-materialists, Rieger shows how “saving the original account” remains a live philosophical option.',
          layer4_dialecticalObjections:
            'Non-materialists (Stalnaker, Edgington) reply that simplicity cannot rescue a theory whose truth-conditions assign probability near 1 to absurd conditionals whenever their antecedents are improbable, and that standard failures of Exportation, Importation, or negated conditionals (“It is not the case that if A, B”) are too structurally embedded to be brushed aside as mere conversational pragmatics.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Do not confuse Rieger (2006) with a non-truth-conditional or three-valued theory. Rieger’s “simple theory” is explicitly a defense of the classical truth-functional material conditional (A ⊃ B) combined with pragmatics—hence its placement in Unit 2 under Topic 2: “Saving the original account of conditionals”.',
          primarySource:
            'Rieger, A. (2006), “A simple theory of conditionals”, Analysis 66(3), 233–240.',
          recallAnchor:
            'Rieger (2006): Defends classical A ⊃ B + pragmatics (“Saving the original account”) against modal and probabilistic complexity.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Jackson’s Non-Cancellability Objection and Robustness Defense',
          proponent: 'Frank Jackson',
          sourceWork: '“On assertion and indicative conditionals”, Philosophical Review 88(4) (1979), 565–589',
          premises: [
            'P1: If the oddity of asserting “If P, then Q” when P is known or believed false were a Gricean conversational implicature, it would be cancellable by explicitly disavowing the implicature.',
            'P2: Explicitly cancelling (“If the sun explodes tomorrow, the match will be played—though I say this only because the sun won’t explode”) does not restore normal assertibility.',
            'P3: Yet the Equivalence Thesis (truth-conditions = P ⊃ Q) can be retained if “if” carries a conventional assertibility condition: the speaker’s high belief in P ⊃ Q must be robust with respect to P (i.e. Pr(P ⊃ Q | P) is high).',
            'P4: By the probability calculus, Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P).'
          ],
          bridgeRule:
            'Failure of cancellability signals conventional rather than conversational implicature, while Bayesian conditionalization equates robustness of P ⊃ Q under P with Pr(Q | P).',
          conclusion:
            'Indicative conditionals retain material truth-conditions (P ⊃ Q) while being conventionally assertible iff conditional probability Pr(Q | P) is high.',
          classicObjection:
            'Appiah (1984) and Edgington (1986) argue that if speakers evaluate conditionals solely via Pr(Q | P), positing P ⊃ Q as an unobservable semantic substrate creates an artificial gap between belief/assertion and alleged truth-conditions.',
          counterReply:
            'Jacksonians maintain that distinguishing truth-conditions from assertibility conditions preserves classical logic for embedded contexts while accounting for every probabilistic datum on unembedded assertions.',
          simpleSummaryHi:
            'Frank Jackson दिखाते हैं कि जब हम जानते हैं कि सूरज कल नहीं फटेगा, तो ’अगर सूरज कल फट जाए तो मैच होगा’ जैसा वाक्य ’मैं यह सिर्फ इसलिए कह रहा हूँ क्योंकि सूरज नहीं फटेगा’ जोड़कर भी ठीक (cancel) नहीं किया जा सकता, यानी यह Gricean conversational implicature नहीं है। फिर भी वे Equivalence Thesis (truth-condition = P ⊃ Q) को यह कहकर बचाते हैं कि ’if’ का अपना conventional assertibility नियम है — P जानने पर भी P ⊃ Q में विश्वास का टिका रहना (robustness), जो गणितीय रूप से Pr(P ⊃ Q | P) = Pr(Q | P) के बराबर होता है। Appiah (1984) और Edgington (1986) सवाल उठाते हैं कि जब लोग मूल्यांकन ही Pr(Q | P) से करते हैं तो P ⊃ Q को छिपा अर्थ मानने का क्या फायदा, जबकि Jacksonians कहते हैं कि इससे embedded वाक्यों में classical logic बचा रहता है।',
        },
        {
          id: 'u2_a2',
          title: 'Appiah’s Critique of the Equivalence Thesis + Robustness Hybrid',
          proponent: 'K. A. Appiah',
          sourceWork: '“Jackson on the material conditional”, Australasian Journal of Philosophy 62(1) (1984), 77–81',
          premises: [
            'P1: On Jackson’s theory, the semantic content (truth-condition) of “If A, then B” is A ⊃ B, whose rational credibility is Pr(A ⊃ B).',
            'P2: Yet Jackson’s conventional assertibility rule ties rational acceptance and assertion of “If A, then B” to Pr(B | A), which regularly diverges sharply from Pr(A ⊃ B) whenever Pr(A) is low and Pr(B | A) is low.',
            'P3: A satisfactory semantic theory must link the proposition expressed by a sentence to the epistemic attitudes (belief, acceptance, rejection) rational speakers adopt toward that sentence.'
          ],
          bridgeRule:
            'Where an alleged semantic content plays no direct role in rational acceptance/rejection outside formal proofs, the hybrid semantics–assertibility split is explanatory excess.',
          conclusion:
            'Jackson’s conventional-implicature defense fails to vindicate the Equivalence Thesis that indicative conditionals express the material conditional A ⊃ B.',
          classicObjection:
            'Materialists (such as Rieger 2006) respond that truth-conditions are primarily determined by truth-theoretic roles in deductive inference and embedding (e.g., disjunctions and negations), not by surface assertibility conditions alone.',
          counterReply:
            'Appiah and suppositional theorists reply that even in inference and embedding, speakers do not treat “not (if A, then B)” as “A and not B”, confirming that material truth-conditions misdescribe actual semantic competence.',
          simpleSummaryHi:
            'Appiah (1984) Jackson के hybrid मॉडल (semantic truth = A ⊃ B, पर assertibility = Pr(B | A)) की कमजोर नस पकड़ते हैं। असल बात यह है कि Pr(A ⊃ B) और Pr(B | A) के मान अक्सर बहुत अलग होते हैं, और अगर किसी वाक्य का कथित semantic अर्थ हमारी rational acceptance, belief या rejection से सीधे जुड़ा ही न हो, तो वह semantic स्तर बेकार हो जाता है। इसलिए Appiah मानते हैं कि Jackson का conventional-implicature बचाव Equivalence Thesis को साबित करने में नाकाम है; Rieger (2006) जैसे materialists जवाब देते हैं कि truth-conditions का असली काम deductive inference और embedding में होता है, जबकि Appiah और suppositionalists कहते हैं कि लोग ’not (if A, then B)’ को भी ’A and not B’ की तरह नहीं लेते।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Equivalence Thesis',
          tradition: 'Indicative Conditionals Debate',
          literalMeaning: 'Semantic equivalence of “If A, B” and A ⊃ B',
          technicalMeaning:
            'The thesis (defended by Grice, Jackson, and Rieger) that an indicative conditional “If A, then B” has the exact truth-conditions of the material conditional A ⊃ B.',
          simpleMeaningHi:
            'Equivalence Thesis वह दावा है (जिसे Grice, Jackson और Rieger बचाते हैं) कि आम indicative ’If A, then B’ के exact truth-conditions वही हैं जो material conditional A ⊃ B के होते हैं — यह Suppositional / Non-Truth-Conditional मत के उलट है।',
          contrastTerm: 'Non-Truth-Conditionalism / Suppositional Theory',
          sourceAnchor: 'Jackson (1979), pp. 565–589; Appiah (1984), pp. 77–81'
        },
        {
          term: 'Robustness',
          transliteration: 'Pr(A ⊃ B | A) = Pr(B | A)',
          tradition: 'Jacksonian Semantics–Pragmatics',
          literalMeaning: 'Resilience of credence upon learning the antecedent',
          technicalMeaning:
            'A speaker’s belief in P ⊃ Q is robust with respect to P just when Pr(P ⊃ Q | P) remains high; Jackson uses this to derive Adams’s conditional-probability assertibility rule from material truth-conditions.',
          simpleMeaningHi:
            'Robustness का मतलब है कि A के सच होने की खबर मिलने पर भी P ⊃ Q पर आपका भरोसा कितना टिका रहता है, यानी Pr(P ⊃ Q | P) ऊँचा रहे। Jackson इसी से material truth-conditions और Adams के conditional-probability नियम को जोड़ते हैं।',
          contrastTerm: 'Unconditional Credence Pr(A ⊃ B)',
          sourceAnchor: 'Jackson (1979), pp. 565–589; Appiah (1984), pp. 77–81'
        },
        {
          term: 'Assertibility Condition',
          tradition: 'Philosophy of Language / Pragmatics',
          literalMeaning: 'Norm governing warranted utterance',
          technicalMeaning:
            'The epistemic or probabilistic standard determining when a speaker is justified in uttering a sentence (for Jackson, high Pr(Q | P)), distinguished from the sentence’s semantic truth-conditions.',
          simpleMeaningHi:
            'Assertibility Condition वह epistemic या संभाव्यता मानक है जो बताता है कि कोई वाक्य बोलना कब उचित है (Jackson के लिए ऊँचा Pr(Q | P))। यह वाक्य के semantic truth-condition से अलग चीज है।',
          contrastTerm: 'Truth-Condition',
          sourceAnchor: 'Jackson (1979); Rieger (2006)'
        },
        {
          term: 'Simple Theory of Conditionals',
          tradition: 'Neo-Materialist Logic',
          literalMeaning: 'Minimal truth-functional conditional + pragmatics',
          technicalMeaning:
            'Adam Rieger’s defense of the classical material conditional (A ⊃ B) as the simplest compositional semantics for indicative conditionals, attributing apparent counterexamples to pragmatic factors.',
          simpleMeaningHi:
            'Simple Theory of Conditionals Adam Rieger (2006) का वह बचाव है जो classical material conditional (A ⊃ B) और pragmatics को सबसे सरल व compositional सिद्धांत मानता है, बजाय जटिल possible-worlds या suppositionalism के।',
          contrastTerm: 'Possible-Worlds Semantics / Suppositionalism',
          sourceAnchor: 'Rieger (2006), Analysis 66(3), 233–240'
        }
      ]
    },
    {
      unitNumber: 3,
      unitTitle: 'Possible Worlds',
      whatThisUnitCovers:
        'Transitions from truth-functional to intensional possible-world semantics for conditionals: Robert Stalnaker’s “Indicative conditionals” (1975)—introducing the selection function f(A, w), the conversational context set, and “reasonable inference”—and Kai von Fintel’s “Subjunctive conditionals” (2012), covering counterfactual semantics, modal horizons, and fake past tense.',
      simpleIntro:
        'Instead of stretching a flat truth-table, what if evaluating "If A, then B" works like running a mental simulation? Picture changing as little as possible about our real world just to make A true, and then looking to see whether B happens there! That is Robert Stalnaker’s famous "possible worlds" picture. It works brilliantly for both real-world indicative ifs ("If the butler didn’t do it, the gardener did") and backward-looking "what-might-have-been" counterfactuals ("If the Titanic had carried more lifeboats, fewer people would have died"). This unit unpacks Stalnaker’s selection rule and Kai von Fintel’s guide to how tense and grammar mark imaginary worlds.',
      simpleIntroHi:
        'सपाट truth-table को खींचने-तानने के बजाय, क्या हो अगर "If A, then B" को समझने का तरीका एक mental simulation चलाने जैसा हो? कल्पना कीजिए कि आप हमारी असली दुनिया में कम-से-कम बदलाव करके A को सच बनाते हैं, और फिर देखते हैं कि वहां B होता है या नहीं! यही Robert Stalnaker की मशहूर "possible worlds" वाली तस्वीर है। यह न सिर्फ असली दुनिया के indicative "ifs" ("अगर butler ने यह नहीं किया, तो माली ने किया") बल्कि बीते हुए समय के "क्या-होता-अगर" counterfactuals ("अगर Titanic में ज्यादा lifeboats होतीं, तो कम लोग मरते") को भी खूबसूरती से समझाती है। इस unit में हम Stalnaker के selection rule और Kai von Fintel द्वारा tense व grammar के इस खेल को समझेंगे।',
      readingGuides: [
        {
          citation: 'Stalnaker, R. (1975). Indicative Conditionals.',
          simpleTakeaway:
            'How do you test "If I drop this mug, it will break"? Robert Stalnaker says your mind jumps to the closest imagined scenario where you drop the mug—keeping gravity and tiled floors the same—and checks whether it shatters! For indicative ifs, you look first inside the pool of scenarios your conversation still treats as live possibilities.',
          deepInsight:
            'Stalnaker models conditionals via a selection function f(A, w) picking the closest A-world to w (written A > B), governed by a pragmatic constraint: for indicative conditionals, if A is compatible with the shared context set, f(A, w) must stay inside that context set—elegantly explaining the gap between indicative and subjunctive conditionals.',
          simpleTakeawayHi:
            'आप यह कैसे जांचते हैं कि "अगर मैं यह कप गिरा दूंगा, तो यह टूट जाएगा"? Robert Stalnaker कहते हैं कि आपका दिमाग सबसे करीबी काल्पनिक स्थिति (closest possible world) में जाता है जहां आपने कप गिराया—जहां gravity और फर्श वैसे ही हैं—और देखता है कि कप टूटता है या नहीं! Indicative "ifs" के लिए आप पहले उन संभावनाओं के दायरे (context set) में खोजते हैं जिन्हें बातचीत अभी खुला मान रही है।',
          deepInsightHi:
            'Stalnaker conditionals को selection function f(A, w) से जोड़ते हैं जो world w के सबसे करीब का A-world चुनता है (A > B)। वे इसमें एक pragmatic constraint जोड़ते हैं: अगर A बातचीत के shared context set के साथ compatible है, तो f(A, w) को उसी context set के अंदर रहना होगा—जिससे indicative और subjunctive conditionals का फर्क साफ निकल आता है।',
        },
        {
          citation: 'von Fintel, K. (2012). Subjunctive Conditionals.',
          simpleTakeaway:
            'Look closely at "If you left tomorrow, you would miss the party." Why do we use the past-tense word "left" for tomorrow? Kai von Fintel explains this "fake past tense" signals we are stepping outside facts we take for granted into counterfactual territory, and traces how linguists model those imaginary scenarios cleanly.',
          deepInsight:
            'von Fintel surveys variably strict possible-worlds semantics (Stalnaker/Lewis) alongside premise-semantics and ordering-source analyses for counterfactuals, explaining why counterfactual morphology ("fake past" tense and modal auxiliaries) systematically widens the modal domain beyond the speaker’s live epistemic context set into non-actual possibilities.',
          simpleTakeawayHi:
            'ध्यान से देखें: "If you left tomorrow, you would miss the party" में "tomorrow" के लिए past tense का शब्द "left" क्यों आया है? Kai von Fintel बताते हैं कि यह "fake past tense" इशारा करता है कि हम मानी हुई हकीकतों से बाहर निकलकर counterfactual कल्पना की दुनिया में जा रहे हैं, और दिखाते हैं कि linguists ऐसे काल्पनिक scenarios को कैसे model करते हैं।',
          deepInsightHi:
            'von Fintel counterfactuals के लिए variably strict possible-worlds semantics (Stalnaker/Lewis) के साथ premise-semantics और Kratzer के ordering-source analyses को जोड़ते हैं। वे समझाते हैं कि counterfactual morphology ("fake past" tense और modal auxiliaries) जानबूझकर modal domain को speaker के live epistemic context set से बाहर गैर-हकीकी संभावनाओं तक फैलाती है।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Stalnaker’s Selection Function Semantics (A > B)',
          tier: 'Basic',
          simpleBasicsHi:
            'Robert Stalnaker के possible-worlds semantics में "If A, then B" (जिसे A > B लिखते हैं) कोई truth-table वाला फलन नहीं है। यह हमारी दुनिया w में तभी सच होता है जब w से सबसे मिलती-जुलती वह काल्पनिक दुनिया f(A, w) जिसमें A सच है, वहां B भी सच हो। इसीलिए "अगर मैं गिलास गिराऊं तो वह टूटेगा" सच लगता है, जबकि "वह कबूतर बन जाएगा" झूठा—भले ही मैंने गिलास गिराया ही न हो!',
          simpleDeepHi:
            'Stalnaker (1975; 1968) selection function f(A, w) पर कुछ पक्के नियम लगाते हैं: (1) Success—चुनी गई दुनिया f(A, w) में A सच होना चाहिए; (2) Centering—अगर हमारी असली दुनिया w में पहले से A सच है, तो f(A, w) खुद w ही होगा; और (3) Similarity/Ordering—f(A, w) बाकी सभी A-worlds की तुलना में w के सबसे करीब होना चाहिए, जिससे false-antecedent वाले paradoxes अपने-आप खत्म हो जाते हैं।',
          layer1_whatIsIt:
            'On Robert Stalnaker’s possible-worlds semantics, “If A, then B” (written A > B) is not truth-functional; instead, it is true at world w if and only if B is true at f(A, w)—the unique closest (most similar) possible world to w in which A is true.',
          layer2_whyItMattersAndAnalogy:
            'Why does “If I drop this glass, it will break” seem true while “If I drop this glass, it will turn into a dove” seems false, even if I never drop the glass? Truth-functional logic makes BOTH trivially true because the antecedent is false! Stalnaker’s selection function looks to the nearest world where you drop the glass—keeping gravity and fragility intact—and checks what happens there.',
          layer3_deepMechanism:
            'Stalnaker (1975, “Indicative conditionals”, pp. 269–286; building on his 1968 semantic core) models a conditional via a selection function f taking an antecedent proposition A and a base world w to a selected world f(A, w). Three key formal constraints govern f: (1) Success: A is true at f(A, w) (provided A is possible); (2) Centering: if A is already true at w, then f(A, w) = w itself (so Modus Ponens holds: if A and A > B are true at w, B is true at w); (3) Closest-world uniqueness (Stalnaker’s Conditional Excluded Middle: either A > B or A > ¬B holds). Crucially, because f(A, w) can differ from w when A is false at w, ¬A does NOT entail A > B: the paradoxes of material implication are blocked semantically.',
          layer4_dialecticalObjections:
            'David Lewis famously objected to Stalnaker’s uniqueness assumption (and Conditional Excluded Middle): if Bizet and Verdi were compatriots, neither “If Bizet and Verdi were compatriots, Bizet would be Italian” nor “...Verdi would be French” seems determinately true—suggesting ties among closest worlds (Lewis’s variably strict □→). Furthermore, Edgington (1986) argues via Lewis’s triviality results that even possible-world truth-conditions cannot match rational conditional probabilities Pr(B | A).',
          layer5_expertFrontierAndTrap:
            'Exam trap: Stalnaker does NOT think indicative and subjunctive conditionals have two totally unrelated semantic operators! Both use the selection-function semantic rule (B true at f(A, w)); their striking divergence in cases like Oswald and Kennedy stems from a pragmatic constraint on f imposed by the indicative mood.',
          primarySource:
            'Stalnaker, R. (1975), “Indicative conditionals”, Philosophia 5(3), 269–286.',
          recallAnchor:
            'A > B is true at w iff B is true at f(A, w); Centering (if A at w, f(A, w) = w) blocks false-antecedent paradoxes.'
        },
        {
          id: 'u3_c2',
          name: 'The Context Set, Pragmatic Constraint, and Reasonable Inference',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Stalnaker (1975) के अनुसार context set उन सभी possible worlds का समूह है जो बातचीत में सबके द्वारा मानी गई बातों (presuppositions) से मेल खाते हैं—जैसे जासूसों के पास मौजूद "live suspect pool"। जब कोई indicative conditional बोलता है ("अगर Oswald ने Kennedy को नहीं मारा, तो किसी और ने मारा"), तो हम इसी pool के अंदर सबसे करीबी दुनिया देखते हैं जहां Oswald ने गोली नहीं चलाई—और क्योंकि इस pool में Kennedy की हत्या तो पक्की है, वहां कोई और ही कातिल निकलता है।',
          simpleDeepHi:
            'Stalnaker का यह pragmatic constraint बताता है कि अगर antecedent A context set के साथ compatible हो, तो f(A, w) को context set के अंदर ही रहना होगा। इसी से तीन बातें साफ होती हैं: indicative बनाम subjunctive (Oswald/Kennedy) का फर्क, disjunctive syllogism जैसा "reasonable inference" बिना semantic validity तोड़े कैसे चलता है, और बातचीत के common ground का अपडेट होना।',
          layer1_whatIsIt:
            'In Stalnaker (1975), the context set is the set of possible worlds compatible with everything taken for granted (presupposed) in a conversation. For an indicative conditional, a pragmatic constraint requires that if the antecedent A is compatible with the context set, the selected world f(A, w) must lie inside the context set.',
          layer2_whyItMattersAndAnalogy:
            'Think of the context set as the “live suspect pool” agreed upon by detectives. Saying an indicative conditional (“If Oswald didn’t shoot Kennedy, someone else did”) instructs you to pick the closest world inside the current suspect pool where Oswald didn’t shoot—where we already know Kennedy was shot! Saying a subjunctive (“If Oswald hadn’t shot Kennedy...”) steps outside the live pool, suspending our knowledge that Kennedy was shot at all.',
          layer3_deepMechanism:
            'Stalnaker’s 1975 breakthrough explains three puzzles at once: (1) Indicative vs. Subjunctive Contrast: Because we presuppose in the context set that Kennedy was shot, any world inside the context set where Oswald didn’t shoot still has Kennedy shot by someone else—making “If Oswald didn’t kill Kennedy, someone else did” true/assertible relative to that context set. Subjunctive morphology signals that f may exit the context set to worlds where Kennedy wasn’t shot at all. (2) Reasonable Inference vs. Validity: Why does “Either the butler or the gardener did it; therefore, if the butler didn’t do it, the gardener did” sound utterly compelling even though A ∨ B ⊭ ¬A > B on Stalnaker’s semantics? Because asserting A ∨ B updates the context set so that every remaining world satisfies A ∨ B. Applying the pragmatic constraint then forces f(¬A, w) to lie inside that updated context set—where B must hold! Thus the inference is pragmatically reasonable even though it is not semantically valid across arbitrary worlds. (3) Presupposition of Epistemic Possibility: Indicative conditionals normally presuppose that A is compatible with the context set (not ruled out).',
          layer4_dialecticalObjections:
            'Critics ask whether Stalnaker’s pragmatic constraint blurs into semantics when speakers evaluate indicative conditionals in thought without conversational partners, or when two hearers with different background information evaluate the same indicative conditional differently.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Distinguish **semantic validity** from **reasonable inference** in Stalnaker (1975). On Stalnaker’s semantics, A ∨ B does NOT semantically entail ¬A > B (because at some worlds outside the context set, f(¬A, w) could falsify B). Instead, ¬A > B is a *reasonable inference* from asserting A ∨ B because asserting A ∨ B restricts the context set.',
          primarySource:
            'Stalnaker, R. (1975), “Indicative conditionals”, Philosophia 5(3), 269–286.',
          recallAnchor:
            'Context set = worlds consistent with common ground; indicative constraint keeps f(A, w) inside it → explains Oswald/Kennedy & reasonable inference.'
        },
        {
          id: 'u3_c3',
          name: 'Subjunctive Conditionals, Counterfactuals, and Fake Past Tense',
          tier: 'Advanced',
          simpleBasicsHi:
            'Kai von Fintel (2012) "Subjunctive conditionals" में "अगर Oswald ने Kennedy को न मारा होता, तो कोई और मार देता" जैसे counterfactuals को समझते हैं। जैसे "If Maya were here tomorrow, she would help us" में कल की बात के लिए भी "were" जैसा past tense लगता है! यह "fake past tense" असल समय नहीं, बल्कि यह दिखाता है कि हम असली मानी हुई दुनिया से दूर हटकर एक काल्पनिक स्थिति सोच रहे हैं।',
          simpleDeepHi:
            'von Fintel (2012) Stalnaker, Lewis और Angelika Kratzer के restrictor analysis को मिलाते हुए तीन पहलू समझाते हैं: (1) Subjunctives variably strict modal necessity (□→) की तरह काम करते हैं; (2) "Fake past" tense modal horizon को वर्तमान context set से बाहर फैलाता है; और (3) Subjunctive में ¬A (कि A झूठा है) कोई semantic entailment नहीं बल्कि अक्सर एक conversational/pragmatic संकेत होता है।',
          layer1_whatIsIt:
            'In “Subjunctive conditionals” (2012), Kai von Fintel examines counterfactual/subjunctive conditionals (e.g., “If Oswald hadn’t shot Kennedy, someone else would have”), synthesizing possible-worlds semantics (Stalnaker–Lewis–Kratzer) with linguistic puzzles about “fake” past-tense morphology and modal domain restriction.',
          layer2_whyItMattersAndAnalogy:
            'Notice that in “If Maya were here tomorrow, she would help us,” the verb “were” looks past-tense even though the event is tomorrow! Why does English borrow past-tense morphology for hypothetical futures and counterfactual presents? Linguistics and philosophy join forces here: past morphology signals modal distance—stepping back from the actual/live world rather than literally moving backward in clock time.',
          layer3_deepMechanism:
            'Von Fintel (2012, pp. 466–477) covers three core dimensions of subjunctive conditionals: (1) Variably Strict Quantification over Worlds: Following Stalnaker, Lewis, and Angelika Kratzer’s restrictor analysis, “If A, would B” functions like a modal necessity operator restricted to the closest A-worlds (all closest A-worlds are B-worlds, A □→ B), rather than a strict conditional over all metaphysically possible worlds. Consequently, antecedent strengthening fails (A □→ B does not entail (A ∧ C) □→ B), matching Sobel sequences (“If Sophie had come, it would have been fun; if Sophie and her noisy rival had come, it wouldn’t have been fun”). (2) Fake Tense / Modal Past: Counterfactuals typically stack an extra layer of past morphology (“had gone”, “were”) that does not locate the antecedent in the past; rather, on the “past-as-modal” or “domain-widening” view, it signals that the modal domain (context set / modal horizon) is widened beyond the worlds still taken as open possibilities. (3) Not Strictly “Counter-to-Fact”: Subjunctives are often called counterfactuals, yet as Anderson’s classic example shows (“If Jones had taken arsenic, he would show just those symptoms”—spoken as evidence that he *did* take arsenic), subjunctives do not semantically entail ¬A; ¬A is at most a default conversational expectation.',
          layer4_dialecticalObjections:
            'A major debate discussed in von Fintel (2012) concerns how the similarity/ordering source over worlds is fixed: too much reliance on intuitive “overall similarity” struggles with asymmetric causal direction (e.g. Fine’s Nixon-button objection: a tiny miracle preventing nuclear war seems closer than a world with nuclear war, yet “If Nixon had pressed the button, there would have been nuclear war” is true). Modern Kratzerian premise-semantics and causal-model approaches refine how facts and laws are held fixed.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Never define a subjunctive/counterfactual conditional as “a conditional whose antecedent is false.” As von Fintel stresses, subjunctives can be used in diagnostic arguments where the speaker actually believes the antecedent is true (Anderson’s arsenic case); what defines subjunctives is their modal morphology and their freedom to quantify over worlds outside the indicative context set.',
          primarySource:
            'von Fintel, Kai (2012), “Subjunctive conditionals”, in The Routledge Companion to Philosophy of Language, pp. 466–477.',
          recallAnchor:
            'von Fintel (2012): Subjunctives = variably strict modal quantification (□→) + fake past widening modal horizon; ¬A is not semantically entailed.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Stalnaker’s Explanation of Disjunction-to-Conditional as Reasonable Inference',
          proponent: 'Robert Stalnaker',
          sourceWork: '“Indicative conditionals”, Philosophia 5(3) (1975), 269–286',
          premises: [
            'P1: Semantically, ¬A > B is true at world w iff B is true at f(¬A, w), which does not by itself require A ∨ B at w to guarantee B at f(¬A, w) (hence A ∨ B ⊭ ¬A > B).',
            'P2: Asserting A ∨ B in conversation updates the context set C so that every world remaining in C satisfies A ∨ B.',
            'P3: Stalnaker’s pragmatic constraint for indicative conditionals requires that when ¬A is compatible with C, the selection function f(¬A, w) must select a world inside C.',
            'P4: Every world inside the updated C where ¬A holds must also satisfy B (because A ∨ B holds throughout C).'
          ],
          bridgeRule:
            'Pragmatic constraint on f within an updated context set forces the selected ¬A-world to verify B whenever A ∨ B was just asserted.',
          conclusion:
            'Therefore, inferring “If ¬A, then B” from an assertion of “A or B” is a pragmatically reasonable inference even though it is not semantically valid.',
          classicObjection:
            'Materialists (e.g. Grice, Rieger) argue it is simpler to treat A ∨ B ⊢ ¬A ⊃ B as straightforwardly semantically valid, avoiding the extra machinery of splitting validity from reasonable inference.',
          counterReply:
            'Stalnaker replies that making A ∨ B ⊨ ¬A > B semantically valid brings back the paradoxes of material implication (since A entails A ∨ B, it would also entail ¬A > B, reintroducing the false-antecedent paradox), whereas separating reasonable inference from semantic validity avoids those paradoxes while explaining conversational acceptability.',
          simpleSummaryHi:
            'Stalnaker दिखाते हैं कि उनकी possible-worlds semantics में ’A ∨ B’ से ’¬A > B’ semantically valid नहीं है, क्योंकि w में A सच होने से जरूरी नहीं कि सबसे नजदीकी ¬A-world f(¬A, w) में B सच हो। लेकिन बातचीत में जब कोई ’A ∨ B’ बोलता है तो context set C अपडेट होकर सिर्फ (A ∨ B)-worlds तक सीमित हो जाता है, और indicative conditional का pragmatic नियम f(¬A, w) को उसी C के अंदर रखता है जहाँ हर ¬A-world में B पक्का सच होगा। इसलिए यह कदम semantically valid न होते हुए भी pragmatically ’reasonable inference’ है; Grice/Rieger इसे सीधे semantically valid मानने को ज्यादा सरल कहते हैं, पर Stalnaker जवाब देते हैं कि ऐसा करने पर material implication के सारे paradoxes वापस आ जाएंगे।',
        },
        {
          id: 'u3_a2',
          title: 'Why Subjunctive Morphology Widens the Modal Horizon (Context Set vs. Counterfactuals)',
          proponent: 'Robert Stalnaker & Kai von Fintel',
          sourceWork: 'Stalnaker (1975); von Fintel (2012), pp. 466–477',
          premises: [
            'P1: Indicative conditionals carry a pragmatic presupposition/constraint keeping the selected antecedent worlds inside the current conversational context set (epistemically live possibilities).',
            'P2: When the speaker wishes to hypothesize an antecedent A already excluded by the context set (or to bracket facts in the common ground such as “Kennedy was shot”), an indicative conditional is infelicitous or yields the wrong result.',
            'P3: Subjunctive morphology (“fake” past tense) explicitly signals that the selection function / modal quantifier is licensed to widen its domain beyond the current context set.'
          ],
          bridgeRule:
            'Linguistic mood (indicative vs. subjunctive/fake past) regulates the admissible domain of possible worlds relative to the common ground.',
          conclusion:
            'Indicative and subjunctive conditionals can share a unified possible-worlds core while diverging sharply in truth-value and felicity—as illustrated by the Oswald–Kennedy contrast.',
          classicObjection:
            'Some theorists argue that indicative and subjunctive conditionals have distinct semantic mechanisms altogether (e.g., epistemic probability for indicatives vs. objective causal/metaphysical laws for counterfactuals), rather than a single selection function constrained by mood.',
          counterReply:
            'Stalnaker and von Fintel maintain that modal domain-widening plus conversational backgrounds (epistemic vs. metaphysical/circumstantial) cleanly accounts for the contrast within one unified Kratzer–Stalnaker architecture.',
          simpleSummaryHi:
            'Stalnaker और von Fintel समझाते हैं कि indicative conditionals अपनी selection function को बातचीत के मौजूदा context set (common ground) के अंदर ही रखते हैं। लेकिन जब वक्ता किसी ऐसी शर्त A पर विचार करना चाहता है जिसे common ground पहले ही खारिज कर चुका है (जैसे Oswald–Kennedy केस), तो subjunctive का ’fake’ past tense यही संकेत देता है कि अब modal दायरा बढ़ाकर context set से बाहर के worlds देखने की इजाजत है। इस तरह एक ही possible-worlds आधार के रहते हुए भी indicative और subjunctive अलग-अलग truth-value और felicity देते हैं; कुछ आलोचक दोनों के लिए अलग semantic तंत्र मांगते हैं, पर Stalnaker और von Fintel मानते हैं कि domain-widening और conversational backgrounds इसे साफ समझा देते हैं।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Selection Function',
          transliteration: 'f(A, w)',
          tradition: 'Stalnaker Possible-Worlds Semantics',
          literalMeaning: 'Function picking the closest A-world to w',
          technicalMeaning:
            'A function mapping an antecedent proposition A and evaluation world w to the most similar possible world f(A, w) in which A holds; A > B is true at w iff B holds at f(A, w).',
          simpleMeaningHi:
            'Selection Function f(A, w) Stalnaker के मॉडल में वह नियम है जो किसी दुनिया w के सबसे करीब की वह possible world चुनता है जहाँ A सच हो। A > B दुनिया w में तभी सच होता है जब f(A, w) में B सच हो।',
          contrastTerm: 'Material Truth-Function',
          sourceAnchor: 'Stalnaker (1975), pp. 269–286'
        },
        {
          term: 'Context Set',
          tradition: 'Stalnakerian Pragmatics',
          literalMeaning: 'Set of worlds compatible with common ground',
          technicalMeaning:
            'The set of possible worlds not yet ruled out by the shared presuppositions of conversational participants; indicative selection must stay within it when A is compatible with it.',
          simpleMeaningHi:
            'Context Set उन सभी possible worlds का समूह है जो बातचीत करने वालों की साझा मान्यताओं (common ground) से मेल खाते हैं। Indicative conditionals आमतौर पर f(A, w) को इसी सेट के अंदर सीमित रखते हैं, जबकि subjunctive इससे बाहर जा सकते हैं।',
          contrastTerm: 'Widened Modal Domain (Subjunctive Horizon)',
          sourceAnchor: 'Stalnaker (1975); von Fintel (2012)'
        },
        {
          term: 'Reasonable Inference',
          tradition: 'Stalnakerian Logic of Discourse',
          literalMeaning: 'Pragmatically warranted step in context',
          technicalMeaning:
            'An inference whose premise’s assertion updates the context set in a way that guarantees the conclusion is assertible/true across that context, even if the premise does not semantically entail the conclusion across all worlds.',
          simpleMeaningHi:
            'Reasonable Inference ऐसा pragmatically उचित अनुमान है जिसमें premise बोलने से context set ऐसे अपडेट होता है कि निष्कर्ष उस context में अपने आप उचित/सच हो जाता है, भले ही वह सभी worlds में semantically valid न हो।',
          contrastTerm: 'Semantic Validity',
          sourceAnchor: 'Stalnaker (1975), pp. 269–286'
        },
        {
          term: '“Fake” Past Morphology',
          tradition: 'Linguistic Semantics of Counterfactuals',
          literalMeaning: 'Past-tense form signaling modal distance',
          technicalMeaning:
            'The extra layer of past tense in subjunctive conditionals (e.g. “hadn’t killed”, “were here tomorrow”) that does not indicate past time, instead marking counterfactual domain-widening beyond the indicative context set.',
          simpleMeaningHi:
            '’Fake’ Past Morphology subjunctive conditionals में इस्तेमाल होने वाला अतिरिक्त past tense है (जैसे ’hadn’t killed’ या ’were here tomorrow’) जो बीते समय को नहीं, बल्कि modal दूरी और context set से बाहर दायरा बढ़ाने को दिखाता है।',
          contrastTerm: 'Temporal Past Tense',
          sourceAnchor: 'von Fintel (2012), pp. 466–477'
        }
      ]
    },
    {
      unitNumber: 4,
      unitTitle: 'Questions about Conditionals',
      whatThisUnitCovers:
        'Examines radical non-truth-conditional alternatives and their structural challenges: Dorothy Edgington’s “Do conditionals have truth-conditions?” (1986) and “What if? Questions about conditionals” (2003), defending the suppositional/probabilistic account; and Max Kölbel’s “Edgington on compounds of conditionals” (2000), pressing the embedding and quantification critique.',
      simpleIntro:
        'All three approaches so far tried to say when "If A, then B" is true or false. Now Dorothy Edgington asks a radical question: what if ordinary conditionals don’t have truth-conditions at all? Think about saying, "If it rains tomorrow, I’ll stay home." You aren’t stating an objective fact about the universe; you are making a conditional plan—supposing rain, and measuring your confidence in staying home! That explains why conditional probabilities feel so natural—and yet creates a brain-teasing problem: if "if" sentences aren’t true or false, how can we stick them inside longer sentences like "Either if A then B, or if C then D"? Max Kölbel tests whether Edgington’s bold view survives that challenge.',
      simpleIntroHi:
        'अब तक के तीनों सिद्धांत यह तय करने की कोशिश कर रहे थे कि "If A, then B" कब सच या झूठ होता है। अब Dorothy Edgington एक एकदम अलग और bold सवाल पूछती हैं: क्या हो अगर आम conditionals के पास कोई truth-conditions हों ही नहीं? जब आप कहते हैं "अगर कल बारिश हुई, तो मैं घर पर रहूंगा," तो आप दुनिया का कोई objective fact नहीं बता रहे—आप बस बारिश मानकर (suppose करके) घर पर रहने का अपना प्लान या confidence बता रहे हैं! इससे conditional probability एकदम स्वाभाविक बनती है, पर एक नई मुश्किल खड़ी होती है: अगर "if" वाक्य सच या झूठ नहीं हैं, तो उन्हें "Either if A then B, or if C then D" जैसे बड़े वाक्यों में कैसे जोड़ा जाता है? Max Kölbel इसी चुनौती को परखते हैं।',
      readingGuides: [
        {
          citation: 'Edgington, D. (1986). Do Conditionals Have Truth-Conditions?',
          simpleTakeaway:
            'Building on David Lewis’s famous mathematical proof that no truth-condition matches conditional probability across every case, Dorothy Edgington bites the bullet: indicative conditionals simply aren’t true-or-false claims! Instead, saying "If A, B" expresses how strongly you expect B once you suppose A—just like conditional bets or plans.',
          deepInsight:
            'Edgington weaponizes Lewis’s Triviality Results to reject all truth-conditional semantics (material and Stalnakerian alike) in favor of the Suppositional Theory (Adams’ Thesis): acceptability equals conditional credence P(B | A), treating "if" as a non-propositional operator governing hypothetical belief revision rather than truth-apt assertion.',
          simpleTakeawayHi:
            'David Lewis के मशहूर गणितीय नतीजों के बाद कि कोई भी truth-condition हर हालत में conditional probability से मेल नहीं खा सकती, Dorothy Edgington साफ कहती हैं: आम indicative conditionals सच-झूठ के दावे ही नहीं हैं! "If A, B" कहना एक शर्त वाली योजना या दांव (conditional bet) की तरह है—A को मान लेने पर आप B की कितनी उम्मीद रखते हैं।',
          deepInsightHi:
            'Edgington Lewis के Triviality Results को हथियार बनाकर material और Stalnakerian दोनों तरह के truth-conditional semantics को खारिज करती हैं और Suppositional Theory (Adams’ Thesis) अपनाती हैं: किसी conditional की acceptability उसकी conditional credence P(B | A) के बराबर है, और "if" एक truth-apt proposition के बजाय hypothetical belief revision का operator है।',
        },
        {
          citation: 'Edgington, D. (2003). What If? Questions About Conditionals.',
          simpleTakeaway:
            'In this crystal-clear overview, Dorothy Edgington shows how suppositional thinking unifies everyday uncertainty, conditional commands ("If he calls, hang up!"), and reasoning about what might have been. Even when you later learn the "if" part was false, your conditional judgment still reveals how you connected reasons to outcomes.',
          deepInsight:
            'Edgington refines non-truth-conditional suppositionalism across both indicative and counterfactual cases, clarifying how epistemic modals, Ramsey-test belief updating, and conditional probability coherence explain valid conditional inference (such as uncertain modus ponens and conditional proof) without invoking hidden propositional truth-values.',
          simpleTakeawayHi:
            'इस साफ-सुथरे लेख में Dorothy Edgington दिखाती हैं कि suppositional सोच हमारी रोज़मर्रा की अनिश्चितता, शर्त वाले आदेशों ("अगर वो फोन करे, तो काट देना!") और "क्या होता अगर" वाली सोच को एक साथ जोड़ती है। बाद में आपको पता चल भी जाए कि "if" वाला हिस्सा झूठा था, तब भी आपका conditional फैसला दिखाता है कि आप कारणों और नतीजों को कैसे जोड़ते हैं।',
          deepInsightHi:
            'Edgington indicative और counterfactual दोनों के लिए non-truth-conditional suppositionalism को निखारती हैं। वे दिखाती हैं कि epistemic modals, Ramsey-test के जरिए belief updating और conditional probability की coherence बिना किसी छिपे propositional truth-value के भी uncertain modus ponens और conditional proof जैसे तर्क समझा सकती है।',
        },
        {
          citation: 'Kölbel, M. (2000). Edgington on Compounds of Conditionals.',
          simpleTakeaway:
            'Here is the catch for Edgington’s view: in English we easily say things like "Every student will pass if they study" or "Either if A then B, or if C then D." If an "if" sentence isn’t true or false, how do "every" and "or" combine them? Max Kölbel tests Edgington’s fixes and shows where her theory faces hard limits.',
          deepInsight:
            'Kölbel presses the Frege–Geach / embedding problem against Edgington’s non-factualism, examining quantified conditionals ("∀x (Fx → Gx)") and Boolean compounds of conditionals. He argues Edgington’s metalinguistic/truth-value-gap workarounds struggle to preserve compositional semantics across arbitrary logical embeddings.',
          simpleTakeawayHi:
            'Edgington के सिद्धांत के सामने एक पेच है: आम भाषा में हम आसानी से कहते हैं "जो भी छात्र पढ़ेगा, वह पास होगा" या "या तो अगर A तो B, या अगर C तो D"। अगर "if" वाक्य सच या झूठ नहीं है, तो "every" या "or" जैसे शब्द उन्हें कैसे जोड़ते हैं? Max Kölbel Edgington के दिए गए उपायों की जांच करके उनकी सीमाएं दिखाते हैं।',
          deepInsightHi:
            'Kölbel Edgington के non-factualism पर Frege–Geach / embedding problem उठाते हैं, खासकर quantified conditionals (∀x (Fx → Gx)) और conditionals के Boolean compounds पर। वे तर्क देते हैं कि Edgington के metalinguistic और truth-value-gap वाले कामचलाऊ उपाय मनचाहे logical embeddings में compositional semantics को बचाए रखने में जूझते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Edgington’s Non-Truth-Conditional Suppositional Theory',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Dorothy Edgington (1986, 2003) का मानना है कि आम indicative conditionals कोई सच या झूठ बयान करने वाले propositions नहीं होते। मान लीजिए आपने शर्त लगाई: "अगर कल बारिश हुई तो मैच cancel होगा, 100 रुपये की शर्त"—अगर बारिश नहीं हुई, तो कोई नहीं जीतता या हारता, शर्त बस रद्द हो जाती है! इसी तरह "If A, then B" कहने का मतलब है A को मानकर (suppose करके) B पर अपना भरोसा Pr(B | A) जताना।',
          simpleDeepHi:
            'Edgington (1986) दोनों तरह की truth-conditional theories पर दो कसौटियां आजमाती हैं: (1) Credence Equation (Adams’s Thesis), जहां किसी समझदार इंसान का "If A, B" पर भरोसा Pr(B | A) के बराबर होता है; और (2) David Lewis के Triviality Results, जो गणित से साबित करते हैं कि कोई भी ऐसा proposition नहीं हो सकता जिसकी probability हर belief state में Pr(B | A) के बराबर रहे—इसलिए conditionals non-truth-conditional हैं।',
          layer1_whatIsIt:
            'Dorothy Edgington (1986, 2003) argues that ordinary indicative conditionals do not have truth-conditions at all—they do not state propositions that are true or false. Instead, uttering or believing “If A, then B” is a suppositional act: judging or expressing confidence in B under the supposition of A, measured by conditional probability Pr(B | A).',
          layer2_whyItMattersAndAnalogy:
            'Compare a conditional bet: “I bet you 100 rupees that if it rains tomorrow, the match will be cancelled.” If it does NOT rain tomorrow, nobody wins or loses—the bet is simply called off rather than won by default! Edgington holds that ordinary indicative conditionals work like hypothetical commitments or conditional bets rather than descriptions of how the world is when ¬A holds.',
          layer3_deepMechanism:
            'In “Do conditionals have truth-conditions?” (1986, pp. 3–30), Edgington attacks both truth-functional and possible-world truth-conditional accounts through two decisive tests: (1) The Credence Equation (Adams’s Thesis): A rational agent’s degree of belief in “If A, then B” equals Pr(B | A) (provided Pr(A) > 0). Wait—can ANY proposition X systematically satisfy Pr(X) = Pr(B | A) across all probability distributions? By David Lewis’s triviality results, NO proposition (truth-conditional content) can have Pr(X) = Pr(B | A) in general without collapsing into triviality (forcing at most a handful of probability values)! (2) Rejection of Material and Selection-Function Alternatives: Material implication fails because Pr(A ⊃ B) ≥ Pr(¬A), making “If A, then B” near-certain whenever A is unlikely; and Stalnaker’s possible-worlds proposition A > B also cannot equal Pr(B | A) across all rational belief states. Conclusion: Indicative conditionals express conditional credences (epistemic endorsements of B on the supposition A) rather than propositions with truth-conditions.',
          layer4_dialecticalObjections:
            'Truth-conditionalists raise two fierce objections: First, how can we validly use conditionals inside deductive arguments like Modus Ponens if they lack truth-values? (Edgington replies using probabilistic validity / uncertainty preservation: the uncertainty of a conclusion never exceeds the sum of the uncertainties of the premises.) Second, what happens when conditionals are embedded inside negations, disjunctions, conjunctions, or quantifiers? This is Kölbel’s (2000) central target.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Edgington does NOT say conditionals are meaningless! They have rich cognitive, inferential, and communicative meaning—governed by suppositional reasoning and conditional probability—even though they lack truth-conditions. Also distinguish Edgington from Jackson: Jackson keeps material truth-conditions and makes Pr(B | A) an assertibility rule; Edgington drops truth-conditions altogether.',
          primarySource:
            'Edgington, D. (1986), “Do conditionals have truth-conditions?”, Crítica 18(52), 3–30; Edgington (2003), Mind & Language 18(4), 380–401.',
          recallAnchor:
            'Edgington: No truth-conditions; “If A, B” = endorsing B under supposition A (Pr(B | A)), motivated by Adams’s Equation + Lewis’s triviality.'
        },
        {
          id: 'u4_c2',
          name: '“What If?” Suppositional Reasoning and Epistemic Uncertainty',
          tier: 'Advanced',
          simpleBasicsHi:
            '"What if?" (2003) में Edgington दिखाती हैं कि इंसान अनिश्चित हालात में सत्य-असत्य की तालिका नहीं देखता, बल्कि मन में simulation चलाता है। जब आप दोस्त से पूछते हैं "अगर ट्रेन cancel हो गई, तो क्या तुम बस लोगे?" या आदेश देते हैं "अगर अलार्म बजे, तो बाहर निकल जाना," तो साफ दिखता है कि ये कोई सच-झूठ बताने वाले वाक्य नहीं, बल्कि किसी supposition के तहत सोचे गए सवाल और निर्देश हैं।',
          simpleDeepHi:
            'Edgington (2003) suppositionalism के पक्ष में तीन सबूत देती हैं: (1) Conditional questions और imperatives जिनका कोई truth-value नहीं होता; (2) Psychology के "defective truth-table" प्रयोग, जहां लोग झूठे antecedent वाले "if" को सच कहने के बजाय "irrelevant / void" मानते हैं; और (3) Uncertain modus ponens जैसी inference rules जो probabilistically coherent रहती हैं।',
          layer1_whatIsIt:
            'In “What if? Questions about conditionals” (2003), Edgington extends her suppositional account to cognitive psychology, conditional questions, and human hypothetical reasoning, showing how agents navigate uncertainty by mentally simulating “what if A?” rather than evaluating truth-tables or distant worlds.',
          layer2_whyItMattersAndAnalogy:
            'When you ask a friend, “What if the train is cancelled—will you take a bus?” you are not asking about the truth-value of a disjunction (“Either the train isn’t cancelled or you’ll take a bus”). You are inviting them to temporarily add “the train is cancelled” to their stock of assumptions and evaluate “take a bus” from inside that hypothetical stance (the Ramsey Test).',
          layer3_deepMechanism:
            'Edgington (2003, pp. 380–401) marshals three lines of evidence for the suppositional framework: (1) Conditional Questions and Imperatives: Questions like “If it rains, will we stay inside?” and commands like “If the alarm rings, exit immediately” visibly do NOT express propositions with truth-conditions; rather, the antecedent A restricts the scope of the speech act (conditional question / conditional command) to the supposition A. Assertive indicative conditionals behave uniformly as conditional assertions/suppositional judgments. (2) Psychological Evidence on Truth-Table Tasks: Empirical studies of reasoning (such as the Wason selection task and conditional probability tasks) show that ordinary thinkers do not treat ¬A cases as verifying “If A, then B” (the “defective truth-table” intuition, where ¬A cases are treated as irrelevant); instead, their judgments align closely with conditional probability Pr(B | A). (3) Exportation and Importation: Sentences like “If A and B, then C” and “If A, then if B, then C” sound naturally equivalent—matching conditional probability Pr(C | A ∧ B)—whereas possible-worlds and material accounts struggle to capture both without distortion.',
          layer4_dialecticalObjections:
            'Critics object that psychological intuitions about “irrelevant” ¬A cases might reflect pragmatic focus rather than absence of semantic truth-values, and that non-truth-conditionalism still owes a fully compositional semantics when “if” appears inside complex logical or quantificational constructions.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Notice how Edgington uses conditional questions (“If A, is B true?”) and conditional imperatives (“If A, do B!”) as positive evidence: neither can be analyzed by truth-functional A ⊃ B, yet both work seamlessly on the suppositional model where A sets a hypothetical context for the main clause.',
          primarySource:
            'Edgington, D. (2003), “What if? Questions about conditionals”, Mind & Language 18(4), 380–401.',
          recallAnchor:
            'Edgington (2003): Conditional questions, imperatives, and empirical “defective truth-table” data confirm suppositionalism over truth-tables.'
        },
        {
          id: 'u4_c3',
          name: 'Kölbel on Compounds of Conditionals and Quantification',
          tier: 'Expert',
          simpleBasicsHi:
            'Max Kölbel (2000) Edgington से एक सीधा सवाल पूछते हैं—जिसे Frege–Geach embedding problem कहते हैं। आप एक अकेले नियम "अगर यहां गाड़ी खड़ी की, तो जुर्माना लगेगा" को बिना सच-झूठ के समझा सकते हैं, लेकिन "हर वो गाड़ी मालिक जो एक घंटे से ज्यादा रुकेगा, अगर यहां पार्क करेगा तो जुर्माना देगा" या दो अलग-अलग शर्तों के "and" को कैसे समझाएंगे? यहीं पर बिना truth-values के अर्थ जोड़ना मुश्किल हो जाता है।',
          simpleDeepHi:
            'Kölbel (2000) दिखाते हैं कि Edgington सरल negations ("Not (if A, B)" को "If A, ¬B" के रूप में) और एक ही antecedent वाली iterations को तो जैसे-तैसे संभाल लेती हैं, लेकिन अलग-अलग antecedents वाले conditionals के conjunctions और quantified conditionals (∀x (if Fx, Gx)) में compositional semantics का बड़ा gap सामने आ जाता है।',
          layer1_whatIsIt:
            'In “Edgington on compounds of conditionals” (2000), Max Kölbel tests Edgington’s non-truth-conditional expressivism against the Frege–Geach embedding problem, arguing that while Edgington sketches ad hoc treatments of negations, disjunctions, and iterated conditionals, her framework breaks down on conjunctions of conditionals and quantified conditionals.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a rulebook without truth-values: you might explain a single rule (“If you park here, you pay a fine”) as an instruction rather than a true/false statement. But how do you explain “Every car owner who parks here pays a fine if they stay over an hour” or “Either (if A, B) and (if C, D), or else E”? Standard compositional logic builds complex sentences out of the truth-values of their parts; if conditionals lack truth-values, how does the composer assemble them?',
          layer3_deepMechanism:
            'Kölbel (2000, pp. 97–108) examines Edgington’s non-truth-conditional programme step by step: Step 1 (Edgington’s Partial Repairs): Edgington had proposed bespoke paraphrases or probabilistic interpretations for simple embeddings—e.g. interpreting “Not (if A, then B)” as “If A, then not B”, “If A, then if B, then C” via Import–Export as “If A ∧ B, then C”, and certain disjunctions of conditionals. Step 2 (Conjunctions of Conditionals): Consider “If A, then B, and if C, then D” (e.g., “If the switch is up, the red light is on, and if the switch is down, the green light is on”). Edgington cannot simply treat the conjunction as having truth-conditions without giving its conjuncts truth-conditions, nor can a single conditional probability easily represent a compound of two conditionals with *distinct* antecedents A and C—especially when that conjunction is itself negated or disjoined! Step 3 (Quantification into Conditional Contexts): Kölbel’s sharpest blow targets quantified sentences such as “Every student will pass if they study” or “Someone will get angry if you open that door.” Here a quantifier (“every x”, “some x”) binds a variable inside an unasserted conditional open formula (“if x studies, x will pass”). Standard Tarskian semantics defines truth of ∀x φ(x) and ∃x φ(x) via satisfaction of φ(x) by objects. If “if Fx, then Gx” has no truth-conditions (no satisfaction conditions), expressivism lacks a systematic compositional rule for quantified conditionals.',
          layer4_dialecticalObjections:
            'Suppositionalists and modern expressivists explore non-classical three-valued or trivalent/probabilistic logics (such as De Finetti-style conditional events, Adams’s p-validity, or Gibbardian/relational expressivism) to handle conjunctions and quantifiers without classical truth-conditions. Kölbel’s critique forces non-truth-conditionalists either to construct a full compositional non-truth-conditional semantics or to concede that quantified conditionals betray hidden truth-conditional structure.',
          layer5_expertFrontierAndTrap:
            'Exam trap: Do NOT summarize Kölbel (2000) as merely saying “Edgington can’t handle Modus Ponens” or “Edgington can’t handle negated conditionals.” Kölbel explicitly acknowledges Edgington’s proposed treatments of negation, disjunction, and iteration, and focuses his sharpest critique on **conjunctions of conditionals** (especially embedded ones) and **quantification into conditionals**.',
          primarySource:
            'Kölbel, M. (2000), “Edgington on compounds of conditionals”, Mind 109(433), 97–108.',
          recallAnchor:
            'Kölbel (2000): Edgington handles simple negations/iterations, but conjunctions with distinct antecedents and quantified conditionals (“∀x (if Fx, Gx)”) expose a compositional gap.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Edgington’s Dilemma Against Truth-Conditional Theories',
          proponent: 'Dorothy Edgington',
          sourceWork: '“Do conditionals have truth-conditions?”, Crítica 18(52) (1986), 3–30; “What if?”, Mind & Language 18(4) (2003), 380–401',
          premises: [
            'P1: Any adequate theory of indicative conditionals must respect the Equation: a rational agent’s degree of belief in “If A, then B” equals the conditional probability Pr(B | A) (whenever Pr(A) > 0).',
            'P2: If “If A, then B” expressed a proposition X with truth-conditions, then rational degree of belief in the conditional would have to equal Pr(X), the probability that X is true.',
            'P3: On the material account (X = A ⊃ B), Pr(A ⊃ B) systematically exceeds Pr(B | A) whenever Pr(A) < 1 and Pr(B | A) < 1; and by Lewis’s triviality results, no possible-world truth-condition X can satisfy Pr(X) = Pr(B | A) across all rational probability functions.'
          ],
          bridgeRule:
            'No truth-conditional proposition can universally track conditional probability (Triviality + Material Mismatch).',
          conclusion:
            'Therefore, indicative conditionals do not have truth-conditions; they express conditional credences / endorsements under supposition.',
          classicObjection:
            'Kölbel (2000) and truth-conditionalists object that if conditionals lack truth-conditions, then embedded compounds—especially conjunctions of conditionals and quantified conditionals—cannot be given a systematic compositional semantics (the Frege–Geach problem).',
          counterReply:
            'Edgington contends that genuine compounds of conditionals are rarer and more constrained than classical syntax suggests, often reducing via Import–Export or conditional-probability combinations, though Kölbel presses that quantified cases remain unresolved.',
          simpleSummaryHi:
            'Dorothy Edgington का मुख्य तर्क Adams की Equation से चलता है कि ’If A, then B’ में समझदार व्यक्ति के विश्वास की मात्रा conditional probability Pr(B | A) के बराबर होनी चाहिए। अगर conditional का कोई truth-conditional proposition X होता तो Pr(X) हमेशा Pr(B | A) के बराबर होना चाहिए था, लेकिन material conditional (A ⊃ B) में Pr(A ⊃ B) अक्सर Pr(B | A) से ज्यादा होता है और David Lewis के triviality results दिखाते हैं कि कोई भी दूसरा proposition भी हर जगह यह शर्त पूरी नहीं कर सकता। इसलिए Edgington निष्कर्ष निकालती हैं कि indicative conditionals के truth-conditions नहीं होते, वे सिर्फ supposition के तहत conditional credences जताते हैं; Kölbel (2000) इस पर embedded compounds और quantifiers की बड़ी चुनौती रखते हैं, जबकि Edgington कहती हैं कि असली यौगिक conditionals कम होते हैं और अक्सर Import–Export से सरल हो जाते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Kölbel’s Embedding and Quantification Objection to Edgington',
          proponent: 'Max Kölbel',
          sourceWork: '“Edgington on compounds of conditionals”, Mind 109(433) (2000), 97–108',
          premises: [
            'P1: Natural language routinely embeds indicative conditionals inside conjunctions with distinct antecedents (“(If A, B) ∧ (If C, D)”) and within the scope of quantifiers (“For every x, if Fx then Gx” / “For some x, if Fx then Gx”).',
            'P2: Standard compositional semantics accounts for complex sentences and quantified claims by assigning truth/satisfaction conditions to constituent clauses and combining them recursively.',
            'P3: Edgington’s suppositional expressivism denies truth-conditions to conditionals, offering case-by-case paraphrases for negations and iterated conditionals that do not generalize to arbitrary conjunctions or variable-binding quantification.'
          ],
          bridgeRule:
            'Without a systematic recursive alternative to satisfaction/truth-conditions, expressivism fails compositional adequacy for compound and quantified conditionals.',
          conclusion:
            'Edgington’s non-truth-conditional account fails to provide an adequate general semantics for compounds of conditionals and quantified conditional statements.',
          classicObjection:
            'Expressivists reply that one can formulate a non-truth-conditional probabilistic or three-valued logic (or revise how quantifiers interact with suppositional speech acts) rather than capitulating to classical material implication.',
          counterReply:
            'Kölbel notes that any such compositional machinery either covertly reintroduces semantic values indistinguishable from truth/satisfaction conditions or still struggles to preserve Edgington’s Equation inside nested compounds.',
          simpleSummaryHi:
            'Max Kölbel (2000) Edgington के non-truth-conditional expressivism पर compositional semantics की बड़ी आपत्ति उठाते हैं। आम भाषा में हम अलग-अलग antecedents वाले conditionals को जोड़ते हैं (’(If A, B) ∧ (If C, D)’) और उन्हें quantifiers के अंदर भी रखते हैं (’∀x (if Fx, Gx)’), जिनकी व्याख्या मानक semantics में घटकों के truth/satisfaction conditions से होती है। Edgington ने negation और stacked conditionals के लिए अलग-अलग paraphrases तो दिए हैं, पर वे conjunctions और quantified conditionals के लिए कोई व्यवस्थित नियम नहीं दे पातीं; expressivists तीन-मूल्य या probabilistic logic का सुझाव देते हैं, पर Kölbel कहते हैं कि ऐसा कोई भी compositional तंत्र या तो चुपके से truth-conditions वापस ले आता है या सामान्य तर्क की व्याख्या नहीं कर पाता।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Suppositional Theory (The Equation)',
          transliteration: 'Pr(If A, B) = Pr(B | A)',
          tradition: 'Probabilistic / Non-Truth-Conditional Semantics',
          literalMeaning: 'Evaluating B under the supposition of A',
          technicalMeaning:
            'Edgington’s thesis (building on Ramsey and Adams) that asserting or believing “If A, then B” expresses conditional credence Pr(B | A) rather than a truth-conditional proposition.',
          simpleMeaningHi:
            'Suppositional Theory (The Equation) Edgington का सिद्धांत है (Ramsey और Adams पर आधारित) कि ’If A, then B’ कोई truth-conditional proposition नहीं बताता, बल्कि A को मानकर (supposition पर) B की conditional probability Pr(B | A) व्यक्त करता है।',
          contrastTerm: 'Truth-Conditional Equivalence Thesis',
          sourceAnchor: 'Edgington (1986), pp. 3–30; Edgington (2003), pp. 380–401'
        },
        {
          term: 'Triviality Results',
          tradition: 'Formal Epistemology & Philosophy of Language',
          literalMeaning: 'Collapse of conditional-probability truth-conditions',
          technicalMeaning:
            'David Lewis’s theorems proving that no propositional truth-condition X can generally satisfy Pr(X) = Pr(B | A) across all rational probability functions without trivializing the probability space.',
          simpleMeaningHi:
            'Triviality Results David Lewis के गणितीय प्रमेय हैं जो साबित करते हैं कि कोई भी truth-conditional proposition X सभी rational probability functions में हमेशा Pr(X) = Pr(B | A) पूरा नहीं कर सकता, वरना पूरा probability space बेकार (trivial) हो जाता है।',
          contrastTerm: 'Jacksonian Robustness Hybrid',
          sourceAnchor: 'Edgington (1986), pp. 3–30'
        },
        {
          term: 'Frege–Geach Problem (for Conditionals)',
          tradition: 'Meta-Semantics / Expressivism',
          literalMeaning: 'Problem of unasserted embedded clauses',
          technicalMeaning:
            'The challenge demanding that any non-truth-conditional (expressivist) theory explain how conditionals contribute systematically to the meaning of larger sentences when embedded under negation, conjunction, disjunction, or quantifiers.',
          simpleMeaningHi:
            'Frege–Geach Problem (for Conditionals) वह बड़ी चुनौती है कि अगर conditionals के truth-conditions नहीं होते, तो negation, conjunction, disjunction या quantifiers के अंदर छिपे unasserted conditional वाक्यों का अर्थ व्यवस्थित ढंग से कैसे बनेगा।',
          contrastTerm: 'Compositional Truth-Conditional Semantics',
          sourceAnchor: 'Kölbel (2000), pp. 97–108'
        },
        {
          term: 'Quantified Conditionals',
          transliteration: '∀x (Fx → Gx) / ∃x (Fx → Gx)',
          tradition: 'Compositional Semantics',
          literalMeaning: 'Conditionals inside universal or existential quantifiers',
          technicalMeaning:
            'Statements where a quantifier binds variables inside an embedded conditional clause; pressed by Kölbel (2000) as a decisive test that Edgington’s expressivism cannot handle without satisfaction conditions.',
          simpleMeaningHi:
            'Quantified Conditionals वे वाक्य हैं जहाँ कोई universal या existential quantifier अंदरूनी conditional clause के variables को बांधता है (जैसे ∀x (if Fx, Gx))। Kölbel (2000) इसे Edgington के expressivism के खिलाफ निर्णायक परीक्षा मानते हैं।',
          contrastTerm: 'Unembedded Indicative Conditional',
          sourceAnchor: 'Kölbel (2000), pp. 97–108'
        }
      ]
    }
  ],
  assessments: {
    mcqs: [
      {
        id: 'dse65_q01',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'The truth-functional account',
        sourceAnchor: 'Strawson (1952), pp. 78–90',
        stem: 'On the classical truth-functional analysis of “If P, then Q” as the material conditional P ⊃ Q, under which exact combination of truth-values is the conditional false?',
        stemHi: '’If P, then Q’ के classical truth-functional विश्लेषण यानी material conditional P ⊃ Q में, truth-values के किस सटीक मेल पर यह conditional गलत (false) होता है?',
        options: [
          'When P is true and Q is false',
          'When P is false and Q is false',
          'When P is false and Q is true',
          'When P and Q share no causal or inferential connection'
        ],
        optionsHi: [
          'जब P सच (true) हो और Q गलत (false) हो',
          'जब P गलत (false) हो और Q भी गलत (false) हो',
          'जब P गलत (false) हो और Q सच (true) हो',
          'जब P और Q के बीच कोई causal या तार्किक संबंध न हो',
        ],
        correctIndex: 0,
        correctExplanation:
          'A material conditional P ⊃ Q (equivalent to ¬(P ∧ ¬Q) and ¬P ∨ Q) is false if and only if its antecedent P is true and its consequent Q is false. In all other three rows of the truth-table, P ⊃ Q evaluates to true.',
        teachingTakeaway:
          'The lone falsity row (T/F → F) is the exact point of agreement between material implication and ordinary indicative conditionals; all controversy centers on the ¬P and Q rows.',
        explanationHi:
          'सही उत्तर (A) है। Material conditional P ⊃ Q (जो ¬(P ∧ ¬Q) और ¬P ∨ Q के बराबर है) केवल एक ही स्थिति में गलत होता है — जब antecedent P सच हो और consequent Q गलत हो। बाकी तीनों पंक्तियों में यह सच होता है, और विवाद भी उन्हीं ¬P और Q वाली पंक्तियों पर है।',
        distractorAnalysis: {
          1: {
            trapName: 'Conjunction Confusion',
            whyTempting: 'Students sometimes confuse “If P, then Q” with “P and Q” or expect two false clauses to yield a false whole.',
            refutation: 'On the material conditional P ⊃ Q ≡ ¬P ∨ Q, when P is false, ¬P is true, making the entire conditional true regardless of Q’s falsity.'
          },
          2: {
            trapName: 'Biconditional Reversal',
            whyTempting: 'In pragmatic speech, “If P, then Q” is sometimes strengthened by perfection to “If and only if P, then Q”, which fails when P is false and Q is true.',
            refutation: 'Material implication is one-directional (P ⊃ Q), not a biconditional (P ↔ Q); a true consequent Q guarantees P ⊃ Q is true even when P is false.'
          },
          3: {
            trapName: 'Relevance-Connection Importation',
            whyTempting: 'Strawson (1952) notes that ordinary speakers demand a grounding connection between P and Q.',
            refutation: 'Material implication is purely truth-functional and ignores relevance or causal connection; relevance is precisely what non-truth-functionalists add and materialists treat pragmatically.'
          }
        }
      },
      {
        id: 'dse65_q02',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Material paradoxes of implication',
        sourceAnchor: 'Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39',
        stem: 'Which formal theorem of classical propositional logic captures the “negated conditional paradox” discussed in critiques of translating ordinary “if” by the hook (⊃)?',
        stemHi: 'Classical propositional logic का कौन-सा प्रमेय ’negated conditional paradox’ को दर्शाता है, जिसकी चर्चा आम ’if’ को hook (⊃) मानने की आलोचनाओं में होती है?',
        options: [
          '¬(P ⊃ Q) ⊢ ¬P ∧ Q',
          '¬(P ⊃ Q) ⊢ P ∧ ¬Q',
          '¬(P ⊃ Q) ⊢ ¬P ∨ ¬Q',
          '¬(P ⊃ Q) ⊢ P ⊃ ¬Q'
        ],
        optionsHi: [
          '¬(P ⊃ Q) ⊢ ¬P ∧ Q (P को गलत और Q को सच मानना)',
          '¬(P ⊃ Q) ⊢ P ∧ ¬Q (P को सच और Q को गलत मानना)',
          '¬(P ⊃ Q) ⊢ ¬P ∨ ¬Q (P या Q में से किसी एक का गलत होना)',
          '¬(P ⊃ Q) ⊢ P ⊃ ¬Q (P होने पर Q का गलत होना)',
        ],
        correctIndex: 1,
        correctExplanation:
          'Since P ⊃ Q is equivalent to ¬(P ∧ ¬Q), negating it yields ¬¬(P ∧ ¬Q), i.e., P ∧ ¬Q. Thus, denying a material conditional classically entails affirming its antecedent P and denying Q—a striking mismatch with ordinary denials such as “It is not the case that if you strike the match, it will light.”',
        teachingTakeaway:
          'Check negated conditionals carefully: ¬(P ⊃ Q) forces P to be true, whereas ordinary speakers deny “If P, Q” without committing themselves to P’s occurrence.',
        explanationHi:
          'सही उत्तर (B) है। चूंकि P ⊃ Q का अर्थ ¬(P ∧ ¬Q) है, इसलिए उसका negation यानी ¬(P ⊃ Q) सीधे P ∧ ¬Q दे देता है। इसका मतलब है कि material conditional से इनकार करने पर आपको P को सच मानना पड़ता है, जबकि आम बोलचाल में ऐसा नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Reversed Polarity Trap',
            whyTempting: 'Swapping which component is negated occurs easily when mentally negating ¬P ∨ Q without applying De Morgan’s Law properly.',
            refutation: 'By De Morgan’s Law, ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q, not ¬P ∧ Q.'
          },
          2: {
            trapName: 'Disjunctive Negation Slip',
            whyTempting: 'Applying De Morgan’s Law to ¬(P ∧ Q) yields ¬P ∨ ¬Q, which students misapply to ¬(P ⊃ Q).',
            refutation: 'P ⊃ Q is ¬P ∨ Q, not P ∧ Q; its negation is a conjunction (P ∧ ¬Q), not a disjunction.'
          },
          3: {
            trapName: 'Conditional Negation Scope Shift',
            whyTempting: 'In natural language, “not (if P, then Q)” is often interpreted as “if P, then not Q” (conditional negation / external-to-internal scope shift).',
            refutation: 'While ordinary intuition (and Edgington’s theory) links denying “If P, Q” to “If P, ¬Q”, in classical logic P ⊃ ¬Q is true whenever ¬P holds, whereas ¬(P ⊃ Q) requires P ∧ ¬Q.'
          }
        }
      },
      {
        id: 'dse65_q03',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'The truth-functional account and Clark’s “Ifs and hooks”',
        sourceAnchor: 'Clark (1971), “Ifs and hooks”, Analysis 32(2), 33–39; Strawson (1952), pp. 78–90',
        stem: 'In “Ifs and hooks” (1971), how does Michael Clark engage with the Strawsonian orthodoxy against equating ordinary “if” with the truth-functional hook (⊃)?',
        stemHi: '’Ifs and hooks’ (1971) में Michael Clark आम ’if’ को truth-functional hook (⊃) न मानने की Strawsonian परंपरा से कैसे निपटते हैं?',
        options: [
          'He abandons truth-functional logic entirely in favour of Stalnaker’s possible-world selection function.',
          'He argues that indicative conditionals are meaningless speech acts with no truth-values.',
          'He scrutinizes anti-hook counterexamples for non-variable factual conditionals and defends the viability of truth-functional evaluation against hasty ordinary-language rejections.',
          'He proves that conversational implicatures are non-cancellable and must be replaced by conventional robustness.'
        ],
        optionsHi: [
          'वे truth-functional logic को पूरी तरह छोड़कर Stalnaker की possible-world selection function अपना लेते हैं।',
          'वे तर्क देते हैं कि indicative conditionals बेमतलब speech acts हैं जिनका कोई truth-value नहीं होता।',
          'वे गैर-परिवर्तनीय factual conditionals पर anti-hook उदाहरणों की बारीक जांच करते हैं और जल्दबाजी में की गई ordinary-language आलोचनाओं के खिलाफ truth-functional मूल्यांकन का बचाव करते हैं।',
          'वे साबित करते हैं कि conversational implicatures cancel नहीं हो सकते और उनकी जगह conventional robustness लेना चाहिए।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Clark (1971) examines the mid-century anti-hook orthodoxy exemplified by Strawson (1952), testing standard objections about negated conditionals and ungrounded antecedents on factual conditionals, and arguing that truth-functional analysis withstands several standard ordinary-language criticisms.',
        teachingTakeaway:
          'Unit 1 pairs Strawson’s critique (1952) with two pro-hook rejoinders: Clark’s analytical defence on factual conditionals (1971) and Grice’s conversational-implicature framework (1989).',
        explanationHi:
          'सही उत्तर (C) है। Clark (1971) Strawson (1952) की anti-hook आलोचनाओं — जैसे negated conditionals और ungrounded antecedents — को factual conditionals पर परखते हैं और दिखाते हैं कि truth-functional विश्लेषण को इतनी आसानी से खारिज नहीं किया जा सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Unit 3 Anachronism',
            whyTempting: 'Possible-worlds semantics appears later in the syllabus and is the most famous non-truth-functional alternative.',
            refutation: 'Clark (1971) does not adopt Stalnaker’s possible-world selection function; his paper defends aspects of the truth-functional hook for factual conditionals.'
          },
          1: {
            trapName: 'Edgington Attribution Error',
            whyTempting: 'Non-truth-conditionalism is a major Unit 4 theme.',
            refutation: 'Denying truth-conditions to conditionals is Dorothy Edgington’s position (1986, 2003), not Michael Clark’s (1971).'
          },
          3: {
            trapName: 'Jackson Attribution Error',
            whyTempting: 'Both Clark and Jackson defend the hook, making their arguments easy to conflate.',
            refutation: 'The non-cancellability objection to Grice and the conventional robustness thesis belong to Frank Jackson (1979) in Unit 2.'
          }
        }
      },
      {
        id: 'dse65_q04',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Conversational Implicature',
        sourceAnchor: 'Grice (1989), pp. 22–40 & 58–85',
        stem: 'Consider Assertion [A] and Reason [R] in the context of Grice (1989):\n[A]: For Grice, asserting “If P, then Q” when one knows ¬P to be true makes the utterance misleading without rendering it semantically false.\n[R]: Under the Maxim of Quantity, asserting the weaker material conditional P ⊃ Q when one can assert the stronger ¬P conversationally implicates that one lacks grounds for ¬P and possesses an indirect, non-truth-functional ground connecting P to Q.',
        stemHi: 'Grice (1989) के संदर्भ में Assertion [A] और Reason [R] पर विचार करें:\n[A]: Grice के अनुसार, जब कोई जानता है कि ¬P सच है तब ’If P, then Q’ बोलना बात को गुमराह करने वाला बनाता है, पर उसे semantically गलत नहीं बनाता।\n[R]: Maxim of Quantity के तहत, जब वक्ता ज्यादा मजबूत ¬P बोल सकता है तब कमजोर material conditional P ⊃ Q बोलने से यह conversational implicature निकलता है कि उसके पास ¬P का सबूत नहीं है और P व Q के बीच कोई indirect गैर-truth-functional आधार है।',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].'
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Grice preserves the material conditional P ⊃ Q as “what is said” (so knowing ¬P makes P ⊃ Q literally true, not false), while invoking the Cooperative Principle—specifically the Maxim of Quantity and the Indirectness Condition—to explain why asserting P ⊃ Q when one knows ¬P is pragmatically misleading.',
        teachingTakeaway:
          'In Gricean pragmatics, falsity of conversational implicature does not entail falsity of what is literally said.',
        explanationHi:
          'सही उत्तर (D) है। Grice ’what is said’ (semantic अर्थ) के रूप में P ⊃ Q को बचाए रखते हैं, इसलिए ¬P सच होने पर वाक्य literally सच रहता है; लेकिन Maxim of Quantity और Indirectness Condition की वजह से ऐसा बोलना सुनने वाले को pragmatically गुमराह करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Disconnect',
            whyTempting: 'Students might verify both [A] and [R] independently without noticing that [R] states the exact mechanism generating [A].',
            refutation: 'It is precisely because Quantity and the Indirectness Condition are conversational implicatures (rather than semantic entailments) that violating them renders the utterance misleading while leaving P ⊃ Q true.'
          },
          1: {
            trapName: 'Maxim Misattribution',
            whyTempting: 'Some students recall only the Maxim of Quality (“do not say what you lack adequate evidence for”) and doubt Quantity’s role.',
            refutation: 'Grice explicitly relies on Quantity (“make your contribution as informative as is required”) to rule out asserting the weaker ¬P ∨ Q when one knows ¬P or Q.'
          },
          2: {
            trapName: 'Semantic-Pragmatic Conflation',
            whyTempting: 'Following Strawson, one might think asserting “If P, Q” when knowing ¬P makes the statement false.',
            refutation: 'For Grice, what is said is strictly P ⊃ Q, which is true whenever ¬P holds.'
          }
        }
      },
      {
        id: 'dse65_q05',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Conversational Implicature and Indirectness Condition',
        sourceAnchor: 'Grice (1989), pp. 22–40 & 58–85',
        stem: 'Which of the following statements accurately characterize Grice’s (1989) theory of indicative conditionals?\nI. The “Indirectness Condition” (that a non-truth-functional ground links P and Q) is part of the semantic truth-conditions of “If P, then Q”.\nII. Conversational implicatures generated by the Maxim of Quantity are in principle cancellable without logical contradiction.\nIII. In “Indicative conditionals”, Grice argues that a speaker who knows Q directly should normally assert Q rather than “If P, then Q”.\nIV. Both Strawson (1952) and Grice (1989) hold that ¬P ⊢ “If P, then Q” is semantically valid.',
        stemHi: 'Grice (1989) की indicative conditionals थ्योरी के बारे में इनमें से कौन-से कथन सही हैं?\nI. ’Indirectness Condition’ (कि P और Q को कोई गैर-truth-functional आधार जोड़ता है) ’If P, then Q’ के semantic truth-conditions का हिस्सा है।\nII. Maxim of Quantity से बनने वाले conversational implicatures बिना तार्किक विरोधाभास के सिद्धांततः cancel किए जा सकते हैं।\nIII. ’Indicative conditionals’ में Grice कहते हैं कि जो वक्ता सीधे Q जानता है, उसे आमतौर पर ’If P, then Q’ के बजाय सीधे Q बोलना चाहिए।\nIV. Strawson (1952) और Grice (1989) दोनों मानते हैं कि ¬P ⊢ ’If P, then Q’ semantically valid है।',
        options: [
          'II and III only',
          'I and III only',
          'II, III, and IV only',
          'I, II, and IV only'
        ],
        optionsHi: [
          'केवल II और III',
          'केवल I और III',
          'केवल II, III, और IV',
          'केवल I, II, और IV',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements II and III are accurate: Gricean conversational implicatures are cancellable and driven by Quantity (do not assert the weaker P ⊃ Q when you know ¬P or Q). Statement I is false because Grice makes the Indirectness Condition a conversational implicature, NOT a semantic truth-condition. Statement IV is false because Strawson rejects equating ordinary “if” with the hook.',
        teachingTakeaway:
          'For Grice, the Indirectness Condition belongs strictly to pragmatics (implicature), never semantics (what is said).',
        explanationHi:
          'सही उत्तर (A) है। कथन II और III Grice के विचार को सटीक बताते हैं। कथन I गलत है क्योंकि Grice Indirectness Condition को pragmatics (implicature) में रखते हैं, semantics में नहीं; और कथन IV गलत है क्योंकि Strawson ¬P ⊢ ’If P, then Q’ की semantic validity को खारिज करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Semantics–Implicature Collapse',
            whyTempting: 'Because Grice devotes significant space to the Indirectness Condition, students mistake it for an added truth-condition.',
            refutation: 'Adding the Indirectness Condition to truth-conditions would abandon the material-conditional analysis that Grice is explicitly defending.'
          },
          2: {
            trapName: 'Strawson Assimilation Error',
            whyTempting: 'Strawson discusses the hook at length, tempting careless readers to attribute material validity to him.',
            refutation: 'Strawson (1952, pp. 78–90) argues against equating natural-language “if” with the hook and denies that ¬P alone makes ordinary conditionals true.'
          },
          3: {
            trapName: 'Double Attribution Trap',
            whyTempting: 'Combines both the Indirectness-as-semantics error and the Strawson assimilation error.',
            refutation: 'Neither I nor IV holds in the primary texts of Strawson (1952) and Grice (1989).'
          }
        }
      },
      {
        id: 'dse65_q06',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Conditionals and their assertions',
        sourceAnchor: 'Jackson (1979), “On assertion and indicative conditionals”, Philosophical Review 88(4), 565–589',
        stem: 'In “On assertion and indicative conditionals” (1979), what core thesis does Frank Jackson defend regarding the semantics and assertibility of indicative conditionals?',
        stemHi: '’On assertion and indicative conditionals’ (1979) में Frank Jackson indicative conditionals के semantics और assertibility के बारे में कौन-सा मुख्य सिद्धांत बचाते हैं?',
        options: [
          'Indicative conditionals have neither truth-conditions nor assertibility conditions.',
          'Indicative conditionals have material truth-conditions (P ⊃ Q), while their assertibility is governed conventionally by conditional probability Pr(Q | P) via robustness.',
          'Indicative conditionals express Stalnaker’s possible-world selection function f(P, w), not P ⊃ Q.',
          'The impropriety of asserting “If P, then Q” when P is very improbable is a purely cancellable Gricean conversational implicature.'
        ],
        optionsHi: [
          'Indicative conditionals के न तो truth-conditions होते हैं और न ही assertibility conditions।',
          'Indicative conditionals के material truth-conditions (P ⊃ Q) होते हैं, जबकि उनकी assertibility robustness के जरिए conventionally conditional probability Pr(Q | P) से तय होती है।',
          'Indicative conditionals P ⊃ Q नहीं, बल्कि Stalnaker की possible-world selection function f(P, w) व्यक्त करते हैं।',
          'जब P की संभावना बहुत कम हो तब ’If P, then Q’ बोलने की अनुपयुक्तता सिर्फ एक cancellable Gricean conversational implicature है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Jackson (1979) retains the Equivalence Thesis—that “If P, then Q” has the truth-conditions of P ⊃ Q—while rejecting Grice’s conversational account in favour of a conventional-implicature assertibility rule: robustness of P ⊃ Q with respect to P, which equals high conditional probability Pr(Q | P).',
        teachingTakeaway:
          'Jackson = Material Truth-Conditions (P ⊃ Q) + Conventional Assertibility Condition (high Pr(Q | P)).',
        explanationHi:
          'सही उत्तर (B) है। Jackson (1979) Equivalence Thesis (truth-condition = P ⊃ Q) को बनाए रखते हैं, लेकिन Grice की conversational थ्योरी छोड़कर conventional assertibility नियम लाते हैं — यानी P ⊃ Q की robustness, जो ऊँचे Pr(Q | P) के बराबर है।',
        distractorAnalysis: {
          0: {
            trapName: 'Radical Non-Cognitivism Error',
            whyTempting: 'Confuses assertibility theories with total semantic nihilism.',
            refutation: 'Even Edgington (who denies truth-conditions) assigns clear assertibility/credence norms; Jackson assigns both truth-conditions and assertibility conditions.'
          },
          2: {
            trapName: 'Unit 3 Theory Swap',
            whyTempting: 'Stalnaker is the other major philosopher distinguishing semantics from pragmatics for indicatives.',
            refutation: 'Jackson (1979) explicitly defends the Equivalence Thesis (truth-conditions = P ⊃ Q), rejecting possible-world truth-conditions for indicatives.'
          },
          3: {
            trapName: 'Grice–Jackson Inversion',
            whyTempting: 'Both Grice and Jackson defend P ⊃ Q as semantic truth-conditions.',
            refutation: 'Jackson explicitly critiques Grice on cancellability and replaces conversational implicature with conventional implicature (robustness).'
          }
        }
      },
      {
        id: 'dse65_q07',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Robustness and conditional probability',
        sourceAnchor: 'Jackson (1979), pp. 565–589',
        stem: 'How does Jackson formally connect “robustness of the material conditional P ⊃ Q with respect to P” to Adams’s conditional-probability assertibility rule?',
        stemHi: 'Jackson ’P के सापेक्ष material conditional P ⊃ Q की robustness’ को Adams के conditional-probability assertibility नियम से गणितीय रूप से कैसे जोड़ते हैं?',
        options: [
          'Pr(P ⊃ Q | P) = Pr(P) × Pr(Q)',
          'Pr(P ⊃ Q | P) = Pr(¬P) + Pr(Q)',
          'Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P)',
          'Pr(P ⊃ Q | P) = 1 − Pr(P | Q)'
        ],
        optionsHi: [
          'Pr(P ⊃ Q | P) = Pr(P) × Pr(Q) के रूप में',
          'Pr(P ⊃ Q | P) = Pr(¬P) + Pr(Q) के रूप में',
          'Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P) के रूप में',
          'Pr(P ⊃ Q | P) = 1 − Pr(P | Q) के रूप में',
        ],
        correctIndex: 2,
        correctExplanation:
          'Once P is conditioned upon (assuming P holds), ¬P has conditional probability 0, so Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) reduces identically to Pr(Q | P). Thus, one’s belief in P ⊃ Q is robust with respect to learning P just when Pr(Q | P) is high.',
        teachingTakeaway:
          'This elementary identity—Pr(P ⊃ Q | P) = Pr(Q | P)—is the mathematical heart of Jackson’s 1979 paper.',
        explanationHi:
          'सही उत्तर (C) है। जब P को मान लिया जाए (conditioning on P), तो ¬P की conditional probability 0 हो जाती है, इसलिए Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) सीधे Pr(Q | P) बन जाता है। यही सरल गणितीय पहचान Jackson (1979) के पेपर का केंद्र है।',
        distractorAnalysis: {
          0: {
            trapName: 'Independence Formula Trap',
            whyTempting: 'Pr(P) × Pr(Q) looks familiar as the conjunction probability for independent events.',
            refutation: 'Conditionalizing on P does not yield Pr(P) × Pr(Q); indeed if P and Q are independent, Pr(Q | P) = Pr(Q).'
          },
          1: {
            trapName: 'Unconditional Disjunction Error',
            whyTempting: 'Pr(¬P) + Pr(Q) resembles the probability of ¬P ∨ Q when ¬P and Q are disjoint, forgetting both conditioning on P and overlap.',
            refutation: 'Pr(¬P ∨ Q) = Pr(¬P) + Pr(P ∧ Q) (not conditioned on P); conditioning on P eliminates ¬P entirely and yields Pr(Q | P).'
          },
          3: {
            trapName: 'Inverse Confusion',
            whyTempting: 'Reverses P and Q in conditional probability (a classic base-rate / conditional-inversion fallacy).',
            refutation: 'Pr(P ⊃ Q | P) equals Pr(Q | P), never 1 − Pr(P | Q).'
          }
        }
      },
      {
        id: 'dse65_q08',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Critique of Jackson’s Equivalence Thesis',
        sourceAnchor: 'Appiah (1984), “Jackson on the material conditional”, Australasian Journal of Philosophy 62(1), 77–81',
        stem: 'What is the central thrust of K. A. Appiah’s (1984) critique of Frank Jackson’s material-conditional theory?',
        stemHi: 'Frank Jackson के material-conditional सिद्धांत पर K. A. Appiah (1984) की आलोचना का मुख्य जोर क्या है?',
        options: [
          'Jackson should abandon conditional probability and return to Strawson’s causal-connection truth-conditions.',
          'Jackson miscalculated the truth-table of P ⊃ Q for false antecedents.',
          'Jackson overlooks that Gricean implicatures are actually conventional rather than conversational.',
          'Splitting truth-conditions (Pr(P ⊃ Q)) from assertibility/acceptance norms (Pr(Q | P)) renders the alleged material truth-conditions semantically and epistemically disconnected from how speakers evaluate conditionals.'
        ],
        optionsHi: [
          'Jackson को conditional probability छोड़कर Strawson के causal-connection truth-conditions पर लौट जाना चाहिए।',
          'Jackson ने गलत antecedents के लिए P ⊃ Q के truth-table की गणना गलत की है।',
          'Jackson यह भूल जाते हैं कि Gricean implicatures असल में conversational के बजाय conventional होते हैं।',
          'Truth-conditions (Pr(P ⊃ Q)) को assertibility/acceptance नियमों (Pr(Q | P)) से अलग कर देने से कथित material truth-conditions का वक्ताओं द्वारा conditionals के असली मूल्यांकन से कोई semantic या epistemic संबंध नहीं रह जाता।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Appiah (1984) argues that once assertibility and rational conditional acceptance are governed entirely by Pr(Q | P), retaining P ⊃ Q as the proposition expressed creates an unmotivated gulf between semantic truth-conditions and rational credence/belief revision.',
        teachingTakeaway:
          'Appiah presses the “epiphenomenal truth-condition” objection: if speakers never evaluate conditionals by Pr(P ⊃ Q), why insist P ⊃ Q is what conditionals mean?',
        explanationHi:
          'सही उत्तर (D) है। Appiah (1984) की ’epiphenomenal truth-condition’ आपत्ति यही है कि अगर हमारी rational acceptance और assertion पूरी तरह Pr(Q | P) से चलती है, तो P ⊃ Q को छिपा हुआ semantic अर्थ मानने का कोई तार्किक काम नहीं बचता।',
        distractorAnalysis: {
          0: {
            trapName: 'Misplaced Strawsonian Return',
            whyTempting: 'Appiah opposes the material conditional, just as Strawson did.',
            refutation: 'Appiah engages Jackson’s probabilistic/assertibility apparatus rather than advocating a return to Strawson’s 1952 ordinary-language analysis.'
          },
          1: {
            trapName: 'Elementary Logic Fabrication',
            whyTempting: 'Students unfamiliar with Appiah might guess a technical error in Jackson’s logic.',
            refutation: 'Jackson’s formal probability derivation Pr(P ⊃ Q | P) = Pr(Q | P) is mathematically valid; Appiah challenges its philosophical significance.'
          },
          2: {
            trapName: 'Position Reversal',
            whyTempting: 'Swaps Jackson’s own claim against Grice onto Appiah.',
            refutation: 'Saying the constraint is conventional rather than conversational is Jackson’s (1979) move, not Appiah’s objection to Jackson.'
          }
        }
      },
      {
        id: 'dse65_q09',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Conventional vs. Conversational Implicature in Conditionals',
        sourceAnchor: 'Jackson (1979), pp. 565–589; Grice (1989)',
        stem: 'Evaluate Assertion [A] and Reason [R] in Jackson’s (1979) critique of Grice:\n[A]: Jackson rejects Grice’s conversational-implicature explanation of why we do not assert “If the sun explodes tomorrow, I will be happy” when we are nearly certain the sun will not explode.\n[R]: Unlike Gricean conversational implicatures, the oddity of asserting that conditional cannot be cancelled by explicitly adding “...and I say this solely because the sun won’t explode tomorrow.”',
        stemHi: 'Grice पर Jackson (1979) की आलोचना में Assertion [A] और Reason [R] का मूल्यांकन करें:\n[A]: Jackson Grice की उस conversational-implicature व्याख्या को खारिज करते हैं जो बताती है कि सूरज न फटने का पक्का विश्वास होने पर हम ’If the sun explodes tomorrow, I will be happy’ क्यों नहीं बोलते।\n[R]: Gricean conversational implicatures के उलट, इस conditional को बोलने का अजीबपन ’...और मैं यह सिर्फ इसलिए कह रहा हूँ क्योंकि सूरज कल नहीं फटेगा’ जोड़कर भी cancel नहीं किया जा सकता।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Jackson explicitly uses the failure of cancellability as his decisive reason for rejecting Grice’s conversational-implicature account and positing a conventional assertibility rule (robustness / high Pr(Q | P)) attached to the word “if”.',
        teachingTakeaway:
          'Cancellability is the acid test separating Grice (Unit 1: conversational implicature) from Jackson (Unit 2: conventional implicature / assertibility).',
        explanationHi:
          'सही उत्तर (A) है। Jackson cancellability के फेल होने को ही Grice के conversational-implicature समाधान को नकारने का निर्णायक सबूत बनाते हैं और इसकी जगह ’if’ से जुड़ा conventional assertibility नियम (robustness / high Pr(Q | P)) रखते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Causal Link Denial',
            whyTempting: 'Students who know Jackson also uses probability calculus might overlook that non-cancellability is what eliminates Grice’s alternative.',
            refutation: 'Non-cancellability is precisely Jackson’s diagnostic reason for upgrading the constraint from conversational to conventional.'
          },
          2: {
            trapName: 'Fake Cancellability Claim',
            whyTempting: 'One might assume any pragmatic oddity can be explicitly cancelled in philosophy.',
            refutation: 'Jackson shows that explicitly announcing “I say this because ¬P” makes an indicative conditional sound incoherent, proving the constraint is not conversational.'
          },
          3: {
            trapName: 'Grice–Jackson Conflation',
            whyTempting: 'Because both defend P ⊃ Q, students sometimes think Jackson merely endorses Grice.',
            refutation: 'Jackson (1979) explicitly rejects Grice’s conversational mechanism in favour of conventional implicature.'
          }
        }
      },
      {
        id: 'dse65_q10',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Saving the original account of conditionals',
        sourceAnchor: 'Rieger (2006), “A simple theory of conditionals”, Analysis 66(3), 233–240; Jackson (1979); Appiah (1984)',
        stem: 'Which of the following statements accurately capture the positions in Unit 2 (“Asserting Conditionals”)?\nI. Adam Rieger’s “simple theory” (2006) defends the classical material conditional (A ⊃ B) plus pragmatics on grounds of semantic simplicity.\nII. On Jackson’s (1979) theory, whenever Pr(P) is very low, Pr(P ⊃ Q) is high even if Pr(Q | P) is low.\nIII. Rieger (2006) abandons the truth-functional hook in favour of a non-truth-conditional expressivism.\nIV. Appiah (1984) endorses Jackson’s defence of the Equivalence Thesis without qualification.',
        stemHi: 'Unit 2 (’Asserting Conditionals’) के सिद्धांतों को इनमें से कौन-से कथन सही दर्शाते हैं?\nI. Adam Rieger की ’simple theory’ (2006) semantic सरलता के आधार पर classical material conditional (A ⊃ B) और pragmatics का बचाव करती है।\nII. Jackson (1979) के सिद्धांत में, जब Pr(P) बहुत कम हो, तब Pr(Q | P) कम होने के बावजूद Pr(P ⊃ Q) ऊँचा होता है।\nIII. Rieger (2006) truth-functional hook को छोड़कर non-truth-conditional expressivism अपना लेते हैं।\nIV. Appiah (1984) बिना किसी शर्त के Jackson के Equivalence Thesis के बचाव का समर्थन करते हैं।',
        options: [
          'I and IV only',
          'I and II only',
          'II and III only',
          'I, II, and III only'
        ],
        optionsHi: [
          'केवल I और IV',
          'केवल I और II',
          'केवल II और III',
          'केवल I, II, और III',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I and II are both true: Rieger (2006) revives and defends the classical material conditional (“saving the original account”) via theoretical simplicity and pragmatics; and Jackson (1979) explicitly highlights that Pr(P ⊃ Q) ≥ Pr(¬P) is high whenever Pr(P) is low, even if Pr(Q | P) is low. Statements III and IV reverse Rieger’s and Appiah’s actual positions.',
        teachingTakeaway:
          'Keep the three Unit 2 figures sharply separated: Jackson (material truth + conventional robustness), Appiah (critique of Jackson’s material hybrid), Rieger (fresh simplicity defence of material truth + pragmatics).',
        explanationHi:
          'सही उत्तर (B) है। कथन I और II बिल्कुल सही हैं: Rieger (2006) सरलता के आधार पर A ⊃ B को बचाते हैं, और Jackson दिखाते हैं कि Pr(P) कम होने पर Pr(P ⊃ Q) ऊँचा रहता है भले Pr(Q | P) कम हो। कथन III और IV उलटे हैं क्योंकि Rieger hook का बचाव करते हैं और Appiah Jackson की आलोचना करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Appiah Reversal',
            whyTempting: 'Seeing “Jackson on the material conditional” in the title, a student might guess Appiah agrees with Jackson.',
            refutation: 'Appiah (1984) is a critical response arguing against Jackson’s defence of the material conditional.'
          },
          2: {
            trapName: 'Rieger–Edgington Swap',
            whyTempting: '“Simple theory” sounds as if it might mean a pared-down non-truth-conditional view.',
            refutation: 'Rieger’s “simple theory” explicitly defends the truth-functional material conditional A ⊃ B, directly opposing Edgington’s expressivism.'
          },
          3: {
            trapName: 'Partial True-Set Trap',
            whyTempting: 'I and II are true, tempting inclusion of III if Rieger’s position is misremembered.',
            refutation: 'Statement III is flatly false: Rieger (2006) defends material truth-conditions.'
          }
        }
      },
      {
        id: 'dse65_q11',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Analysis of indicative conditionals using possible worlds',
        sourceAnchor: 'Stalnaker (1975), “Indicative conditionals”, Philosophia 5(3), 269–286',
        stem: 'According to Robert Stalnaker’s possible-worlds semantics, when is the conditional “If A, then B” (A > B) true at a possible world w?',
        stemHi: 'Robert Stalnaker की possible-worlds semantics के अनुसार, conditional ’If A, then B’ (A > B) किसी possible world w में कब सच होता है?',
        options: [
          'When B is true in every possible world in the entire logical space where A is true',
          'When either A is false at w or B is true at w',
          'When B is true at f(A, w), the closest possible world to w in which A is true',
          'When the speaker’s conditional probability Pr(B | A) exceeds 0.5 at w'
        ],
        optionsHi: [
          'जब पूरे logical space के हर उस possible world में B सच हो जहाँ A सच है',
          'जब w में या तो A गलत हो या B सच हो',
          'जब f(A, w) यानी w के सबसे नजदीकी उस possible world में B सच हो जहाँ A सच है',
          'जब w में वक्ता की conditional probability Pr(B | A), 0.5 से ज्यादा हो',
        ],
        correctIndex: 2,
        correctExplanation:
          'Stalnaker models conditionals via a selection function f(A, w) picking the nearest (most similar) world to w where A holds; A > B is true at w iff B is true at f(A, w).',
        teachingTakeaway:
          'Notice the contrast: strict implication quantifies over ALL A-worlds; material implication checks ONLY w; Stalnaker checks the CLOSEST A-world f(A, w).',
        explanationHi:
          'सही उत्तर (C) है। Stalnaker selection function f(A, w) से w के सबसे करीब का A-world चुनते हैं और कहते हैं कि A > B दुनिया w में तभी सच है जब उस f(A, w) में B सच हो। यह strict implication (सभी A-worlds) और material implication (सिर्फ w) दोनों से अलग है।',
        distractorAnalysis: {
          0: {
            trapName: 'Strict Implication Trap',
            whyTempting: 'Strict implication □(A ⊃ B) is also a possible-worlds account of conditionals.',
            refutation: 'Strict implication validates Antecedent Strengthening and fails for ordinary contingent conditionals; Stalnaker uses a variably strict selection function f(A, w), not universal quantification over all A-worlds.'
          },
          1: {
            trapName: 'Material Hook Regression',
            whyTempting: 'That is the classical truth-table of A ⊃ B.',
            refutation: 'On Stalnaker’s semantics, if A is false at w, truth at w depends on what holds at f(A, w), NOT on ¬A alone.'
          },
          3: {
            trapName: 'Threshold-Probability Confusion',
            whyTempting: 'Conditional probability appears in Adams, Jackson, and Edgington.',
            refutation: 'Stalnaker (1975) gives truth-conditions via possible worlds f(A, w), not a probabilistic threshold.'
          }
        }
      },
      {
        id: 'dse65_q12',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Selection function constraints and paradox blocking',
        sourceAnchor: 'Stalnaker (1975), pp. 269–286',
        stem: 'Which semantic feature of Stalnaker’s selection function f(A, w) guarantees that ¬A does NOT entail A > B, while still ensuring Modus Ponens (A, A > B ⊨ B) remains valid?',
        stemHi: 'Stalnaker की selection function f(A, w) की कौन-सी semantic विशेषता यह पक्का करती है कि ¬A से A > B नहीं निकलता, जबकि Modus Ponens (A, A > B ⊨ B) फिर भी valid रहता है?',
        options: [
          'f(A, w) always selects the actual world w even when A is false at w.',
          'f(A, w) selects a world where both A and B are false.',
          'f(A, w) is undefined whenever A is false at w.',
          'When A is true at w, Centering ensures f(A, w) = w (validating Modus Ponens); when A is false at w, f(A, w) ≠ w is an A-world where B need not hold (blocking ¬A ⊨ A > B).'
        ],
        optionsHi: [
          'f(A, w) हमेशा असली दुनिया w को ही चुनता है, भले ही w में A गलत हो।',
          'f(A, w) ऐसी दुनिया चुनता है जहाँ A और B दोनों गलत हों।',
          'जब भी w में A गलत होता है तब f(A, w) अपरिभाषित रहता है।',
          'जब w में A सच हो तब Centering सुनिश्चित करता है कि f(A, w) = w (जिससे Modus Ponens valid रहता है); और जब w में A गलत हो तब f(A, w) ≠ w एक ऐसा A-world होता है जहाँ B का सच होना जरूरी नहीं (जिससे ¬A ⊨ A > B रुक जाता है)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Centering (if A holds at w, then f(A, w) = w) guarantees that if A and A > B are true at w, then B holds at f(A, w) = w, validating Modus Ponens. Meanwhile, when ¬A holds at w, Success requires f(A, w) to be an A-world (hence ≠ w), and B can easily be false there—blocking the false-antecedent paradox.',
        teachingTakeaway:
          'Two axioms explain Stalnaker’s logic in one breath: Centering (gives Modus Ponens) + Success (forces f(A, w) away from w when ¬A at w, blocking material paradoxes).',
        explanationHi:
          'सही उत्तर (D) है। Stalnaker के दो प्रमुख axioms यही काम करते हैं: Centering (A सच हो तो f(A, w) = w) Modus Ponens को बचाता है, और Success (f(A, w) में A सच होना चाहिए) w में ¬A होने पर f(A, w) को w से दूर एक ऐसे A-world में भेजता है जहाँ B गलत हो सकता है, जिससे material paradoxes रुक जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Collapsed Selection Error',
            whyTempting: 'Confuses Centering (which applies only when A is already true at w) with an unrestricted rule.',
            refutation: 'If f(A, w) = w when A is false at w, it would violate Success (that A be true at f(A, w)).'
          },
          1: {
            trapName: 'Success Violation',
            whyTempting: 'Misreads how a counterexample world falsifies A > B.',
            refutation: 'To falsify A > B, f(A, w) must make A true and B false, never A false.'
          },
          2: {
            trapName: 'Truth-Value Gap Misattribution',
            whyTempting: 'Confuses Stalnaker with conditional-assertion / trivalent gap theories.',
            refutation: 'For Stalnaker, f(A, w) is defined for every possible antecedent A (only impossible antecedents select the absurd world), even when A is false at w.'
          }
        }
      },
      {
        id: 'dse65_q13',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Context Set and Reasonable Inference',
        sourceAnchor: 'Stalnaker (1975), “Indicative conditionals”, Philosophia 5(3), 269–286',
        stem: 'In Stalnaker (1975), what is the “context set”, and what role does it play in distinguishing indicative from subjunctive conditionals?',
        stemHi: 'Stalnaker (1975) में ’context set’ क्या है, और indicative तथा subjunctive conditionals में फर्क करने में इसकी क्या भूमिका है?',
        options: [
          'The set of possible worlds compatible with conversational participants’ shared presuppositions; indicative conditionals are pragmatically constrained to select f(A, w) from inside this set when A is compatible with it.',
          'The set of all logically impossible worlds where contradictions hold; only subjunctives use it.',
          'The ordered list of Gricean conversational maxims governing Quantity and Manner.',
          'The set of sentences in a speaker’s memory whose conditional probability equals 1.'
        ],
        optionsHi: [
          'यह उन possible worlds का सेट है जो बातचीत करने वालों की साझा मान्यताओं (presuppositions) से मेल खाते हैं; indicative conditionals पर यह pragmatic शर्त होती है कि जब A इस सेट से संगत हो तो f(A, w) इसी के अंदर से चुना जाए।',
          'यह सभी तार्किक रूप से असंभव worlds का सेट है जहाँ विरोधाभास सच होते हैं; केवल subjunctives इसका उपयोग करते हैं।',
          'यह Quantity और Manner को नियंत्रित करने वाले Gricean conversational maxims की क्रमबद्ध सूची है।',
          'यह वक्ता की याददाश्त के उन वाक्यों का सेट है जिनकी conditional probability 1 के बराबर है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Stalnaker defines the context set as the set of possible worlds compatible with what is presupposed (taken for granted) in conversation. Indicative conditionals obey a pragmatic constraint keeping f(A, w) inside the context set whenever A is compatible with it, whereas subjunctives signal that f may look outside the context set.',
        teachingTakeaway:
          'For Stalnaker, the Oswald–Kennedy indicative/subjunctive divergence is pragmatic (inside vs. outside the context set), not a difference in core selection-function semantics.',
        explanationHi:
          'सही उत्तर (A) है। Stalnaker के अनुसार context set बातचीत की साझा मान्यताओं से संगत worlds का समूह है। Indicative conditionals f(A, w) को इसी context set के अंदर रखते हैं, जबकि subjunctive morphology इससे बाहर के worlds चुनने का संकेत देती है — यही Oswald–Kennedy के फर्क को समझाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Impossible-World Confusion',
            whyTempting: 'Counterfactuals with impossible antecedents (“counterpossibles”) are a separate advanced topic in modal logic.',
            refutation: 'Stalnaker’s context set consists of epistemically live *possible* worlds compatible with common ground, not impossible worlds.'
          },
          2: {
            trapName: 'Gricean Terminology Swap',
            whyTempting: 'Both Grice and Stalnaker use pragmatics to solve conditional puzzles.',
            refutation: 'Grice uses conversational maxims; Stalnaker (1975) introduces the possible-worlds notion of a context set.'
          },
          3: {
            trapName: 'Sentential Epistemic Trap',
            whyTempting: 'Subtly swaps possible worlds for linguistic sentences.',
            refutation: 'The context set is a set of *possible worlds*, not a set of sentences.'
          }
        }
      },
      {
        id: 'dse65_q14',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Reasonable inference vs. semantic validity',
        sourceAnchor: 'Stalnaker (1975), pp. 269–286',
        stem: 'Consider Assertion [A] and Reason [R] in Stalnaker (1975):\n[A]: On Stalnaker’s semantics, the inference “Either A or B; therefore if not-A, then B” (A ∨ B / ∴ ¬A > B) is NOT semantically valid, yet it counts as a “reasonable inference”.\n[R]: Asserting “A or B” updates the conversational context set so that A ∨ B holds at every world in it, and the pragmatic constraint on indicative conditionals then forces f(¬A, w) to lie within that updated context set where B must be true.',
        stemHi: 'Stalnaker (1975) के संदर्भ में Assertion [A] और Reason [R] पर विचार करें:\n[A]: Stalnaker की semantics में ’Either A or B; therefore if not-A, then B’ (A ∨ B / ∴ ¬A > B) अनुमान semantically valid नहीं है, फिर भी यह ’reasonable inference’ कहलाता है।\n[R]: ’A or B’ बोलने से बातचीत का context set ऐसे अपडेट होता है कि उसके हर world में A ∨ B सच होता है, और indicative conditionals का pragmatic नियम f(¬A, w) को उसी अपडेट हुए context set के अंदर रखता है जहाँ B को सच होना ही पड़ता है।',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Stalnaker explicitly uses the disjunction-to-conditional inference to illustrate “reasonable inference” without semantic validity: asserting A ∨ B restricts the context set to (A ∨ B)-worlds, and the indicative pragmatic constraint forces f(¬A, w) into that set, making ¬A > B true/assertible relative to the updated context.',
        teachingTakeaway:
          'If A ∨ B were semantically equivalent to ¬A > B, Stalnaker’s conditional would collapse back into the material conditional A ⊃ B; “reasonable inference” saves the intuition without collapsing the semantics.',
        explanationHi:
          'सही उत्तर (B) है। Stalnaker इसी disjunction-to-conditional उदाहरण से दिखाते हैं कि semantic validity के बिना भी कोई कदम pragmatically reasonable हो सकता है; अगर A ∨ B ⊨ ¬A > B को semantically valid मान लिया जाए, तो Stalnaker का > वापस material conditional ⊃ में ढह जाएगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Mechanism–Fact Split',
            whyTempting: 'Might recognize both claims from Stalnaker without linking the context-set update directly to why the inference is “reasonable”.',
            refutation: 'Context-set restriction plus the indicative pragmatic constraint IS Stalnaker’s exact definition and explanation of why the inference is reasonable.'
          },
          2: {
            trapName: 'Static Context Error',
            whyTempting: 'Students who think of context as fixed prior to utterance miss how assertion updates the context set.',
            refutation: 'Dynamic context-set update upon asserting A ∨ B is central to Stalnaker (1975).'
          },
          3: {
            trapName: 'Material Validity Importation',
            whyTempting: 'In classical logic A ∨ B ⊢ ¬A ⊃ B is valid, tempting students to reject [A].',
            refutation: 'On Stalnaker’s selection-function semantics, A ∨ B does NOT entail ¬A > B (otherwise A alone would entail A ∨ B and hence ¬A > B, reintroducing the false-antecedent paradox).'
          }
        }
      },
      {
        id: 'dse65_q15',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Counterfactuals, fake tense, and modal horizons',
        sourceAnchor: 'von Fintel (2012), “Subjunctive conditionals”, pp. 466–477',
        stem: 'Which of the following claims accurately reflect Kai von Fintel’s (2012) analysis of subjunctive/counterfactual conditionals?\nI. Subjunctive conditionals semantically entail that their antecedent is false.\nII. Past-tense morphology in subjunctives (such as “If Maya were here tomorrow...”) often functions as “fake” tense marking modal distance / domain-widening rather than past time.\nIII. On variably strict possible-worlds semantics, Antecedent Strengthening (from A □→ B to (A ∧ C) □→ B) fails, as shown by Sobel sequences.\nIV. Subjunctives can be used in diagnostic arguments where the speaker takes the antecedent to be true (e.g., Anderson’s arsenic example).',
        stemHi: 'Kai von Fintel (2012) के subjunctive/counterfactual conditionals विश्लेषण को इनमें से कौन-से दावे सही दर्शाते हैं?\nI. Subjunctive conditionals semantically यह entail करते हैं कि उनका antecedent गलत है।\nII. Subjunctives में past-tense रूप (जैसे ’If Maya were here tomorrow...’) अक्सर बीते समय के बजाय modal दूरी / domain-widening दिखाने वाला ’fake’ tense होता है।\nIII. Variably strict possible-worlds semantics में Antecedent Strengthening (A □→ B से (A ∧ C) □→ B) फेल हो जाता है, जैसा Sobel sequences दिखाते हैं।\nIV. Subjunctives का उपयोग ऐसे नैदानिक (diagnostic) तर्कों में भी हो सकता है जहाँ वक्ता antecedent को सच मानता है (जैसे Anderson का arsenic उदाहरण)।',
        options: [
          'I and III only',
          'I, II, and IV only',
          'II, III, and IV only',
          'I, II, III, and IV'
        ],
        optionsHi: [
          'केवल I और III',
          'केवल I, II, और IV',
          'केवल II, III, और IV',
          'I, II, III, और IV चारों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements II, III, and IV are all hallmarks of von Fintel (2012): “fake” past morphology signals modal domain widening rather than temporal pastness; variably strict semantics invalidates Antecedent Strengthening (Sobel sequences); and Anderson’s example shows subjunctives do NOT semantically entail ¬A (Statement I is false).',
        teachingTakeaway:
          'Never equate “subjunctive/counterfactual conditional” with “false antecedent entailed”—falsehood of A is at most a defeasible pragmatic expectation.',
        explanationHi:
          'सही उत्तर (C) है। कथन II, III और IV von Fintel (2012) के मुख्य बिंदु हैं — fake past tense, Sobel sequences से Antecedent Strengthening का फेल होना, और Anderson का arsenic उदाहरण। कथन I गलत है क्योंकि subjunctives अपने antecedent का गलत होना semantically entail नहीं करते।',
        distractorAnalysis: {
          0: {
            trapName: '“Counter-to-Fact” Literalism',
            whyTempting: 'The label “counterfactual” strongly suggests ¬A must be semantically entailed.',
            refutation: 'Both von Fintel (2012) and Anderson’s arsenic case refute semantic entailment of ¬A.'
          },
          1: {
            trapName: 'Inconsistent Pairing Trap',
            whyTempting: 'Students may remember fake tense and Anderson’s example while still assuming I holds by definition.',
            refutation: 'Statements I and IV directly contradict each other: if subjunctives can be felicitously asserted when the speaker believes A is true, they cannot semantically entail ¬A.'
          },
          3: {
            trapName: 'All-True Inclusion Bias',
            whyTempting: 'Every option sounds sophisticated and textbook-like.',
            refutation: 'Statement I is the classic textbook misconception that von Fintel explicitly dismantles.'
          }
        }
      },
      {
        id: 'dse65_q16',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Examining Other Approaches: Suppositional Theory',
        sourceAnchor: 'Edgington (1986), “Do conditionals have truth-conditions?”, pp. 3–30; Edgington (2003), pp. 380–401',
        stem: 'According to Dorothy Edgington (1986, 2003), what is the core semantic/epistemic status of an ordinary indicative conditional “If A, then B”?',
        stemHi: 'Dorothy Edgington (1986, 2003) के अनुसार, आम indicative conditional ’If A, then B’ की मुख्य semantic/epistemic स्थिति क्या है?',
        options: [
          'It expresses the truth-functional material proposition ¬A ∨ B.',
          'It expresses a necessary truth-value true in all closest possible worlds.',
          'It is a meaningless pseudo-sentence lacking both cognitive and inferential roles.',
          'It lacks truth-conditions altogether; instead, asserting or believing it expresses conditional credence—judging B under the supposition of A, measured by Pr(B | A).'
        ],
        optionsHi: [
          'यह truth-functional material proposition ¬A ∨ B व्यक्त करता है।',
          'यह सभी सबसे नजदीकी possible worlds में सच होने वाला एक necessary truth-value व्यक्त करता है।',
          'यह एक बेमतलब छद्म-वाक्य है जिसकी कोई संज्ञानात्मक या तार्किक भूमिका नहीं है।',
          'इसके कोई truth-conditions होते ही नहीं; इसके बजाय इसे बोलना या मानना conditional credence — यानी A की supposition पर B का मूल्यांकन, जिसे Pr(B | A) से मापा जाता है — व्यक्त करता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Edgington defends a non-truth-conditional, suppositional account: indicative conditionals do not state propositions with truth-conditions, but instead express conditional degrees of belief Pr(B | A) (endorsing B on the supposition A).',
        teachingTakeaway:
          'Edgington’s Equation: Pr(If A, then B) = Pr(B | A), coupled with rejecting truth-conditions for indicative conditionals.',
        explanationHi:
          'सही उत्तर (D) है। Edgington एक non-truth-conditional, suppositional सिद्धांत बचाती हैं: indicative conditionals कोई truth-conditional proposition नहीं कहते, बल्कि A को मानकर B के प्रति conditional विश्वास Pr(B | A) (The Equation) जताते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Materialist Confusion',
            whyTempting: 'Students might confuse Edgington with Jackson (who uses Pr(B | A) as an assertibility rule alongside ¬A ∨ B).',
            refutation: 'Edgington explicitly rejects ¬A ∨ B as the meaning of indicative conditionals.'
          },
          1: {
            trapName: 'Possible-Worlds Importation',
            whyTempting: 'Possible worlds dominate Unit 3.',
            refutation: 'Edgington (1986) argues against both truth-functional and possible-world truth-conditions.'
          },
          2: {
            trapName: 'Nihilism Caricature',
            whyTempting: '“No truth-conditions” is often misread as “no meaning or logic”.',
            refutation: 'Edgington insists conditionals are central to rational inference and decision-making, governed by conditional probability and uncertainty preservation.'
          }
        }
      },
      {
        id: 'dse65_q17',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'What if? Questions about Conditionals',
        sourceAnchor: 'Edgington (2003), “What if? Questions about conditionals”, Mind & Language 18(4), 380–401',
        stem: 'In “What if? Questions about conditionals” (2003), how does Edgington use conditional questions (e.g. “If it rains, will we stay inside?”) and empirical reasoning tasks to support her suppositional theory?',
        stemHi: '’What if? Questions about conditionals’ (2003) में Edgington अपने suppositional सिद्धांत के समर्थन में conditional questions (जैसे ’If it rains, will we stay inside?’) और मनोवैज्ञानिक परीक्षणों का उपयोग कैसे करती हैं?',
        options: [
          'She argues that conditional questions restrict a speech act to the supposition of the antecedent (making no truth-conditional claim about ¬A), matching empirical findings that ordinary thinkers treat ¬A cases as irrelevant rather than verifying.',
          'She shows that conditional questions are truth-functional disjunctions ¬A ∨ ?B.',
          'She concedes to Kölbel that conditional questions prove indicative conditionals must have material truth-conditions.',
          'She argues that conditional questions belong exclusively to subjunctive mood and cannot be asked in the indicative.'
        ],
        optionsHi: [
          'वे तर्क देती हैं कि conditional questions किसी speech act को antecedent की supposition तक सीमित करते हैं (¬A के बारे में कोई truth-conditional दावा किए बिना), जो उन अनुभवजन्य निष्कर्षों से मेल खाता है कि आम लोग ¬A मामलों को सच मानने के बजाय अप्रासंगिक (irrelevant) मानते हैं।',
          'वे दिखाती हैं कि conditional questions असल में truth-functional disjunctions ¬A ∨ ?B होते हैं।',
          'वे Kölbel के सामने मान लेती हैं कि conditional questions साबित करते हैं कि indicative conditionals के material truth-conditions होने चाहिए।',
          'वे कहती हैं कि conditional questions केवल subjunctive mood में आते हैं और indicative में नहीं पूछे जा सकते।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Edgington (2003) shows that conditional questions and imperatives transparently restrict an interrogative or directive act to the supposition A, while psychological studies on truth-table evaluation show ordinary reasoners treat ¬A cases as irrelevant (“defective truth-table”) and track conditional probability Pr(B | A).',
        teachingTakeaway:
          'Conditional questions (“If A, is B?”) and conditional imperatives (“If A, do B!”) illustrate suppositional scoping without underlying truth-conditions.',
        explanationHi:
          'सही उत्तर (A) है। Edgington (2003) दिखाती हैं कि conditional सवाल और आदेश साफ तौर पर speech act को A की supposition के दायरे में रखते हैं, और truth-table वाले मनोवैज्ञानिक अध्ययन भी बताते हैं कि आम लोग ¬A वाले मामलों को अप्रासंगिक (defective truth-table) मानते हैं, न कि conditional को सच करने वाला।',
        distractorAnalysis: {
          1: {
            trapName: 'Pseudo-Disjunction Fabrication',
            whyTempting: 'Mimics the materialist translation ¬A ∨ B.',
            refutation: 'A disjunction of a proposition and a question (“¬A or will we stay inside?”) fails to capture “If it rains, will we stay inside?” as Edgington emphasizes.'
          },
          2: {
            trapName: 'Opponent Concession Error',
            whyTempting: 'Inverts the dialectical direction between Edgington and Kölbel.',
            refutation: 'Edgington (2003) defends suppositionalism rather than conceding material truth-conditions.'
          },
          3: {
            trapName: 'Mood Confusion',
            whyTempting: 'Conflates Unit 3’s subjunctive mood discussion with conditional questions.',
            refutation: '“If it rains, will we stay inside?” is a standard indicative conditional question.'
          }
        }
      },
      {
        id: 'dse65_q18',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Lewisian Triviality and the Equation',
        sourceAnchor: 'Edgington (1986), pp. 3–30',
        stem: 'Why do David Lewis’s triviality results play a pivotal role in Edgington’s argument (1986) against truth-conditional theories of indicative conditionals?',
        stemHi: 'Indicative conditionals के truth-conditional सिद्धांतों के खिलाफ Edgington (1986) के तर्क में David Lewis के triviality results इतनी अहम भूमिका क्यों निभाते हैं?',
        options: [
          'They prove that Pr(B | A) is always equal to Pr(A ∧ B).',
          'They prove that no proposition X with classical truth-conditions can satisfy Pr(X) = Pr(B | A) across all rational probability distributions without trivializing the probability space.',
          'They prove that material implication A ⊃ B satisfies Pr(A ⊃ B) = Pr(B | A) whenever Pr(A) < 1.',
          'They prove that Modus Ponens is invalid in conditional probability.'
        ],
        optionsHi: [
          'वे साबित करते हैं कि Pr(B | A) हमेशा Pr(A ∧ B) के बराबर होता है।',
          'वे साबित करते हैं कि classical truth-conditions वाला कोई भी proposition X सभी rational probability distributions में Pr(X) = Pr(B | A) को पूरा नहीं कर सकता, वरना पूरा probability space trivial हो जाता है।',
          'वे साबित करते हैं कि जब भी Pr(A) < 1 हो तब material implication A ⊃ B हमेशा Pr(A ⊃ B) = Pr(B | A) पूरा करता है।',
          'वे साबित करते हैं कि conditional probability में Modus Ponens अमान्य होता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Lewis’s triviality theorems show that if “If A, then B” expressed a proposition X whose probability Pr(X) always equaled Pr(B | A) across rational credence functions closed under conditionalization, only trivial probability spaces (with very few distinguishable values) could exist. Edgington uses this to conclude that “If A, then B” does NOT express a truth-conditional proposition.',
        teachingTakeaway:
          'Triviality + the Equation Pr(If A, B) = Pr(B | A) ⇒ “If A, B” cannot have propositional truth-conditions.',
        explanationHi:
          'सही उत्तर (B) है। Lewis के triviality theorems दिखाते हैं कि अगर आप The Equation (Pr(If A, B) = Pr(B | A)) को हर rational credence पर मानते हैं, तो कोई भी truth-conditional proposition X इस भूमिका में फिट नहीं बैठ सकता — इसलिए Edgington truth-conditions को ही छोड़ देती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Joint vs. Conditional Probability Error',
            whyTempting: 'Both expressions involve A and B in probability calculus.',
            refutation: 'Pr(B | A) = Pr(A ∧ B) / Pr(A), which equals Pr(A ∧ B) only when Pr(A) = 1.'
          },
          2: {
            trapName: 'Inequality Inversion',
            whyTempting: 'Students forget the direction of the gap between Pr(A ⊃ B) and Pr(B | A).',
            refutation: 'Pr(A ⊃ B) = Pr(¬A) + Pr(A ∧ B), which is strictly greater than Pr(B | A) whenever 0 < Pr(A) < 1 and Pr(B | A) < 1.'
          },
          3: {
            trapName: 'Validity Collapse Error',
            whyTempting: 'Denying truth-conditions sounds as if Modus Ponens must fail.',
            refutation: 'Edgington explicitly preserves Modus Ponens under probabilistic validity (uncertainty of B ≤ uncertainty of A + uncertainty of “If A, B”).'
          }
        }
      },
      {
        id: 'dse65_q19',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Compounds of Conditionals',
        sourceAnchor: 'Kölbel (2000), “Edgington on compounds of conditionals”, Mind 109(433), 97–108',
        stem: 'Assess Assertion [A] and Reason [R] in Max Kölbel’s (2000) critique of Edgington:\n[A]: Max Kölbel argues that Edgington’s non-truth-conditional expressivism faces a decisive Frege–Geach embedding problem beyond simple negated or iterated conditionals.\n[R]: Edgington’s case-by-case paraphrases for negations and iterated conditionals do not yield a systematic compositional semantics for conjunctions of conditionals with distinct antecedents or for conditionals embedded under quantifiers (e.g. ∀x (if Fx, Gx)).',
        stemHi: 'Edgington पर Max Kölbel (2000) की आलोचना में Assertion [A] और Reason [R] का मूल्यांकन करें:\n[A]: Max Kölbel तर्क देते हैं कि Edgington के non-truth-conditional expressivism को साधारण negated या iterated conditionals से आगे एक निर्णायक Frege–Geach embedding समस्या का सामना करना पड़ता है।\n[R]: Negations और iterated conditionals के लिए Edgington द्वारा दिए गए अलग-अलग paraphrases अलग antecedents वाले conditionals के conjunctions या quantifiers के अंदर आए conditionals (जैसे ∀x (if Fx, Gx)) के लिए कोई व्यवस्थित compositional semantics नहीं देते।',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is false, but [R] is true.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
          '[A] गलत है, लेकिन [R] सच है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Kölbel (2000) grants that Edgington addresses certain negations, disjunctions, and stacked conditionals, but demonstrates that conjunctions of conditionals (especially embedded ones) and quantification into conditional contexts defeat her expressivist framework for want of compositional satisfaction/truth-conditions.',
        teachingTakeaway:
          'Kölbel’s sharpest weapons against Edgington are (1) conjunctions with distinct antecedents and (2) quantified conditionals.',
        explanationHi:
          'सही उत्तर (C) है। Kölbel (2000) मानते हैं कि Edgington ने कुछ negations और stacked conditionals पर काम किया है, लेकिन उनके दो सबसे पैने हथियार — अलग antecedents वाले conjunctions और quantified conditionals — दिखाते हैं कि उनके ad hoc paraphrases compositional semantics नहीं दे पाते।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Separation Trap',
            whyTempting: 'Students might verify both claims without seeing that [R] specifies the exact structural locus of Kölbel’s Frege–Geach objection.',
            refutation: 'Failure to handle conjunctions and quantified conditionals compositionally IS the exact reason Kölbel judges the Frege–Geach problem unresolved.'
          },
          1: {
            trapName: 'Expressivist Optimism Error',
            whyTempting: 'Students sympathetic to Edgington may assume her Import–Export rule solves all embeddings.',
            refutation: 'Import–Export handles “If A, then (if B, C)”, not “(If A, B) ∧ (If C, D)” or “Every student passes if they study”.'
          },
          3: {
            trapName: 'Anti-Frege–Geach Denial',
            whyTempting: 'Assumes the Frege–Geach problem applies only to moral expressivism, not conditionals.',
            refutation: 'Kölbel (2000) explicitly applies the Frege–Geach embedding challenge to Edgington’s non-truth-conditional theory of conditionals.'
          }
        }
      },
      {
        id: 'dse65_q20',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Cross-Unit Synthesis: Semantics, Pragmatics, Worlds, and Compounds',
        sourceAnchor: 'DSE 65 Units 1–4 Synthesis (Grice 1989; Jackson 1979; Stalnaker 1975; Edgington 1986; Kölbel 2000)',
        stem: 'Which of the following cross-unit comparisons are philosophically accurate?\nI. Grice (1989), Jackson (1979), and Rieger (2006) all retain P ⊃ Q as the semantic truth-condition of indicative “If P, then Q”.\nII. Stalnaker (1975) rejects P ⊃ Q as the semantic truth-condition of indicative conditionals, substituting f(P, w).\nIII. Both Jackson (1979) and Edgington (1986) treat Pr(Q | P) as governing the acceptability/assertibility of indicative conditionals, while disagreeing on whether conditionals have truth-conditions.\nIV. Kölbel (2000) defends Edgington against all Frege–Geach objections concerning quantified conditionals.',
        stemHi: 'इनमें से कौन-सी cross-unit तुलनाएं दार्शनिक रूप से सटीक हैं?\nI. Grice (1989), Jackson (1979), और Rieger (2006) तीनों indicative ’If P, then Q’ के semantic truth-condition के रूप में P ⊃ Q को बनाए रखते हैं।\nII. Stalnaker (1975) indicative conditionals के semantic truth-condition के रूप में P ⊃ Q को खारिज करके f(P, w) रखते हैं।\nIII. Jackson (1979) और Edgington (1986) दोनों Pr(Q | P) को indicative conditionals की acceptability/assertibility तय करने वाला मानते हैं, पर इस बात पर असहमत हैं कि conditionals के truth-conditions होते हैं या नहीं।\nIV. Kölbel (2000) quantified conditionals से जुड़ी सभी Frege–Geach आपत्तियों से Edgington का बचाव करते हैं।',
        options: [
          'I and II only',
          'II and III only',
          'I, III, and IV only',
          'I, II, and III only'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I, III, और IV',
          'केवल I, II, और III',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I, II, and III accurately map the entire DSE 65 landscape: Grice, Jackson, and Rieger defend material truth-conditions (with varying pragmatic/assertibility supplements); Stalnaker moves to possible-world selection functions; Jackson and Edgington share the Pr(Q | P) assertibility/credence norm while splitting over truth-conditions. Statement IV is false because Kölbel critiques—rather than defends—Edgington on quantified and compound conditionals.',
        teachingTakeaway:
          'Mastering DSE 65 means tracking exactly where theorists agree (e.g., Jackson & Edgington on Pr(Q | P); Grice, Jackson & Rieger on P ⊃ Q) and where they diverge (truth-conditions vs. non-truth-conditionalism, worlds vs. hooks).',
        explanationHi:
          'सही उत्तर (D) है। कथन I, II और III पूरे DSE 65 पाठ्यक्रम का सही नक्शा खींचते हैं: Grice, Jackson, Rieger P ⊃ Q पर टिके हैं; Stalnaker f(P, w) लाते हैं; Jackson और Edgington दोनों Pr(Q | P) मानते हुए भी truth-conditions पर बंटते हैं। कथन IV गलत है क्योंकि Kölbel Edgington के आलोचक हैं, समर्थक नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Bridge Trap',
            whyTempting: 'Students often put Jackson and Edgington in totally separate mental boxes and miss their shared reliance on Adams’s Thesis Pr(Q | P).',
            refutation: 'Statement III is true: both accept the conditional-probability norm for assertion/credence, differing on whether P ⊃ Q underlies it as truth-conditions.'
          },
          1: {
            trapName: 'Rieger Misclassification',
            whyTempting: 'Students sometimes hesitate over whether Rieger belongs with Grice and Jackson on P ⊃ Q.',
            refutation: 'Rieger (2006) explicitly defends the material conditional account (“A simple theory of conditionals”).'
          },
          2: {
            trapName: 'Kölbel Alignment Inversion',
            whyTempting: 'Seeing “Edgington” in Kölbel’s title, one might mistake Kölbel for a follower of Edgington.',
            refutation: 'Kölbel (2000) is a critique showing Edgington’s failure on conjunctions and quantified compounds of conditionals.'
          }
        }
      }
    ],
    matchingColumns: [
      {
        id: 'dse65_match_u1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Truth-Functional Hook, Paradoxes, and Gricean Pragmatics',
        instruction: 'Match each thinker or logical principle in Column A with its exact thesis or formula in Column B.',
        instructionHi:
          'Column A के हर विचारक या तार्किक सिद्धांत को Column B के उसके सटीक मत या फॉर्मूले से मिलाएं।',
        columnAHeader: 'Thinker / Concept',
        columnBHeader: 'Exact Thesis / Formal Characterization',
        pairs: [
          {
            id: 'm1_p1',
            left: 'P. F. Strawson (1952)',
            right: 'Argues ordinary “if” requires a grounding connection and resists truth-functional reduction to ⊃',
            rationale: 'In Introduction to Logical Theory (pp. 78–90), Strawson critiques equating ordinary logical words with truth-functional constants.',
            rationaleHi:
              'P. F. Strawson (1952) तर्क देते हैं कि आम ’if’ के लिए A और B के बीच grounding connection चाहिए और इसे truth-functional ⊃ में नहीं बदला जा सकता।',
          },
          {
            id: 'm1_p2',
            left: 'M. Clark (1971)',
            right: 'Re-examines “Ifs and hooks”, defending truth-functional evaluation for factual conditionals',
            rationale: 'Clark (1971, Analysis 32(2), 33–39) pushes back against hasty ordinary-language dismissals of the hook for factual conditionals.',
            rationaleHi:
              'M. Clark (1971) ’Ifs and hooks’ में anti-hook दलीलों की जांच करके factual conditionals के लिए truth-functional मूल्यांकन का बचाव करते हैं।',
          },
          {
            id: 'm1_p3',
            left: 'H. P. Grice (1989)',
            right: 'Saves A ⊃ B semantically by explaining paradoxes via Maxim of Quantity and Indirectness Condition',
            rationale: 'Grice separates “what is said” (A ⊃ B) from cancellable conversational implicatures.',
            rationaleHi:
              'H. P. Grice (1989) A ⊃ B को semantically बचाते हैं और paradoxes को Maxim of Quantity तथा Indirectness Condition के जरिए pragmatics में समझाते हैं।',
          },
          {
            id: 'm1_p4',
            left: 'False-Antecedent Paradox',
            right: '¬P ⊢ P ⊃ Q (any false antecedent makes the material conditional true)',
            rationale: 'Because P ⊃ Q ≡ ¬P ∨ Q, falsity of P entails truth of P ⊃ Q classically.',
            rationaleHi:
              'False-Antecedent Paradox का फॉर्मूला ¬P ⊢ P ⊃ Q है, क्योंकि P ⊃ Q ≡ ¬P ∨ Q होने से किसी भी गलत antecedent पर material conditional सच हो जाता है।',
          },
          {
            id: 'm1_p5',
            left: 'Negated Material Conditional',
            right: '¬(P ⊃ Q) ⊢ P ∧ ¬Q (denying P ⊃ Q entails affirming P)',
            rationale: 'This formal entailment clashes sharply with ordinary denials of indicative conditionals.',
            rationaleHi:
              'Negated Material Conditional का नियम ¬(P ⊃ Q) ⊢ P ∧ ¬Q है, यानी P ⊃ Q से इनकार करने पर P को सच मानना पड़ता है जो आम बोलचाल से टकराता है।',
          }
        ]
      },
      {
        id: 'dse65_match_u2',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2: Asserting Conditionals and Saving the Material Account',
        instruction: 'Match each Unit 2 thinker or concept with its precise philosophical role.',
        instructionHi:
          'Unit 2 के हर विचारक या अवधारणा को उसकी सही दार्शनिक भूमिका से मिलाएं।',
        columnAHeader: 'Thinker / Notion',
        columnBHeader: 'Philosophical Role',
        pairs: [
          {
            id: 'm2_p1',
            left: 'Frank Jackson (1979)',
            right: 'Pairs material truth-conditions (P ⊃ Q) with a conventional assertibility rule of robustness Pr(Q | P)',
            rationale: 'Jackson rejects Gricean cancellability and proves Pr(P ⊃ Q | P) = Pr(Q | P).',
            rationaleHi:
              'Frank Jackson (1979) material truth-conditions (P ⊃ Q) को robustness Pr(Q | P) के conventional assertibility नियम से जोड़ते हैं।',
          },
          {
            id: 'm2_p2',
            left: 'K. A. Appiah (1984)',
            right: 'Critiques Jackson’s Equivalence Thesis by exposing the disconnect between Pr(P ⊃ Q) and Pr(Q | P)',
            rationale: 'Appiah argues that if speakers track Pr(Q | P), material truth-conditions become semantically idle.',
            rationaleHi:
              'K. A. Appiah (1984) Pr(P ⊃ Q) और Pr(Q | P) के बीच के फर्क को उजागर करके Jackson की Equivalence Thesis की आलोचना करते हैं।',
          },
          {
            id: 'm2_p3',
            left: 'Adam Rieger (2006)',
            right: 'Mounts a “simple theory” defending classical material implication + pragmatics against intensional rivals',
            rationale: 'Rieger revives the parsimony and compositionality advantages of A ⊃ B.',
            rationaleHi:
              'Adam Rieger (2006) अपनी ’simple theory’ के जरिए semantic सरलता और compositionality के आधार पर classical material implication + pragmatics का बचाव करते हैं।',
          },
          {
            id: 'm2_p4',
            left: 'Robustness (Jackson)',
            right: 'Resilience of high credence in P ⊃ Q upon conditionalizing on P',
            rationale: 'Explains why low-Pr(P) conditionals with low Pr(Q | P) are unassertible despite high Pr(P ⊃ Q).',
            rationaleHi:
              'Robustness (Jackson) का मतलब है कि P जानने पर भी P ⊃ Q पर भरोसा टिका रहना, जिससे यह समझ आता है कि कम Pr(P) होने पर भी कम Pr(Q | P) वाले वाक्य क्यों नहीं बोले जाते।',
          }
        ]
      },
      {
        id: 'dse65_match_u3',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Possible Worlds, Context Sets, and Subjunctives',
        instruction: 'Match each possible-worlds concept with its exact definition or diagnostic function.',
        instructionHi:
          'Possible-worlds की हर अवधारणा को उसकी सटीक परिभाषा या तार्किक काम से मिलाएं।',
        columnAHeader: 'Concept / Author',
        columnBHeader: 'Definition / Function',
        pairs: [
          {
            id: 'm3_p1',
            left: 'Selection Function f(A, w)',
            right: 'Picks the closest possible world to w in which antecedent A holds',
            rationale: 'Core semantic operator in Stalnaker (1975): A > B is true at w iff B holds at f(A, w).',
            rationaleHi:
              'Selection Function f(A, w) Stalnaker का मुख्य ऑपरेटर है जो w के सबसे करीब का ऐसा possible world चुनता है जहाँ A सच हो।',
          },
          {
            id: 'm3_p2',
            left: 'Context Set (Stalnaker)',
            right: 'Set of worlds compatible with conversational participants’ shared presuppositions',
            rationale: 'Indicative conditionals pragmatically restrict f(A, w) to lie within this set when A is compatible with it.',
            rationaleHi:
              'Context Set बातचीत करने वालों की साझा मान्यताओं से मेल खाने वाले worlds का सेट है, जिसके अंदर indicative conditionals f(A, w) को सीमित रखते हैं।',
          },
          {
            id: 'm3_p3',
            left: 'Reasonable Inference',
            right: 'Disjunction-to-conditional step (A ∨ B ⇒ ¬A > B) warranted by context-set update without semantic validity',
            rationale: 'Distinguishes pragmatic assertibility transfer from classical entailment across all worlds.',
            rationaleHi:
              'Reasonable Inference बताता है कि A ∨ B बोलने से context set अपडेट होने के कारण ¬A > B pragmatically उचित हो जाता है, भले ही वह semantically valid न हो।',
          },
          {
            id: 'm3_p4',
            left: '“Fake” Past Morphology (von Fintel)',
            right: 'Past-tense marking in subjunctives signaling modal domain-widening rather than past time',
            rationale: 'Explains sentences like “If she were here tomorrow, she would help.”',
            rationaleHi:
              '’Fake’ Past Morphology (von Fintel) subjunctive में दिखने वाला past tense है जो बीते समय के बजाय modal domain-widening का संकेत देता है।',
          },
          {
            id: 'm3_p5',
            left: 'Anderson’s Arsenic Case',
            right: 'Shows subjunctive conditionals do not semantically entail falsity of their antecedent',
            rationale: 'Doctors assert “If he had taken arsenic, he would show these symptoms” to argue that he did take arsenic.',
            rationaleHi:
              'Anderson’s Arsenic Case साबित करता है कि subjunctive conditionals अपने antecedent के गलत होने को semantically entail नहीं करते, क्योंकि डॉक्टर यह तर्क देने के लिए कि मरीज ने arsenic लिया है, subjunctive बोलते हैं।',
          }
        ]
      },
      {
        id: 'dse65_match_u4',
        unitNumber: 4,
        tier: 'Expert',
        title: 'Unit 4: Suppositionalism, Triviality, and Compound Embeddings',
        instruction: 'Match each Unit 4 thesis or problem with its author or technical significance.',
        instructionHi:
          'Unit 4 के हर सिद्धांत या समस्या को उसके लेखक या तकनीकी महत्व से मिलाएं।',
        columnAHeader: 'Thesis / Problem',
        columnBHeader: 'Author / Technical Significance',
        pairs: [
          {
            id: 'm4_p1',
            left: 'Edgington (1986)',
            right: 'Uses Adams’s Equation and Lewisian triviality to deny truth-conditions to indicative conditionals',
            rationale: 'Argues conditionals express conditional credence Pr(B | A) rather than propositions.',
            rationaleHi:
              'Edgington (1986) Adams की Equation और Lewisian triviality के आधार पर मानती हैं कि indicative conditionals के truth-conditions नहीं होते और वे Pr(B | A) जताते हैं।',
          },
          {
            id: 'm4_p2',
            left: 'Edgington (2003)',
            right: 'Supports suppositionalism via conditional questions, imperatives, and empirical “defective truth-table” findings',
            rationale: 'Shows “what if?” reasoning brackets ¬A cases rather than verifying the conditional.',
            rationaleHi:
              'Edgington (2003) conditional questions, imperatives और मनोवैज्ञानिक ’defective truth-table’ आंकड़ों से अपने suppositionalism को मजबूत करती हैं।',
          },
          {
            id: 'm4_p3',
            left: 'Max Kölbel (2000)',
            right: 'Presses the Frege–Geach challenge via conjunctions of conditionals and quantified conditionals',
            rationale: 'Argues Edgington’s ad hoc paraphrases for negation and iteration fail to generalize compositionally.',
            rationaleHi:
              'Max Kölbel (2000) conjunctions of conditionals और quantified conditionals के जरिए Edgington के खिलाफ Frege–Geach चुनौती रखते हैं।',
          },
          {
            id: 'm4_p4',
            left: 'Lewisian Triviality',
            right: 'Proves no propositional truth-condition X can generally satisfy Pr(X) = Pr(B | A)',
            rationale: 'Blocks attempts to combine truth-conditional semantics with unrestricted adherence to the Equation.',
            rationaleHi:
              'Lewisian Triviality साबित करता है कि कोई भी truth-conditional proposition X सामान्य रूप से Pr(X) = Pr(B | A) को पूरा नहीं कर सकता।',
          }
        ]
      }
    ],
    writtenQAs: [
      {
        id: 'dse65_qa_u1_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Explain the paradoxes of material implication and how Grice (1989) uses the Maxim of Quantity to defend the truth-functional account of indicative conditionals.',
        questionHi:
          'Material implication के paradoxes को समझाएं और बताएं कि Grice (1989) indicative conditionals के truth-functional सिद्धांत को बचाने के लिए Maxim of Quantity का उपयोग कैसे करते हैं।',
        keyTermsToInclude: [
          'Material conditional (P ⊃ Q)',
          '¬P ⊢ P ⊃ Q and Q ⊢ P ⊃ Q',
          'Maxim of Quantity',
          'Conversational implicature vs. what is said',
          'Indirectness Condition'
        ],
        answerOutline: [
          'Define P ⊃ Q (≡ ¬P ∨ Q) and state the two primary paradoxes: ¬P ⊢ P ⊃ Q and Q ⊢ P ⊃ Q.',
          'State Grice’s core strategy: separate literal truth-conditions (what is said = P ⊃ Q) from pragmatic appropriateness (conversational implicature).',
          'Show how asserting P ⊃ Q when one knows ¬P or Q violates the Maxim of Quantity, implicating ignorance of ¬P/Q and an indirect non-truth-functional ground.',
          'Conclude that the implicature is cancellable, leaving P ⊃ Q semantically intact.'
        ],
        modelAnswer:
          'On the classical truth-functional account, “If P, then Q” is analyzed as the material conditional P ⊃ Q (equivalent to ¬P ∨ Q), which is false only when P is true and Q is false. This yields the paradoxes of material implication: from ¬P alone one can validly infer P ⊃ Q (false-antecedent paradox), and from Q alone one can validly infer P ⊃ Q (true-consequent paradox). Thus, “If the moon is made of cheese, 2+2=5” counts as true simply because the antecedent is false.\n\nIn *Studies in the Way of Words* (1989, pp. 22–40, 58–85), H. P. Grice defends P ⊃ Q as the literal semantic meaning (“what is said”) of indicative “if”, attributing the paradoxes to **conversational implicature**. Under the Cooperative Principle, the **Maxim of Quantity** instructs speakers to be as informative as required. Because ¬P and Q are each logically stronger (more informative) than P ⊃ Q without being harder to utter, a speaker who already knows ¬P or knows Q violates Quantity by asserting the weaker conditional. Consequently, asserting “If P, then Q” conversationally implicates that the speaker lacks direct truth-functional grounds for ¬P or Q and possesses instead an indirect, non-truth-functional connection between P and Q (the **Indirectness Condition**). Because conversational implicatures are cancellable and external to truth-conditions, paradoxical conditionals are misleading rather than false.',
        simpleAnswerHi:
          'पहले material conditional P ⊃ Q (≡ ¬P ∨ Q) की परिभाषा दें कि यह सिर्फ P सच और Q गलत होने पर गलत होता है। इसी से दो मुख्य paradoxes निकलते हैं: false-antecedent paradox (¬P ⊢ P ⊃ Q) और true-consequent paradox (Q ⊢ P ⊃ Q), जिनके कारण किसी भी गलत बात से या किसी भी सच बात के लिए कोई भी अजीब ’if...then’ सच मान लिया जाता है। Grice (1989) इसे बचाने के लिए literal truth-conditions (’what is said’ = P ⊃ Q) को बातचीत की उपयुक्तता (pragmatics) से अलग करते हैं: Maxim of Quantity कहता है कि जितनी जानकारी जरूरी हो उतनी दें, इसलिए जब आपको मजबूत ¬P या Q पता हो तब कमजोर P ⊃ Q बोलना सुनने वाले को गुमराह करता है और यह conversational implicature पैदा करता है कि आपके पास ¬P/Q का सीधा सबूत नहीं बल्कि कोई indirect संबंध है। चूंकि यह implicature cancellable है, इसलिए P ⊃ Q का semantic अर्थ सुरक्षित रहता है।',
        examinerNote:
          'Reward clear distinction between semantic truth-conditions (“what is said”) and pragmatic implicature, plus accurate statement of Quantity and both core paradoxes.',
        sourceAnchor: 'Grice (1989), pp. 22–40 & 58–85; Strawson (1952), pp. 78–90'
      },
      {
        id: 'dse65_qa_u1_long',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question:
          'Critically evaluate the debate in Unit 1 over equating ordinary indicative “if” with the truth-functional hook (⊃), drawing on Strawson (1952), Clark (1971), and Grice (1989).',
        questionHi:
          'Strawson (1952), Clark (1971), और Grice (1989) के आधार पर Unit 1 की इस बहस का आलोचनात्मक मूल्यांकन करें कि क्या आम बोलचाल का indicative ’if’ truth-functional hook (⊃) के बराबर है।',
        keyTermsToInclude: [
          'Truth-functional constant (⊃)',
          'Strawson’s non-truth-functional grounding',
          'Paradoxes of material implication',
          'Clark’s “Ifs and hooks” (factual conditionals)',
          'Grice’s Cooperative Principle & Indirectness Condition',
          'Cancellability test'
        ],
        answerOutline: [
          'Introduction: Frame the semantics–pragmatics question regarding “If P, then Q” vs. P ⊃ Q.',
          'Exposition of the Material Account & Paradoxes: Truth-table of P ⊃ Q, false-antecedent, true-consequent, and negated conditional paradoxes.',
          'Strawson’s Critique (1952, pp. 78–90): Divergence between formal constants and ordinary usage; primary vs. non-truth-functional uses requiring a causal/inferential ground.',
          'Pro-Hook Rejoinders—Clark (1971) & Grice (1989): Clark’s defence of truth-functional evaluation for factual conditionals; Grice’s Quantity, Quality, Indirectness Condition, and cancellability.',
          'Critical Evaluation & Transition to Unit 2: Assess whether Grice’s conversational rescue succeeds against Jackson’s non-cancellability objection and private/probabilistic belief cases.'
        ],
        modelAnswer:
          '### 1. Introduction: The Puzzle of “If” and the Hook\nOne of the foundational debates in post-1950s philosophical logic concerns whether the ordinary-language indicative conditional “If P, then Q” has the same meaning—or at least the same truth-conditions—as the truth-functional material conditional (“the hook”, P ⊃ Q, equivalent to ¬P ∨ Q). Classical logic gains enormous compositional power by treating “if” as a truth-function false solely when P is true and Q is false. Yet everyday reasoning exhibits systematic resistance to that identification. Unit 1 stages the classic confrontation between ordinary-language critique (P. F. Strawson 1952) and two distinct defences of the hook (Michael Clark 1971 and H. P. Grice 1989).\n\n### 2. The Material Conditional and Its Paradoxes\nUnder the truth-functional analysis, P ⊃ Q is fully determined by the truth-values of P and Q: it is false when P is true and Q is false, and true in the remaining three rows. Four notorious “paradoxes of material implication” immediately follow:\n1. **False-Antecedent Paradox (`¬P ⊢ P ⊃ Q`):** Any false antecedent automatically verifies any conditional.\n2. **True-Consequent Paradox (`Q ⊢ P ⊃ Q`):** Any true consequent automatically verifies any conditional.\n3. **Negated Conditional Paradox (`¬(P ⊃ Q) ⊢ P ∧ ¬Q`):** Denying a conditional commits the speaker to affirming its antecedent.\n4. **Conflict of Opposite Consequents:** Whenever P is false, both “If P, then Q” and “If P, then ¬Q” come out true together.\n\nThese are not internal contradictions in classical logic; rather, they reveal a stark gap between classical validity for ⊃ and ordinary speakers’ inferential and evaluative intuitions.\n\n### 3. Strawson’s Ordinary-Language Critique (1952)\nIn *Introduction to Logical Theory* (1952, pp. 78–90), P. F. Strawson compares truth-functional constants (¬, ∧, ∨, ⊃) with their natural-language counterparts and argues that identifying “if... then...” with ⊃ distorts ordinary linguistic practice. While Strawson concedes that a true antecedent paired with a false consequent (P ∧ ¬Q) decisively falsifies an indicative conditional, he denies that ¬P alone or Q alone suffices to make “If P, then Q” true or legitimately assertible. In primary ordinary usage, asserting “If P, then Q” presupposes or requires a non-accidental grounding connection—causal, logical, or rule-based—such that P would serve as a reason or basis for Q. Moreover, when P is discovered to be false, ordinary speakers do not congratulate the conditional on being “trivially true”; they either treat the indicative as inapplicable or shift to a counterfactual construction. For Strawson, the rules of ordinary usage reflect a richer, non-truth-functional logic of “if”.\n\n### 4. Defending the Hook: Clark (1971) and Grice (1989)\nTwo major rejoinders push back against the Strawsonian consensus.\n\nFirst, **Michael Clark’s “Ifs and hooks” (1971)** scrutinizes standard anti-hook arguments as applied to singular factual conditionals. Clark distinguishes rule-like or lawlike generalizations from particular factual conditionals, arguing that several standard objections—such as hesitation to endorse a conditional when ¬P is known, or puzzles about negated conditionals—need not undermine a truth-functional semantics for factual “if” statements once epistemic contexts and conversational point are properly separated from truth-conditions.\n\nSecond, **H. P. Grice (1989, pp. 22–40 & 58–85)** constructs a systematic pragmatic defense of P ⊃ Q by distinguishing **what is said** (semantic truth-conditions) from **what is conversationally implicated** (pragmatics). Assuming P ⊃ Q is what is literally said, Grice invokes the Cooperative Principle and specifically the **Maxim of Quantity** (“make your contribution as informative as is required”). Because ¬P and Q are each strictly stronger and no less concise than P ⊃ Q, a speaker who already knows ¬P or knows Q violates Quantity by asserting the weaker conditional. Furthermore, since one rarely has grounds to rule out P ∧ ¬Q without knowing ¬P or Q unless one possesses a non-truth-functional bridge from P to Q, asserting “If P, then Q” conversationally implicates the **Indirectness Condition**—that such a non-truth-functional ground exists. Crucially, Grice argues this implicature passes standard pragmatic tests such as **cancellability** and **non-detachability**, explaining why paradoxical conditionals sound absurd without sacrificing the clean two-valued semantics of P ⊃ Q.\n\n### 5. Critical Evaluation\nGrice’s separation of semantics from pragmatics is philosophically brilliant: it preserves classical deductive logic (Modus Ponens, Contraposition, Hypothetical Syllogism) while explaining ordinary conversational intuitions under general principles of rational communication rather than ad hoc stipulations about “if”. Yet two deep vulnerabilities remain, propelling the rest of the course. First, as Frank Jackson (1979) will object in Unit 2, the oddity of asserting “If P, then Q” when P is extremely improbable cannot simply be cancelled away in Gricean fashion—and Grice struggles to explain why a conditional is unassertible when ¬P is *merely probable* rather than known. Second, as Strawsonian and later suppositional critics (Edgington 1986) press, even in silent private belief—where no hearer can be misled by a Quantity violation—a rational agent does not believe “If it snows in July, the desert will freeze” merely upon believing it will not snow in July. Thus, while Unit 1 establishes that pragmatic factors explain much of our discomfort with ⊃, it leaves open whether conversational implicature alone can save the truth-functional account.',
        simpleAnswerHi:
          'इस 20 अंकों के उत्तर को पांच सुव्यवस्थित हिस्सों में लिखें। सबसे पहले semantics बनाम pragmatics का सवाल रखते हुए P ⊃ Q का truth-table और इसके तीनों paradoxes (false-antecedent, true-consequent, और negated conditional ¬(P ⊃ Q) ⊢ P ∧ ¬Q) स्पष्ट करें। फिर Strawson (1952, pp. 78–90) की आलोचना रखें कि आम ’if’ के लिए grounding connection चाहिए और ¬P जानने पर हम conditional को सच नहीं मानते। इसके बाद दो pro-hook बचाव प्रस्तुत करें: पहला, Michael Clark (1971) जो factual conditionals पर anti-hook उदाहरणों की जांच करके hook की उपयोगिता बचाते हैं; और दूसरा, H. P. Grice (1989, pp. 22–40 & 58–85) जो Cooperative Principle, Maxim of Quantity और Indirectness Condition के जरिए अजीबपन को cancellable conversational implicature बताते हैं। अंत में आलोचनात्मक मूल्यांकन करते हुए Unit 2 की ओर पुल बनाएं — दिखाएं कि Jackson की non-cancellability आपत्ति और अकेले मन में सोचने (private belief) की समस्या Grice के बचाव को चुनौती देती है।',
        examinerNote:
          'Top-band essays must accurately cite all three Unit 1 texts (Strawson 1952 pp. 78–90, Clark 1971, Grice 1989 pp. 22–40 & 58–85), clearly explain the Quantity/Indirectness mechanism, and evaluate its limits fairly.',
        sourceAnchor: 'Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39; Grice (1989), pp. 22–40 & 58–85'
      },
      {
        id: 'dse65_qa_u2_short',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Explain Frank Jackson’s concept of “robustness” and show how it bridges material truth-conditions (P ⊃ Q) and conditional-probability assertibility Pr(Q | P).',
        questionHi:
          'Frank Jackson की ’robustness’ अवधारणा को समझाएं और दिखाएं कि यह material truth-conditions (P ⊃ Q) और conditional-probability assertibility Pr(Q | P) के बीच पुल कैसे बनाती है।',
        keyTermsToInclude: [
          'Equivalence Thesis (P ⊃ Q)',
          'Conventional implicature / assertibility condition',
          'Robustness with respect to P',
          'Pr(P ⊃ Q | P) = Pr(Q | P)'
        ],
        answerOutline: [
          'State Jackson’s goal: preserve P ⊃ Q as semantic truth-conditions while adopting Adams’s Pr(Q | P) rule for assertibility.',
          'Define robustness of P ⊃ Q with respect to P: one’s high degree of belief in P ⊃ Q would survive learning P.',
          'Show the formal derivation Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P).',
          'Explain how this rules out asserting “If P, Q” solely on high Pr(¬P) when Pr(Q | P) is low.'
        ],
        modelAnswer:
          'In “On assertion and indicative conditionals” (1979), Frank Jackson seeks to rescue the Equivalence Thesis—that “If P, then Q” has the truth-conditions of the material conditional P ⊃ Q—without relying on Grice’s cancellable conversational implicatures. Jackson observes that the assertibility of an indicative conditional tracks the conditional probability Pr(Q | P), not the unconditional probability Pr(P ⊃ Q). Whenever Pr(P) is very low, Pr(P ⊃ Q) = Pr(¬P ∨ Q) is close to 1 even if Pr(Q | P) is near 0; yet such conditionals are unassertible.\n\nTo explain why, Jackson proposes that using the word “if” carries a **conventional assertibility condition** (conventional implicature): the speaker signals that their high degree of belief in P ⊃ Q is **robust with respect to P**—meaning that learning P would not undermine their belief in P ⊃ Q. Formally, robustness with respect to P requires Pr(P ⊃ Q | P) to be high. Because Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P), robustness of the material conditional with respect to its antecedent reduces identically to high conditional probability Pr(Q | P). Thus, Jackson explains probabilistic assertibility data while keeping P ⊃ Q as literal truth-conditions.',
        simpleAnswerHi:
          'Jackson (1979) का लक्ष्य Equivalence Thesis (semantic truth-condition = P ⊃ Q) को बचाते हुए Grice की cancellable implicature छोड़कर Adams का conditional-probability assertibility नियम अपनाना है। वे ’robustness’ की परिभाषा इस तरह देते हैं: P ⊃ Q में आपका ऊँचा विश्वास P के सापेक्ष तब robust होता है जब P के सच होने का पता चलने पर भी वह विश्वास ऊँचा बना रहे — यानी Pr(P ⊃ Q | P) ऊँचा हो। अब सरल probability नियम से स्पष्ट करें: Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P), क्योंकि P मान लेने पर ¬P की संभावना 0 हो जाती है। यही पहचान बताती है कि सिर्फ ¬P की ऊँची संभावना (कम Pr(P)) के भरोसे हम ’If P, Q’ क्यों नहीं बोल सकते अगर Pr(Q | P) कम हो — साथ ही यह भी साफ रखें कि robustness conventional assertibility है, semantic truth-condition नहीं।',
        examinerNote:
          'Must include the exact mathematical identity Pr(P ⊃ Q | P) = Pr(Q | P) and clearly distinguish conventional assertibility from semantic truth-conditions.',
        sourceAnchor: 'Jackson (1979), Philosophical Review 88(4), 565–589'
      },
      {
        id: 'dse65_qa_u2_medium',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question:
          'Contrast Appiah’s (1984) critique of Jackson’s material-conditional hybrid with Rieger’s (2006) “simple theory” defending the material account.',
        questionHi:
          'Jackson के material-conditional hybrid पर Appiah (1984) की आलोचना की तुलना material सिद्धांत का बचाव करने वाली Rieger (2006) की ’simple theory’ से करें।',
        keyTermsToInclude: [
          'Equivalence Thesis',
          'Jackson’s robustness & assertibility split',
          'Appiah’s semantic–epistemic disconnect',
          'Rieger’s simple theory (parsimony + pragmatics)',
          'Saving the original account'
        ],
        answerOutline: [
          'Frame Unit 2’s dialectic: can the material conditional be saved by pairing it with an account of conditional assertion?',
          'Summarize Jackson’s hybrid (truth = P ⊃ Q; assertibility = robustness / Pr(Q | P)).',
          'Present Appiah’s (1984) critique: if rational credence, assertion, and evaluation track Pr(Q | P) and diverge sharply from Pr(P ⊃ Q), material truth-conditions become semantically idle and poorly integrated with belief revision.',
          'Present Rieger’s (2006) counter-move: defend the “simple theory” (A ⊃ B + pragmatics) on grounds of semantic parsimony, compositionality, and classical inference, shifting the burden onto complex intensional and probabilistic rivals.',
          'Synthesize the core trade-off between psychological/probabilistic fidelity (Appiah) and formal compositional simplicity (Rieger).'
        ],
        modelAnswer:
          'Unit 2 asks whether the classical material conditional (A ⊃ B) can be saved once Grice’s conversational-implicature defence runs into trouble. Frank Jackson (1979) tries to rescue the Equivalence Thesis by splitting semantic truth-conditions (A ⊃ B) from a conventional assertibility condition—robustness of A ⊃ B under A, which equals conditional probability Pr(B | A). K. A. Appiah (1984) and Adam Rieger (2006) pull this debate in sharply opposite directions.\n\nIn “Jackson on the material conditional” (1984), **Appiah** attacks Jackson’s hybrid for creating an artificial gulf between semantic content and rational psychology. If “If A, then B” literally expresses the proposition A ⊃ B, then a rational agent’s degree of belief in what the sentence says should be Pr(A ⊃ B). Yet by Jackson’s own account, speakers’ acceptance, rejection, and assertion of indicative conditionals systematically track Pr(B | A)—even when Pr(A) is near 0 and Pr(A ⊃ B) approaches 1 while Pr(B | A) is near 0. Appiah argues that an alleged truth-condition that diverges from rational acceptance norms and plays no direct role in ordinary belief revision or conditional evaluation is explanatorily idle: once Pr(B | A) does all the cognitive work, retaining A ⊃ B under a conventional-implicature patch looks ad hoc.\n\nBy contrast, in “A simple theory of conditionals” (2006), **Rieger** mounts a bold counter-offensive (“saving the original account”). Rather than conceding that material implication was refuted by probability puzzles or possible-world semantics, Rieger argues that a straightforward material conditional semantics (A ⊃ B) combined with Gricean-style pragmatic norms remains superior on grounds of **simplicity and systematicity**. Alternative possible-worlds and non-truth-conditional frameworks introduce heavy metaphysical or non-classical machinery (similarity orderings, selection functions, or loss of standard truth-conditions for embeddings) while still facing counterexamples of their own. For Rieger, classical compositional rules (Modus Ponens, ¬A ∨ B ↔ (A ⊃ B), and standard embedding behaviour) provide strong positive reason to keep A ⊃ B and diagnose ordinary oddities pragmatically.\n\nTogether, Appiah and Rieger expose the fundamental methodological dilemma of Unit 2: Appiah prioritizes alignment between meaning and conditional credence Pr(B | A) (pointing forward to Edgington in Unit 4), whereas Rieger prioritizes compositional simplicity and deductive clarity (resisting Unit 3’s possible worlds and Unit 4’s expressivism).',
        simpleAnswerHi:
          'पहले संक्षेप में Unit 2 की मुख्य बहस और Jackson (1979) के hybrid मॉडल (truth = A ⊃ B; conventional assertibility = robustness = Pr(B | A)) को स्पष्ट करें। इसके बाद K. A. Appiah (1984) की आलोचना रखें: जब वक्ताओं का rational विश्वास, स्वीकृति और मूल्यांकन पूरी तरह Pr(B | A) पर चलता है और वह Pr(A ⊃ B) से बार-बार बहुत अलग होता है, तो A ⊃ B को छिपा हुआ semantic truth-condition मानने का कोई epistemic काम नहीं रह जाता। दूसरी ओर Adam Rieger (2006) की ’simple theory’ रखें, जो A ⊃ B + pragmatics का सकारात्मक बचाव करती है — वे दिखाते हैं कि classical hook सबसे सरल, parsimonious और compositional है और embedded या deductive तर्कों में बहुत आसानी से काम करता है। अंत में दोनों के बीच के मुख्य संतुलन (Appiah की मनोवैज्ञानिक/संभाव्यता सटीकता बनाम Rieger की formal compositional सरलता) पर निष्कर्ष दें।',
        examinerNote:
          'Reward sharp contrast between Appiah’s epistemic/credence critique of Jackson and Rieger’s positive parsimony/compositionality defence of the material conditional.',
        sourceAnchor: 'Jackson (1979); Appiah (1984), pp. 77–81; Rieger (2006), pp. 233–240'
      },
      {
        id: 'dse65_qa_u3_short',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'How does Robert Stalnaker (1975) distinguish “reasonable inference” from semantic validity using the example “A or B; therefore if not-A, then B”?',
        questionHi:
          '’A or B; therefore if not-A, then B’ उदाहरण की मदद से समझाएं कि Robert Stalnaker (1975) ’reasonable inference’ को semantic validity से कैसे अलग करते हैं।',
        keyTermsToInclude: [
          'Selection function f(A, w)',
          'Context set',
          'Pragmatic constraint on indicatives',
          'Reasonable inference vs. semantic validity'
        ],
        answerOutline: [
          'State why A ∨ B ⊭ ¬A > B on Stalnaker’s selection-function semantics.',
          'Define the conversational context set and the indicative pragmatic constraint (f(¬A, w) stays inside the context set when ¬A is compatible with it).',
          'Trace how asserting A ∨ B updates the context set so every world satisfies A ∨ B, forcing B to hold at f(¬A, w).',
          'Conclude why the step is pragmatically reasonable without collapsing > into ⊃.'
        ],
        modelAnswer:
          'On Robert Stalnaker’s possible-worlds semantics (1975), “If ¬A, then B” (¬A > B) is true at world w iff B holds at f(¬A, w), the closest ¬A-world to w. Semantically, “A ∨ B” does **not** entail “¬A > B”: at a world where A is true, A ∨ B holds automatically, yet the closest ¬A-world f(¬A, w) could still make B false. Making A ∨ B ⊨ ¬A > B semantically valid would collapse > into the material conditional and reintroduce the false-antecedent paradox (A ⊨ ¬A > B).\n\nNevertheless, inferring “If ¬A, then B” from an assertion of “A or B” strikes us as compelling. Stalnaker explains this by defining a **reasonable inference** via conversational **context sets** (the worlds compatible with shared presuppositions). When a speaker asserts “A or B”, they update the context set so that every remaining world satisfies A ∨ B. For an indicative conditional, Stalnaker’s pragmatic constraint requires that if ¬A is compatible with the context set, f(¬A, w) must be selected from *inside* that context set. Since every ¬A-world inside the updated context set satisfies B, “If ¬A, then B” is guaranteed to be true/assertible relative to that updated context—making the inference pragmatically reasonable without being semantically valid.',
        simpleAnswerHi:
          'Stalnaker (1975) की selection-function semantics में ’¬A > B’ किसी दुनिया w में तभी सच है जब w के सबसे करीब के ¬A-world f(¬A, w) में B सच हो। इसलिए A ∨ B से ¬A > B **semantically valid नहीं** है (जहाँ A सच हो वहाँ A ∨ B तो सच होगा, पर f(¬A, w) में B गलत हो सकता है); अगर इसे semantically valid मान लिया जाए तो A ⊨ ¬A > B (material paradox) वापस आ जाएगा और > वापस ⊃ में ढह जाएगा। लेकिन बातचीत में जब वक्ता ’A ∨ B’ कहता है, तो context set अपडेट होकर सिर्फ (A ∨ B)-worlds तक सीमित हो जाता है। Indicative conditionals की pragmatic शर्त f(¬A, w) को उसी अपडेट हुए context set के अंदर रखती है, जहाँ हर ¬A-world में B पक्का सच होगा — इसी कारण यह कदम semantic validity के बिना भी एक **reasonable inference** बन जाता है।',
        examinerNote:
          'Ensure the student explicitly notes why semantic validity of A ∨ B ⊨ ¬A > B would reintroduce A ⊨ ¬A > B.',
        sourceAnchor: 'Stalnaker (1975), Philosophia 5(3), 269–286'
      },
      {
        id: 'dse65_qa_u3_medium',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question:
          'How do Stalnaker (1975) and von Fintel (2012) account for the difference between indicative and subjunctive (counterfactual) conditionals within a possible-worlds framework?',
        questionHi:
          'Possible-worlds ढांचे के अंदर Stalnaker (1975) और von Fintel (2012) indicative और subjunctive (counterfactual) conditionals के फर्क को कैसे समझाते हैं?',
        keyTermsToInclude: [
          'Selection function f(A, w) / variably strict quantification',
          'Context set & pragmatic constraint',
          'Oswald–Kennedy example',
          'Fake past morphology / modal domain-widening',
          'Anderson’s arsenic example'
        ],
        answerOutline: [
          'Introduce the Oswald–Kennedy contrast showing that indicative and subjunctive conditionals with the same antecedent and consequent can differ sharply in truth/acceptability.',
          'Explain Stalnaker’s (1975) unified semantics + pragmatic context-set constraint: indicatives stay inside the context set; subjunctives exit it.',
          'Add von Fintel’s (2012) linguistic semantics: variably strict modal quantification (□→), Kratzerian restrictor/ordering, and “fake” past tense widening the modal horizon.',
          'Clarify that subjunctives do not semantically entail ¬A (Anderson’s arsenic case) and note similarity/asymmetry challenges (Sobel sequences).'
        ],
        modelAnswer:
          'A classic puzzle in possible-worlds semantics is why pairs such as “If Oswald didn’t kill Kennedy, someone else did” (indicative) and “If Oswald hadn’t killed Kennedy, someone else would have” (subjunctive) elicit opposite judgments even though both share the same antecedent and consequent. Rather than positing two unrelated conditional operators, Robert Stalnaker (1975) and Kai von Fintel (2012) explain this divergence through the interaction of a unified possible-worlds semantics with conversational context sets and modal morphology.\n\nIn **Stalnaker (1975)**, both indicative and subjunctive conditionals share the same semantic rule: A > B is true at world w iff B holds at the closest A-world f(A, w). The crucial split is **pragmatic**. Conversation operates against a **context set**—the set of worlds compatible with what participants take for granted (including, in our context, that Kennedy was shot). Indicative conditionals carry a pragmatic constraint: if A is compatible with the context set, f(A, w) must be drawn from *inside* the context set. Thus, picking an Oswald-didn’t-shoot world inside our context set guarantees someone else shot Kennedy. **Subjunctive** mood, by contrast, explicitly signals that f(A, w) is permitted to step *outside* the current context set, suspending presupposed facts such as Kennedy’s assassination and evaluating worlds shaped by broader historical/causal laws.\n\n**Kai von Fintel (2012)** deepens this picture within modern Stalnaker–Lewis–Kratzer semantics. On the variably strict modal account, a subjunctive conditional (A □→ B) quantifies over the closest A-worlds relative to a modal base and ordering source, which accounts for why Antecedent Strengthening fails (Sobel sequences). Linguistically, von Fintel highlights the puzzle of **“fake” past-tense morphology**: extra past tense in “If Oswald *hadn’t* killed Kennedy” or “If she *were* here tomorrow” does not mark past clock time, but instead signals **modal domain-widening**—expanding the modal horizon beyond the worlds currently treated as epistemically live. Finally, von Fintel stresses that “counterfactual” is slightly misleading: as Anderson’s arsenic case demonstrates (“If Jones had taken arsenic, he would show just these symptoms”), subjunctives do not semantically entail ¬A; they simply allow the modal domain to reach outside the default indicative context set.',
        simpleAnswerHi:
          'शुरुआत मशहूर Oswald–Kennedy जोड़े से करें (’If Oswald didn’t kill Kennedy, someone else did’ सच लगता है, जबकि ’If Oswald hadn’t killed Kennedy, someone else would have’ गलत लगता है) ताकि यह साफ हो कि एक ही antecedent-consequent वाले indicative और subjunctive अलग मूल्यांकन क्यों देते हैं। Stalnaker (1975) दोनों के लिए एक ही selection-function semantics f(A, w) रखते हैं और फर्क को pragmatic context set से समझाते हैं: indicative में f(A, w) बातचीत के common ground (context set) के अंदर रहता है, जबकि subjunctive morphology इससे बाहर के worlds देखने की इजाजत देती है। फिर Kai von Fintel (2012) का भाषायी विश्लेषण जोड़ें: variably strict modal quantification (□→), Kratzerian restrictor/ordering, और ’fake’ past tense जो बीते समय के बजाय modal domain-widening का संकेत देता है। साथ ही Anderson के arsenic उदाहरण से स्पष्ट करें कि subjunctives अपने antecedent का गलत होना semantically entail नहीं करते।',
        examinerNote:
          'Strong answers connect Stalnaker’s pragmatic context-set account cleanly with von Fintel’s linguistic analysis of fake past tense and modal domain-widening.',
        sourceAnchor: 'Stalnaker (1975), pp. 269–286; von Fintel (2012), pp. 466–477'
      },
      {
        id: 'dse65_qa_u4_short',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Why does Dorothy Edgington (1986) argue that indicative conditionals do not have truth-conditions?',
        questionHi:
          'Dorothy Edgington (1986) क्यों तर्क देती हैं कि indicative conditionals के truth-conditions नहीं होते?',
        keyTermsToInclude: [
          'The Equation: Pr(If A, B) = Pr(B | A)',
          'Suppositional theory / Ramsey test',
          'Material mismatch (Pr(A ⊃ B) ≥ Pr(¬A))',
          'Lewis’s triviality results'
        ],
        answerOutline: [
          'State Edgington’s positive proposal: asserting/believing “If A, B” expresses conditional credence Pr(B | A) under the supposition of A.',
          'Show why material truth-conditions (A ⊃ B) fail the Equation whenever Pr(A) is low and Pr(B | A) is low.',
          'Cite Lewisian triviality: no propositional truth-condition (including possible-worlds propositions) can universally satisfy Pr(X) = Pr(B | A).',
          'Conclude that conditionals govern suppositional reasoning without expressing truth-evaluable propositions.'
        ],
        modelAnswer:
          'In “Do conditionals have truth-conditions?” (1986), Dorothy Edgington argues that ordinary indicative conditionals lack truth-conditions altogether. Her argument begins from **the Equation** (inspired by Ramsey and Adams): a rational agent’s degree of belief in “If A, then B” equals the conditional probability **Pr(B | A)** (where Pr(A) > 0). Rather than describing a state of the actual or nearby worlds, uttering “If A, then B” endorses B *under the supposition* of A—much like a conditional bet that is called off if A turns out false.\n\nIf “If A, then B” expressed a proposition X with truth-conditions, rational credence in the conditional would have to equal Pr(X). However, the material conditional A ⊃ B fails dramatically because Pr(A ⊃ B) = Pr(¬A) + Pr(A ∧ B) is always at least Pr(¬A), making A ⊃ B highly probable whenever A is unlikely, even when Pr(B | A) is near zero. Moreover, **David Lewis’s triviality results** demonstrate that *no* truth-conditional proposition—not even a possible-worlds conditional A > B—can satisfy Pr(X) = Pr(B | A) across all rational probability functions without trivializing the probability space. Edgington concludes that indicative conditionals express conditional credences rather than truth-conditional propositions.',
        simpleAnswerHi:
          'Edgington (1986) का तर्क **the Equation** (Ramsey और Adams से प्रेरित) से शुरू होता है: ’If A, then B’ में एक समझदार व्यक्ति के विश्वास की मात्रा conditional probability **Pr(B | A)** (जहाँ Pr(A) > 0) के बराबर होती है। उनके नकारात्मक तर्क के दो साफ हिस्से हैं। पहला, material conditional (A ⊃ B) इस Equation पर फेल हो जाता है क्योंकि जब Pr(A) और Pr(B | A) दोनों कम हों, तब भी Pr(A ⊃ B) बहुत ऊँचा रहता है। दूसरा, David Lewis के **triviality results** साबित करते हैं कि कोई भी अन्य truth-conditional proposition X (possible-worlds propositions समेत) सभी rational probability functions में हमेशा Pr(X) = Pr(B | A) को पूरा नहीं कर सकता। इसलिए Edgington निष्कर्ष निकालती हैं कि indicative conditionals कोई truth-evaluable proposition नहीं कहते, बल्कि A की supposition के तहत conditional विश्वास (credence) व्यक्त करते हैं।',
        examinerNote:
          'Clearly state both halves of Edgington’s negative argument: failure of A ⊃ B plus Lewisian triviality against non-truth-functional truth-conditions.',
        sourceAnchor: 'Edgington (1986), Crítica 18(52), 3–30; Edgington (2003), pp. 380–401'
      },
      {
        id: 'dse65_qa_u4_long',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question:
          'Examine Dorothy Edgington’s suppositional account of conditionals (1986, 2003) and critically assess Max Kölbel’s (2000) objection regarding compounds of conditionals.',
        questionHi:
          'Conditionals पर Dorothy Edgington के suppositional सिद्धांत (1986, 2003) का परीक्षण करें और compounds of conditionals के बारे में Max Kölbel (2000) की आपत्ति का आलोचनात्मक मूल्यांकन करें।',
        keyTermsToInclude: [
          'Suppositional theory / The Equation Pr(B | A)',
          'Lewisian triviality results',
          'Conditional questions & defective truth-table (Edgington 2003)',
          'Frege–Geach / embedding problem',
          'Conjunctions of conditionals',
          'Quantified conditionals (∀x / ∃x)'
        ],
        answerOutline: [
          'Introduction: Situate Unit 4 as the radical non-truth-conditional turn after materialist (Units 1–2) and possible-world (Unit 3) truth-conditional theories.',
          'Edgington (1986): The Equation Pr(If A, B) = Pr(B | A), critique of A ⊃ B and possible worlds via Lewisian triviality, probabilistic validity.',
          'Edgington (2003): Extending suppositionalism via conditional questions, conditional imperatives, Import–Export, and psychological data on irrelevant ¬A cases.',
          'Kölbel (2000) on Compounds: Review Edgington’s partial treatment of negations, disjunctions, and stacked conditionals, then detail Kölbel’s decisive objections—conjunctions with distinct antecedents and quantification into conditional contexts.',
          'Critical Assessment: Evaluate whether compositional non-truth-conditional logics (e.g., trivalent/conditional-event semantics) can answer Kölbel without surrendering Edgington’s Equation.'
        ],
        modelAnswer:
          '### 1. Introduction: Dropping Truth-Conditions\nAll theories examined in Units 1–3—whether material-conditional (Grice, Jackson, Rieger) or possible-worlds (Stalnaker, von Fintel)—assume that indicative conditionals express propositions with truth-conditions. In Unit 4, Dorothy Edgington (1986, 2003) breaks decisively with that consensus, arguing that indicative conditionals have **no truth-conditions** at all. Max Kölbel (2000) tests this radical expressivist alternative against the compositional structure of natural language, asking whether a non-truth-conditional theory can survive **compounds of conditionals**.\n\n### 2. Edgington’s Suppositional Theory (1986 & 2003)\nIn *“Do conditionals have truth-conditions?”* (1986, pp. 3–30), Edgington builds on Frank Ramsey and Ernest Adams to defend **the Equation**: a rational speaker’s degree of belief in “If A, then B” equals the conditional probability Pr(B | A) (whenever Pr(A) > 0). To assert “If A, then B” is not to assert that the actual world or the closest possible world satisfies a truth-condition; it is to suppose A and endorse B within that supposition—functionally analogous to a conditional bet that is voided rather than won if A proves false.\n\nWhy does this exclude truth-conditions? First, classical material truth-conditions (A ⊃ B) wildly diverge from Pr(B | A) whenever Pr(A) is low, assigning high probability to absurd conditionals merely because ¬A is likely. Second, **David Lewis’s triviality results** show that *no* truth-conditional proposition X—including Stalnaker’s possible-worlds proposition A > B—can satisfy Pr(X) = Pr(B | A) across all rational probability distributions without collapsing the space of probabilities. Rather than abandoning the Equation, Edgington abandons truth-conditions, explaining deductive argument validity (such as Modus Ponens) via **probabilistic uncertainty preservation**.\n\nIn *“What if? Questions about conditionals”* (2003, pp. 380–401), Edgington reinforces suppositionalism with linguistic and psychological evidence. Conditional questions (“If it rains, will we stay inside?”) and conditional imperatives (“If the bell rings, leave the room!”) clearly do not have truth-conditions; rather, the antecedent A restricts the domain of the speech act to a hypothetical supposition. Likewise, empirical psychology shows that ordinary reasoners treat ¬A cases as irrelevant (“defective truth-tables”) rather than verifying, and effortlessly endorse Import–Export equivalences (“If A and B, C” ↔ “If A, then if B, C”), matching Pr(C | A ∧ B).\n\n### 3. Kölbel’s Critique: The Problem of Compounds (2000)\nAny non-truth-conditional (expressivist) semantics faces the **Frege–Geach embedding problem**: when a conditional appears unasserted inside a complex sentence—under negation, disjunction, conjunction, or quantifiers—how does its meaning contribute compositionally to the whole? In *“Edgington on compounds of conditionals”* (2000, pp. 97–108), Max Kölbel grants that Edgington proposes plausible local accounts for several simple embeddings: she treats “Not (if A, B)” as “If A, not B”, handles iterated conditionals (“If A, then if B, C”) via Import–Export, and offers bespoke readings for certain disjunctions.\n\nHowever, Kölbel argues that Edgington’s framework breaks down on two central syntactic constructions:\n1. **Conjunctions of Conditionals (and Further Embeddings Thereof):** Consider “(If A, then B) and (If C, then D)” where A and C are distinct antecedents (for instance, “If the red button is pressed, the bell rings, and if the blue button is pressed, the light flashes”). In truth-conditional semantics, a conjunction is true iff both conjuncts are true. For Edgington, neither conjunct has a truth-condition, and no single conditional probability Pr(· | ·) captures a pair of conditional suppositions with distinct antecedents—especially when that conjunction itself is negated or embedded inside a larger disjunction.\n2. **Quantification into Conditional Contexts:** Kölbel’s sharpest challenge targets sentences such as “Every student will pass if they study” (`∀x (if x studies, x passes)`) or “Someone will complain if you raise fees” (`∃x (if you raise fees, x complains)`). In standard Tarskian semantics, universal and existential quantifiers operate over open formulas possessing **satisfaction conditions** (truth relative to an assignment of values to variable x). If “if Fx, then Gx” has no truth-conditions—and hence no satisfaction conditions—Edgington’s expressivism lacks a general recursive rule explaining what the quantified sentence means or how we infer from “Every student will pass if they study” to “Priya will pass if she studies.”\n\n### 4. Critical Assessment\nKölbel’s critique exposes the central tension in philosophy of conditionals. Edgington’s suppositionalism fits unembedded indicative conditionals, conditional questions, and conditional credences far better than the material hook, and avoids triviality traps that afflict possible-worlds propositions. Yet Kölbel demonstrates that unembedded fidelity is not enough: natural language treats conditionals as fully embeddable building blocks inside conjunctions and quantificational structures. Unless suppositionalists can construct a systematic compositional semantics (for instance, via three-valued conditional events or non-classical probabilistic semantics that preserve Edgington’s Equation inside quantifiers), truth-conditionalists—whether Stalnakerian possible-worlds theorists or Neo-Gricean materialists like Rieger—retain a powerful compositional advantage.',
        simpleAnswerHi:
          'इस 20 अंकों के उत्तर में सबसे पहले Unit 4 को Units 1–3 के truth-conditional सिद्धांतों (materialist और possible-worlds) से अलग एक बड़े मोड़ के रूप में रखें। फिर Edgington (1986) का मुख्य ढांचा समझाएं — The Equation Pr(If A, B) = Pr(B | A), material conditional A ⊃ B की विफलता, और Lewisian triviality के जरिए सभी truth-conditional सिद्धांतों का खंडन। इसके बाद Edgington (2003) के अतिरिक्त प्रमाण जोड़ें: conditional questions (’If it rains, will we stay inside?’), conditional imperatives, Import–Export, और मनोवैज्ञानिक ’defective truth-table’ आंकड़े जो दिखाते हैं कि आम लोग ¬A को अप्रासंगिक मानते हैं। अगले भाग में Max Kölbel (2000) की दो-तरफा Frege–Geach चुनौती विस्तार से लिखें: Edgington के ad hoc paraphrases कुछ negations और stacked conditionals तो संभालते हैं, पर अलग antecedents वाले conditionals के **conjunctions** और **quantified conditionals** (∀x (if Fx, Gx)) के लिए कोई व्यवस्थित compositional semantics नहीं दे पाते। अंत में आलोचनात्मक मूल्यांकन करें कि क्या trivalent या conditional-event logics इस खाई को भर सकती हैं या Kölbel का compositional दबाव truth-conditional दृष्टिकोण को फिर मजबूत बनाता है।',
        examinerNote:
          'A doctoral-grade answer must explicitly trace Lewisian triviality in Edgington (1986), conditional questions/psychological data in Edgington (2003), and Kölbel’s exact two-pronged critique (distinct-antecedent conjunctions and quantified conditionals) rather than generic Frege–Geach remarks.',
        sourceAnchor: 'Edgington (1986), pp. 3–30; Edgington (2003), pp. 380–401; Kölbel (2000), pp. 97–108'
      }
    ]
  }
};

export default suite;
