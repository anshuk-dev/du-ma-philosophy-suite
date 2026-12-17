import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_sbc_1',
  code: 'SBC 1',
  semester: 1,
  title: 'Rationality and Statistical Understanding',
  guideWords: 'BAYESIANISM — ERRORS — RATIONALITY',
  orientation: {
    simpleOverview:
      'Why do smart people fall for obvious scams, share fake news without checking, or panic over tiny risks while ignoring major dangers? This course connects everyday philosophy of rationality with hands-on statistical thinking. In the first half, we ask what it truly means to be rational: not being a cold, emotionless robot, but choosing reliable rules of evidence, spotting faulty shortcuts, and weighing probabilities honestly. We learn how logic, Bayesian updating, and careful scientific experiments protect us from self-deception. In the second half, we step into data and real-world decisions—exploring how human reason differs from AI chatbots, how life-changing choices test standard models of decision-making, and how basic tools like sampling, averages, and hypothesis tests help you separate genuine patterns from lucky noise.',
    simpleOverviewHi:
      'आखिर समझदार लोग भी साफ दिखने वाले scams में क्यों फंस जाते हैं, बिना जांचे fake news क्यों बांट देते हैं, या छोटे खतरों से घबराकर बड़े खतरों को नजरअंदाज क्यों करते हैं? यह course रोजमर्रा की philosophy of rationality को व्यावहारिक statistical thinking से जोड़ता है। पहले हिस्से में हम समझते हैं कि rational होने का मतलब भावना-रहित robot बनना नहीं, बल्कि सबूत के पक्के नियम चुनना, गलत मानसिक shortcuts पहचानना और probabilities को ईमानदारी से तौलना है। दूसरे हिस्से में हम data और असली जिंदगी के फैसलों में उतरते हैं—यह देखते हुए कि इंसानी समझ AI chatbots से कैसे अलग है, जीवन बदलने वाले फैसले सामान्य decision models को कैसे चुनौती देते हैं, और sampling व hypothesis testing हमें तुक्के से असली pattern अलग करने में कैसे मदद करते हैं।',
    whatIsIt:
      '**Rationality and Statistical Understanding (`DU SBC 1`, NEP 2025–26, 2 Credits)** bridges normative **philosophical rationality** (`Steven Pinker 2021`, `Nigel Warburton 2000`, `L. A. Paul 2014`) with **practical statistical literacy and cognitive bias debugging** (`Paul Bloom 2023`, `Lydia Page 2024`, `Danielle Navarro 2015`, `Andy Field et al. 2012`). Instead of treating logic, probability, and experimental design as dry algebra divorced from human choices, SBC 1 teaches students how evidence, base rates, causal control groups, Type I/II hypothesis errors, and transformative personal decisions shape daily reason.',
    whyItMatters:
      'Every headline screams frightening statistics, viral AI chatbot claims, and miracle health cures. How do disciplined minds resist self-deception? *(1)* Why does **bounded rationality** fail on textbook brainteasers (`Monty Hall, Wason Card, Base-Rate Neglect`) yet succeed in structured real-world formats (`Pinker 2021; Bloom 2023`)? *(2)* Why do unblinded trials mislead us without **Control Groups and Replication**, and how does **Nigel Warburton (2000)** immunize prose against slippery slopes and equivocations? *(3)* Why does **ChatGPT’s statistical prediction** miss genuine human pragmatic grounding (`Page 2024`), and why do **Transformative Experiences** (`L. A. Paul 2014`) break standard expected-value formulas? *(4)* Inside R and empirical studies (`Navarro 2015; Field 2012`), how do **Null Hypotheses (H₀), p-values, and Type I vs. Type II errors** guard truth against chance noise?',
    unitArc:
      '**Unit 1 (*Reasons and Rationality*)** integrates **Steven Pinker’s (2021)** *Rationality* (Chs. 1–4, 10–11: normative vs. bounded rationality, formal logic, Bayesian probability updating, game-theoretic Tragedy of the Commons, and why "irrationality" often mirrors ecological or collective traps) with **Nigel Warburton’s (2000)** *Thinking from A to Z* alongside experimental rigor (**Replication and Control Groups**). **Unit 2 (*Statistical Thinking and Biases*)** pairs **Paul Bloom’s (2023)** nuanced *Psych* defense of `"the rational animal"` and **Lydia Page’s (2024)** critique of LLM statistical interaction with **L. A. Paul’s (2014)** *Transformative Experience* (`pp. 159–193` on Hierarchical Bayesian Models & epistemic breaks) and applied statistical testing (**Navarro 2015; Field et al. 2012**: distributions, H₀/H₁, p-values, sampling, Type I/II errors).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Rational Tools, Base Rates & Empirical Controls',
        competency:
          'Define rationality (`Pinker Ch. 1–2`), explain why **Control Groups and Replication** prevent false causal claims, spot core fallacies (`Warburton 2000`), and distinguish **Null (H₀) vs. Alternative (H₁) Hypotheses**.',
        diagnosticCheck:
          'Why can observing 80% recovery in 50 patients given herbal tea **never prove efficacy** without a comparable **random control group**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Bayesian Updating, Statistical Errors & AI Pragmatics',
        competency:
          'Apply **Bayes’s Rule** cleanly (`prior × likelihood vs. base-rate neglect`), contrast **Type I (α false positive)** vs. **Type II (β false negative)** statistical errors (`Navarro 2015`), and explain why **ChatGPT fails human conversational grounding (`Lydia Page 2024`)**.',
        diagnosticCheck:
          'If a disease hits 1 in 1,000 people and a diagnostic test has 95% sensitivity and 5% false-positive rate, why isn’t a positive test result anywhere close to 95% certain?!',
      },
      {
        tier: 'Advanced',
        focus: 'Ecological Rationality, Game Traps & Transformative Choice',
        competency:
          'Evaluate **Pinker’s (Ch. 10–11)** diagnosis of rational self-interest vs. collective ruin (*Prisoner’s Dilemma, MySide bias*), **Bloom’s (2023)** critique of pessimistic "humans are hopeless idiots" bias narratives, and **L. A. Paul’s (2014)** proof that **epistemically & personally transformative choices (`becoming a parent, vampire analogy`)** resist standard utility calculation alongside **Hierarchical Bayesian Models**.',
        diagnosticCheck:
          'How can **every individual driver acting rationally** create terrible gridlock, and why does **L. A. Paul** claim first-time transformative decisions cannot simply maximize known expected subjective values?',
      },
      {
        tier: 'Expert',
        focus: 'Subtle Nuances & Statistical–Epistemic Traps',
        competency:
          'Guard ruthlessly against lethal misreadings: **A p-value (p = 0.03) is NOT the probability that the Null Hypothesis H₀ is true (`it is P(data | H₀) — Inverse Conditional Error!`)**; **Pinker rejects both utopian omniscience AND nihilistic irrationalism**; **L. A. Paul explores *both* strict decision failure AND how Hierarchical Bayesian Models attempt modeling second-order change**.',
        diagnosticCheck:
          'Can you spot instantly why claiming **`"p < 0.05 proves 95% probability that my scientific hypothesis H₁ is true"`** commits the textbook inverse-probability fallacy?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: REASONS AND RATIONALITY
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Reasons and Rationality',
      whatThisUnitCovers:
        'Explores normative rules of logic, probability, evolutionary/ecological rationality, everyday fallacies, and scientific control logic via **Steven Pinker (2021)** (*Rationality*, Chs. 1, 2, 3, 4, 10, 11), **Nigel Warburton (2000)** (*Thinking from A to Z*), and core experimental principles (**Replication & Control Groups**).',
      simpleIntro:
        'Suppose a medical test is ninety-nine percent accurate, and you test positive for a rare disease that affects one in ten thousand people. Most people—even doctors—guess they almost certainly have the disease, when in reality the odds are still under one percent! Why do our gut instincts stumble so reliably on puzzles like this? This unit introduces normative rationality: the shared standards of logic, probability, and evidence that help us form truer beliefs. Alongside Steven Pinker’s tour of human reason and Nigel Warburton’s pocket guide to everyday fallacies, we learn how to debug our own blind spots.',
      simpleIntroHi:
        'मान लीजिए कोई medical test निन्यानवे प्रतिशत सटीक है, और दस हजार में से एक व्यक्ति को होने वाली एक दुर्लभ बीमारी के लिए आपका test positive आता है। ज्यादातर लोग—यहां तक कि डॉक्टर भी—सोच लेते हैं कि उन्हें बीमारी पक्का हो गई है, जबकि असल में इसकी संभावना एक प्रतिशत से भी कम होती है! हमारी सहज सूझबूझ ऐसी पहेलियों में इतनी बार क्यों चूकती है? यह unit normative rationality—यानी logic, probability और सबूत के उन मानकों—से परिचय कराता है जो हमें सच्चे विश्वास बनाने में मदद करते हैं। Steven Pinker और Nigel Warburton के साथ हम अपने ही दिमाग की गलतियां पकड़ना सीखते हैं।',
      readingGuides: [
        {
          citation: 'Pinker, S. (2021), Chs. 1–4, 10–11 & Warburton, N. (2000), Thinking from A to Z.',
          simpleTakeaway:
            'Pinker shows that humans are not hopelessly foolish—our instincts fit small-group survival well, which is why they misfire on modern statistics, rare risks, and social media echo chambers. Learning logic, base-rate math, and fair experimental controls upgrades our toolkit, while Warburton gives quick alphabetized habits to spot sneaky tricks in daily arguments.',
          deepInsight:
            'Pinker synthesizes evolutionary psychology with normative rationality: ecological heuristics diverge from formal deductive logic and Bayesian probability updating, yet collective institutions—peer review, replication, adversarial debate—correct individual cognitive biases. Warburton complements this macro-account with micro-level informal fallacy diagnostics for ordinary discourse.',
          simpleTakeawayHi:
            'Pinker दिखाते हैं कि इंसान पूरी तरह बेवकूफ नहीं हैं—हमारी सहज आदतें छोटे कबीलों में जिंदा रहने के लिए ठीक थीं, इसलिए वे आधुनिक statistics, दुर्लभ खतरों और social media के शोर में गड़बड़ा जाती हैं। Logic, base-rate math और सही experimental controls सीखकर हम अपनी सोच को बेहतर बना सकते हैं, जबकि Warburton रोज की बहसों में चालाक तरकीबें पकड़ने की तेज आदत देते हैं।',
          deepInsightHi:
            'Pinker evolutionary psychology को normative rationality के साथ जोड़ते हैं: प्राकृतिक परिस्थितियों में काम करने वाले heuristics औपचारिक deductive logic और Bayesian probability updating से अलग चलते हैं, लेकिन peer review, replication और खुली बहस जैसी सामूहिक संस्थाएं व्यक्तिगत पूर्वाग्रहों को सुधारती हैं। Warburton इसी बड़े ढांचे के साथ सामान्य बोलचाल के लिए informal fallacy diagnostics जोड़ते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Pinker (2021, Chs. 1–2): Normative Rationality, Ecological Fit & Why Humans Look Irrational',
          tier: 'Basic',
          simpleBasicsHi:
            'Steven Pinker बताते हैं कि rationality का मतलब logic, probability और decision theory की मदद से सच्ची जानकारी जुटाना और अपने लक्ष्य हासिल करना है। इंसान चांद पर यान भेजकर भी भ्रमों में इसलिए फंस जाता है क्योंकि हमारा दिमाग ’100 में से 3 शिकारियों को बुखार हुआ’ जैसी प्राकृतिक संख्याओं में तो तेज चलता है, लेकिन आधुनिक प्रतिशत और अमूर्त आंकड़ों में फिसल जाता है, जैसे Conjunction Fallacy में दो शर्तों के एक साथ सच होने की संभावना अकेली शर्त से ज्यादा मान लेना।',
          simpleDeepHi:
            'Pinker rationality के दो हिस्से अलग करते हैं: Epistemic Rationality (अपने विश्वासों को सबूत और हकीकत के हिसाब से ढालना) और Instrumental Rationality (अपने लक्ष्यों तक पहुंचने के सबसे कारगर तरीके चुनना)। Gerd Gigerenzer की Ecological Rationality से जोड़ते हुए वे दिखाते हैं कि abstract probability की गलतियां दरअसल गलत framing से पैदा होती हैं, जिन्हें concrete frequencies और औपचारिक मानकों से सुधारा जा सकता है।',
          layer1_whatIsIt:
            'In Chapters 1–2 of *Rationality: What It Is, Why It Seems Scarce, Why It Matters* (2021), cognitive scientist **Steven Pinker** defines **rationality** cleanly as **using systematic knowledge (`logic, probability, empirical decision theory`) to achieve true beliefs and effective goals**—resolving a glaring paradox: why can brilliant humans put rovers on Mars yet stumble miserably on *Linda the Bank Teller (`Conjunction Fallacy`)* and *Monty Hall* puzzles?!',
          layer2_whyItMattersAndAnalogy:
            'Think of looking at a **bat’s sonar or an eagle’s eye** inside an artificial fluorescent laboratory mirror: our evolved instincts work fast on **natural frequencies** (*"3 out of 100 hunters caught fever"* — **Gerd Gigerenzer’s Ecological Rationality**), yet stall completely when school exams disguise identical ratios inside sterile decimal percentages (*"probability 0.03"*!)! **Pinker (Ch. 2)** proves humanity isn’t simply broken—our minds operate under **bounded/ecological heuristics** evolved for ancestral scarcity, needing conscious normative tools (`logic + Bayes`) whenever modern statistical abstraction tricks instinct!',
          layer3_deepMechanism:
            'Unpack Pinker’s diagnostic framework across **Chapters 1–2 (`2021`)**:\n**(1) Two Arms of Rationality:** **Epistemic Rationality** (`calibrating belief strictly to reality/evidence`) vs. **Instrumental Rationality** (`choosing efficient means toward valued goals`).\n**(2) Why Rationality "Seems Scarce":** *(i)* Format mismatch (`abstract probability symbols vs. concrete frequency tallies`); *(ii)* **Cognitive Illusions** (`Availability heuristic, Conjunction Fallacy: ranking "Linda is a feminist bank teller" MORE likely than just "bank teller"`, *Wason selection card trick* flipping instantaneously once framed socially as catching cheaters!); *(iii)* **Tragedy of MySide Bias** (`rational social bonding prioritizing tribal loyalty over dispassionate accuracy`!).\n**(3) Optimism Rooted in Standards:** Even calling an optical line or reasoning error an "illusion" **presupposes an objective standard of truth (`rationality`) we can verify and train!**',
          layer4_dialecticalObjections:
            'Pessimistic behavioral economists (`like vulgar readings of Kahneman`) counter that cognitive biases are overwhelmingly stubborn even after statistical schooling (`experts still fall for framing tricks under stress!`). **Pinker** responds cleanly (`citing Ch. 11 & Ch. 4`): while unaided individual intuition slips easily, **collective scientific institutions—blind peer review, statistical software, pre-registration, open argument—dramatically overcome individual bias**!',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`Conjunction Fallacy`):** Remember the exact logical structure of **Linda the Bank Teller** (`Tversky & Kahneman`, discussed across Pinker): for *any* two events A and B, mathematically **P(A ∧ B) ≤ P(A) always**! Rating `"feminist bank teller"` (`intersection`) higher than `"bank teller"` (`superset`) is guaranteed logical impossibility regardless of how "representative" Linda’s bio sounds!',
          primarySource: 'Steven Pinker (2021), Rationality: What It Is, Why It Seems Scarce, Why It Matters, Chs. 1–2',
          recallAnchor: '**Pinker Chs. 1–2:** Epistemic vs. Instrumental Rationality; humans err via **abstract probability framing & Conjunction Fallacy** (P(A∧ B) ≤ P(A)), cured by concrete frequencies & formal standards.',
        },
        {
          id: 'u1_c2',
          name: 'Pinker (2021, Chs. 3–4): Logic, Critical Thinking & Bayesian Base-Rate Reasoning',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Pinker के अनुसार सबूत परखने के दो बड़े औजार हैं: पहला है formal logic, जहां सिर्फ अपनी बात सही साबित करने वाले उदाहरण ढूंढने के बजाय हमें ऐसे उदाहरण ढूंढने चाहिए जो नियम को गलत साबित कर सकें (जैसे Wason 4-Card Task में p और ¬q पलटना)। दूसरा है Bayes’s Theorem, जो याद दिलाता है कि किसी test के नतीजे से पहले उस बीमारी की आम दर (base rate) जरूर देखनी चाहिए—जैसे 1% बीमारी में 90% सटीक test positive आने पर भी असली chance सिर्फ 9/98 यानी लगभग 9% ही होता है।',
          simpleDeepHi:
            'Wason Selection Task में करीब 90% लोग ’p → q’ की पुष्टि करने वाले कार्ड पलटने की गलती करते हैं और ¬q को नजरअंदाज करते हैं, जो confirmation bias दिखाता है। दूसरी तरफ Bayesian Epistemology हमें Posterior = Prior × Likelihood के जरिए Base-Rate Neglect से बचाती है, जिससे हम किसी एक चौंकाने वाले सबूत पर आंख मूंदकर यकीन करने के बजाय पुरानी संभावना और नई जांच की सटीकता दोनों का संतुलन करते हैं।',
          layer1_whatIsIt:
            'Across Chapters 3–4 of *Rationality* (2021), **Pinker** equips learners with the twin pillars of exact evidence evaluation: **Formal Propositional Logic (`avoiding Wason’s confirmation trap by checking counterexamples ¬q`)** in Chapter 3, and **Bayesian Epistemology (`Bayes’s Theorem`: updating degree of belief proportional to Base-Rate Priors × Diagnostic Likelihood)** in Chapter 4!',
          layer2_whyItMattersAndAnalogy:
            'Try **Pinker’s classic mammogram test (`Ch. 4`)**: suppose breast cancer prevalence in a screening pool is **1% (`prior base rate`)**, test sensitivity (`true positive`) is **90%**, and false-alarm rate (`healthy woman testing positive`) is **9%**. When a woman receives a scary **positive result**, even doctors often panic saying `"90% chance of cancer!"` Look what **natural frequencies** reveal out of **1,000 women**: **10** genuinely have cancer (`9` test positive); **990** are healthy (`~89` STILL trigger false positive alarms!). Out of 9 + 89 = 98 positive screens, **only 9 / 98 ≈ 9% truly have cancer!** Skipping the **1% Prior Base Rate** (**Base-Rate Neglect**) turns calm reasoning upside-down!',
          layer3_deepMechanism:
            'Master **both normative engines (`Pinker Chs. 3–4`)**:\n**(1) Logic & Falsification (`Ch. 3`):** Explaining why the **Wason 4-Card Selection Task** (`"If vowel E on front, even number on back"` — showing `E, K, 4, 7`) tricks ~90% into checking `4` (`confirming *p → q* vacuously`) while missing **`7` (`¬q`: *modus tollens* falsifier)**! Switch the identical logical rule into social policing (`"If drinking beer, age must be ≥ 19"` — check `drinking beer` & `age 16`!), and humans solve it instantaneously.\n**(2) Bayes’s Rule (`Ch. 4`):** **Posterior Odds = Prior Odds × Likelihood Ratio** (P(H| E) = P(E| H)P(H)/P(E)). Crucial lesson: **extraordinary claims (`"ESP", rare false alarms`) demand extraordinary diagnostic likelihoods to overcome tiny base rates (`priors`)**!',
          layer4_dialecticalObjections:
            'Frequentist statisticians (`connecting straight into Unit 2 Navarro!`) challenge **subjective Bayesianism**: *"Where do you get numerical **Prior Odds** `P(H)` when testing a completely brand-new medical drug—doesn’t arbitrary subjective prior guessing pollute objective empirical testing?"* Bayesians answer that **explicit prior transparency beats pretending data speaks with zero background context (`all inference carries assumptions, better audited openly!`)**.',
          layer5_expertFrontierAndTrap:
            '**Logic–Bayes Trap (`Chs. 3–4`):** On **Wason Selection Task** problems (*"If vowel, then even"* across `E, K, 4, 7`), NEVER select **`4` (`q`)**! Choosing `4` commits the **Converse Fallacy (`Affirming the Consequent`)**—even if `4` has a consonant on back, `"If E then even"` isn’t violated! You MUST turn **`E` (p) and `7` (¬ q)**.',
          primarySource: 'Steven Pinker (2021), Rationality, Chs. 3 & 4',
          recallAnchor: '**Pinker Chs. 3–4:** **Wason Task**: always flip **p & ¬ q** (`never q!`); **Bayes’s Rule**: `Posterior = Prior × Likelihood` defeats **Base-Rate Neglect** (`9/98`, not 90%!).',
        },
        {
          id: 'u1_c3',
          name: 'Pinker (2021, Chs. 10–11) & Experimental Rigor: Replication, Control Groups & Collective Rationality',
          tier: 'Intermediate',
          simpleBasicsHi:
            'समझदार लोग भी कई बार बेतुकी conspiracy theories क्यों फैलाते हैं जिन पर वे अपनी जेब से पैसा लगाने को तैयार न हों? Pinker समझाते हैं कि जब किसी एक व्यक्ति के सच बोलने से चुनाव या बड़ा नतीजा नहीं बदलता, तो वह सच की बजाय अपने समूह की वफादारी दिखाने के लिए ऐसी बातें चुनता है (Expressive Rationality); और वहीं Prisoner’s Dilemma जैसी स्थितियों में हर व्यक्ति अपने छोटे फायदे के लिए ऐसा कदम उठाता है जिससे सबका नुकसान हो जाता है।',
          simpleDeepHi:
            'Pinker के इस विश्लेषण को scientific जांच की सख्ती से जोड़ा गया है: व्यक्तिगत या सामूहिक भ्रमों से बचने के लिए Control Groups (ताकि placebo असर या regression-to-mean को असली दवा का कमाल न मान लिया जाए) और Replication (ताकि किसी एक संयोग को पक्का नियम न समझा जाए) अनिवार्य हैं। इस तरह संस्थागत विज्ञान व्यक्ति के अकेले दिमाग की सीमाओं को पार करके सामूहिक rationality बनाता है।',
          layer1_whatIsIt:
            'In Chapters 10–11 of *Rationality* (2021), **Pinker** exposes **Rationality of Irrationality (`Ch. 10`)**—why seemingly stupid self-sabotage (`climate deadlock, arms races, partisan rage`) actually reflects **rational actors trapped in Game-Theoretic *Prisoner’s Dilemmas*** or **"Beliefs as Moral Badges" (`Expressive Rationality`)**—before crowning **Chapter 11** with how **science’s social checks (`Replication, Randomized Control Groups, Blinding`)** redeem human reason!',
          layer2_whyItMattersAndAnalogy:
            'Why do smart people passionately share absurd political conspiracies *they wouldn’t bet $500 of their own rent money on?!* Look at **Dan Kahan & Pinker Ch. 10**: when truth doesn’t change your personal vote outcome, holding a loud conspiracy acts as an **inexpensive social tribal loyalty badge** (**Expressive / Identity-Protective Rationality**)! Meanwhile inside labs, imagine claiming `"Vitamin Z cures flus faster"` simply because 40 people recovered after drinking Vitamin Z: without a **Randomized Control Group** (`subtracting natural healing, placebo effect, and regression to the mean!`) and **Independent Replication** (`catching noisy flukes and *p*-hacking!`), anecdote impersonates causality!',
          layer3_deepMechanism:
            'Master **three rigorous mechanisms (`Pinker Chs. 10–11 + Unit 1 Experimental Core`)**:\n**(1) Prisoner’s Dilemma / Tragedy of Commons (`Ch. 10`):** Individually dominant choices (`defecting / polluting / refusing unilateral disarmament`) produce **collectively terrible mutual defeat**—solvable only through **transparent verification treaties and social norms**.\n**(2) Randomized Control Groups:** Isolate true causal effect (**Treatment − Control**) by canceling **confounding variables, placebo effects, observer bias (`double-blinding`), and Regression Toward the Mean** (`extreme fever naturally dipping back toward normal anyway!`).\n**(3) Replication Crisis Guard:** Genuine empirical truths must survive independent re-testing by skeptical teams under strict pre-registered hypotheses—filtering accidental noise and publication bias (*File-Drawer Problem*).',
          layer4_dialecticalObjections:
            'Cynical relativists point to the **Psychology Replication Crisis** (`many flashy textbook studies failing re-tests`) claiming `"Science itself is just biased fashion!"` **Pinker (`Ch. 11`)** flips that cynicism cleanly: **catching flawed studies *via* public replication IS science’s open rational self-correction working cleanly** (`turning unreliable lore into hardened cumulative truth!`).',
          layer5_expertFrontierAndTrap:
            '**Experimental Design Precision (`Regression to the Mean`):** Whenever patients receive fake snake oil **precisely when symptoms peak**, feeling better three days later fools observers into crediting the pill—ALWAYS rule out **placebo + natural regression to the mean** using a randomized untreated/placebo **Control Group**!',
          primarySource: 'Steven Pinker (2021), Rationality, Chs. 10–11; SBC 1 Unit 1 Syllabus',
          recallAnchor: '**Pinker Chs. 10–11:** **Expressive identity bias** + **Prisoner’s Dilemma** (`individual rationality → collective ruin`); **Control Groups** defeat *placebo/regression-to-mean*, **Replication** defeats *flukes*.',
        },
        {
          id: 'u1_c4',
          name: 'Nigel Warburton (2000): Everyday Fallacy Hygiene in "Thinking from A to Z"',
          tier: 'Basic',
          simpleBasicsHi:
            'Nigel Warburton की किताब ’Thinking from A to Z’ एक तेज handbook की तरह काम करती है जो रोजमर्रा की बहसों के झांसे पहचानना सिखाती है। जैसे बिना नाम जाने आप किसी कार्ड के खेल में धोखा तो महसूस करते हैं पर बता नहीं पाते कि गड़बड़ क्या है, वैसे ही Ad Hominem, Straw Man, False Dichotomy, Post Hoc और Begging the Question जैसे नाम जान लेने से आप तुरंत पकड़ लेते हैं कि सामने वाला तर्क में कहां चूक रहा है।',
          simpleDeepHi:
            'Warburton सिर्फ fallacies के नाम रटने से मना करते हैं; वे Principle of Charity पर जोर देते हैं, यानी सामने वाले के तर्क को कमजोर कार्टून (Straw Man) बनाने के बजाय उसके सबसे मजबूत रूप में समझकर जवाब देना। साथ ही वे दिखाते हैं कि कब कोई सवाल वैध bias या चरित्र-जांच है (जैसे गवाह की विश्वसनीयता) और कब वह बेवजह का personal attack बनकर मुद्दे से भटकाता है।',
          layer1_whatIsIt:
            'Prescribed cleanly alongside Pinker, **Nigel Warburton’s *Thinking from A to Z* (2000)** works as an accessible **philosophical field-manual** alphabetizing sharp critical concepts and reasoning traps—training students to dismantle weak rhetoric instantly (*Ad Hominem, Begging the Question, Equivocation, False Dichotomy, Post Hoc, Red Herring, Slippery Slope, Straw Man*) with fairness and precision.',
          layer2_whyItMattersAndAnalogy:
            'Imagine trying to spot hidden card cheats without knowing what a `"marked card"` or `"false shuffle"` looks like! Reading daily news or philosophical essays *without* fallacy names leaves you dimly uneasy (`"something smells fishy..."`) yet unable to articulate **what** went wrong cleanly. **Warburton (2000)** hands you crisp diagnostic names + fair charity rules (`never shout "Ad Hominem!" lazily when an opponent exposes a genuinely corrupt financial conflict of interest directly relevant to expert credibility!`).',
          layer3_deepMechanism:
            'Know **five high-frequency traps + subtleties from Warburton (2000)**:\n1. **Straw Man vs. Principle of Charity:** Distorting a rival’s thesis into an absurd cartoon (`instead of answering their strongest charitable version`).\n2. **False Dichotomy (`Excluded Middle Abuse`):** Forcing two extreme options when genuine middle alternatives exist (`"Either cut all forest protections or starve completely"`).\n3. **Post Hoc Ergo Propter Hoc (`False Cause`):** Confusing mere chronological sequence (`Event A preceded Event B`) with genuine causal production (`ignoring hidden common causes Z`!).\n4. **Slippery Slope (`Valid Causal Link vs. Fallacious Alarmism`):** Claiming Step A inevitably tumbles into catastrophe Z *without demonstrating probable causal steps* (`not every domino slope is fallacious—only unsupported inevitable jumps!`).\n5. **Begging the Question (`Circularity / Petitio Principii`):** Sneaking the controversial conclusion quietly inside a starting premise dressed in synonyms.',
          layer4_dialecticalObjections:
            'Critics rightly observe that `"fallacy hunting"` turns smug and unhelpful if students merely drop Latin labels (*"Strawman! Circular!"*) like conversation-stoppers without explaining **how** a premise fails! Warburton insists naming a fallacy is **always step one toward substantive reconstruction**, never a substitute for reasoned reply.',
          layer5_expertFrontierAndTrap:
            '**Warburton Precision Trap (`Valid vs. Fallacious Ad Hominem / Slippery Slope`):** Remember NOT every personal mention is *Ad Hominem* (`exposing an expert witness bribed by the defendant validly undercuts credibility—that’s legitimate bias scrutiny, NOT fallacious ad hominem against mathematical validity!`) and NOT every *Slippery Slope* fails (`whenever concrete causal precedent steps are supported empirically`).',
          primarySource: 'Nigel Warburton (2000), Thinking from A to Z (Routledge)',
          recallAnchor: '**Warburton (2000):** Name & reconstruct traps cleanly (`Strawman, Post Hoc, Begging the Question, False Dichotomy`)—avoiding lazy label-throwing against valid bias scrutiny!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Steven Pinker’s Ecological–Institutional Vindication of Human Rationality',
          proponent: 'Steven Pinker (2021)',
          sourceWork: 'Rationality: What It Is, Why It Seems Scarce, Why It Matters, Chs. 1–4, 10–11',
          premises: [
            'P1 (Experimental Paradox): Untrained humans stumble systematically on abstract probability wording (`Linda Conjunction Fallacy, base-rate medical screens, Wason p → q cards`), yet effortlessly solve equivalent logic when expressed as concrete **natural frequencies** (`"9 out of 1,000"`) or social cheater-detection rules.',
            'P2 (Expressive & Collective Logic): Partisan irrationality frequently reflects rational **tribal-identity signaling** (`MySide bias`) or **Prisoner’s Dilemma** payoffs (`individual advantage clashes with collective ruin`), rather than broken reasoning wiring.',
            'P3 (Normative Self-Correction): Humans invent, verify, and enforce logic, Bayes’s theorem, **randomized control groups**, and open peer **replication** specifically to overcome individual blind spots.',
          ],
          bridgeRule:
            'A species capable of recognizing cognitive illusions as illusions, decoding formal Bayesian/control remedies, and embedding self-correction inside collective science possesses genuine educable rationality.',
          conclusion:
            'Therefore, apparent everyday "irrationality" reflects domain mismatch and collective game traps—remediable through statistical literacy, institutional transparency, and critical norms.',
          classicObjection:
            'Pessimistic skeptics point to persistent clinical overconfidence and scientific replication failures as proof bias runs permanently deeper than education.',
          counterReply:
            'Pinker answers that noticing replication crises *through statistical audits* proves epistemic self-correction actively outperforms unchecked gut intuition over time.',
          simpleSummaryHi:
            'Steven Pinker का कहना है कि इंसान जन्म से बेवकूफ नहीं है, बल्कि abstract probability वाले सवालों (`Linda Conjunction Fallacy`, `base-rate medical screening`) में और राजनीतिक `MySide bias` या `Prisoner’s Dilemma` में फँसने की वजह से अजीब लगता है। असल बात यह है कि इंसान खुद logic, Bayes’s theorem, randomized control groups और peer replication जैसे तरीके बनाता और लागू करता है—यही साबित करता है कि हमारी rationality सुधारने लायक है। कुछ skeptics कहते हैं कि clinical overconfidence और replication failures बताते हैं कि bias बहुत गहरा है, लेकिन Pinker जवाब देते हैं कि statistical audits से इन गड़बड़ियों को पकड़ लेना ही दिखाता है कि self-correction काम करता है।',
        },
        {
          id: 'u1_a2',
          title: 'The Methodological Necessity of Control Groups & Replication for Causal Inference',
          proponent: 'Experimental Rationality (SBC 1 Unit 1 Core; Navarro / Pinker)',
          sourceWork: 'Pinker (2021, Ch. 11); SBC 1 Syllabus ("Replication, Control Groups")',
          premises: [
            'P1 (Post Hoc Confounding): Simply observing recovery or change after applying Intervention X (`a pill, policy, or teaching technique`) fails to isolate X from **placebo expectations, spontaneous remission, regression toward the mean, and hidden confounders**.',
            'P2 (Control Isolation): Comparing randomly assigned Treatment against matched **Control Groups** (`ideally double-blinded`) cancels background confounding forces symmetrically.',
            'P3 (Sampling Noise Hazard): Even under pure chance, small single studies periodically produce accidental extreme correlations (`false-positive flukes`).',
          ],
          bridgeRule:
            'Causal claims require both isolating counterfactual baseline behavior (`Control Group`) and confirming statistical durability beyond accidental sampling variance (`Replication`).',
          conclusion:
            'Therefore, uncontrolled testimonials and un-replicated findings cannot legitimately establish empirical causal truth.',
          classicObjection:
            'Case-study practitioners argue rare unique historical or clinical crises cannot practically assemble identical randomized double-blind control groups.',
          counterReply:
            'Where randomized controlled trials prove impossible (`astrophysics, macro-history`), rigorous natural experiments and pre-registered longitudinal controls approximate counterfactual baselines cleanly without relying on unverified anecdotes.',
          simpleSummaryHi:
            'यह argument बताता है कि सिर्फ किसी pill, policy या teaching के बाद सुधार दिख जाना (`Post Hoc`) यह साबित नहीं करता कि उसी चीज़ ने असर डाला। सही causal claim के लिए matched `Control Groups` (खासकर double-blinded) ज़रूरी हैं ताकि background confounders और natural recovery अलग हो सकें, और `replication` ज़रूरी है ताकि छोटे sample के accidental `false-positive flukes` छँट सकें। जो लोग कहते हैं कि astrophysics या macro-history जैसे rare cases में RCT मुमकिन नहीं, उन्हें जवाब मिलता है कि वहाँ rigorous natural experiments और pre-registered longitudinal controls इस्तेमाल किए जाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Base-Rate Neglect (`Bayesian Prior Error`)',
          tradition: 'Bayesian Reasoning & Cognitive Science (Pinker 2021, Ch. 4)',
          literalMeaning: 'Ignoring underlying background prevalence when judging diagnostic clues.',
          technicalMeaning: 'Focusing strictly on sensitivity (`P(Positive | Disease)`) while overlooking rare background prevalence (`P(Disease)`), causing massive false inflation in medical, legal, and AI classifications.',
          simpleMeaningHi:
            'जब हम किसी टेस्ट की sensitivity (`P(Positive | Disease)`) पर तो पूरा ध्यान देते हैं लेकिन बीमारी के असली background rate (`P(Disease)`) को नज़रअंदाज़ कर देते हैं, तो इसे `Base-Rate Neglect` कहते हैं—जबकि सही तरीका `Full Bayesian Posterior Updating` है।',
          contrastTerm: 'Full Bayesian Posterior Updating',
          sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 4',
        },
        {
          term: 'Conjunction Fallacy',
          tradition: 'Formal Probability & Heuristics (Pinker Ch. 2)',
          literalMeaning: 'Judging two co-occurring events more probable than one alone.',
          technicalMeaning: 'Rating P(A ∧ B) > P(A) (`e.g. Linda = feminist bank teller > bank teller`) because narrative representativeness hijacks subset probability bounds.',
          simpleMeaningHi:
            'कहानी के stereotype से प्रभावित होकर दो घटनाओं के साथ होने (`P(A ∧ B)`) को अकेली घटना (`P(A)`) से ज़्यादा मुमकिन मान लेना `Conjunction Fallacy` है, जो सीधे-सीधे `Subset Rule` (`P(A ∧ B) ≤ P(A)`) को तोड़ता है।',
          contrastTerm: 'Monotonicity / Subset Rule P(A ∧ B) ≤ P(A)',
          sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 2',
        },
        {
          term: 'Regression Toward the Mean',
          tradition: 'Experimental Design & Statistics (SBC 1)',
          literalMeaning: 'Extreme random measurements naturally drifting back toward average later.',
          technicalMeaning: 'Statistical artifact fooling observers into crediting interventions administered at peak symptoms/crisis when subsequent drops occur purely from random statistical normalization.',
          simpleMeaningHi:
            'जब बहुत ऊँची या बहुत कम random measurement अगली बार खुद-ब-खुद औसत के करीब लौट आती है, तो उसे `Regression Toward the Mean` कहते हैं—इसे असली `Controlled Causal Treatment Effect` समझ लेने की गलती अक्सर होती है।',
          contrastTerm: 'True Controlled Causal Treatment Effect',
          sourceAnchor: 'Pinker (2021); Navarro (2015)',
        },
        {
          term: 'Expressive Rationality (`MySide Bias`)',
          tradition: 'Social Psychology & Rationality Studies (Pinker Ch. 10)',
          literalMeaning: 'Holding claims primarily to broadcast tribal identity allegiance.',
          technicalMeaning: 'When truth-accuracy holds minimal personal utility compared to group belonging, agents rationally adopt partisan falsehoods (`identity badges`) even against contrary evidence.',
          simpleMeaningHi:
            'जब सच जानने से ज़्यादा ज़रूरी अपने group या राजनीति की पहचान दिखाना (`tribal identity badge`) हो जाता है और लोग सबूत के खिलाफ भी गलत बातें मानते हैं, तो यह `Expressive Rationality` (`MySide Bias`) कहलाती है—जो `Epistemic Truth-Tracking Rationality` से अलग है।',
          contrastTerm: 'Epistemic Truth-Tracking Rationality',
          sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 10',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: STATISTICAL THINKING AND BIASES
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Statistical Thinking and Biases',
      whatThisUnitCovers:
        'Unites cognitive psychology & AI boundaries (**Paul Bloom 2023** Ch. 8; **Lydia Page 2024** on ChatGPT pragmatics), **L. A. Paul’s (2014)** *Transformative Experience* & Hierarchical Bayesian Models (`pp. 159–193`), and hands-on **statistical inference (`Danielle Navarro 2015`, Chs. 1–2, 5–7, 9–11; `Field et al. 2012`, Chs. 1–2)**: distributions, H₀/H₁, p-values, sampling, Type I/II errors.',
      simpleIntro:
        'Chatbots can write fluent essays, yet still fail simple common-sense checks that a child passes. Meanwhile, real people face big life decisions—like becoming a parent or moving to a new country—where nobody can calculate the emotional payoff beforehand. This unit pairs philosophical puzzles about human vs. machine rationality and transformative choices with practical statistical literacy. You will learn how researchers design experiments, avoid skewed samples, interpret p-values without hype, and test hypotheses honestly against real data.',
      simpleIntroHi:
        'Chatbots धड़ल्ले से अच्छे निबंध लिख सकते हैं, फिर भी वे कई बार ऐसी सामान्य सूझबूझ वाले सवालों में फंस जाते हैं जिन्हें एक बच्चा भी आसानी से समझ ले। दूसरी तरफ, असली जिंदगी में इंसान ऐसे बड़े फैसले लेते हैं—जैसे माता-पिता बनना या नए देश में बसना—जहां पहले से कोई भी खुशियों का हिसाब नहीं लगा सकता। यह unit इंसान बनाम machine की समझ और जीवन बदलने वाले फैसलों की दार्शनिक गुत्थियों को व्यावहारिक statistical literacy से जोड़ता है। इसमें आप सीखते हैं कि शोध में सही samples कैसे चुने जाएं, p-values को बिना बढ़ा-चढ़ाकर कैसे पढ़ा जाए और data से ईमानदारी से hypothesis कैसे परखी जाए।',
      readingGuides: [
        {
          citation: 'Bloom (2023), Page (2024), Paul (2014, pp. 159–193), Navarro (2015) & Field et al. (2012).',
          simpleTakeaway:
            'Bloom and Page show why human rationality relies on real-world stakes and common sense that statistical chatbots lack, while L. A. Paul examines choices that transform who you are before you can predict the outcome. The practice guides from Navarro and Field turn those ideas into hands-on skills: collecting fair samples, checking distributions, and running honest hypothesis tests.',
          deepInsight:
            'This unit bridges decision-theoretic philosophy and frequentist inference: Paul’s epistemic challenge of transformative experience tests hierarchical Bayesian expectation models, while Page’s critique of disembodied LLM token-prediction contrasts with Bloom’s adaptive human reasoning. Navarro and Field ground these debates operationally through sampling theory, Type I/II error trade-offs, and experimental design.',
          simpleTakeawayHi:
            'Bloom और Page दिखाते हैं कि इंसानी समझ असली दुनिया के दांव और सामान्य सूझबूझ पर टिकी होती है जिसकी कमी statistical chatbots में दिखती है, जबकि L. A. Paul ऐसे फैसलों की जांच करती हैं जो परिणाम का अनुमान लगाने से पहले ही आपको बदल देते हैं। Navarro और Field के practical guides इन्हीं विचारों को काम के औजारों में बदलते हैं—सही samples लेना, distributions देखना और ईमानदार hypothesis tests चलाना।',
          deepInsightHi:
            'यह unit decision-theoretic philosophy को frequentist inference से जोड़ता है: Paul की transformative experience वाली चुनौती मानक expected utility और hierarchical Bayesian models की सीमा दिखाती है, जबकि Page की disembodied LLM token-prediction की आलोचना Bloom के adaptive human reasoning से टकराती है। Navarro और Field इन बहसों को sampling theory, Type I/II error संतुलन और experimental design के जरिए जमीन पर उतारते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Paul Bloom (2023) vs. Lydia Page (2024): Human Rational Resilience vs. ChatGPT’s Missing Grounding',
          tier: 'Basic',
          simpleBasicsHi:
            'Paul Bloom का मानना है कि इंसान पूरी तरह irrational नहीं हैं—तेज System 1 और सोच-विचार वाला System 2 मिलकर रोज के कामों में काफी सही फैसले लेते हैं। वहीं Lydia Page दिखाती हैं कि ChatGPT जैसे LLM से अगर कोई पूछे कि दिल्ली से अंटार्कटिका की सीधी बस कब है, तो वह बात के पीछे का असली इरादा या मजाक समझने के बजाय सिर्फ शब्द-जोड़ने के statistical पैटर्न पर अटक सकता है।',
          simpleDeepHi:
            'Bloom और Page की तुलना से यह फर्क साफ होता है कि इंसानी तर्क में वास्तविक दुनिया की समझ (grounding), बातचीत के संदर्भ (Gricean intention-tracking) और अपनी अनिश्चितता को सही नापने की क्षमता होती है। इसके उलट भाषा के बड़े मॉडल्स के पास केवल word-token statistics होता है, इसलिए वे आत्मविश्वास के साथ गलत बात गढ़ सकते हैं और उनमें calibrated epistemic agency नहीं होती।',
          layer1_whatIsIt:
            'In *Psych* Ch. 8 (**"The Rational Animal"**, 2023), psychologist **Paul Bloom** pushes back against extreme "humans are irrational zombies" pessimism—arguing dual-process heuristics (`fast System 1 + reflective System 2`) balance adaptive accuracy under real-time limits. Paired directly against this, **Lydia Page (2024)** (*"Why ChatGPT fails to interact like a human"*) reveals why **Large Language Models**—despite fluency in predicting next token probabilities—systematically break human **pragmatic rational cooperation (`Gricean common ground, epistemic modesty, knowing what you don’t know`)**!',
          layer2_whyItMattersAndAnalogy:
            'Ask a human friend across tea: *"Wait—is there a quick bus straight from Delhi to Antarctica?"* A rational friend laughs, checks shared physical context, and says *"Wait—zero buses cross oceans! Are you joking?"* Notice what an LLM predicting statistical word-distributions traditionally does (**Lydia Page 2024**): instead of stepping outside pure statistical probability to ask *clarifying questions* or anchor beliefs in **real-world goals & genuine uncertainty (`epistemic rationality`)**, auto-regressive predictors confidently hallucinate smooth plausible sentences! **Human reason (`Bloom 2023`)** runs on grounded desires, world-models, and honest epistemic calibration—never pure string-statistics!',
          layer3_deepMechanism:
            'Compare **human rational architecture (`Bloom 2023`)** with **machine token statistics (`Page 2024`)**:\n**(1) Paul Bloom (*The Rational Animal* Ch. 8):** Reviews biases (`framing, anchoring, availability`), yet shows humans apply calibrated heuristics ecologically (`frequently outperforming bloated models`), flexibly revise error via deliberation, and track causal coherence.\n**(2) Lydia Page (*2024 — ChatGPT & Conversational Pragmatics*):** Real human conversation rests on **Gricean Maxims (`Relevance, Truthfulness/Quality, Quantity`)**, **shared common ground**, and **epistemic calibration (`admitting "I don’t know"` cleanly instead of guessing fluently!)**. Statistical next-word modeling mimics surface prose without genuine speaker-intention models or communicative stakes—causing confident **hallucinations, sycophancy, and brittle pragmatic drift**!',
          layer4_dialecticalObjections:
            'AI scaling enthusiasts argue reinforcement learning (`RLHF`) and reasoning chains progressively teach LLMs to ask clarifying questions and calibrate confidence! **Page (2024)** and cognitive philosophers note a deeper architectural gulf (`recalling Searle GE 1!`): **mimicking statistical surface frequency of `"I’m unsure"` remains fundamentally distinct from genuinely navigating embodied human goals and truth-seeking stakes**.',
          layer5_expertFrontierAndTrap:
            '**Reading Nuance (`Bloom 2023`):** Don’t stereotype **Paul Bloom (Ch. 8)** as claiming *"humans commit zero biases!"* Bloom explicitly surveys classic cognitive heuristics—his corrective point is **showing *why* dual-process human minds remain impressively rational overall rather than hopelessly gullible**!',
          primarySource: 'Paul Bloom (2023), Psych Ch. 8 ("The rational animal"); Lydia Page (2024)',
          recallAnchor: '**Bloom (2023):** Humans balance adaptive System 1 heuristics with genuine reflective rationality. **Page (2024):** **ChatGPT** matches word-statistics yet lacks Gricean intention-tracking & calibrated uncertainty.',
        },
        {
          id: 'u2_c2',
          name: 'L. A. Paul (2014, pp. 159–193): Transformative Experience & Hierarchical Bayesian Models',
          tier: 'Intermediate',
          simpleBasicsHi:
            'L. A. Paul एक दिलचस्प पहेली रखती हैं: मान लीजिए आपके सारे दोस्त कह रहे हैं कि ’vampire बनना’ बहुत शानदार है, या असल जिंदगी में आप पहली बार माता-पिता बनने की सोच रहे हैं। सामान्य नियम कहता है कि दोनों तरफ के सुख-दुख का अंदाजा लगाकर फैसला लो—लेकिन आप बिना उस अनुभव से गुजरे यह कैसे जान सकते हैं कि वह अनुभव अंदर से कैसा महसूस होगा?',
          simpleDeepHi:
            'Paul इसे दो हिस्सों में तोड़ती हैं: Epistemically Transformative अनुभव (जो बिल्कुल नया qualia या अनुभव ज्ञान देता है) और Personally Transformative अनुभव (जो आपकी पसंद, मूल्यों और पहचान को ही बदल देता है)। जब दोनों साथ आते हैं तो standard Expected Utility Theory टूट जाती है; बाहर के लोगों के आंकड़ों वाले Hierarchical Bayesian Models भी उस अंदरूनी बदलाव की जगह नहीं ले सकते।',
          layer1_whatIsIt:
            'In *Transformative Experience* (Oxford UP, 2014, pp. 159–193), philosopher **L. A. Paul** uncovers an astonishing philosophical crack inside orthodox **Expected Utility Theory**: some major life choices (**having your first child, fighting a war, regaining sight after lifelong blindness, or becoming a "vampire"**) are *both* **Epistemically Transformative** (`you literally cannot know what *it is like* inside that new experience until living it!`) AND **Personally Transformative** (`the new experience radically rewires your own future core preferences/values!`)—making standard subjective utility maximization impossible unless viewed through **Hierarchical Bayesian Models** or non-alienating curiosity!',
          layer2_whyItMattersAndAnalogy:
            'Suppose all your friends grin wildly saying: *"Becoming a **vampire** (`Paul’s famous parable`) is awesome—bite this neck today!"* Classic rational decision theory orders: *(1)* assign numerical pleasure utility U(Vampire) vs. U(Human) from inside your human perspective; *(2)* multiply by probabilities; *(3)* pick higher expected value! **Stop right there (`L. A. Paul 2014`):** How on earth can human-you imagine *what raw blood cravings feel like as an immortal nocturnal predator* (`Epistemic ignorance`), AND wait—once turned vampire, **your future preferences completely reverse current human values anyway (`Personal Transformation` — whose utility function even breaks ties?!)**! On **pp. 159–193**, Paul examines **Hierarchical Bayesian Models (`HBM`)**: abstracting over high-level demographic/statistical averages (`"85% of new parents report fulfillment"`) tells you statistical odds, **yet still fails to grant first-person subjective phenomenological access (`"knowing what it will feel like for ME"`)**!',
          layer3_deepMechanism:
            'Master **L. A. Paul’s (`2014, pp. 159–193`) exact decision-theoretic steps**:\n**(1) Twin Definitions:**\n  - *Epistemically Transformative:* An experience granting completely new phenomenal data (*qualia*: Frank Jackson’s Mary seeing red / eating durian / parenting) impossible to simulate imaginatively before undergoing it.\n  - *Personally Transformative:* Reshapes one’s foundational identity, core desires, and preference rankings.\n**(2) Why Standard Decision Theory (`Expected Subjective Value`) Breaks:** Computing Σ P(Sᵢ) · V(outcomeᵢ) demands **assigning real subjective values V BEFORE choosing**—which is **impossible cleanly** across first-time epistemic barriers and shifting future selves!\n**(3) Hierarchical Bayesian Models (`HBMs`, pp. 159–193):** Even when individuals draw upon **third-person empirical statistics (`HBM` hierarchical priors pooled across groups/subpopulations)** (`Navarro/Gelman stats!`), Paul notes a deep dilemma: trading authentic first-person projection purely for cold **actuarial population stats (`"statistics say parents are 72% happy, so ignore your blank imagination and jump!"`)** threatens **rational alienation**—resolved only when agents reframe choices cleanly around **valuing new discovery/revelation itself (`epistemic curiosity`)**!',
          layer4_dialecticalObjections:
            'Bayesian empiricists (`Richard Pettigrew, Ruth Chang`) counter gently: even without imagining `"what parenting tastes like qualitatively,"` you can still hold rational **higher-order curiosity preferences (`preferring life trajectories with deeper challenge/love vs. predictability`)** and combine **HBM empirical group risks (`marital stress rates, financial costs`)** rationally without acting blindly! **Paul (`p. 170+`)** welcomes **higher-order values (`discovering who you become`)** precisely as her constructive replacement for naive outcome-simulation math!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`pp. 159–193`):** Look closely at **why DU prescribes *pages 159–193* specifically (`Hierarchical Bayesian Models`!)**: **L. A. Paul** analyzes how **empirical Bayesian statistics (`HBM`)** bridge individual blindness via group priors—yet STILL argues choosing purely via cold third-person population averages alienates personal agency unless grounded in **revelatory discovery values**!',
          primarySource: 'L. A. Paul (2014), Transformative Experience, Oxford University Press, pp. 159–193',
          recallAnchor: '**L. A. Paul (`pp. 159–193`):** **Epistemically + Personally Transformative Choices** break standard expected-utility imagination; third-person **Hierarchical Bayesian Models** supply population stats yet cannot replace subjective experiential revelation.',
        },
        {
          id: 'u2_c3',
          name: 'Hypothesis Testing Logic: Null (H₀) vs. Alternative (H₁), p-Values & Type I / II Errors (Navarro 2015)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Danielle Navarro और Andy Field समझाते हैं कि Null Hypothesis Significance Testing (NHST) एक अदालत की तरह काम करती है जहां आरोपी को पहले निर्दोष माना जाता है। मान लीजिए एक सिक्के को 10 बार उछालने पर 6 बार Heads आए—तो आप तुरंत नहीं कह सकते कि सिक्का बेईमान है, क्योंकि निष्पक्ष सिक्के (Null Hypothesis H₀) से भी ऐसा होना काफी आम है।',
          simpleDeepHi:
            'NHST के चार नियम बेहद जरूरी हैं: p-value का मतलब P(Data | H₀) है, न कि P(H₀ | Data); Type I Error (α) का मतलब है सच होते हुए भी H₀ को खारिज कर देना (False Alarm), जबकि Type II Error (β) का मतलब है गलत H₀ को न पकड़ पाना (Missed Detection)। साथ ही सिर्फ p < 0.05 काफी नहीं—Effect Size और Statistical Power (1 − β) देखना भी उतना ही जरूरी है।',
          layer1_whatIsIt:
            'Synthesizing **Danielle Navarro (2015)** (*Learning Statistics with R*, Chs. 9–11) and **Andy Field et al. (2012)** (*Discovering Statistics Using R*, Chs. 1–2), **Null Hypothesis Significance Testing (`NHST`)** provides the formal courtroom procedure guarding empirical science against random coincidence: analysts presume the conservative **Null Hypothesis (H₀: *"no real difference / effect = 0"*)** unless sample data falls sufficiently extreme (`small p-value < α = 0.05`) to reject H₀ in favor of the **Alternative Hypothesis (H₁)**—constantly balancing **Type I (α false positive)** against **Type II (β false negative)** risks!',
          layer2_whyItMattersAndAnalogy:
            'Imagine testing whether a flashy coin is weighted (`Alternative H₁: rigged`) or completely ordinary (**Null H₀: 50/50 fair coin**). You toss it 10 times and get **6 Heads**: does `6/10` prove magic rigging? **Nope (`p ≈ 0.75`: happens easily under fair coins!)**. Now suppose you toss 100 times and get **92 Heads**: under a fair H₀ world, getting 92/100 by pure dumb luck happens less than **1 in a trillion times (`p < 0.001`)**! We reject the **Null (H₀)**—remembering carefully the courtroom rule: **"Declaring ‘Not Guilty’ (failing to reject H₀) never proves cosmic innocence (`maybe your sample size was just too tiny!`); equally, a small p-value tells us ONLY how surprising data is *if H₀ were true*!"**',
          layer3_deepMechanism:
            'Master **all four core technical rules (`Navarro 2015, Chs. 9–11`)**:\n**(1) Exact Meaning of the p-Value:** p = P(Observing data this extreme or more extreme | H₀ is true). It is **NOT** P(H₀ | data)!\n**(2) Confusion Matrix (`2 × 2 Truth Table`):**\n  - **Type I Error (`False Positive`, probability = α):** Rejecting a **TRUE H₀** (`"convicting an innocent defendant"` — proclaiming a fake tea cure actually works!).\n  - **Type II Error (`False Negative`, probability = β):** Failing to reject a **FALSE H₀** (`"acquitting a guilty criminal"` — missing a genuinely deadly toxin or life-saving vaccine!).\n  - **Statistical Power (1 - β):** Probability of detecting a real genuine effect when H₁ actually holds (`boosted cleanly by **larger sample sizes N** and cleaner measurement!`)\n**(3) Statistical vs. Practical Significance (`Effect Size`):** With huge sample N = 1,000,000, even an utterly meaningless 0.001-point height shift yields tiny p < 0.0001! Real science checks **Effect Size** alongside p-values.',
          layer4_dialecticalObjections:
            'Bayesian statisticians (`citing Pinker Ch. 4` & `L. A. Paul`!) fiercely attack standard frequentist **p-value fixations**: *(i)* p-value fishing (`p-hacking` / testing 20 subgroups until 1 scores p = 0.04 by pure luck!); *(ii)* **Statistical significance alone says zero about prior plausibility** (`claiming ESP at p=0.04 vs. known physics`!). **Navarro (2015 Ch. 17)** openly balances both schools, urging transparency (`Confidence Intervals + Effect Sizes + Bayesian priors + pre-registration`).',
          layer5_expertFrontierAndTrap:
            '**#1 Statistical Exam Trap (`Inverse Conditional Fallacy`):** On DU SBC 1 exams, NEVER accept statements claiming **`"p = 0.02 proves there is only a 2% chance the Null Hypothesis H₀ is true (or 98% chance H₁ is true)"`**! p measures P(Data| H₀), **NEVER** P(H₀ | Data) (`for P(H | Data), you MUST multiply by Prior Odds via Bayes’s Rule!`).',
          primarySource: 'Danielle Navarro (2015), Learning Statistics with R, Chs. 1–2, 5–7, 9–11; Field et al. (2012), Chs. 1–2',
          recallAnchor: '**NHST (`Navarro 2015`):** **p = P(Data| H₀)** (*never P(H₀| Data)!*); **Type I (α)** = False Alarm rejecting true H₀; **Type II (β)** = Missed Detection failing to reject false H₀; check **Effect Size + Power (1-β)**!',
        },
        {
          id: 'u2_c4',
          name: 'Sampling Bias, Distributions & Descriptive vs. Inferential Foundations (Navarro 2015 / Field 2012)',
          tier: 'Expert',
          simpleBasicsHi:
            'Navarro और Field हमें आंकड़ों के दो बड़े हिस्से समझाते हैं: Descriptive Statistics (जो आपके पास मौजूद data को mean, median, spread से समझाती है) और Inferential Statistics (जो छोटे sample से पूरी आबादी का अनुमान लगाती है)। 1936 के मशहूर Literary Digest poll में एक करोड़ लोगों से राय लेने के बाद भी नतीजा बुरी तरह गलत निकला, क्योंकि सूची सिर्फ फोन और कार मालिक अमीरों की थी—यानी बड़ा लेकिन biased sample भी फेल हो जाता है।',
          simpleDeepHi:
            'Data की शुद्धता के लिए चार बातों पर ध्यान देना चाहिए: जहां कुछ बहुत बड़े outliers हों (जैसे अरबपतियों की आमदनी) वहां Mean के बजाय Median और IQR ज्यादा भरोसेमंद होते हैं; बड़े आंकड़ों के बावजूद Selection Bias और Survivorship Bias से बचना जरूरी है; और नतीजे देखने के बाद अपनी पुरानी hypothesis बदलकर पेश करने (HARKing) से वैज्ञानिक ईमानदारी खत्म हो जाती है।',
          layer1_whatIsIt:
            'Across **Navarro (2015, Chs. 1–2, 5–7, 10)** and **Field et al. (2012, Chs. 1–2)**, statistical literacy hinges on distinguishing **(1) Descriptive Statistics** (`summarizing observed numbers via mean, median, mode, variance, standard deviation, normal skew`) cleanly from **(2) Inferential Statistics** (`generalizing honestly from a finite **Sample** onto an unobserved **Population** via probability distributions and random sampling`)—where biased sampling (`convenience, survivorship, volunteer skew`) poisons every downstream test regardless of fancy software!',
          layer2_whyItMattersAndAnalogy:
            'Think of famous **1936 Literary Digest poll**: mailing 10 million postcard ballots (`giant huge N!`) predicted Alf Landon would crush FDR in a landslide—and suffered history’s worst election humiliation! Why? Their mailing list came strictly from **telephone books and luxury automobile registrations during the Great Depression**, systematically silencing poorer working voters! **Garbage in (`Non-Random Biased Sample`) ⇒ Confident Garbage Out**, no matter how tiny your p-value looks! Even **Mean vs. Median** misleads recklessly on skewed wealth (`if 9 college dropouts earning ₹2L sit beside 1 billionaire earning ₹1,000 Cr, the "Average/Mean Income" suddenly looks ₹100 Cr while the Median stays strictly ₹2L!`)!',
          layer3_deepMechanism:
            'Lock in **four foundational statistical guardrails (`Navarro Chs. 5–7, 10`)**:\n**(1) Central Tendency & Spread (`Mean vs. Median / Variance & SD`):** *Mean* pulls strongly toward extreme outliers (`billionaire income skew`); **Median & Interquartile Range (`IQR`)** stay **robust** on skewed distributions (`whereas Symmetric Normal Bell Curves match Mean ≈ Median ≈ Mode!`).\n**(2) Random vs. Convenience / Survivorship Sampling:** Generalizing safely to a target population demands **Simple Random / Stratified Probability Sampling** (`avoiding convenience/online self-selection` and **Survivorship Bias** — like *Abraham Wald famously checking bullet holes only on planes that returned safely, realizing fatal shots hit unexamined engines on planes that crashed!*).\n**(3) Sampling Distribution & Standard Error (`Central Limit Theorem`):** Sample means dance randomly around the true population mean; **larger random samples shrink Standard Error** (SE = \frac{σ}{√(N)}), sharpening confidence intervals **without** ever eliminating selection bias if sampling was non-random!\n**(4) Data Ethics & Research Integrity (`Field Chs. 1–2`):** Formulate falsifiable hypotheses *before* peeking at charts (`blocking HARKing` — *Hypothesizing After Results are Known*).',
          layer4_dialecticalObjections:
            'Big-Data marketers boast: *"Who even needs careful random sampling or p-values anymore once tech platforms scrape N = 500 million clicked posts (`essentially ALL data`)?!"* Statisticians expose this myth swiftly: **billion-row convenience social-media logs still suffer massive self-selection & bot skew** (`loud users scream while silent majorities sit invisible`), proving huge biased N simply yields **ultra-precise wrong conclusions**!',
          layer5_expertFrontierAndTrap:
            '**Stats Precision Trap (`SD vs. SE` & `Huge Biased N`):** NEVER forget: *(1)* **Standard Deviation (`SD`)** measures scatter among *raw individuals* inside one group, whereas **Standard Error (`SE`)** measures jitter of the *estimated sample mean* across hypothetical re-samples; *(2)* Making an unrepresentative sample **100 times bigger (`1936 Literary Digest poll`) NEVER fixes Selection Bias!**',
          primarySource: 'Danielle Navarro (2015), Learning Statistics with R, Chs. 1, 2, 5, 6, 7, 10; Field et al. (2012), Chs. 1–2',
          recallAnchor: '**Data Integrity (`Navarro/Field`):** Skewed data favors **Median/IQR** over outlier-sensitive Mean; **Big biased N (`1936 poll / Survivorship Bias`) still fails**; never **HARK** (*Hypothesize After Results Known*).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'L. A. Paul’s Epistemic-Barrier Argument Against Orthodox Expected-Utility Choice',
          proponent: 'L. A. Paul (2014)',
          sourceWork: 'Transformative Experience, Oxford University Press, pp. 159–193',
          premises: [
            'P1 (Orthodox Decision Theory Rule): Standard rational choice computes subjective expected utility by imaginatively projecting first-person outcomes (V) across alternative futures weighted by probability (P).',
            'P2 (Epistemically & Personally Transformative Choices): Major life decisions (`having one’s first child, regaining sight, the "vampire" choice`) remain **epistemically inaccessible** (`you cannot know *what it feels like* from inside until transforming`) AND **personally transformative** (`rewiring your fundamental future preference rankings`).',
            'P3 (Limits of Hierarchical Bayesian Models — pp. 159–193): Even consulting empirical third-person population statistics (`Hierarchical Bayesian Models` showing 80% parents feel happy) supplies statistical priors without bridging first-person qualitative ignorance or resolving conflict between *pre-choice* vs. *transformed* values.',
          ],
          bridgeRule:
            'A decision algorithm requiring pre-choice subjective valuation of phenomenally inaccessible and value-altering futures breaks down rationally unless anchored differently.',
          conclusion:
            'Therefore, major transformative choices cannot rationally rest strictly on outcome-utility simulation alone—requiring authentic reframing around **valuing new epistemic revelation/discovery itself**.',
          classicObjection:
            'Pragmatic Bayesians (`Pettigrew`) contend agents can evaluate **higher-order life-project preferences** cleanly using **Hierarchical Bayesian group estimates** without needing full qualitative taste previews.',
          counterReply:
            'Paul agrees **re-framing value as desire for authentic experiential discovery (`"what kind of person do I want to explore becoming?"`)** aligns cleanly, yet maintains blind reliance on crowd stats alienates individual autonomy.',
          simpleSummaryHi:
            'L. A. Paul कहती हैं कि standard `expected-utility` decision theory मानती है कि आप पहले से किसी नतीजे को महसूस करके उसकी value आँक सकते हैं, लेकिन पहला बच्चा होना, रोशनी वापस पाना या `vampire` बनने जैसी `Transformative Choices` के सामने यह तरीका टूट जाता है। असल में आप अनुभव से पहले जान ही नहीं सकते कि वह कैसा लगेगा (`Epistemically Transformative`), और वह अनुभव आपकी पसंद-नापसंद ही बदल देता है (`Personally Transformative`), इसलिए `Hierarchical Bayesian Models` (`HBM`) के population stats भी काम नहीं आते। `Pettigrew` जैसे Bayesians कहते हैं कि higher-order life preferences से तुलना हो सकती है, जिस पर Paul कहती हैं कि तब निर्णय का आधार outcome-simulation नहीं बल्कि `authentic experiential discovery` की चाह होनी चाहिए।',
        },
        {
          id: 'u2_a2',
          title: 'Frequentist Error-Control Argument (`NHST Type I vs. Type II Balance`) Against Pure Coincidence',
          proponent: 'Danielle Navarro (2015) / Andy Field et al. (2012)',
          sourceWork: 'Learning Statistics with R, Chs. 9–11; Discovering Statistics Using R, Chs. 1–2',
          premises: [
            'P1 (Sampling Noise Reality): Random natural fluctuation inside small or noisy finite samples routinely produces deceptive temporary streaks even when no true effect exists (H₀).',
            'P2 (Symmetry of Error Hazards): Guarding strictly against **Type I false positives** (α) increases risks of **Type II false negatives** (β) unless empirical **sample size (N) / statistical Power (1 - β)** are deliberately scaled.',
            'P3 (Hypothesis Integrity Rule): Searching datasets endlessly to fit retroactive hypotheses (`HARKing` / `p-hacking`) collapses nominal p-value guarantees (`turning 5% Type I risk into near-guaranteed false discovery`).',
          ],
          bridgeRule:
            'Inferential reliability depends strictly upon pre-registered hypothesis tests (`H_0 vs. H_1`), honest probability calibration (`p` ≠ `P(H₀|Data)`), and reporting **Effect Size alongside Power**.',
          conclusion:
            'Therefore, rigorous empirical inference demands explicit sample design, Type I/II error balancing, and transparent replication rather than isolated lucky p-values.',
          classicObjection:
            'Pure Bayesians argue NHST p-values answer the backward question `P(Data | H₀)` rather than what scientists actually seek (`P(H₁ | Data)`).',
          counterReply:
            'Modern statistical pedagogy (`Navarro 2015 Ch. 17; Pinker Ch. 4`) treats **NHST error bounds + Effect Sizes + Bayesian prior updates** as mutually reinforcing checks!',
          simpleSummaryHi:
            'Frequentist `NHST` argument बताता है कि छोटे या noisy samples में बिना किसी असली असर के भी अजीब streaks दिख जाते हैं, इसलिए हमें pre-registered `H₀ vs. H₁` tests की ज़रूरत होती है। इसमें `Type I` (`α`) false positives रोकने की सख्ती बढ़ाने पर `Type II` (`β`) false negatives का खतरा बढ़ता है, और `HARKing` या `p-hacking` करने से p-value की गारंटी पूरी तरह बेकार हो जाती है। कुछ Bayesians कहते हैं कि p-value (`P(Data | H₀)`) उल्टा सवाल पूछता है, लेकिन आधुनिक सांख्यिकी (`Navarro`, `Pinker`) `NHST error bounds`, `Effect Size` और `Bayesian prior updates` को एक-दूसरे का पूरक मानती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Transformative Experience (`Epistemic & Personal`)',
          tradition: 'Decision Theory & Epistemology (L. A. Paul 2014)',
          literalMeaning: 'Choices changing both what you know phenomenally and who you become.',
          technicalMeaning: 'Events you cannot accurately know *what it feels like* before undergoing (**Epistemic**) AND which fundamentally restructure your future values/self (**Personal**, pp. 159–193), complicating standard utility math.',
          simpleMeaningHi:
            'ऐसा बड़ा अनुभव जो न सिर्फ आपको यह पहली बार महसूस कराए कि वह अंदर से कैसा लगता है (`Epistemic`), बल्कि आपकी भविष्य की पसंद और व्यक्तित्व को भी बदल दे (`Personal`), उसे `Transformative Experience` कहते हैं—यह आम `Expected-Utility Choice` से बिल्कुल अलग है।',
          contrastTerm: 'Ordinary Incremental Expected-Utility Choice',
          sourceAnchor: 'L. A. Paul (2014), Transformative Experience, pp. 159–193',
        },
        {
          term: 'Type I (α) vs. Type II (β) Error',
          tradition: 'Inferential Statistics (Navarro 2015, Ch. 11; Field 2012)',
          literalMeaning: 'False positive rejection vs. false negative miss.',
          technicalMeaning: 'Type I rejects a **true Null Hypothesis (H₀)** (`false alarm / convicting innocent`); Type II fails to reject a **false H₀** (`missing genuine disease/effect`). Power = 1 - β.',
          simpleMeaningHi:
            'सही `Null Hypothesis (H₀)` को गलती से reject कर देना (`false alarm`) `Type I Error (α)` है, और गलत `H₀` को reject न कर पाना (`असली बीमारी या असर चूक जाना`) `Type II Error (β)` है; ध्यान रहे `Power = 1 - β` होता है।',
          contrastTerm: 'Sampling Selection Bias',
          sourceAnchor: 'Danielle Navarro (2015), Learning Statistics with R, Ch. 11',
        },
        {
          term: 'p-Value & The Inverse Probability Fallacy',
          tradition: 'Statistical Inference (Navarro 2015, Ch. 11)',
          literalMeaning: 'Likelihood of extreme sample data assuming Null H₀ holds.',
          technicalMeaning: 'p = P(extreme data | H₀), **NOT** the probability that H₀ is true (`P(H₀ | data)` requires Bayesian Prior Odds!). Rejecting via small p also demands checking practical **Effect Size**.',
          simpleMeaningHi:
            '`p-Value` का मतलब सिर्फ यह है कि अगर `H₀` सच हो तो इतना extreme data मिलने की संभावना क्या है (`P(extreme data | H₀)`), न कि `H₀` के सच होने की संभावना (`Inverse Probability Fallacy`); इसके साथ `Effect Size` भी देखना ज़रूरी है।',
          contrastTerm: 'Bayesian Posterior Probability P(H | E)',
          sourceAnchor: 'Navarro (2015), Ch. 11; Pinker (2021), Ch. 4',
        },
        {
          term: 'Gricean Pragmatic Grounding Gap (ChatGPT vs. Humans)',
          tradition: 'AI & Philosophy of Language (Lydia Page 2024)',
          literalMeaning: 'Machine token prediction missing interactive human common ground.',
          technicalMeaning: 'Explains why LLMs fluent at probabilistic prose still hallucinate or miss implied speaker intent (`lacking genuine truth-tracking and calibrated conversational uncertainty compared to human thinkers in Bloom Ch. 8`).',
          simpleMeaningHi:
            'LLMs (`ChatGPT`) अगले शब्द की probability से बढ़िया भाषा तो लिख लेते हैं, लेकिन उनके पास इंसान जैसी `Gricean conversational common ground` और ईमानदार uncertainty calibration नहीं होती—इसे ही `Gricean Pragmatic Grounding Gap` कहते हैं।',
          contrastTerm: 'Human Cooperative Epistemic Calibration',
          sourceAnchor: 'Lydia Page (2024); Paul Bloom (2023), Ch. 8',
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
        topic: 'Pinker (2021): Conjunction Fallacy (`Linda the Bank Teller`)',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 2',
        stem: 'Why does ranking `"Linda is a feminist bank teller"` as **more probable** than `"Linda is a bank teller"` commit the **Conjunction Fallacy** (`Pinker Ch. 2`)?',
        stemHi: '`Linda is a feminist bank teller` को `Linda is a bank teller` से ज़्यादा संभावित मान लेना **Conjunction Fallacy** (`Pinker Ch. 2`) क्यों कहलाता है?',
        options: [
          'Because mathematically the conjunction of two conditions (A ∧ B) can NEVER exceed the probability of either condition standing alone (P(A ∧ B) ≤ P(A))—since every feminist bank teller is already included inside the broader set of all bank tellers.',
          'Because bank tellers mathematically cannot participate in feminist civic advocacy.',
          'Because Steven Pinker rejects formal probability axioms in everyday reasoning.',
          'Because Bayesian priors must always equal exactly 50% regardless of data.',
        ],
        optionsHi: [
          'क्योंकि गणित के हिसाब से दो शर्तों के एक साथ सच होने की संभावना `P(A ∧ B)` कभी भी अकेली शर्त `P(A)` से ज़्यादा नहीं हो सकती—हर feminist bank teller पहले से ही bank tellers के बड़े समूह के अंदर आती है।',
          'क्योंकि गणित के अनुसार कोई भी bank teller कभी feminist आंदोलन में हिस्सा नहीं ले सकती।',
          'क्योंकि Steven Pinker रोज़मर्रा की सोच में probability के किसी भी नियम को नहीं मानते।',
          'क्योंकि चाहे कोई भी data हो, Bayesian prior हमेशा ठीक 50% ही रहना चाहिए।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Even if Linda’s vivid college activist story triggers **representativeness heuristics** matching `"feminist"`, elementary probability set containment enforces **P(A ∧ B) ≤ P(A) unconditionally**! Every feminist bank teller *is* a bank teller (`strict subset`), so ranking the narrow subset higher violates deductive probability.',
        teachingTakeaway:
          '**Conjunction Rule:** `Subset (A & B)` can **NEVER** outrank `Superset (A)` (`P(A ∧ B) ≤ P(A)`), regardless of vivid story stereotypes!',
        explanationHi:
          'कहानी सुनकर दिमाग `representativeness heuristic` में फँस जाता है, लेकिन असल बात यह है कि set के नियम से `P(A ∧ B) ≤ P(A)` हमेशा लागू रहता है। हर `feminist bank teller` पहले से `bank teller` है, इसलिए `subset` कभी `superset` से बड़ा नहीं हो सकता।',
        distractorAnalysis: {
          1: {
            trapName: 'Empirical Stereotype Mistake',
            whyTempting:
              'Assumes the categories conflict.',
            refutation:
              'They overlap cleanly (`which is precisely why A∧ B is a subset of A!`).',
          },
          2: {
            trapName: 'Pinker Reversal',
            whyTempting:
              'Inverts Pinker’s entire defense.',
            refutation:
              'Pinker champions formal probability axioms (`Chs. 2–4`).',
          },
          3: {
            trapName: 'Fabricated Bayes Rule',
            whyTempting:
              'Sounds technical.',
            refutation:
              'Completely irrelevant to subset probability bounds.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Pinker (2021, Ch. 3): Wason Selection Card Task (`If p then q`)',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 3',
        stem: 'Four cards display **`E`**, **`K`**, **`4`**, and **`7`** on their visible faces (`each card has one letter on one side and one number on the other`). Which **exact two cards** must you turn over to test the conditional rule: *"If a card shows a vowel (`p`) on one side, it MUST show an even number (`q`) on the other side"*?',
        stemHi: 'चार कार्ड्स के दिखने वाले चेहरों पर **`E`**, **`K`**, **`4`**, और **`7`** लिखा है (हर कार्ड के एक तरफ अक्षर और दूसरी तरफ नंबर है)। नियम जांचने के लिए—*’अगर किसी कार्ड पर एक तरफ vowel (`p`) है, तो दूसरी तरफ even number (`q`) होना ही चाहिए’*—आपको कौन से **ठीक दो कार्ड** पलटने होंगे?',
        options: [
          'Turn `E` and `4` (`confirming every even match`).',
          'Turn **`E` (p) and `7` (¬ q)**—because only an **odd number** behind `E` OR a **vowel** behind `7` can falsify *"If p then q"* (`Modus Tollens`).',
          'Turn `K` and `4` (`to check consonants carefully`).',
          'Turn `K` and `7` exclusively.',
        ],
        optionsHi: [
          '`E` और `4` पलटें (ताकि हर even match की पुष्टि हो जाए)।',
          '**`E` (`p`) और `7` (`¬ q`)** पलटें—क्योंकि सिर्फ `E` के पीछे odd number या `7` के पीछे vowel मिलना ही *’If p then q’* नियम को गलत साबित (`Modus Tollens`) कर सकता है।',
          '`K` और `4` पलटें (ताकि consonants ध्यान से चेक हो सकें)।',
          'सिर्फ `K` और `7` को पलटकर देखें।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Classic **Wason Selection Task (`Pinker Ch. 3`)**! A conditional **`p → q`** turns FALSE *exclusively* when **`p` is true AND `q` is false**! Flipping `4` (`q`) tests nothing (`having consonant K behind 4 breaks nothing, since the rule doesn’t promise "only vowels have evens" — Affirming the Consequent fallacy!`). Flipping **`E` (p)** checks for sneaky odds, and flipping **`7` (¬ q)** checks for hidden vowels!',
        teachingTakeaway:
          '**Wason Golden Rule:** For **`p → q`**, ALWAYS flip **p (`E`)** and **¬ q (`7`)**—NEVER touch `q` (`4`) or `¬ p` (`K`)!',
        explanationHi:
          'यह मशहूर **Wason Selection Task** (`Pinker Ch. 3`) है, जहाँ नियम `p → q` तभी झूठा साबित होता है जब `p` सच हो और `q` झूठा। इसलिए हमेशा **`p` (`E`)** और **`¬ q` (`7`)** पलटें—`4` (`q`) के पीछे `K` होने से नियम नहीं टूटता, इसलिए उसे पलटने का कोई फायदा नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Confirmation Bias (`Affirming the Consequent`)',
            whyTempting:
              '90% intuitive wrong guess!',
            refutation:
              'Flipping `4` proves zero rule violation even if `K` sits behind `4`!',
          },
          2: {
            trapName: 'Reverse Error',
            whyTempting:
              'Tests completely wrong cards.',
            refutation:
              'Neither `K` (`¬p`) nor `4` (`q`) can falsify `p → q`!',
          },
          3: {
            trapName: 'Missed `p` (`E`)',
            whyTempting:
              'Remembered `7`, dropped `E`.',
            refutation:
              'If `3` sits behind `E`, the rule breaks immediately—so `E` must flip!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Pinker (2021, Ch. 4): Base-Rate Neglect & Medical Screening',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 4',
        stem: 'Suppose **1% (`10 out of 1,000`)** of patients have Disease X. A diagnostic test correctly detects **90% of sick patients** (`9 out of 10`), yet wrongly triggers **5% false alarms among healthy people (`~50 out of 990`)**. If a random patient tests positive, approximately what is their true Bayesian probability of having Disease X?',
        stemHi: 'मान लें **1% (`1,000 में से 10`)** मरीज़ों को Disease X है। एक टेस्ट बीमार लोगों में से **90% (`10 में से 9`)** को सही पकड़ता है, लेकिन स्वस्थ लोगों में भी **5% (`990 में से लगभग 50`)** को गलती से positive दिखा देता है। अगर एक random मरीज़ का टेस्ट positive आए, तो उसे सच में Disease X होने की लगभग कितनी Bayesian संभावना है?',
        options: [
          'Exactly 90% (`equal to the test’s sensitivity`).',
          'Exactly 95% (`100% minus the 5% false-positive rate`).',
          'Roughly **15% (`9 true positives / [9 + 50] total positives ≈ 9/59`)**—illustrating why ignoring low **base rates (`1%`)** wildly inflates false panic!',
          'Strictly 0% (`since healthy false alarms always outnumber true positives`).',
        ],
        optionsHi: [
          'ठीक 90% (टेस्ट की sensitivity के बराबर)।',
          'ठीक 95% (100% में से 5% false-positive घटाकर)।',
          'लगभग **15% (`9 true positives / [9 + 50] कुल positives ≈ 9/59`)**—जो दिखाता है कि कम **base rate (`1%`)** को नज़रअंदाज़ करने से कितना गलत डर फैलता है!',
          'बिल्कुल 0% (क्योंकि स्वस्थ लोगों के false alarms हमेशा true positives से ज़्यादा होते हैं)।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Converting abstract percentages straight into **natural frequencies (`Pinker Ch. 2/4`)** solves Bayes effortlessly: out of 1,000 tested people, 10 have Disease X (9 test positive); 990 are healthy (0.05 × 990 ≈ 50 test false-positive!). Out of 9 + 50 = 59 positive test alerts, **only 9/59 ≈ 15.3\% actually have the disease!** Ignoring that 1\% Base Rate (`10 vs. 990`) triggers catastrophic Base-Rate Neglect!',
        teachingTakeaway:
          '**Bayesian Frequency Cure:** Count **True Positives ÷ (`True Positives + False Positives`)** (`9 / [9+50] ≈ 15%`), never stop at test sensitivity `90%`!',
        explanationHi:
          'प्रतिशत को सीधे **natural frequencies** में बदलने पर हिसाब एकदम साफ हो जाता है: 1,000 लोगों में कुल 59 लोग positive आए (`9` असली बीमार + `50` झूठे अलार्म)। इसलिए सही संभावना `9 / 59` यानी करीब `15%` है—अकेली `90%` sensitivity देखकर धोखा नहीं खाना चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Base-Rate Neglect (`Inverse Error`)',
            whyTempting:
              'Most widespread medical/legal reasoning error!',
            refutation:
              '`90%` measures P(Pos| Sick), NOT P(Sick| Pos)!',
          },
          1: {
            trapName: 'Specificity Confusion',
            whyTempting:
              'Subtracts false-alarm % blindly.',
            refutation:
              'Fails to weight `990 healthy` vs. `10 sick` prior ratio!',
          },
          3: {
            trapName: 'Zero-Posterior Hyperbole',
            whyTempting:
              'Assumes noisy tests tell nothing.',
            refutation:
              'Probability jumped strongly from **1% prior → ~15% posterior** (`useful screen warranting follow-up testing`, never zero!).',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Experimental Control Groups & Regression Toward the Mean',
        sourceAnchor: 'Pinker (2021, Ch. 11); SBC 1 Syllabus',
        stem: 'Why must medical and social-science experiments employ a **Randomized Control Group** rather than simply measuring patients before and after taking a new pill?',
        stemHi: 'किसी नई दवा का असर जांचने के लिए सिर्फ दवा से पहले और बाद की हालत देखने के बजाय **Randomized Control Group** रखना क्यों ज़रूरी है?',
        options: [
          'Because computers refuse storing datasets containing only one column.',
          'Because doctors enjoy withholding medicine arbitrarily from half of patients.',
          'Because placebo drugs cost ten times more than real herbal formulas.',
          'Because without a randomized **Control Group**, apparent recovery cannot be separated from **placebo expectations, natural spontaneous healing, hidden confounders, and Regression Toward the Mean** (`extreme peaks drifting back to baseline automatically`).',
        ],
        optionsHi: [
          'क्योंकि कंप्यूटर एक ही कॉलम वाले डेटा को सेव नहीं कर पाते।',
          'क्योंकि डॉक्टर मज़े के लिए आधे मरीज़ों को जानबूझकर दवा से वंचित रखना पसंद करते हैं।',
          'क्योंकि placebo दवाएँ असली जड़ी-बूटियों से दस गुना ज़्यादा महँगी होती हैं।',
          'क्योंकि randomized **Control Group** के बिना असली सुधार को **placebo असर, शरीर की कुदरती रिकवरी, छिपे हुए confounders और Regression Toward the Mean** (`चोट/दर्द के चरम से अपने-आप सामान्य पर लौटना`) से अलग नहीं किया जा सकता।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Single-group "before-vs.-after" claims fail causal scrutiny miserably: patients tend to buy remedies **when pain peaks (`Regression to the Mean`)** and feel comforted taking pills (**Placebo effect**). Comparing matched **Randomized Controls** isolates genuine **Treatment Effect** cleanly!',
        teachingTakeaway:
          '**Control Group Mandate:** `Treatment Gain − Control Change` filters out **Placebo + Natural Recovery + Regression to Mean**!',
        explanationHi:
          'लोग अक्सर तब दवा लेते हैं जब दर्द चरम पर होता है, जिसके बाद वह कुदरती रूप से या `Regression Toward the Mean` और `Placebo` से थोड़ा कम होता ही है। **Treatment Gain − Control Change** निकालने से ही असली causal असर बाकी शोर से अलग होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Software Nonsense',
            whyTempting:
              'Irrelevant joke.',
            refutation:
              'Pure methodological logic, not Excel limits.',
          },
          1: {
            trapName: 'Ethical Strawman',
            whyTempting:
              'Misunderstands clinical blinding.',
            refutation:
              'Whenever known effective care exists, trials compare new pill vs. **current gold-standard control**, protecting patients ethically!',
          },
          2: {
            trapName: 'Economic Distractor',
            whyTempting:
              'Falsified claim.',
            refutation:
              'Unrelated to causal identification.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Nigel Warburton (2000): Fallacies & Principle of Charity',
        sourceAnchor: 'Nigel Warburton (2000), Thinking from A to Z',
        stem: 'Which fallacy occurs in **Nigel Warburton’s (2000)** sense when a speaker **distorts an opponent’s serious argument into a laughable extreme caricature** in order to knock it down effortlessly?',
        stemHi: '**Nigel Warburton (2000)** के मुताबिक, जब कोई वक्ता अपने विरोधी के गंभीर तर्क को तोड़-मरोड़कर उसका एक **हास्यास्पद कमजोर रूप** बना देता है ताकि उसे आसानी से हराया जा सके, तो यह कौन सा fallacy है?',
        options: [
          '**Straw Man Fallacy** (`violating the Principle of Charity`)',
          'Valid Deductive *Modus Ponens*',
          'Randomized Bayesian Replication',
          'Pure Empirical Inductive Observation',
        ],
        optionsHi: [
          '**Straw Man Fallacy** (`Principle of Charity` का उल्लंघन करना)',
          'सही निगमन तर्क (Valid Deductive *Modus Ponens*)',
          'रैंडम Bayesian दोहराव (Randomized Bayesian Replication)',
          'शुद्ध अनुभवजन्य अवलोकन (Pure Empirical Inductive Observation)',
        ],
        correctIndex: 0,
        correctExplanation:
          'In *Thinking from A to Z* (`2000`), Warburton pairs the **Straw Man Fallacy** directly with the **Principle of Charity**: real critical thinking engages the *strongest* fair formulation of a rival position rather than inventing weak imaginary puppets (`like claiming Guha hates elephants!`).',
        teachingTakeaway:
          '**Straw Man vs. Charity:** Knocking down an imaginary clown version proves nothing (`reconstruct their strongest premise first!`).',
        explanationHi:
          'Warburton (`Thinking from A to Z`) **Straw Man Fallacy** को सीधे **Principle of Charity** के उलट रखते हैं। सही critical thinking विरोधी के तर्क के सबसे मजबूत रूप से बहस करना सिखाती है, न कि उसका नकली पुतला बनाकर हराने को।',
        distractorAnalysis: {
          1: {
            trapName: 'Valid Form Distractor',
            whyTempting:
              'Latin logic phrase.',
            refutation:
              '*Modus Ponens* (`p→q, p ⊢ q`) is a rock-solid deductive rule, never distortion!',
          },
          2: {
            trapName: 'Stats Mashup',
            whyTempting:
              'Combines buzzwords.',
            refutation:
              'Unrelated statistical methodology.',
          },
          3: {
            trapName: 'Empirical Confusion',
            whyTempting:
              'Vague phrasing.',
            refutation:
              'Distorting a speaker’s claim is rhetorical fallacy, not empirical data gathering.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Pinker (2021, Ch. 10): Prisoner’s Dilemma & Tragedy of Rational Self-Interest',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 10',
        stem: 'What paradox does **Steven Pinker (Ch. 10, "Whence Irrationality?")** expose using the **Prisoner’s Dilemma** and **Tragedy of the Commons**?',
        stemHi: '**Steven Pinker (`Ch. 10, "Whence Irrationality?"`)** **Prisoner’s Dilemma** और **Tragedy of the Commons** के ज़रिए कौन सा विरोधाभास समझाते हैं?',
        options: [
          'That nobody ever cares about gaining personal benefits or avoiding prison sentences.',
          'That **each individual acting rationally by dominant self-interest (`defecting / polluting / racing`) produces an outcome strictly WORSE for *everyone*** than cooperative mutual restraint—proving collective institutions and trust are needed.',
          'That individual logic math stops functioning inside prison cells.',
          'That cooperative treaties never alter strategic game payoffs.',
        ],
        optionsHi: [
          'कि कोई भी इंसान कभी अपने निजी फायदे या जेल से बचने की परवाह नहीं करता।',
          'कि जब **हर व्यक्ति अपने निजी फायदे के हिसाब से (`defecting / polluting`) बिल्कुल rational चलता है, तब भी सबको मिलकर एक बदतर नतीजा भुगतना पड़ता है**—जिससे साबित होता है कि सामूहिक नियम और भरोसा ज़रूरी हैं।',
          'कि जेल की कोठरी के अंदर गणित और तर्क के नियम काम करना बंद कर देते हैं।',
          'कि आपसी समझौते और संधियाँ कभी भी खेल के नतीजों (`payoffs`) को बदल नहीं सकतीं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Pinker (`Ch. 10`) clears away naive accusations of pure human stupidity: inside **Prisoner’s Dilemmas** or **open-access commons**, **even hyper-rational calculators** land trapped in mutual ruin (`arms races, polluted rivers, overfished oceans`) unless trustworthy **enforceable rules & reciprocal norms** restructure collective incentives!',
        teachingTakeaway:
          '**Ch. 10 Insight:** **Individual Rationality ⇏ Collective Optimum!** Game traps demand institutional cooperation.',
        explanationHi:
          'Pinker (`Ch. 10`) बताते हैं कि आम तबाही के पीछे हमेशा बेवकूफी नहीं होती, बल्कि **Prisoner’s Dilemma** जैसे हालात में बेहद चालाक और rational लोग भी आपसी होड़ (`arms race`, `pollution`) में फँस जाते हैं। इसलिए **Individual Rationality ≠ Collective Optimum**, और यहाँ मजबूत संस्थाएँ ज़रूरी होती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Motivation Denial',
            whyTempting:
              'Denies self-interest.',
            refutation:
              'The Prisoner’s Dilemma *precisely presupposes* calculated individual payoff-maximization!',
          },
          2: {
            trapName: 'Literal Wordplay',
            whyTempting:
              'Misreads game metaphor literally.',
            refutation:
              'The game models nuclear weapons, climate emissions, and sports doping equally.',
          },
          3: {
            trapName: 'Fatalist Error',
            whyTempting:
              'Thinks dilemmas can’t be altered.',
            refutation:
              'Iterated play, enforceable contracts, and transparency transform defective traps cleanly into cooperation!',
          },
        },
      },
      {
        id: 'u1_q7',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Pinker (2021, Ch. 10): Expressive Rationality ("Beliefs as Tribal Badges")',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Ch. 10',
        stem: 'According to **Steven Pinker (Ch. 10)**, why do otherwise smart engineers, doctors, and lawyers passionately defend blatantly false partisan or conspiracy narratives in public politics?',
        stemHi: '**Steven Pinker (Ch. 10)** के मुताबिक, बाकी मामलों में समझदार दिखने वाले इंजीनियर, डॉक्टर और वकील भी राजनीति में साफ-साफ झूठी conspiracy theories का जोरदार समर्थन क्यों करते हैं?',
        options: [
          'Because statistical literacy completely vanishes the exact instant anyone discusses elections.',
          'Because humans possess zero logical skill when managing household money or traffic.',
          'Because when one lone citizen’s belief has virtually zero real power to flip a national policy (`low practical accuracy cost`), adopting bizarre claims acts **rationally as a *social tribal badge*** signaling fierce loyalty to one’s political in-group (**Expressive Rationality**).',
          'Because conspiracy theories always hold higher Bayesian posterior odds than tested science.',
        ],
        optionsHi: [
          'क्योंकि चुनाव की बात आते ही उनकी सांख्यिकी की सारी समझ अचानक गायब हो जाती है।',
          'क्योंकि घर का बजट या ट्रैफिक संभालते वक्त भी इंसानों में कोई तर्क शक्ति नहीं होती।',
          'क्योंकि जब किसी एक व्यक्ति के वोट या राय से राष्ट्रीय नीति बदलने की संभावना लगभग शून्य हो (`low accuracy cost`), तो ऐसी बातें अपनाना अपने राजनीतिक समूह के प्रति वफादारी दिखाने का एक rational **social tribal badge (`Expressive Rationality`)** बन जाता है।',
          'क्योंकि conspiracy theories के पास हमेशा विज्ञान से ज़्यादा मजबूत Bayesian सबूत होते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'What a striking Ch. 10 synthesis (`citing Dan Kahan`)! Notice these identical citizens calibrate probabilities sharply when buying a car or treating patients (`where bad beliefs lose real money/lives!`). When beliefs turn symbolic with zero individual policy consequence, **social acceptance inside one’s tribe outweighs truth-seeking (`Expressive Rationality / MySide Bias`)**—cured only by **depolarizing norms & epistemic accountability**!',
        teachingTakeaway:
          '**Why Smart People Say Dumb Things (`Pinker Ch. 10`):** Inside low-leverage partisan arenas, falsehoods pay huge **social-coalition dividends (`Expressive Rationality`)**.',
        explanationHi:
          'यही लोग कार खरीदते या मरीज़ का इलाज करते वक्त पूरा दिमाग लगाते हैं क्योंकि वहाँ गलत होने की निजी कीमत चुकानी पड़ती है। लेकिन राजनीति में जहाँ एक वोट का असर न के बराबर होता है, वहाँ झूठ भी **Expressive Rationality** के तहत गहरे सामाजिक जुड़ाव का फायदा देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Cognitive Amnesia Myth',
            whyTempting:
              'Assumes brains break entirely during politics.',
            refutation:
              'Kahan’s experiments shockingly found **higher numeracy individuals actually polarized *MORE*** aggressively (`using smarter rationalization to serve tribal identity`)!',
          },
          1: {
            trapName: 'General Incompetence Trap',
            whyTempting:
              'Contradicts Pinker’s everyday-competence point.',
            refutation:
              'These exact individuals act razor-sharp in medical or engineering tasks!',
          },
          3: {
            trapName: 'Truth Inversion',
            whyTempting:
              'Opposite claim.',
            refutation:
              'The puzzle *presupposes* those claims lack evidential support.',
          },
        },
      },
      {
        id: 'u1_q8',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Nuances: Warburton (2000) & Pinker (2021)',
        sourceAnchor: 'Warburton (2000); Pinker (2021, Chs. 1–4, 10–11)',
        stem: 'Evaluate three subtle statements from **Unit 1 (*Reasons and Rationality*)**:\n(I) According to **Warburton (2000)**, questioning an expert witness’s integrity by documenting a secret $5 million corporate bribe directly compromises bias credibility—and does **NOT** automatically constitute a fallacious personal *Ad Hominem* abuse.\n(II) Observing `B` consistently following `A` (`"Rooster crowed → Sun rose"`) proves `A` causes `B` (*valid causal inference, never Post Hoc fallacy*).\n(III) Independent **Replication** helps weed out random lucky statistical accidents and confirmation noise across laboratories (`Pinker Ch. 11`).\nWhich claims hold accurately?',
        stemHi: '**Unit 1 (*Reasons and Rationality*)** के इन तीन सूक्ष्म कथनों की जांच करें:\n(I) **Warburton (2000)** के अनुसार, किसी expert गवाह को मिली 5 million dollars की गुप्त कॉर्पोरेट रिश्वत को उजागर करके उसकी निष्पक्षता पर सवाल उठाना उसकी विश्वसनीयता की सही जांच है—यह अपने-आप गलत *Ad Hominem* गाली नहीं है।\n(II) अगर `A` के बाद लगातार `B` दिखे (`"मुर्गा बोला → सूरज उगा"`), तो इससे साबित होता है कि `A` ही `B` का कारण है (यह सही causal inference है, *Post Hoc* fallacy नहीं)।\n(III) अलग-अलग प्रयोगशालाओं में स्वतंत्र **Replication** करने से संयोग से मिले तुक्कों और confirmation noise को छांटने में मदद मिलती है (`Pinker Ch. 11`)।\nइनमें से कौन से कथन सही हैं?',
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
          '(I) and (III) reflect exact analytical nuance in **Warburton (2000)** (`relevant conflict-of-interest testimony check ≠ empty personal insult!`) and **Pinker (Ch. 11)** (`institutional replication filtering random noise`). Statement (II) literally defines the classic **Post Hoc Ergo Propter Hoc (`False Cause`) fallacy**!',
        teachingTakeaway:
          '**Warburton Guard:** Valid **bias check on expert authority** ≠ fallacious *Ad Hominem* abuse; **Sequence (A before B)** alone ≠ **Causation** (*Post Hoc*!).',
        explanationHi:
          'कथन (I) और (III) बिल्कुल सही हैं: गवाह के असली conflict of interest पर सवाल उठाना *Ad Hominem* fallacy नहीं होता (`Warburton 2000`), और **Replication** संयोग के शोर को हटाता है (`Pinker Ch. 11`)। कथन (II) गलत है क्योंकि समय के क्रम (`A` के बाद `B`) को ही कारण मान लेना मशहूर *Post Hoc* fallacy है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Replication Pillar',
            whyTempting:
              'Caught Warburton bias exception cleanly.',
            refutation:
              '(III) states the textbook foundational purpose of scientific replication (`Pinker Ch. 11`).',
          },
          1: {
            trapName: 'Missed Warburton Nuance',
            whyTempting:
              'Over-feared *Ad Hominem* labeling.',
            refutation:
              'Notice testimonial witness credibility legitimately assesses financial conflicts (`Warburton 2000`), whereas mathematical/deductive validity stands independent of character!',
          },
          2: {
            trapName: 'Accepted Post Hoc Fallacy in (II)',
            whyTempting:
              'Confused sequence with causation.',
            refutation:
              '(II) (`Rooster crowed → Sun rose!`) is literally the textbook example of the **Post Hoc** error!',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Danielle Navarro (2015, Ch. 11): True Meaning of the p-Value',
        sourceAnchor: 'Danielle Navarro (2015), Learning Statistics with R, Ch. 11',
        stem: 'When a statistical hypothesis test reports **p = 0.03** (with significance threshold α = 0.05), what does **p = 0.03** accurately signify?',
        stemHi: 'जब कोई statistical hypothesis test (जहाँ threshold α = 0.05 है) **p = 0.03** बताता है, तो इसका सही मतलब क्या है?',
        options: [
          'There is a 97% mathematical probability that the scientist’s Alternative Hypothesis (H₁) is true.',
          'Assuming the **Null Hypothesis (H₀) were actually true**, there would be only a **3% chance of observing sample results this extreme or more extreme purely by random chance**—giving statistical grounds to reject H₀ relative to α = 0.05.',
          'There is strictly a 3% chance that the Null Hypothesis (H₀) is true in the real universe.',
          'The scientific discovery guarantees giant practical real-world importance (`large effect size`) automatically.',
        ],
        optionsHi: [
          'वैज्ञानिक के Alternative Hypothesis (`H₁`) के सच होने की गणितीय संभावना 97% है।',
          'अगर **Null Hypothesis (`H₀`) सच में सही मान ली जाए**, तो सिर्फ संयोग से इतना या इससे ज़्यादा extreme data मिलने की संभावना मात्र **3%** है—जो α = 0.05 के मुकाबले `H₀` को reject करने का आधार देता है।',
          'असली दुनिया में `Null Hypothesis (H₀)` के सच होने की संभावना ठीक 3% है।',
          'इससे यह पक्का हो जाता है कि खोज का वास्तविक दुनिया में असर (`large effect size`) बहुत बड़ा है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Never slip on this textbook cornerstone (`Navarro Ch. 11`)! **p = P(data this extreme or worse | H₀ is true)**! Options (0) and (2) commit the **Inverse Conditional Probability Fallacy** (`treating P(D| H₀) identically as P(H₀| D)` without Bayesian priors!), while Option (3) confuses **statistical p** with **practical Effect Size**!',
        teachingTakeaway:
          '**p-Value Accuracy:** `p = P(Data | H₀)`, **NEVER** `P(H₀ | Data)` and **NEVER** guarantees practical magnitude (`Effect Size`)!',
        explanationHi:
          '`Navarro Ch. 11` का यह सबसे ज़रूरी नियम है कि **`p = P(Data | H₀)`** होता है। पहले और तीसरे विकल्प `Inverse Conditional Probability Fallacy` कर रहे हैं (`P(D | H₀)` को `P(H₀ | D)` समझ लेना), और `p-value` कभी `Effect Size` के बड़े होने की गारंटी नहीं देता।',
        distractorAnalysis: {
          0: {
            trapName: 'Inverse Probability (`P(H₁|D)`) Fallacy',
            whyTempting:
              'Misquoted by almost half of published non-stats papers!',
            refutation:
              'Frequentist p-values never yield posterior probabilities of hypotheses without **Bayes’s Prior Odds**!',
          },
          2: {
            trapName: 'Inverse Null Error (`P(H₀|D)`)',
            whyTempting:
              'Thinks p = 0.03 gives probability H₀ holds.',
            refutation:
              'p *presupposes* H₀ = true in its denominator condition!',
          },
          3: {
            trapName: 'Effect-Size Conflation',
            whyTempting:
              'Equates tiny p with huge benefit.',
            refutation:
              'With N = 1,000,000, a completely trivial 0.0001-point shift hits p < 0.001 easily!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Type I (α) vs. Type II (β) Statistical Errors (`Navarro 2015 / Field 2012`)',
        sourceAnchor: 'Danielle Navarro (2015), Ch. 11; Andy Field et al. (2012), Ch. 2',
        stem: 'In hypothesis testing, if a regulatory lab wrongly **fails to detect** a genuinely lethal industrial carcinogen (`concluding falsely that factory waste has zero toxic effect when it actually causes cancer!`), which exact error occurred?',
        stemHi: 'hypothesis testing में अगर कोई सरकारी लैब एक सच में जानलेवा इंडस्ट्रियल केमिकल को **पकड़ने में नाकाम रहती है** (और गलत नतीजा निकालती है कि फैक्ट्री के कचरे से कैंसर नहीं होता), तो यह ठीक कौन सी गलती है?',
        options: [
          'Type I Error (`False Positive`, rejecting a true H₀).',
          'Exact 100% Bayesian Posterior Validation.',
          '**Type II Error (`False Negative` — probability β)**, wrongly retaining a **FALSE Null Hypothesis (H₀)**.',
          'Perfect 100% Statistical Power.',
        ],
        optionsHi: [
          'Type I Error (`False Positive`, यानी सही `H₀` को reject कर देना)।',
          'Exact 100% Bayesian Posterior Validation।',
          '**Type II Error (`False Negative` — संभावना β)**, यानी एक **झूठे Null Hypothesis (`H₀`)** को गलती से स्वीकार किए रहना।',
          'Perfect 100% Statistical Power।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Check the 2 × 2 courtroom analogy (`Navarro Ch. 11`): **H₀ = "No Effect / Safe Chemical."** Wrongly declaring an unsafe poison harmless (`failing to reject false H₀`) commits a **Type II Error (`False Negative`, probability β)**! (`Conversely, banning a genuinely harmless vitamin by mistake commits Type I α false positive`).',
        teachingTakeaway:
          '**Error Table:** **Type I (α)** = *False Alarm* (reject true H₀); **Type II (β)** = *Missed Danger* (fail to reject false H₀).',
        explanationHi:
          'यहाँ `H₀` का मतलब है ’कोई खतरा/असर नहीं’। जब सच में खतरनाक ज़हर को लैब बेअसर मान ले (गलत `H₀` को reject न कर पाए), तो वह **Type II Error (`False Negative`, `β`)** है—यानी असली खतरे को चूक जाना (`missed danger`)।',
        distractorAnalysis: {
          0: {
            trapName: 'Type I / Type II Reversal',
            whyTempting:
              'Easy mental flip unless H₀ is anchored cleanly!',
            refutation:
              'Remember **H₀ always says "No difference / Safe"**—missing real cancer means *failing to reject* false H₀ = **Type II**!',
          },
          1: {
            trapName: 'Concept Confusion',
            whyTempting:
              'Irrelevant jargon.',
            refutation:
              'Not a Bayesian posterior calculation.',
          },
          3: {
            trapName: 'Power Inversion',
            whyTempting:
              'Mistakes β for 1 - β.',
            refutation:
              '**Power (1 - β)** is the *success probability of catching* a real carcinogen—here Power failed!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'L. A. Paul (2014, pp. 159–193): Transformative Experience & HBM Limits',
        sourceAnchor: 'L. A. Paul (2014), Transformative Experience, pp. 159–193',
        stem: 'According to **L. A. Paul (2014, pp. 159–193)**, why do choices like **having one’s first child** or **becoming a vampire** disrupt orthodox **Expected Subjective Utility maximization**, even when **Hierarchical Bayesian Models (`HBM`)** supply empirical population data?',
        stemHi: '**L. A. Paul (`2014, pp. 159–193`)** के अनुसार, **पहला बच्चा पैदा करने** या **vampire बनने** जैसे फैसले आम **Expected Subjective Utility maximization** को क्यों तोड़ देते हैं, भले ही **Hierarchical Bayesian Models (`HBM`)** लोगों का डेटा दे दें?',
        options: [
          'Because L. A. Paul denies parents ever feel joyful or anxious after childbirth.',
          'Because expected utility arithmetic bans using multiplication on fractions.',
          'Because **Hierarchical Bayesian Models (`HBM`)** predict every single person’s future subjective feelings with 100% precision.',
          'Because these choices are **Epistemically Transformative** (`impossible to preview qualitatively before experiencing`) AND **Personally Transformative** (`re-wiring core personal preferences`); trading inward simulation purely for cold third-person population averages risks alienating authentic agency.',
        ],
        optionsHi: [
          'क्योंकि L. A. Paul का मानना है कि माता-पिता को बच्चे के बाद कभी खुशी या चिंता महसूस ही नहीं होती।',
          'क्योंकि expected utility के गणित में भिन्न संख्याओं (`fractions`) को गुणा करने की मनाही है।',
          'क्योंकि `Hierarchical Bayesian Models (HBM)` हर व्यक्ति की भविष्य की भावनाओं का 100% सटीक अनुमान लगा लेते हैं।',
          'क्योंकि ये चुनाव **Epistemically Transformative** (`अनुभव से पहले पता ही नहीं होता अंदर से कैसा लगेगा`) और **Personally Transformative** (`आपकी मूल पसंद बदल जाती है`) होते हैं; सिर्फ बाहरी औसत पर भरोसा करना आपकी authentic agency से दूर ले जाता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Verbatim mastery of **L. A. Paul (`pp. 159–193`)**! Standard utility math needs you to rate V(Outcome) *before* choosing—impossible when qualitative phenomenology lies behind an **epistemic wall** and your **values shift mid-choice**! Consulting third-person **Hierarchical Bayesian Models (`"most people report 75% satisfaction"`)** delivers macro-evidence *yet creates alienating detachment* unless integrated into **valuing experiential revelation itself (`"do I choose new personal discovery?"`)**!',
        teachingTakeaway:
          '**L. A. Paul (`pp. 159–193`):** `Epistemic Wall + Shifting Values` ⇒ **Third-person HBM stats ≠ first-person qualitative knowledge**; choose via **revelatory discovery**!',
        explanationHi:
          'L. A. Paul (`pp. 159–193`) बताती हैं कि आम utility math में आपको पहले से नतीजे की कीमत (`V(Outcome)`) पता होनी चाहिए, लेकिन यहाँ बीच में एक **epistemic wall** है और आपके खुद के मूल्य भी बदल जाते हैं। इसलिए तीसरे पक्ष के `HBM` आंकड़ों के बजाय ऐसे फैसले `authentic experiential discovery` के आधार पर लेने चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Emotion Denial',
            whyTempting:
              'Caricature.',
            refutation:
              'Strong emotional shifts are *literally* what transform preferences!',
          },
          1: {
            trapName: 'Arithmetic Silliness',
            whyTempting:
              'Random error.',
            refutation:
              'Standard decision math handles fractions fine—it stumbles on undefined subjective **values V**!',
          },
          2: {
            trapName: 'HBM Overstatement',
            whyTempting:
              'Misses Paul’s specific critique on pp. 159–193.',
            refutation:
              'Paul stresses group demographic averages leave individuals rationally un-grounded phenomenologically!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Lydia Page (2024): Why ChatGPT Fails Human Interaction',
        sourceAnchor: 'Lydia Page (2024), "Why ChatGPT fails to interact like a human"',
        stem: 'What central cognitive–pragmatic limitation does **Lydia Page (2024)** pinpoint explaining why **ChatGPT fails to converse like a genuinely rational human partner** (`contrasting Bloom Ch. 8`)?',
        stemHi: '**Lydia Page (2024)** के मुताबिक वह कौन सी मुख्य कमी है जिसकी वजह से **ChatGPT** एक सच में **rational इंसान** (`Bloom Ch. 8`) की तरह बातचीत नहीं कर पाता?',
        options: [
          'Next-token probability models generate fluent text without **shared Gricean conversational common ground, genuine speaker goals, or honest calibrated uncertainty** (`frequently bluffing fluently instead of asking clarifying questions or tracking real truth-stakes`).',
          'ChatGPT can only type binary ones and zeroes without ever outputting English nouns.',
          'ChatGPT possesses human emotional trauma interfering with math calculation.',
          'Humans never update beliefs based on conversational misunderstandings.',
        ],
        optionsHi: [
          'Next-token probability models धाराप्रवाह शब्द तो जोड़ देते हैं, लेकिन उनमें **साझा Gricean conversational common ground, वक्ता के असली इरादे, या ईमानदार calibrated uncertainty** नहीं होती (वे अक्सर साफ सवाल पूछने या सच की जांच करने के बजाय आत्मविश्वास से bluff कर देते हैं)।',
          'ChatGPT केवल 0 और 1 ही टाइप कर सकता है और कभी अंग्रेज़ी के शब्द नहीं लिख सकता।',
          'ChatGPT के पास इंसानी भावनात्मक सदमे होते हैं जो उसके गणित में बाधा डालते हैं।',
          'इंसान कभी भी बातचीत की गलतफहमियों के आधार पर अपनी राय नहीं बदलते।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Page (`2024`) pairs directly with **Bloom’s (2023)** *"rational animal"* and **Searle (`GE 1`)**: human dialogue isn’t blind next-word autocomplete! Rational humans monitor **what the listener intends, when ambiguous premises need clarification, and what they don’t know (`epistemic humility`)**—whereas statistical next-token completion prioritizes fluent plausibility over grounded common-sense dialogue!',
        teachingTakeaway:
          '**Page (2024):** Smooth **next-word probability ≠ Gricean Cooperative Dialogue** (`lacks common-ground truth-calibration and honest "I don’t know"`).',
        explanationHi:
          'Page (`2024`) **Bloom (`2023`)** के *rational animal* से तुलना करके दिखाती हैं कि इंसानी संवाद सिर्फ अगले शब्द का अंदाज़ा (`autocomplete`) नहीं है। एक तर्कशील इंसान सामने वाले के इरादे, संदेह और सच्चाई के दांव को समझता है और ज़रूरत पड़ने पर ’मुझे नहीं पता’ कहने का साहस रखता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Outdated Tech Claim',
            whyTempting:
              'Obviously untrue.',
            refutation:
              'Page explains why *remarkably fluent prose* still fails rational human interaction pragmatics!',
          },
          2: {
            trapName: 'Anthropomorphic Fiction',
            whyTempting:
              'Confuses statistical training with trauma.',
            refutation:
              'LLMs lack embodied emotional stakes entirely.',
          },
          3: {
            trapName: 'Human Calibration Denial',
            whyTempting:
              'Downplays human repair.',
            refutation:
              'Clarification repairs (`"Wait—what did you mean?"`) anchor everyday human pragmatics.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Paul Bloom (2023, Ch. 8): Defending "The Rational Animal"',
        sourceAnchor: 'Paul Bloom (2023), Psych Ch. 8 ("The rational animal")',
        stem: 'How does **Paul Bloom’s (2023, Ch. 8)** portrait of *"the rational animal"* balance classic cognitive bias studies against sweeping irrationalist pessimism?',
        stemHi: '**Paul Bloom (`2023, Ch. 8`)** की *"the rational animal"* वाली तस्वीर, cognitive bias के प्रयोगों और इंसानी बेवकूफी वाली निराशाजनक बातों के बीच कैसे संतुलन बनाती है?',
        options: [
          'Bloom proves psychological laboratory experiments never documented a single framing or availability bias.',
          'Bloom concludes humans act solely through rigid deductive formal logic inside every snap shopping decision.',
          'While acknowledging bounded heuristics (`framing, availability`) and tribal bias, Bloom argues human minds deploy **smart adaptive heuristics and reflective deliberation** that operate remarkably well across real-world uncertainty rather than acting helplessly delusional.',
          'Bloom calls eliminating deliberate statistical science entirely in favor of emotional impulses.',
        ],
        optionsHi: [
          'Bloom साबित करते हैं कि मनोविज्ञान के प्रयोगों में कभी कोई framing या availability bias मिला ही नहीं।',
          'Bloom का निष्कर्ष है कि इंसान हर छोटी खरीदारी के फैसले में भी सख्त formal deductive logic लगाता है।',
          'सीमित heuristics (`framing`, `availability`) और tribal bias को स्वीकार करते हुए भी, Bloom तर्क देते हैं कि इंसानी दिमाग में **स्मार्ट adaptive heuristics और सोचा-समझा चिंतन** है जो असहाय होने के बजाय अनिश्चित दुनिया में बहुत बढ़िया काम करता है।',
          'Bloom कहते हैं कि सांख्यिकी विज्ञान को हटाकर पूरी तरह भावनात्मक आवेगों से फैसले लेने चाहिए।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Bloom (`Ch. 8`, harmonizing cleanly with **Pinker Ch. 2/11**) refuses sensational pop-psych claims declaring `"Humans are 100% helplessly broken zombies"`! Fast intuitive heuristics conserve cognitive energy smartly in stable environments while conscious **System 2 reflection** plus statistics allow error repair.',
        teachingTakeaway:
          '**Bloom (2023 Ch. 8):** Bounded human heuristics aren’t sheer stupidity—they work adaptively alongside **reflective rational correction**!',
        explanationHi:
          'Bloom (`Ch. 8`) और **Pinker** दोनों इस सस्ती राय को खारिज करते हैं कि इंसान पूरी तरह बेवकूफ और टूटे हुए हैं। हमारी तेज़ intuitive आदतें रोज़मर्रा के कामों में ऊर्जा बचाती हैं, और जब ज़रूरत होती है तो हम **reflective rational correction** से खुद को सुधार भी लेते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Bias-Denial Flip',
            whyTempting:
              'Overstates Bloom’s pushback.',
            refutation:
              'Bloom openly reviews Kahneman/Tversky heuristics before placing them in adaptive balance.',
          },
          1: {
            trapName: 'Hyper-Rationalist Fantasy',
            whyTempting:
              'Pretends humans act like logic calculators.',
            refutation:
              'Bloom emphasizes *fast ecological heuristics*, not purely explicit deduction.',
          },
          3: {
            trapName: 'Anti-Stats Reversal',
            whyTempting:
              'Inverted conclusion.',
            refutation:
              'SBC 1 unites Bloom with Pinker and Navarro precisely to blend intuitive strengths with rigorous stats!',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Descriptive Statistics: Mean vs. Median on Skewed Distributions (`Navarro Ch. 5`)',
        sourceAnchor: 'Danielle Navarro (2015), Learning Statistics with R, Ch. 5',
        stem: 'Suppose 9 philosophy graduates earn **₹6 lakh/year** and 1 celebrity billionaire alumnus joins earning **₹1,000 crore/year**. Why do statisticians (`Navarro Ch. 5`) warn against using the **Arithmetic Mean** alone to report `"typical graduate salary"` here?',
        stemHi: 'मान लें 9 philosophy graduates की सालाना कमाई **₹6 lakh** है और उनके साथ 1 अरबपति पूर्व छात्र जुड़ जाता है जिसकी कमाई **₹1,000 crore/year** है। यहाँ ’औसत सैलरी’ बताने के लिए अकेले **Arithmetic Mean** का इस्तेमाल करने से statisticians (`Navarro Ch. 5`) क्यों मना करते हैं?',
        options: [
          'Because the Arithmetic Mean cannot mathematically add crores and lakhs.',
          'Because the Median always shoots sky-high whenever one extreme billionaire outlier enters.',
          'Because extreme positive **skewness** turns all negative values into zeros.',
          'Because the **Mean** gets dragged drastically upward toward outliers (`making "average" exceed ₹100 crore while the **Median** stays robustly anchored at ₹6 lakh representing typical earners!`).',
        ],
        optionsHi: [
          'क्योंकि Arithmetic Mean गणित में करोड़ों और लाखों को एक साथ जोड़ ही नहीं सकता।',
          'क्योंकि एक भी अरबपति outlier आने पर Median हमेशा आसमान छूने लगता है।',
          'क्योंकि बहुत ज़्यादा positive **skewness** सभी negative संख्याओं को शून्य बना देती है।',
          'क्योंकि **Mean** को ऐसे outliers बहुत ऊपर खींच ले जाते हैं (जिससे ’औसत’ ₹100 crore से पार दिखने लगता है, जबकि **Median** ₹6 lakh पर टिककर आम graduates की असली तस्वीर दिखाता है)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Text-book statistical literacy (`Navarro Ch. 5`): **Mean (`+ Spread SD`)** belongs cleanly on *symmetric bell-shaped distributions*, whereas heavily **skewed distributions with extreme outliers** (`income, hospital stay lengths, viral shares`) demand **Median (`+ Interquartile Range IQR`)** so one outlier cannot distort the entire typical story!',
        teachingTakeaway:
          '**Skew Rule (`Navarro Ch. 5`):** Outliers pull **Mean/SD** dramatically; use **Median/IQR** on skewed wealth or viral distributions!',
        explanationHi:
          'यह `Navarro Ch. 5` का बुनियादी सबक है: `Mean` और `SD` सममित (`symmetric`) आंकड़ों पर ठीक चलते हैं, लेकिन जहाँ आय या संपत्ति जैसे आंकड़ों में भारी **skewness** और बड़े outliers हों, वहाँ **Median** (`और IQR`) ही सही प्रतिनिधि होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Math Invention',
            whyTempting:
              'Silly objection.',
            refutation:
              'Units convert easily; the distortion is **statistical representativeness**, not arithmetic!',
          },
          1: {
            trapName: 'Mean / Median Swap',
            whyTempting:
              'Flipped exact definitions.',
            refutation:
              'Look at rank order `[6,6,6,6,6,6,6,6,6, 100000]`: the **Median (`middle value`)** remains strictly `₹6 lakh`!',
          },
          2: {
            trapName: 'Statistical Confusion',
            whyTempting:
              'Meaningless claim.',
            refutation:
              'Skewness simply stretches one tail asymmetrically.',
          },
        },
      },
      {
        id: 'u2_q7',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Sampling Bias vs. Sample Size (`Survivorship & Selection Bias`, Navarro Ch. 7–10)',
        sourceAnchor: 'Navarro (2015), Chs. 7 & 10; Field et al. (2012)',
        stem: 'If an online opinion poll gathers **2,000,000 replies** solely from unpaid angry visitors clicking a partisan cable news banner (`non-random self-selection`), why does having **2 million replies** (`huge N`) STILL fail to warrant generalizing claims onto the entire national population?',
        stemHi: 'अगर कोई ऑनलाइन पोल एक पक्षपाती टीवी न्यूज़ बैनर पर क्लिक करने वाले गुस्साए लोगों से **20 लाख (`2,000,000`) जवाब** इकट्ठा कर ले (`non-random self-selection`), तो इतना बड़ा **N** होने के बावजूद यह पूरे देश की राय क्यों नहीं बता सकता?',
        options: [
          'Because scaling up a **biased non-random sampling frame** simply shrinks random jitter around a **systematically wrong biased target** (`recall the famous 1936 Literary Digest disaster!`)—more data never fixes selection bias.',
          'Because probability distributions break cleanly above N = 100,000 entries.',
          'Because non-random sampling always yields infinite Type II errors automatically.',
          'Because large sample sizes shrink the true population parameter physically.',
        ],
        optionsHi: [
          'क्योंकि **biased non-random sample** का आकार बढ़ाने से सिर्फ गलत निशाने के आसपास random भटकाव (`SE`) कम होता है (**1936 का Literary Digest** हादसा याद करें!)—ज़्यादा डेटा कभी selection bias को ठीक नहीं कर सकता।',
          'क्योंकि `N = 100,000` से ऊपर जाते ही probability के सारे नियम टूट जाते हैं।',
          'क्योंकि non-random sampling से हमेशा अपने-आप अनंत Type II errors बन जाते हैं।',
          'क्योंकि बड़ा sample size असली जनसंख्या के सच को शारीरिक रूप से छोटा कर देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Never fall for the `"Big Data N=2 Million = Zero Bias"` illusion (`Navarro Chs. 7 & 10; Xiao-Li Meng’s Law of Large Populations`)! Giant non-random samples collapse **Standard Error (`creating razor-thin illusionary confidence intervals!`)**, centering falsely right onto **biased partisan respondents**—exactly how *Literary Digest’s* massive 1936 phone/car poll failed historically!',
        teachingTakeaway:
          '**Big Biased N Trap:** Large sample size fixes *random noise (`SE`)*, **NEVER *Selection / Survivorship Bias*** (`precision around the wrong spot`!).',
        explanationHi:
          'सिर्फ `N` बड़ा होने का मतलब यह नहीं कि bias खत्म हो गया (`Navarro Chs. 7 & 10`)। बड़ा non-random sample बस गलत जगह पर बहुत सटीक निशाना (`Standard Error` छोटा) दिखाता है, लेकिन **Selection या Survivorship Bias** को जरा भी कम नहीं करता।',
        distractorAnalysis: {
          1: {
            trapName: 'Software Cap Myth',
            whyTempting:
              'Invents computer limits.',
            refutation:
              'Computers crunch millions effortlessly; the error is **representativeness**!',
          },
          2: {
            trapName: 'Error Mislabeling',
            whyTempting:
              'Mixes Type II power with sampling bias.',
            refutation:
              'Actually giant biased samples increase **Type I false-confidence alarms** (`tiny false p-values on systemic skew`)!',
          },
          3: {
            trapName: 'Statistical Nonsense',
            whyTempting:
              'Confuses sample with population.',
            refutation:
              'Samples never change underlying population parameters.',
          },
        },
      },
      {
        id: 'u2_q8',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 2 Complete Integration: Stats Ethics, HBM & Sampling',
        sourceAnchor: 'Navarro (2015); Field et al. (2012); L. A. Paul (2014)',
        stem: 'Inspect three technical principles from **Unit 2 (*Statistical Thinking and Biases*)**:\n(I) **HARKing** (*Hypothesizing After Results are Known* — inspecting random correlations first and pretending you predicted them beforehand) invalidates nominal Type I α = 0.05 error safeguards (`Field/Navarro`).\n(II) Raising sample size **N** (while keeping sampling genuinely random and unbiased) **increases Statistical Power (1 - β)** and shrinks **Standard Error (`SE`)**.\n(III) Abraham Wald’s World War II aircraft armor recommendation (`putting armor where *returning* planes showed ZERO bullet holes!`) illustrates ignoring **Survivorship Bias** is the right statistical strategy.\nWhich statements are valid?',
        stemHi: '**Unit 2 (*Statistical Thinking and Biases*)** के इन तीन तकनीकी सिद्धांतों को जांचें:\n(I) **HARKing** (*Hypothesizing After Results are Known* — पहले डेटा में संयोग से जुड़े पैटर्न देख लेना और फिर कहना कि हमने पहले ही यही सोचा था) `Type I α = 0.05` के सुरक्षा कवच को बेकार कर देता है (`Field/Navarro`)।\n(II) अगर sampling सच में random और निष्पक्ष रहे, तो sample size **N** बढ़ाने से **Statistical Power (`1 - β`)** बढ़ती है और **Standard Error (`SE`)** घटता है।\n(III) दूसरे विश्व युद्ध में Abraham Wald की यह सलाह (कि लड़ाकू विमानों पर कवच वहाँ लगाया जाए जहाँ *वापस लौटे* विमानों में एक भी गोली का निशान न हो!) दिखाती है कि **Survivorship Bias** को नज़रअंदाज़ करना सही रणनीति है।\nइनमें से कौन से कथन सही हैं?',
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
          '(I) and (II) state gold-standard empirical methodology (`blocking HARKing protects Type I rigor; larger unbiased N boosts Power 1-β and shrinks SE`). Notice Statement (III)’s clever trap: Wald **explicitly CORRECTED for Survivorship Bias** (*recognizing planes hit in engines/cockpit never returned at all!*)—calling his brilliance `"ignoring survivorship bias"` reverses it 180 degrees!',
        teachingTakeaway:
          '**Stats Guard:** Never **HARK**; boost unbiased N for **Power (1-β)**; Wald’s WWII armor triumph literally **cured Survivorship Bias**!',
        explanationHi:
          'कथन (I) और (II) पक्के नियम हैं कि **HARKing** से बचना चाहिए और निष्पक्ष बड़ा `N` हमेशा `Power` बढ़ाता व `SE` घटाता है। कथन (III) में चाल यह है कि Wald ने **Survivorship Bias** को नज़रअंदाज़ नहीं किया, बल्कि उसे *सुधारा* था—क्योंकि जिन हिस्सों में गोली लगी थी वे विमान तो कभी वापस लौटे ही नहीं थे!',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Power Law',
            whyTempting:
              'Caught HARKing, missed Power/SE.',
            refutation:
              '(II) captures the fundamental relationship linking N, `SE`, and Power (1-β).',
          },
          2: {
            trapName: 'Missed Survivorship Twist in (III)',
            whyTempting:
              'Saw "Wald + WWII + Survivorship Bias" and clicked Yes!',
            refutation:
              'Always check polarity: Wald’s insight was **diagnosing and fixing**, NOT `"ignoring"` survivorship bias!',
          },
          3: {
            trapName: 'Included Inverted (III)',
            whyTempting:
              'Recognized the famous aircraft case without catching `"ignoring"`.',
            refutation:
              'Re-read (III) carefully: `"ignoring Survivorship Bias is the right strategy"` flips the exact lesson!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Rationality, Logic & Experimental Controls (Pinker / Warburton)',
        instruction: 'Match each Unit 1 rational principle or trap precisely with its explanation.',
        instructionHi:
          'Unit 1 के हर तर्क नियम या गलती को उसकी सही व्याख्या से मिलाएं।',
        columnAHeader: 'Principle / Concept',
        columnBHeader: 'Analytical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Base-Rate Neglect (Pinker Ch. 4)',
            right: 'Overlooking low background prevalence when interpreting positive diagnostic screen probabilities',
            rationale: 'Solved by translating percentages into natural counts per 1,000 cases.',
            rationaleHi:
              'जब कम पाए जाने वाले background rate को भूलकर सिर्फ पॉजिटिव टेस्ट पर भरोसा किया जाए, तो `Base-Rate Neglect` होता है—जिसे प्रति 1,000 लोगों की natural counts गिनकर ठीक किया जाता है।',
          },
          {
            id: 'p2',
            left: 'Conjunction Fallacy (Linda Task)',
            right: 'Assigning higher probability to joint intersection A and B than superset A alone due to story stereotypes',
            rationale: 'Violates elementary probability containment P(A and B) <= P(A).',
            rationaleHi:
              'Linda वाली कहानी की तरह जब किसी joint event (`A ∧ B`) को अकेले superset (`A`) से ज़्यादा मान लिया जाए, तो वह `Conjunction Fallacy` है जो `P(A ∧ B) ≤ P(A)` तोड़ती है।',
          },
          {
            id: 'p3',
            left: 'Wason Card Falsification (p -> q)',
            right: 'Requires flipping p and not-q rather than chasing confirming instances of q',
            rationale: 'Applies deductive Modus Tollens rather than confirmation bias.',
            rationaleHi:
              '`p → q` नियम की परीक्षा लेने के लिए `q` के उदाहरण ढूंढने के बजाय हमेशा `p` और `¬q` पलटना होता है, क्योंकि यही `Modus Tollens` से नियम को गलत साबित कर सकता है।',
          },
          {
            id: 'p4',
            left: 'Expressive Rationality (Pinker Ch. 10)',
            right: 'Holding dramatic partisan falsehoods as low-cost tribal badges when individual votes lack causal stakes',
            rationale: 'Explains why numerically skilled people still polarize socially over politics.',
            rationaleHi:
              'जब एक वोट का नतीजे पर कोई खास असर न हो, तब लोग समाज में अपनी पहचान दिखाने के लिए नाटकीय राजनीतिक झूठ भी पकड़ लेते हैं—इसे ही `Expressive Rationality` कहते हैं।',
          },
          {
            id: 'p5',
            left: 'Control Group + Regression to Mean',
            right: 'Prevents miscrediting fake pills when severe symptoms naturally subside back toward average',
            rationale: 'Separates true treatment efficacy from baseline variation and placebo.',
            rationaleHi:
              '`Control Group` रखने से यह साफ हो जाता है कि सुधार दवा से हुआ या सिर्फ `Regression to the Mean` और `placebo` से।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Statistics, Biases, AI Pragmatics & Transformative Choice',
        instruction: 'Match each Unit 2 concept or statistical criterion accurately to its definition.',
        instructionHi:
          'Unit 2 की हर सांख्यिकीय अवधारणा या कसौटी को उसकी सटीक परिभाषा से जोड़ें।',
        columnAHeader: 'Statistical / Epistemic Term',
        columnBHeader: 'Exact Definition & Role',
        pairs: [
          {
            id: 'p1',
            left: 'Type II Error (Beta False Negative)',
            right: 'Failing to reject a genuinely false Null Hypothesis H0 such as missing a real carcinogen',
            rationale: 'Reduced systematically by raising unbiased sample size and statistical Power (1 - Beta).',
            rationaleHi:
              'असली खतरे (जैसे कैंसरकारी रसायन) वाले गलत `H₀` को reject न कर पाना `Type II Error (β)` है, जिसे निष्पक्ष बड़ा sample और `Power (1 - β)` बढ़ाकर घटाया जाता है।',
          },
          {
            id: 'p2',
            left: 'p-Value Interpretation Trap',
            right: 'Gives probability of extreme data assuming H0 is true, never probability that H0 itself is true',
            rationale: 'Guards against committing the Inverse Conditional Fallacy without Bayesian priors.',
            rationaleHi:
              '`p-Value` सिर्फ `H₀` के सच होने पर extreme data आने की संभावना बताता है, खुद `H₀` के सच होने की संभावना नहीं—इसे न समझना `Inverse Conditional Fallacy` है।',
          },
          {
            id: 'p3',
            left: 'Transformative Experience (L. A. Paul)',
            right: 'Breaks standard expected utility via unknown first-person phenomenology and shifting core preferences',
            rationale: 'Shows third-person Hierarchical Bayesian population averages cannot remove qualitative walls.',
            rationaleHi:
              'L. A. Paul का `Transformative Experience` दिखाता है कि अनुभव से पहले के `epistemic wall` और बदलते मूल्यों के कारण बाहरी `Hierarchical Bayesian` औसत काम नहीं आते।',
          },
          {
            id: 'p4',
            left: 'ChatGPT Pragmatic Gap (Lydia Page 2024)',
            right: 'Fluent next-token prediction lacking Gricean common ground and calibrated epistemic humility',
            rationale: 'Contrasts probabilistic text autocomplete against human cooperative reason (Bloom Ch. 8).',
            rationaleHi:
              'Lydia Page (`2024`) बताती हैं कि `ChatGPT` के पास `next-token prediction` तो है, पर इंसानों जैसी `Gricean common ground` और सच की ईमानदार समझ (`Bloom Ch. 8`) की कमी है।',
          },
          {
            id: 'p5',
            left: 'HARKing vs. Pre-Registered Power',
            right: 'Fabricating hypotheses after inspecting data noise ruins false-positive guarantees regardless of big N',
            rationale: 'Central safeguard of research ethics in Navarro (2015) and Field et al. (2012).',
            rationaleHi:
              'डेटा देखने के बाद अपनी सुविधा से परिकल्पना गढ़ना (`HARKing`) बड़े `N` के बावजूद false-positive की गारंटी खत्म कर देता है, इसलिए `pre-registered` जांच ज़रूरी है (`Navarro`, `Field et al.`)।',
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
          'Explain **Steven Pinker’s (2021, Ch. 4)** diagnosis of **Base-Rate Neglect** and demonstrate how **natural frequency framing** resolves a classic medical test puzzle.',
        questionHi:
          '**Steven Pinker (`2021, Ch. 4`)** द्वारा बताए गए **Base-Rate Neglect** को समझाएं और दिखाएं कि **natural frequency framing** कैसे एक क्लासिक मेडिकल टेस्ट की पहेली को सुलझाती है।',
        keyTermsToInclude: [
          'Bayesian Prior Odds (Base Rate)',
          'Diagnostic Likelihood / False-Positive Rate',
          'Base-Rate Neglect (Representativeness / Inverse error)',
          'Natural frequency conversion ("out of 1,000")',
          'Posterior probability calculation',
        ],
        answerOutline: [
          'Define **Base-Rate Neglect**: conflating test sensitivity P(Pos | Disease) with posterior risk P(Disease | Pos) while ignoring rarity (`Prior Odds`).',
          'Work a crisp numerical **natural frequency example (`1,000 patients`, 1% disease, 90% true-positive, 5% false-positive)** showing why true positives (9) remain hugely outnumbered by false alarms (50), yielding **≈ 15\% posterior risk** rather than 90%!',
          'Explain why concrete counts cure intuitive miscalculation.',
        ],
        modelAnswer:
          'In Chapter 4 of *Rationality* (2021), **Steven Pinker** traces one of humanity’s deadliest everyday statistical blunders to **Base-Rate Neglect**: ignoring the underlying baseline prevalence (**Prior**) of an event while fixating solely on diagnostic accuracy.\n\nConsider screening **1,000 random patients** for a condition affecting **1%** (`base rate`). Suppose a lab test carries **90% sensitivity** (`detecting 9 of the 10 genuinely sick patients`) and a **5% false-positive rate** (`flagging healthy individuals mistakenly`). When an asymptomatic person receives a shocking **Positive** result, naive intuition leaps to `"90% or 95% chance of sickness!"`—confusing **P(Positive | Sick)** with **P(Sick | Positive)**.\n\nTranslating percentages into **natural frequencies** instantly cures that cognitive illusion: among **990 healthy individuals**, a 5% false-alarm rate flags roughly **50 healthy people**, versus only **9 true positives** from the 10 sick patients! Out of **59 total positive flags (`9 + 50`)**, barely **9/59 ≈ 15.3\% actually have the disease!** Thus Bayesian updating balances diagnostic likelihood against prior rarity cleanly.',
        simpleAnswerHi:
          'सीधे शब्दों में, **Base-Rate Neglect** वह गलती है जहाँ लोग किसी टेस्ट की accuracy (`P(Pos | Disease)`) तो देखते हैं, लेकिन बीमारी की आम मौजूदगी (`Base Rate` या `Prior`) को भूल जाते हैं। इसका सबसे आसान इलाज **natural frequency framing** है: मान लें `1,000` लोगों में `1%` (`10` लोग) बीमार हैं और `990` स्वस्थ हैं; `90%` sensitivity से `9` बीमार और `5%` false-positive से `~50` स्वस्थ लोग positive आएंगे। अब कुल `59` positive लोगों में से सच में बीमार केवल `9/59 ≈ 15%` हैं, न कि `90%`! परीक्षा में `1,000 → sick/healthy → TP/FP → TP/(TP+FP)` वाला साफ गणित दिखाने पर पूरे नंबर मिलते हैं।',
        examinerNote:
          'Step cleanly through `1,000 → sick/healthy → TP/FP → fraction TP/(TP+FP)`—explicit arithmetic earns instant full marks.',
        sourceAnchor: 'Steven Pinker (2021), Rationality, Chs. 2 & 4',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Integrate **Pinker (2021, Chs. 1, 3, 10–11)** and **Nigel Warburton (2000)** to explain why individual critical-thinking tools (`logic, fallacy checks`) must be paired with **experimental controls (`Control Groups, Replication`)** and **institutional game awareness**.',
        questionHi:
          '**Pinker (`2021, Chs. 1, 3, 10–11`)** और **Nigel Warburton (`2000`)** को जोड़कर समझाएं कि क्यों व्यक्तिगत critical thinking के औज़ारों (`logic`, `fallacy checks`) के साथ **experimental controls (`Control Groups`, `Replication`)** और **institutional game awareness** भी ज़रूरी हैं।',
        keyTermsToInclude: [
          'Epistemic vs. Instrumental Rationality',
          'Wason Falsification (p & not-q)',
          'Warburton Fallacies (Straw Man, Post Hoc, Charity)',
          'Prisoner’s Dilemma & Expressive Rationality',
          'Control Groups, Regression to Mean & Replication',
        ],
        answerOutline: [
          'Define **Epistemic vs. Instrumental Rationality** (`Pinker Ch. 1`) alongside individual logical tools (**Wason falsification**, **Warburton’s fallacy taxonomy & Principle of Charity**).',
          'Show *two distinct barriers* defeating solitary armchair thinkers: *(a)* **Cognitive/Causal Illusions** (`Post Hoc regression toward the mean requiring **Control Groups** & multi-lab **Replication**`), and *(b)* **Social Game Traps (`Prisoner’s Dilemma & Expressive Identity Badges`)** where partisan loyalty rewards public irrationality (`Pinker Ch. 10`).',
          'Conclude why collective scientific norms turn fallible individual reasoners into genuinely self-correcting knowledge communities (`Pinker Ch. 11`).',
        ],
        modelAnswer:
          'Unit 1 of SBC 1 demonstrates why sharpening private logical acumen (**Warburton 2000; Pinker Ch. 3**) is essential—yet *insufficient*—without empirical controls and social–institutional safeguards (**Pinker Chs. 10–11**).\n\n**1. Individual Logical Hygiene (`Warburton` & `Pinker Ch. 3`):** Critical analysis begins with clear epistemic hygiene (`calibrating beliefs to truth`): reconstructing rivals charitably rather than attacking **Straw Men (`Warburton 2000`)**, avoiding lazy personal insults while still inspecting real conflicts of interest, separating sequential correlation from causation (**Post Hoc**), and practicing deductive falsification (**flipping p and ¬ q in the Wason Task** rather than chasing easy confirming instances).\n\n**2. Empirical Traps Beating Pure Intuition (`Controls & Replication`):** Even conscientious thinkers get fooled cleanly by unaided perception! Because illnesses fluctuate cyclically (**Regression Toward the Mean**) and human hope alters pain (**Placebo**), inferring efficacy from uncontrolled anecdotes collapses completely without **Randomized Control Groups** subtracting baseline recovery (`Treatment − Control`). Equally, single lucky small-sample flukes (`Ch. 11`) demand **Independent Replication** before claiming causal reality.\n\n**3. Collective Game & Identity Traps (`Pinker Ch. 10`):** Most surprisingly, **Prisoner’s Dilemmas** prove hyper-rational private agents still crash together into degraded commons or arms races unless treaties restructure incentives; while **Expressive Rationality (`MySide Bias`)** turns false political slogans into lucrative social loyalty badges. Consequently, enduring human rationality flourishes not inside isolated geniuses, but inside **open institutions combining critical debate, randomized controls, replication, and norms rewarding truth over tribal posturing**.',
        simpleAnswerHi:
          'अकेले कमरे में बैठकर `Warburton` के fallacies और `Wason` logic को सीख लेना ज़रूरी तो है (`Epistemic` और `Instrumental Rationality`), लेकिन काफ़ी नहीं है। ऐसा दो वजहों से होता है: पहली, इंसान को `Post Hoc` और `Regression Toward the Mean` जैसे भ्रमों से बचने के लिए **Randomized Control Groups** और **Replication** (`Pinker Ch. 11`) की ज़रूरत होती है। दूसरी, समाज में `Prisoner’s Dilemma` और `Expressive Rationality` (`Pinker Ch. 10`) जैसे सामूहिक जाल होते हैं, जहाँ समझदार लोग भी समूह की पहचान के लिए झूठ का साथ देते हैं। इसलिए अच्छी जांच में व्यक्तिगत तार्किक सफाई, वैज्ञानिक कंट्रोल और पारदर्शी संस्थागत नियम—तीनों का मेल ज़रूरी है।',
        examinerNote:
          'Unite **Warburton’s fallacy hygiene**, **Control/Replication methodology**, AND **Ch. 10 Expressive/Prisoner’s Dilemma rationality** cohesively.',
        sourceAnchor: 'Steven Pinker (2021), Chs. 1, 3, 10–11; Nigel Warburton (2000)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Clarify the exact relationship uniting **Null (H₀) vs. Alternative (H₁) Hypotheses**, **p-values**, **Effect Size**, and **Type I (α) vs. Type II (β) errors** (`Navarro 2015`; `Field et al. 2012`).',
        questionHi:
          '**Null (`H₀`) बनाम Alternative (`H₁`) Hypotheses**, **p-values**, **Effect Size**, और **Type I (`α`) बनाम Type II (`β`) errors** (`Navarro 2015`; `Field et al. 2012`) के आपसी संबंध को साफ करें।',
        keyTermsToInclude: [
          'Null Hypothesis (H0) vs. Alternative (H1)',
          'Exact meaning of p = P(Data | H0)',
          'Inverse Conditional Fallacy guard',
          'Type I (alpha false positive) vs. Type II (beta false negative)',
          'Statistical Power (1 - beta) & Effect Size',
        ],
        answerOutline: [
          'Define **H₀ (`no effect/baseline`)** vs. **H₁ (`real difference`)**.',
          'Give the strict definition **p = P(extreme data | H₀)**, explicitly warning against flipping it into P(H₀ | Data).',
          'Contrast **Type I (α: falsely rejecting true H₀)** vs. **Type II (β: missing false H₀)**, explaining how **large unbiased N raises Power (1-β)** while **Effect Size** measures real-world magnitude independently of tiny p.',
        ],
        modelAnswer:
          'In **Danielle Navarro (2015, Chs. 9–11)** and **Field et al. (2012, Chs. 1–2)**, **Null Hypothesis Significance Testing (`NHST`)** disciplines empirical decision-making under uncertainty. Researchers contrast the conservative baseline **Null Hypothesis (H₀: zero true effect)** against an experimental **Alternative Hypothesis (H₁)**.\n\n**1. What p Means (`and Doesn’t Mean`):** The **p-value** computes P(Observing sample results this extreme or worse | H₀ is actually true). Whenever p < α (`conventionally 0.05`), evidence looks sufficiently unlikely under pure coincidence to reject H₀. Crucially, **p = 0.03 NEVER means "H₀ has only a 3% chance of being true!"** (`which commits the Inverse Conditional Fallacy requiring Bayesian Priors`).\n\n**2. Balancing Errors & Practical Magnitude:** Every decision risks **Type I Error (α)** (`False Positive: rejecting true H₀, like shouting a useless tea works`) or **Type II Error (β)** (`False Negative: failing to reject false H₀, like missing a lethal toxin`). Increasing unbiased sample size N sharpens **Statistical Power (1 - β)**—yet because huge samples render even microscopic useless differences statistically significant (p < 0.001), responsible inference always reports substantive **Effect Size** alongside p-values.',
        simpleAnswerHi:
          '`NHST` में शोधकर्ता एक शुरुआती तटस्थ स्थिति **Null Hypothesis (`H₀`: कोई असर नहीं)** की तुलना **Alternative Hypothesis (`H₁`: असली असर है)** से करते हैं। यहाँ **`p-value`** का सटीक मतलब `P(extreme data | H₀)` होता है, यानी अगर `H₀` सच हो तो इतना अजीब डेटा मिलने का कितना मौका है—ध्यान रहे इसे कभी `P(H₀ | Data)` या बड़े `Effect Size` की गारंटी नहीं मानना चाहिए। अगर हम सच `H₀` को गलती से खारिज कर दें तो **Type I Error (`α`)** होता है, और झूठे `H₀` को न पकड़ पाएं तो **Type II Error (`β`)** होता है; निष्पक्ष रूप से sample `N` बढ़ाने से `Power (1 - β)` बढ़ती है। परीक्षक साफ देखते हैं कि आपने `p` बनाम `Effect Size` और `P(H₀ | Data)` वाले भ्रम को ठीक से पकड़ा है या नहीं।',
        examinerNote:
          'Verify strict avoidance of the P(H₀ | Data) myth and clear distinction between **p** and **Effect Size**.',
        sourceAnchor: 'Danielle Navarro (2015), Chs. 9–11; Field et al. (2012), Chs. 1–2',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Construct an overarching synthesis of **SBC 1 (*Rationality and Statistical Understanding*)** uniting **Unit 1 (`Pinker, Warburton, Control/Replication`)** with **Unit 2 (`Paul Bloom 2023`, `Lydia Page 2024` on ChatGPT, `L. A. Paul 2014` on Transformative Experience & HBM, `Navarro/Field` Statistical Inference)**—probing both the **power and inherent limits** of Bayesian and frequentist statistical models in human life and AI.',
        questionHi:
          '**SBC 1 (*Rationality and Statistical Understanding*)** का एक पूरा निबंध तैयार करें जो **Unit 1 (`Pinker`, `Warburton`, `Control/Replication`)** को **Unit 2 (`Paul Bloom 2023`, `Lydia Page 2024` ChatGPT पर, `L. A. Paul 2014` Transformative Experience & HBM पर, `Navarro/Field` Statistical Inference)** से जोड़ते हुए इंसान और AI में statistical models की **ताकत और सीमाओं** की पड़ताल करे।',
        keyTermsToInclude: [
          'Normative Rationality (Bayes + Logic + Control/Replication)',
          'Type I/II Errors, Sampling Bias & HARKing (Navarro/Field)',
          'System 1/2 Adaptive Rationality (Bloom Ch. 8)',
          'AI Pragmatic & Epistemic Calibration Gap (Page 2024)',
          'Transformative Experience & Hierarchical Bayesian Models (L. A. Paul pp. 159–193)',
          'Statistical Literacy vs. First-Person Discovery',
        ],
        answerOutline: [
          '**Introduction**: SBC 1’s integrated vision—why modern reasoning blends philosophical epistemology, cognitive psychology, and hands-on R/statistical inference.',
          '**Part 1 — Disciplining Intuitions (`Pinker`, `Bloom`, `Warburton`)**: Contrast **Pinker’s** frequency cure for Base-Rate Neglect/Conjunction Fallacy and **Bloom’s (2023)** defense of calibrated `"rational animals"` (`against sweeping anti-human bias cynicism`) alongside **Warburton’s** rhetorical checks and **Randomized Control / Replication** rigor.',
          '**Part 2 — Frequentist Guardrails (`Navarro 2015`, `Field 2012`)**: Explain distributions (`Mean vs. Median` on skewed wealth), random vs. biased huge samples (`1936 Literary Digest / Wald’s Survivorship Bias`), p-value truth (`P(D| H₀)`), Power (1-β) vs. Effect Size, and blocking HARKing.',
          '**Part 3 — Frontier Limits (`Lydia Page 2024` & `L. A. Paul 2014`)**: Expose two profound limits where **statistical calculation alone breaks down**: *(i)* **ChatGPT’s statistical prose (`Page 2024`)** mimicking frequencies without Gricean goals or calibrated honesty; and *(ii)* **L. A. Paul’s Transformative Experiences (`pp. 159–193`)** where third-person **Hierarchical Bayesian Models (`HBM`)** still hit a wall against first-person phenomenal ignorance and shifting values!',
          '**Conclusion**: A unified model uniting **Bayesian updating, controlled statistical humility, and courageous human epistemic agency**.',
        ],
        modelAnswer:
          '**1. Bridging Philosophy, Psychology & Statistical Literacy:** Everyday decisions—from evaluating vaccine studies or AI outputs to navigating life-changing commitments—crash whenever abstract philosophy ignores statistics OR whenever blind number-crunching ignores human epistemology. **DU SBC 1** unites **normative reasoning (`Steven Pinker 2021`, `Nigel Warburton 2000`)**, **cognitive psychology & AI boundaries (`Paul Bloom 2023`, `Lydia Page 2024`)**, **formal statistical inference (`Navarro 2015`, `Field et al. 2012`)**, and **decision-theoretic frontiers (`L. A. Paul 2014`)** into one coherent toolkit.\n\n**2. Upgrading Bounded Intuitions Without Cynicism (`Pinker`, `Bloom`, `Warburton`):** Both **Steven Pinker (2021)** and **Paul Bloom (2023, Ch. 8)** rescue humanity from caricatures portraying minds as broken superstition-machines. Untrained minds do stumble across **Base-Rate Neglect (`Ch. 4`)**, **Linda’s Conjunction Fallacy**, and **Wason confirmation errors (`Ch. 3`)**—yet express impressive ecological accuracy the instant abstract percentages become concrete **natural frequencies (`"9 out of 59 positives"`)**. Pairing **Warburton’s** rhetorical clarity (`Charity, guarding against Straw Men and Post Hoc mistakes`) with **Randomized Control Groups** (`eliminating Placebo & Regression Toward the Mean`) and **Replication (`Ch. 11`)** transforms individual heuristics into resilient cumulative knowledge.\n\n**3. Statistical Discipline & Bias Prevention (`Navarro 2015`, `Field 2012`):** Inside empirical investigation, **Navarro** and **Field** prevent four recurring statistical illusions: *(a)* preferring **Median/IQR** over **Mean** on billionaire-skewed curves (`Ch. 5`); *(b)* guarding **probability sampling** against **Survivorship Bias (`Wald’s WWII aircraft`)** and the `"giant biased N"` hubris (`1936 Literary Digest poll`); *(c)* policing exact **p = P(Extreme Data | H₀)** definitions against the **Inverse Probability Fallacy**; and *(d)* pre-registering hypotheses to block **HARKing** while balancing **Type I (α false alarms)**, **Type II (β missed dangers)**, **Statistical Power (1-β)**, and practical **Effect Size**.\n\n**4. Two Fundamental Limits of Pure Statistical Intelligence (`Page 2024` & `L. A. Paul 2014`):** Crucially, **Unit 2** closes by checking statistical triumphalism against *two opposite limits*:\n- **Why Statistical Prediction Alone Isn’t Rational Agency (`Lydia Page 2024`):** Modern Large Language Models like **ChatGPT** ingest astronomical textual distributions—yet **fail human pragmatic rationality** (`Bloom Ch. 8`)! Lacking embodied shared **Gricean common ground**, communicative stakes, and calibrated epistemic humility (`"I don’t know"`), LLMs fabricate fluent statistically plausible nonsense whenever real truth diverges from pattern-matching!\n- **Why Population Priors Don’t Solve Transformative Choice (`L. A. Paul 2014, pp. 159–193`):** Even with rich empirical **Hierarchical Bayesian Models (`HBM`)** pooling population averages (`e.g., "78% of first-time parents feel deeply fulfilled"`), **epistemically and personally transformative choices** (`having a child, choosing a major, "becoming a vampire"`) block pre-choice imaginative simulation (`what it feels like inside`) and rewire the very preferences judging success afterwards! Trying to surrender authentic choice purely onto actuarial population spreadsheets produces rational alienation—requiring courageous **revelatory curiosity (`valuing experiential discovery itself`)**.\n\n**5. Final Verdict:** Mastering SBC 1 forms a uniquely grounded thinker: **statistically fearless against noise, base-rate illusions, and HARKing (`Pinker/Navarro/Field`)**, **rhetorically charitable (`Warburton`)**, **immune to AI autocomplete flattery (`Page`)**, and **humble enough (`Bloom/L. A. Paul`) to recognize where mathematical probabilities guide—yet never replace—conscious, value-aware human life**.',
        simpleAnswerHi:
          'यह `20-mark` का बड़ा उत्तर दर्शन, मनोविज्ञान और सांख्यिकी को एक सूत्र में पिरोता है: पहले दिखाएं कि `Pinker`, `Warburton` और `Bloom` (`2023 Ch. 8`) कैसे मानते हैं कि इंसान के `heuristics` सुधर सकते हैं—जैसे `natural frequencies` से `Base-Rate Neglect` और `Control/Replication` से `Post Hoc` भ्रम दूर होते हैं। फिर **Navarro (`2015`)** और **Field (`2012`)** के नियमों से समझाएं कि skewed डेटा पर `Median/IQR` क्यों बेहतर है, बड़ा `N` `Selection/Survivorship Bias` (`Wald`) क्यों नहीं मिटाता, और `HARKing`, `p = P(D|H₀)` व `Type I/II` में क्या सावधानी बरतनी है। आखिर में दो बड़ी सीमाएं उभारें: **Lydia Page (`2024`)** दिखाती हैं कि `ChatGPT` जैसे statistical AI में `Gricean` साझा समझ नहीं होती, और **L. A. Paul (`2014`)** बताती हैं कि `Transformative Experiences` में बाहरी `HBM` आंकड़े भी पहले-हाथ के अनुभव और बदलते मूल्यों की जगह नहीं ले सकते—इसलिए समझदार तर्क के लिए आंकड़ों की सटीकता के साथ दार्शनिक विनम्रता भी ज़रूरी है।',
        examinerNote:
          'Top-tier answers integrate **both quantitative exactness (`p = P(D|H0)`, Type I/II, natural frequencies, Median/IQR, Selection/Survivorship Bias)** AND **philosophical limits (`Page 2024` AI pragmatics + `L. A. Paul pp. 159–193` HBM/Transformative choice)** seamlessly.',
        sourceAnchor: 'Full SBC 1 Synthesis: Pinker (2021), Warburton (2000), Bloom (2023), Page (2024), Paul (2014), Navarro (2015), Field et al. (2012)',
      },
    ],
  },
};

export default suite;
