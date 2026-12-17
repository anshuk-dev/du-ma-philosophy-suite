import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_sbc_2',
  code: 'SBC 2',
  semester: 1,
  title: 'Effective Reasoning in Everyday Life',
  guideWords: 'LANGUAGE — FALLACIES — PROBABILITY',
  orientation: {
    simpleOverview:
      'Every day, advertisements, politicians, news anchors, and friends try to win us over with clever wording, emotional pressure, or misleading numbers. How can you tell whether someone has given you a solid reason or just dressed up a weak claim in dramatic language? Drawn from Irving Copi and Carl Cohen’s classic logic textbook, this practical course sharpens two everyday defense tools. First, we look closely at language itself: separating neutral facts from emotionally loaded spin, telling real disagreements in belief apart from clashes in attitude, and spotting common informal fallacies like personal attacks or slippery wordplay. Second, we turn to probability—learning what chance really means, how to combine odds without falling for the gambler’s fallacy, and how expected value guides smart choices under uncertainty.',
    simpleOverviewHi:
      'हर रोज विज्ञापन, नेता, टीवी एंकर और दोस्त हमें चालाक शब्दों, भावनात्मक दबाव या भटकाने वाले आंकड़ों से मनाने की कोशिश करते हैं। आप कैसे पहचानेंगे कि किसी ने वाकई ठोस वजह दी है या बस कमजोर बात को नाटकीय भाषा में सजाया है? Irving Copi और Carl Cohen की क्लासिक logic किताब से लिया गया यह व्यावहारिक course दो मजबूत औजार सिखाता है। पहले हिस्से में हम भाषा को बारीकी से देखते हैं—तटस्थ तथ्यों को भावनात्मक घुमाव से अलग करना, असली विचार-भेद को पसंद के टकराव से अलग पहचानना, और personal attacks या फिसलते शब्दों वाले informal fallacies पकड़ना। दूसरे हिस्से में हम probability की ओर मुड़ते हैं—यह समझते हुए कि संभावना के नियम कैसे काम करते हैं, gambler’s fallacy से कैसे बचा जाए और अनिश्चितता में expected value स्मार्ट फैसले कैसे कराती है।',
    whatIsIt:
      '**Effective Reasoning in Everyday Life (`DU SBC 2 / CBCS PHIL 218`, 2 Credits)** brings **Irving M. Copi & Carl Cohen’s *Introduction to Logic* (14th ed., Chapters 2, 3, and 14)** straight out of dry lecture halls into everyday legal trials, journalism, political debates, and risk choices. Rather than starting with symbolic calculus, Unit 1 trains students to decode what speakers actually *do* beneath misleading grammatical forms (`Informative, Expressive, Directive` + `Belief vs. Attitude Disagreements`) and diagnose **12 classical Informal Fallacies (`Relevance & Ambiguity`)**; Unit 2 equips everyday life with exact **Probability Calculus (`A Priori, Relative Frequency, Subjective` + `Expected Value`)**.',
    whyItMatters:
      'Listen closely to any heated social controversy or news broadcast: *(1)* Someone asks *"I’m merely asking a yes-or-no question: Are you glad you quit taking bribes?"*—how do you dismantle **Complex Questions** cleanly? *(2)* Why do two politicians argue endlessly using identical factual numbers (`same belief`), yet stay deadlocked (**disagreement in attitude** — **Copi & Cohen Ch. 2**)? *(3)* Why does `"Every citizen is eligible, so all citizens together can win the jackpot simultaneously"` fool voters (**Fallacy of Composition** vs. **Division**)? *(4)* When deciding whether buying extended laptop warranty or lottery tickets makes sense, how does **Expected Value (`Ch. 14`)** protect your wallet against illusion?',
    unitArc:
      '**Unit 1 (*The Different Functions of Language and Informal Fallacies*)** anchors **Copi & Cohen Chapters 2 & 3**: distinguishing **Informative, Expressive, and Directive** functions (`& ceremonial mixtures`) from misleading **Forms of Discourse** (*declarative/interrogative/imperative*); calibrating **Emotive Language** (*emotive neutrality vs. loaded persuasion*); separating **Disagreements in Belief vs. Attitude**; and mastering **Fallacies of Relevance** (*Ad Ignorantiam, Complex Question, Ad Hominem, False Cause, Begging the Question, Appeal to Force, Irrelevant Conclusion*) alongside **Fallacies of Ambiguity** (*Equivocation, Amphiboly, Accent, Composition, Division*). **Unit 2 (*Probability*)** completes **Copi & Cohen Chapter 14**: comparing **Classical A Priori, Relative Frequency, and Subjective** probability, calculating **Conjunction (P(A∧ B)), Disjunction (P(A∨ B)), and Negation (1-P)**, and evaluating real-world gambles via **Expected Value**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Language Functions, Agreement Matrix & Probability Basics',
        competency:
          'Distinguish **Informative, Expressive, Directive** discourse regardless of surface punctuation, separate **Disagreement in Belief vs. Attitude**, name all **Fallacies of Relevance & Ambiguity**, and state the three probability theories (`Copi Ch. 14`).',
        diagnosticCheck:
          'Can a grammatically polite **question (`"Could you close the door?"`)** actually serve a **Directive** function rather than seeking literal information?',
      },
      {
        tier: 'Intermediate',
        focus: 'Precision Diagnostics: Fallacies & Calculus Rules',
        competency:
          'Spot **Circumstantial vs. Abusive *Ad Hominem***, **Equivocation (`word sense shift`) vs. Amphiboly (`grammatical structure ambiguity`)**, **Composition (`parts → whole`) vs. Division (`whole → parts`)**, and apply the **General Disjunction Rule (P(A) + P(B) - P(A∧ B))** accurately.',
        diagnosticCheck:
          'If a fair die is rolled once AND a fair coin is flipped once, why is P(Six ∨ Heads) **NOT** simply 1/6 + 1/2?',
      },
      {
        tier: 'Advanced',
        focus: 'Resolving Mixed Disputes & Conditional Probability / Expected Value',
        competency:
          'Diagnose all **four Belief–Attitude dispute states** (`knowing why facts settle Belief disputes yet persuasion shifts Attitude`), evaluate **Dependent vs. Independent Conjunction (P(A ∧ B) = P(A) × P(B| A))**, and solve multi-outcome **Expected Value (Σ Pᵢ Vᵢ)** problems cleanly.',
        diagnosticCheck:
          'Why is **"I draw an Ace WITHOUT replacement and then draw a second Ace"** mathematically distinct from **"drawing WITH replacement"**?',
      },
      {
        tier: 'Expert',
        focus: 'Subtle Fallacy & Probability Exam Traps',
        competency:
          'Avoid lethal textbook confusions: **Equivocation vs. Composition** (`distributive vs. collective sense of "all/every"` often triggers Composition/Division!); **Ad Ignorantiam exceptions** (`in criminal courts, presumption of innocence makes unproven guilt legitimately acquit—NOT fallacious Ad Ignorantiam!` and **security background vettings**); **Negative Expected Value (`lotteries/roulette`) vs. rational risk insurance (`diminishing marginal utility of wealth`)**.',
        diagnosticCheck:
          'Can you spot why saying **"No evidence proves the defendant guilty, therefore she must be acquitted"** inside a criminal courtroom is valid legal burden-of-proof, NOT the *Ad Ignorantiam* fallacy?!',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: THE DIFFERENT FUNCTIONS OF LANGUAGE AND INFORMAL FALLACIES
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'The Different Functions of Language and Informal Fallacies (9weeks,9',
      whatThisUnitCovers:
        'Covers **Irving M. Copi & Carl Cohen (*Introduction to Logic*, 14th ed., Chapters 2 & 3)**: the three basic **Functions of Language**, decoupling **Grammatical Form from Discourse Function**, **Emotive Language**, **Belief vs. Attitude Disagreements**, **7 Fallacies of Relevance**, and **5 Fallacies of Ambiguity**.',
      simpleIntro:
        'Consider the difference between calling someone bold, cautious, or stubborn—all three describe the same behavior, yet each steers how your listener feels about it. Before we even check whether an argument is valid, words can quietly shape our judgment. This unit unpacks the many jobs language performs beyond simply stating facts, shows how arguments stall when two speakers confuse differing opinions with differing feelings, and trains you to catch everyday informal fallacies—from distracting red herrings and unfair character attacks to subtle shifts in word meaning.',
      simpleIntroHi:
        'सोचिए किसी व्यक्ति को ’निडर’, ’सावधान’ या ’जिद्दी’ कहने में क्या फर्क है—तीनों एक ही व्यवहार बता सकते हैं, फिर भी हर शब्द सुनने वाले के मन में अलग भावना जगाता है। किसी तर्क की वैधता जांचने से पहले ही शब्द चुपचाप हमारे फैसले को मोड़ सकते हैं। यह unit दिखाता है कि भाषा सिर्फ facts बताने के अलावा और क्या-क्या काम करती है, क्यों बहसें तब अटक जाती हैं जब लोग तथ्यों और भावनाओं के फर्क को उलझा देते हैं, और कैसे आप ध्यान भटकाने वाले red herrings, चरित्र पर हमलों और शब्द-अर्थ के छलावों को पकड़ सकते हैं।',
      readingGuides: [
        {
          citation: 'Copi, I. M., & Cohen, C. (1995). Introduction to Logic (Chs. 2–3).',
          simpleTakeaway:
            'Copi and Cohen show that sentences do three main jobs—sharing information, expressing feelings, and directing action—and trouble starts when speakers disguise emotional spin as neutral reporting. They then catalog classic traps in everyday debate, like attacking the person instead of the point, arguing from ignorance, or sliding silently between two meanings of one word.',
          deepInsight:
            'In Chapter 2, Copi and Cohen dissect emotive neutrality and Stevenson-style distinctions between disagreements in belief (factual) and attitude (evaluative), preventing fruitless verbal disputes. Chapter 3 systematizes informal fallacies into relevance errors (ignoratio elenchi, ad hominem, ad ignorantiam) and linguistic ambiguity (equivocation, amphiboly, composition, division).',
          simpleTakeawayHi:
            'Copi और Cohen दिखाते हैं कि वाक्य तीन मुख्य काम करते हैं—जानकारी देना, भावनाएं जाहिर करना और काम करने का निर्देश देना—और गड़बड़ तब शुरू होती है जब कोई भावनात्मक घुमाव को तटस्थ खबर की तरह पेश करता है। इसके बाद वे रोज की बहसों के पुराने फंदों की सूची देते हैं, जैसे बात के बजाय व्यक्ति पर हमला करना, सबूत न होने को ही सबूत मान लेना, या एक ही शब्द के दो मतलब चुपचाप बदल देना।',
          deepInsightHi:
            'Chapter 2 में Copi और Cohen emotive neutrality तथा Stevenson शैली के disagreements in belief (तथ्यात्मक) और attitude (मूल्यात्मक) के भेद का विश्लेषण करते हैं, जिससे बेकार के verbal disputes से बचा जा सके। Chapter 3 informal fallacies को relevance की गलतियों (ignoratio elenchi, ad hominem, ad ignorantiam) और भाषायी अस्पष्टता (equivocation, amphiboly, composition, division) में व्यवस्थित करता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Functions of Language vs. Grammatical Forms & Emotive Neutrality (Copi & Cohen Ch. 2)',
          tier: 'Basic',
          simpleBasicsHi:
            'Copi और Cohen समझाते हैं कि भाषा सिर्फ किताबों जैसे तथ्य दर्ज करने के लिए नहीं है, बल्कि उसके तीन मुख्य काम (functions) हैं: Informative (सच या झूठ हो सकने वाली जानकारी देना), Expressive (भावनाएं जताने या जगाने के लिए) और Directive (किसी को कोई काम करने या रोकने के लिए कहना)। मजे की बात यह है कि वाक्य का grammatical रूप हमेशा उसके काम से मेल नहीं खाता—जैसे ’क्या दरवाजा खुला नहीं पड़ा है?!’ दिखने में सवाल है, पर असल में यह दरवाजा बंद करने का directive आदेश है।',
          simpleDeepHi:
            'इस पाठ में दो सूक्ष्म अंतर पकड़ने होते हैं: पहला, चार grammatical forms (declarative, interrogative, imperative, exclamatory) और तीन functions एक-से नहीं होते, इसलिए असली इरादा संदर्भ से देखना पड़ता है। दूसरा, एक ही बात के लिए emotive charge वाले शब्द (जैसे ’दृढ़’, ’अड़ियल’, ’मूर्खतापूर्ण जिद्दी’) हमारी राय बदल देते हैं; इसलिए किसी तर्क को जांचने से पहले उसकी भावनात्मक परत हटाकर तटस्थ तथ्यात्मक बात निकालनी चाहिए।',
          layer1_whatIsIt:
            'In Chapter 2 of *Introduction to Logic* (**Copi & Cohen 1995/14th ed.**), language is not merely a dry chalkboard recording encyclopedic facts—it performs **three distinct basic functions**: **(1) Informative** (`stating/denying factual propositions capable of truth or falsity`), **(2) Expressive** (`venting or evoking emotions, poetry, pain—neither true nor false!`), and **(3) Directive** (`guiding or preventing overt action via commands/requests`), almost always blended dynamically inside real human speech (`plus Ceremonial/Performative discourse`)!',
          layer2_whyItMattersAndAnalogy:
            'Test a quick trap right now: someone snaps **"Isn’t the hallway door standing wide open?!"** Look at the punctuation mark: grammatically it’s an **Interrogative question**! Yet nobody expects a long geometry essay measuring degrees of hinge angle (`"Yes, 87 degrees"`). In real conversation, `"Isn’t the door open?!"` functions **Directively** (*"Shut the door!"*) + **Expressively** (*"I’m freezing!"*)! **Copi & Cohen** drill this vital lesson: **NEVER read superficial Grammatical Form (`Declarative, Interrogative, Imperative, Exclamatory`) mechanically as Logical Function!** Even `"I would appreciate quiet"` (`declarative grammar`) acts primarily as a polite **Directive command**!',
          layer3_deepMechanism:
            'Master **both analytical splits (`Copi Ch. 2`)**:\n**(1) Four Grammatical Forms ≠ Three Functions:**\n  - *Declarative:* Usually Informative (`"Water boils at 100°C"`), yet often Expressive (`"What a miserable rainy Monday!"` — no literal info!) or Directive (`"You must pay rent today"`).\n  - *Interrogative / Imperative / Exclamatory:* Questions often direct action (`"Will you kindly pass the salt?"`); commands sometimes inform or perform (`"Have a safe trip!"` = ceremonial/expressive).\n**(2) Emotive Language & Bertrand Russell’s "Conjugations":** Identical objective facts carry radically opposite emotional charges (**Emotively Loaded vs. Emotively Neutral**): *"I am **firm** (`praise`), you are **obstinate** (`mild disapproval`), he is **pig-headed** (`insult`)"*; *"Freedom fighter vs. Insurgent vs. Terrorist"*; *"Bureaucrat vs. Public Servant"*. Effective critical reasoners **translate emotively charged language into neutral descriptive terms** before evaluating logical arguments!',
          layer4_dialecticalObjections:
            'Poets and persuaders sometimes complain: *"Does ‘effective reasoning’ demand turning vibrant literature and moral speeches into robotic cold emotionless prose?!"* **Copi & Cohen (Ch. 2)** reject that dry misunderstanding: **emotive and expressive language belong warmly inside poetry, romance, and inspiring leadership (`even strengthening legitimate motivation`)**—it becomes dangerous **only** when masked covertly inside scientific, judicial, or logical disputes pretending to offer objective facts!',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`Copi Ch. 2`):** Remember **"I had a really lovely afternoon"** spoken warmly at a party works primarily **Expressively + Ceremonially** (`NOT asserting a falsifiable laboratory report!`), and notice that **ONLY Informative discourse carries genuine *Truth-Values (`True or False`)*!** Directives (`"Shut the door!"`) and Expressives (`"Ouch!"`) can be effective/ineffective or sincere/insincere, **never logically True or False**.',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 2)',
          recallAnchor: '**Copi Ch. 2:** **Informative** (`T/F`), **Expressive** (`feelings`), **Directive** (`action`); **Grammatical Form ≠ Function**! Strip **Emotive Charge** (`firm/obstinate/pig-headed`) to verify logic.',
        },
        {
          id: 'u1_c2',
          name: 'Kinds of Agreement and Disagreement: Belief vs. Attitude (Copi & Cohen Ch. 2)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'कई बार एक ही बात जानने वाले दो दोस्त झगड़ पड़ते हैं, और कभी अलग सोच रखने वाले लोग भी एक बात पर राजी दिखते हैं। Copi और Cohen इसे Belief (तथ्य पर सहमति या असहमति) और Attitude (पसंद, मूल्य या भावना पर सहमति या असहमति) में बांटकर सुलझाते हैं—जैसे दोनों दोस्त मानते हों कि ज्यादा मीठा सेहत के लिए खराब है (Agreement in Belief), पर एक फिर भी आइसक्रीम खाना चाहे और दूसरा मना करे (Disagreement in Attitude)।',
          simpleDeepHi:
            'तथ्यात्मक और भावनात्मक असहमति के चारों संयोजनों को पहचानने से बहस की सही दवा मिल जाती है: Belief के झगड़े आंकड़ों और सबूत से सुलझते हैं, जबकि Attitude के झगड़ों के लिए नैतिक संवाद या समझौता चाहिए। इसके अलावा एक तीसरी श्रेणी ’Merely Verbal Dispute’ की है, जहां दोनों असल में एक शब्द के अलग-अलग मतलब लेकर लड़ रहे होते हैं और शब्द साफ करते ही झगड़ा खत्म हो जाता है।',
          layer1_whatIsIt:
            'Why do rational people holding identical scientific facts still fight passionately—while bitter enemies agreeing on values fight over newspaper statistics? **Copi & Cohen (Ch. 2)** solve this cleanly by splitting disputes across **two independent axes**: **(1) Belief** (`factual disagreement over what IS empirically true or false`) versus **(2) Attitude** (`evaluative/emotional disagreement favoring or opposing an action/policy`)—creating **four exact conversational states**!',
          layer2_whyItMattersAndAnalogy:
            'Picture two friends standing in front of an ice cream stand: Friend A says *"Doctor Sharma warned high sugar triggers cavities (`Belief: High sugar = unhealthy`)"*, yet adds *"Let’s order triple-fudge sundaes right now (`Pro-Attitude toward sundae`)!"* Friend B agrees 100% about sugar cavities (**Agreement in Belief!**) yet pulls back horrified: *"No way—let’s walk past! (`Anti-Attitude`)"* Notice why endlessly quoting more dental journal articles (**factual evidence**) fails to budge Friend A—they ALREADY agree on dental facts! Their clash lives in **Attitude (`how to weigh fleeting taste vs. future health`)**!',
          layer3_deepMechanism:
            'Map **all four quadrants (`Copi & Cohen Ch. 2`)** and how to resolve each:\n  1. **Agreement in Belief + Agreement in Attitude:** Harmony (`"Smoking harms lungs"` + `"Let’s ban indoor smoking"`).\n  2. **Disagreement in Belief + Disagreement in Attitude:** Classic total debate (`resolved carefully by settling facts FIRST, then addressing attitudes`).\n  3. **Disagreement in Belief + Agreement in Attitude:** Both share the exact goal (`e.g. wanting clean green power`), yet disagree factually (`"Is nuclear safer than solar?"`) → **Solved cleanly by gathering empirical/statistical evidence!**\n  4. **Agreement in Belief + Disagreement in Attitude:** Crucial insight! Both share identical facts (`"AI replaces 30% clerical jobs"`), yet one celebrates (`"Great efficiency!"`) while one resists (`"Unacceptable displacement!"`) → **Extra factual spreadsheets fail; resolution requires *persuasion, ethical appeal, and reordering values*!**\n**Crucial Ambiguity Trap:** Notice how vague ambiguous words (`e.g. "Is this sound?" / "Did a tree falling in an empty forest make a **sound**?"`) spawn **merely verbal disputes** disguised as factual clashes (`resolved instantly simply by distinguishing the two senses cleanly: physical air-waves vs. auditory sensation!`).',
          layer4_dialecticalObjections:
            'Pragmatists (`following Hilary Putnam’s Fact–Value entanglement`) caution that in messy social life, beliefs and attitudes rarely sit in spotless sealed boxes (`our hostile attitudes skew which facts we even notice, and learning grim factual details naturally reshapes moral attitudes!`). **Copi & Cohen** welcome that interaction while insisting keeping both axes analytically sorted stops speakers from yelling past each other!',
          layer5_expertFrontierAndTrap:
            '**Diagnosis Trap (`4-Part Matrix` & `Merely Verbal Disputes`):** Always diagnose *both* axes before debating! Notice especially **Threefold Dispute Typology** in Copi Ch. 2: *(a)* **Genuine Factual Dispute** (`Belief`), *(b)* **Evaluative Clash** (`Attitude`), and *(c)* **Merely Verbal Dispute** (`masked purely by ambiguous word definitions—solved cleanly by defining terms clearly!`).',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 2)',
          recallAnchor: '**Copi’s Dispute Matrix:** **Belief** (`solved via evidence`) vs. **Attitude** (`solved via persuasion/values`) vs. **Merely Verbal Dispute** (`solved by clarifying ambiguous words!`).',
        },
        {
          id: 'u1_c3',
          name: 'Fallacies of Relevance (Copi & Cohen Ch. 3): Missing the Logical Point',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Chapter 3 के अनुसार Fallacy सिर्फ कोई झूठा तथ्य नहीं, बल्कि सोचने की ऐसी चालाक गलती है जो पहली नजर में सही लगती है। Fallacies of Relevance तब होते हैं जब दिए गए कारण (premises) नतीजे (conclusion) से तार्किक रूप से जुड़े ही न हों, फिर भी भावना या ध्यान भटकाकर आपको मना लें—जैसे कोई चोर अदालत में कहे कि ’सरकारी वकील खुद कॉलेज में नकल कर चुका है, इसलिए मुझे सजा नहीं मिलनी चाहिए!’',
          simpleDeepHi:
            'पाठ्यक्रम की सात प्रमुख Fallacies of Relevance को ठीक से पहचानना जरूरी है: Ad Ignorantiam (सबूत न होने को ही सच या झूठ मान लेना—हालांकि अदालत में ’दोष साबित न होने पर निर्दोष मानना’ इसका वैध अपवाद है), Complex Question, Ad Hominem (व्यक्तिगत या Tu Quoque हमला), False Cause (सिर्फ पहले घटने को कारण मान लेना), Petitio Principii (चक्रवत तर्क), Ad Baculum (डर या धमकी) और Ignoratio Elenchi (मुद्दे से भटककर दूसरा निष्कर्ष निकालना)।',
          layer1_whatIsIt:
            'In Chapter 3 of *Introduction to Logic* (**Copi & Cohen**), a **Fallacy** isn’t simply a false empirical premise (`like "Paris sits in Italy"`), nor a random lie: it is a **psychologically tempting mistake in reasoning**! **Fallacies of Relevance** occur whenever premises **fail to connect logically (`are logically irrelevant`) to the conclusion**, yet trick listeners emotionally (`fear, pity, ignorance, personal mud, loaded assumptions`) into nodding yes!',
          layer2_whyItMattersAndAnalogy:
            'Imagine defending your innocence against theft in court by yelling: *"Judge, how dare Prosecutor Verma accuse me of stealing—when ten years ago Verma cheated on a physics exam!"* Wait—even if Prosecutor Verma truly cheated in college, **does Verma’s hypocrisy alter whether *you* took the watch yesterday?!** Zero logical link (`Argumentum Ad Hominem Tu Quoque` = irrelevance)! What about *"Nobody has ever disproven flying saucers (`aliens`), therefore aliens definitely built the pyramids!"* (**Ad Ignorantiam** — lack of disproof never turns blank ignorance into proof!)?',
          layer3_deepMechanism:
            'Master **the 7 core Syllabus Fallacies of Relevance (`Copi Ch. 3, SBC 2 Exercises`)**:\n  1. **Argument from Ignorance (*Ad Ignorantiam*):** Concluding P is true solely because nobody disproved P (`or false because unproven`)—*vital legal exception: Criminal Court "not proven guilty ⇒ legally innocent" reflects protective Burden of Proof (`avoiding jailing innocent`), NOT illogical certainty of innocence!*\n  2. **Complex Question (*Loaded Question*):** Packing an unproven presupposition cleanly inside a yes/no trap (*"Have you stopped beating your spouse?"* — answer either Yes or No and you confess beating!).\n  3. **Argument *Ad Hominem* (`Abusive` vs. `Circumstantial / Tu Quoque`):** Attacking the speaker’s character (`Abusive: "Her tax argument fails because she’s messy"`) or hypocrisy/interest (`Circumstantial / "You also smoke!"`) instead of evaluating her premise’s truth!\n  4. **False Cause (*Post Hoc Ergo Propter Hoc / Non Causa Pro Causa*):** Inferring X caused Y solely from chronological succession (`broken mirror → flat tire`) or misidentifying a hidden common cause.\n  5. **Begging the Question (*Petitio Principii*):** Presupposing the exact contested conclusion silently inside circular synonymous premises (*"Sleeping pills induce sleep because they hold dormitive potency"*).\n  6. **Appeal to Force (*Ad Baculum*):** Replacing logical justification cleanly with veiled threats of physical, career, or social harm (*"Rejecting our budget cuts will regretfully cost your department jobs"*).\n  7. **Irrelevant Conclusion (*Ignoratio Elenchi*):** Proving a wholly *different* point (`"Poverty hurts kids!"`) cleanly and pretending that settles a distinct concrete bill (`"Therefore pass this specific flawed tax statute"`!).',
          layer4_dialecticalObjections:
            'Wait: when isn’t **Ad Hominem** (`or Appeal to Authority/Ignorance`) a fallacy? As **Copi & Cohen** carefully note, *(i)* checking witness dishonesty under sworn testimony (`when their *character IS the issue*` or credibility of unverified hearsay depends on honesty!) is valid relevance—whereas ignoring an algebraic/statistical proof purely over the prover’s hair or flaws IS fallacious! Equally, in **national security clearance (`"no disproof of spy-links"`)**, rigorous prudence treats missing proof carefully under **Burden of Proof**, not naive `Ad Ignorantiam`.',
          layer5_expertFrontierAndTrap:
            '**Distinction Alert (`Irrelevant Conclusion vs. Missing Premise` & `Circular vs. Simply False`):** Never label any absurd argument `"Begging the Question"` just because you suspect it’s wrong! **Petitio Principii** requires **circular dependence** (`Conclusion appears disguised inside Premise`). Meanwhile **`Ignoratio Elenchi`** means an argument establishes *some other worthy point cleanly* yet misses the exact conclusion at dispute!',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 3: Fallacies of Relevance)',
          recallAnchor: '**Relevance 7:** `Ad Ignorantiam` (*except legal Burden of Proof*), `Complex Question`, `Ad Hominem` (`Abusive / Circumstantial-Tu Quoque`), `False Cause`, `Petitio Principii`, `Ad Baculum`, `Ignoratio Elenchi`.',
        },
        {
          id: 'u1_c4',
          name: 'Fallacies of Ambiguity: Equivocation, Amphiboly, Accent, Composition & Division (Copi Ch. 3)',
          tier: 'Expert',
          simpleBasicsHi:
            'Relevance के उलट, Fallacies of Ambiguity में भावनाएं नहीं भड़काई जातीं बल्कि शब्दों या वाक्यों के दोहरे मतलब का चुपचाप फायदा उठाकर गलत निष्कर्ष निकाला जाता है। जैसे: ’कुत्ते के कान fuzzy होते हैं; मेरे प्रोफेसर विवरणों में थोड़े fuzzy हैं; इसलिए मेरे प्रोफेसर के कुत्ते जैसे कान हैं!’ यहां एक ही शब्द ’fuzzy’ दो बिल्कुल अलग अर्थों में इस्तेमाल होकर धोखा देता है।',
          simpleDeepHi:
            'Copi और Cohen की पांचों Ambiguity गलतियों में साफ फर्क करें: Equivocation (एक शब्द का अर्थ बदलना), Amphiboly (अस्पष्ट व्याकरण या वाक्य-रचना से गलत अर्थ निकालना), Accent (किसी शब्द पर गलत जोर या संदर्भ से काटकर उद्धरण देना), Composition (हिस्सों के गुण को पूरे समूह पर थोप देना—जैसे हर खिलाड़ी अच्छा है तो टीम भी सर्वश्रेष्ठ होगी) और Division (पूरे समूह के गुण को हर हिस्से पर लागू कर देना)।',
          layer1_whatIsIt:
            'Unlike Relevance errors (`which switch emotional subjects`), **Fallacies of Ambiguity (`Copi Ch. 3`)** build arguments that look deductively valid on paper **strictly because key words or grammatical structures shift meaning covertly midway through the argument (`verbal sleight-of-hand`)**—spanning **Equivocation**, **Amphiboly**, **Accent**, **Composition**, and **Division**!',
          layer2_whyItMattersAndAnalogy:
            'Check two classic tricks right here:\n- **Equivocation (`Lexical Shift`):** *"Some dogs have **fuzzy** ears; my logic professor is **fuzzy** on details; therefore my professor has dog ears!"* Same single spelled word (`"fuzzy"` = physical fur vs. vague thought!) flips cleanly from Premise 1 to Premise 2!\n- **Composition vs. Division (`Parts ↔ Whole Confusion`):** *"Every single player on Team India is world-class (`parts`); therefore Team India together is guaranteed unbeatable champion (`whole`)!"*Wait—maybe five star strikers refuse passing the ball (`a whole team lacks chemistry that parts don’t possess!` — **Fallacy of Composition**)! Flip it backwards: *"Delhi University is a prestigious ancient institution (`whole`); Ramesh studies at DU (`part`); therefore Ramesh is prestigious and ancient (`part`)!"* (**Fallacy of Division**)!',
          layer3_deepMechanism:
            'Master **all five exact Ambiguity Traps (`Copi & Cohen Ch. 3`)**:\n  1. **Equivocation:** Exploiting **two distinct meanings of a single word/phrase** (`"End"` = *goal* vs. *termination*: *"Death is life’s end; life’s end is perfection; therefore death is perfection"*!). Also catch relative terms (`"A tiny elephant is still vastly larger than a huge mouse"` — shifting `"large"` context!).\n  2. **Amphiboly:** Ambiguity born not from one word’s multiple dictionary definitions, **but from sloppy syntactic/grammatical phrasing** (*"Save soap and waste paper"* / Croesus oracle: *"If Croesus goes to war against Persia, he will destroy a mighty empire"* — whose empire?!).\n  3. **Accent:** Shifting premise meaning strictly via **vocal stress/emphasis or selective out-of-context quoting** (*"We shouldn’t speak ill of our FRIENDS"* ⇒ implying strangers are fair game! Or quoting `"This film is... terrific!"` cutting `"hardly"`!).\n  4. **Composition (`Part → Whole` & `Distributive → Collective`):** Falsely attributing properties of *individual parts* onto the *combined structured whole* (`bricks are light → brick cathedral is light!`), OR confusing `"every student (`distributively`) can win the race"` with `"all students (`collectively`) can win simultaneously"`!\n  5. **Division (`Whole → Part` & `Collective → Distributive`):** Falsely transferring a property belonging *solely* to a structured whole or collection down onto isolated members (`"The machine weighs 2 tons → this screw weighs 2 tons"`, or `"The class voted unanimously →wait: Amartya’s class eats 500 pizzas daily → Amartya eats 500 pizzas daily!"`).',
          layer4_dialecticalObjections:
            'Wait—when **IS** inferring from parts to whole (`or whole to parts`) completely valid rather than fallacious? Compare: *"Every brick in this wall is red (`parts`); therefore this wall is red (`whole`)!"* That holds genuinely **validly**! Why? Because properties like `"made of gold"` or `"red"` are **homogenous (`additive/inheritable`) across arrangement**, whereas weight, beauty, cheapness, humor, or team chemistry are **non-additive (`structural / relational`)**—so Composition/Division fails *specifically when structure/scale transforms the property*!',
          layer5_expertFrontierAndTrap:
            '**Razor Distinction Trap (`Equivocation vs. Amphiboly` & `Division vs. Fallacy of Accident`):** Remember **Equivocation** shifts **vocabulary sense** (`"pen"` = writing vs. cage; `"end"` = goal vs. death), whereas **Amphiboly** relies on **grammatical double-syntax** (`"I saw the robber with binoculars"` — *who held the binoculars?*). And watch **`every` / `all` collective shift**: *"Buses pollute less than private cars... wait: buses consume more petrol than cars” (confusing *single collective bus* vs. *all buses individually* = **Composition/Division**, NOT mere word equivocation!).',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 3: Fallacies of Ambiguity)',
          recallAnchor: '**Ambiguity 5:** **Equivocation** (`word meaning shifts`) | **Amphiboly** (`grammar syntax ambiguity`) | **Accent** (`vocal stress/selective quote`) | **Composition** (`Parts → Whole`) | **Division** (`Whole → Parts`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Copi & Cohen’s Pragmatic Framework Separating Grammar, Function & Dispute Resolution',
          proponent: 'Irving M. Copi & Carl Cohen (1995/14th ed.)',
          sourceWork: 'Introduction to Logic, Chapter 2',
          premises: [
            'P1 (Grammatical Divergence): Everyday utterances routinely package Directive or Expressive motives inside Declarative or Interrogative syntax (`"Isn’t the window open?"` ordering closure rather than asking physics).',
            'P2 (Truth-Value Boundary): Only **Informative discourse** carries truth or falsity; **Expressive** and **Directive** expressions communicate attitudes or guide action without truth-values.',
            'P3 (Belief–Attitude Independence): Disputants frequently agree on all empirical facts (**Belief**) yet collide sharply on policy (**Attitude**), OR talk past each other over un-disambiguated terms (**Merely Verbal Disputes**).',
          ],
          bridgeRule:
            'Effective reasoning demands translating emotively loaded, non-literal grammar into neutral explicit propositions and isolating whether a clash concerns empirical facts, personal attitudes, or verbal ambiguity.',
          conclusion:
            'Therefore, resolving real disputes begins by mapping linguistic function and Belief–Attitude alignment rather than mechanically parsing surface sentences.',
          classicObjection:
            'Emotivist and pragmatist critics worry sharp separation ignores how factual claims themselves often nudge attitudes (`e.g. stating innocent casualties naturally shifts moral horror`).',
          counterReply:
            'Copi & Cohen explicitly affirm mixed multi-functional discourse (`one sentence carrying informative + expressive duties together`), arguing analytical separation prevents disguised emotional propaganda from masquerading as deductive proof.',
          simpleSummaryHi:
            'Copi और Cohen का कहना है कि रोज़मर्रा के वाक्यों में grammar और असल मकसद अलग हो सकते हैं—जैसे सवाल या बयान की शक्ल में भी कोई आदेश (`Directive`) या भावना (`Expressive`) छिपी हो सकती है। असल बात यह है कि सिर्फ `Informative discourse` ही सच या झूठ होता है, और विवाद अक्सर या तो तथ्यों (`Belief`) पर होता है या फिर पसंद-मूल्यों (`Attitude`) पर। कुछ आलोचक कहते हैं कि तथ्य वाले वाक्य भी भावनाएं भड़काते हैं, जिस पर Copi & Cohen मानते हैं कि एक वाक्य में कई काम एक साथ हो सकते हैं, इसलिए पहले भाषा को तटस्थ बनाकर झगड़े की असली जड़ पकड़नी चाहिए।',
        },
        {
          id: 'u1_a2',
          title: 'Structural Distinction Separating Part–Whole Fallacies (`Composition / Division`) from Valid Inheritance',
          proponent: 'Irving M. Copi & Carl Cohen (1995)',
          sourceWork: 'Introduction to Logic, Chapter 3 (Fallacies of Ambiguity)',
          premises: [
            'P1 (Structural Emergence): Many attributes of wholes (`weight, orchestral harmony, corporate profit, collective scarcity`) depend strictly on organizational combination rather than belonging identically to isolated components (`Composition` = illicit Parts → Whole; `Division` = illicit Whole → Parts).',
            'P2 (Distributive vs. Collective Trap): Terms like "all" or "every" slide easily between **distributive** truth (`"Every single ticket holder has a chance to win"`) and **collective** impossibility (`"All ticket holders together can win the single jackpot"`).',
            'P3 (Homogeneous Exception): Only structural-invariant properties (`"made entirely of pure copper"`) transfer cleanly between atoms and bars without changing quality across scale.',
          ],
          bridgeRule:
            'Inferring between parts and wholes (or distributive members and collective aggregates) commits Composition/Division whenever organization, interaction, or scarce summation alters the attribute.',
          conclusion:
            'Therefore, evaluating part–whole claims in economics (`paradox of thrift`), teams, or organizations requires testing whether the predicate survives distributive–collective shift.',
          classicObjection:
            'Students sometimes flag true chemical transfers (`"Every brick weighs <10kg → no wait, every atom is copper → statue is copper"`) as automatic Composition fallacies.',
          counterReply:
            'Clarifying homogeneous composition (`color/material`) vs. emergent relational/magnitude properties (`mass/teamwork/harmony`) eliminates mechanical mislabeling cleanly.',
          simpleSummaryHi:
            'यह तर्क समझाता है कि किसी पूरे समूह या वस्तु (`Whole`) के कई गुण—जैसे कुल वज़न, ऑर्केस्ट्रा का संगीत, या मुनाफा—उसके हिस्सों की आपसी बनावट पर निर्भर करते हैं, इसलिए `"all"` या `"every"` को `distributive` (हर एक अलग) से `collective` (सब मिलकर) मान लेने पर `Composition` या `Division` fallacy होती है। हालांकि कुछ छात्र हर part–whole ट्रांसफर को गलत मान लेते हैं, लेकिन नियम साफ है: `"हर ईंट लाल है → पूरी दीवार लाल है"` जैसे एकसमान (`homogeneous`) भौतिक गुण बिना किसी गलती के ट्रांसफर होते हैं, जबकि संगठन या मात्रा वाले गुण नहीं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Informative, Expressive & Directive Discourse',
          tradition: 'Informal Logic & Philosophy of Language (Copi & Cohen Ch. 2)',
          literalMeaning: 'Three core pragmatic uses of human utterances.',
          technicalMeaning: 'Informative affirms/denies truth-valuable facts; Expressive vents or evokes feeling without truth-value; Directive commands or prevents overt action (`often disguised under declarative/interrogative grammar`).',
          simpleMeaningHi:
            'इंसानी भाषा के तीन मुख्य काम हैं: सच-झूठ बताने वाला `Informative`, भावना जताने वाला `Expressive`, और काम करने/रोकने को कहने वाला `Directive`—और ये अक्सर सामान्य व्याकरण के रूप (`grammatical form`) से बिल्कुल अलग दिख सकते हैं।',
          contrastTerm: 'Superficial Grammatical Sentence Form',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 2)',
        },
        {
          term: 'Merely Verbal vs. Genuine Belief/Attitude Dispute',
          tradition: 'Applied Critical Reasoning (Copi & Cohen Ch. 2)',
          literalMeaning: 'Apparent conflict caused strictly by equivocal definitions vs. real clashes.',
          technicalMeaning: 'Genuine disputes split across factual **Belief** (`cured via empirical evidence`) or evaluative **Attitude** (`addressed via persuasion`); **Merely Verbal Disputes** dissolve instantaneously once ambiguous words (`"sound"`, `"wealthy"`) get defined cleanly.',
          simpleMeaningHi:
            'असली विवाद या तो तथ्यों (`Belief`) का होता है या मूल्यों/पसंद (`Attitude`) का, जबकि `Merely Verbal Dispute` सिर्फ किसी शब्द के दोहरे मतलब की उलझन से पैदा होता है जो शब्द साफ करते ही खत्म हो जाता है।',
          contrastTerm: 'Empirical Belief Disagreement',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 2)',
        },
        {
          term: 'Equivocation vs. Amphiboly',
          tradition: 'Fallacies of Ambiguity (Copi & Cohen Ch. 3)',
          literalMeaning: 'Word-meaning ambiguity versus sentence-grammar ambiguity.',
          technicalMeaning: 'Equivocation covertly shifts between two dictionary senses of a single word (`"law"`, `"right"`); Amphiboly stems from clumsy grammatical syntax (`dangling modifiers`) yielding two incompatible structural readings.',
          simpleMeaningHi:
            'जब एक ही शब्द (`जैसे "law" या "man"`) के दो अलग अर्थों में हेरफेर हो तो वह `Equivocation` है, और जब वाक्य की अजीब बनावट (`grammar`) से दो अलग मतलब निकलें तो वह `Amphiboly` कहलाती है (जो बोलने के ज़ोर वाले `Accent` fallacy से अलग है)।',
          contrastTerm: 'Accent / Selective Emphasis Fallacy',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        },
        {
          term: 'Petitio Principii vs. Ignoratio Elenchi',
          tradition: 'Fallacies of Relevance (Copi & Cohen Ch. 3)',
          literalMeaning: 'Begging the question vs. missing the exact conclusion at issue.',
          technicalMeaning: 'Petitio Principii assumes the unproven conclusion covertly inside synonymous premises (`circularity`); Ignoratio Elenchi proves a wholly separate appealing thesis while pretending to prove the specific disputed point.',
          simpleMeaningHi:
            '`Petitio Principii` (`Begging the Question`) में निष्कर्ष को ही शब्दों का हेरफेर करके पहले से सच मान लिया जाता है (`गोल-गोल घूमना`), जबकि `Ignoratio Elenchi` में कोई बिल्कुल अलग अच्छी बात साबित करके असली मुद्दे को टाल दिया जाता है।',
          contrastTerm: 'Valid Deductive Demonstration',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: PROBABILITY
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Probability',
      whatThisUnitCovers:
        'Unpacks quantitative inductive reasoning from **Copi & Cohen (*Introduction to Logic*, Chapter 14)**: the three core **interpretations of probability** (*A Priori / Classical, Relative Frequency, Subjective*), **Probability Calculus** (`Independent & Dependent Conjunction, Exclusive & Joint Disjunction, Negation`), and everyday **Expected Value**.',
      simpleIntro:
        'Suppose a coin lands heads five times in a row—is tails now overdue on the sixth flip? Many people feel sure it is, even though the coin has no memory. Probability is full of surprises like that, and poor intuition about odds leads to bad medical, financial, and legal judgments. This unit explains the three main ways thinkers interpret probability, walks through basic rules for combining chances in step-by-step decisions, and shows how expected value helps weigh risks and rewards sensibly.',
      simpleIntroHi:
        'मान लीजिए एक सिक्का लगातार पांच बार heads दिखाता है—तो क्या छठी बार tails आने का पक्का नंबर लग चुका है? बहुत से लोगों को लगता है कि अब तो tails आना ही चाहिए, जबकि सिक्के की कोई याददाश्त नहीं होती। Probability ऐसी ही चौंकाने वाली गलतियों से भरी है, और गलत अंदाजे सेहत, पैसे और कानून में बड़े नुकसान करा सकते हैं। यह unit बताता है कि सोचने वाले लोग probability को किन तीन तरीकों से समझते हैं, कदम-दर-कदम संभावनाएं जोड़ने और गुणा करने के नियम क्या हैं, और expected value जोखिम व फायदे को समझदारी से तौलने में कैसे मदद करती है।',
      readingGuides: [
        {
          citation: 'Copi, I. M., & Cohen, C. (1995). Introduction to Logic (Ch. 14).',
          simpleTakeaway:
            'Copi and Cohen break probability down into plain rules anyone can use. They explain three ways we talk about odds—counting equal outcomes like dice, tracking long-run patterns like weather, and measuring personal confidence—then show how to multiply odds for joint events, add odds for alternatives, and calculate expected payoffs.',
          deepInsight:
            'Chapter 14 contrasts classical a priori, relative-frequency, and subjectivist (Bayesian) interpretations of probability, showing how each handles symmetry, empirical reference classes, and single-case credences. Mastery of conjunction/disjunction axioms and expected monetary value lays the formal groundwork for inductive confirmation and rational decision theory.',
          simpleTakeawayHi:
            'Copi और Cohen probability को ऐसे आसान नियमों में तोड़ते हैं जिन्हें कोई भी इस्तेमाल कर सकता है। वे संभावना पर बात करने के तीन तरीके समझाते हैं—पासे की तरह बराबर नतीजे गिनना, मौसम की तरह लंबे पैटर्न देखना, और व्यक्तिगत भरोसा नापना—फिर दिखाते हैं कि साथ घटने वाली घटनाओं के लिए गुणा, विकल्पों के लिए जोड़ और expected payoff का हिसाब कैसे लगाया जाए।',
          deepInsightHi:
            'Chapter 14 classical a priori, relative-frequency और subjectivist (Bayesian) probability व्याख्याओं की तुलना करता है और दिखाता है कि हर एक symmetry, empirical reference classes और single-case credences को कैसे संभालती है। Conjunction/disjunction के नियमों और expected monetary value पर पकड़ inductive confirmation तथा rational decision theory की औपचारिक बुनियाद रखती है।',
        },
        {
          citation: '4. Teaching Methodology / Activities in the Classroom.',
          simpleTakeaway:
            'Logic only sticks when you practice it on messy real life rather than memorizing definitions. Classroom activities turn news articles, debates, and everyday puzzles into a workshop where you dissect real speeches and test your own reasoning.',
          deepInsight:
            'Pedagogically, shifting from passive taxonomy memorization to active rhetorical analysis bridges formal logical competence with real-world critical literacy, forcing students to reconstruct unstated premises in natural language.',
          simpleTakeawayHi:
            'Logic सिर्फ परिभाषाएं रटने से नहीं आती, बल्कि असली जिंदगी के उलझे उदाहरणों पर अभ्यास करने से पक्की होती है। कक्षा की गतिविधियां अखबारों की खबरों, बहसों और रोज की पहेलियों को एक workshop बना देती हैं जहां आप असली भाषणों को खोलकर अपनी खुद की समझ परखते हैं।',
          deepInsightHi:
            'शैक्षणिक रूप से, निष्क्रिय परिभाषाएं रटने से हटकर सक्रिय rhetorical विश्लेषण की ओर बढ़ना औपचारिक तार्किक क्षमता को वास्तविक critical literacy से जोड़ता है, जिससे विद्यार्थियों को प्राकृतिक भाषा में छिपे अनकहे premises खोजने का अभ्यास मिलता है।',
        },
        {
          citation: 'Exercise on Unit 1.',
          simpleTakeaway:
            'This practice block puts Unit 1’s toolkit straight into your hands: spotting hidden emotions in classic passages and catching fallacies before they sneak past you in conversation.',
          deepInsight:
            'Applied drills train discrimination between genuinely fallacious moves and legitimate pragmatic appeals, preventing over-triggering fallacy labels on valid inductive or ethos-based arguments.',
          simpleTakeawayHi:
            'यह अभ्यास खंड Unit 1 के औजारों को सीधे आपके हाथ में थमा देता है: पुराने और नए अंशों में छिपी भावनात्मक भाषा पकड़ना और बातचीत में चुपचाप निकल जाने वाली fallacies को तुरंत पहचानना।',
          deepInsightHi:
            'व्यावहारिक अभ्यास विद्यार्थियों को सचमुच के दोषपूर्ण तर्कों और वैध व्यावहारिक अपीलों के बीच फर्क करना सिखाते हैं, जिससे वे वैध inductive या विश्वसनीयता-आधारित तर्कों पर भी बेवजह fallacy का ठप्पा न लगाएं।',
        },
        {
          citation: 'Unit 1 Drills: Functions of Language, Disagreements & Fallacies (19 hrs).',
          simpleTakeaway:
            'Across nineteen hours of hands-on excerpts, you practice sorting neutral statements from loaded words, telling whether two people disagree about facts or feelings, and spotting classic traps like loaded questions, false causes, circular reasoning, and bullying threats.',
          deepInsight:
            'Structured diagnostics target high-frequency reasoning failures—begging the question (petitio principii), post hoc ergo propter hoc, complex question, and ad baculum—requiring learners to distinguish deductive invalidity from pragmatic irrelevance in authentic texts.',
          simpleTakeawayHi:
            'उन्नीस घंटे के इन व्यावहारिक अंशों में आप तटस्थ वाक्यों को भारी-भरकम भावनात्मक शब्दों से अलग करने, तथ्यों बनाम भावनाओं के झगड़े पहचानने और loaded questions, false causes, चक्रीय तर्क तथा धमकियों जैसे फंदों को पकड़ने का अभ्यास करते हैं।',
          deepInsightHi:
            'यह व्यवस्थित अभ्यास बार-बार होने वाली तार्किक चूक—जैसे petitio principii, post hoc ergo propter hoc, complex question और ad baculum—पर निशाना साधता है, ताकि विद्यार्थी असली पाठों में deductive अमान्यता और व्यावहारिक अप्रासंगिकता में अंतर कर सकें।',
        },
        {
          citation: 'Exercises on Unit 2: Calculating Probability (11 hrs).',
          simpleTakeaway:
            'In eleven hours of probability problem-solving, you move from abstract formulas to working out real odds—combining independent events, dependent draws, and risk-versus-reward gambles.',
          deepInsight:
            'Worked exercises build fluency with conditional dependence (P(A and B) = P(A) × P(B|A)) and non-exclusive disjunction corrections, inoculating students against base-rate neglect and conjunction fallacies.',
          simpleTakeawayHi:
            'ग्यारह घंटे के probability सवालों में आप रटे हुए सूत्रों से आगे बढ़कर असली संभावनाएं निकालना सीखते हैं—जैसे स्वतंत्र घटनाओं, एक-दूसरे पर निर्भर कार्ड निकालने, और जोखिम-बनाम-इनाम वाले दांवों का सही हिसाब।',
          deepInsightHi:
            'हल किए गए अभ्यास conditional dependence (P(A and B) = P(A) × P(B|A)) और एक साथ घट सकने वाले विकल्पों के सुधार में निपुणता लाते हैं, जिससे विद्यार्थी base-rate neglect और conjunction fallacies से बचते हैं।',
        },
        {
          citation: '5. Assessment Pattern.',
          simpleTakeaway:
            'Evaluation follows university examination rules, testing not just whether you can define terms, but whether you can apply reasoning tools cleanly to fresh passages and probability problems.',
          deepInsight:
            'Competency-based assessment reflects the skill-enhancement mandate: evaluating analytical transfer to unseen arguments rather than rote recall of textbook labels.',
          simpleTakeawayHi:
            'मूल्यांकन विश्वविद्यालय की परीक्षा नीति के अनुसार होता है, जो सिर्फ यह नहीं देखता कि आप परिभाषाएं याद कर पाए या नहीं, बल्कि यह जांचता है कि नए गद्यांशों और probability के सवालों पर आप अपने औजार कितनी सफाई से चला पाते हैं।',
          deepInsightHi:
            'क्षमता-आधारित यह मूल्यांकन skill-enhancement के उद्देश्य को पूरा करता है: इसमें पाठ्यपुस्तक के नाम रटने के बजाय अनदेखे तर्कों पर विश्लेषणात्मक प्रयोग की परख होती है।',
        },
        {
          citation: '6. Mapping with the Next Suggestive Course.',
          simpleTakeaway:
            'This course fits cleanly alongside later classes on animal, human, and machine intelligence as well as meta-ethics, building shared skills without repeating topics.',
          deepInsight:
            'Disentangling factual from attitudinal disagreement directly prepares students for non-cognitivist and emotivist debates in Meta-Ethics, while probabilistic reasoning anchors computational accounts of intelligence.',
          simpleTakeawayHi:
            'यह course आगे आने वाले विषयों—जैसे जानवर, इंसान और मशीन की intelligence तथा meta-ethics—से बिना किसी दोहराव के सहजता से जुड़ता है और उनकी साझा बुनियाद तैयार करता है।',
          deepInsightHi:
            'तथ्यात्मक और मूल्यात्मक असहमति को अलग करना सीधे Meta-Ethics में non-cognitivist और emotivist बहसों की तैयारी कराता है, जबकि probabilistic reasoning कृत्रिम बुद्धिमत्ता में computational intelligence मॉडलों का आधार बनती है।',
        },
        {
          citation: 'Complementary Link: Intelligence (SEC Sem 2) & Meta-Ethics (DSE Sem 2).',
          simpleTakeaway:
            'Once you know how emotional language differs from factual claims and how odds guide uncertain bets, you are ready to ask whether moral statements express feelings or facts, and how machines reason under uncertainty.',
          deepInsight:
            'The Copi–Cohen distinction between expressive/emotive meaning and cognitive assertion anticipates Stevenson and Ayer in Meta-Ethics, while probability calculus anticipates Bayesian learning models in AI.',
          simpleTakeawayHi:
            'जब आप समझ जाते हैं कि भावनात्मक भाषा तथ्यों से कैसे अलग है और अनिश्चित हालात में odds फैसले कैसे कराते हैं, तो आप यह पूछने के लिए तैयार हो जाते हैं कि नैतिक बातें भावनाएं हैं या तथ्य, और मशीनें अनिश्चितता में कैसे सोचती हैं।',
          deepInsightHi:
            'Copi–Cohen का expressive बनाम cognitive अर्थ का अंतर Meta-Ethics में Stevenson और Ayer की जमीन तैयार करता है, जबकि probability calculus सीधे AI में Bayesian learning models से जुड़ता है।',
        },
        {
          citation: '7. Prospective Job Roles.',
          simpleTakeaway:
            'Clear reasoning and probability sense pay off immediately outside philosophy classrooms—especially when analyzing arguments fast under time pressure or checking claims in newsrooms.',
          deepInsight:
            'Informal logic and probabilistic literacy transfer directly into civic and media-audit settings where detecting spin, correlation–causation confusion, and misleading statistics is essential.',
          simpleTakeawayHi:
            'साफ सोच और संभावनाओं की समझ कक्षा के बाहर भी तुरंत काम आती है—खासकर तब जब समय के दबाव में तेजी से किसी तर्क को परखना हो या newsroom में दावों की सच्चाई जांचनी हो।',
          deepInsightHi:
            'Informal logic और probabilistic literacy सीधे नागरिक और मीडिया-जांच के क्षेत्रों में उपयोगी होती है, जहां spin, correlation–causation की गड़बड़ी और भ्रामक आंकड़ों को पकड़ना अनिवार्य है।',
        },
        {
          citation: 'Career Pathways: Competitive Exams (UPSC) & Media/Communication.',
          simpleTakeaway:
            'Exams like the UPSC civil services test reading comprehension and logical deduction heavily, while journalism and media careers demand spotting spin, verifying numbers, and writing clear, fair arguments.',
          deepInsight:
            'Applied training in premise reconstruction, fallacy detection, and risk literacy counters institutional misinformation in public administration and mass communication.',
          simpleTakeawayHi:
            'UPSC जैसी प्रतियोगी परीक्षाएं reading comprehension और तार्किक निष्कर्ष पर गहरा ध्यान देती हैं, जबकि पत्रकारिता और मीडिया के काम में घुमावदार भाषा पकड़ना, आंकड़े जांचना और साफ व निष्पक्ष तर्क लिखना जरूरी होता है।',
          deepInsightHi:
            'Premise reconstruction, fallacy पहचान और जोखिम की समझ पर आधारित यह प्रशिक्षण लोक प्रशासन और जनसंचार में संस्थागत गलत जानकारी का मुकाबला करने में मदद करता है।',
        },
        {
          citation: '9. Suggestive Reading: Almossawi (2014), Van Vleet (2011) & Hacking (2011).',
          simpleTakeaway:
            'For extra practice, Almossawi illustrates bad arguments with memorable cartoons, Van Vleet offers a crisp field guide to informal fallacies, and Hacking gives a gentle, deep tour of how probability and inductive logic really work.',
          deepInsight:
            'These supplementary texts expand both pedagogical accessibility (Almossawi’s visual taxonomy, Van Vleet’s concise diagnostics) and philosophical rigor, as Hacking probes foundational puzzles of inductive confirmation and Pascalian expected utility.',
          simpleTakeawayHi:
            'अतिरिक्त अभ्यास के लिए Almossawi गलत तर्कों को यादगार कार्टूनों के जरिए दिखाते हैं, Van Vleet informal fallacies की एक छोटी और तेज मार्गदर्शिका देते हैं, और Hacking सरल लेकिन गहरे अंदाज में बताते हैं कि probability और inductive logic असल में कैसे काम करते हैं।',
          deepInsightHi:
            'ये सहायक पुस्तकें एक साथ पठनीयता (Almossawi की दृश्य वर्गीकरण शैली, Van Vleet की संक्षिप्त पहचान प्रणाली) और दार्शनिक गहराई बढ़ाती हैं, क्योंकि Hacking inductive confirmation और Pascalian expected utility की बुनियादी पहेलियों की पड़ताल करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Three Conceptions of Probability: Classical A Priori, Relative Frequency & Subjective (Copi Ch. 14)',
          tier: 'Basic',
          simpleBasicsHi:
            'Copi और Cohen बताते हैं कि ’0.5’ या ’1/6’ जैसी probability का असली मतलब तीन अलग तरीकों से समझा जाता है: पहला A Priori (Classical), जहां पासे के छह बराबर हिस्से देखकर बिना फेंके 1/6 मान लेते हैं; दूसरा Relative Frequency, जहां बीमा कंपनी पुराने आंकड़ों से मौत या दुर्घटना की दर गिनती है; और तीसरा Subjective, जहां आप किसी अनोखे मैच या घटना पर अपने भरोसे की डिग्री तय करते हैं।',
          simpleDeepHi:
            'इन तीनों सिद्धांतों की अपनी सीमाएं हैं: Classical सिद्धांत तब अटकता है जब पासा टेढ़ा हो या घटनाएं बराबर संभावित न हों (Principle of Indifference की समस्या); Relative Frequency किसी एक अनोखी ऐतिहासिक घटना के लिए सीधा लागू नहीं होता; और Subjective सिद्धांत व्यक्तिगत अंदाजों को तो मानता है पर उन्हें एक-दूसरे के विरुद्ध सुसंगत (coherent) होना जरूरी मानता है।',
          layer1_whatIsIt:
            'In **Chapter 14 of *Introduction to Logic***, **Copi & Cohen** answer *"What do numbers like `0.5` or `1/6` actually mean?"* across **three rival yet complementary interpretations**: **(1) A Priori (`Classical`) Theory** (*favorable equally-likely outcomes ÷ total possible outcomes*, no physical throwing needed — ideal for fair coins/dice!); **(2) Relative Frequency (`Empirical`) Theory** (*long-run observed proportion of actual hits across trials*, ideal for actuarial life-insurance & crooked loaded dice!); and **(3) Subjectivist (`Epistemic/Personal`) Theory** (*rational degree of personal belief calibrated to betting odds*, ideal for unique one-time events like `"Team X wins tomorrow’s final"`!).',
          layer2_whyItMattersAndAnalogy:
            'Ask three real-world specialists *"What’s the probability of X?"*: A casino dice designer (`A Priori`) counts **6 equal symmetric wooden faces** and computes `P(6) = 1/6` straight on the drawing board before rolling once. A health actuary pricing 50-year-old smoker insurance (`Relative Frequency`) throws symmetry out the window—you can’t count "2 symmetric outcomes (`live` vs. `die`) = 50%!" Instead, actuaries inspect **observed hospital data on 100,000 real 50-year-olds (`0.94` survival frequency)**. Meanwhile a cricket analyst assessing tomorrow’s unique rain-hit match (`no infinite identical re-runs possible!`) expresses calibrated **Subjective credence (`65%`)** constrained consistently by **Dutch Book coherence rules**!',
          layer3_deepMechanism:
            'Compare the **exact scope, formula, and flaw** of each theory (`Copi Ch. 14`):\n**(1) Classical *A Priori* Theory (`Laplace`):** P(E) = favorable equipossible outcomes/total equipossible outcomes. *Weakness:* **Principle of Indifference circularity** (`requires outcomes be "equally likely"—yet isn’t "equally likely" already probability?!`, plus fails completely on weighted crooked dice and car crashes!).\n**(2) Relative Frequency Theory (`Reichenbach / Venn`):** P(E) = limₙ→∞ f/n observed across actual trials (`empirical, handles asymmetric deaths/weights easily`). *Weakness:* **Single-Case Problem** (`what does "probability this *unique* bridge collapses tomorrow" mean if bridges aren’t tossed infinitely?`).\n**(3) Subjective / Personalist Theory (`Ramsey / de Finetti`):** Rational numerical degree of partial belief (`willingness to bet fairly at odds p : (1-p) without letting bookies make a guaranteed loss (**Dutch Book**)`) — effortlessly models unique one-off events while updated cleanly by evidence (**Bayes link to SBC 1!**).',
          layer4_dialecticalObjections:
            'Philosophers debate whether one interpretation swallows the others cleanly (`Bayesians claim personal coherence subsumes frequency data via priors, while objective frequentists reject personal guesses inside natural physics!`). **Copi & Cohen (Ch. 14)** treat them **pragmatically as complementary contexts**: symmetry games suit *A Priori*, actuarial science uses *Frequency*, and single uncertain decisions use *Subjective credence*—all obeying the exact **same Probability Calculus axioms**!',
          layer5_expertFrontierAndTrap:
            '**Classic A Priori Trap (`Principle of Indifference Abuse`):** NEVER apply Classical "1 out of 2 possibilities = 50%" blindly onto real life (`"Either it rains diamonds tomorrow or it doesn’t = 50%"` or `"Either a loaded die lands 6 or doesn’t = 50%"`)! **Classical A Priori requires symmetric *physical equipossibility***, never ignorant symmetry!',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 14: Probability)',
          recallAnchor: '**Three Interpretations (`Copi Ch. 14`):** **A Priori** (`symmetric faces`, fails loaded dice) | **Relative Frequency** (`long-run data`, struggles single-case) | **Subjective** (`coherent betting credence`).',
        },
        {
          id: 'u2_c2',
          name: 'The Probability Calculus: Conjunction Rules (Independent vs. Dependent Events)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'दो घटनाओं के एक साथ घटने की संभावना P(A ∧ B) निकालने के दो तरीके हैं। अगर दोनों घटनाएं Independent हैं—जैसे दो अलग सिक्के उछालना या बैग में लाल गेंद निकालकर वापस रख देना—तो सीधे गुणा करते हैं: P(A) × P(B); लेकिन अगर पहली गेंद वापस न रखी जाए (Dependent), तो दूसरी बार कुल गेंदें कम हो चुकी होती हैं, इसलिए नया conditional chance P(B | A) गुणा करना पड़ता है।',
          simpleDeepHi:
            'Probability हमेशा 0 से 1 के बीच रहती है और न घटने की संभावना P(¬E) = 1 − P(E) होती है। परीक्षा या असल सवालों में ’कम से कम एक बार’ (At least one) निकालने का सबसे आसान रास्ता सीधे जोड़ने के बजाय 1 − P(None) इस्तेमाल करना है, जिससे जटिल गिनती की गलतियां खत्म हो जाती हैं।',
          layer1_whatIsIt:
            'How do we compute the chance that **TWO events BOTH occur (`P(A ∧ B)`)**—like tossing **two Heads in a row** OR drawing **two Aces straight off a 52-card deck**? **Copi & Cohen (`Ch. 14`)** establish two exact product rules (`bounded strictly on [0, 1]`): **(1) Independent Conjunction (`P(A ∧ B) = P(A) × P(B)`)** when A’s outcome has zero effect on B’s odds (`coin flips, drawing WITH replacement`), versus **(2) General/Dependent Conjunction (`P(A ∧ B) = P(A) × P(B | A)`)** when A directly alters B’s remaining deck (`drawing WITHOUT replacement`)!',
          layer2_whyItMattersAndAnalogy:
            'Compare pulling **two red marbles** out of a bag containing **3 Red + 3 Blue** (`6 total`):\n- If you pull a Red marble (3/6 = 1/2), **drop it right back in (`WITH replacement`)**, shake, and pull again, your second draw still holds the exact fresh odds **3/6 = 1/2** (`Independent` ⇒ 1/2 × 1/2 = 1/4).\n- If you **keep that first Red marble in your pocket (`WITHOUT replacement`)**, the bag shrinks physically to **2 Red + 3 Blue (`5 total`)**! Now P(2nd Red | 1st Red) = 2/5! Joint odds drop strictly to 1/2 × 2/5 = 1/5!\nWatch out too for **Gambler’s Fallacy (`Monte Carlo Fallacy`)**: after a genuinely *fair* coin lands Heads **5 times straight**, the 6th flip remains strictly **independent (`50% Heads, NOT "due for Tails"!`)**!',
          layer3_deepMechanism:
            'Lock in **exact Conjunction & Negation computation steps (`Copi Ch. 14`)**:\n**(1) Probability Bounds:** Always 0 ≤ P(E) ≤ 1 (`impossible = 0`, `certain = 1`), and **Negation Rule**: P(¬ E) = 1 - P(E).\n**(2) Independent Product (`P(A ∧ B) = P(A) × P(B)`):** Coin flips, separate dice rolls, independent replacement draws. (`Two Heads` = 1/2 × 1/2 = 1/4; `Three 6s` = (1/6)³ = 1/216).\n**(3) Dependent Product (`P(A ∧ B) = P(A) × P(B| A)`):** Two Aces off 52-card deck *without replacement*: 4/52 × 3/51 = 1/13 × 1/17 = 1/221!\n**(4) Complement Trick ("At Least One..."):** How do you compute P(at least one Six in 3 die rolls) without tangled unions? Flip straight via negation! P(at least one 6) = 1 - P(ZERO 6s in all 3) = 1 - (5/6)³ = 1 - 125/216 = 91/216!',
          layer4_dialecticalObjections:
            'Notice how **Gambler’s Fallacy** tricks even smart card-players into conflating **independent coins (`memoryless!`)** with **without-replacement decks (`depleting pool!`)**: in finite card-counting (`Blackjack`), remaining tens really DO shift future conditional odds (**Dependent!**); in roulette wheels and fair coins, metal has zero memory (**Independent!**).',
          layer5_expertFrontierAndTrap:
            '**Calculus Trap (`Replacement vs. Independent`):** Before multiplying P(A) × P(B), ALWAYS scan card/urn wording for **"with replacement"** vs. **"without replacement"** (`AND beware the Gambler’s Fallacy claiming coins "owe Tails" after 5 Heads!`).',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 14: The Probability Calculus)',
          recallAnchor: '**Conjunction (`Ch. 14`):** `Independent` (`coins / replacement`) → P(A)· P(B); `Dependent` (`without replacement`) → P(A)· P(B| A); **"At least one"** = **1 - P(None)**!',
        },
        {
          id: 'u2_c3',
          name: 'The Probability Calculus: Disjunction Rules (Mutually Exclusive vs. Non-Exclusive)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'दो में से ’कम से कम एक’ घटना घटने की संभावना P(A ∨ B) निकालते समय लोग अक्सर एक बड़ा झांसा खा जाते हैं। मान लीजिए आपको ताश की गड्डी से King या Spade निकालने की संभावना निकालनी है: अगर आप सीधे 4/52 + 13/52 जोड़ देंगे, तो King of Spades दो बार जुड़ जाएगा! इसलिए सिर्फ एक-दूसरे को रोकने वाली (Mutually Exclusive) घटनाओं को ही सीधे जोड़ते हैं, वरना साझा हिस्सा घटाना पड़ता है।',
          simpleDeepHi:
            'सही नियम साफ है: अगर A और B एक साथ घट ही नहीं सकते (जैसे एक ही पासे पर 1 और 6 आना), तो P(A ∨ B) = P(A) + P(B)। लेकिन अगर वे एक ही कोशिश में साथ आ सकते हैं (जैसे King और Spade, या दो सिक्कों पर कम से कम एक Head), तो General Disjunction Rule लागू होता है: P(A) + P(B) − P(A ∧ B), ताकि overlap की दोहरी गिनती न हो।',
          layer1_whatIsIt:
            'How do we compute the chance that **AT LEAST ONE of two events occurs (`P(A ∨ B)`)**—like rolling a **1 OR a 2** on a single die, vs. drawing a **King OR a Spade** from a deck? **Copi & Cohen (`Ch. 14`)** enforce a critical two-rule split: **(1) Mutually Exclusive Disjunction (`P(A ∨ B) = P(A) + P(B)`)** only when A and B **cannot happen simultaneously**; **(2) General Disjunction (`P(A ∨ B) = P(A) + P(B) - P(A ∧ B)`)** whenever A and B **can overlap simultaneously (`or across two separate flips!`)**, subtracting the overlap once so you never double-count!',
          layer2_whyItMattersAndAnalogy:
            'Try this classic slip right away: *"Probability of drawing a **King** is 4/52; probability of drawing a **Spade** is 13/52; so probability of drawing a King OR a Spade is 4/52 + 13/52 = 17/52!"* **WRONG!** Check the **King of Spades**: it got counted **twice** (`once among the 4 Kings, and again among the 13 Spades`)! Subtracting the single joint overlap **P(King ∧ Spade) = 1/52** fixes it cleanly: 4/52 + 13/52 - 1/52 = 16/52 = 4/13! Even more wildly, suppose someone adds two coin flips: *"P(Head on Toss 1 ∨ Head on Toss 2) = 0.5 + 0.5 = 100\% certain!"* Ridiculous (`since Tails–Tails happens 25% of the time`)—remember **General Inclusion–Exclusion** (`0.5 + 0.5 - 0.25 = 0.75`)!',
          layer3_deepMechanism:
            'Master **both Disjunction routes (`Copi Ch. 14`)**:\n**(1) Mutually Exclusive Test:** Can A and B co-occur on the identical trial? (`Rolling 1 vs. Rolling 6 on one die roll = YES mutually exclusive; Drawing King vs. Spade on one card = NO they overlap at King of Spades; Coin 1 Heads vs. Coin 2 Heads = NO both can be Heads!`).\n**(2) Special Addition Rule (`Exclusive`):** If P(A ∧ B) = 0, simply add **P(A ∨ B) = P(A) + P(B)**.\n**(3) General Addition Rule (`Non-Exclusive / Overlapping`):** Always subtract joint overlap **P(A ∨ B) = P(A) + P(B) - P(A ∧ B)**—OR equivalently use the **Complement–Conjunction Shortcut (`1 - P(¬ A ∧ ¬ B)`)** for independent trials (`1 - (0.5 × 0.5) = 0.75`!).',
          layer4_dialecticalObjections:
            'Notice how students often mix up **Independence (`A doesn’t alter B’s odds`)** with **Mutual Exclusivity (`A and B literally cannot co-occur`)**! In fact, **two non-zero probability events that are *Mutually Exclusive* are maximally *DEPENDENT*!** (`If Die Roll = 1 happened, then Die Roll = 6 immediately drops from 1/6 down to ZERO!`). Never confuse `"Independent"` (`P(A∧ B) = P(A)P(B)`) with `"Mutually Exclusive"` (`P(A∧ B) = 0`)!',
          layer5_expertFrontierAndTrap:
            '**#1 Calculus Confusion (`Independent ≠ Mutually Exclusive`):** Check this every single problem: **Mutually Exclusive** means P(A ∧ B) = 0 (`can add P(A)+P(B) straight!`); **Independent (`e.g. Flip 1 Heads, Flip 2 Heads`)** means P(A ∧ B) = P(A)P(B) > 0 (`MUST subtract P(A)P(B) or use 1 - P(¬ A)P(¬ B)!`).',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 14: Alternative Probabilities)',
          recallAnchor: '**Disjunction (`Ch. 14`):** `Exclusive` (P(A∧ B)=0) → P(A)+P(B); `Overlapping / Independent` → P(A)+P(B)-P(A∧ B) (`never double-count King of Spades or coin pairs!`).',
        },
        {
          id: 'u2_c4',
          name: 'Expected Value & Rational Risk Decision-Making (Copi & Cohen Ch. 14)',
          tier: 'Expert',
          simpleBasicsHi:
            'Expected Value (EV) हमें सिखाती है कि किसी लॉटरी, जुए या निवेश में लंबे समय में औसतन फायदा होगा या नुकसान। मान लीजिए 100 रुपये के 1,000 टिकट बिक रहे हैं और एक ही 50,000 रुपये का फोन इनाम में है—तो आपकी जीतने की संभावना सिर्फ 1/1,000 है, यानी टिकट की औसत वापसी केवल 50 रुपये है और हर टिकट पर आपका औसत शुद्ध नुकसान (Negative EV) 50 रुपये का है।',
          simpleDeepHi:
            'EV का सूत्र है सभी संभावित नतीजों के गुणनफलों का योग Σ Pᵢ × Vᵢ (जहां लागत घटाकर net value देखना जरूरी है)। कमर्शियल लॉटरी में हमेशा Negative EV होता है, फिर भी समझदार लोग घर या स्वास्थ्य का Insurance इसलिए खरीदते हैं क्योंकि वे औसत पैसे के बजाय भारी तबाही (catastrophic ruin) से बचना चाहते हैं—जिसे diminishing marginal utility कहा जाता है।',
          layer1_whatIsIt:
            'Closing **Chapter 14**, **Copi & Cohen** connect Probability Calculus directly to everyday practical choices—from casino bets and raffle tickets to home warranties and career gambles—via **Expected Value (`EV`)**: the probability-weighted average net payoff across all mutually exclusive outcomes: **EV = Σ P(Outcomeᵢ) × Payoffᵢ** (`minus cost/stake`), revealing mathematically when a tempting gamble runs strictly in the house’s favor!',
          layer2_whyItMattersAndAnalogy:
            'Check a seductive neighborhood raffle: **1,000 tickets sold at ₹100 each** for one dazzling **₹50,000 smartphone prize**. Every neighbor whispers `"Hey, ₹100 for a shot at ₹50,000 feels totally worth it!"` Do **Expected Value** math (`Copi Ch. 14`): your win probability is **1/1000** (`net gain ₹49,900`, or gross prize value 0.001 × ₹50,000 = ₹50!), while 999/1000 chance loses ₹100 (`net EV` = 1/1000(49900) + 999/1000(-100) = ₹49.90 - ₹99.90 = -₹50!). On average across repeated raffles, **every ₹100 ticket instantly evaporates ₹50!**',
          layer3_deepMechanism:
            'Master **Expected Value (`EV`) calculations and nuances (`Copi Ch. 14`)**:\n**(1) Exact Formula (`Net vs. Gross Check`):** Always distinguish **Gross Expected Return (`Σ Pᵢ × Gross Prizeᵢ`) − Ticket Cost** OR use **Net Profit/Loss directly (`Prize - Cost` vs. `-Cost`)**—either yields the exact identical **Net Expected Value**!\n**(2) Positive vs. Zero (`Fair`) vs. Negative (`House Edge`) Games:** All commercial state lotteries and casinos enforce **Negative Net `EV`** (`paying out less than total ticket pools collected`).\n**(3) Why Smart Humans Still Buy Fire Insurance (`Negative EV Paradox!`):** Insurance policies ALSO carry slight negative mathematical `EV` (`premiums cover house damages PLUS company salaries and profit!`). Why isn’t buying house-fire insurance irrational like habitual lottery gambling?! **Marginal Utility of Wealth (`Bernoulli` / `Copi Ch. 14`)**: losing a trivial ₹3,000 yearly premium changes lifestyle negligibly, whereas losing an uninsured ₹80 lakh family home causes total **catastrophic financial ruin** (`non-linear utility beats bare rupee average!`)!',
          layer4_dialecticalObjections:
            'Notice **two sophisticated caveats** uniting **Copi Ch. 14** cleanly back with **L. A. Paul (`SBC 1`)**: **(i)** **Pure Monetary `EV`** breaks when catastrophic asymmetric stakes (`home fire, surgical death`) or **infinite/transformative stakes (`Pascal’s Wager`)** arise; **(ii)** In **repeated small-stakes market pricing (`stock insurance, extended phone warranties on affordable items`)**, conversely, sticking faithfully to positive/negative mathematical **`EV`** saves households huge cumulative money (`skip overpriced warranties on cheap headphones you can easily afford replacing out-of-pocket!`)!',
          layer5_expertFrontierAndTrap:
            '**Calculation Trap (`Net vs. Gross Payoff`):** Check carefully when solving EV exam questions whether options quote **Gross Prize** (`subtract cost once!`) or **Net Profit** (`already has cost subtracted — don’t subtract ticket price twice!`), and memorize **why Insurance (`avoiding catastrophic ruin`) differs rationally from Gambling (`small negative-EV thrill`)**!',
          primarySource: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 14: Expectation Value)',
          recallAnchor: '**Expected Value (`Ch. 14`):** EV = Σ Pᵢ Vᵢ (`Net = Gross Return − Cost`); commercial lotteries carry **Negative EV**; **Insurance** beats raw EV logic solely by shielding against **catastrophic wealth ruin** (`diminishing marginal utility`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Copi & Cohen’s Dialectical Assessment of Probability Interpretations',
          proponent: 'Irving M. Copi & Carl Cohen (1995/14th ed.)',
          sourceWork: 'Introduction to Logic, Chapter 14',
          premises: [
            'P1 (A Priori Limit): The Classical `A Priori` theory (`favorable ÷ equipossible outcomes`) relies on physical symmetry; applied to unequal/loaded outcomes (`or non-symmetric life hazards`), invoking "Principle of Indifference" becomes circular and false.',
            'P2 (Frequency Limit): The `Relative Frequency` theory (`long-run proportion`) captures actuarial mortality and biased weights empirically yet falters cleanly when assigning probability to *unique, non-repeatable individual events*.',
            'P3 (Calculus Unity): Regardless of whether numbers originate from ideal die symmetry, hospital frequency records, or coherent personal betting odds (`Subjective credence`), all valid probability reasoning obeys identical **Conjunction, Disjunction, and Negation axioms**.',
          ],
          bridgeRule:
            'Choosing a probability interpretation properly matches the domain’s structure (`ideal symmetry`, `long-run statistics`, or `unique uncertainty`) while maintaining strict mathematical consistency across the Probability Calculus.',
          conclusion:
            'Therefore, sound everyday inductive reasoning deploys all three concepts appropriately without over-extending `A Priori` indifference onto asymmetrical real life.',
          classicObjection:
            'Strict Bayesians argue `Subjective credence` coherence covers every case (`treating symmetric dice and long-run mortality simply as prior/likelihood inputs`), rendering three rival definitions unnecessary.',
          counterReply:
            'Copi & Cohen show pedagogical clarity still benefits from checking *physical symmetry* (`A Priori`) and *empirical frequencies* (`actuarial evidence`) directly rather than treating arbitrary personal whims as equal to observed hospital rates.',
          simpleSummaryHi:
            'Copi और Cohen तीनों मुख्य probability विचारों की जांच करते हैं: `A Priori` नियम (`k/n`) साफ पासे या सिक्के की बराबरी (`symmetry`) पर चलता है पर झुके हुए (`loaded`) वास्तविक मामलों में फेल होता है; `Relative Frequency` बीमा और आंकड़ों में बेहतरीन है पर अनोखी एक बार होने वाली घटनाओं में अटकती है; और `Subjective` भरोसा एक बार की अनिश्चितता संभालता है। कट्टर Bayesians कहते हैं कि `Subjective credence` अकेले सब संभाल लेती है, लेकिन Copi & Cohen दिखाते हैं कि तर्क की स्पष्टता के लिए हमें मौके के हिसाब से तीनों को समझदारी से इस्तेमाल करना चाहिए।',
        },
        {
          id: 'u2_a2',
          title: 'The Rationality of Hedging Catastrophic Risk (`Insurance`) Despite Negative Expected Value',
          proponent: 'Inductive Decision Theory (Copi & Cohen Ch. 14)',
          sourceWork: 'Introduction to Logic, Chapter 14 ("Expectation Value")',
          premises: [
            'P1 (Mathematical House Edge): Both commercial lotteries and commercial fire-insurance policies carry strictly negative monetary **Expected Value** (EV < 0) because administrative overhead and profit exceed expected aggregate payouts.',
            'P2 (Diminishing Marginal Utility of Money): An extra ₹2,000 adds tiny subjective comfort to an ordinary budget, whereas losing ₹80 lakh in an uninsured house fire destroys lifelong security (**catastrophic ruin asymmetry**).',
            'P3 (Small Affordable Risks Contrast): Buying negative-EV extended warranties on cheap ₹1,500 gadgets (`which cause zero catastrophic ruin if broken`) forfeits guaranteed expected wealth over time.',
          ],
          bridgeRule:
            'Everyday financial rationality maximizes expected **real human utility (`avoiding ruin`)**, departing from bare linear rupee `EV` *only* where catastrophic un-absorbable losses threaten.',
          conclusion:
            'Therefore, buying catastrophic fire/medical insurance (`against un-absorbable ruin`) is rational even with negative monetary `EV`, whereas buying overpriced small-item warranties or habitual lottery tickets remains mathematically unsound.',
          classicObjection:
            'Casino gamblers claim tiny entertainment utility ("dreaming all week about ₹1 crore for ₹100") justifies negative-EV lottery tickets just like insurance peace of mind.',
          counterReply:
            'Paying ₹100 consciously *purely as cheap entertainment* differs sharply from falsely calculating a positive financial investment (`understanding Expected Value blocks mistaken greed/false hopes`)!',
          simpleSummaryHi:
            'यह argument समझाता है कि लॉटरी और घर की आग के बीमा (`fire insurance`)—दोनों का गणितीय `Expected Value` (`EV`) नेगेटिव होता है, फिर भी बीमा कराना समझदारी है जबकि लॉटरी पर पैसा लगाना नहीं। ऐसा इसलिए क्योंकि पैसे की `Diminishing Marginal Utility` होती है: थोड़ा प्रीमियम देने से जीवन नहीं उजड़ता, लेकिन ₹80 लाख का घर जलने की भरपाई हम खुद नहीं कर सकते, जबकि ₹1,500 के सस्ते फोन की महँगी वारंटी न लेने से कोई तबाही नहीं आती। अगर कोई कहे कि लॉटरी से हफ्ते भर करोड़पति बनने का सपना देखने का मज़ा मिलता है, तो जवाब है कि मनोरंजन के लिए ₹100 खर्च करना अलग बात है और उसे मुनाफे का निवेश समझना अलग।',
        },
      ],
      technicalLexicon: [
        {
          term: 'A Priori vs. Relative Frequency Probability',
          tradition: 'Inductive Logic & Probability (Copi & Cohen Ch. 14)',
          literalMeaning: 'Pre-trial symmetric outcome ratios vs. empirical long-run proportions.',
          technicalMeaning: 'A Priori assigns k/n via equipossible symmetry (`fair coins/dice`); Relative Frequency observes actual empirical hit ratio lim (f/n) over trials (`loaded dice, mortality tables, weather`).',
          simpleMeaningHi:
            'बराबरी के हिसाब से पहले लगाया गया अनुमान `A Priori Probability` (`k/n`) है, और लंबे समय के असल प्रयोगों या आंकड़ों से निकला अनुपात `Relative Frequency Probability` (`lim f/n`) है—जो व्यक्तिगत `Subjective Credence` से अलग हैं।',
          contrastTerm: 'Subjective Coherent Credence',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        },
        {
          term: 'Gambler’s Fallacy (`Monte Carlo Error`)',
          tradition: 'Probability Reasoning (Copi Ch. 14)',
          literalMeaning: 'False belief memoryless independent trials "balance out" shortly.',
          technicalMeaning: 'Assuming that after 6 consecutive Heads on a fair coin, Tails becomes "overdue" (`>50%`), confusing independent trials with without-replacement pool depletion.',
          simpleMeaningHi:
            'अगर साफ सिक्का लगातार 6 बार Heads दे दे और कोई सोचे कि अब Tails ’बाकी’ (`overdue`) है, तो यह `Gambler’s Fallacy` है—क्योंकि स्वतंत्र उछालों में कोई याददाश्त नहीं होती, जबकि `Dependent Adjustment` बिना वापस रखे गए पूल में होता है।',
          contrastTerm: 'Dependent Conditional Adjustment P(B | A)',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        },
        {
          term: 'Mutually Exclusive vs. Independent Events',
          tradition: 'Probability Calculus (Copi Ch. 14)',
          literalMeaning: 'Cannot co-occur simultaneously vs. occurrence does not shift odds.',
          technicalMeaning: 'Mutually Exclusive means P(A ∧ B) = 0 (`using pure addition P(A)+P(B)`); Independent means P(A ∧ B) = P(A)P(B) (`actually maximal dependence marks exclusive events when probabilities > 0!`).',
          simpleMeaningHi:
            '`Mutually Exclusive` का मतलब है दोनों घटनाएँ एक साथ नहीं हो सकतीं (`P(A ∧ B) = 0`), जबकि `Independent` का अर्थ है एक के होने से दूसरे की संभावना नहीं बदलती (`P(A ∧ B) = P(A)P(B)`); यानी गैर-शून्य `exclusive` घटनाएँ असल में सबसे ज़्यादा `dependent` होती हैं।',
          contrastTerm: 'General Inclusion–Exclusion Disjunction',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        },
        {
          term: 'Expected Value (EV)',
          tradition: 'Inductive Decision Calculus (Copi Ch. 14)',
          literalMeaning: 'Probability-weighted average monetary return per trial.',
          technicalMeaning: 'Computed via Σ P(Outcomeᵢ) × Payoffᵢ (`minus cost`); isolates negative house edges (`lotteries/trivial warranties`) vs. rare utility defense against catastrophic insurance losses.',
          simpleMeaningHi:
            'हर संभावित नतीजे और उसकी रकम के गुणा का जोड़ `Expected Value (EV)` (`Σ P(Outcomeᵢ) × Payoffᵢ`) है—जो छोटे दांव में नेगेटिव घाटा दिखाता है, हालांकि बड़ी तबाही से बचने के बीमा में `Marginal Utility` ज़्यादा मायने रखती है।',
          contrastTerm: 'Marginal Utility of Catastrophic Protection',
          sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // --- UNIT 1 (Targets: 0, 1, 2, 3, 0, 1, 2, 3) ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Copi & Cohen (Ch. 2): Grammatical Form vs. Linguistic Function',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 2)',
        stem: 'On a chilly evening in a crowded classroom, a professor looks directly at a student near an open window and asks sharply, *"Isn’t that freezing draft pouring right onto your neck?"* Under **Copi & Cohen’s (Ch. 2)** analysis, what is the mismatch here?',
        stemHi: 'ठंडी शाम में भरी क्लास में एक प्रोफेसर खुली खिड़की के पास बैठे छात्र को देखकर तीखे स्वर में पूछते हैं, *"क्या तुम्हारी गर्दन पर सीधी बर्फीली हवा नहीं लग रही?"* **Copi & Cohen (Ch. 2)** के मुताबिक यहाँ भाषा में क्या बेमेलपन है?',
        options: [
          'Superficially its **grammatical form is Interrogative** (`a question`), yet its **actual discourse function is primarily Directive (`"Close the window!"`) + Expressive** rather than a detached meteorological inquiry.',
          'It functions purely Informative because it wears a question mark at the end.',
          'Because questions never exist inside everyday human language.',
          'Because only Imperative verbs (`"Shut!"`) can ever serve a Directive function in English.',
        ],
        optionsHi: [
          'ऊपर से इसकी **grammatical form Interrogative** (`सवाल`) है, लेकिन इसका **असली discourse function मुख्य रूप से Directive (`"खिड़की बंद करो!"`) + Expressive** है, न कि मौसम की सामान्य जानकारी लेना।',
          'क्योंकि इसके अंत में प्रश्नवाचक चिन्ह लगा है, इसलिए यह पूरी तरह Informative वाक्य है।',
          'क्योंकि रोज़मर्रा की इंसानी भाषा में असली सवाल कभी मौजूद ही नहीं होते।',
          'क्योंकि अंग्रेज़ी में केवल Imperative क्रियाएं (`"बंद करो!"`) ही Directive का काम कर सकती हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Classic **Copi Ch. 2** rule: **Grammatical Form (`Declarative, Interrogative, Imperative, Exclamatory`) ≠ Functional Intent (`Informative, Expressive, Directive`)**! Polite questions (`"Could you pass the salt?"`) and crisp declaratives (`"You will leave now"`) perform **Directive** functions cleanly underneath non-imperative grammar.',
        teachingTakeaway:
          '**Copi Ch. 2 Golden Rule:** Judge sentences by **what real pragmatic work they do** (`Inform, Express, Direct`), NEVER purely by question marks or periods!',
        explanationHi:
          'यह `Copi Ch. 2` का बुनियादी नियम है कि **Grammatical Form ≠ Functional Intent**। विनम्र सवाल (`"क्या आप नमक पास करेंगे?"`) या तीखे सवाल अक्सर असली काम **Directive** यानी कुछ करवाने का करते हैं, इसलिए हमेशा चिन्ह के बजाय वाक्य का असली उद्देश्य देखना चाहिए।',
        distractorAnalysis: {
          1: {
            trapName: 'Surface-Punctuation Trap',
            whyTempting:
              'Assumes `?` automatically means information-seeking.',
            refutation:
              'Literal meteorological quizzes don’t sit behind freezing classroom hints!',
          },
          2: {
            trapName: 'Absurd Denial',
            whyTempting:
              'Nonsense.',
            refutation:
              'Obviously questions exist genuinely (`"When does train #12 depart?"`).',
          },
          3: {
            trapName: 'Rigid Verb-Form Myth',
            whyTempting:
              'Ignores mixed politeness forms.',
            refutation:
              'Everyday directives overwhelmingly wear interrogative or declarative clothing (`"I’d appreciate silence"`).',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Copi & Cohen (Ch. 2): Disagreement in Belief vs. Attitude',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 2)',
        stem: 'Suppose Ananya and Kabir **both agree completely** that high-speed bullet trains slash highway carbon emissions by 65%, **yet Ananya favors building the rail line while Kabir opposes it vehemently** (`prioritizing rural heritage farmland preservation`). Under **Copi & Cohen (Ch. 2)**, what exact dispute separates them?',
        stemHi: 'मान लें अनन्या और कबीर **दोनों इस बात पर पूरी तरह सहमत हैं** कि बुलेट ट्रेन हाईवे के कार्बन उत्सर्जन को 65% कम कर देगी, **फिर भी अनन्या रेल लाइन बनाने के पक्ष में है और कबीर ग्रामीण खेती की ज़मीन बचाने के लिए इसका सख्त विरोध करता है**। **Copi & Cohen (Ch. 2)** के अनुसार इनके बीच ठीक कौन सा विवाद है?',
        options: [
          'Disagreement in Belief combined with Agreement in Attitude.',
          '**Agreement in Belief (`shared facts`) paired with Disagreement in Attitude (`competing value priorities`)**—so stacking identical emission charts won’t settle it without ethical/evaluative persuasion.',
          'Purely a Merely Verbal Dispute over how the word "train" is spelled.',
          'Total Agreement in both Belief and Attitude.',
        ],
        optionsHi: [
          'Disagreement in Belief के साथ Agreement in Attitude।',
          '**Agreement in Belief (`एक जैसे तथ्य मानना`) के साथ Disagreement in Attitude (`अलग-अलग मूल्य प्राथमिकताएं`)**—इसलिए वही आंकड़े बार-बार दिखाने से यह झगड़ा नहीं सुलझेगा, बल्कि नैतिक/मूल्यपरक बातचीत चाहिए।',
          'केवल एक Merely Verbal Dispute कि ’ट्रेन’ की स्पेलिंग क्या है।',
          'Belief और Attitude दोनों में पूरी तरह सहमति।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Diagnosing the **four Belief–Attitude combinations (`Copi Ch. 2`)** cleanly clarifies why factual graphs stall attitude clashes: Ananya and Kabir share the exact factual **Belief** (`-65% carbon`), yet diverge in **Attitude** (`carbon cuts vs. village land priority`), demanding value dialogue rather than repeating identical numbers!',
        teachingTakeaway:
          '**Same Facts, Opposite Verdict:** `Agreement in Belief + Disagreement in Attitude` → Shift from raw spreadsheets to **value dialogue / persuasion**!',
        explanationHi:
          'दोनों के पास `-65%` कार्बन का एक ही तथ्य (`Agreement in Belief`) है, लेकिन एक कार्बन कटौती को ऊपर रखता है और दूसरा ग्रामीण विरासत को (`Disagreement in Attitude`)। ऐसे मामलों में और ज़्यादा चार्ट दिखाने से बात नहीं बनती, बल्कि प्राथमिकताओं पर संवाद करना पड़ता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Exact Axis Swap',
            whyTempting:
              'Flipped Belief and Attitude backwards.',
            refutation:
              'Here they *share* the factual emission statistic (**Agreement in Belief**), colliding strictly on preference (**Disagreement in Attitude**)!',
          },
          2: {
            trapName: 'Merely Verbal Confusion',
            whyTempting:
              'Guesses ambiguity.',
            refutation:
              'Neither misunderstands English definitions; their real policy values conflict.',
          },
          3: {
            trapName: 'Harmony Misreading',
            whyTempting:
              'Ignored opposition.',
            refutation:
              'One favors the bill while the other opposes it—clearly Attitude disagreement!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Fallacies of Relevance: Complex Question & Ad Hominem',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        stem: 'Identify the **two exact Fallacies of Relevance** demonstrated in these paired sentences:\n*(A)* Cross-examiner: **"Answer strictly YES or NO: Have you finally stopped forging clinic expense receipts?"**\n*(B)* Debater: **"Why listen to Dr. Rao’s proof against smoking when Dr. Rao himself smokes two packs daily?!"**',
        stemHi: 'इन दोनों वाक्यों में छिपे **दो सटीक Fallacies of Relevance** पहचानें:\n*(A)* वकील की जिरह: **"सिर्फ हाँ या ना में जवाब दो: क्या तुमने आखिरकार क्लिनिक की नकली रसीदें बनाना बंद कर दिया है?"**\n*(B)* बहस करने वाला: **"धूम्रपान के खिलाफ डॉ. राव के सबूत क्यों सुनें जब डॉ. राव खुद रोज़ दो पैकेट सिगरेट पीते हैं?!"**',
        options: [
          '(A) Amphiboly; (B) Fallacy of Division.',
          '(A) Appeal to Force (*Ad Baculum*); (B) False Cause (*Post Hoc*).',
          '(A) **Complex Question** (`trapping respondent inside an unproven accusation`); (B) ***Ad Hominem* Circumstantial (`Tu Quoque`)** (`pointing out speaker’s inconsistency rather than refuting her valid evidence`).',
          '(A) Valid Deductive Deduction; (B) Equivocation.',
        ],
        optionsHi: [
          '(A) Amphiboly; (B) Fallacy of Division।',
          '(A) Appeal to Force (*Ad Baculum*); (B) False Cause (*Post Hoc*)।',
          '(A) **Complex Question** (`गवाह को बिना साबित हुए आरोप में फँसाना`); (B) ***Ad Hominem* Circumstantial (`Tu Quoque`)** (`सबूत काटने के बजाय वक्ता का दोगलापन गिनवाना`)।',
          '(A) Valid Deductive Deduction; (B) Equivocation।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Verbatim **Copi Ch. 3**: *(A)* **Complex Question** sneaks an unestablished premise (`"you used to forge receipts"`) beneath a forced binary trap (`remedied by splitting the implied question directly: "I never forged receipts!"`); *(B)* ***Ad Hominem Tu Quoque*** ("you too / hypocrisy!") deflects objective health evidence by pointing to Dr. Rao’s personal habit (`even if Rao smokes, medical data on tar/cancer stands valid!`).',
        teachingTakeaway:
          '**Spotlight:** **"Stopped cheating yet?"** = `Complex Question` | **"You do it too!"** (`hypocrisy`) = `Ad Hominem Tu Quoque`!',
        explanationHi:
          '`Copi Ch. 3` के मुताबिक *(A)* में **Complex Question** है क्योंकि ’हाँ’ या ’ना’ दोनों बोलने पर यह मान लिया जाएगा कि आप पहले फर्जी रसीद बनाते थे (इसका हल सवाल को तोड़कर जवाब देना है)। *(B)* में ***Ad Hominem Tu Quoque*** है क्योंकि डॉ. राव के खुद पीने से उनके वैज्ञानिक सबूत गलत नहीं हो जाते।',
        distractorAnalysis: {
          0: {
            trapName: 'Ambiguity Mix-Up',
            whyTempting:
              'Confuses Relevance with Ambiguity.',
            refutation:
              'Neither sentence shifts word meaning or parts/wholes—both commit **Relevance** errors!',
          },
          1: {
            trapName: 'Wrong Relevance Pairs',
            whyTempting:
              'Pulls wrong Ch. 3 labels.',
            refutation:
              'No physical threat (`Baculum`) or chronological cause error (`Post Hoc`) appears here.',
          },
          3: {
            trapName: 'False Validity',
            whyTempting:
              'Accepts hypocrisy critique as logical refutation.',
            refutation:
              'Hypocrisy undermines moral virtue—NOT scientific soundness of evidence!',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Fallacies of Ambiguity: Equivocation vs. Amphiboly',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        stem: 'Examine the ancient Oracle’s prophecy given to King Croesus: **"If Croesus goes to war against Persia, he will destroy a mighty empire"** (`letting Croesus assume it means Persia’s, whereas his own empire fell!`) versus **"Only **man** is rational; no **woman** is a **man**; therefore no woman is rational!"** Which pair names these two Ambiguity fallacies cleanly?',
        stemHi: 'राजा Croesus को मिली पुरानी भविष्यवाणी—**"अगर Croesus पर्सिया से युद्ध करेगा, तो वह एक महान साम्राज्य को नष्ट कर देगा"** (जिससे Croesus को लगा कि पर्सिया हारेगा, जबकि उसका खुद का राज्य बर्बाद हो गया!)—बनाम **"केवल `man` तार्किक है; कोई `woman` एक `man` नहीं है; इसलिए कोई महिला तार्किक नहीं है!"** इन दो **Ambiguity fallacies** के सही नाम कौन सी जोड़ी बताती है?',
        options: [
          'First = Composition; Second = Appeal to Ignorance.',
          'First = Accent; Second = Complex Question.',
          'First = Begging the Question; Second = Division.',
          'First = **Amphiboly** (`syntactic structural ambiguity across a statement`); Second = **Equivocation** (`shifting lexical senses of "man" between *humanity* and *adult male*`).',
        ],
        optionsHi: [
          'पहला = Composition; दूसरा = Appeal to Ignorance।',
          'पहला = Accent; दूसरा = Complex Question।',
          'पहला = Begging the Question; दूसरा = Division।',
          'पहला = **Amphiboly** (`पूरे वाक्य की व्याकरणिक बनावट से दोहरा अर्थ निकलना`); दूसरा = **Equivocation** (`’man’ शब्द का मतलब ’इंसान’ से बदलकर ’पुरुष’ कर देना`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Text-book classic **Copi Ch. 3** pairs! Croesus’s oracle creates **grammatical syntactic double-meaning (`Amphiboly`)** (`"destroy a mighty empire"` could grammatically reference Cyrus’s *or* Croesus’s!). Meanwhile `"Only man is rational..."` shifts one word (**"man"**) covertly from *species Homo sapiens* (`Premise 1`) onto *gender male* (`Premise 2`)—**Equivocation**!',
        teachingTakeaway:
          '**Ambiguity Check:** Croesus/sloppy sentence structure = **Amphiboly**; Shifting word-meaning (`"man"`, `"end"`, `"pen"`) = **Equivocation**!',
        explanationHi:
          'Croesus की भविष्यवाणी में वाक्य की संरचना (`Amphiboly`) से साफ नहीं होता कि कौन सा महान साम्राज्य नष्ट होगा। वहीं दूसरे उदाहरण में एक ही शब्द `’man’` के दो अलग शब्दकोशीय अर्थों के बीच चुपके से बदलाव (`Equivocation`) किया गया है।',
        distractorAnalysis: {
          0: {
            trapName: 'Random Mismatch',
            whyTempting:
              'Unrelated categories.',
            refutation:
              'Neither relies on parts/wholes (`Composition`) or absent evidence (`Ignorance`).',
          },
          1: {
            trapName: 'Accent Mix-Up',
            whyTempting:
              'Confuses pronunciation stress with syntax.',
            refutation:
              'Accent changes meaning via *vocal emphasis/selective cropping*, not ambiguous prophecy syntax.',
          },
          2: {
            trapName: 'Circularity Confusion',
            whyTempting:
              'Mistakes semantic trick for circular premise.',
            refutation:
              'Premise 1 doesn’t simply restate the conclusion—it plays on two dictionary senses of `"man"`!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Composition vs. Division Fallacies (`Parts ↔ Whole / Distributive ↔ Collective`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        stem: 'Identify this widespread macroeconomic fallacy: *"Because **each individual citizen** spends vastly less on groceries than **every automobile company** spends on steel, **total household food spending (`all citizens collectively`)** is vastly smaller than total car steel spending."* Which ambiguity fallacy commits that error?',
        stemHi: 'इस मशहूर आर्थिक गलतफहमी को पहचानें: *"चूंकि **हर एक आम नागरिक** राशन पर उतना खर्च नहीं करता जितना कि **एक ऑटोमोबाइल कंपनी** स्टील पर खर्च करती है, इसलिए **सभी घरों का कुल राशन खर्च (`all citizens collectively`)** कुल कार-स्टील खर्च से बहुत कम है।"* यहाँ कौन सा ambiguity fallacy है?',
        options: [
          '**Fallacy of Composition** (`shifting illicitly from individual *distributive* members up to the *collective whole*`, `just as claiming each brick is light so a brick skyscraper is light`).',
          'Fallacy of Division (`transferring a collective whole’s trait down to a tiny part`).',
          'Appeal to Force (*Ad Baculum*).',
          'Fallacy of Ignorance (*Ad Ignorantiam*).',
        ],
        optionsHi: [
          '**Fallacy of Composition** (`अकेले व्यक्तियों के गुण यानी *distributive* बात को गलत तरीके से पूरे समूह यानी *collective whole* पर लागू कर देना`)।',
          'Fallacy of Division (पूरे समूह के गुण को एक छोटे हिस्से पर थोपना)।',
          'Appeal to Force (*Ad Baculum*)।',
          'Fallacy of Ignorance (*Ad Ignorantiam*)।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Classic **Composition (`Distributive → Collective`)** in **Copi Ch. 3** (`also famous via "buses pollute less than cars individually, vs. all cars collectively"`!): what holds true of *one isolated citizen* (`distributively`) reverses dramatically when millions are **summed together collectively**!',
        teachingTakeaway:
          '**Direction Rule:** **Individual/Part → Collective/Whole** = `Composition`; **Collective/Whole → Individual/Part** = `Division`!',
        explanationHi:
          'एक अकेली कार कंपनी बेशक एक अकेले परिवार से ज़्यादा खर्च करती है (`distributive`), लेकिन करोड़ों परिवार मिलकर राशन पर बहुत बड़ा खर्च करते हैं (`collective`)। भाग या व्यक्ति से पूरे समूह पर गलत छलांग लगाना ही **Fallacy of Composition** (`Copi Ch. 3`) है।',
        distractorAnalysis: {
          1: {
            trapName: 'Direction Reversal',
            whyTempting:
              'Parts and wholes appear cleanly—just flipped direction!',
            refutation:
              'Here the speaker inferred **FROM each citizen (`part`) TO all citizens combined (`whole`)**—strictly **Composition** (`Whole → Part` is Division)!',
          },
          2: {
            trapName: 'Relevance Confusion',
            whyTempting:
              'Wrong family.',
            refutation:
              'No threat or coercion is invoked.',
          },
          3: {
            trapName: 'Ignorance Confusion',
            whyTempting:
              'Wrong family.',
            refutation:
              'Does not cite absence of disproof.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Legal Burden of Proof Exception to Ad Ignorantiam (`Copi Ch. 3`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        stem: 'When a criminal defense attorney concludes cleanly: *"The prosecution produced zero valid evidence proving Mr. Sen robbed the bank; therefore under criminal law the jury **must pronounce Mr. Sen legally Not Guilty**,"* why is this **NOT** an instance of the ***Ad Ignorantiam* fallacy** (`Copi Ch. 3`)?',
        stemHi: 'जब कोई बचाव पक्ष का वकील निष्कर्ष निकालता है: *"अभियोजन पक्ष Mr. Sen के बैंक लूटने का कोई भी पुख्ता सबूत पेश नहीं कर सका; इसलिए कानून के तहत जूरी को **Mr. Sen को कानूनी रूप से Not Guilty घोषित करना ही होगा**"*—तो यह ***Ad Ignorantiam* fallacy** क्यों **नहीं** है (`Copi Ch. 3`)?',
        options: [
          'Because criminal courts automatically jail everyone without trials.',
          'Because inside criminal law (and safety clearances), an intentional institutional **Burden of Proof (`presumption of innocence`)** mandates acquittal when guilt stays unproven—claiming legal *status (`Not Guilty`)*, NOT infallible factual certainty.',
          'Because bank robberies count strictly as Fallacies of Composition.',
          'Because Copi & Cohen claim *Ad Ignorantiam* only applies to poetry.',
        ],
        optionsHi: [
          'क्योंकि आपराधिक अदालतें बिना मुकदमे के सबको जेल भेज देती हैं।',
          'क्योंकि आपराधिक कानून में जानबूझकर तय किए गए **Burden of Proof (`presumption of innocence`)** के तहत सबूत न होने पर ’कानूनी रूप से निर्दोष’ (`Not Guilty`) मानना नियम है—यह कोई अचूक तथ्य नहीं बल्कि कानूनी दर्जे का फैसला है।',
          'क्योंकि बैंक लूट के मामले हमेशा Fallacy of Composition माने जाते हैं।',
          'क्योंकि Copi & Cohen के हिसाब से *Ad Ignorantiam* सिर्फ कविता पर लागू होता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Crucial **Copi & Cohen (`Ch. 3`) subtlety**! Outside specialized burdens (`like "innocent until proven guilty"` or *"if rigorous security screening found zero clearance proof after exhaustive search, deny top-secret nuclear key"*), arguing `"not disproven → true"` IS fallacious *Ad Ignorantiam*. Inside criminal law, however, **"Not Guilty"** marks a moral-legal safeguard preventing false imprisonment rather than asserting cosmic proof of innocence!',
        teachingTakeaway:
          '**Copi Ch. 3 Exception:** Criminal **Presumption of Innocence (`Burden of Proof`)** justifies legal `"Not Guilty"` cleanly without committing *Ad Ignorantiam*!',
        explanationHi:
          '`Copi Ch. 3` का यह खास अपवाद है: आम बहस में सबूत न होने से किसी बात को सच या झूठ मान लेना *Ad Ignorantiam* होता है, लेकिन अदालत (`innocent until proven guilty`) या सुरक्षा जांच में **Burden of Proof** साफ तय होने से बरी करना बिल्कुल जायज़ और तार्किक होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Factual Absurdity',
            whyTempting:
              'Opposite legal reality.',
            refutation:
              'Modern law enforces strict proof-beyond-reasonable-doubt precisely to avoid arbitrary jailing.',
          },
          2: {
            trapName: 'Ambiguity Drift',
            whyTempting:
              'Random label.',
            refutation:
              'Unrelated to parts/wholes.',
          },
          3: {
            trapName: 'Scope Error',
            whyTempting:
              'Invented claim.',
            refutation:
              '*Ad Ignorantiam* occurs routinely in ghosts, physics, rumors, and debates (`"no proof against UFOs!"`).',
          },
        },
      },
      {
        id: 'u1_q7',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Begging the Question (`Petitio Principii`) vs. Ignoratio Elenchi (`Irrelevant Conclusion`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 3)',
        stem: 'How does **Begging the Question (*Petitio Principii*)** differ cleanly from **Irrelevant Conclusion (*Ignoratio Elenchi*)** in **Copi & Cohen (Ch. 3)**?',
        stemHi: '**Copi & Cohen (Ch. 3)** में **Begging the Question (*Petitio Principii*)** और **Irrelevant Conclusion (*Ignoratio Elenchi*)** के बीच ठीक क्या अंतर है?',
        options: [
          'Both describe grammatical punctuation ambiguities on billboards.',
          'In *Ignoratio Elenchi*, an argument proves a circular synonym identically, whereas *Petitio Principii* shifts onto a totally separate topic.',
          'In ***Petitio Principii* (`Begging the Question`)**, an unproven conclusion gets smuggled circularly straight inside the starting premise (`disguised by synonyms`), whereas in ***Ignoratio Elenchi* (`Irrelevant Conclusion`)**, the speaker offers strong support for an *unrelated point* while pretending it settles the specific issue at stake.',
          'There is zero distinction—both are alternative Latin names for *Ad Baculum*.',
        ],
        optionsHi: [
          'दोनों ही होर्डिंग पर लिखे विराम-चिन्हों की गलतियों के नाम हैं।',
          '*Ignoratio Elenchi* में तर्क बिल्कुल गोल-गोल घूमता है, जबकि *Petitio Principii* में विषय पूरी तरह बदल जाता है।',
          '***Petitio Principii* (`Begging the Question`)** में बिना साबित हुए निष्कर्ष को ही पर्यायवाची शब्दों में लपेटकर शुरुआती premise बना दिया जाता है, जबकि ***Ignoratio Elenchi* (`Irrelevant Conclusion`)** में वक्ता किसी *दूसरे* आकर्षक मुद्दे को साबित करके दिखाता है जैसे विवादित मुद्दा हल हो गया हो।',
          'इनमें कोई अंतर नहीं है—दोनों *Ad Baculum* के ही दूसरे लैटिन नाम हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Exact **Copi Ch. 3** separation: **Petitio Principii** turns inward in an empty circle (*"Free speech is vital because unrestricted open utterance is indispensable"*); **Ignoratio Elenchi** marches smartly toward the *wrong target* (*"Housing poverty ruins families, therefore our specific badly-drafted zoning bill must pass immediately!"* — proving housing matters, missing why *this specific bill* works!).',
        teachingTakeaway:
          '**Circular vs. Wrong Target:** **Begging the Question** = Premise secretly *IS* Conclusion (`circle`); **Irrelevant Conclusion** = Proves *different* attractive thesis!',
        explanationHi:
          '**Petitio Principii** एक बंद घेरे में घूमता है (`’बोलने की आज़ादी ज़रूरी है क्योंकि खुला बोलना अनिवार्य है’`)। इसके उलट **Ignoratio Elenchi** किसी दूसरे सही दिखने वाले निशाने पर तीर चलाता है (`जैसे घर देने के बिल पर बहस करने के बजाय सिर्फ यह साबित करना कि हर इंसान को छत चाहिए`)।',
        distractorAnalysis: {
          0: {
            trapName: 'Ambiguity Confusion',
            whyTempting:
              'Confuses with Amphiboly.',
            refutation:
              'Both belong to **Fallacies of Relevance**, not syntax ambiguity.',
          },
          1: {
            trapName: 'Exact Reversal',
            whyTempting:
              'Swapped both Latin terms.',
            refutation:
              '**Petitio** = circularity (`begs the question at issue`); **Ignoratio Elenchi** = missing the disputed point (`irrelevant conclusion`)!',
          },
          3: {
            trapName: 'Conflation Error',
            whyTempting:
              'Lumped all Latin fallacies.',
            refutation:
              '*Ad Baculum* is appeal to threat/force—wholly distinct!',
          },
        },
      },
      {
        id: 'u1_q8',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Verification: Emotive Load, Accent & Homogeneous Composition',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Chs. 2–3)',
        stem: 'Assess three nuanced statements across **Unit 1 (`Copi & Cohen Chs. 2–3`)**:\n(I) Translating emotionally charged political slogans (*"obstinate traitor"* vs. *"principled hero"*) into emotively neutral descriptions helps uncover whether a dispute actually involves **Belief facts** or **Attitude values**.\n(II) Inferring `"Every brick in this wall is red, therefore the whole wall is red"` commits an invalid **Fallacy of Composition**, because *zero* physical properties ever transfer validly from parts to wholes.\n(III) Cropping a film critic’s sentence *"If you hate clever comedy, skip this film—it’s pure trash for cynics... `a masterpiece`? Hardly!"* into a poster blurb screaming **"...A MASTERPIECE!"** commits the **Fallacy of Accent**.\nWhich claims are accurate?',
        stemHi: '**Unit 1 (`Copi & Cohen Chs. 2–3`)** के इन तीन सूक्ष्म कथनों की जांच करें:\n(I) भावनात्मक राजनीतिक शब्दों (*’अड़ियल गद्दार’* बनाम *’सिद्धांतवादी नायक’*) को तटस्थ भाषा में बदलने से यह साफ दिख जाता है कि विवाद **Belief के तथ्यों** का है या **Attitude के मूल्यों** का।\n(II) यह कहना कि `’इस दीवार की हर ईंट लाल है, इसलिए पूरी दीवार लाल है’` एक अमान्य **Fallacy of Composition** है, क्योंकि हिस्सों का *कोई भी* भौतिक गुण कभी पूरे हिस्से में नहीं जा सकता।\n(III) किसी फिल्म समीक्षक के वाक्य *"अगर आपको अच्छी कॉमेडी पसंद है तो यह फिल्म छोड़ें... इसे `a masterpiece` कहें? कतई नहीं!"* को काटकर पोस्टर पर **"...A MASTERPIECE!"** छाप देना **Fallacy of Accent** है।\nइनमें से कौन से कथन सही हैं?',
        options: [
          '(I) only',
          '(III) only',
          '(I), (II), and (III)',
          '(I) and (III) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (III)',
          '(I), (II), और (III)',
          'केवल (I) और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (III) accurately express **Copi Ch. 2** (`neutralizing emotive coloring`) and **Ch. 3** (`Fallacy of Accent` including distorted out-of-context selective quotation!). Statement (II) stumbles on Copi’s classic boundary: **"Every brick is red → wall is red"** (`homogenous physical inheritance`) is completely **valid**, whereas **weight, low cost, or artistic excellence** fail Composition!',
        teachingTakeaway:
          '**Homogeneous Inheritance Check:** `All atoms gold → Ring gold` (`VALID`) vs. `All parts cheap/light → Machine cheap/light` (**COMPOSITION ERROR**); **Accent** covers cropped selective quotes too!',
        explanationHi:
          'कथन (I) और (III) बिल्कुल सही हैं (`Copi Ch. 2` भावनात्मक रंग हटाना और `Ch. 3` संदर्भ से काटकर छापने वाला **Accent** fallacy)। कथन (II) गलत है क्योंकि रंग या धातु (`हर ईंट लाल है → दीवार लाल है`) जैसे **homogeneous** गुण हिस्सों से पूरे पर बिल्कुल सही ढंग से लागू होते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Selective-Quote Accent',
            whyTempting:
              'Thought Accent solely meant spoken pitch.',
            refutation:
              'Copi Ch. 3 explicitly expands **Accent** to cover deceptive **out-of-context advertising/quote-cropping**!',
          },
          1: {
            trapName: 'Omitted Emotive Neutralization',
            whyTempting:
              'Skipped Ch. 2 neutral check.',
            refutation:
              '(I) states Copi’s exact practical remedy for loaded political discourse.',
          },
          2: {
            trapName: 'Mechanical Composition Error in (II)',
            whyTempting:
              'Thought every "parts → whole" move is automatically fallacious.',
            refutation:
              'Red color inherits homogenously across bricks cleanly without structural fallacy!',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Copi & Cohen (Ch. 14): Three Theories of Probability',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'Why does **Relative Frequency Theory** serve life-insurance actuaries better than the **Classical *A Priori* Theory**, whereas **Subjective Theory** bridges unique one-time historical bets (`Copi Ch. 14`)?',
        stemHi: 'जीवन बीमा (`life-insurance`) करने वालों के लिए **Classical *A Priori* Theory** के बजाय **Relative Frequency Theory** क्यों बेहतर है, जबकि अनोखे एक-बार के दांव में **Subjective Theory** काम आती है (`Copi Ch. 14`)?',
        options: [
          'Because Classical *A Priori* theory forbids counting anything above 6.',
          'Because human mortality (or weighted crooked dice) lacks equal *a priori* symmetry (demanding **Relative Frequency** tallies over large real samples), whereas unique non-repeatable forecasts (“Will Team A win Tuesday’s rain-shortened match?”) lack infinite trial repetitions (requiring **Subjective** coherent odds).',
          'Because Relative Frequency proves single unique events happen infinitely many times in reality.',
          'Because Subjective probability lets gamblers invent random math where P(E) = 4.5 > 1.',
        ],
        optionsHi: [
          'क्योंकि Classical *A Priori* theory 6 से ऊपर कोई भी गिनती करने से मना करती है।',
          'क्योंकि इंसानी उम्र या झुके हुए पासे में बराबर `a priori` समरूपता नहीं होती (वहाँ बड़े वास्तविक आंकड़ों की **Relative Frequency** चाहिए), जबकि अनोखी न दोहराई जाने वाली घटनाओं (’मंगलवार के बारिश वाले मैच में टीम A जीतेगी?’) में अनंत ट्रायल नहीं होते (वहाँ सुसंगत **Subjective** दांव चाहिए)।',
          'क्योंकि Relative Frequency साबित करती है कि एक अकेली अनोखी घटना असल में अनंत बार होती है।',
          'क्योंकि Subjective probability जुआरियों को P(E) = 4.5 > 1 मानने की आज़ादी देती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Cleanest summary of **Copi Ch. 14**: *A Priori* fails asymmetric real hazards (`loaded dice, age health`); *Relative Frequency* shines on actuarial statistics yet struggles with unique **single-case events**; *Subjective* measures coherent personal betting degrees constrained strictly to [0,1] (`avoiding Dutch Book self-contradiction`).',
        teachingTakeaway:
          '**Three Contexts (`Copi Ch. 14`):** `Symmetric games` = A Priori | `Actuarial/Loaded data` = Relative Frequency | `Unique one-time choices` = Subjective credence.',
        explanationHi:
          '`Copi Ch. 14` का पूरा सार यही है: **A Priori** आदर्श समरूपता (`coins/dice`) में चलता है; **Relative Frequency** असली दुनिया के बड़े आंकड़ों (`mortality tables`) में चमकती है; और **Subjective** अनोखे सिंगल-केस दांवों में काम आती है—बस नियम यही है कि `Subjective` दांव भी आपसी गणितीय सुसंगति (`0 से 1`) में रहने चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurd Arithmetic Claim',
            whyTempting:
              'Silly invention.',
            refutation:
              'A Priori easily counts 52 cards or 1,000 raffle tickets cleanly whenever outcomes remain symmetric!',
          },
          2: {
            trapName: 'Single-Case Confusion',
            whyTempting:
              'Hides Relative Frequency’s exact limitation.',
            refutation:
              'Unique one-off historical bets (`Tuesday’s match`) are **literally Frequency’s hardest puzzle**!',
          },
          3: {
            trapName: 'Subjective Violation',
            whyTempting:
              'Thinks "subjective" means lawless.',
            refutation:
              'Subjective credence MUST obey all calculus axioms (`0 ≤ P ≤ 1`, `negation`, `addition`) or lose guaranteed Dutch Book bets!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Dependent Conjunction (`Without Replacement`, Copi Ch. 14)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'A clean urn holds **4 White marbles and 6 Black marbles (`10 total`)**. If two marbles are drawn sequentially **WITHOUT replacement**, what is the exact probability that **BOTH drawn marbles are White**?',
        stemHi: 'एक साफ कलश में **4 सफेद कंचे और 6 काले कंचे (कुल 10)** हैं। अगर एक के बाद एक दो कंचे **बिना वापस रखे (`WITHOUT replacement`)** निकाले जाएं, तो **दोनों कंचों के सफेद होने** की ठीक क्या संभावना है?',
        options: [
          '4/10 × 4/10 = 16/100 (`treating draws as independent`).',
          '4/10 + 3/9 = 66/90 (`adding instead of multiplying`).',
          '4/10 × 3/9 = 12/90 = 2/15 (`applying the Dependent Conjunction Rule P(A) × P(B | A)`).',
          '1 - 6/10 = 4/10.',
        ],
        optionsHi: [
          '4/10 × 4/10 = 16/100 (दोनों को स्वतंत्र मानकर)।',
          '4/10 + 3/9 = 66/90 (गुणा के बजाय जोड़कर)।',
          '4/10 × 3/9 = 12/90 = 2/15 (**Dependent Conjunction Rule `P(A) × P(B | A)`** लगाकर)।',
          'केवल 1 - 6/10 = 4/10।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Check every step cleanly (`Copi Ch. 14`): Draw 1 White probability = **4/10**. Because Draw 1 is **NOT replaced**, Draw 2 faces only **3 remaining Whites out of 9 remaining marbles**: P(W₂ | W₁) = 3/9. Dependent Conjunction multiplies 4/10 × 3/9 = 12/90 = 2/15 (`~13.3%`, NOT `16%`!).',
        teachingTakeaway:
          '**Without Replacement Check:** Shrink BOTH numerator (`if same target color`) AND denominator (`10 → 9`) on the second fraction before multiplying!',
        explanationHi:
          'पहली बार सफेद निकलने की संभावना `4/10` है। चूंकि पहला कंचा वापस नहीं रखा गया, इसलिए दूसरी बार बचे हुए `9` कंचों में से केवल `3` सफेद बचे (`3/9`)। दोनों के होने की संभावना गुणा से निकलेगी: `4/10 × 3/9 = 12/90 = 2/15`।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed "Without Replacement"',
            whyTempting:
              'Calculated *with replacement* (`16/100`)!',
            refutation:
              'Always adjust conditional pool (`4/10 → 3/9`) unless returned cleanly!',
          },
          1: {
            trapName: 'Addition-for-AND Slip',
            whyTempting:
              'Added instead of multiplying joint conjunction!',
            refutation:
              '**"Both White"** (AND) demands multiplication (`giving smaller joint odds`), never addition!',
          },
          3: {
            trapName: 'Single-Draw Confuse',
            whyTempting:
              'Calculated purely Draw 1.',
            refutation:
              'Ignored second draw completely.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'General Disjunction Rule (`Overlapping Events`, Copi Ch. 14)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'Suppose from a standard **52-card deck** (`4 Queens, 13 Hearts`), you draw a single card cleanly. What is the probability of drawing a **Queen OR a Heart**?',
        stemHi: 'ताश की एक सामान्य **52 पत्तों की गड्डी (`4 Queens`, `13 Hearts`)** में से एक पत्ता निकालने पर **Queen या Heart** आने की क्या संभावना है?',
        options: [
          '4/52 + 13/52 = 17/52 (`forgetting overlap`).',
          '4/52 × 13/52 = 1/52 (`probability of Queen of Hearts only`).',
          '17/52 + 1/52 = 18/52.',
          '4/52 + 13/52 - 1/52 = 16/52 = 4/13 (`subtracting Queen of Hearts once via General Disjunction`).',
        ],
        optionsHi: [
          '4/52 + 13/52 = 17/52 (दोहरे पत्ते को घटाना भूलकर)।',
          '4/52 × 13/52 = 1/52 (केवल Queen of Hearts की संभावना)।',
          '17/52 + 1/52 = 18/52।',
          '4/52 + 13/52 - 1/52 = 16/52 = 4/13 (**General Disjunction** के तहत Queen of Hearts को एक बार घटाकर)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Classic **General Disjunction Rule (`Copi Ch. 14`)**: Are `"Queen"` and `"Heart"` mutually exclusive? **NO!** Because the **Queen of Hearts (`1/52`)** belongs to *both*, simply adding 4/52 + 13/52 double-counts that single card! Subtracting the intersection once gives 4/52 + 13/52 - 1/52 = 16/52 = 4/13.',
        teachingTakeaway:
          '**No Double-Counting:** `P(A ∨ B) = P(A) + P(B) - P(A ∧ B)` whenever two sets can share an overlapping card or outcome!',
        explanationHi:
          '`Queen` और `Heart` आपस में `mutually exclusive` नहीं हैं क्योंकि `Queen of Hearts` (`1/52`) दोनों समूहों में गिनी जाती है। इसलिए **General Disjunction Rule** `P(A ∨ B) = P(A) + P(B) - P(A ∧ B)` से उस एक ओवरलैप को एक बार घटाने पर सही जवाब `16/52 = 4/13` आता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Double-Count Error',
            whyTempting:
              'Most frequent disjunction error!',
            refutation:
              'Counted the **Queen of Hearts** twice (`leaving 17 cards instead of actual 16`).',
          },
          1: {
            trapName: 'AND vs. OR Swap',
            whyTempting:
              'Multiplied instead of applying disjunction.',
            refutation:
              '1/52 computes **"Queen AND Heart"** (`solely Queen of Hearts`), NOT **"OR"**!',
          },
          2: {
            trapName: 'Sign-Flip Error',
            whyTempting:
              '*Added* overlap instead of subtracting!',
            refutation:
              'Adding `1/52` triple-counts the Queen of Hearts!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Negation & "At Least One" Shortcut (`Copi Ch. 14`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'If you roll a fair six-sided die **twice independently**, what is the exact probability of getting **AT LEAST ONE `6`**?',
        stemHi: 'अगर आप एक साफ छह-पहलू वाले पासे को **दो बार स्वतंत्र रूप से** फेंकते हैं, तो **कम से कम एक बार `6`** आने की सटीक संभावना क्या है?',
        options: [
          '1 - (5/6 × 5/6) = 1 - 25/36 = 11/36 (`also equal to 1/6 + 1/6 - 1/36`).',
          '1/6 + 1/6 = 12/36 = 1/3 (`ignoring double-six overlap`).',
          '1/6 × 1/6 = 1/36 (`both sixes`).',
          '25/36.',
        ],
        optionsHi: [
          '1 - (5/6 × 5/6) = 1 - 25/36 = 11/36 (जो 1/6 + 1/6 - 1/36 के भी बराबर है)।',
          '1/6 + 1/6 = 12/36 = 1/3 (दोनों बार 6 आने के ओवरलैप को भूलकर)।',
          '1/6 × 1/6 = 1/36 (दोनों बार 6 आना)।',
          'केवल 25/36।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Check BOTH matching ways cleanly (`Copi Ch. 14`)! *(1) Complement Rule:* **"At least one 6"** = NOT **"Zero 6s both times"** ⇒ 1 - (5/6 × 5/6) = 1 - 25/36 = 11/36! *(2) General Disjunction check:* 1/6 + 1/6 - (1/6 × 1/6) = 12/36 - 1/36 = 11/36! Notice 1/3 (`12/36`) double-counts rolling snake-eyes `(6, 6)`!',
        teachingTakeaway:
          '**At-Least-One Shortcut:** Compute `1 - P(Zero hits every round)`—never forget `(6,6)` overlap makes two rolls **`11/36`**, NOT `12/36`!',
        explanationHi:
          '’कम से कम एक 6’ निकालने का सबसे आसान रास्ता **Complement Rule** है: `1 - P(एक भी 6 न आना)`। एक भी `6` न आने की संभावना `5/6 × 5/6 = 25/36` है, इसलिए `1 - 25/36 = 11/36`—वरना सीधे जोड़ने पर `(6,6)` दो बार गिनने की गलती होकर `12/36` आ जाएगा।',
        distractorAnalysis: {
          1: {
            trapName: 'Missed (6,6) Overlap',
            whyTempting:
              'Adds `1/6 + 1/6 = 1/3` carelessly!',
            refutation:
              'Would predict *100% guarantee* of a 6 in 6 rolls (`6 × 1/6 = 1` — clearly false since (5/6)⁶ ≈ 33.5\% misses every roll!).',
          },
          2: {
            trapName: 'Both-Sixes Conjunction',
            whyTempting:
              'Computed P(BOTH 6) instead of P(AT LEAST ONE 6).',
            refutation:
              '`1/36` requires *both* dice showing 6.',
          },
          3: {
            trapName: 'Complement Forgetfulness',
            whyTempting:
              'Computed P(ZERO 6s) and stopped before subtracting from 1!',
            refutation:
              '`25/36` is probability of getting **no 6 at all**.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Gambler’s Fallacy on Independent Coins (`Copi Ch. 14`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'After a verified **fair coin** lands **Heads 7 times straight**, a bettor rushes all-in on **Tails for Flip #8**, shouting *"The Law of Averages guarantees Tails MUST catch up right now!"* Why does **Copi & Cohen’s Probability Calculus (`Ch. 14`)** expose this as the **Gambler’s Fallacy**?',
        stemHi: 'एक जांचे हुए **निष्पक्ष सिक्के** पर लगातार **7 बार Heads** आने के बाद एक जुआरी **8वें उछाल पर Tails** पर सारा पैसा लगा देता है और कहता है, *"औसत का नियम (`Law of Averages`) पक्का करता है कि अब Tails बराबर करने आएगा ही!"* **Copi & Cohen (`Ch. 14`)** इसे **Gambler’s Fallacy** क्यों कहते हैं?',
        options: [
          'Because coins secretly wear out on the Heads face after 5 flips.',
          'Because Flip #8 genuinely becomes **99% Tails** automatically to balance history.',
          'Because each toss of a fair coin is strictly **independent** (`metal coins possess zero memory of past outcomes`): **Flip #8 stays exact P(Tails) = 0.5** (`large-number equilibrium dilutes early streaks over millions of flips rather than magically tilting the next coin!`).',
          'Because Tails becomes **0%** likely once 7 Heads occur.',
        ],
        optionsHi: [
          'क्योंकि 5 बार उछालने के बाद सिक्के का Heads वाला हिस्सा चुपके से घिस जाता है।',
          'क्योंकि पुराना हिसाब बराबर करने के लिए 8वें उछाल में सच में 99% Tails आता है।',
          'क्योंकि निष्पक्ष सिक्के का हर उछाल पूरी तरह **independent** होता है (धातु के सिक्के को पिछला नतीजा याद नहीं रहता): **8वें उछाल में भी `P(Tails) = 0.5` ही रहेगा** (`Law of Large Numbers` लाखों उछालों में शुरुआती फर्क को हल्का करता है, न कि अगले सिक्के को मोड़ता है)।',
          'क्योंकि 7 बार Heads आने के बाद Tails आने की संभावना 0% हो जाती है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Beautiful **Ch. 14 clarification**: the *Law of Large Numbers* says **relative proportion** (`Heads ÷ Total`) approaches 0.5 as N → ∞ via *dilution* (`adding millions of 50/50 tosses swamps an initial +7 gap`!), **NEVER** by forcing Flip #8 above 0.50! Independence means P(T₈ | H₁...H₇) = P(T₈) = 0.5.',
        teachingTakeaway:
          '**Coins Have Zero Memory:** Law of Large Numbers works by **long-run dilution**, NEVER magical cosmic balancing on Flip #8 (P = 0.50)!',
        explanationHi:
          'यह `Ch. 14` की बहुत सुंदर बात है: *Law of Large Numbers* का मतलब यह नहीं कि अगला सिक्का पुरानी कसर पूरी करेगा, बल्कि लाखों `50/50` उछाल जुड़ने से शुरुआती `+7` का अंतर खुद-ब-खुद नगण्य (`dilute`) हो जाता है। सिक्के की कोई याददाश्त नहीं होती, इसलिए 8वीं बार भी संभावना `0.50` ही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Physical Myth',
            whyTempting:
              'Random.',
            refutation:
              'Problem specifies verified fair coin.',
          },
          1: {
            trapName: 'Committed Gambler’s Fallacy',
            whyTempting:
              'Verbatim mistake of the bettor!',
            refutation:
              'Independent trials maintain constant 0.50 odds always.',
          },
          3: {
            trapName: 'Hot-Hand Exaggeration',
            whyTempting:
              'Swings opposite way.',
            refutation:
              'Verified fair coin keeps 0.50 Heads / 0.50 Tails strictly.',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Expected Value Calculation (`Copi Ch. 14`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'A carnival spinner has **4 equally likely sections**: landing on **Gold (`1/4`) pays ₹200 gross (`ticket cost was ₹60`)**; landing on **Silver (`1/4`) pays ₹40 gross (`refunding part of ticket`)**; landing on either **Gray section (`2/4`) pays ₹0**. What is the **Net Expected Value (`EV`)** of playing one spin?',
        stemHi: 'एक मेले के चरखे में **4 बराबर हिस्से** हैं: **Gold (`1/4`) आने पर कुल ₹200 मिलते हैं (`टिकट ₹60 का था`)**; **Silver (`1/4`) आने पर कुल ₹40 मिलते हैं**; और किसी भी **Gray हिस्से (`2/4`) पर ₹0** मिलते हैं। एक बार खेलने का **Net Expected Value (`EV`)** क्या है?',
        options: [
          '+₹20 per spin (`favorable profit for player`).',
          '+₹60 per spin (`break-even`).',
          '+₹240 per spin.',
          '**0 (`exactly break-even / "fair game"`)**: Gross return = 1/4(200) + 1/4(40) + 2/4(0) = 50 + 10 = ₹60; subtracting the ₹60 ticket cost yields **Net `EV` = ₹0**!',
        ],
        optionsHi: [
          '+₹20 प्रति खेल (खिलाड़ी के लिए पक्का मुनाफा)।',
          '+₹60 प्रति खेल (ना फायदा ना नुकसान)।',
          '+₹240 प्रति खेल।',
          '**₹0 (बिल्कुल बराबर / `’fair game’`)**: कुल वापसी = `1/4(200) + 1/4(40) + 2/4(0) = 50 + 10 = ₹60`; इसमें से ₹60 की टिकट घटाने पर **Net `EV` = ₹0**!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Verify cleanly via **both methods (`Copi Ch. 14`)**: *(1) Gross minus Cost:* (0.25 × 200) + (0.25 × 40) + (0.50 × 0) = 50 + 10 = ₹60, minus ₹60 ticket = **₹0**. *(2) Net Cash Directly:* (0.25 × +140) + (0.25 × -20) + (0.50 × -60) = +35 - 5 - 30 = ₹0! Thus mathematically it is an exact **fair break-even game**!',
        teachingTakeaway:
          '**EV Consistency Check:** `Gross Expected Prize − Ticket Cost` ALWAYS equals `Direct Weighted Net Profit/Loss` (50+10-60 = +35-5-30 = ₹0)!',
        explanationHi:
          'इसे दोनों तरीकों से जांच सकते हैं (`Copi Ch. 14`): औसत इनाम `50 + 10 + 0 = ₹60` मिला और टिकट भी `₹60` का था, तो शुद्ध लाभ `60 - 60 = ₹0`। या सीधे शुद्ध नकद जोड़ें: `(0.25 × +140) + (0.25 × -20) + (0.50 × -60) = +35 - 5 - 30 = ₹0`।',
        distractorAnalysis: {
          0: {
            trapName: 'Arithmetic Slip',
            whyTempting:
              'Estimated Silver or ticket cost wrong.',
            refutation:
              '1/4(200)+1/4(40) = 60, equal exactly to the ₹60 entry fee!',
          },
          1: {
            trapName: 'Forgot to Subtract Entry Cost!',
            whyTempting:
              'Classic EV pitfall (`stopping at ₹60 gross prize`)!',
            refutation:
              '₹60 is **Gross Return**—subtracting the **₹60 ticket cost** leaves **₹0 Net Expected Value**!',
          },
          2: {
            trapName: 'Summed Unweighted Prizes',
            whyTempting:
              'Forgot probabilities altogether (200+40=240).',
            refutation:
              'Each outcome must be multiplied by its probability (`1/4` and `1/4`)!',
          },
        },
      },
      {
        id: 'u2_q7',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Negative EV: Why House Fire Insurance Differs From Lotteries (`Copi Ch. 14`)',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'Both state lotteries and private home-fire insurance carry **negative mathematical Expected Value** (`paying back less aggregate cash than premiums/tickets collected`). Why do **Copi & Cohen (`Ch. 14`)** consider buying fire insurance **rational** while buying negative-EV lottery investments is generally mathematically unwise?',
        stemHi: 'सरकारी लॉटरी और घर की आग का निजी बीमा—दोनों का गणितीय **Expected Value नेगेटिव** होता है (मतलब कुल मिलाकर प्रीमियम/टिकट से कम पैसा वापस मिलता है)। फिर भी **Copi & Cohen (`Ch. 14`)** आग का बीमा खरीदना **rational** और लॉटरी में निवेश करना गलत क्यों मानते हैं?',
        options: [
          'Because of **asymmetric catastrophic utility**: paying a tiny predictable annual insurance fee eliminates **financially fatal un-absorbable ruin** (`burning an ₹80L home`), whereas risking rent money on negative-EV lotteries erodes wealth predictably with vanishingly slim payoff.',
          'Because fire insurance always pays 100% positive cash profits back to every policyholder yearly.',
          'Because lottery probabilities never add cleanly up to 1.0.',
          'Because casinos automatically reimburse losing players via Expected Value laws.',
        ],
        optionsHi: [
          'क्योंकि यहाँ **asymmetric catastrophic utility** काम करती है: छोटा-सा सालाना बीमा प्रीमियम देकर हम **पूरी आर्थिक तबाही (`₹80 लाख का घर जलना`)** से बच जाते हैं, जबकि नेगेटिव-EV लॉटरी में किराए के पैसे फूँकने से धीरे-धीरे संपत्ति घटती है और जीतने की उम्मीद न के बराबर होती है।',
          'क्योंकि आग का बीमा हर पॉलिसीधारक को हर साल 100% मुनाफा वापस देता है।',
          'क्योंकि लॉटरी की संभावनाएं जोड़ने पर कभी 1.0 के बराबर नहीं आतीं।',
          'क्योंकि कैसीनो हारने वाले खिलाड़ियों को Expected Value के नियम से पैसे लौटा देते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Deep **Ch. 14 wisdom**: straight linear rupee `EV` evaluates tiny bets accurately (`avoiding overpriced gadget warranties you easily afford replacing`), **yet breaks down near total survival ruin (`insurance`)**! Paying a comfortable ₹3,000 protects against losing a whole unreplaceable home (`diminishing marginal utility of wealth`), making asymmetric **ruin-protection** completely rational!',
        teachingTakeaway:
          '**Insurance vs. Gamblers:** **Diminishing Marginal Utility** justifies **negative-EV insurance against *catastrophic ruin***, yet never justifies habitual negative-EV gambling or trivial extended warranties!',
        explanationHi:
          'सीधा रुपये वाला `EV` छोटे दांव (जैसे सस्ते फोन की महँगी वारंटी से बचने) के लिए ठीक है, लेकिन जब बात पूरी बर्बादी से बचने की हो तो `Diminishing Marginal Utility` लागू होती है। छोटे से नुकसान (`प्रीमियम`) के बदले बहुत बड़ी अनिश्चित तबाही टालना बिल्कुल समझदारी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Profit Error',
            whyTempting:
              'Misunderstands pooling.',
            refutation:
              'Most homeowners never burn down (`losing annual premium cleanly` — paying the company’s overhead), yet gladly buy peace against total ruin!',
          },
          2: {
            trapName: 'Math Invention',
            whyTempting:
              'Silly.',
            refutation:
              'Lottery probabilities sum cleanly to 1.0.',
          },
          3: {
            trapName: 'Casino Fantasy',
            whyTempting:
              'Opposite reality.',
            refutation:
              'Casinos exist specifically on strict negative-EV player odds!',
          },
        },
      },
      {
        id: 'u2_q8',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 2 Complete Audit: Independence, Mutual Exclusivity & Calculus',
        sourceAnchor: 'Copi & Cohen, Introduction to Logic (Ch. 14)',
        stem: 'Assess three rigorous probability truths from **Copi & Cohen Chapter 14**:\n(I) Two possible outcomes (P(A) > 0, P(B) > 0) that are **Mutually Exclusive** (`cannot occur together`, so P(A ∧ B) = 0) are **strongly DEPENDENT**—never independent (`since knowing A occurred instantaneously forces B’s odds down to 0`!).\n(II) If two independent events hold P(A) = 0.5 and P(B) = 0.5, then P(A ∨ B) = 1.0.\n(III) Using the **Principle of Indifference** indiscriminately on crooked asymmetric probabilities (`"either aliens exist or they don’t = 50%"`) abuses Classical *A Priori* probability.\nWhich statements are valid?',
        stemHi: '**Copi & Cohen Chapter 14** से जुड़े इन तीन सटीक probability कथनों को जांचें:\n(I) दो संभव घटनाएं (`P(A) > 0, P(B) > 0`) जो **Mutually Exclusive** हों (`एक साथ नहीं हो सकतीं`, यानी `P(A ∧ B) = 0`), वे हमेशा **पूरी तरह DEPENDENT** होती हैं—कभी independent नहीं (क्योंकि `A` के होते ही `B` की संभावना तुरंत `0` हो जाती है!)।\n(II) अगर दो स्वतंत्र घटनाओं में `P(A) = 0.5` और `P(B) = 0.5` हो, तो `P(A ∨ B) = 1.0` होगा।\n(III) बेईमान या असमान मामलों (`"या तो एलियंस हैं या नहीं = 50%"`) पर बिना सोचे-समझे **Principle of Indifference** लगाना Classical *A Priori* probability का दुरुपयोग है।\nइनमें से कौन से कथन सही हैं?',
        options: [
          '(I) only',
          '(I) and (III) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (I) और (III)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) and (III) state crystal-clear **Ch. 14 mastery** (`Mutually Exclusive >0 events are mathematically maximally dependent, NEVER independent; naive 50/50 guessing abuses Classical Indifference`). Statement (II) fails cleanly on the **General Disjunction overlap**: P(A ∨ B) = 0.5 + 0.5 - (0.5 × 0.5) = 0.75, NOT `1.0` (`double-counting coin-toss pairs`!).',
        teachingTakeaway:
          '**Ch. 14 Acid Test:** `Mutually Exclusive` (P(A∧ B)=0) ≠ `Independent` (P(A∧ B)=P(A)P(B)); `0.5 OR 0.5` independent = **0.75**!',
        explanationHi:
          '(I) और (III) बिल्कुल सही हैं: शून्य से बड़ी `Mutually Exclusive` घटनाएं अधिकतम `dependent` होती हैं, और बिना समरूपता के `50/50` मान लेना *Principle of Indifference* की गलती है। कथन (II) गलत है क्योंकि स्वतंत्र घटनाओं के लिए `0.5 + 0.5 - (0.5 × 0.5) = 0.75` आता है, न कि `1.0`!',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Indifference Check',
            whyTempting:
              'Verified Exclusive/Dependent nuance nicely.',
            refutation:
              '(III) accurately catches classic abuse of Laplace’s Principle of Indifference.',
          },
          2: {
            trapName: 'Added Independent Odds Blindly in (II)',
            whyTempting:
              'Saw `0.5 + 0.5 = 1.0` immediately!',
            refutation:
              'Classic **Disjunction Trap**: **Two fair coins (`Heads 1 OR Heads 2`)** yield 0.75 (`Tails–Tails happens 25% of the time`), NOT `1.0`!',
          },
          3: {
            trapName: 'Included False Addition in (II)',
            whyTempting:
              'Confused independent coin flips with one single coin (`Heads OR Tails = 1.0`).',
            refutation:
              'Only **mutually exclusive** outcomes skip subtracting P(A ∧ B)!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Language Disputes & Informal Fallacies (Copi & Cohen Chs. 2–3)',
        instruction: 'Match each Copi & Cohen language concept or fallacy accurately with its diagnostic key.',
        instructionHi:
          'Copi & Cohen की हर भाषाई अवधारणा या fallacy को उसकी पहचान से मिलाएं।',
        columnAHeader: 'Term / Fallacy',
        columnBHeader: 'Diagnostic Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Agreement in Belief + Attitude Clash',
            right: 'Both speakers accept identical empirical statistics yet split sharply over policy priorities',
            rationale: 'Cannot be settled solely by printing more charts; requires ethical value persuasion.',
            rationaleHi:
              'जब दोनों पक्ष एक ही तथ्य और आंकड़े मानते हों लेकिन नीति या मूल्यों पर भिड़ें (`Agreement in Belief + Attitude Clash`), तो सिर्फ और चार्ट छापने से विवाद नहीं सुलझता।',
          },
          {
            id: 'p2',
            left: 'Equivocation vs. Amphiboly',
            right: 'Shifting dictionary meanings of one word versus grammatical syntax creating structural ambiguity',
            rationale: 'Two primary ambiguity traps distinguishing wordplay from Croesus-style sentences.',
            rationaleHi:
              'एक शब्द के दो मतलब बदलना `Equivocation` है, और वाक्य के व्याकरण से दोहरा अर्थ निकलना (`Croesus` जैसा) `Amphiboly` कहलाता है।',
          },
          {
            id: 'p3',
            left: 'Composition vs. Division',
            right: 'Confusing distributive traits of individual parts with collective properties of organized wholes',
            rationale: 'Fails unless attributes inherit homogeneously regardless of scale and structure.',
            rationaleHi:
              'अकेले हिस्सों और पूरे समूह के गुणों को मिलाना `Composition` या `Division` है—यह तभी सही होता है जब गुण बिना संरचना बदले एक जैसा (`homogeneous`) रहे।',
          },
          {
            id: 'p4',
            left: 'Complex Question & Ad Hominem Tu Quoque',
            right: 'Sneaking unproven guilt inside yes/no framing versus deflecting proof via speaker hypocrisy',
            rationale: 'Fallacies of Relevance solved by dividing questions and checking premise validity.',
            rationaleHi:
              '’क्या तुमने चोरी छोड़ी?’ जैसा `Complex Question` और ’तुम भी तो करते हो!’ वाला `Tu Quoque`—दोनों सवाल तोड़कर और सबूत अलग रखकर सुलझाए जाते हैं।',
          },
          {
            id: 'p5',
            left: 'Ignoratio Elenchi (Irrelevant Conclusion)',
            right: 'Proving a separate sympathetic claim strongly while falsely claiming it proves the bill at issue',
            rationale: 'Premises carry genuine weight on the wrong target while missing the exact conclusion.',
            rationaleHi:
              'असली विवादित निष्कर्ष छोड़कर किसी दूसरी अच्छी लगने वाली बात को साबित कर देना `Ignoratio Elenchi` (`Irrelevant Conclusion`) है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Probability Theories, Calculus & Expected Value (Copi Ch. 14)',
        instruction: 'Match each Unit 2 rule or paradox cleanly with its exact mathematical characterization.',
        instructionHi:
          'Unit 2 के हर गणितीय नियम या विरोधाभास को उसकी सटीक परिभाषा से मिलाएं।',
        columnAHeader: 'Rule / Concept',
        columnBHeader: 'Mathematical & Epistemic Meaning',
        pairs: [
          {
            id: 'p1',
            left: 'Dependent Conjunction (Without Replacement)',
            right: 'Multiplies first draw odds by conditional updated second-draw odds after shrinking sample pool',
            rationale: 'Ensures both numerator and denominator reflect the unreturned previous item.',
            rationaleHi:
              'बिना वापस रखे (`Dependent Conjunction`) में दूसरे ड्रॉ की संभावना बदल जाती है क्योंकि कुल संख्या और लक्ष्य दोनों घट सकते हैं।',
          },
          {
            id: 'p2',
            left: 'General Disjunction Formula',
            right: 'Adds individual probabilities and subtracts joint overlap once to eliminate double-counting',
            rationale: 'Prevents miscounting cards like Queen of Hearts or twin coin Heads.',
            rationaleHi:
              '`General Disjunction Formula` में दोनों संभावनाएं जोड़कर एक बार ओवरलैप (`P(A ∧ B)`) घटाते हैं ताकि `Queen of Hearts` जैसी गिनती दो बार न हो।',
          },
          {
            id: 'p3',
            left: 'Complement Rule for At Least One',
            right: 'Subtracts the probability of zero hits across all trials from total certainty 1.0',
            rationale: 'Yields clean exact odds (1 - (5/6)^n) far faster than tangled manual union sums.',
            rationaleHi:
              'कम से कम एक सफलता निकालने का तेज़ तरीका `Complement Rule` है, जहाँ `1.0` में से सभी प्रयासों में असफल रहने की संभावना घटा देते हैं।',
          },
          {
            id: 'p4',
            left: 'Gambler’s Fallacy',
            right: 'Expects independent fair coin flips to switch toward Tails simply to average out prior streaks',
            rationale: 'Forgets the Law of Large Numbers operates by long-run dilution rather than memory.',
            rationaleHi:
              'पिछली हार-जीत देखकर यह उम्मीद लगाना कि अगला स्वतंत्र सिक्का हिसाब बराबर करेगा `Gambler’s Fallacy` है—सिक्कों में कोई याददाश्त नहीं होती।',
          },
          {
            id: 'p5',
            left: 'Rational Negative-EV Insurance',
            right: 'Accepts minor predictable net cost strictly to shield against financially fatal catastrophic ruin',
            rationale: 'Distinguishes asymmetric house-fire protection from trivial gadget warranties or lotteries.',
            rationaleHi:
              'नेगेटिव `EV` के बावजूद मामूली प्रीमियम देकर घर जलने जैसी बड़ी बर्बादी टालना समझदारी है, जो सस्ते सामान की वारंटी या लॉटरी से अलग है।',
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
          'Explain **Copi & Cohen’s (Ch. 2)** distinction between **Disagreement in Belief**, **Disagreement in Attitude**, and **Merely Verbal Disputes**, showing how each type must be resolved.',
        questionHi:
          '**Copi & Cohen (`Ch. 2`)** के अनुसार **Disagreement in Belief**, **Disagreement in Attitude**, और **Merely Verbal Disputes** के बीच फर्क समझाएं और दिखाएं कि हर एक को कैसे सुलझाया जाता है।',
        keyTermsToInclude: [
          'Informative vs. Expressive/Directive',
          'Disagreement in Belief (factual evidence)',
          'Disagreement in Attitude (persuasion / values)',
          'Agreement in Belief + Disagreement in Attitude case',
          'Merely Verbal Dispute (defining ambiguous words)',
        ],
        answerOutline: [
          'Define **Belief Disagreement** (`factual truth claim`) vs. **Attitude Disagreement** (`evaluative preference pro/con`).',
          'Illustrate **Agreement in Belief + Disagreement in Attitude** (`shared climate facts yet conflicting economic policy goals`) to prove why extra empirical charts fail here—requiring **value persuasion** instead of raw numbers.',
          'Contrast **Merely Verbal Disputes** (`e.g. "Did the unheard falling tree make a sound?"` — vanishing once ambiguous words split cleanly into acoustic waves vs. heard sensation).',
        ],
        modelAnswer:
          'In Chapter 2 of *Introduction to Logic*, **Copi & Cohen** clarify everyday arguments by mapping disputes along **two independent axes**: **Belief** (`factual disagreement over what IS the case`) and **Attitude** (`evaluative approval/opposition favoring what OUGHT to be done`).\n\n1. **Disagreement in Belief (`with Shared Attitude`):** Two citizens both want zero urban smog (*shared attitude*), yet disagree factually over whether metro rails cut carbon faster than electric buses (*belief*)—resolved decisively by **gathering empirical data and statistics**.\n2. **Agreement in Belief + Disagreement in Attitude:** Crucially, opponents frequently agree 100% on empirical facts (`e.g. "this mine clears 500 forest acres and employs 400 families"`) while clashing fiercely on values (`forest preservation vs. short-term jobs`). Repeating identical factual charts settles nothing here; dialogue requires **persuasive engagement with moral values**.\n3. **Merely Verbal Disputes:** Finally, where disagreement rests purely on shifting ambiguous terminology (*"Did an unheard falling tree in an empty jungle produce sound?"* — shifting `"sound"` between air-pressure vibrations vs. conscious hearing), **defining both senses clearly dissolves the entire fake clash instantaneously**.',
        simpleAnswerHi:
          'Copi और Cohen विवादों को दो अलग धुरियों पर रखते हैं: **Belief** (तथ्य क्या है) और **Attitude** (क्या होना चाहिए—पसंद/नापसंद)। अगर दो लोग लक्ष्य पर सहमत हैं पर तथ्यों पर लड़ें (`Disagreement in Belief`), तो वह अनुभवजन्य सबूतों से हल होता है; वहीं जब तथ्य एक हों पर मूल्य टकराएं (`Agreement in Belief + Disagreement in Attitude`, जैसे पर्यावरण बनाम उद्योग), तो आंकड़ों के बजाय नैतिक संवाद चाहिए। इनके अलावा **Merely Verbal Dispute** केवल किसी एक शब्द के दो अलग मतलब समझने से पैदा होता है (जैसे ’जंगल में गिरा पेड़ आवाज़ करता है या नहीं’), जो शब्द की परिभाषा साफ करते ही तुरंत खत्म हो जाता है। परीक्षा में तीनों के साफ उदाहरण लिखने पर पूरे अंक मिलते हैं।',
        examinerNote:
          'Credit clear illustration of **all three cases** (`Belief, Attitude despite shared Belief, and Merely Verbal ambiguity cure`).',
        sourceAnchor: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 2)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Contrast **Equivocation vs. Amphiboly** and **Composition vs. Division** (`Copi & Cohen Ch. 3`), explaining **which part–whole deductions remain valid** and why **`every` / `all` collective shifts** deceive everyday economic and social arguments.',
        questionHi:
          '**Equivocation बनाम Amphiboly** और **Composition बनाम Division** (`Copi & Cohen Ch. 3`) की तुलना करें, और समझाएं कि **कौन से part–whole अनुमान सही रहते हैं** और **`every` / `all` का सामूहिक बदलाव** आर्थिक व सामाजिक बहसों को कैसे भटकाता है।',
        keyTermsToInclude: [
          'Equivocation (lexical word sense shift)',
          'Amphiboly (syntactic grammar ambiguity)',
          'Composition (Parts/Distributive → Whole/Collective)',
          'Division (Whole/Collective → Parts/Distributive)',
          'Homogeneous additive vs. Emergent structural traits',
        ],
        answerOutline: [
          'Distinguish **Equivocation** (`one word flipping dictionary definitions mid-proof: "man", "end", "large"`) cleanly from **Amphiboly** (`double grammar structure: Croesus oracle / dangling modifiers`).',
          'Define **Composition** (`moving illicitly from part properties / *distributive* members to organized whole / *collective* group`) and **Division** (`reversing downward from whole/collective to parts/individuals`).',
          'Specify the **valid boundary**: **homogeneous material/color properties (`"every brick is red → wall is red"`)** transfer legitimately without Composition fallacy, whereas scale, weight, wealth (`paradox of thrift`), or scarce zero-sum prizes fail fatally across collective summation!',
        ],
        modelAnswer:
          'Chapter 3 of **Copi & Cohen** exposes how **Fallacies of Ambiguity** hide invalid leaps beneath identical spelling or neat grammar.\n\n**1. Equivocation vs. Amphiboly:** Both abuse multiple meanings yet stem from distinct linguistic sources. **Equivocation** pivots secretly upon **two lexical dictionary senses of a single term** (`"Only man [Homo sapiens] is rational; no woman is a man [male]; therefore no woman is rational!"`, or shifting relative adjectives like `"a huge flea"`). **Amphiboly**, conversely, arises from **ambiguous sentence grammar** (`e.g. "I photographed the thief wearing sunglasses"` or the Croesus oracle *"You will destroy a mighty empire"*—whose?!), leaving syntactic scope indeterminate.\n\n**2. Composition & Division (`Distributive` ↔ `Collective` Shifts):** **Composition** slides illegitimately from **isolated parts (or distributive members)** onto the **structured whole (or collective total)**—e.g. claiming because *each star striker plays brilliantly*, their uncoordinated roster automatically plays winning team football; or claiming because *each individual runner can break the tape first* (`distributively true`), *every runner can simultaneously win first place (`collectively impossible!`)*! **Division** commits the opposite fallacy (`claiming wealthy DU university means every freshman personally owns millions`).\n\n**3. When Part–Whole Moves Hold Validly:** Crucially, Copi & Cohen guard against mechanical over-flagging: **homogeneous additive traits** like color or chemical purity (*"Every brick in this wall is red → the wall is red"*) transfer cleanly *without* fallacy; invalidity enters strictly where **organization, emergence, or collective scale transformations** intervene.',
        simpleAnswerHi:
          'दोनों ही **Ambiguity fallacies** हैं, पर **Equivocation** एक ही शब्द के दो dictionary अर्थों के बीच फिसलता है (`"man"` या `"end"`), जबकि **Amphiboly** पूरे वाक्य की ढीली व्याकरण से दोहरा अर्थ बनाती है (`जैसे Croesus की भविष्यवाणी`)। इसी तरह **Composition** में हिस्सों (`distributive`) से पूरे समूह (`collective`) पर गलत छलांग लगाई जाती है, और **Division** में समूह से हिस्से पर—जैसे ’हर नागरिक कम खर्च करता है’ से ’पूरा देश कम खर्च करता है’ मान लेना। ध्यान रहे कि एकसमान भौतिक गुण (`’हर ईंट लाल है → पूरी दीवार लाल है’`) सही रूप से आगे बढ़ते हैं, जबकि वज़न, कीमत या सामूहिक असर (`paradox of thrift`) नहीं। इसलिए परीक्षा में `distributive vs. collective` बदलाव और `red wall` वाला वैध अपवाद साफ लिखें।',
        examinerNote:
          'Make sure both the **Distributive vs. Collective shift** and the **valid homogeneous-trait contrast (`red wall`)** appear crisply.',
        sourceAnchor: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 3)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish the **Three Conceptions of Probability** in **Copi & Cohen (`Ch. 14`)**, explaining the major weakness of each AND why **Mutually Exclusive events** (`P > 0`) are **never Independent**.',
        questionHi:
          '**Copi & Cohen (`Ch. 14`)** में बताई गई **Probability की तीन अवधारणाओं** में फर्क करें, हर एक की मुख्य कमज़ोरी बताएं, और साबित करें कि **Mutually Exclusive घटनाएं (`P > 0`) कभी Independent क्यों नहीं होतीं**।',
        keyTermsToInclude: [
          'Classical A Priori (Equipossibility & Indifference circularity)',
          'Relative Frequency (Empirical long-run vs. Single-Case problem)',
          'Subjective / Personalist Credence (Dutch Book coherence)',
          'Mutually Exclusive [P(A and B) = 0] vs. Independent [P(A and B) = P(A)P(B)]',
        ],
        answerOutline: [
          'Define **A Priori** (`symmetric counts k/n`, limited by circular Indifference on asymmetric hazards), **Relative Frequency** (`observed long-run lim f/n`, weak on unique one-shot historical events), and **Subjective Credence** (`fair betting odds bound by coherence`).',
          'Prove mathematically why **Mutually Exclusive non-zero events (`P(A)>0, P(B)>0, P(A∧ B)=0`) cannot be Independent**: knowing A occurred instantly forces P(B | A) = 0 ≠ P(B)!',
        ],
        modelAnswer:
          'In **Chapter 14**, **Copi & Cohen** examine **three complementary concepts of probability**:\n1. **Classical *A Priori* Theory:** Computes favorable outcomes/equipossible outcomes from symmetry (`fair dice/cards`). **Flaw:** Relies circularly on `"equipossibility"` (*Principle of Indifference*), failing hopelessly on weighted dice or health risks.\n2. **Relative Frequency Theory:** Anchors probability empirically as long-run proportion observed over trials (`insurance tables`). **Flaw:** Struggles assigning clear sense to unique non-repeatable single trials (`tomorrow’s match`).\n3. **Subjective Theory:** Defines probability as calibrated rational degree of belief constrained against guaranteed betting loss (**Dutch Book coherence**), fitting unique forecasts seamlessly while still adhering to formal calculus rules.\n\n**Exclusive ≠ Independent Proof:** Many beginners confuse `"Mutually Exclusive"` (`P(A ∧ B) = 0`) with `"Independent"` (`P(A ∧ B) = P(A) · P(B)`). In fact, **any two possible (P>0) mutually exclusive events are maximally *DEPENDENT***: because A and B cannot co-occur, knowing A happened (`rolling 1 on a die`) immediately crashes P(B | A) down to **0**, whereas P(A)P(B) > 0!',
        simpleAnswerHi:
          '`Copi Ch. 14` में तीन अवधारणाएं हैं: (1) **Classical *A Priori*** समरूपता (`k/n`) पर टिकती है, पर बेईमान पासे या असली खतरों पर circular *Indifference* के कारण फेल होती है; (2) **Relative Frequency** बड़े वास्तविक आंकड़ों (`actuarial data`) को नापती है, पर अनोखी एक-बार की घटना पर अटकती है; (3) **Subjective** व्यक्तिगत सुसंगत भरोसे को नापती है, पर मनमानी नहीं चलती। रही बात `Mutually Exclusive` घटनाओं (`P(A) > 0, P(B) > 0`, साथ होने की संभावना `P(A ∧ B) = 0`) की, तो वे कभी **Independent** नहीं हो सकतीं क्योंकि `Independent` के लिए `P(A ∧ B) = P(A)P(B) > 0` होना ज़रूरी है—जबकि यहाँ `A` के होते ही `B` की संभावना गिरकर `0` हो जाती है। तीनों की कमज़ोरी और यह साफ समीकरण `0 ≠ P(A)P(B)` उत्तर में ज़रूर लिखें।',
        examinerNote:
          'Reward clean contrast across **all 3 theories + exact algebra proving Exclusive (=0) ≠ Independent (>0)**.',
        sourceAnchor: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Ch. 14)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Demonstrate how **Copi & Cohen’s informal logic (`Unit 1`, Chs. 2–3)** and **quantitative Probability Calculus + Expected Value (`Unit 2`, Ch. 14)** together form an integrated toolkit for **Everyday Reasoning**—walking cleanly through solved real-world examples of **dispute analysis, fallacy neutralization, conditional conjunction/disjunction, Gambler’s Fallacy correction, and Expected Value vs. insurance utility**.',
        questionHi:
          'दिखाएं कि कैसे **Copi & Cohen का informal logic (`Unit 1`, Chs. 2–3)** और **Probability Calculus + Expected Value (`Unit 2`, Ch. 14)** मिलकर **Everyday Reasoning** का एक संपूर्ण टूलकिट बनाते हैं—जिसमें **विवाद विश्लेषण, fallacy हटाना, conjunction/disjunction के हल किए सवाल, Gambler’s Fallacy, और Expected Value बनाम बीमा utility** शामिल हों।',
        keyTermsToInclude: [
          'Grammatical Form vs. Pragmatic Function & Emotive Neutrality',
          'Belief vs. Attitude vs. Merely Verbal Resolution',
          'Relevance & Ambiguity Fallacies (incl. Criminal Burden exception)',
          'Dependent Conjunction & Overlapping Disjunction',
          'Complement Shortcut [1 - P(none)] & Gambler’s Fallacy',
          'Expected Value vs. Marginal Utility of Ruin (Insurance vs. Lottery)',
        ],
        answerOutline: [
          '**Introduction**: Why everyday media, politics, medical advertising, and financial risk demand uniting **qualitative language hygiene (`Unit 1`)** with **quantitative probability rigor (`Unit 2`)**.',
          '**Stage 1 — Decoding Language & Disputes (`Ch. 2`)**: Strip emotive coloring (*"firm/obstinate"*), decouple Interrogative/Declarative grammar from Directive/Expressive functions, and route **Belief** disputes to empirical evidence (`Unit 2 stats!`) while addressing **Attitude** clashes cleanly through values and fixing **Merely Verbal** confusion.',
          '**Stage 2 — Filtering Fallacies Fairly (`Ch. 3`)**: Catch Relevance traps (`Complex Question, Tu Quoque, Post Hoc, Petitio Principii, Ignoratio Elenchi` — respecting criminal **Burden of Proof** vs. true *Ad Ignorantiam*) and Ambiguity traps (`Equivocation, Amphiboly, Accent quote-cropping, Composition/Division` respecting valid homogeneous traits).',
          '**Stage 3 — Quantitative Risk & Probability Calculus (`Ch. 14`)**: Walk step-by-step through solved concrete calculations: *(a)* Dependent deck draws (`4/52 × 3/51 = 1/221`); *(b)* Overlapping card disjunction (`Queen OR Heart = 4/52 + 13/52 - 1/52 = 4/13`); *(c)* Fair coin `At Least One` complement (`1 - (5/6)² = 11/36`) vs. **Gambler’s Fallacy**; and *(d)* Raffle **Net Expected Value** (`negative house edge`) contrasted cleanly with rational catastrophic **Insurance protection**.',
          '**Conclusion**: Effective everyday reasoning bridges verbal clarity, honest logic, and sober risk calibration.',
        ],
        modelAnswer:
          '**1. Why Words and Numbers Belong Together:** Real-life persuasion never hands citizens isolated formal equations; advertisers, politicians, lawyers, and news feeds wrap risky mathematical claims inside emotionally charged grammar and subtle fallacies! **DU SBC 2 (*Copi & Cohen, Chapters 2, 3, and 14*)** creates one seamless everyday-reasoning defense pairing **linguistic–fallacy diagnostics (`Unit 1`)** directly with **probability & Expected Value arithmetic (`Unit 2`)**.\n\n**2. Step I — Disarming Linguistic & Dispute Traps (`Ch. 2`):**\nEffective analysis starts before calculating anything by asking *what work utterances actually do*: *"Isn’t your street tax wasteful?!"* wears Interrogative grammar while acting **Expressively + Directively**. Stripping **Emotive Load** (`translating "pig-headed squandering" into neutral "proposed ₹2 Cr outlay"`) exposes **what kind of clash exists**:\n- **Disagreement in Belief:** Empirical dispute (`"Will traffic fall?"`) → handed straight to **Unit 2 relative-frequency data**!\n- **Disagreement in Attitude:** Evaluative dispute despite identical shared facts (`"Cut commute time vs. save heritage banyans"`) → addressed via transparent moral negotiation.\n- **Merely Verbal Clash:** Unpacked simply by separating equivocal word definitions.\n\n**3. Step II — Auditing Relevance & Ambiguity Without Over-Shooting (`Ch. 3`):**\nNext, disciplined reasoners check premises for **Relevance** and **Ambiguity** while honoring Copi & Cohen’s critical exceptions:\n- *Relevance Checks:* Reject **Complex Questions** (`splitting hidden presuppositions`), ***Ad Hominem Tu Quoque*** (`hypocrisy doesn’t invalidate facts`), **False Cause (*Post Hoc*)**, circular **Petitio Principii**, threats (**Ad Baculum**), and off-target **Ignoratio Elenchi**—while recognizing that criminal **Presumption of Innocence (`Burden of Proof` acquitting absent guilty evidence)** is legal protection, **not** fallacious *Ad Ignorantiam*!\n- *Ambiguity Checks:* Distinguish lexical **Equivocation** (`"man"` = humanity vs. male) from grammatical **Amphiboly** (`Croesus oracle`), watch quote-cropping (**Accent**), and block invalid **Composition/Division** (`"every ticket can win → all buyers win together"` vs. valid homogeneous color `"every red brick → red wall"`).\n\n**4. Step III — Quantitative Risk Discipline (`Probability Calculus & Expected Value`, Ch. 14):**\nOnce claims survive linguistic scrutiny, **Chapter 14** prevents statistical traps across four concrete calculations:\n- **Dependent Draws (`Without Replacement`):** Drawing **two Aces sequentially** without returning Card 1 multiplies dependent odds: 4/52 × 3/51 = 1/221 (`forgetting pool shrinkage yields false 1/169`).\n- **General Disjunction (`Never Double-Count`):** Drawing **Queen OR Heart** adds 4/52 + 13/52 and subtracts the shared Queen of Hearts once: 16/52 = 4/13; similarly, rolling **at least one 6 in two dice rolls** uses 1 - (5/6)² = 11/36 (`catching the (6,6) overlap missed by 12/36!`).\n- **Curing the Gambler’s Fallacy:** On independent fair coins, **Flip #8 after 7 Heads remains 50/50**—probability tracks memoryless independence rather than mythical balancing.\n- **Expected Value & Rational Ruin Hedging:** Suppose 1,000 raffle tickets sell at ₹100 for a single ₹50,000 phone: Net EV = 1/1000(49900) + 999/1000(-100) = -₹50 per ticket! Understanding negative `EV` stops foolish gambling and overpriced small-gadget extended warranties—yet crucially **Copi Ch. 14** explains why **negative-EV fire/health insurance remains wholly rational**: because an un-absorbable ₹80 lakh catastrophic ruin dwarfs minor predictable premiums (**marginal utility of wealth**).\n\n**5. Unified Verdict:** Putting **Chs. 2, 3, and 14** together trains complete everyday autonomy: decode pragmatic grammar and emotive spin, filter relevance and ambiguity traps charitably, compute true joint/disjoint odds, and reserve asymmetric caution strictly against catastrophic life risks rather than commercial illusions.',
        simpleAnswerHi:
          'असली दुनिया में विज्ञापन, राजनीति और मीडिया कभी सीधे समीकरण नहीं देते, बल्कि जोखिम वाले दावों को भावनात्मक भाषा और fallacies में लपेटकर परोसते हैं—इसलिए शब्दों और संख्याओं दोनों की समझ एक साथ चाहिए। सबसे पहले **Ch. 2–3** की मदद से भावनात्मक रंग हटाएं, grammar से असली मकसद पहचानें, `Belief vs. Attitude` अलग करें और `Complex Question`, `Tu Quoque`, `Composition` या `Petitio Principii` जैसे जाल पकड़ें। इसके बाद **Ch. 14** के गणित से दावों को तौलें: जैसे बिना वापस रखे दो इक्कों की संभावना `4/52 × 3/51 = 1/221`, `Queen या Heart` के लिए `16/52 = 4/13`, दो पासों पर कम से कम एक `6` के लिए `1 - 25/36 = 11/36`, और `Gambler’s Fallacy` में सिक्के की शून्य याददाश्त। अंत में दिखाएं कि कैसे `EV` (`जैसे -₹50 raffle`) छोटे लालच से बचाता है, जबकि `Diminishing Marginal Utility` भारी नुकसान टालने वाले बीमा को तर्कसंगत बनाती है; परीक्षा में इन सभी संख्यात्मक उदाहरणों को स्टेप-बाय-स्टेप लिखना बहुत प्रभावशाली होता है।',
        examinerNote:
          'Ensure **explicit solved numerical demonstrations** appear cleanly for Conjunction (`1/221`), Disjunction (`4/13` & `11/36`), and Raffle `EV` (`-₹50`) alongside **Unit 1’s language/fallacy precision**.',
        sourceAnchor: 'Irving M. Copi & Carl Cohen, Introduction to Logic (Chs. 2, 3, 14)',
      },
    ],
  },
};

export default suite;
