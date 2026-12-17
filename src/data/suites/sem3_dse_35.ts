import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem3_dse_35',
  code: 'DSE 35',
  semester: 3,
  title: 'Metaethics',
  guideWords: 'EXPRESSIVISM — ERROR THEORY — MORAL REALISM',
  orientation: {
    simpleOverview:
      'We argue about right and wrong every day: ’Is lying to protect a friend okay?’ or ’Should wealth be taxed more?’ Metaethics steps back one giant floor and asks what we are even doing when we say something is ’wrong’ or ’good.’ Are we stating an objective fact about the universe, like ’water boils at 100°C,’ or are we really just cheering and booing—expressing our feelings like ’Hooray for kindness!’ and ’Boo to cruelty!’? Across four units, we explore theories that treat moral talk as emotional expression, theories claiming all moral beliefs are actually false, theories insisting moral truths are real features of the world, and modern attempts to solve what makes morality genuinely binding.',
    simpleOverviewHi:
      'हम रोज़ इस बात पर बहस करते हैं कि ’दोस्त को बचाने के लिए झूठ बोलना सही है या गलत?’ या ’अमीरों पर ज़्यादा टैक्स लगना चाहिए या नहीं?’ **Metaethics** इन बहसों से एक मंज़िल ऊपर जाकर यह पूछती है कि जब हम किसी चीज़ को ’अच्छा’ या ’गलत’ कहते हैं, तो असल में हम कर क्या रहे होते हैं। क्या हम दुनिया की कोई ठोस हकीकत बता रहे होते हैं, जैसे ’पानी 100°C पर उबलता है’, या फिर हम सिर्फ अपनी भावनाएं जता रहे हैं—जैसे ’वाह, दयालुता जिंदाबाद!’ और ’क्रूरता हाय-हाय!’? चार units में हम **Non-cognitivism**, **Moral Error Theory** और **Relativism**, **Moral Realism**, और नैतिकता की असली ताकत व सच्चाई से जुड़े आधुनिक समाधानों को टटोलते हैं।',
    whatIsIt:
      '**Metaethics (`DU DSE 35 / CBCS PHIL 203`, 4 Credits)** steps one level *above* everyday normative debates (`“Is lying wrong?”`, `“Should we maximize utility?”`) to investigate the **semantic, metaphysical, psychological, and epistemological foundations of morality itself**. Does saying *“Cruelty is wrong”* describe an objective moral fact (`Cognitivism & Realism`), vent an emotional attitude (`Emotivism & Quasi-Realism`), utter a systematically false claim about non-existent queer properties (`Error Theory`), or implicitly invoke a local socio-bargaining convention (`Moral Relativism`)? Spanning **Hume, Ayer, Blackburn, Mackie, Harman, Moore, Antony & Garcia (2023), Michael Smith, and Robert Audi (2023)**, DSE 35 trains you to dissect moral language, agency, and reality with analytical precision.',
    whyItMatters:
      'Every moral conviction, legal statute, and human-rights claim presupposes metaethical commitments that most speakers never notice. First, **the semantic–motivational puzzle**: why does judging *“I ought to return this wallet”* typically incline you to act, unlike judging *“Water boils at 100°C”* (`Hume’s Motivation Argument & Michael Smith’s Moral Problem`)? Second, **the logical–linguistic puzzle**: if moral sentences merely express boo/hurrah feelings (`Ayer`), how can we run valid deductive arguments like *“If lying is wrong, getting your brother to lie is wrong; lying is wrong; ⊢ getting your brother to lie is wrong”* (`Blackburn & the Frege–Geach Problem`)? Third, **the ontological–explanatory puzzle**: if objective values existed out there in the universe, how could purely natural brains ever detect them, and do moral facts actually *explain* anything we observe (`Mackie’s Queerness, Harman’s Relativism, Moore’s Open Question, Antony & Garcia’s Naturalism, Audi’s Explanatory Roles`)?',
    unitArc:
      '**Unit 1 (*Moral non-cognitivism and its varieties*)** launches the anti-realist semantic turn from **David Hume’s** anti-rationalist moral psychology (`Slave of the Passions` & `Is–Ought Guillotine`) through **A. J. Ayer’s** verificationist **Emotivism** to **Simon Blackburn’s** sophisticated **Quasi-Realism** answering the **Frege–Geach Problem**. **Unit 2 (*Metaphysics of ethics and logical form of moral relativism*)** turns from non-cognitivism to **cognitivist anti-realism**: **J. L. Mackie’s Error Theory** (`Moral judgments claim objective prescriptivity, and all such claims are false`) and **Gilbert Harman’s Moral Relativism** (`inner moral judgments as implicitly indexed to shared motivational agreements`). **Unit 3 (*Moral realism and its varieties*)** mounts the positive realist counter-offensive, contrasting **G. E. Moore’s Ethical Non-Naturalism** (`Indefinability of “Good,” Naturalistic Fallacy, Open Question Argument`) against **Louise Antony & Ernesto V. Garcia’s (2023)** contemporary defense of **Ethical Naturalism**. **Unit 4 (*The status of morality*)** synthesizes the entire architecture around moral objectivity and naturalistic reduction through **Michael Smith’s** dispositional rational-convergence realism (`The Moral Problem` triad) and **Robert Audi’s (2023)** pluralist defense of **the Explanatory Roles of Moral Facts**, alongside suggested dialogues with **Foot, McDowell, Horwich, Foster & Schroeder, and Shafer-Landau**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Metaethics vs. Normative Ethics, Hume’s Fork & Emotivism, Moore’s Open Question',
        competency:
          'Distinguish **first-order normative ethics** from **second-order metaethics** (`semantics, metaphysics, moral psychology, epistemology`), state **Hume’s Is–Ought Gap** and **Ayer’s Emotivism (`Boo/Hurrah`)**, define **Mackie’s Error Theory** and **Harman’s Relativism**, and formulate **Moore’s Open Question Argument** against simple analytic definitions of `“good”`.',
        diagnosticCheck:
          'Why do **Ayer’s Emotivism** and **Mackie’s Error Theory** BOTH count as **moral anti-realism** even though they give **opposite** answers to whether moral sentences have truth-values?',
      },
      {
        tier: 'Intermediate',
        focus: 'Frege–Geach Problem (`Blackburn`), Queerness (`Mackie`) & Inner Judgments (`Harman`)',
        competency:
          'Reconstruct **Geach’s embedding challenge** against pure emotivism and **Blackburn’s Quasi-Realist logic of attitudes (`H! / B!`)**, separate **Mackie’s Argument from Relativity** from both strands (`metaphysical & epistemological`) of his **Argument from Queerness**, and explain **Harman’s logical-form analysis of `“ought to do”` (`inner judgments`)** vs. moral absolutism.',
        diagnosticCheck:
          'Why does **Gilbert Harman** deny we can properly make an **inner judgment** (`“Hitler ought not to have done that”`) against someone completely outside our implicit motivational agreement?',
      },
      {
        tier: 'Advanced',
        focus: 'Synthetic Naturalism (`Antony & Garcia 2023`), Smith’s Triad & Audi’s Explanatory Roles (2023)',
        competency:
          'Show how **Antony & Garcia (2023)** bypass **Moore’s Open Question Argument** via **synthetic *a posteriori* property identities** (`analogous to water = H₂O`), reconstruct **Michael Smith’s (2007) inconsistent triad (`Objectivity, Motivational Internalism, Humean Theory of Motivation`)**, and evaluate **Robert Audi’s (2023)** distinction between **causal-scientific** and **rational/intentional/normative explanation** against Harman’s challenge.',
        diagnosticCheck:
          'How does **Michael Smith’s** distinction between *normative reasons* (`what my fully rational self would desire I do`) and *motivating reasons* (`belief + desire`) rescue **Moral Realism** without abandoning the **Humean Theory of Motivation**?',
      },
      {
        tier: 'Expert',
        focus: 'Creeping Minimalism, Quasi-Realism vs. Deflationism & Explanatory Pluralism',
        competency:
          'Diagnose subtle frontier traps: **Blackburn’s Quasi-Realism vs. Horwich’s (2023) Deflationary Metaethics** (`does minimalist truth blur expressivism into realism? — the “Problem of Creeping Minimalism”`); **Mackie’s Error Theory vs. Foot’s (2007) Hypothetical Imperatives**; **McDowell’s (2007) Secondary-Quality Realism vs. Cornell/Naturalist reduction**; and **Audi’s (2023)** response to epiphenomenalist charges against moral non-naturalism.',
        diagnosticCheck:
          'Explain why **Quasi-Realism (`Blackburn`)** risks collapsing into **Minimalist Cognitivism (`Horwich 2023`)** once expressivists help themselves to truth-predicates, moral beliefs, and mind-independence claims.',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: MORAL NON-COGNITIVISM AND ITS VARIETIES
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Moral non-cognitivism and its varieties',
      whatThisUnitCovers:
        'Traces the non-cognitivist tradition from **David Hume’s (2007)** *Treatise* account of passion, motivation, and the *is–ought* gap (`pp. 8–17`), through **A. J. Ayer’s (2007)** logical-positivist **Emotivism** (`pp. 18–24`), to **Simon Blackburn’s (2006)** **Quasi-Realism** confronting the **Frege–Geach Problem** (`pp. 349–360`).',
      simpleIntro:
        'Imagine knowing every single physical fact about a crime—who pulled the trigger, how fast the bullet moved, what pain followed—and still feeling that something crucial is missing until you care. Why can’t cold facts alone push us to act? This unit examines ’non-cognitivism,’ the view that moral statements are not true-or-false reports about reality at all. Starting with David Hume’s insight that reason is the slave of our passions, we see how emotivists treat moral claims as bursts of feeling, and how modern ’quasi-realists’ try to explain why our emotional judgments still sound and behave just like everyday truths.',
      simpleIntroHi:
        'सोचिए आप किसी अपराध की एक-एक भौतिक जानकारी जानते हैं—गोली किसने चलाई, कितनी रफ्तार से चली, कितना दर्द हुआ—फिर भी जब तक आपके दिल में परवाह या गुस्सा न जागे, सिर्फ आंकड़े आपको कुछ करने के लिए नहीं उकसाते। ठंडे तथ्य अकेले हमें काम करने के लिए क्यों नहीं धकेल सकते? यह unit **Moral Non-Cognitivism** की पड़ताल करती है, जो मानती है कि नैतिक वाक्य सच्चे या झूठे तथ्य नहीं बताते। **David Hume** की इस बात से शुरू करके कि तर्क भावनाओं का सेवक है, हम **Ayer** के **emotivism** और **Blackburn** के **quasi-realism** तक जाते हैं।',
      readingGuides: [
        {
          citation: 'Hume (2007); Ayer (2007); Blackburn (2006)',
          simpleTakeaway:
            'Hume argues that facts alone never motivate us—desire and feeling move us, and you cannot jump from what ’is’ to what ’ought’ to be. Ayer pushes this further: saying ’stealing is wrong’ is just like yelling ’Stealing—ugh!’ Blackburn shows how expressing attitudes can still follow logical rules, though critics test this with tricky ’if-then’ sentences.',
          deepInsight:
            'Hume’s motivational internalism and Is–Ought Guillotine ground anti-rationalism, which Ayer radicalizes via logical-positivist emotivism. Blackburn’s quasi-realism builds realist-sounding logical discourse from projective attitudes, directly confronting the Frege–Geach embedding problem: explaining how unasserted moral clauses preserve uniform meaning inside conditionals and valid inferences.',
          simpleTakeawayHi:
            '**Hume** कहते हैं कि अकेले तथ्य हमें कभी कदम उठाने को मजबूर नहीं करते—हमें हमारी इच्छा और भावना चलाती है, और आप ’क्या है’ (**is**) से सीधे ’क्या होना चाहिए’ (**ought**) पर छलांग नहीं लगा सकते। **Ayer** इसे और तेज़ करते हुए कहते हैं कि ’चोरी गलत है’ कहना बस ’चोरी—छी!’ चिल्लाने जैसा है। **Blackburn** दिखाते हैं कि भावनाएं जताने के बावजूद नैतिक बहस तर्क के नियमों पर कैसे चल सकती है, हालांकि ’अगर-तो’ वाले वाक्य उनके सामने बड़ी चुनौती रखते हैं।',
          deepInsightHi:
            '**Hume** के **motivational internalism** और **Is–Ought Guillotine** से **anti-rationalism** की नींव पड़ती है, जिसे **Ayer** logical positivism के **verificationist emotivism** में बदल देते हैं। आगे **Blackburn** का **quasi-realism** projective भावनाओं से ही सच और तर्क जैसी नैतिक भाषा गढ़ने की कोशिश करता है, लेकिन इसका सीधा मुकाबला **Frege–Geach embedding problem** से होता है—यानी बिना दावा किए ’if-then’ वाक्यों में नैतिक शब्दों का एक जैसा अर्थ कैसे बना रहे।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Hume’s Classical Anti-Rationalism: Motivation, Passions & the Is–Ought Guillotine',
          tier: 'Basic',
          simpleBasicsHi:
            'मान लीजिए आपके हाथ में दुनिया का सबसे सटीक GPS नक्शा है जो हर गड्ढे और दूरी को मिलीमीटर में दिखाता है (**Reason**)। क्या वह नक्शा अकेला आपको उत्तर की तरफ गाड़ी चलाने को मजबूर कर सकता है? बिल्कुल नहीं—जब तक आपके अंदर कहीं जाने की चाहत (**Passion**) न हो! **David Hume** यही कहते हैं: **Reason** अकेला सुस्त है और भावनाओं का गुलाम है; इसलिए नैतिकता सिर्फ ठंडे दिमाग से नहीं, बल्कि हमारी संवेदना और भावना (**sentiment**) से निकलती है।',
          simpleDeepHi:
            '**Hume** (*Treatise*, Shafer-Landau 2007, pp. 8–17) दो गहरे तर्क देते हैं: पहला, **Motivation Argument**—तर्क सिर्फ गणित या कारण-नतीजे के तथ्य दिखाता है, लेकिन नैतिक निर्णय हमें काम करने या रुकने की प्रेरणा देते हैं, जो सिर्फ **desire/passion** कर सकती है। दूसरा, **Is–Ought Guillotine**—कई लेखक पहले बताते हैं कि दुनिया कैसी ’है’ (*is*), और अचानक लिख देते हैं कि क्या ’होना चाहिए’ (*ought*), जबकि बिना किसी नई भावना या मूल्य के ’is’ से ’ought’ का तार्किक निष्कर्ष कभी नहीं निकल सकता।',
          layer1_whatIsIt:
            'In *A Treatise of Human Nature* (`Book II, 3.3 & Book III, 1.1`; Shafer-Landau 2007, pp. 8–17), **David Hume** argues that **reason alone is motivationally inert** (*“reason is, and ought only to be the slave of the passions”*) and therefore **cannot be the ultimate source of moral distinctions**. Because morality actively moves us to act and restrain ourselves—while pure reason merely discovers relations of ideas or matters of fact—moral judgments must spring from **sentiment/passion** rather than rational deduction, famously sealed by Hume’s **Is–Ought Guillotine**: you cannot validly deduce a prescriptive **`ought`** strictly from descriptive **`is`** premises.',
          layer2_whyItMattersAndAnalogy:
            'Imagine holding the world’s sharpest GPS map showing every cliff, bridge, and distance to the millimeter (`Reason`). Does the map *by itself* make you drive north rather than east? **Never!** Without a prior destination or desire (`Passion`), a GPS map sits completely idle. Hume applies this exact insight to morality: pure reasoning calculates means to ends (*“If I want to stay healthy, poison kills”*) and checks factual truth (*“This liquid is arsenic”*), yet only a felt **sentiment of approval or disapproval** supplies the motivational spark that makes murder hateful or benevolence admirable—earning Hume the title forefather of **Non-Cognitivism** and **Humean Moral Psychology**.',
          layer3_deepMechanism:
            'Follow **Hume’s two interlocking arguments (`2007, pp. 8–17`)**:\n**(1) The Motivation Argument (*Of the Influencing Motives of the Will*):** *(a)* Reason deals strictly with demonstrative relations of ideas (`mathematics`) or probable causal matters of fact (`empirical science`), both purely **truth-apt and motivationally passive**. *(b)* A passion is an **original existence** (`not a representative copy of any external fact`)—hence reason can never directly *oppose* a passion except by showing a false factual belief about its object or inefficient means. *(c)* Since **morals have an immediate influence on actions and affections**, while reason alone never produces or prevents an action (`*Moral Distinctions Not Derived from Reason*`), **moral distinctions are not derived from reason**.\n**(2) The *Is–Ought* Gap (`Treatise III.1.1`):** Hume observes authors routinely slide from statements of **`is` / `is not`** (`descriptive facts about God or human affairs`) to **`ought` / `ought not`** (`moral prescriptions`) without explaining how a *new relation* can validly be deduced from entirely different premises.',
          layer4_dialecticalObjections:
            'Ethical rationalists (**Kant**, **Shafer-Landau 2007**, **Michael Smith**) mount two sharp counterattacks: *(1)* **Externalism about motivation** denies Hume’s premise that moral judgments *always* motivate on their own—maybe a depressed or amoral agent (`amoralist`) cognitively recognizes moral truth without caring; *(2)* **Anti-Humean rationalism** insists recognizing a decisive practical reason (`e.g., “Your child is drowning”`) can *generate* a rational motivation directly without needing a pre-existing brute urge (`as Nagel argues with “motivated desires”`). Meanwhile, **Philippa Foot (2007)** argues moral imperatives operate as *hypothetical* reasons contingent on agent ends, whereas **John Searle** tried crossing *is* to *ought* via institutional promises (`“Jones uttered ‘I hereby promise’ → Jones ought to pay”`).',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Hume 2007`):** Do NOT misread Hume as claiming *reason has zero role in ethics*! Hume explicitly emphasizes reason informs passions by **correcting false causal/factual beliefs** (*“Wait, that fruit isn’t poisonous!”*). Also distinguish two readings of **Hume’s Law (`No Ought from Is`)**: *(a)* strict **logical conservatism** (`valid deductions contain nothing in conclusion not already in premises`), vs. *(b)* **semantic anti-naturalism** (`moral concepts are fundamentally non-descriptive`). Note too that Hume’s own positive theory (`universalizable sympathy / moral sense`) is often classified as **Sentimentalist Subjectivism** rather than twentieth-century pure expressivism!',
          primarySource: 'David Hume (2007), "Of the Influencing Motives of the Will; Moral Distinctions Not Derived from Reason," in Shafer-Landau (Ed.), pp. 8–17',
          recallAnchor: '**Hume (2007):** Reason discovers truth/means yet is **“slave of the passions”** (`inert`); morals **motivate** → morals rest on **sentiment**, and **no `ought` follows from bare `is`**!',
        },
        {
          id: 'u1_c2',
          name: 'A. J. Ayer’s Verificationist Emotivism: Ethical Statements as Non-Cognitive Expressions',
          tier: 'Basic',
          simpleBasicsHi:
            'इन दो वाक्यों को देखिए: (1) ’मुझे पालक पसंद नहीं है’ और (2) ’छी! पालक!’ पहला वाक्य आपके मन के बारे में एक जांचने लायक रिपोर्ट है, जो सच या झूठ हो सकती है। लेकिन दूसरा वाक्य कोई जानकारी नहीं दे रहा—वह बस आपकी भावना बाहर निकाल रहा है! **A. J. Ayer** कहते हैं कि ’चोरी करना गलत है’ कहना भी किसी तथ्य या खुद के बारे में रिपोर्ट नहीं, बल्कि ’चोरी—छी!’ जैसा **non-cognitive emotive expression** है।',
          simpleDeepHi:
            '**Ayer** (*Language, Truth and Logic*, Ch. 6) **Logical Positivism** के **Verification Criterion of Meaning** को इस्तेमाल करते हैं: जो बात न तो परिभाषा से सच हो (**analytic**) और न प्रयोग/इंद्रियों से जांची जा सके (**empirically verifiable**), वह तथ्यात्मक रूप से अर्थहीन है। इससे **Naturalism** और **Intuitionism** दोनों बाहर हो जाते हैं, और नैतिक वाक्य न तो सच होते हैं न झूठ—वे केवल भावना प्रकट करते हैं और दूसरों को वैसा ही महसूस करने के लिए उकसाते हैं।',
          layer1_whatIsIt:
            'In *"A Critique of Ethics"* (`Chapter 6 of Language, Truth and Logic`, Shafer-Landau 2007, pp. 18–24), **A. J. Ayer** deploys **Logical Positivism’s Verification Criterion of Meaning** to argue that **pure moral judgments are neither empirically verifiable nor analytically true—and therefore are literally cognitively meaningless (`non-truth-apt`)**. Rather than reporting inner psychological feelings (`Subjectivism`) or non-natural facts (`Moore`), saying *“Stealing money is wrong”* merely **expresses** moral disapproval (`like shouting “Stealing money!!” in a horrified tone`) and **evokes** similar feelings in listeners (**Emotivism / Boo–Hurrah Theory**).',
          layer2_whyItMattersAndAnalogy:
            'Compare two sentences: *(1)* *“I dislike spinach”* vs. *(2)* *“Ugh! Spinach!”* The first sentence is a **factual autobiographical report** (`true or false depending on my psychology`). The second isn’t a statement about me at all—it’s an **emotional exclamation**! Ayer spots why crude **Subjectivism** (`“X is good = I approve of X”`) fails **G. E. Moore’s disagreement test**: if you say *“Capital punishment is right”* and I say *“No, it’s wrong,”* on Subjectivism we wouldn’t contradict each other (`“I like it”` vs. `“I dislike it”` are both true!). Ayer tries escaping via **Emotivism**: moral words add **zero factual content** beyond the empirical event—they act like expressive punctuation (`Hurrah!` / `Boo!`), aiming to stir action and emotion.',
          layer3_deepMechanism:
            'Trace **Ayer’s (`2007, pp. 18–24`) four-step elimination**:\n**(1) Verificationist Dichotomy (`Hume’s Fork sharpened`):** Every cognitively meaningful proposition is either **(a) Analytic *a priori*** (`tautologies true by definition, e.g., “All bachelors are unmarried”`) or **(b) Synthetic *a posteriori*** (`empirically testable by sense-observation`).\n**(2) Refuting Naturalism & Subjectivism:** Ayer agrees with **Moore** that moral predicates cannot be translated without loss into empirical facts (`“pleasure”` or `“my approval”`), because it never self-contradicts to deny that what is pleasant or approved is good.\n**(3) Refuting Moorean Intuitionism:** Claims about mysterious non-natural properties (`“goodness”`) fail verification completely—two disputants claiming opposite “intuitions” have **no empirical criterion** to settle who is right.\n**(4) Emotivist Conclusion:** Since normative ethical sentences (`“You acted wrongly in stealing that money”`) add nothing factual to *“You stole that money,”* the ethical predicate **`“wrong”` has strictly emotive (`expressive + evocative`) meaning**, so genuine moral dispute is actually **disagreement over empirical facts** (`e.g., consequences`) rather than pure values!',
          layer4_dialecticalObjections:
            'Three devastating objections toppled classical **Ayerian Emotivism**:\n**(1) Self-Refutation of Verificationism:** Ayer’s own **Verification Criterion** is neither analytic nor empirically verifiable!\n**(2) Moral Argument & Reason (`C. L. Stevenson / Blackburn`):** If moral disagreements reduce to empirical disputes plus bare shouting (`“Boo!”`), why do we earnestly argue over pure value principles (`“Even if torture stops a riot, is it right?”`) where all empirical facts are agreed?\n**(3) The Frege–Geach Problem (`Geach 1965`):** Emotivism fails miserably inside **unasserted logical contexts** like conditionals (*“If lying is wrong, getting your little brother to lie is wrong”*) where the speaker is NOT expressing disapproval of lying!',
          layer5_expertFrontierAndTrap:
            '**Critical Distinction Trap (`Subjectivism vs. Emotivism`):** NEVER confuse **Speaker Subjectivism** (`Cognitivist! “X is wrong” = true factual statement “I disapprove of X”`) with **Ayer’s Emotivism** (`Non-Cognitivist! “X is wrong” = neither true nor false; it expresses disapproval rather than asserting that I have disapproval`). Notice also Ayer’s surprising claim about **moral argument (`pp. 22–24`)**: Ayer insists people *never* actually argue about ultimate pure values—whenever we seem to argue morally, we’re really arguing over **factual consequences or motives** (`assuming shared background moral attitudes`)!',
          primarySource: 'A. J. Ayer (2007), "A Critique of Ethics," in Shafer-Landau (Ed.), pp. 18–24',
          recallAnchor: '**Ayer (2007):** Verificationism rules out both **Naturalism** and **Intuitionism** → moral terms are **non-cognitive emotive expressions (`not autobiographical reports`)**.',
        },
        {
          id: 'u1_c3',
          name: 'Simon Blackburn’s Quasi-Realism & the Frege–Geach Embedding Problem',
          tier: 'Intermediate',
          simpleBasicsHi:
            'अगर ’चोरी गलत है’ का मतलब सिर्फ ’चोरी—हाय-हाय!’ है, तो फिर ये दोनों वाक्य सोचिए: (1) ’बिल्ली को सताना गलत है’, और (2) ’अगर बिल्ली को सताना गलत है, तो छोटे भाई से बिल्ली को सतावाना भी गलत है।’ दूसरे वाक्य में आप कुछ बोलकर भावना नहीं जता रहे, बस ’अगर-तो’ की शर्त रख रहे हैं—इसे **Frege–Geach Problem** कहते हैं। **Simon Blackburn** अपने **Quasi-Realism** से समझाते हैं कि कैसे भावनावादी होकर भी हम सच, तर्क और नियमों की तरह नैतिक बात कर सकते हैं।',
          simpleDeepHi:
            '**Blackburn** (2006, pp. 349–360) बताते हैं कि नैतिक शब्द किसी तथ्य के बजाय हमारे **conative sensibilities** (जैसे *H!* यानी वाह और *B!* यानी छी) को जताते हैं। **Frege–Geach** चुनौती का हल देने के लिए वे ’if P is wrong, then Q is wrong’ जैसे conditionals को उच्च स्तर के रवैये (**higher-order attitudes**) के रूप में गढ़ते हैं—जो दोनों भावनात्मक रुख को आपस में जोड़ते हैं, ताकि गलत तार्किक निष्कर्ष निकालना दिमाग की एक **fractured practical commitment** बन जाए।',
          layer1_whatIsIt:
            'In *"The Frege–Geach Problem"* (`Fisher & Kirchin 2006, pp. 349–360`), **Simon Blackburn** defends **Quasi-Realism**: a sophisticated **non-cognitivist (`projectivist`)** program that starts strictly from **Humean expressive attitudes** yet earns the right to speak *as if* moral truths, propositions, validity, and mind-independence exist! To rescue non-cognitivism from **Peter Geach’s famous embedding objection** (`that emotivism breaks moral modus ponens by equivocating between asserted and unasserted occurrences of “wrong”`), Blackburn constructs a **logic of expressive commitments (`H! / B!` attitudes)** showing moral inconsistency is a practical clash of *combining incompatible sensibilities*.',
          layer2_whyItMattersAndAnalogy:
            'Consider this rock-solid moral deduction:\n- **P1:** *Tormenting the cat is wrong.*\n- **P2:** *If tormenting the cat is wrong, getting your little brother to torment the cat is wrong.*\n- **Conclusion:** *Therefore, getting your little brother to torment the cat is wrong.*\nNotice **Geach’s trap**! In **P1**, an emotivist says *“Tormenting the cat is wrong”* means **`Boo!(tormenting the cat)`**. Wait—what does *“tormenting the cat is wrong”* mean inside the *if*-clause of **P2**?! A speaker saying **P2** isn’t booing cat-tormenting (`maybe she thinks it’s fine!`); she’s only linking two conditionals! If the phrase means `Boo!` in P1 and something descriptive or neutral in P2, the argument commits the **fallacy of equivocation** (`four terms`) and collapses! **Blackburn’s brilliance:** He explains **P2** not as describing spooky moral facts, but as **expressing a higher-order attitude toward combinations of attitudes** (`“Boo! to anyone who disapproves of tormenting the cat WITHOUT also disapproving of getting little brother to do it!”`).',
          layer3_deepMechanism:
            'Master **Blackburn’s Quasi-Realist architecture (`2006, pp. 349–360`)**:\n**(1) Expressivist Semantics (`H!` = Hurrah / `B!` = Boo):** Moral predicates express **conative sensibilities (`practical endorsements/rejections`)** rather than representational beliefs.\n**(2) Blackburn’s Conditional Logic (`Spreading Sensibilities`):** Represent **`“If p is wrong, then q is wrong”`** as **`H!(|B!(p)| ; |B!(q)|)`** (`or disapproving the fractured combination B!(p) ∧ ¬B!(q)`): endorsing a mental disposition tying disapproval of `p` (`tormenting`) to disapproval of `q` (`abetting`).\n**(3) Solving *Modus Ponens* Without Truth-Conditions:** Anyone who holds **`B!(p)`** (`P1`), holds **`H!(B!(p) → B!(q))`** (`P2`), yet refuses **`B!(q)`** (`¬C`) exhibits a **fractured, practically incoherent sensibility** (`violating one’s own endorsed commitment!`). Logical validity in moral reasoning is thus explained via **consistency of attitudes** rather than objective moral truth-tables!\n**(4) Earning Realist Talk (`Quasi-Realism`):** By projecting attitudes onto the world and adopting minimalist truth-talk (`“‘Lying is wrong’ is true” ≈ endorsing that lying is wrong`), quasi-realists even affirm **counterfactual moral stability** (*“Even if I came to approve of kicking dogs, kicking dogs would STILL be wrong!”* = expressing current horror at the hypothetical version of myself who would approve cruelty).',
          layer4_dialecticalObjections:
            'Two heavyweight challenges pressure **Blackburn’s Quasi-Realism**:\n**(1) Bob Hale & Mark van Roojen (`Logical vs. Pragmatic Inconsistency`):** Wait—disapproving of someone who holds `B!(p) ∧ ¬B!(q)` looks like a **moral/pragmatic failing** (`like hypocrisy`), NOT a **strict logical contradiction** (`like claiming P and ¬P`)! If someone accepts P1 and P2 yet refuses the conclusion, she seems *morally defective*, whereas in descriptive logic she commits a *logical error* (`Blackburn later shifts toward “tree-structured commitment semantics” / Allan Gibbard’s norm-acceptance worlds to tighten logical necessity`).\n**(2) The Problem of Creeping Minimalism (`Dreier / Horwich 2023`):** Once Quasi-Realism adopts minimalist truth (`“‘P is wrong’ is true iff P is wrong”`), moral beliefs, and moral facts, **what substantive difference remains between Quasi-Realism and full-blown Moral Realism?**',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Error Theory vs. Quasi-Realism`):** Both **Mackie (`Unit 2`)** and **Blackburn (`Unit 1`)** are **anti-realist projectivists** (`agreeing values aren’t out there in nature independent of us!`). Yet **Mackie** thinks ordinary moral discourse **commits a semantic mistake** (`presupposing objective prescriptivity → Error Theory`), whereas **Blackburn’s Quasi-Realism** insists ordinary moral talk **does NOT assert metaphysical queerness**—properly understood as expressive commitment, ordinary moral truth-talk is **perfectly legitimate and error-free**!',
          primarySource: 'Simon Blackburn (2006), "The Frege–Geach Problem," in Fisher & Kirchin (Eds.), pp. 349–360',
          recallAnchor: '**Blackburn (2006):** **Frege–Geach** tests unasserted `“if X is wrong...”` conditionals; **Quasi-Realism** models conditionals as **higher-order attitudes linking sensibilities**, making invalid moral reasoning a **fractured practical commitment**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Hume’s Motivational Argument Against Ethical Rationalism',
          proponent: 'David Hume',
          sourceWork: 'A Treatise of Human Nature, II.3.3 & III.1.1 (Shafer-Landau 2007, pp. 8–17)',
          premises: [
            'P1 (Motivational Internalism of Morals): Moral judgments exert an immediate practical influence on human actions and affections (producing or preventing action).',
            'P2 (Inertness of Pure Reason): Reason alone—concerned solely with demonstrative relations of ideas or empirical matters of fact—can never by itself produce an action or directly oppose a passion.',
          ],
          bridgeRule:
            'If X essentially possesses a causal/motivational property (influencing the will directly) that Y essentially lacks, X cannot be derived solely from Y.',
          conclusion:
            'Therefore, moral distinctions are not derived from reason; their ultimate ground lies in sentiment / moral feeling.',
          classicObjection:
            'Moral Externalists and Anti-Humean Rationalists (`Michael Smith, Thomas Nagel, Russ Shafer-Landau`) reject P2 (`arguing rational recognition of a practical reason can generate motivation`) or weaken P1 (`arguing amoralists grasp moral truths without feeling moved`).',
          counterReply:
            'Humeans reply that apparent cases of “reason motivating” covertly presuppose a standing background desire (e.g., to act rationally or care for one’s future), and genuine amoralists use moral words merely in an “inverted-commas” sociological sense.',
          simpleSummaryHi:
            'Hume का कहना है कि नैतिक फैसले हमारे कामों और भावनाओं को सीधे प्रभावित करते हैं (Motivational Internalism), जबकि शुद्ध reason सिर्फ विचारों के रिश्ते या तथ्यों को खोजती है और खुद से कोई इच्छा या एक्शन पैदा नहीं कर सकती (motivationally inert)। इसलिए नैतिक फर्क reason से नहीं, बल्कि भावना (sentiment) से निकलते हैं। अगर anti-Humean rationalists (जैसे Smith, Nagel, Shafer-Landau) कहें कि तर्क भी सीधे प्रेरित कर सकता है, तो Humeans जवाब देते हैं कि वहां भी पीछे कोई न कोई background desire (जैसे सही काम करने की चाहत) छिपी होती है।',
        },
        {
          id: 'u1_a2',
          title: 'The Frege–Geach Argument & Blackburn’s Expressivist Reply',
          proponent: 'Peter Geach (objection) & Simon Blackburn (quasi-realist reply)',
          sourceWork: 'Simon Blackburn (2006), "The Frege–Geach Problem" (Fisher & Kirchin, pp. 349–360)',
          premises: [
            'P1 (Semantic Uniformity Requirement): In valid modus ponens (“Tormenting cats is wrong; if tormenting cats is wrong, getting your brother to do it is wrong; ⊢ getting your brother to do it is wrong”), “tormenting cats is wrong” must carry the exact same meaning whether asserted alone or embedded in an if-clause.',
            'P2 (Emotivist Failure): Pure emotivism defines “X is wrong” as a speech-act force (“Boo! X”), which vanishes inside unasserted antecedents—seemingly rendering moral modus ponens invalid by equivocation.',
            'P3 (Blackburn’s Higher-Order Attitude Bridge): An embedded moral conditional expresses an endorsement of a linked disposition of sensibilities: disapproving anyone who holds B!(tormenting) while failing to hold B!(getting brother to torment).',
          ],
          bridgeRule:
            'An agent who affirms P1 (`B!(p)`), affirms P2 (`H!(B!(p) → B!(q))`), yet refuses Conclusion (`¬B!(q)`) suffers a self-contradictory, fractured practical commitment.',
          conclusion:
            'Therefore, Quasi-Realism preserves the logical validity of embedded moral inferences without invoking truth-apt moral facts.',
          classicObjection:
            'Hale and van Roojen object that failing to keep one’s attitudes consistent with a higher-order disapproval is merely *moral hypocrisy* or pragmatic clash, not *semantic/logical validity* (since `B!(p)` and `¬B!(q)` aren’t truth-functional contradictions).',
          counterReply:
            'Quasi-realists respond that semantic meaning itself is exhaustively determined by inferential/commitment roles (tying logic directly to permissible combinations of states of mind rather than exclusively to representational truth-tables).',
          simpleSummaryHi:
            'Frege–Geach argument दिखाता है कि अगर "wrong" का मतलब सिर्फ एक भावनात्मक नारा ("Boo!") है, तो "अगर झूठ बोलना गलत है..." जैसे unasserted if-clauses में वह अर्थ गायब हो जाता है और moral modus ponens टूट जाता है। Simon Blackburn अपनी **Quasi-Realism** में इसे ऐसे बचाते हैं कि moral conditionals एक higher-order attitude (एक खास संवेदनशीलता का समर्थन) दिखाते हैं; इसलिए नियम मानकर भी निष्कर्ष से मुकरना अपनी ही व्यावहारिक प्रतिबद्धता में टकराव पैदा करता है। Hale और van Roojen इसे सिर्फ पाखंड (hypocrisy) कहते हैं, जिस पर quasi-realists जवाब देते हैं कि अर्थ खुद inferential commitments से ही तय होता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Non-Cognitivism',
          tradition: 'Analytic Metaethics (Hume, Ayer, Blackburn)',
          literalMeaning: 'Not yielding knowledge or belief.',
          technicalMeaning: 'The semantic-psychological thesis that moral utterances do not express truth-apt cognitive beliefs describing moral facts, but rather non-cognitive conative states (emotions, desires, commitments, norms).',
          simpleMeaningHi:
            '**Non-Cognitivism** वह सिद्धांत है जिसके अनुसार नैतिक वाक्य किसी तथ्य के बारे में सच या झूठ होने वाले beliefs नहीं बताते, बल्कि हमारी भावनाओं, इच्छाओं या प्रतिबद्धताओं को प्रकट करते हैं।',
          contrastTerm: 'Moral Cognitivism',
          sourceAnchor: 'Unit 1: Ayer (2007), pp. 18–24; Blackburn (2006), pp. 349–360',
        },
        {
          term: 'Is–Ought Guillotine (`Hume’s Law`)',
          tradition: 'Empiricist Moral Philosophy (David Hume)',
          literalMeaning: 'Sharp blade severing descriptive “is” from prescriptive “ought.”',
          technicalMeaning: 'The logical-metaethical thesis that no purely descriptive set of non-moral premises (`is`) can by itself deductively entail a normative moral conclusion (`ought`).',
          simpleMeaningHi:
            '**Is–Ought Guillotine** (Hume’s Law) वह तार्किक नियम है कि केवल तथ्यात्मक ("is") वाक्यों से कभी भी नैतिक आदेश वाले ("ought") निष्कर्ष को सीधे deduce नहीं किया जा सकता।',
          contrastTerm: 'Ethical Naturalism / Institutional Derivation (`Searle`)',
          sourceAnchor: 'Unit 1: Hume (2007), Treatise III.1.1, pp. 16–17',
        },
        {
          term: 'Emotivism (`Boo–Hurrah Theory`)',
          tradition: 'Logical Positivism (A. J. Ayer)',
          literalMeaning: 'Meaning grounded in emotional expression.',
          technicalMeaning: 'Ayer’s non-cognitivist view that moral terms add no factual content to propositions, serving purely to express the speaker’s feelings and evince similar attitudes/actions in hearers.',
          simpleMeaningHi:
            'Ayer का **Emotivism** (Boo–Hurrah Theory) कहता है कि नैतिक शब्द कोई तथ्य नहीं जोड़ते, बल्कि सिर्फ बोलने वाले की भावना जताते हैं और सुनने वाले में वैसी ही भावना जगाते हैं; यह Speaker Subjectivism से अलग है।',
          contrastTerm: 'Speaker Subjectivism (`“X is good” = “I approve X”`)',
          sourceAnchor: 'Unit 1: Ayer (2007), pp. 18–24',
        },
        {
          term: 'Quasi-Realism',
          tradition: 'Contemporary Expressivism (Simon Blackburn)',
          literalMeaning: '“As-if” Realism.',
          technicalMeaning: 'The projectivist enterprise that begins with purely non-cognitive attitudes (`anti-realist metaphysics`) yet constructs semantic and logical tools earning the right to moral truth, conditionals, and objectivity-talk.',
          simpleMeaningHi:
            '**Quasi-Realism** (Blackburn) गैर-तथ्यात्मक रवैयों (anti-realist) से शुरू होकर भी ऐसे तार्किक और भाषाई नियम बनाती है जिससे हम नैतिक सच और तर्क के "as-if" realist ढंग से बात कर सकें।',
          contrastTerm: 'Moral Error Theory (`Mackie`) & Robust Moral Realism',
          sourceAnchor: 'Unit 1: Blackburn (2006), pp. 349–360',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: METAPHYSICS OF ETHICS AND LOGICAL FORM OF MORAL RELATIVISM
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Metaphysics of ethics and logical form of moral relativism',
      whatThisUnitCovers:
        'Examines cognitivist anti-realism and relativistic semantics through **J. L. Mackie’s (2007)** **Moral Error Theory** (*"The Subjectivity of Values"*, pp. 25–35 — Relativity & Queerness arguments) and **Gilbert Harman’s (2007)** **Moral Relativism** (*"Moral Relativism Defended"*, pp. 41–50 — inner judgments & implicit bargaining agreements).',
      simpleIntro:
        'What if people who say ’murder is objectively wrong’ really are trying to state a fact—just like people who once talked about witches or unicorns—and yet there are simply no such things as objective moral facts in the universe? That startling position is called ’moral error theory.’ In this unit, we examine why J. L. Mackie believed ordinary moral language commits us to spooky, built-in ’must-do’ rules that science can never find, and how Gilbert Harman argued that morality works more like an unspoken social bargain among groups than one universal law written into the cosmos.',
      simpleIntroHi:
        'क्या हो अगर लोग जब कहते हैं कि ’हत्या करना अपने-आप में गलत है’, तो वे सच में एक तथ्य बताना चाहते हों—जैसे कभी लोग चुड़ैलों या जादू के बारे में बात करते थे—मगर असल दुनिया में ऐसे कोई अजूबे नैतिक नियम मौजूद ही न हों? इस चौंकाने वाले विचार को **Moral Error Theory** कहते हैं। इस unit में हम देखते हैं कि **J. L. Mackie** को क्यों लगता है कि ऐसे अजीबोगरीब **objective values** दुनिया में नहीं मिल सकते, और **Gilbert Harman** क्यों कहते हैं कि नैतिकता ब्रह्मांड के पत्थर पर लिखा कानून नहीं, बल्कि समूहों के बीच का एक अनकहा सामाजिक समझौता है।',
      readingGuides: [
        {
          citation: 'Mackie (2007); Harman (2007)',
          simpleTakeaway:
            'Mackie thinks we genuinely mean ’objectively wrong’ when we condemn cruelty—we are just mistaken, because the universe holds no magic commands floating outside human minds; moral disagreement across cultures and the sheer oddness of objective ’oughts’ give it away. Harman argues moral rules work like traffic agreements: true relative to a group’s shared bargaining.',
          deepInsight:
            'Mackie defends cognitivist anti-realism via two arguments: the Argument from Relativity (deep intercultural variation) and the Argument from Queerness (metaphysical/epistemic oddness of objectively prescriptive facts). Harman defends moral relativism through the logical form of ’inner judgments,’ arguing moral reasons only apply to agents party to an implicit motivational agreement.',
          simpleTakeawayHi:
            '**Mackie** मानते हैं कि जब हम क्रूरता को गलत कहते हैं, तो सचमुच एक पक्का **objective** नियम बताना चाहते हैं—बस हमारी गलती यह है कि ब्रह्मांड में ऐसे कोई जादुई आदेश मौजूद ही नहीं हैं; संस्कृतियों के गहरे मतभेद और ऐसे नियमों का अजीबपन यह साबित कर देते हैं। **Harman** कहते हैं कि नैतिक नियम ट्रैफिक नियमों जैसे होते हैं: वे तभी लागू होते हैं जब बोलने वाला और काम करने वाला एक साझा अनकहे समझौते का हिस्सा हों।',
          deepInsightHi:
            '**Mackie** अपने **cognitivist anti-realism** को दो बड़े तर्कों पर खड़ा करते हैं: **Argument from Relativity** (संस्कृतियों में नैतिक संहिताओं का बुनियादी अंतर) और **Argument from Queerness** (तथ्यों में छिपी **objective prescriptivity** का अजीब metaphysical और epistemic स्वरूप)। वहीं **Harman** **inner judgments** के **logical form** का विश्लेषण करके **moral relativism** का बचाव करते हैं, जहां नैतिक कारण किसी साझा **implicit motivational agreement** पर टिके होते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'J. L. Mackie’s Moral Error Theory: Cognitivist Skepticism & Objective Prescriptivity',
          tier: 'Basic',
          simpleBasicsHi:
            '’एबिगेल एक चुड़ैल है’ इस वाक्य के तीन मतलब हो सकते हैं: पहला, कोई इसे ’छी एबिगेल!’ माने (**Non-cognitivism**); दूसरा, कोई सच में झाड़ू पर उड़ने वाली चुड़ैलें माने (**Realism**); और तीसरा, जो **J. L. Mackie** कहते हैं—कि बोलने वाला सचमुच किसी जादुई चीज़ का दावा कर रहा है, लेकिन दुनिया में चुड़ैलें होती ही नहीं, इसलिए ऐसे सारे दावे झूठे हैं! यही **Moral Error Theory** है: नैतिक भाषा सच बताने की कोशिश करती है, पर **objective values** के न होने से हर ऐसा दावा गलत साबित होता है।',
          simpleDeepHi:
            '**Mackie** (*Ethics: Inventing Right and Wrong*, Ch. 1) **Cognitivism** और **Ontological Anti-Realism** को जोड़ते हैं। वे यह नहीं कहते कि ’हत्या ठीक है’ (यह तो पहली मंज़िल की नैतिक राय होगी), बल्कि वे दूसरी मंज़िल (**second-order ontology**) पर दावा करते हैं कि नैतिक शब्द जिस **objective prescriptivity**—यानी दुनिया के अंदर जड़ी हुई ऐसी आज्ञा जिसे हर किसी को मानना ही पड़े—का इशारा करते हैं, वैसी कोई चीज़ मौजूद ही नहीं है।',
          layer1_whatIsIt:
            'In *"The Subjectivity of Values"* (`Chapter 1 of Ethics: Inventing Right and Wrong`, Shafer-Landau 2007, pp. 25–35), **J. L. Mackie** shocks metaethics with a bold opening line: **“There are no objective values.”** Unlike Ayer’s non-cognitivism, Mackie is a **Cognitivist about moral language**: ordinary moral judgments *really do* assert objective, categorical, action-guiding facts (`“objective prescriptivity”`). Yet because no such weird entities exist anywhere in the fabric of the universe, **every positive first-order moral claim (`“Torture is objectively wrong”`) is systematically FALSE (`Moral Error Theory`)**!',
          layer2_whyItMattersAndAnalogy:
            'Compare three views of **"witchcraft"** sentences like *“Abigail is a witch”*: *(1)* A **Non-Cognitivist** says *“Witch”* just means *“Boo Abigail!”* (`neither true nor false`). *(2)* A **Realist** says real witches fly on broomsticks (`some claims are true`). *(3)* An **Error Theorist** says *“Abigail is a witch”* makes a genuine factual assertion (`Cognitivism`)—yet because supernatural witches don’t exist (`Anti-Realism`), **every positive witch-attribution is flatly FALSE!** Mackie treats moral objectivity just like **phlogiston or witchcraft**: ordinary human thought builds in a false metaphysical presupposition of **objective, categorical, built-in “to-be-doneness”**, making our moral claims uniformly erroneous even though moral vocabulary remains deeply useful as a social invention!',
          layer3_deepMechanism:
            'Trace **Mackie’s (`2007, pp. 25–35`) two-part architecture**:\n**(1) Clarifying What He Denies (`Moral Skepticism as Ontological, Not Conceptual`):** Mackie does NOT say *“Murder is fine”* (`first-order normative claim`); he makes a **second-order ontological claim** denying **objective, intrinsically prescriptive values** (`values independent of human desires/agreements that possess “to-be-pursuedness” built right into the object`).\n**(2) Two-Tiered Diagnosis of Moral Meaning:** Ordinary moral thought exhibits a **conceptual commitment to objective prescriptivity** (`categorical imperatives binding any rational agent regardless of her desires, unlike Kant’s hypothetical imperatives`).\n**(3) Why Error Theory Instead of Emotivism?** Mackie rejects Ayer/Hare because ordinary speakers genuinely *believe* wrongness sits out there in the cruel act itself (`“objectification”` via Humean projection), creating truth-apt assertions that uniformly misfire (`just like naive belief that colors or smells objectively mirror mental sensations`).',
          layer4_dialecticalObjections:
            'Realists and expressivists strike from opposite directions:\n**(1) Moral Realism (`McDowell 2007, Audi 2023`):** Why think objective values must be weird physical-like magnets pulling the will? **John McDowell** models values on **secondary qualities (`like redness`)**—real dispositions to merit human responses rather than spooky Platonic rocks!\n**(2) Practical Fallacy / Fictionalism (`Richard Joyce`):** If all moral claims are false, what should we do tomorrow—stop condemning genocide? Mackie replies we retain morality **pragmatically (`inventing right and wrong`)** as a social device to curb limited sympathies (`precursor to Moral Fictionalism`).\n**(3) Naturalism (`Antony & Garcia 2023`):** Rejects Mackie’s premise that moral predicates inherently require *non-natural* objective prescriptivity (`“categorical magic”`)—maybe moral goodness is simply natural human flourishing!',
          layer5_expertFrontierAndTrap:
            '**Critical Taxonomy Trap:** Students constantly misclassify **Mackie** as a **Non-Cognitivist** because he is an **Anti-Realist**. Burn this distinction in: **Non-Cognitivism (`Ayer, Blackburn`) = Moral claims are NOT truth-apt (`neither true nor false`)**. **Error Theory (`Mackie`) = Moral claims ARE truth-apt cognitive beliefs (`Cognitivist`), AND ALL affirmative moral claims are FALSE (`Anti-Realist`)!** Also note Mackie’s *Companions in Guilt* puzzle: if objective *moral* prescriptivity is false/queer, don’t **objective epistemic reasons** (`“You ought to believe what evidence supports”`) collapse into error too?',
          primarySource: 'J. L. Mackie (2007), "The Subjectivity of Values," in Shafer-Landau (Ed.), pp. 25–35',
          recallAnchor: '**Mackie (2007):** **Error Theory = Cognitivism + Ontological Anti-Realism**. Moral claims assert **objective prescriptivity**—which doesn’t exist—so **all positive moral claims are FALSE**.',
        },
        {
          id: 'u2_c2',
          name: 'Mackie’s Twin Pillars: The Argument from Relativity & The Argument from Queerness',
          tier: 'Intermediate',
          simpleBasicsHi:
            'दुनिया में भूतों की कहानियां हर जगह अलग हैं, जबकि तारों और ग्रहों के बारे में विज्ञान धीरे-धीरे एक राय पर आ जाता है—क्योंकि तारे सच में हैं! **Mackie** इसी अंतर से अपने दो मुख्य तर्क गढ़ते हैं। पहला, **Argument from Relativity**: अलग-अलग समाजों के नैतिक नियम इतने बंटे हैं कि वे किसी एक सच के बजाय अलग जीवनशैलियों का नतीजा लगते हैं। दूसरा, **Argument from Queerness**: अगर **objective moral facts** होते, तो वे बाकी भौतिक चीज़ों से एकदम अजीब और जादुई होते।',
          simpleDeepHi:
            '**Mackie** (2007, pp. 30–35) दिखाते हैं कि सिर्फ मतभेद होना काफी नहीं (वैज्ञानिक भी बहस करते हैं), बल्कि **explanatory asymmetry** मायने रखती है: विज्ञान में असली दुनिया से टकराकर राय जुड़ती है, जबकि नैतिकता में स्थानीय रीति-रिवाज हावी रहते हैं। **Argument from Queerness** के दो हिस्से हैं—**metaphysical** (ऐसा तथ्य भला खुद-ब-खुद ’करना ही चाहिए’ वाला दबाव कैसे पैदा कर सकता है और प्राकृतिक गुणों पर **supervene** कैसे करता है?) और **epistemological** (हम इसे किसी अजीब ’special intuition’ से कैसे जानेंगे?)।',
          layer1_whatIsIt:
            'To prove objective values do not exist (`pp. 30–35`), **J. L. Mackie** advances two famous arguments: **(1) The Argument from Relativity**, observing deep, persistent variation in moral codes across cultures and eras (`better explained as reflecting different ways of life than blurred perception of one objective truth`); and **(2) The Argument from Queerness**, split into a **metaphysical strand** (`objective values would be entities unlike anything else in the universe, having built-in “to-be-pursuedness”`) and an **epistemological strand** (`knowing such queer facts would demand a mysterious non-natural faculty of “moral intuition”`).',
          layer2_whyItMattersAndAnalogy:
            'Imagine two rival explanations of why cultures hold wildly different views about **ghosts** vs. **astronomy**: in astronomy, disagreements shrink as telescopes improve because there really are objective stars causing our measurements; in moral codes (`polygamy vs. monogamy, honor killing vs. individual rights`), centuries of contact haven’t converged, because **people adopt moral rules that fit their local social habits (`like table manners`) rather than discovering cosmic truths** (`Relativity`). Now add **Queerness**: suppose someone claims *“Wrongness”* floats invisibly over a theft AND mysteriously whispers *“Don’t do me!”* to anyone who sees it, detectable only by a sixth-sense moral radar (`intuition`). Wait—how does a natural fact *connect* (`supervene`) onto that magical “don’t-do-me” aura?!',
          layer3_deepMechanism:
            'Dissect **Mackie’s exact steps (`2007, pp. 30–35`)**:\n**(1) Argument from Relativity (`Inference to Best Explanation`):** Mere disagreement never by itself disproves truth (`scientists disagree too!`). Mackie’s sharp move is **explanatory asymmetry**: scientific disagreement reflects tentative guesses about a *shared causal world*, whereas radical moral variation directly mirrors **different pre-existing cultural ways of life**—making social projection a far better explanation than flawed moral perception.\n**(2) Metaphysical Queerness:** Objective values would combine **descriptive existence** with **intrinsic action-guidingness (`objective prescriptivity`)**—a hybrid *“fact-plus-command”* alien to physics and psychology. Furthermore, how does moral wrongness relate to natural cruelty (`e.g., “wrongness supervenes on causing pain for fun — why?”`)? That mysterious **“because” (`supervenience link`)** remains inexplicable!\n**(3) Epistemological Queerness:** Even if queer objective values existed, **none of our five senses or standard inductive/deductive faculties** could ever detect them, forcing appeal to an implausible **faculty of moral intuition (`Moore`)**.',
          layer4_dialecticalObjections:
            'Realists rebut both pillars incisively:\n**(1) Against Relativity (`Shafer-Landau, Brink`):** Much apparent moral disagreement actually stems from **non-moral factual/religious beliefs** (`e.g., believing witches cause plagues, or animals have souls`) OR distortion from self-interest; meanwhile, core prohibitions (`torturing infants for amusement`) show stunning cross-cultural convergence!\n**(2) Against Queerness (`Audi 2023, Antony & Garcia 2023`):** Naturalists dissolve metaphysical queerness by identifying moral properties with **natural human-flourishing properties** (`no spooky magnetic commands needed!`), while rational intuitionists (`Audi`) deny intuition is a mysterious “sixth sense”—it is simply **careful rational reflection on concepts**, no queerer than knowing logical or mathematical truths (`“Nothing can be all red and all green simultaneously”`).',
          layer5_expertFrontierAndTrap:
            '**Exam Precision (`Relativity` vs. `Relativism`):** Do NOT say Mackie defends *Moral Relativism*! Mackie uses the empirical **Argument from Relativity** (`descriptive diversity`) strictly as evidence for **Error Theory** (`universal falsity of objective morality`), NOT to claim moral statements are *true relative to a culture*! Also remember the **two distinct halves of Queerness (`Metaphysical` = built-in prescriptivity + mysterious supervenience link; `Epistemological` = special intuition faculty)**.',
          primarySource: 'J. L. Mackie (2007), "The Subjectivity of Values," in Shafer-Landau (Ed.), pp. 30–35',
          recallAnchor: '**Mackie’s Twin Pillars:** **Relativity** (`diverse codes best explained by local ways of life, not objective perception`) + **Queerness** (`metaphysical objective prescriptivity/supervenience + epistemological special intuition`).',
        },
        {
          id: 'u2_c3',
          name: 'Gilbert Harman’s Moral Relativism: Inner Judgments & Implicit Bargaining Agreements',
          tier: 'Intermediate',
          simpleBasicsHi:
            'इन दोनों वाक्यों में फर्क महसूस कीजिए: (1) ’हिटलर एक राक्षस था’ और (2) ’हिटलर को होलोकॉस्ट नहीं करना चाहिए था।’ अगर कोई एलियन धरती पर हमला कर दे जिसके पास इंसान जैसा कोई समझौता ही नहीं है, तो यह कहना अजीब लगता है कि ’उस एलियन को ऐसा करना गलत था!’ **Gilbert Harman** इन्हीं खास वाक्यों को **’inner judgments’** कहते हैं और तर्क देते हैं कि ये तभी सही बैठते हैं जब बोलने और करने वाले के बीच एक अनकहा सामाजिक समझौता (**implicit agreement**) हो।',
          simpleDeepHi:
            '**Harman** (*Moral Relativism Defended*, pp. 41–50) **general evaluative claims** (जैसे ’अकाल बुरा है’) को **inner judgments** (’S को A करना/न करना चाहिए’) से अलग करते हैं। **Inner judgments** का छिपा हुआ **relational logical form** यह मानकर चलता है कि कर्ता के पास उस नियम को मानने की प्रेरणा देने वाले कारण मौजूद हैं, जो दोनों पक्षों के साझा **implicit bargaining agreement** से आते हैं—इसलिए ’Murder Inc.’ या हिटलर पर बाहर वाले **inner judgments** लागू करना तार्किक रूप से फिट नहीं बैठता, भले हम उन्हें ’evil’ कहें।',
          layer1_whatIsIt:
            'In *"Moral Relativism Defended"* (`Shafer-Landau 2007, pp. 41–50`), **Gilbert Harman** rescues moral truth from Mackie’s Error Theory by analyzing the **logical form of moral judgments**—specifically **“inner judgments”** (`saying “Agent A ought / ought not to do X,” or “It was wrong of A to do X”`). Harman argues that inner judgments are **implicitly relational (`4-place predicates`)**: they make sense *only* relative to an **implicit socio-bargaining agreement** whose motivational norms **both the speaker AND the agent (`A`) share**. Consequently, **moral absolutism fails**, because there is no single universal moral code binding aliens, psychopaths, or Hitler!',
          layer2_whyItMattersAndAnalogy:
            'Compare saying *(1)* *“Hitler was evil / a monster”* vs. *(2)* *“It was wrong of Hitler to order the Holocaust”* (`an inner judgment!`). Notice how bizarre it feels to say *“Martians from outer space ought not to conquer Earth”* if Martians operate under zero shared social contract with us (`and have no internal motivational reason to spare humans`)! Harman draws an analogy to **traffic laws or sports rules** (`or the logic of “tall” and “motion”`): just as saying *“A train is moving at 60 mph”* is **incomplete** until you specify *relative to what frame of reference*, saying *“Jones morally ought not to steal”* is **logically incomplete** until indexed to **a motivational agreement shared by Jones and the speaker**!',
          layer3_deepMechanism:
            'Trace **Harman’s (`2007, pp. 41–50`) logical-form defense of Moral Relativism**:\n**(1) Defining “Inner Judgments”:** Contrast **general evaluative claims** (*“It is a bad thing that famine occurred”* or *“Hitler was an evil monster”*—which CAN apply across totally alien beings!) with **inner judgments** (*“S ought/ought not to do A,” “It was right/wrong of S to do A”*). Inner judgments carry two conceptual commitments: **(a)** the agent `S` **has internal motivating reasons** to act (`or refrain`), and **(b)** the speaker **endorses those same reasons**.\n**(2) Logical Form (`Relational Ought`):** What superficially looks like a 2-place relation `Ought(S, A)` actually has the **deep logical form `Ought(S, A, R)`** (`relative to motivational framework/agreement R`).\n**(3) Morality as Implicit Social Bargaining (`Conventional Compromise`):** Why do people accept moral constraints? Through **implicit bargaining/compromise** among rough equals (`e.g., agreeing “don’t harm me, I won’t harm you”`—which explains why rich/powerful societies historically extended lesser protections to powerless groups, or why duties not to *harm* appear stronger than duties to *help*!).\n**(4) Hitler & Murder Inc. Cases:** Against a hardened **Murder Inc.** contract killer or **Hitler**—whose actual motivational set includes zero commitment against killing outsiders—an **inner judgment** (*“He ought not to have done that”*) misfires conceptually (`though calling him “evil” remains fully apt!`).',
          layer4_dialecticalObjections:
            'Harman’s relativism faces fierce resistance from realists and rationalists:\n**(1) The Moral Monster Paradox (`Hitler Objection`):** Ordinary moral speakers flatly reject Harman’s linguistic intuition: *“Of course Hitler morally ought not to have murdered millions—the fact that he didn’t care makes him MORE blameworthy, not exempt from ‘ought’!”* (`Internalist moral absolutists argue moral reasons are categorical, not contingent on personal agreements`).\n**(2) The Reformer’s Dilemma:** On Harman’s implicit-agreement model, how can a lone moral reformer inside a slaveholding society truly judge *“Slaveholders ought to free their slaves”* when the prevailing bargain permits slavery?\n**(3) Cross-Group Harm:** Does Harman’s bargaining model imply the powerful owe zero moral duties to infants, animals, or severely disabled humans who cannot bargain back?',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Harman 2007`):** NEVER say Harman thinks *“Hitler did nothing bad”* or *“Every moral judgment reduces to ‘My society approves’”*! Harman explicitly **separates** *(1)* **general judgments of evil/badness** (`“Hitler was evil”`—fully legitimate!) from *(2)* **inner judgments (`ought / wrong of S`)**, AND insists **speaker AND agent must BOTH share the relevant motivational attitude (`not merely the agent’s society alone`)**!',
          primarySource: 'Gilbert Harman (2007), "Moral Relativism Defended," in Shafer-Landau (Ed.), pp. 41–50',
          recallAnchor: '**Harman (2007):** **Inner judgments** (`“S ought to do A”`) have hidden **relational logical form**—requiring **motivating reasons rooted in an implicit agreement shared by BOTH speaker and agent** (`hence Hitler/Murder Inc. escape inner judgments, though still called “evil”`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Mackie’s Argument from Queerness Against Moral Realism',
          proponent: 'J. L. Mackie',
          sourceWork: '"The Subjectivity of Values" (Shafer-Landau 2007, pp. 32–35)',
          premises: [
            'P1 (Semantic Presupposition of Objective Prescriptivity): Ordinary moral judgments claim to describe objective values containing built-in, categorical “to-be-pursuedness” or “not-to-be-doneness” independent of human desires.',
            'P2 (Metaphysical Queerness): If such objective prescriptive values existed, they would be entities/properties utterly unlike anything else in the natural universe, linked to natural facts via an inexplicable supervenience relation.',
            'P3 (Epistemological Queerness): Knowing such non-natural prescriptive properties would require a special, scientifically dubious faculty of moral intuition wholly distinct from ordinary empirical perception or reasoning.',
          ],
          bridgeRule:
            'Ontological parsimony (inference to the best explanation) favors rejecting entities that are metaphysically bizarre and epistemologically inaccessible when human projection/social invention explains moral practice cleanly.',
          conclusion:
            'Therefore, objective values do not exist, and all affirmative first-order moral claims are systematically false (`Moral Error Theory`).',
          classicObjection:
            'Moral Realists (`Audi 2023, Antony & Garcia 2023, McDowell 2007`) challenge P1 (`naturalists deny morality presupposes non-natural magic`), P2 (`secondary-quality or rational-reasons views avoid weird magnets`), and P3 (`rational reflection explains moral knowledge without a mystical sixth sense`).',
          counterReply:
            'Mackie rejoins that if naturalists strip morality of categorical, desire-independent authority (`P1`), they change the subject from real morality to mere descriptive sociology or hypothetical prudence.',
          simpleSummaryHi:
            'J. L. Mackie का तर्क है कि हमारे आम नैतिक दावे ऐसी **objective prescriptivity** (दुनिया में मौजूद ऐसे तथ्य जो अपने आप हमें कुछ करने का आदेश दें) का दावा करते हैं। लेकिन ऐसी चीजें **metaphysically queer** (तथ्य और आदेश का अजीब मेल) और **epistemologically queer** (बिना किसी वैज्ञानिक इंद्रिय के सिर्फ अजीब intuition से जानी जाने वाली) होंगी, इसलिए दुनिया में ऐसी कोई चीज नहीं है और सारे सकारात्मक नैतिक दावे गलत हैं (**Moral Error Theory**)। Realists (Audi, McDowell) इसे नकारते हैं, जिस पर Mackie कहते हैं कि अगर आप नैतिकता से उसकी categorical authority छीन लेंगे, तो आप विषय ही बदल देंगे।',
        },
        {
          id: 'u2_a2',
          title: 'Harman’s Logical-Form Argument for Moral Relativism',
          proponent: 'Gilbert Harman',
          sourceWork: '"Moral Relativism Defended" (Shafer-Landau 2007, pp. 41–50)',
          premises: [
            'P1 (Motivational Requirement on Inner Judgments): Saying “S morally ought (or ought not) to do A” (`an inner judgment`) conceptually implies both that S has motivating reasons to do/avoid A and that the speaker endorses those reasons.',
            'P2 (Empirical Diversity of Motivations): Extreme outsiders (`e.g., an unrepentant Murder Inc. hitman or Hitler`) demonstrably lack motivating internal commitments against harming out-group victims, sharing no implicit agreement with us.',
            'P3 (Social-Bargaining Origin of Moral Reasons): Motivating moral reasons arise from implicit conventional compromises (`bargaining agreements`) among interacting agents.',
          ],
          bridgeRule:
            'If inner moral `ought`-judgments logically require shared motivational reasons grounded in an implicit agreement, their truth-conditions must be indexed to a specific agreement (`Ought(S, A, R)`).',
          conclusion:
            'Therefore, moral absolutism is false: moral `ought`-judgments hold true only relative to shared implicit bargaining frameworks (`Moral Relativism`).',
          classicObjection:
            'Moral Rationalists (`Kant, Shafer-Landau, Smith`) reject P1 and P3: moral obligations provide *external categorical reasons* that apply to Hitler *even if* his actual psychology lacks empathy or contractarian willingness.',
          counterReply:
            'Harman replies that calling Hitler “evil” or a “monster” captures universal horror cleanly without abusing the practical action-guiding grammar of “S ought not to have done A,” which presupposes an accessible internal reason.',
          simpleSummaryHi:
            'Gilbert Harman का तर्क है कि जब हम कहते हैं "S को A करना चाहिए" (**inner judgment**), तो इसका मतलब है कि S के पास एक साझा समझौते (**implicit bargaining agreement**) से आने वाला motivating reason है। लेकिन Hitler या कोई पेशेवर हत्यारा ऐसे समझौते के बाहर हैं और उनके पास ऐसी कोई अंदरूनी प्रेरणा नहीं होती; इसलिए नैतिक "ought" सिर्फ साझा समझौतों के सापेक्ष ही सच होते हैं (**Moral Relativism**)। Rationalists के इस objection पर कि Hitler पर भी बाहरी नैतिक नियम लागू होते हैं, Harman कहते हैं कि हम Hitler को "evil" या "monster" कहकर पूरी निंदा कर सकते हैं, बस "ought" के तकनीकी व्याकरण का गलत इस्तेमाल नहीं करना चाहिए।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Moral Error Theory',
          tradition: 'Anti-Realist Cognitivism (J. L. Mackie)',
          literalMeaning: 'Theory that ordinary moral discourse rests on a fundamental mistake.',
          technicalMeaning: 'The metaethical combination of Moral Cognitivism (`moral claims are truth-apt assertions about objective values`) and Ontological Anti-Realism (`no objective prescriptive values exist`), entailing all positive moral claims are false.',
          simpleMeaningHi:
            '**Moral Error Theory** (Mackie) मानती है कि हमारे आम नैतिक वाक्य objective सच का दावा तो करते हैं (Cognitivism), लेकिन दुनिया में ऐसे कोई objective मूल्य मौजूद नहीं हैं (Anti-Realism), इसलिए सारे सकारात्मक नैतिक दावे गलत हैं।',
          contrastTerm: 'Quasi-Realism (`Blackburn`) & Moral Realism (`Moore, Smith`)',
          sourceAnchor: 'Unit 2: Mackie (2007), pp. 25–35',
        },
        {
          term: 'Objective Prescriptivity',
          tradition: 'Mackie’s Metaethical Metaphysics',
          literalMeaning: 'Built-in, mind-independent action-guidingness.',
          technicalMeaning: 'The putative property of being both an objective mind-independent fact in the world AND intrinsically magnetic/action-guiding (“to-be-pursuedness”) for any rational agent regardless of desires.',
          simpleMeaningHi:
            '**Objective Prescriptivity** का मतलब किसी वस्तु या तथ्य के अंदर खुद-ब-खुद मौजूद वह जादुई आदेश देने वाली ताकत है जो किसी भी तार्किक इंसान को उसकी इच्छाओं के बिना भी काम करने को बाध्य करे।',
          contrastTerm: 'Humean Projection / Hypothetical Imperative (`Foot`)',
          sourceAnchor: 'Unit 2: Mackie (2007), pp. 29–35',
        },
        {
          term: 'Argument from Queerness',
          tradition: 'Mackie’s Anti-Realism',
          literalMeaning: 'Argument from ontological and epistemic strangeness.',
          technicalMeaning: 'Mackie’s two-pronged critique claiming objective values would be (1) metaphysically bizarre (`fact + imperative + mysterious supervenience`) and (2) epistemologically unknowable without a dubious special faculty of intuition.',
          simpleMeaningHi:
            '**Argument from Queerness** (Mackie) के दो हिस्से हैं: objective मूल्य (1) तत्वमीमांसा की दृष्टि से अजीब (तथ्य+आदेश) होंगे और (2) ज्ञान के लिहाज से अजीब होंगे क्योंकि उन्हें जानने के लिए कोई खास छठी इंद्रिय चाहिए होगी।',
          contrastTerm: 'Epistemic Intuitionism (`Moore, Audi`) & Ethical Naturalism',
          sourceAnchor: 'Unit 2: Mackie (2007), pp. 32–35',
        },
        {
          term: 'Inner Judgments',
          tradition: 'Moral Relativism (Gilbert Harman)',
          literalMeaning: 'Moral evaluations addressed inside an agent’s motivational circle.',
          technicalMeaning: 'Moral `ought` or `wrong-of-S` judgments attributing internal motivating reasons to the agent (`distinguished from external evaluations like “Hitler was evil”`), whose logical form implicitly indexes a shared bargaining agreement.',
          simpleMeaningHi:
            'Harman के **Inner Judgments** ("S को A करना चाहिए") वे नैतिक फैसले हैं जो मानकर चलते हैं कि S हमारे ही साझा समझौते के दायरे में है और उसके पास अंदरूनी प्रेरणा है; यह "Hitler was evil" जैसे सामान्य मूल्यांकन से अलग हैं।',
          contrastTerm: 'General Evaluative Judgments / Categorical Moral Absolutism',
          sourceAnchor: 'Unit 2: Harman (2007), pp. 41–50',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: MORAL REALISM AND ITS VARIETIES
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Moral realism and its varieties',
      whatThisUnitCovers:
        'Examines the two flagship realist responses to anti-realism: **G. E. Moore’s (2007)** **Ethical Non-Naturalism** (*"The Subject Matter of Ethics"*, *Principia Ethica* selections, pp. 58–61 — indefinability of `“good,”` **Naturalistic Fallacy**, **Open Question Argument**) and **Louise Antony & Ernesto V. Garcia’s (2023)** contemporary defense of **Ethical Naturalism** (*"Ethical Naturalism: Problems and Prospects"*, *Oxford Handbook of Moral Realism*, pp. 249–276).',
      simpleIntro:
        'Deep down, many of us suspect that torturing an innocent child is genuinely wrong—not merely disliked, not just a cultural rule, and not a collective hallucination. If morality is real, though, what kind of real thing is it? Is ’goodness’ made out of ordinary natural stuff like human happiness and health, or is it a special, unbreakable property of its own? This unit looks at ’moral realism.’ We test G. E. Moore’s famous argument that trying to define ’good’ as ’pleasurable’ or ’natural’ always leaves an open question, and explore recent defenses of ethical naturalism.',
      simpleIntroHi:
        'दिल की गहराई में हममें से ज़्यादातर लोगों को लगता है कि किसी मासूम बच्चे को सताना सच में गलत है—सिर्फ इसलिए नहीं कि हमें यह नापसंद है या समाज ने नियम बनाया है। लेकिन अगर नैतिकता सचमुच दुनिया की एक हकीकत है, तो वह किस तरह की चीज़ है? क्या ’अच्छाई’ खुशी या सेहत जैसी आम प्राकृतिक चीज़ों से बनी है, या यह कोई बिल्कुल अलग, अनोखा गुण है? इस unit में हम **Moral Realism** की जांच करते हैं—**G. E. Moore** के मशहूर **Open Question Argument** से लेकर **Antony और Garcia** के आधुनिक **Ethical Naturalism** तक।',
      readingGuides: [
        {
          citation: 'Moore (2007); Antony & Garcia (2023)',
          simpleTakeaway:
            'Moore argues ’good’ is simple and indefinable—just like yellow. Even if you know something brings pleasure, it still makes sense to ask ’Okay, but is this pleasure good?’, proving ’good’ cannot just mean ’pleasure.’ Antony and Garcia reply that moral properties can still be real natural facts—just as water turned out to be H2O even though the words once felt different.',
          deepInsight:
            'Moore’s Open Question Argument (OQA) targets the ’naturalistic fallacy,’ establishing non-naturalist intuitionism by showing conceptual non-synonymy between moral and natural predicates. Antony and Garcia revitalize ethical naturalism by distinguishing semantic synonymy from synthetic, a posteriori metaphysical identity—explaining how natural facts can constitute moral reality without collapsing conceptual space.',
          simpleTakeawayHi:
            '**Moore** कहते हैं कि ’अच्छा’ (**good**) पीले रंग जैसा एक सीधा और अनोखा गुण है जिसे किसी दूसरी चीज़ से परिभाषित नहीं किया जा सकता। अगर कोई चीज़ सुख देती है, तब भी यह पूछना बिल्कुल जायज़ रहता है कि ’अच्छा, पर क्या यह सुख अच्छा है?’—इससे साबित होता है कि ’अच्छा’ का मतलब सिर्फ ’सुख’ नहीं। **Antony और Garcia** जवाब देते हैं कि नैतिक गुण फिर भी प्राकृतिक तथ्य हो सकते हैं—ठीक वैसे ही जैसे पानी और H₂O दो अलग शब्दों के बावजूद असल में एक ही चीज़ निकले।',
          deepInsightHi:
            '**Moore** का **Open Question Argument (OQA)** किसी भी **naturalistic fallacy** को बेनकाब करके **non-naturalist intuitionism** की नींव रखता है, क्योंकि नैतिक और प्राकृतिक शब्दों में **conceptual synonymy** नहीं है। इसके जवाब में **Antony और Garcia (2023)** **semantic synonymy** और **synthetic, a posteriori metaphysical identity** में फर्क करके **ethical naturalism** को दोबारा मजबूत करते हैं—जैसे विज्ञान में पानी का H₂O होना।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'G. E. Moore’s Ethical Non-Naturalism & the Indefinability of “Good”',
          tier: 'Basic',
          simpleBasicsHi:
            'किसी जन्म से अंधे व्यक्ति को ’पीला रंग’ (**yellow**) कैसे समझाएंगे? अगर आप कहें कि यह ’570–590 nm की प्रकाश तरंग’ है, तो वह तरंग पीलेपन का कारण बताती है, खुद पीलापन क्या है यह नहीं! **G. E. Moore** अपने *Principia Ethica* में यही बात **’good’** (अच्छाई) के बारे में कहते हैं: अच्छाई एक सरल, अनदेखी **non-natural property** है जिसे तोड़ा या परिभाषित नहीं किया जा सकता, और इसे किसी प्राकृतिक चीज़ (जैसे खुशी) के बराबर मान लेना ही **Naturalistic Fallacy** है।',
          simpleDeepHi:
            '**Moore** (2007, pp. 58–61) नीतिशास्त्र के तीन सवाल अलग करते हैं: (a) कौन-सी चीज़ें अच्छी हैं, (b) हमें क्या करना चाहिए, और बुनियादी metaethical सवाल (c) खुद **’good’** की परिभाषा क्या है? जैसे ’घोड़ा’ कई गुणों से मिलकर बनता है इसलिए परिभाषित हो सकता है, पर **’good’** **simple and unanalyzable** है। इसलिए ’good’ को ’pleasant’ या ’what God wills’ से जोड़कर परिभाषा बनाना—यानी **’good’** और **’the good’** (अच्छी चीज़ों) में गड़बड़ करना—**Naturalistic Fallacy** कहलाती है।',
          layer1_whatIsIt:
            'In *"The Subject Matter of Ethics"* (`Chapter 1 of Principia Ethica`, Shafer-Landau 2007, pp. 58–61), Cambridge philosopher **G. E. Moore** pioneers twentieth-century analytic **Ethical Non-Naturalism**: **“good” (`intrinsic value`) is a simple, unanalyzable, non-natural property—just like “yellow” is a simple perceptual property—and therefore CANNOT be defined in terms of anything else!** Calling `good` identical to *pleasure*, *survival*, or *God’s will* commits what Moore famously baptizes the **Naturalistic Fallacy**.',
          layer2_whyItMattersAndAnalogy:
            'Try explaining what **“yellow”** is to someone born blind by listing physics textbooks (*“Light vibrations of wavelength 570–590 nm”*). Wait: light waves explain *what causes* yellow experiences, NOT *what yellow itself is*! Just as **“yellow”** is a **simple, irreducible quality** (`unlike “horse,” which breaks down into four legs, mane, equine anatomy, etc.`), Moore argues **intrinsic “goodness” is simple and irreducible**. Confusing goodness with any natural (`pleasure, evolutionary fitness`) or supernatural (`God’s command`) property is like saying *“Yellow just IS sweet!”*—collapsing two distinct properties into one!',
          layer3_deepMechanism:
            'Trace **Moore’s (`2007, pp. 58–61`) core definitions and distinctions**:\n**(1) Three Questions of Ethics:** Moore separates *(a)* *“What things are good?”* (`lists`), *(b)* *“What actions ought we to do?”* (`conduct`), from ethics’ foundational **metaethical** question: *(c)* **“What is `good` itself?”**\n**(2) Simple vs. Complex Concepts:** Complex concepts (`horse`) yield **real definitions** by listing their constituent parts; simple concepts (`yellow`, `good`) have **no parts** (`beyond mere verbal dictionary synonyms`), hence **“good is indefinable.”**\n**(3) Defining the *Naturalistic Fallacy*:** Whenever any philosopher (`Bentham, Mill, Spencer, theological voluntarists`) mistakes a **synthetic correlation** (*“Pleasure is good”*) for an **analytic identity/definition** (*“Good MEANS pleasure”*), they commit the **Naturalistic Fallacy**—even if they identify `good` with a *metaphysical/supernatural* property like God’s will!\n**(4) Distinguishing *“Good”* from *“The Good”*:** *“The good”* denotes things *possessing* goodness (`e.g., friendship, beauty`), whereas **`“good”`** denotes the simple non-natural property itself (`Moore insists we know intrinsic goodness directly via rational intuition/isolation test`).',
          layer4_dialecticalObjections:
            'Three major criticisms challenge Moorean Non-Naturalism:\n**(1) Mackie’s Queerness (`Unit 2`):** A simple *non-natural* property floating alongside natural facts looks metaphysically mysterious and epistemologically inaccessible (`requiring non-sensory intuition`).\n**(2) Motivational Inertness (`Hume / Ayer`):** If `good` is purely a non-natural objective quality (`like non-physical yellow`), why does noticing that something is good automatically move an agent to care (`failing motivational internalism`)?\n**(3) Synthetic Naturalist Escape (`Antony & Garcia 2023`):** Moore falsely assumed definitions must be **analytic synonymies**; modern naturalists claim `good = natural property N` works like **`water = H₂O`** (`synthetic identity`, not semantic definition!).',
          layer5_expertFrontierAndTrap:
            '**Classic Exam Trap (`Naturalistic Fallacy ≠ Is–Ought Gap`):** Never say Moore’s *Naturalistic Fallacy* is identical to Hume’s *Is–Ought* gap or limited only to *natural* science! Moore explicitly points out the fallacy applies **just as much to theological/metaphysical definitions (`“Good = willed by God”` or `“Good = realizing the Absolute”`)** as to naturalistic ones (`“Good = pleasure”`). Also note: Moore says **“the good” (`things that are good`) CAN be identified**, while **`“good”` itself (`the property`) is indefinable**!',
          primarySource: 'G. E. Moore (2007), "The Subject Matter of Ethics," in Shafer-Landau (Ed.), pp. 58–61',
          recallAnchor: '**Moore (2007):** **`“Good”` is simple & indefinable (`like “yellow”`)**; equating `good` with *any* natural or metaphysical property commits the **Naturalistic Fallacy** (`distinct from “the good”`).',
        },
        {
          id: 'u3_c2',
          name: 'Moore’s Open Question Argument (`OQA`): Semantic Test & Its Modern Rebuttals',
          tier: 'Intermediate',
          simpleBasicsHi:
            'इन दो सवालों को आज़माकर देखिए: पहला, ’राहुल अविवाहित वयस्क पुरुष है—यह ठीक है, पर क्या वह कुंवारा (bachelor) है?’ यह सुनकर कोई भी हंसेगा, क्योंकि यह **closed question** है। दूसरा, ’यह काम हमें सबसे ज़्यादा खुशी देता है—ठीक है, पर क्या यह काम सच में अच्छा (good) है?’ यह सवाल बिल्कुल समझदार और खुला लगता है! यही **G. E. Moore** का **Open Question Argument (OQA)** है, जो साबित करता है कि ’अच्छा’ का मतलब कोई भी प्राकृतिक गुण नहीं हो सकता।',
          simpleDeepHi:
            '**Moore** के **OQA** का तर्क साफ है: अगर ’good’ और कोई प्राकृतिक गुण `N` (जैसे ’pleasure’) एक ही अर्थ रखते, तो ’क्या N, good है?’ पूछना उतना ही बेतुका होता जितना ’क्या N, N है?’ पूछना; लेकिन हर संभावित `N` के लिए यह सवाल हमेशा **open** और सार्थक रहता है। हालांकि **Antony & Garcia** जैसे आधुनिक **naturalists** ने इसका तोड़ निकाला: जैसे ’क्या पानी, H₂O है?’ कभी खुला सवाल लगता था, फिर भी **identity ≠ semantic synonymy**—दो अलग अवधारणाएं दुनिया में एक ही गुण की तरफ इशारा कर सकती हैं।',
          layer1_whatIsIt:
            'To prove that `good` cannot be defined as *pleasure*, *what we desire to desire*, or *evolutionary fitness*, **G. E. Moore** (`Principia Ethica §13`; Shafer-Landau 2007, pp. 60–61) invents the **Open Question Argument (`OQA`)**: for *any* candidate natural or metaphysical property `N`, it always remains an **open, intelligible, non-trivial question** to ask **“X is N, but is X good?”**—whereas true conceptual definitions (`“X is an unmarried man, but is X a bachelor?”`) sound **closed and trivial**!',
          layer2_whyItMattersAndAnalogy:
            'Test two questions side-by-side in normal conversation:\n- **Closed Question (`True Synonym`):** *“Rahul is an unmarried adult male—sure, I get that, **but is Rahul a bachelor?**”* Anyone fluent in English stares blankly (`“That’s literally what ‘bachelor’ means!”`).\n- **Open Question (`Moore’s Test`):** *“Winning the lottery brings intense pleasure—sure, **but is that pleasure really good?**”* Or *“We desire to desire vengeance—**but is desiring vengeance truly good?**”* Notice how instantly meaningful, substantive, and **open** that question feels! Why? Because **`“good”` cannot share the exact same meaning as `“pleasant”` or `“desired”`**—otherwise asking the question would sound as silly as asking *“Is pleasure pleasant?”*',
          layer3_deepMechanism:
            'Reconstruct **Moore’s (`2007, pp. 60–61`) Open Question Argument step-by-step**:\n**(1) Assumption for Reductio:** Suppose `“good”` is analytically synonymous with some natural/metaphysical property `N` (`e.g., “pleasant”`).\n**(2) Substitution Principle:** If `“good”` means `N`, then substituting `N` for `“good”` in the question *“Is N good?”* yields *“Is N N?”* (`“Is pleasure pleasant?”`).\n**(3) Semantic Closure Test:** Any question of the form *“Is N N?”* is **trivially closed**—any competent speaker knows the answer is automatically “Yes!”\n**(4) Empirical Linguistic Fact:** For *every* proposed `N` (`pleasure, survival, social approval, God’s command`), the question **“Is N good?”** remains genuinely **open and significant** to competent English speakers.\n**(5) Conclusion:** Therefore, `“good”` cannot mean `N`; **`good` is conceptually autonomous and non-natural** (`though non-cognitivists like Ayer/Hare later hijacked OQA to argue “good” has commendatory force rather than descriptive meaning!`).',
          layer4_dialecticalObjections:
            'Post-Kripkean **Semantic Naturalists (`Antony & Garcia 2023`, Boyd, Brink)** expose Moore’s hidden **analytic-synonymy flaw**:\n- Ask a 17th-century chemist: *“Sure, this clear liquid is `H₂O`, **but is it really water?**”* That question felt totally **open** before modern chemistry—yet **`water` IS identical to `H₂O`!** Why? Because **property identity (`metaphysical`) does NOT require synonymy (`conceptual/analytic`)**! *A posteriori* theoretical identities allow two distinct concepts (`“water”` and `“H₂O”`; `“good”` and `“human flourishing”`) to pick out the **very same natural property** in the world!\n- Even **analytic functionalists (`Frank Jackson, Michael Smith`)** reply via the **Paradox of Analysis**: non-obvious conceptual truths (`e.g., complex philosophical definitions`) can still seem “open” before careful reflection!',
          layer5_expertFrontierAndTrap:
            '**Subtle Metaethical Twist (`Non-Cognitivist Hijack of OQA`):** Notice how **both Moral Non-Naturalists (`Moore`) AND Non-Cognitivists (`Ayer, Blackburn, Hare`)** applaud the **Open Question Argument**! Why? Both agree `“Is pleasure good?”` stays open—Moore explains this openness via a **simple non-natural property**, whereas **Hare/Blackburn** explain it via **evaluative/prescriptive commendatory force** (`you can never trap “Hurrah!” inside bare empirical facts!`).',
          primarySource: 'G. E. Moore (2007), "The Subject Matter of Ethics," in Shafer-Landau (Ed.), pp. 58–61',
          recallAnchor: '**Moore’s OQA:** For any candidate `N`, *“Is N good?”* stays **open**, unlike closed *“Is N N?”* → `good` isn’t synonymous with `N`. **Naturalist Reply (`Antony & Garcia`)**: **`Water = H₂O`** shows **identity ≠ synonymy**!',
        },
        {
          id: 'u3_c3',
          name: 'Louise Antony & Ernesto V. Garcia (2023): Ethical Naturalism, Synthetic Identities & Prospects',
          tier: 'Advanced',
          simpleBasicsHi:
            'एक तरफ **Mackie** ने नैतिक तथ्यों को अजीब और भूत-जैसा बताकर डराया, तो दूसरी तरफ **Moore** ने अच्छाई को किसी रहस्यमयी अलौकिक बादल में बंद कर दिया। **Louise Antony और Ernesto Garcia (2023)** यहां वैज्ञानिक सुलह कराने आते हैं: वे कहते हैं कि अच्छाई और न्याय हमारे इसी प्राकृतिक संसार के असली हिस्से (**natural properties**) हैं, ठीक वैसे ही जैसे सेहत, मौसम या पानी के अणु—इसलिए इनमें कोई अजीब जादूगरी नहीं है।',
          simpleDeepHi:
            '**Antony & Garcia (2023, pp. 249–276)** **Analytic Naturalism** (जो शब्द-परिभाषा से जोड़ता है) और **Synthetic Naturalism** (जो **water = H₂O** जैसी **a posteriori identity** मानता है) के बीच फर्क करते हैं। **Synthetic Naturalism** **Moore** के **OQA** और **Mackie** की **Queerness** दोनों को संभाल लेता है, लेकिन उसके सामने दो नई परीक्षाएं खड़ी होती हैं: **Moral Twin Earth** की चुनौती (शब्दों का संदर्भ किस प्राकृतिक गुण से जुड़ता है) और **Normativity**—कि प्राकृतिक तथ्य हम पर नैतिक दबाव कैसे बनाते हैं।',
          layer1_whatIsIt:
            'In *"Ethical Naturalism: Problems and Prospects"* (*The Oxford Handbook of Moral Realism*, Bloomfield & Copp 2023, pp. 249–276), **Louise Antony and Ernesto V. Garcia** systematically evaluate and defend **Ethical Naturalism**—the view that **moral properties (`goodness, rightness, justice`) are genuine, objective *natural* properties** (`fully continuous with the empirical sciences, needing zero non-natural Platonic entities or intuitionist faculties`). Showing how **Cornell Realism / synthetic naturalism** bypasses Moore’s Open Question Argument (`via Kripkean a posteriori property identity`), they weigh reductive vs. non-reductive naturalism against **Moral Twin Earth** and **normative-authority** objections.',
          layer2_whyItMattersAndAnalogy:
            'Remember how **Mackie (`Unit 2`)** scared everyone away from moral realism by screaming **“Queerness!”**, while **Moore (`Unit 3`)** locked moral goodness inside a mysterious non-natural cloud? **Antony & Garcia (2023)** step in like scientific peacemakers: **“Wait—we don’t need ghosts OR error theory!”** Just as biology doesn’t vanish because *“life”* isn’t an isolated subatomic particle, and just as **`heat = mean molecular kinetic energy`** was discovered *empirically* rather than in a dictionary, **moral facts (`like human well-being, fair cooperation, or flourishing`) belong seamlessly inside the causal natural world!**',
          layer3_deepMechanism:
            'Map **Antony & Garcia’s (`2023, pp. 249–276`) core naturalist framework**:\n**(1) Varieties of Ethical Naturalism:** Distinguish **(a) Analytic Naturalism** (`moral concepts can be defined *a priori* via natural terms, e.g., Frank Jackson’s moral functionalism`) from **(b) Synthetic / *A Posteriori* Naturalism (`Cornell Realism`: Richard Boyd, Nicholas Sturgeon, David Brink)**, holding moral terms causally refer to **homeostatic property clusters (`natural kinds`)** discovered empirically, just like `water = H₂O`.\n**(2) Reductive vs. Non-Reductive Naturalism:** **Non-reductive naturalists** argue moral properties (`like biological health or economic inflation`) are **wholly constituted/realized by physical facts (`supervenience`)** without neatly reducing to one simple physics formula (**multiple realizability**).\n**(3) Defeating Moore’s OQA & Mackie’s Queerness:** By separating **conceptual meaning** (`“good”`) from **metaphysical reference** (`natural flourishing cluster`), OQA loses its sting—and because moral facts are *natural*, they cause human judgments and social stability **without queer intuition faculties**!\n**(4) Confronting *Moral Twin Earth* (`Horgan & Timmons`):** If two planets use `“good”` for different natural clusters (`utilitarian vs. Kantian`), wouldn’t causal-reference theory say they merely talk past each other instead of genuinely *disagreeing*? Antony & Garcia examine how refined semantic-normative accounts handle deep conceptual disagreement.',
          layer4_dialecticalObjections:
            'Non-naturalists (**Shafer-Landau, Enoch, Parfit**) and expressivists launch **the Normativity / “Just Too Different” Objection**: *“Sure, `water` and `H₂O` are both descriptive, empirical facts—that’s why empirical science identifies them! But moral facts are **normative (`reason-giving / ought-implying`)**! Equating `what we ought to do` with any descriptive natural cluster (`say, maximizing well-being`) leaves out **why it matters normatively** (`returning Parfit’s “Triviality Objection”: ‘If rightness = maximizing utility, then “Maximizing utility is right” just says “Maximizing utility maximizes utility”—offering zero normative recommendation!’`).”* Antony & Garcia (`2023`) respond that **naturalist properties themselves play indispensable explanatory and practical-deliberative roles** (`linking directly into Unit 4’s Smith & Audi debate!`).',
          layer5_expertFrontierAndTrap:
            '**Distinction Alert (`Analytic vs. Synthetic Naturalism`):** Be crystal clear in exams: **Moore’s OQA** damages naive **Analytic Naturalism** (`claiming “good” = “pleasant” by linguistic definition`), whereas **Synthetic / Cornell Naturalism (`Antony & Garcia 2023`)** embraces OQA’s observation (`“good” isn’t synonymous with any natural word`) and turns it into a virtue via **Kripke–Putnam *a posteriori* identity** (`like “heat = kinetic energy”`)!',
          primarySource: 'Louise Antony & Ernesto V. Garcia (2023), "Ethical Naturalism: Problems and Prospects," in Bloomfield & Copp (Eds.), pp. 249–276',
          recallAnchor: '**Antony & Garcia (2023):** Moral properties are **natural properties** (`avoiding Mackie’s Queerness`); **Synthetic Naturalism** defeats Moore’s OQA via **`water = H₂O`**-style property identity, facing **Moral Twin Earth** & **Normativity** tests.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'G. E. Moore’s Open Question Argument (`OQA`)',
          proponent: 'G. E. Moore',
          sourceWork: 'Principia Ethica §13 / "The Subject Matter of Ethics" (Shafer-Landau 2007, pp. 58–61)',
          premises: [
            'P1 (Definitional Closure Condition): If a predicate M (“good”) is analytically synonymous with a natural or metaphysical predicate N (“pleasant”), then the question “Is N M?” must be semantically equivalent to the trivial, closed question “Is N N?”',
            'P2 (Empirical Openness): For every proposed natural or metaphysical property N (`pleasure, survival, social approval, God’s command`), competent speakers recognize the question “Granted that X is N, is X really good?” as genuinely open, intelligible, and non-trivial.',
          ],
          bridgeRule:
            'By modus tollens (`if synonymous → closed; ¬closed → ¬synonymous`), no natural or metaphysical predicate shares the exact meaning of “good.”',
          conclusion:
            'Therefore, “good” cannot be analytically defined in terms of any natural or metaphysical property (`hence equating them commits the Naturalistic Fallacy`); “good” denotes a simple, indefinable, non-natural property.',
          classicObjection:
            'Synthetic Naturalists (`Antony & Garcia 2023, Boyd, Brink`) argue Moore conflates **analytic synonymy** with **metaphysical property identity**: “Is H₂O really water?” was conceptually open before modern chemistry, yet water IS identical to H₂O *a posteriori*.',
          counterReply:
            'Neo-Mooreans (`Parfit, Enoch`) reply that even *a posteriori* identities require both terms to sit within the same descriptive domain; identifying a **normative** property (`ought/good`) with a purely **descriptive** natural fact collapses normative force into trivial tautology.',
          simpleSummaryHi:
            'G. E. Moore की **Open Question Argument (OQA)** कहती है कि अगर "good" का अर्थ किसी प्राकृतिक या आध्यात्मिक गुण N (जैसे सुख या ईश्वर की इच्छा) के बिल्कुल बराबर होता, तो "क्या N अच्छा है?" पूछना "क्या अविवाहित पुरुष कुंवारा है?" जैसा बेमतलब सवाल होता। लेकिन यह सवाल हमेशा खुला और सार्थक रहता है, इसलिए "good" को किसी भी N से परिभाषित नहीं किया जा सकता (ऐसा करना **Naturalistic Fallacy** है) और यह एक सरल non-natural गुण है। Synthetic Naturalists (Antony & Garcia) कहते हैं कि Moore ने शब्दों के पर्याय (analytic synonymy) को गुणों की असली एकता (metaphysical identity, जैसे water = H₂O) समझ लिया, जिस पर neo-Mooreans कहते हैं कि एक ही दायरे के गुणों में ही ऐसी एकता संभव है।',
        },
        {
          id: 'u3_a2',
          title: 'The Cornell / Synthetic Naturalist Argument (`Antony & Garcia 2023`)',
          proponent: 'Louise Antony & Ernesto V. Garcia (defending Cornell/Synthetic Ethical Naturalism)',
          sourceWork: '"Ethical Naturalism: Problems and Prospects," Oxford Handbook of Moral Realism (2023), pp. 249–276',
          premises: [
            'P1 (Ontological & Epistemic Parsimony): Naturalism explains human beliefs, institutions, and empirical inquiry cleanly within the causal natural order without positing Mackie’s queer non-natural properties or mystical intuition faculties.',
            'P2 (Synthetic Property Identity): Just as natural sciences establish a posteriori identities (`heat = mean molecular kinetic energy`) where two non-synonymous concepts refer to the same real natural kind, moral predicates (`good, just`) can refer causally to natural homeostatic property clusters (`human flourishing, fair social cooperation`).',
            'P3 (Explanatory Contribution): Moral classifications (`e.g., citing systemic injustice to explain a revolution`) figure genuinely in causal-explanatory generalizations across social psychology and history (`Sturgeon`).',
          ],
          bridgeRule:
            'If moral properties are causally efficacious natural kinds referred to synthetically rather than by analytic dictionary synonymy, they evade both Mackie’s Queerness and Moore’s Open Question Argument.',
          conclusion:
            'Therefore, Synthetic Ethical Naturalism secures robust objective moral realism wholly within a naturalistic worldview.',
          classicObjection:
            '**Moral Twin Earth (`Horgan & Timmons`)**: If Earthlings’ word “good” causally tracks consequentialist natural clusters while Twin-Earthlings’ “good” tracks deontological clusters, causal-reference semantics implies they talk past each other rather than genuinely disagreeing morally.',
          counterReply:
            'Naturalists (`Antony & Garcia 2023`) refine functional/teleological reference constraints (`pointing to shared human practical roles of morality`) or adopt analytic-functionalist hybrids (`Smith`) to preserve genuine moral disagreement.',
          simpleSummaryHi:
            'Antony & Garcia (2023) के अनुसार **Synthetic / Cornell Naturalism** मानती है कि जैसे विज्ञान खोजता है कि heat असल में molecular kinetic energy है, वैसे ही नैतिक गुण भी बिना dictionary synonymy के *a posteriori* रूप से प्राकृतिक गुणों के समूह से एक हो सकते हैं। चूंकि "systemic injustice" जैसी बातें क्रांति जैसी वास्तविक घटनाओं को समझाने में causal भूमिका निभाती हैं, इसलिए यह दृष्टिकोण Mackie की queerness और Moore की OQA दोनों से बचकर objective moral realism को बचा लेता है। **Moral Twin Earth** के इस objection पर कि अलग ग्रहों के लोग अलग गुणों की बात करके एक-दूसरे से असहमत नहीं हो पाएंगे, naturalists साझा मानवीय व्यावहारिक भूमिकाओं का हवाला देते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ethical Non-Naturalism',
          tradition: 'Moorean Realism (G. E. Moore; later Audi, Shafer-Landau)',
          literalMeaning: 'Realism holding moral properties are not natural properties.',
          technicalMeaning: 'The metaethical thesis that objective moral truths and properties (`such as Moore’s simple “good”`) exist mind-independently, yet are irreducible to—and ontologically distinct from—empirical/scientific natural properties.',
          simpleMeaningHi:
            '**Ethical Non-Naturalism** मानती है कि objective नैतिक सच और गुण (जैसे Moore का सरल "good") मौजूद तो हैं, लेकिन वे विज्ञान या प्रकृति के किसी भी empirical गुण में बदले नहीं जा सकते।',
          contrastTerm: 'Ethical Naturalism (`Antony & Garcia 2023`)',
          sourceAnchor: 'Unit 3: Moore (2007), pp. 58–61',
        },
        {
          term: 'Naturalistic Fallacy',
          tradition: 'G. E. Moore’s *Principia Ethica*',
          literalMeaning: 'Mistake of identifying “good” with a non-good property.',
          technicalMeaning: 'Moore’s name for the error of defining the simple, unanalyzable property `good` in terms of any other natural (`pleasure, survival`) or metaphysical (`God’s will`) property—confusing what *possesses* goodness with goodness itself.',
          simpleMeaningHi:
            '**Naturalistic Fallacy** (Moore) का मतलब है सरल और अपरिभाष्य गुण "good" को किसी दूसरे प्राकृतिक (जैसे सुख) या आध्यात्मिक (जैसे ईश्वर की इच्छा) गुण के बराबर मान लेने की भूल करना।',
          contrastTerm: 'Synthetic Property Identity (`Water = H₂O`)',
          sourceAnchor: 'Unit 3: Moore (2007), pp. 58–61',
        },
        {
          term: 'Open Question Argument (`OQA`)',
          tradition: 'G. E. Moore’s Semantic Methodology',
          literalMeaning: 'Test asking whether “Is N good?” remains open.',
          technicalMeaning: 'Moore’s argument that because “X is N, but is X good?” stays intelligible and open for every candidate definition N (unlike closed “Is an unmarried man a bachelor?”), `good` cannot be analytically defined by N.',
          simpleMeaningHi:
            '**Open Question Argument (OQA)** यह जांच है कि चूंकि हर प्रस्तावित परिभाषा N के लिए "X में N है, पर क्या X अच्छा है?" सवाल हमेशा खुला रहता है, इसलिए "good" को N से परिभाषित नहीं किया जा सकता।',
          contrastTerm: 'A Posteriori Property Identity / Paradox of Analysis',
          sourceAnchor: 'Unit 3: Moore (2007), pp. 60–61',
        },
        {
          term: 'Synthetic Ethical Naturalism (`Cornell Realism`)',
          tradition: 'Contemporary Naturalist Realism (Antony & Garcia 2023)',
          literalMeaning: 'Naturalism grounded in empirical (`synthetic`) rather than definitional (`analytic`) identity.',
          technicalMeaning: 'The view that moral properties are identical to—or constituted by—complex natural properties (`like biological health or homeostatic flourishing clusters`), discovered *a posteriori* rather than by conceptual synonymy.',
          simpleMeaningHi:
            '**Synthetic Ethical Naturalism** (Cornell Realism) मानती है कि नैतिक गुण जटिल प्राकृतिक गुणों (जैसे मानवीय खुशहाली) के बराबर हैं, लेकिन यह बराबरी शब्दकोश से नहीं बल्कि अनुभव (*a posteriori*, जैसे water = H₂O) से जानी जाती है।',
          contrastTerm: 'Analytic Naturalism & Moorean Non-Naturalism',
          sourceAnchor: 'Unit 3: Antony & Garcia (2023), pp. 249–276',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: THE STATUS OF MORALITY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'The status of morality',
      whatThisUnitCovers:
        'Synthesizes the metaethical status of morality around **objectivity** and **naturalistic/explanatory viability** through **Michael Smith’s (2007)** *"Realism"* (`pp. 63–68`, condensing *The Moral Problem* triad & rational-convergence dispositionalism) and **Robert Audi’s (2023)** *"The Explanatory Roles of Moral Facts and the Case for Moral Realism"* (`Oxford Handbook of Moral Realism`, pp. 456–474), alongside key Suggested Readings (**Foot, McDowell, Horwich, Foster & Schroeder, Shafer-Landau**).',
      simpleIntro:
        'Even if moral facts exist, one stubborn puzzle remains: how can a real fact about the world also pull at our heartstrings and give us a reason to act? Suppose we meet someone completely indifferent to suffering—does morality still have a grip on them? This final unit brings together the strands of metaethics to ask what authority morality holds. We study Michael Smith’s attempt to capture what fully rational people would agree to desire, and Robert Audi’s case that moral facts genuinely help explain our actions, judgments, and shared social life.',
      simpleIntroHi:
        'मान लीजिए नैतिक तथ्य सच में दुनिया में मौजूद भी हैं, फिर भी एक जिद्दी पहेली बचती है: कोई बाहरी तथ्य हमारे दिल में हलचल मचाकर हमें काम करने की वजह कैसे दे सकता है? अगर किसी को दूसरों के दर्द से कोई फर्क ही न पड़े, तो क्या नैतिकता की उस पर कोई पकड़ है? यह आखिरी unit **Metaethics** के सारे धागे जोड़कर नैतिकता के अधिकार और हैसियत को परखती है—जहां **Michael Smith** हमारे सबसे समझदार और शांत रूप की सहमति को कसौटी बनाते हैं, और **Robert Audi** दिखाते हैं कि नैतिक सच हमारे समाज और कामों को सचमुच समझाते हैं।',
      readingGuides: [
        {
          citation: 'Smith (2007); Audi (2023)',
          simpleTakeaway:
            'Smith solves the tug-of-war between moral facts and personal motivation by defining what is right as what a calmer, fully informed version of you would want you to do—making moral truth something rational people would converge on. Audi argues moral truths aren’t idle ghosts: recognizing unfairness genuinely explains why protests happen and why fair laws endure.',
          deepInsight:
            'Smith tackles ’The Moral Problem’—reconciling cognitivism, motivational internalism, and Humean psychology—through dispositional rational-convergence realism. Audi counters Harman-style explanatory-impotence objections by showing how moral properties play non-redundant explanatory roles in character, moral perception, and normative social stability, defending robust moral realism.',
          simpleTakeawayHi:
            '**Michael Smith** नैतिक तथ्यों और निजी प्रेरणा की खींचतान को ऐसे सुलझाते हैं: जो सही है, वह वही है जो आपका एक बिल्कुल शांत, समझदार और पूरी जानकारी वाला रूप आपसे करने को कहेगा—यानी सभी तार्किक लोग उसी पर आकर मिलेंगे। **Robert Audi** कहते हैं कि नैतिक सच कोई बेकार भूत नहीं हैं: अन्याय को पहचानना ही असली वजह है कि क्यों विरोध प्रदर्शन होते हैं और अच्छे कानून टिकते हैं।',
          deepInsightHi:
            '**Smith** **cognitivism**, **motivational internalism** और **Humean psychology** के टकराव को—जिसे वे **’The Moral Problem’** कहते हैं—**dispositional rational-convergence realism** से हल करते हैं। वहीं **Audi** **Harman** की **explanatory-impotence** आपत्ति का जवाब **explanatory pluralism** से देते हैं, यह दिखाकर कि नैतिक गुण चरित्र, **moral perception** और सामाजिक स्थिरता की व्याख्या में गैर-बदली भूमिका निभाते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Michael Smith’s “The Moral Problem” & Dispositional Rational-Convergence Realism',
          tier: 'Advanced',
          simpleBasicsHi:
            'सोचिए अभी आप गुस्से में किसी को एक कड़वा ईमेल भेजने वाले हैं। लेकिन कल्पना कीजिए कि आपका ही एक भविष्य का रूप है जिसके पास सारी सच्ची जानकारी है, कोई गुस्सा या घबराहट नहीं है, और सोच बिल्कुल साफ है—वह शांत रूप आपसे क्या करने को कहेगा? **Michael Smith** कहते हैं कि यही हमारे सही होने की कसौटी है, और वे इसी से **The Moral Problem** सुलझाते हैं कि कैसे नैतिकता एक तरफ पक्का सच भी हो सकती है और दूसरी तरफ हमें अंदर से प्रेरित भी कर सकती है।',
          simpleDeepHi:
            '**Smith** (*The Moral Problem*; Shafer-Landau 2007, pp. 63–68) तीन ऐसी बातों का टकराव दिखाते हैं जो अकेले-अकेले सच लगती हैं: (1) **Objectivity** (नैतिक निर्णय विश्वास हैं), (2) **Motivational Internalism** (सही मानने पर थोड़ी प्रेरणा मिलनी ही चाहिए), और (3) **Humeanism** (विश्वास और इच्छा अलग हैं)। **Smith** इसे **advice-model dispositionalism** से हल करते हैं: किसी काम का सही होना यह तथ्य है कि हमारे **fully rational selves** एक राय से (**rational convergence**) चाहेंगे कि हमारा आज का रूप वह काम करे।',
          layer1_whatIsIt:
            'In *"Realism"* (`Shafer-Landau 2007, pp. 63–68`, distilling his landmark *The Moral Problem*), **Michael Smith** diagnoses **the central puzzle of metaethics** as a clash among three individually compelling theses: **(1) Moral Objectivity (`Cognitivism/Realism`)**, **(2) Practicality (`Motivational Internalism`: judging right entails motivation, ceteris paribus)**, and **(3) The Humean Theory of Motivation (`beliefs alone never motivate without an independent desire`)**. Rather than surrendering any of the three, Smith resolves the triad by analyzing **moral rightness as a dispositional fact about what our fully rational, fully informed selves would desire our actual selves do**—anchoring **rational convergence** across agents!',
          layer2_whyItMattersAndAnalogy:
            'Think of **advice from an idealized, crystal-clear future version of yourself**. Right now, exhausted and angry, you want to send a cruel email. Yet imagine a **fully informed, calm, logically coherent version of you** (`no false facts, no blind spots, vivid imagination`). What would *that* fully rational self want your messy actual self to do right now? **Not send it!** Notice the genius of Smith’s bridge: whether your idealized self would desire something is an **objective, cognitive FACT (`saving Moral Realism`)**; yet because any rational person is *disposed* to align with what she judges rational (`so long as she isn’t depressed or weak-willed`), **belief in that fact reliably links up with motivation (`honoring both Practicality AND Humean belief-desire psychology`)**!',
          layer3_deepMechanism:
            'Unpack **Smith’s (`2007, pp. 63–68`) triad and dispositional solution**:\n**(1) The Inconsistent Triad (`The Moral Problem`):**\n- **Thesis 1 (`Objectivity`):** Moral judgments express truth-apt beliefs about objective moral facts.\n- **Thesis 2 (`Motivational Internalism`):** Judging `“A is right”` reliably motivates an agent to do `A` (`unless suffering practical irrationality like depression/weakness of will`).\n- **Thesis 3 (`Humean Psychology`):** Motivation always requires **Belief + Independent Desire (`distinct existences`)**; no belief can entail a desire.\n*Apparent Clash:* Non-cognitivists keep 2 & 3 by dropping 1; Externalist Realists (`Brink, Shafer-Landau`) keep 1 & 3 by dropping 2; Anti-Humeans (`McDowell, Nagel`) keep 1 & 2 by dropping 3.\n**(2) Smith’s *Normative vs. Motivating Reasons* Split:** **Motivating reasons** (`causing action`) are strictly Humean `belief + desire` pairs. **Normative reasons** (`justifying action`) are beliefs about **what an agent’s fully rational counterpart (`desire-set purged of error and incoherence`) would desire her actual self to do**.\n**(3) Conceptual Rationalism & Convergence:** Because rationality (`unlike arbitrary tastes`) is universal—if fully informed, coherent agents would **converge** in their desires regarding moral cases (`just as cooks or mathematicians converge under ideal conditions`)—**“A is right”** picks out an **objective, natural/analytic dispositional fact** (`allowing naturalistic reduction without losing normativity!`).',
          layer4_dialecticalObjections:
            'Two sharp objections target Smith’s elegant compromise:\n**(1) The Convergence Doubt (`Bernard Williams / Mackie`):** Why believe two fully rational, fully informed agents starting from wildly different temperaments (`say, a compassionate saint vs. a hyper-consistent egoist`) MUST **converge** on identical desires? If their idealized desires diverge, Smith’s analysis **collapses straight back into Relativism (`Harman`)**!\n**(2) The Moral Fetishism Objection (`Smith’s own famous reply vs. Externalists`):** Wait—on Internalism, if a good person changes her mind (`“I used to think X was right, now I think Y is right”`) and automatically shifts her motivation to match her *de dicto* belief *“whatever is right,”* isn’t she caring about abstract *“rightness”* (`moral fetishism`) rather than caring directly about *suffering friends*? Smith distinguishes good agents’ direct non-derivative concerns (`caring for friends`) from rational coherence dispositions (`non-fetishistic`).',
          layer5_expertFrontierAndTrap:
            '**Key Conceptual Trap (`Advising vs. Example Model`):** Smith explicitly warns against analyzing *“It is right for me to do A”* as *“My fully rational self would **do** A”* (`the Example Model`)! Why? Suppose I just lost a squash match and feel furious—my **fully rational self would NEVER be in a blind rage wanting to smash a racket**, so she wouldn’t be choosing how to manage fury (`she’d calmly shake hands`)! Instead, Smith uses the **Advice Model**: *“What would my fully rational self **desire my actual non-ideal self** to do here and now (`e.g., walk away and take deep breaths`)?”*',
          primarySource: 'Michael Smith (2007), "Realism," in Shafer-Landau (Ed.), pp. 63–68',
          recallAnchor: '**Michael Smith (2007):** **Moral Problem Triad (`Objectivity + Internalism + Humeanism`)** solved via **Advice-Model Rational Convergence**: rightness = fact about what **fully rational selves would desire our actual selves to do**.',
        },
        {
          id: 'u4_c2',
          name: 'Robert Audi (2023): Explanatory Roles of Moral Facts & the Case for Moral Realism',
          tier: 'Advanced',
          simpleBasicsHi:
            'मान लीजिए कोई पूछता है कि ’उस ईमानदार अधिकारी ने अपनी नौकरी दांव पर लगाकर भ्रष्टाचार का खुलासा क्यों किया?’ अगर आप सिर्फ उसके दिमाग के न्यूरॉन्स और शरीर की हरकतें गिनें, तो असली जवाब छूट जाएगा! हम सीधा कहते हैं: ’क्योंकि वह नीति वाकई अन्यायपूर्ण थी।’ **Robert Audi (2023)** **Gilbert Harman** के **Explanatory Test** का जवाब देते हुए साबित करते हैं कि नैतिक तथ्य हमारे कामों और समाज को समझने में असली भूमिका निभाते हैं।',
          simpleDeepHi:
            '**Harman** ने चुनौती दी थी कि जैसे प्रयोगशाला में इलेक्ट्रॉन दिखते हैं, वैसे नैतिक तथ्य किसी अवलोकन की व्याख्या नहीं करते—सिर्फ हमारी परवरिश काफी है। **Audi** (2023, pp. 456–474) इस संकीर्ण **physicalism** को खारिज करके **Explanatory Pluralism** रखते हैं: प्राकृतिक तथ्यों पर टिके (**grounded**) नैतिक गुण हमारे कारणों, नैतिक संवेदनशीलता (**moral perception**), और न्यायपूर्ण संस्थाओं की मजबूती को बिना किसी भौतिक नियम को तोड़े गहराई से समझाते हैं।',
          layer1_whatIsIt:
            'In *"The Explanatory Roles of Moral Facts and the Case for Moral Realism"* (*Oxford Handbook of Moral Realism*, Bloomfield & Copp 2023, pp. 456–474), **Robert Audi** confronts **Gilbert Harman’s famous Explanatory Test** (`“If moral facts don’t help explain our observations—unlike electrons in cloud chambers—we shouldn’t believe in them!”`). Audi argues that anti-realists rely on an overly narrow, **scientistic model of explanation** (`purely physical-causal explanation`). Through **Explanatory Pluralism**, Audi demonstrates that **moral facts play genuine, indispensable rational, intentional, and epistemic explanatory roles**—supporting a non-reductive **Intuitionist Moral Realism** (`grounded on natural base-properties`)!',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone asks: *“Why did a brilliant whistle-blower sacrifice her career and risk prison?”* If you look strictly at physics (`neurons firing, vocal cords vibrating`), you miss the *real* reason! We rightly explain: **“She acted because the policy was deeply unjust, and she recognized its injustice.”** Wait—does **injustice** act like a physical billiard ball bumping neurons? No! Rather, **moral facts (`real grounded properties like cruelty or injustice`) explain actions and moral beliefs through rational responsiveness, normative reasons, and intentional explanation** (`just as mathematical truths or logical inconsistencies explain why a mathematician discards a flawed proof!`).',
          layer3_deepMechanism:
            'Trace **Audi’s (`2023, pp. 456–474`) defense of moral explanation and realism**:\n**(1) Reframing Harman’s Explanatory Challenge:** Harman claimed an observation *“Seeing kids burn a cat → judging ‘That’s wrong’”* is completely explained by the kids’ psychology plus *our moral upbringing*, making *actual wrongness* explanatorily idle. Audi replies: *(a)* our moral upbringing itself tracks **natural base-properties (`pain, cruelty`) on which moral wrongness non-accidentally depends (`supervenes/grounds`)**; and *(b)* restricting “legitimate explanation” solely to empirical physics begs the question against mathematics, logic, and normativity.\n**(2) Explanatory Pluralism (`Causal vs. Rational/Intentional/Epistemic`):** Audi distinguishes **efficient causal explanation** (`atoms colliding`) from **rational/normative explanation** (`why an agent has reason to act or believe`) and **intentional explanation** (`how grasping moral facts guides human deliberation and social institutions`).\n**(3) Grounded Non-Reductive Realism & Epistemic Intuitionism:** For Audi, moral properties (`wrongness, justice`) are **non-reductive yet tightly grounded in natural properties** (`you can’t have two identical natural situations differing morally!`); thus moral facts explain *via* their natural grounds while supplying irreducible normative authority, known through **self-evident *prima facie* moral principles (`Rossian intuitionism`)** rather than mysterious magical faculties.',
          layer4_dialecticalObjections:
            'Naturalists (**Sturgeon, Antony & Garcia 2023**) and Error Theorists (**Mackie, Joyce**) press Audi from both flanks:\n**(1) The Epiphenomenalism / Overdetermination Dilemma (`Harman / Sturgeon`):** If moral wrongness isn’t *identical* to a natural causal property (`Audi’s non-reductivism`), doesn’t the natural base (`“deliberately causing severe pain”`) do **100% of the causal work** of explaining the whistle-blower’s belief—leaving the *moral* property `wrongness` causally redundant (`epiphenomenal`)?\n**(2) Audi’s Rejoinder:** Even if efficient-causal work runs through natural base-properties, **moral facts aren’t floating extras**—they stand in constitutive grounding relations (`like higher-level mathematical/logical features`) and supply **irreducible normative-rational explanation** (*why* treating the base-fact as a reason makes sense!).',
          layer5_expertFrontierAndTrap:
            '**Critical Contrast (`Cornell Naturalism vs. Audi’s Grounded Non-Naturalism`):** Both **Sturgeon/Antony & Garcia (`Unit 3`)** and **Robert Audi (`Unit 4`)** answer **Harman’s explanatory challenge** in defense of Moral Realism! Yet notice *how* they differ: **Cornell Naturalists** claim moral facts explain *because moral properties ARE causal natural properties*; **Robert Audi (2023)** defends **non-reductive moral realism** by expanding **explanation itself (`Explanatory Pluralism`)** to include **rational, normative, and grounded explanations** alongside empirical causation!',
          primarySource: 'Robert Audi (2023), "The Explanatory Roles of Moral Facts and the Case for Moral Realism," in Bloomfield & Copp (Eds.), pp. 456–474',
          recallAnchor: '**Audi (2023):** **Harman’s explanatory test** assumes narrow physicalism; **Explanatory Pluralism** shows grounded **moral facts** play genuine **rational, intentional, and normative explanatory roles** securing **Moral Realism**.',
        },
        {
          id: 'u4_c3',
          name: 'Mapping the Frontiers of Moral Status: Foot, McDowell, Horwich & Objectivity vs. Reduction',
          tier: 'Expert',
          simpleBasicsHi:
            'पूरे **DSE 35** कोर्स को एक बड़ी अदालत समझिए जो पूछ रही है: ’नैतिकता का असली पासपोर्ट क्या है?’ **Unit 1** कहता है यह सिर्फ भावना है, **Unit 2** कहता है यह भ्रम या सामाजिक सौदा है, और **Unit 3** इसे प्राकृतिक या अनोखा सच बताता है। **Unit 4** के आखिर में **Philippa Foot**, **John McDowell** और **Paul Horwich** जैसे चिंतक इस बहस को और धार देते हैं कि क्या नैतिकता बिना विज्ञान में घुले भी **objective** रह सकती है।',
          simpleDeepHi:
            '**Foot (2007)** कांट के रहस्यमयी ’categorical imperative’ पर सवाल उठाकर नैतिकता को **hypothetical imperatives** (हमारी वास्तविक इच्छाओं और भलाई से जुड़े कारणों) की तरह देखती हैं। **McDowell (2007)** **Mackie** को जवाब देते हैं कि रंगों की तरह नैतिक गुण भी **secondary qualities** जैसे हो सकते हैं—जो इंसानी संवेदनशीलता से जुड़कर भी बिल्कुल **objective** हैं; और **Horwich** **deflationism** से ’moral truth’ की पहेली को भाषाई स्तर पर हल्का करते हैं।',
          layer1_whatIsIt:
            'Synthesizing Unit 4’s core problems—**the possibility of ethical objectivity** and **the possibility of naturalistic reduction**—alongside the syllabus **Suggested Readings** reveals four landmark contemporary positions: **(1) Philippa Foot’s (2007)** *Morality as a System of Hypothetical Imperatives* (`challenging Kantian categorical magic`); **(2) John McDowell’s (2007)** *Values and Secondary Qualities* (`non-reductive perceptual realism modeled on color`); **(3) Paul Horwich’s (2023)** *Deflationary Metaethics* (`dissolving metaphysical inflation via semantic deflationism`); and **(4) Foster & Schroeder (2023) / Shafer-Landau (2007)** on **defining Moral Realism and Moral Rationalism**.',
          layer2_whyItMattersAndAnalogy:
            'Think of the entire **DSE 35 course** as a grand courtroom debating **“What is Morality’s Passport?”**\n- **Hume / Ayer / Blackburn (`Unit 1`):** *“Morality has no descriptive passport at all—it’s an expressive sensibility!”*\n- **Mackie / Harman (`Unit 2`):** *“Morality claims an absolute objective passport, which is either forged (`Error Theory`) or valid only within local borders (`Relativism`)!”*\n- **Philippa Foot (`2007`):** *“Moral rules work like club etiquette (`hypothetical imperatives`)—binding only those who care about justice (`no Kantian spell needed!`).”*\n- **John McDowell (`2007`):** *“Values are real like redness (`secondary qualities`)—world-involving yet constitutively tied to human moral perception, resisting bare scientific reduction!”*\n- **Paul Horwich (`2023`):** *“Stop arguing about spooky metaphysics! Once you grasp deflationary truth and use-meaning, moral truth needs zero heavy ontological baggage!”*',
          layer3_deepMechanism:
            'Connect **the three Suggested-Reading frontiers directly to Unit 4’s twin themes**:\n**(1) Can Objectivity Survive Without Reduction (`McDowell` & `Shafer-Landau`)?** **John McDowell (2007)** rejects Mackie’s assumption that *objective = utterly independent of human sensibility* (`Primary Quality`). Like **redness (`Secondary Quality`)**, values are objectively *there* to merit appropriate responses (`non-reductive moral realism`), though inaccessible to stripped-down value-neutral physics (`blocking reductive naturalism!`). Meanwhile, **Russ Shafer-Landau (2007)** defends **non-naturalist Moral Rationalism** (`categorical moral reasons don’t reduce to desires`).\n**(2) Can Naturalism Capture Categorical Authority (`Foot` vs. `Smith`)?** **Philippa Foot (2007)** famously argued moral imperatives lack mysterious *categorical* escapability—just as etiquette binds those who care about politeness, morality rationally binds those who care about morality (**Hypothetical Imperatives**). **Michael Smith (`2007`)** disagrees: **rational convergence** restores categorical objectivity via *what any fully rational agent would desire*!\n**(3) Deflationary Escape (`Paul Horwich 2023` & `Foster & Schroeder 2023`):** **Paul Horwich** applies **truth-deflationism** (`“‘P’ is true ↔ P”`) to dissolve heavy debates over “queer moral truth-makers,” raising the sharp question (**Foster & Schroeder 2023**) of *how to define Moral Realism itself* (`stance-independence / non-minimalist truth`) so Quasi-Realists and Deflationists don’t blur into Robust Realists!',
          layer4_dialecticalObjections:
            'Every frontier option carries an exact trade-off: **Foot’s** hypothetical-imperative view threatens moral universalism (`making the amoralist immune to rational criticism, echoing Harman`); **McDowell’s** secondary-quality analogy risks **relativizing morality to species-specific human sensibilities** (`what if alien sensibilities differ?`); and **Horwich’s** deflationism faces **Creeping Minimalism** (`if moral truth comes cheap, how do we capture the substantive divide between objective cruelty and mere local preference?`).',
          layer5_expertFrontierAndTrap:
            '**Capstone Distinction (`McDowell` vs. `Mackie` on Secondary Qualities):** Notice BOTH **Mackie (`Unit 2`)** and **McDowell (`Suggested Reading`)** compare values to **colors (`secondary qualities`)**, yet reach **opposite conclusions**! Why? **Mackie** follows Locke (`treating secondary qualities as subjective mind-projections falsely objectified by naive speakers → Error Theory!`); **McDowell** treats secondary qualities as **genuine, irreducible, response-dependent objective properties in the world (`dispositions to merit responses`) → Moral Realism!**',
          primarySource: 'Smith (2007), pp. 63–68; Audi (2023), pp. 456–474; Foot (2007); McDowell (2007); Horwich (2023); Foster & Schroeder (2023)',
          recallAnchor: '**Unit 4 Synthesis:** **Smith** bridges objectivity & Humeanism via **rational convergence**; **Audi** defends **Explanatory Pluralism**; **Foot** (`hypothetical`), **McDowell** (`secondary qualities`), & **Horwich** (`deflationism`) map the limits of reduction.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Michael Smith’s Solution to “The Moral Problem” Triad',
          proponent: 'Michael Smith',
          sourceWork: '"Realism" (Shafer-Landau 2007, pp. 63–68; summarizing The Moral Problem)',
          premises: [
            'P1 (Objectivity): Moral judgments express truth-apt beliefs about objective moral requirements.',
            'P2 (Practicality / Internalism): Judging an action A is right reliably produces motivation to do A (`absent practical irrationality like depression or akrasia`).',
            'P3 (Humean Theory of Motivation): Motivation requires a belief paired with an independent desire (`beliefs and desires are distinct existences`).',
            'P4 (Advice-Model Rational Analysis): “A is right” means roughly “My fully rational, fully informed self would desire that my actual non-ideal self do A.”',
          ],
          bridgeRule:
            'Because coherence demands an agent’s actual desires align with what she believes her fully rational self would desire (`unless practically irrational`), a belief about rational desires (`P1 + P4`) reliably tracks desire (`P2`) without collapsing belief into desire (`P3`).',
          conclusion:
            'Therefore, Moral Realism, Motivational Internalism, and Humean Moral Psychology are mutually consistent via dispositional rational convergence.',
          classicObjection:
            '**Failure of Convergence (`Williams / Mackie`)**: Fully informed, internally consistent agents with radically different core temperaments (`e.g., pure egoist vs. impartial altruist`) need not converge on identical desires—collapsing Smith’s analysis into Relativism.',
          counterReply:
            'Smith defends conceptual rationalism: substantive moral inquiry presupposes that genuine normative reasons are universal (`non-arbitrary`), meaning rational reflection under full information pressures coherent agents toward shared moral principles.',
          simpleSummaryHi:
            'Michael Smith "The Moral Problem" की तीन उलझी हुई बातों—(1) Moral Objectivity, (2) Motivational Internalism, और (3) Humean psychology (belief और desire अलग हैं)—को एक साथ सुलझाते हैं। वे **Advice Model** देते हैं: "A सही है" का मतलब है कि मेरा पूरी तरह से तार्किक और जानकार रूप (fully rational self) चाहेगा कि मेरा आज का अधूरा रूप A करे; ऐसे में अगर कोई व्यावहारिक कमजोरी न हो, तो यह belief अपने आप प्रेरणा पैदा करता है। Williams और Mackie के इस objection पर कि पूरी तरह तार्किक लोग भी अलग-अलग इच्छाओं पर पहुंच सकते हैं, Smith कहते हैं कि नैतिक तर्क अपने आप में सार्वभौम कारणों के मिलन (convergence) की उम्मीद करता है।',
        },
        {
          id: 'u4_a2',
          title: 'Robert Audi’s Explanatory-Pluralism Argument Against Harman’s Test',
          proponent: 'Robert Audi',
          sourceWork: '"The Explanatory Roles of Moral Facts and the Case for Moral Realism," Oxford Handbook of Moral Realism (2023), pp. 456–474',
          premises: [
            'P1 (Harman’s Anti-Realist Criterion): An entity/fact earns ontological commitment only if it plays a genuine role in explaining our observations or experiences.',
            'P2 (Explanatory Pluralism): Legitimate explanation is not exhausted by efficient physical causation (`billiard-ball mechanics`); it encompasses rational, intentional, normative, and constitutive-grounding explanations (`as in logic, mathematics, and human agency`).',
            'P3 (Explanatory Indispensability of Grounded Moral Facts): Moral properties (`justice, cruelty, wrongness`) are tightly grounded in natural base-properties and figure indispensably in explaining rational agency, moral deliberation, and institutional accountability.',
          ],
          bridgeRule:
            'Once explanatory legitimacy includes rational/normative and grounded-base explanations alongside physical causation (`P2`), grounded moral facts satisfy Harman’s explanatory criterion (`P1 + P3`).',
          conclusion:
            'Therefore, Harman’s Explanatory Test fails to defeat Moral Realism; moral facts hold legitimate explanatory roles supporting non-reductive realism.',
          classicObjection:
            '**Causal Exclusion / Epiphenomenalism (`Naturalist & Error-Theorist Critique`)**: If non-reductive moral properties are distinct from their natural physical grounds, the physical base alone suffices causally to explain every human brain state and moral belief—rendering the moral property causally idle.',
          counterReply:
            'Audi responds that grounded moral properties are not rival physical causes competing with neurons; rather, they constitutively explain *why* those natural facts constitute normative reasons to which rational agents respond.',
          simpleSummaryHi:
            'Harman ने कहा था कि नैतिक तथ्यों को तभी माना जाए जब वे हमारे अनुभवों को समझाने में जरूरी हों। Robert Audi (2023) इसके खिलाफ **Explanatory Pluralism** रखते हैं: असली व्याख्या सिर्फ भौतिक धक्का-मुक्की (physical causation) तक सीमित नहीं है, बल्कि उसमें rational, intentional और grounded-base व्याख्याएं भी शामिल हैं। चूंकि अन्याय या क्रूरता जैसे नैतिक गुण प्राकृतिक गुणों में मजबूती से टिके (grounded) होते हैं और मानव व्यवहार को समझाते हैं, इसलिए वे Harman की परीक्षा पास करते हैं। Causal exclusion के objection पर Audi कहते हैं कि नैतिक गुण neurons से मुकाबला नहीं करते, बल्कि वे यह समझाते हैं कि वे प्राकृतिक गुण नैतिक रूप से क्यों मायने रखते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'The Moral Problem Triad',
          tradition: 'Contemporary Metaethics (Michael Smith)',
          literalMeaning: 'Three-way tension in moral philosophy.',
          technicalMeaning: 'The apparent inconsistency among (1) Moral Objectivity (`Cognitivism`), (2) Practical Motivational Internalism, and (3) The Humean Theory of Motivation (`beliefs and desires as distinct existences`).',
          simpleMeaningHi:
            '**The Moral Problem Triad** (Michael Smith) तीन बातों का टकराव है: (1) नैतिकता का objective होना, (2) सही मानने पर काम करने की प्रेरणा मिलना (Internalism), और (3) प्रेरणा के लिए belief के साथ अलग desire का जरूरी होना (Humeanism)।',
          contrastTerm: 'Motivational Externalism (`Brink`) & Anti-Humeanism (`McDowell`)',
          sourceAnchor: 'Unit 4: Smith (2007), pp. 63–68',
        },
        {
          term: 'Dispositional / Rational-Convergence Realism',
          tradition: 'Analytic Moral Rationalism (Michael Smith)',
          literalMeaning: 'Rightness defined by idealized rational desires.',
          technicalMeaning: 'Smith’s Advice-Model thesis that normative rightness consists in what all fully informed, coherent (`fully rational`) agents would converge in desiring their actual non-ideal selves to do.',
          simpleMeaningHi:
            'Smith का **Dispositional / Rational-Convergence Realism** (Advice Model) कहता है कि सही काम वह है जिसे हमारे पूरी तरह जानकार और तार्किक रूप चाहेंगे कि हमारा आज का अधूरा रूप करे।',
          contrastTerm: 'Example Model & Radical Moral Relativism (`Harman`)',
          sourceAnchor: 'Unit 4: Smith (2007), pp. 65–68',
        },
        {
          term: 'Explanatory Pluralism (`Moral Explanation`)',
          tradition: 'Contemporary Moral Realism & Intuitionism (Robert Audi 2023)',
          literalMeaning: 'Recognition of multiple legitimate modes of explanation.',
          technicalMeaning: 'Audi’s thesis against Harman that genuine explanation extends beyond narrow efficient physical causation to include rational, intentional, normative, and grounded-base explanations in which moral facts participate.',
          simpleMeaningHi:
            'Robert Audi का **Explanatory Pluralism** कहता है कि असली व्याख्या सिर्फ भौतिक धक्का-मुक्की तक सीमित नहीं है, बल्कि इसमें तार्किक और नैतिक व्याख्याएं भी पूरी तरह वैध हैं।',
          contrastTerm: 'Causal-Scientistic Reductionism (`Harman’s Explanatory Test`)',
          sourceAnchor: 'Unit 4: Audi (2023), pp. 456–474',
        },
        {
          term: 'Secondary-Quality Moral Realism',
          tradition: 'Sensibility Theory (John McDowell)',
          literalMeaning: 'Values modeled on colors (`response-dependent properties`).',
          technicalMeaning: 'McDowell’s non-reductive realism arguing moral values (`like redness`) are genuine objective properties in the world understood essentially in terms of their disposition to merit appropriate human responses.',
          simpleMeaningHi:
            'McDowell का **Secondary-Quality Moral Realism** नैतिक मूल्यों को रंगों (जैसे लाल रंग) जैसा मानता है—वे दुनिया के असली गुण हैं जिन्हें सही मानवीय प्रतिक्रिया के संदर्भ में समझा जाता है।',
          contrastTerm: 'Mackie’s Lockean Error Theory & Reductive Physicalism',
          sourceAnchor: 'Unit 4 Suggested Reading: McDowell (2007)',
        },
      ],
    },
  ],
  assessments: {
    mcqs: [
      // =======================================================================
      // UNIT 1 MCQs (u1_m1..u1_m5 — correctIndex: 0, 1, 2, 3, 0)
      // =======================================================================
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'David Hume — Reason, Passions & Motivation',
        sourceAnchor: 'Hume (2007), Treatise II.3.3 & III.1.1, pp. 8–17',
        stem: 'In *A Treatise of Human Nature* (`Shafer-Landau 2007, pp. 8–17`), why does **David Hume** deny that moral distinctions are derived from reason alone?',
        stemHi: '*A Treatise of Human Nature* (`Shafer-Landau 2007, pp. 8–17`) में **David Hume** यह क्यों नकारते हैं कि नैतिक भेद केवल तर्क (reason) से निकलते हैं?',
        options: [
          'Because pure reason deals strictly with demonstrative relations or empirical facts and is motivationally inert, whereas moral judgments actively influence the will and actions.',
          'Because human beings lack any rational capacity to judge causal means-to-ends relations or detect factual errors in everyday life.',
          'Because moral terms are literal grammatical nonsense whose utterance fails every logical criterion of the Vienna Circle.',
          'Because moral obligations are derived exclusively from implicit social-bargaining contracts agreed among rational egoists.',
        ],
        optionsHi: [
          'क्योंकि शुद्ध तर्क केवल विचारों के संबंधों या तथ्यों को देखता है और प्रेरणा के मामले में निष्क्रिय है, जबकि नैतिक फैसले इच्छा और कर्म को सीधे प्रभावित करते हैं।',
          'क्योंकि इंसानों में रोजमर्रा के जीवन में कारण-कार्य संबंध समझने या तथ्यात्मक गलतियां पकड़ने की कोई तार्किक क्षमता नहीं होती।',
          'क्योंकि नैतिक शब्द व्याकरण की दृष्टि से बिल्कुल बकवास हैं और Vienna Circle के हर तार्किक नियम में फेल होते हैं।',
          'क्योंकि नैतिक दायित्व केवल स्वार्थी लोगों के बीच हुए गुप्त सामाजिक समझौतों से निकलते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Hume argues that reason discovers only relations of ideas (`mathematics/logic`) or matters of fact (`empirical truth`), remaining **motivationally passive**. Since morals excite passions and produce or prevent actions directly, reason alone—the *“slave of the passions”*—cannot originate moral distinctions.',
        teachingTakeaway:
          '**Hume’s Motivation Argument:** Moral judgments move us directly → Pure reason never moves us without passion → Morals spring from sentiment, not pure reason.',
        explanationHi:
          'Hume दिखाते हैं कि reason केवल *relations of ideas* (गणित/तर्क) या *matters of fact* को खोजती है, और खुद से कोई एक्शन शुरू नहीं कर सकती। चूंकि नैतिकता हमें सीधे प्रेरित करती है और कर्म कराती है, इसलिए वह शुद्ध तर्क से नहीं बल्कि भावना (sentiment) से निकलती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Exaggerated Irrationalism Trap',
            whyTempting: 'Students recall “reason is the slave of the passions” and jump to thinking Hume denies reason any role in action.',
            refutation: 'Hume explicitly grants reason two crucial roles: identifying causal means-to-ends and correcting false beliefs about whether an object really exists or suits our passion.',
          },
          2: {
            trapName: 'Anachronistic Ayer Trap',
            whyTempting: 'Both Hume and Ayer belong to the non-cognitivist arc in Unit 1.',
            refutation: 'Logical Positivism and the Verification Criterion of Meaning belong to **A. J. Ayer (Unit 1)** in the 20th century, not 18th-century Hume.',
          },
          3: {
            trapName: 'Harman Relativism Swap',
            whyTempting: 'Implicit bargaining conventions also explain why moral norms motivate agents.',
            refutation: 'Implicit socio-bargaining agreements belong to **Gilbert Harman’s Moral Relativism (Unit 2)**, whereas Hume grounds morality in natural human sentiment/sympathy.',
          },
        },
      },
      {
        id: 'u1_m2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'A. J. Ayer — Emotivism vs. Speaker Subjectivism',
        sourceAnchor: 'Ayer (2007), "A Critique of Ethics," pp. 18–24',
        stem: 'How does **A. J. Ayer’s Emotivism** (`2007, pp. 18–24`) differ crucially from classical **Speaker Subjectivism** (`“X is wrong” = “I disapprove of X”`)?',
        stemHi: '**A. J. Ayer का Emotivism** (`2007, pp. 18–24`) पारंपरिक **Speaker Subjectivism** (`“X is wrong” = “I disapprove of X”`) से किस अहम बिंदु पर अलग है?',
        options: [
          'Emotivism holds that moral sentences assert empirically verifiable sociological generalizations about majority approval.',
          'Subjectivism treats moral sentences as truth-apt autobiographical reports about the speaker’s feelings, whereas Emotivism holds they express feelings directly without asserting any truth-apt proposition.',
          'Subjectivism commits the speaker to objective prescriptivity, whereas Emotivism posits simple non-natural properties.',
          'Emotivism claims moral disagreement is impossible, whereas Subjectivism proves moral arguments are deductively valid.',
        ],
        optionsHi: [
          'Emotivism मानता है कि नैतिक वाक्य बहुमत की राय के बारे में जांचने योग्य समाजशास्त्रीय दावे करते हैं।',
          'Subjectivism नैतिक वाक्यों को बोलने वाले की भावनाओं की सच या झूठ होने वाली आत्मकथा मानता है, जबकि Emotivism कहता है कि वे बिना कोई तथ्य बताए सीधे भावना प्रकट करते हैं।',
          'Subjectivism बोलने वाले को objective prescriptivity से बांधता है, जबकि Emotivism सरल non-natural गुण मानता है।',
          'Emotivism दावा करता है कि नैतिक असहमति असंभव है, जबकि Subjectivism नैतिक तर्कों को deductively valid साबित करता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'On **Speaker Subjectivism**, saying *“Stealing is wrong”* states a factual proposition (*“I disapprove of stealing”*) that is **true** if I really have that feeling. **Ayer’s Emotivism** rejects this: moral words assert **nothing factual at all**—not even about the speaker’s own mind—functioning instead like expressive exclamations (`Boo!`) that are neither true nor false.',
        teachingTakeaway:
          '**Ayer vs. Subjectivism:** Reporting a feeling (`“I dislike X”` = Cognitivist Subjectivism, truth-apt) ≠ Expressing a feeling (`“Ugh, X!”` = Non-Cognitivist Emotivism, non-truth-apt).',
        explanationHi:
          'Speaker Subjectivism में "चोरी गलत है" कहने का मतलब है "मैं चोरी को नापसंद करता हूं"—जो एक तथ्यात्मक बयान है और सच या झूठ हो सकता है। Ayer का Emotivism इसे नकारता है: नैतिक शब्द कोई तथ्य नहीं बताते, बल्कि "छिः!" या "वाह!" की तरह सीधे भावना जताते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Cultural Relativism Conflation',
            whyTempting: 'Majority-approval theories are another familiar anti-objectivist view.',
            refutation: 'Ayer explicitly rejects defining “good” as “approved by my society” using Moore’s Open Question check: it never self-contradicts to say society approves something bad.',
          },
          2: {
            trapName: 'Mackie–Moore Inversion',
            whyTempting: 'Packs famous Unit 2 and Unit 3 technical phrases (`objective prescriptivity`, `non-natural properties`) into one option.',
            refutation: 'Objective prescriptivity is analyzed by **Mackie**; non-natural properties belong to **Moore**—neither describes Subjectivism or Ayer’s Emotivism.',
          },
          3: {
            trapName: 'Ayer Disagreement Confusion',
            whyTempting: 'Moore famously argued Subjectivism destroys genuine contradiction (`“I like it” vs. “I dislike it” don’t contradict`).',
            refutation: 'It is actually **Subjectivism** that notoriously fails to capture genuine contradiction, whereas Ayer analyzes moral disputes as disagreements over underlying empirical facts.',
          },
        },
      },
      {
        id: 'u1_m3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Simon Blackburn — The Frege–Geach Problem',
        sourceAnchor: 'Blackburn (2006), "The Frege–Geach Problem," pp. 349–360',
        stem: 'Consider the valid argument:\n`P1:` Lying is wrong.\n`P2:` If lying is wrong, getting your brother to lie is wrong.\n`C:` Therefore, getting your brother to lie is wrong.\nWhy does **Geach’s embedding objection** threaten pure Ayerian Emotivism—and how does **Simon Blackburn’s (2006) Quasi-Realism** answer it?',
        stemHi: 'इस वैध तर्क पर विचार करें:\n`P1:` झूठ बोलना गलत है।\n`P2:` अगर झूठ बोलना गलत है, तो भाई से झूठ बुलवाना भी गलत है।\n`C:` इसलिए, भाई से झूठ बुलवाना गलत है।\n**Geach की embedding objection** शुद्ध Ayerian Emotivism के लिए खतरा क्यों है—और **Simon Blackburn (2006) की Quasi-Realism** इसका जवाब कैसे देती है?',
        options: [
          'Pure emotivism denies modus ponens exists in descriptive science; Blackburn introduces non-natural moral truth-makers for P2.',
          'Pure emotivism treats P2 as asserting an objective conditional fact; Blackburn abandons non-cognitivism to adopt Mackie’s Error Theory.',
          'Pure emotivism equates “wrong” with an asserted speech-act (`Boo!`) that disappears inside unasserted if-clauses (`causing equivocation`); Blackburn construes P2 as expressing a higher-order attitude linking disapproval of lying to disapproval of abetting.',
          'Pure emotivism makes P1 false by definition; Blackburn shows P1 is analytically true under Hume’s Is–Ought rule.',
        ],
        optionsHi: [
          'शुद्ध emotivism विज्ञान में modus ponens को नकारता है; Blackburn P2 के लिए non-natural नैतिक तथ्य ले आते हैं।',
          'शुद्ध emotivism P2 को एक objective शर्त मानता है; Blackburn non-cognitivism छोड़कर Mackie की Error Theory अपना लेते हैं।',
          'शुद्ध emotivism "wrong" को एक प्रकट की गई भावना (`Boo!`) मानता है जो unasserted if-clauses में गायब हो जाती है; Blackburn P2 को एक higher-order attitude मानते हैं जो दो नापसंदगियों को आपस में जोड़ती है।',
          'शुद्ध emotivism परिभाषा से P1 को गलत बनाता है; Blackburn दिखाते हैं कि P1 Hume के Is–Ought नियम से अपने आप सच है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'In **P2**, the speaker does *not* assert *“Lying is wrong”* (`nor express Boo!(lying)`), so if *“wrong”* meant expressive force only when asserted, the argument would equivocate. **Blackburn (2006)** resolves this via a **higher-order sensibility endorsement (`H!(B!(p) → B!(q))`)**: anyone affirming P1 and P2 while refusing C exhibits a fractured, practically inconsistent set of commitments.',
        teachingTakeaway:
          '**Frege–Geach Fix (`Blackburn`):** Unasserted conditionals express **attitudes toward combinations of attitudes**, turning invalid moral inference into a **clash of commitments**.',
        explanationHi:
          'P2 में बोलने वाला यह दावा नहीं कर रहा कि "झूठ बोलना गलत है", इसलिए वहां `Boo!` वाला अर्थ लागू नहीं होता और तर्क में शब्द का अर्थ बदल जाता है (equivocation)। Blackburn (2006) दिखाते हैं कि P2 एक higher-order sensibility को दर्शाता है जो इन दो रवैयों के मेल को जरूरी मानता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Realist Truth-Maker Trap',
            whyTempting: 'Sounds like a neat fix for conditional truth-tables.',
            refutation: 'Positing non-natural truth-makers abandons **Quasi-Realism**, which builds strictly from projectivist attitudes.',
          },
          1: {
            trapName: 'Error Theory Confusion',
            whyTempting: 'Both Blackburn and Mackie reject objective moral properties.',
            refutation: 'Mackie thinks ordinary moral assertions are all false (`Error Theory`), whereas Blackburn preserves ordinary moral reasoning as legitimate expressivist commitment.',
          },
          3: {
            trapName: 'Analyticity / Hume Swap',
            whyTempting: 'Connects Unit 1 keywords (`Hume`, `analyticity`) superficially.',
            refutation: 'Pure emotivism holds P1 is *neither true nor false*, not false by definition, and Hume’s Law bars deriving `ought` from `is`, not analytic moral truths.',
          },
        },
      },
      {
        id: 'u1_m4',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Ayer’s Verificationism & Pure Value Disputes',
        sourceAnchor: 'Ayer (2007), pp. 18–24',
        stem: '**Assertion `[A]`:** According to A. J. Ayer (2007), whenever two people appear to engage in an ethical argument, they are actually disputing non-moral factual questions (`e.g., motives or empirical consequences`) rather than pure ethical values.\n**Reason `[R]`:** Ayer holds that pure ethical terms lack cognitive content completely, leaving no truth-apt value proposition over which rational argument can adjudicate once all empirical facts are agreed.',
        stemHi: '**Assertion `[A]`:** A. J. Ayer (2007) के अनुसार, जब भी दो लोग नैतिक बहस करते दिखते हैं, तो वे असल में शुद्ध नैतिक मूल्यों के बजाय गैर-नैतिक तथ्यों (`जैसे इरादे या परिणाम`) पर विवाद कर रहे होते हैं।\n**Reason `[R]`:** Ayer मानते हैं कि शुद्ध नैतिक शब्दों में कोई तथ्यात्मक अर्थ ही नहीं होता, इसलिए सारे तथ्य मान लिए जाने के बाद ऐसा कोई truth-apt मूल्य नहीं बचता जिस पर तार्किक बहस हो सके।',
        options: [
          '`[A]` is true, but `[R]` is false.',
          '`[A]` is false, and `[R]` is true.',
          'Both `[A]` and `[R]` are false.',
          'Both `[A]` and `[R]` are true, and `[R]` is the correct explanation of `[A]`.',
        ],
        optionsHi: [
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` गलत है, और `[R]` सही है।',
          '`[A]` और `[R]` दोनों गलत हैं।',
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In *"A Critique of Ethics"* (`pp. 22–24`), Ayer explicitly faces the objection *“Wait—if ethics is just emotion, why do we argue morally?”* His striking answer is `[A]`: every genuine moral debate turns out to argue over **empirical facts** (`“Did he intend harm?”`, `“Will this policy cause suffering?”`), because `[R]` pure evaluative terms express non-cognitive attitudes rather than disputable truths.',
        teachingTakeaway:
          '**Ayer’s Debate Claim:** Apparent moral arguments = **factual disagreements** resting on shared background moral sensibilities; if pure values still clash after full facts, argument halts (`“Boo!” vs. “Hurrah!”`).',
        explanationHi:
          'दोनों कथन बिल्कुल सही हैं और आपस में जुड़े हैं। Ayer (pp. 22–24) समझाते हैं कि हर असली नैतिक बहस तथ्यों पर टिकी होती है; अगर सारे तथ्य मान लेने के बाद भी दो लोगों के मूल्य टकराएं, तो वहां तर्क खत्म हो जाता है और सिर्फ भावनात्मक अपील बचती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Reason-Rejection Error',
            whyTempting: 'Students might confuse Ayer with Stevenson, who later emphasized persuasion via persuasive definitions.',
            refutation: 'Ayer directly derives his claim about ethical arguments from his verificationist premise that pure moral terms carry zero cognitive proposition.',
          },
          1: {
            trapName: 'Common-Sense Denial Trap',
            whyTempting: 'In ordinary life, people *think* they argue about ultimate values (`e.g., deontology vs. utilitarianism`).',
            refutation: 'While critics use that observation *against* Ayer, `[A]` accurately states Ayer’s own surprising thesis in *Language, Truth and Logic* Ch. 6.',
          },
          2: {
            trapName: 'Double-Falsity Trap',
            whyTempting: 'A tempting choice if a student misremembers Ayer as a cognitivist or subjectivist.',
            refutation: 'Both `[A]` and `[R]` are central doctrines of Ayer’s verificationist emotivism.',
          },
        },
      },
      {
        id: 'u1_m5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Classical Non-Cognitivism vs. Quasi-Realism',
        sourceAnchor: 'Hume (2007); Ayer (2007); Blackburn (2006)',
        stem: 'Which of the following statements are **TRUE** across Unit 1 (`Hume, Ayer, Blackburn`)?\n`I.` Hume’s *Is–Ought* passage observes that moral writers routinely shift illicitly from descriptive `is`-claims to prescriptive `ought`-claims without explaining the deduction.\n`II.` Ayer agrees with G. E. Moore that moral goodness cannot be analytically defined in natural empirical terms (`such as pleasure or social approval`).\n`III.` Blackburn’s Quasi-Realism abandons projectivism in order to posit mind-independent moral properties that explain our feelings.',
        stemHi: 'Unit 1 (`Hume, Ayer, Blackburn`) के बारे में इनमें से कौन से कथन **सही** हैं?\n`I.` Hume का *Is–Ought* अंश बताता है कि नैतिक लेखक अक्सर बिना कारण बताए वर्णनात्मक `is` से आदेशात्मक `ought` पर कूद जाते हैं।\n`II.` Ayer, G. E. Moore से सहमत हैं कि नैतिक अच्छाई को सुख या सामाजिक स्वीकृति जैसे प्राकृतिक शब्दों में परिभाषित नहीं किया जा सकता।\n`III.` Blackburn की Quasi-Realism projectivism को छोड़कर मन से स्वतंत्र नैतिक गुणों को मान लेती है।',
        options: [
          '`I` and `II` only',
          '`II` and `III` only',
          '`I` and `III` only',
          '`I`, `II`, and `III`',
        ],
        optionsHi: [
          'केवल `I` और `II`',
          'केवल `II` और `III`',
          'केवल `I` और `III`',
          '`I`, `II`, और `III`',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statement `I` accurately reports Hume’s *Treatise* III.1.1 observation. Statement `II` is a subtle textual gem: Ayer (`2007, pp. 18–20`) explicitly endorses Moore’s anti-naturalist point that *“good”* isn’t synonymous with empirical approval or pleasure (`before rejecting Moore’s non-naturalism via verificationism!`). Statement `III` is **false**: Quasi-Realism remains squarely **projectivist/anti-realist** metaphysically, earning realist *talk* without positing mind-independent moral properties.',
        teachingTakeaway:
          '**Unit 1 Nuance:** Ayer *agrees* with Moore’s critique of reductive naturalism (`no factual synonymy`), yet *diverges* into Emotivism; Blackburn earns realist discourse *without* dropping projectivism.',
        explanationHi:
          'कथन I Hume के प्रसिद्ध नियम को सही बताता है। कथन II भी सही है क्योंकि Ayer (pp. 18–20) Moore की इस बात से सहमत हैं कि "good" किसी प्राकृतिक गुण का पर्याय नहीं है (बस वे इससे Emotivism निकालते हैं)। कथन III गलत है क्योंकि Blackburn बिना किसी बाहरी नैतिक गुण को माने ही realist भाषा बचाते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Quasi-Realism Literalism',
            whyTempting: '“Quasi-Realism” contains the word “Realism” and defends moral truth-talk.',
            refutation: 'Quasi-Realism earns realist *idiom* (`truth, objectivity counterfactuals`) from an **anti-realist projectivist** base; it never posits mind-independent moral properties.',
          },
          2: {
            trapName: 'Moore–Ayer Polarity Trap',
            whyTempting: 'Students assume Non-Cognitivist Ayer must disagree with Moral Realist Moore on everything.',
            refutation: 'Ayer expressly relies on Moore-style anti-naturalism (`“It isn’t self-contradictory to call something pleasant yet bad”`) to rule out naturalism before ruling out non-naturalism.',
          },
          3: {
            trapName: 'All-True Default Trap',
            whyTempting: 'All three sentences sound dense and authoritative.',
            refutation: 'Statement `III` contradicts the entire projectivist premise of Blackburn’s Quasi-Realism.',
          },
        },
      },

      // =======================================================================
      // UNIT 2 MCQs (u2_m1..u2_m5 — correctIndex: 1, 2, 3, 0, 1)
      // =======================================================================
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'J. L. Mackie — Error Theory Taxonomy',
        sourceAnchor: 'Mackie (2007), "The Subjectivity of Values," pp. 25–35',
        stem: 'Which combination of metaethical theses accurately defines **J. L. Mackie’s Moral Error Theory** (`2007, pp. 25–35`)?',
        stemHi: 'इनमें से कौन सा मेल **J. L. Mackie की Moral Error Theory** (`2007, pp. 25–35`) को सटीक रूप से परिभाषित करता है?',
        options: [
          'Non-Cognitivism (`moral utterances lack truth-values`) + Ontological Anti-Realism.',
          'Moral Cognitivism (`moral judgments make truth-apt assertions about objective prescriptivity`) + Ontological Anti-Realism (`no objective values exist, making all positive moral claims false`).',
          'Moral Realism (`objective values exist`) + Epistemic Skepticism (`we can never know which ones are true`).',
          'Speaker Subjectivism + Cultural Relativism (`positive moral claims are true relative to local approval`).',
        ],
        optionsHi: [
          'Non-Cognitivism (`नैतिक वाक्यों में सच-झूठ नहीं होता`) + Ontological Anti-Realism।',
          'Moral Cognitivism (`नैतिक फैसले objective prescriptivity का सच-झूठ वाला दावा करते हैं`) + Ontological Anti-Realism (`कोई objective मूल्य नहीं हैं, इसलिए सारे सकारात्मक नैतिक दावे गलत हैं`)।',
          'Moral Realism (`objective मूल्य मौजूद हैं`) + Epistemic Skepticism (`हम उन्हें कभी जान नहीं सकते`)।',
          'Speaker Subjectivism + Cultural Relativism (`सकारात्मक नैतिक दावे स्थानीय स्वीकृति के सापेक्ष सच हैं`)।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Mackie’s **Error Theory** pairs **semantic Cognitivism** (`ordinary moral talk really purports to state objective, intrinsically prescriptive facts`) with **metaphysical Anti-Realism** (`no such queer objective values exist in reality`), yielding the radical verdict that **all affirmative first-order moral assertions are systematically FALSE**.',
        teachingTakeaway:
          '**Error Theory Formula:** **Cognitivism** (`truth-apt claims`) **+** **Anti-Realism** (`zero moral facts`) **= Systematic Falsity** of positive moral claims.',
        explanationHi:
          'Mackie की Error Theory दो चीजों का मेल है: भाषा के स्तर पर **Cognitivism** (हमारी आम नैतिक भाषा सच में objective आदेशों का दावा करती है) और अस्तित्व के स्तर पर **Anti-Realism** (दुनिया में ऐसे कोई मूल्य नहीं हैं)। नतीजतन, सारे सकारात्मक नैतिक बयान व्यवस्थित रूप से गलत (false) साबित होते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Non-Cognitivism Conflation',
            whyTempting: 'Both Mackie and Ayer/Blackburn deny mind-independent moral facts.',
            refutation: 'Non-cognitivism denies that moral claims are truth-apt beliefs; Mackie affirms they are truth-apt beliefs—and systematically mistaken ones!',
          },
          2: {
            trapName: 'Epistemic Skepticism Swap',
            whyTempting: 'Mackie titles Chapter 1 “Moral Skepticism” in his larger discussion.',
            refutation: 'Mackie explicitly states his skepticism is **ontological (`denying objective values exist`)**, NOT merely epistemic ignorance about real values.',
          },
          3: {
            trapName: 'Relativism Swap',
            whyTempting: 'Mackie uses the *Argument from Relativity* in Unit 2.',
            refutation: 'Mackie uses cultural variation as evidence against objective values (`Error Theory`), NOT to adopt Harman-style moral relativism.',
          },
        },
      },
      {
        id: 'u2_m2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Mackie — Relativity vs. Queerness Arguments',
        sourceAnchor: 'Mackie (2007), pp. 30–35',
        stem: 'Why does **J. L. Mackie** (`2007, pp. 30–32`) insist that his **Argument from Relativity** is NOT simply the naive claim *“People disagree, therefore there is no truth”*?',
        stemHi: '**J. L. Mackie** (`2007, pp. 30–32`) इस बात पर जोर क्यों देते हैं कि उनका **Argument from Relativity** केवल यह सीधा दावा नहीं है कि *“लोग असहमत हैं, इसलिए कोई सच नहीं है”*?',
        options: [
          'Because he argues moral disagreement proves every culture’s moral code is equally true.',
          'Because he claims scientific disagreements are caused solely by subjective ways of life while moral disagreements are resolved empirically.',
          'Because scientific disagreement is best explained as imperfect inquiry into an objective physical world, whereas radical moral variation directly reflects diverse established ways of life (`making social projection the best explanation`).',
          'Because he proves mathematically that at least two cultures hold logically contradictory definitions of the word “good.”',
        ],
        optionsHi: [
          'क्योंकि उनका तर्क है कि नैतिक असहमति साबित करती है कि हर संस्कृति का नैतिक नियम बराबर सच है।',
          'क्योंकि वे दावा करते हैं कि वैज्ञानिक असहमति केवल जीवनशैली से आती है जबकि नैतिक असहमति प्रयोगों से सुलझती है।',
          'क्योंकि वैज्ञानिक असहमति को एक बाहरी भौतिक दुनिया की अधूरी खोज के रूप में समझाया जा सकता है, जबकि गहरी नैतिक विविधता सीधे अलग-अलग जीवनशैलियों को दिखाती है (`जिससे सामाजिक प्रक्षेपण सबसे अच्छी व्याख्या बनती है`)।',
          'क्योंकि वे गणितीय रूप से साबित करते हैं कि कम से कम दो संस्कृतियों में "good" की परिभाषा तार्किक रूप से विरोधी है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Mackie anticipates the obvious objection (`“Scientists disagree too!”`) by making his Argument from Relativity an **inference to the best explanation**: in science, disagreement stems from incomplete evidence about a shared external reality, whereas moral codes track and reinforce pre-existing **different ways of life**—making projection far more plausible than defective moral intuition.',
        teachingTakeaway:
          '**Mackie’s Relativity Move:** It isn’t bare disagreement (`quantity`), it’s **explanatory asymmetry** (`moral codes reflect ways of life rather than tracking independent moral facts`).',
        explanationHi:
          'Mackie जानते हैं कि वैज्ञानिक भी असहमत होते हैं, इसलिए वे "inference to the best explanation" का इस्तेमाल करते हैं। विज्ञान में असहमति एक साझा सच की अधूरी जानकारी से होती है, जबकि नैतिकता में यह असल जीवनशैलियों और परंपराओं की उपज (social projection) दिखती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Normative Relativism Trap',
            whyTempting: 'Confuses “Argument from Relativity” with “Moral Relativism.”',
            refutation: 'Mackie is an Error Theorist, not a Relativist; he rejects objective moral truth rather than calling every cultural code true.',
          },
          1: {
            trapName: 'Inverted Symmetry Trap',
            whyTempting: 'Reverses science and morality neatly.',
            refutation: 'Mackie argues the exact opposite: science tracks an objective physical world, while morality reflects local social habits.',
          },
          3: {
            trapName: 'Semantic Definition Trap',
            whyTempting: 'Echoes Unit 3 debates over defining “good.”',
            refutation: 'Mackie’s Argument from Relativity is an empirical-explanatory argument about moral codes (`monogamy, honor, property`), not a formal proof about dictionary definitions.',
          },
        },
      },
      {
        id: 'u2_m3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Mackie — Two Strands of Queerness',
        sourceAnchor: 'Mackie (2007), pp. 32–35',
        stem: 'In **Mackie’s Argument from Queerness** (`2007, pp. 32–35`), what specifically constitutes the **metaphysical strand** (`as distinct from the epistemological strand`)?',
        stemHi: '**Mackie के Argument from Queerness** (`2007, pp. 32–35`) में **metaphysical पक्ष** (`epistemological पक्ष से अलग`) खास तौर पर किससे बनता है?',
        options: [
          'That knowing objective values would require a mysterious sixth-sense faculty of moral intuition unrelated to our five empirical senses.',
          'That ordinary speakers fail to use moral sentences in deductive modus ponens arguments.',
          'That moral properties would vary uncontrollably across every 100 years of human history.',
          'That objective values would be bizarre entities combining factual existence with built-in action-guidingness (`objective prescriptivity`) and a mysterious supervenience link to natural properties.',
        ],
        optionsHi: [
          'कि objective मूल्यों को जानने के लिए पांचों इंद्रियों से अलग एक रहस्यमयी छठी इंद्रिय (moral intuition) चाहिए होगी।',
          'कि आम बोलने वाले नैतिक वाक्यों का उपयोग deductive modus ponens तर्कों में नहीं कर पाते।',
          'कि नैतिक गुण मानव इतिहास के हर 100 साल में अनियंत्रित रूप से बदलते रहेंगे।',
          'कि objective मूल्य ऐसी अजीब चीजें होंगी जिनमें तथ्यात्मक अस्तित्व के साथ-साथ अंदरूनी आदेश देने की शक्ति (`objective prescriptivity`) और प्राकृतिक गुणों से एक रहस्यमयी supervenience जुड़ा होगा।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Mackie divides Queerness into two halves: **(1) Metaphysical Queerness**—objective values would possess intrinsic *“to-be-pursuedness”* (`objective prescriptivity`) utterly unlike ordinary physical facts, plus an inexplicable **supervenience (“because”) relation** tying natural cruelty to non-natural wrongness; and **(2) Epistemological Queerness**—detecting such properties would demand a mysterious **special intuition faculty**.',
        teachingTakeaway:
          '**Two Strands of Queerness:** **Metaphysical** = *fact-plus-command (`objective prescriptivity`) + mysterious supervenience*; **Epistemological** = *dubious faculty of moral intuition*.',
        explanationHi:
          'Mackie Queerness को दो भागों में बांटते हैं: (1) **Metaphysical Queerness**, जिसमें objective मूल्य तथ्य और आदेश का अजीब मेल होते हैं और प्राकृतिक गुणों पर रहस्यमयी ढंग से टिके रहते हैं; और (2) **Epistemological Queerness**, यानी उन्हें जानने के लिए एक संदिग्ध छठी इंद्रिय की जरूरत।',
        distractorAnalysis: {
          0: {
            trapName: 'Epistemological-for-Metaphysical Swap',
            whyTempting: 'Is indeed a genuine strand of Mackie’s Argument from Queerness!',
            refutation: 'The special intuition faculty is the **epistemological strand**, whereas the stem specifically asks for the **metaphysical strand**.',
          },
          1: {
            trapName: 'Frege–Geach Displacement',
            whyTempting: 'Imports Unit 1’s famous logical objection into Unit 2.',
            refutation: 'Embedding conditionals (`Frege–Geach`) targets **Emotivism**, not Mackie’s Argument from Queerness.',
          },
          2: {
            trapName: 'Relativity Conflation',
            whyTempting: 'Mixes historical variation from Relativity into Queerness.',
            refutation: 'Historical variation belongs to the **Argument from Relativity**, not Metaphysical Queerness.',
          },
        },
      },
      {
        id: 'u2_m4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Gilbert Harman — Inner Judgments & Logical Form',
        sourceAnchor: 'Harman (2007), "Moral Relativism Defended," pp. 41–50',
        stem: 'According to **Gilbert Harman’s (2007)** *"Moral Relativism Defended"* (`pp. 41–50`), why is it **conceptually inappropriate** to make an **inner judgment** such as *“Hitler ought not to have ordered those killings”* (`even though we rightly call Hitler “evil”`)?',
        stemHi: '**Gilbert Harman (2007)** के *“Moral Relativism Defended”* (`pp. 41–50`) के अनुसार, *“Hitler को वे हत्याएं नहीं करनी चाहिए थीं”* जैसा **inner judgment** देना **संकल्पनात्मक रूप से अनुचित** क्यों है (`भले ही हम Hitler को “evil” सही कहते हैं`)?',
        options: [
          'Because inner `ought`-judgments implicitly presuppose motivating reasons grounded in an implicit agreement shared by BOTH the speaker and the agent (`Hitler`), which Hitler wholly lacked.',
          'Because Harman maintains that genocide is morally permissible inside all non-Western societies.',
          'Because all moral sentences lack truth-values completely under Harman’s logical-positivist semantics.',
          'Because only supernatural divine commands can validate inner judgments about heads of state.',
        ],
        optionsHi: [
          'क्योंकि inner `ought`-फैसले बोलने वाले और करने वाले (`Hitler`) दोनों के बीच साझा समझौते से आने वाले motivating reasons को मानकर चलते हैं, जो Hitler में बिल्कुल नहीं थे।',
          'क्योंकि Harman मानते हैं कि गैर-पश्चिमी समाजों में नरसंहार नैतिक रूप से जायज है।',
          'क्योंकि Harman के logical-positivist अर्थशास्त्र में सारे नैतिक वाक्यों में सच-झूठ होता ही नहीं।',
          'क्योंकि केवल अलौकिक ईश्वरीय आदेश ही राष्ट्राध्यक्षों के बारे में inner judgments को सही ठहरा सकते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Harman distinguishes **general evaluative judgments** (`“Hitler was evil / a monster”`—perfectly appropriate!) from **inner judgments** (`“S ought / ought not to do A”`). Inner judgments imply **S had internal motivating reasons** rooted in an **implicit socio-bargaining agreement** shared with the speaker. Because Hitler (`or a hardened Murder Inc. assassin`) falls completely outside that motivational bargain, inner `ought`-judgments misfire.',
        teachingTakeaway:
          '**Harman’s Core Distinction:** **“Hitler was evil”** (`general judgment` = valid) ≠ **“Hitler ought not to have done it”** (`inner judgment` = requires shared motivational agreement).',
        explanationHi:
          'Harman **general evaluative judgments** ("Hitler बुरा/राक्षस था"—जो बिल्कुल सही है) और **inner judgments** ("S को A करना चाहिए") में फर्क करते हैं। Inner judgment मानता है कि S के पास हमारे साझा नैतिक समझौते वाली अंदरूनी प्रेरणा थी, जो Hitler जैसे बाहरी व्यक्ति पर लागू नहीं होती।',
        distractorAnalysis: {
          1: {
            trapName: 'Vulgar “Anything Goes” Caricature',
            whyTempting: 'Popular stereotypes of “moral relativism” claim “everything is permissible.”',
            refutation: 'Harman explicitly condemns Hitler as *evil* and *inhuman* (`general evaluation`); his relativistic restriction targets specifically the logical form of **inner `ought`-judgments**.',
          },
          2: {
            trapName: 'Ayer Non-Cognitivism Swap',
            whyTempting: 'Confuses anti-absolutism with non-cognitivism.',
            refutation: 'Harman is a **Cognitivist**: inner moral judgments have genuine truth-conditions, indexed relationally to shared bargaining agreements `Ought(S, A, R)`.',
          },
          3: {
            trapName: 'Divine Command Intrusion',
            whyTempting: 'Sounds like a theological restriction on moral authority.',
            refutation: 'Harman is a thoroughgoing secular naturalist grounding moral agreements in human social bargaining, never divine commands.',
          },
        },
      },
      {
        id: 'u2_m5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Logical Form of Moral Relativism vs. Error Theory',
        sourceAnchor: 'Mackie (2007); Harman (2007)',
        stem: 'Evaluate the following claims comparing **Unit 2** thinkers **J. L. Mackie** and **Gilbert Harman**:\n`I.` Harman analyzes inner moral `ought`-claims (`“S ought to do A”`) as having a hidden **relational logical form** (`analogous to “tall” or “velocity relative to a frame of reference”`).\n`II.` On Harman’s implicit-bargaining account, a moral duty *not to harm* others tends to be stronger than a positive duty *to help* strangers because compromise favors mutual non-interference among unequal bargainers.\n`III.` Mackie agrees with Harman that inner moral judgments are routinely TRUE once indexed to local social agreements.',
        stemHi: '**Unit 2** के चिंतकों **J. L. Mackie** और **Gilbert Harman** की तुलना करने वाले इन दावों का मूल्यांकन करें:\n`I.` Harman inner `ought`-दावों (`“S ought to do A”`) का विश्लेषण एक छिपे हुए **relational logical form** (`जैसे “लंबा” या किसी फ्रेम के सापेक्ष गति`) के रूप में करते हैं।\n`II.` Harman के implicit-bargaining सिद्धांत में दूसरों को नुकसान न पहुंचाने का कर्तव्य अजनबियों की मदद करने के कर्तव्य से ज्यादा मजबूत होता है, क्योंकि समझौता आपसी गैर-दखल को तरजीह देता है।\n`III.` Mackie, Harman से सहमत हैं कि स्थानीय सामाजिक समझौतों से जुड़ने पर inner moral judgments आमतौर पर सच (TRUE) होते हैं।',
        options: [
          '`I` and `III` only',
          '`I` and `II` only',
          '`II` and `III` only',
          '`I`, `II`, and `III`',
        ],
        optionsHi: [
          'केवल `I` और `III`',
          'केवल `I` और `II`',
          'केवल `II` और `III`',
          '`I`, `II`, और `III`',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements `I` and `II` are core insights directly from **Harman (`2007, pp. 41–50`)**: inner `ought`-statements carry relational logical form indexed to implicit agreements, and bargaining dynamics help explain why negative prohibitions against harming are stricter than positive duties to aid. Statement `III` is **false**: **Mackie** rejects Harman’s relational semantics—insisting ordinary moral language claims **non-relational objective prescriptivity**, rendering affirmative moral claims **false (`Error Theory`)**!',
        teachingTakeaway:
          '**Mackie vs. Harman:** **Harman** saves truth by relativizing moral logical form to agreements (`Relativism`); **Mackie** insists ordinary moral language aims at *absolute* prescriptivity and misses (`Error Theory`).',
        explanationHi:
          'कथन I और II Harman (2007, pp. 41–50) के मुख्य विचार हैं। कथन III गलत है क्योंकि Mackie का मानना है कि हमारी आम नैतिक भाषा सापेक्ष समझौतों की नहीं बल्कि *absolute* prescriptivity का दावा करती है, और इसीलिए वह Error Theory में फेल होकर झूठी साबित होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Relativizing Mackie Trap',
            whyTempting: 'Since both appear in Unit 2 and reject moral absolutism, students blur Mackie into Harman.',
            refutation: 'Mackie explicitly insists ordinary moral claims purport to be *objectively* prescriptive—not merely relative to local bargains—which is why all positive moral claims turn out *false*.',
          },
          2: {
            trapName: 'Missing Relational Logic Trap',
            whyTempting: 'Misses Harman’s explicit analogy to relative motion/coordinates (`Unit 2 title: “Logical Form of Moral Relativism”`).',
            refutation: 'Relational logical form (`I`) is the centerpiece of Harman’s paper, whereas `III` falsely attributes Harman’s relativism to Mackie.',
          },
          3: {
            trapName: 'All-True Default Trap',
            whyTempting: 'Each statement sounds sophisticated.',
            refutation: '`III` erases the fundamental divide between Error Theory (`Mackie`) and Moral Relativism (`Harman`).',
          },
        },
      },

      // =======================================================================
      // UNIT 3 MCQs (u3_m1..u3_m5 — correctIndex: 2, 3, 0, 1, 2)
      // =======================================================================
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'G. E. Moore — Naturalistic Fallacy & “Good” vs. “The Good”',
        sourceAnchor: 'Moore (2007), "The Subject Matter of Ethics," pp. 58–61',
        stem: 'In *"The Subject Matter of Ethics"* (`Shafer-Landau 2007, pp. 58–61`), what exactly does **G. E. Moore** diagnose as the **Naturalistic Fallacy**?',
        stemHi: '*“The Subject Matter of Ethics”* (`Shafer-Landau 2007, pp. 58–61`) में **G. E. Moore** बिल्कुल ठीक किसे **Naturalistic Fallacy** बताते हैं?',
        options: [
          'Claiming that empirical science can teach us which concrete things (`like pleasure or beauty`) possess goodness.',
          'Attempting to explain what the word “yellow” means to someone who has normal color vision.',
          'Identifying or defining the simple, unanalyzable property `good` in terms of any other natural (`e.g., pleasure`) or metaphysical/supernatural (`e.g., God’s will`) property.',
          'Denying that right actions are those that maximize intrinsic value in the universe.',
        ],
        optionsHi: [
          'यह दावा करना कि विज्ञान हमें सिखा सकता है कि कौन सी ठोस चीजें (`जैसे सुख या सुंदरता`) अच्छाई रखती हैं।',
          'सामान्य दृष्टि वाले किसी व्यक्ति को यह समझाने की कोशिश करना कि "yellow" शब्द का क्या मतलब है।',
          'सरल, अपरिभाष्य गुण `good` को किसी अन्य प्राकृतिक (`जैसे सुख`) या आध्यात्मिक/अलौकिक (`जैसे ईश्वर की इच्छा`) गुण के बराबर मान लेना या परिभाषित करना।',
          'इस बात से इनकार करना कि सही काम वे हैं जो ब्रह्मांड में आंतरिक मूल्य को अधिकतम करते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'For Moore, **`good`** is a simple, indefinable, non-natural property (`analogous to the simple sensory property “yellow”`). Confusing `good` itself with *any* property of things that happen to be good—whether empirical (`pleasure, survival`) or supernatural (`God’s command, Hegelian Absolute`)—commits the **Naturalistic Fallacy**.',
        teachingTakeaway:
          '**Moore’s Warning:** Saying *“Pleasure is good”* (`synthetic attribution`) is fine; saying *“Good MEANS pleasure”* (`analytic/metaphysical identity`) commits the **Naturalistic Fallacy**—even for *supernatural* properties!',
        explanationHi:
          'Moore के लिए `good` एक सरल, अपरिभाष्य, non-natural गुण है (बिल्कुल "yellow" रंग की तरह)। जो चीजें अच्छी हैं (जैसे सुख या ईश्वरीय आदेश), उन्हीं को खुद `good` का अर्थ या परिभाषा मान लेना Naturalistic Fallacy है—और यह गलती प्राकृतिक व अलौकिक दोनों परिभाषाओं पर लागू होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Confusing “Good” with “The Good”',
            whyTempting: 'Moore warns against confusing `good` with things possessing goodness (`the good`).',
            refutation: 'Moore himself investigates **what things are good** (`“the good,”` such as personal affection and aesthetic enjoyment); he only denies defining `good` *itself*.',
          },
          1: {
            trapName: 'Analogy Misreading Trap',
            whyTempting: 'Moore uses “yellow” prominently in *Principia Ethica* §7–10.',
            refutation: 'Moore introduces “yellow” positively as an *analogy* for a simple indefinable property (`you cannot define yellow in terms of light wavelengths`), not as a fallacy.',
          },
          3: {
            trapName: 'Normative Ideal Utilitarianism Confusion',
            whyTempting: 'Sounds like a dispute about consequentialism.',
            refutation: 'Moore actually *endorses* Ideal Utilitarianism (`right acts maximize good`); the Naturalistic Fallacy is a metaethical error about defining `good`.',
          },
        },
      },
      {
        id: 'u3_m2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'G. E. Moore — Open Question Argument',
        sourceAnchor: 'Moore (2007), pp. 60–61',
        stem: 'How does **G. E. Moore’s Open Question Argument (`OQA`)** attempt to defeat every proposed naturalistic definition `N` of `“good”` (`e.g., “pleasant” or “what we desire to desire”`)?',
        stemHi: '**G. E. Moore का Open Question Argument (`OQA`)** `“good”` की हर प्रस्तावित प्राकृतिक परिभाषा `N` (`जैसे “सुखद” या “जिसे हम चाहना चाहते हैं”`) को कैसे हराने की कोशिश करता है?',
        options: [
          'By proving that the word “good” changes its meaning randomly in every speaker’s mouth.',
          'By showing empirically that no human being has ever actually felt pleasure while acting morally.',
          'By appealing to Mackie’s Argument from Queerness to demonstrate natural properties lack motivational force.',
          'By showing that while true analytic definitions render “Is N N?” trivially closed, “Granted X is N, is X really good?” always remains an intelligible, substantive open question.',
        ],
        optionsHi: [
          'यह साबित करके कि "good" शब्द हर बोलने वाले के मुंह में बेतरतीब ढंग से अपना अर्थ बदलता है।',
          'यह दिखाकर कि नैतिक रूप से काम करते समय किसी इंसान ने कभी सुख महसूस नहीं किया।',
          'यह दिखाने के लिए Mackie के Argument from Queerness का सहारा लेकर कि प्राकृतिक गुणों में प्रेरक शक्ति नहीं होती।',
          'यह दिखाकर कि असली पर्यायवाची परिभाषाएं “क्या N, N है?” को एकदम बंद और बेमतलब बना देती हैं, जबकि “मान लिया X, N है, पर क्या X सच में अच्छा है?” हमेशा एक सार्थक खुला सवाल बना रहता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Moore’s **OQA** tests synonymy: if `“good”` meant `“what we desire to desire”` (`N`), then asking *“Is what we desire to desire good?”* would collapse into the trivial closed question *“Is what we desire to desire what we desire to desire?”* Because the former question stays genuinely **open** (`a real, non-trivial inquiry`), `“good”` cannot share the same meaning as `N`.',
        teachingTakeaway:
          '**OQA Test:** *“Is an unmarried adult male a bachelor?”* = **Closed** (`synonymous`). *“Is N good?”* = **Open** (`not synonymous`) → `good ≠ N`!',
        explanationHi:
          'Moore की OQA शब्दों के पर्याय (synonymy) की जांच करती है: अगर "good" का ठीक मतलब N होता, तो "क्या N अच्छा है?" पूछना "क्या कुंवारा पुरुष अविवाहित है?" जैसा बेमतलब (closed) होता। चूंकि यह सवाल हमेशा सार्थक और खुला (open) रहता है, इसलिए `good ≠ N`।',
        distractorAnalysis: {
          0: {
            trapName: 'Semantic Chaos Trap',
            whyTempting: 'Suggests why definitions fail.',
            refutation: 'Moore holds `good` has one clear, fixed, simple meaning—it is indefinable precisely because it is simple, not because its meaning fluctuates chaotically.',
          },
          1: {
            trapName: 'Empirical Psychological Trap',
            whyTempting: 'Sounds like an anti-hedonist observation.',
            refutation: 'OQA is a *conceptual/semantic* test (`how competent speakers understand questions`), not an empirical survey about whether moral agents feel pleasure.',
          },
          2: {
            trapName: 'Cross-Thinker Mismatch',
            whyTempting: 'Connects non-naturalism with motivation.',
            refutation: 'Mackie uses Queerness *against* Moore’s non-naturalism (`Unit 2`), never in support of OQA.',
          },
        },
      },
      {
        id: 'u3_m3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Antony & Garcia (2023) — Synthetic Naturalism vs. Moore’s OQA',
        sourceAnchor: 'Antony & Garcia (2023), "Ethical Naturalism: Problems and Prospects," pp. 249–276',
        stem: 'How do **Synthetic / Cornell Ethical Naturalists** (`discussed in Louise Antony & Ernesto V. Garcia 2023`) neutralize **G. E. Moore’s Open Question Argument (`OQA`)**?',
        stemHi: '**Synthetic / Cornell Ethical Naturalists** (`जिन्हें Louise Antony & Ernesto V. Garcia 2023 में जांचा गया है`) **G. E. Moore के Open Question Argument (`OQA`)** को कैसे बेअसर करते हैं?',
        options: [
          'By distinguishing conceptual/analytic synonymy (`which OQA tests`) from *a posteriori* metaphysical property identity (`where “good” can pick out the same natural property N just as “water” picks out H₂O despite “Is H₂O water?” sounding open`).',
          'By agreeing with Ayer that “good” is a meaningless emotional exclamation lacking any reference to properties.',
          'By conceding that moral properties are non-natural Platonic forms discovered solely by pure Cartesian intuition.',
          'By proving empirically through dictionary surveys that “good” and “pleasant” are strict linguistic synonyms.',
        ],
        optionsHi: [
          'संकल्पनात्मक पर्यायवाची (`जिसे OQA जांचती है`) और *a posteriori* तात्विक गुण एकता (`जहां “good” उसी तरह एक प्राकृतिक गुण N को चुन सकता है जैसे “water” H₂O को चुनता है, भले ही “क्या H₂O पानी है?” खुला लगे`) के बीच फर्क करके।',
          'Ayer से सहमत होकर कि "good" एक अर्थहीन भावनात्मक उद्गार है जिसका किसी गुण से कोई संबंध नहीं है।',
          'यह मानकर कि नैतिक गुण गैर-प्राकृतिक Platonic रूप हैं जिन्हें केवल शुद्ध Cartesian अंतर्ज्ञान से जाना जाता है।',
          'शब्दकोश सर्वेक्षणों के जरिए यह साबित करके कि "good" और "pleasant" बिल्कुल एक ही शब्द हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Following post-Kripkean semantics (`Boyd, Brink, Sturgeon`, assessed by **Antony & Garcia 2023**), **Synthetic Ethical Naturalism** grants that `“good”` isn’t *analytically synonymous* with any natural predicate (`so OQA’s question sounds open`). Yet **metaphysical identity does NOT require analytic synonymy**: `“Is H₂O water?”` or `“Is mean molecular kinetic energy heat?”` sounded open before modern chemistry, yet **`water = H₂O`** holds *a posteriori*!',
        teachingTakeaway:
          '**Synthetic Naturalism’s Master Move:** **Conceptual non-synonymy (`OQA`) ≠ Metaphysical distinctness** (`Water = H₂O`, `Heat = Kinetic Energy`, `Good = Natural Flourishing Cluster`).',
        explanationHi:
          'Synthetic Ethical Naturalism मानती है कि "good" किसी प्राकृतिक शब्द का dictionary पर्याय नहीं है (इसलिए OQA का सवाल खुला लगता है), लेकिन फिर भी वास्तविक दुनिया में "good" उसी तरह एक प्राकृतिक गुण समूह के बराबर हो सकता है जैसे "water" और "H₂O" अनुभव से एक साबित होते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Non-Cognitivist Retreat',
            whyTempting: 'Ayer also uses OQA-style openness to reject naturalism.',
            refutation: 'Antony & Garcia (2023) defend **Moral Realism (`Ethical Naturalism`)**, maintaining moral predicates refer to objective natural properties, not non-cognitive emotions.',
          },
          2: {
            trapName: 'Non-Naturalist Surrender',
            whyTempting: 'Describes Moore’s own conclusion.',
            refutation: 'Positing non-natural Platonic forms is **Non-Naturalism**, the exact rival position Antony & Garcia’s Ethical Naturalism rejects.',
          },
          3: {
            trapName: 'Naive Analytic Naturalism Trap',
            whyTempting: 'Analytic naturalism tries defining moral terms conceptually.',
            refutation: 'Synthetic / Cornell Naturalists (`Antony & Garcia`) explicitly *reject* dictionary synonymy between “good” and “pleasant” (`conceding OQA against crude analytic definitions`)!',
          },
        },
      },
      {
        id: 'u3_m4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Antony & Garcia (2023) — Moral Twin Earth & Normative Prospects',
        sourceAnchor: 'Antony & Garcia (2023), pp. 249–276',
        stem: '**Assertion `[A]`:** Horgan and Timmons’s **Moral Twin Earth** thought experiment poses a serious challenge to causal-reference **Cornell Ethical Naturalism** (`examined by Antony & Garcia 2023`).\n**Reason `[R]`:** If moral terms fix their reference strictly by causal interaction with local natural property clusters (`Earthlings tracking consequentialist welfare vs. Twin-Earthlings tracking deontological rights`), causal-reference semantics implies the two planets are **talking past each other (`equivocating`)** rather than genuinely disagreeing over morality.',
        stemHi: '**Assertion `[A]`:** Horgan और Timmons का **Moral Twin Earth** विचार प्रयोग causal-reference वाली **Cornell Ethical Naturalism** (`जिसे Antony & Garcia 2023 ने जांचा है`) के सामने एक गंभीर चुनौती रखता है।\n**Reason `[R]`:** अगर नैतिक शब्दों का संदर्भ केवल स्थानीय प्राकृतिक गुण समूहों के साथ causal संपर्क से तय होता है (`पृथ्वी वाले कल्याण के गुणों से और Twin-Earth वाले कर्तव्य के गुणों से जुड़ते हैं`), तो यह सिद्धांत बताता है कि दोनों ग्रह नैतिकता पर असली असहमति रखने के बजाय **अलग-अलग विषयों पर बात कर रहे हैं (`equivocating`)**।',
        options: [
          '`[A]` is true, but `[R]` is false.',
          'Both `[A]` and `[R]` are true, and `[R]` is the correct explanation of `[A]`.',
          '`[A]` is false, and `[R]` is true.',
          'Both `[A]` and `[R]` are false.',
        ],
        optionsHi: [
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या है।',
          '`[A]` गलत है, और `[R]` सही है।',
          '`[A]` और `[R]` दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'In **Moral Twin Earth** (`Horgan & Timmons`), Earthlings’ moral use is causally regulated by a *utilitarian* natural cluster while Twin-Earthlings’ use is regulated by a *Kantian* cluster—yet both societies use *“good/right”* with identical action-guiding practical roles. Standard causal-reference theory (`like Putnam’s Twin Earth XYZ vs. H₂O`) wrongly predicts they merely talk past each other (`[R]`), threatening genuine normative disagreement (`[A]`).',
        teachingTakeaway:
          '**Moral Twin Earth (`Horgan & Timmons`):** Unlike `water` vs. `XYZ` (`mere ambiguity`), Earth and Moral Twin Earth seem to **genuinely disagree** morally—forcing naturalists (`Antony & Garcia 2023`) to refine reference beyond crude local causal tracking.',
        explanationHi:
          'दोनों कथन सही हैं और [R], [A] का सटीक कारण है। Moral Twin Earth दिखाता है कि अगर नैतिक शब्दों का मतलब सिर्फ स्थानीय प्राकृतिक कारणों से बंधा हो, तो दो अलग नैतिक सिद्धांतों वाले ग्रहों के बीच असली नैतिक बहस ही नहीं हो पाएगी—जो हमारी सहज समझ के खिलाफ है।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Recall Trap',
            whyTempting: 'Students recall Moral Twin Earth targets Cornell Realism without remembering the exact semantic mechanism.',
            refutation: '`[R]` states the exact causal-reference mechanism (`talking past each other like H₂O vs. XYZ`) that generates the Moral Twin Earth dilemma.',
          },
          2: {
            trapName: 'Dismissive Naturalism Trap',
            whyTempting: 'One might think naturalists trivially shrug off thought experiments.',
            refutation: 'Antony & Garcia (`2023`) explicitly treat Moral Twin Earth (`alongside the Normativity/Just-Too-Different objection`) as one of Ethical Naturalism’s central ongoing challenges.',
          },
          3: {
            trapName: 'Double-Falsity Trap',
            whyTempting: 'Attracts guesswork if Twin Earth vs. Moral Twin Earth are confused.',
            refutation: 'Both `[A]` and `[R]` accurately capture Horgan and Timmons’s famous anti-Cornell objection.',
          },
        },
      },
      {
        id: 'u3_m5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Reductive vs. Non-Reductive Naturalism & Non-Naturalism',
        sourceAnchor: 'Moore (2007); Antony & Garcia (2023)',
        stem: 'Which of the following accurately distinguish the positions in **Unit 3 (`Moral Realism and Its Varieties`)**?\n`I.` Both Moorean Non-Naturalism and Ethical Naturalism (`Antony & Garcia 2023`) affirm **Moral Realism** (`objective, mind-independent moral truths exist`).\n`II.` Non-reductive naturalism holds that moral properties are constituted/realized within the natural world (`analogous to biological or economic kinds`) without necessarily reducing to a single simple predicate of physics.\n`III.` Moore argued that theological ethics (`defining “good” as “commanded by God”`) escapes the Naturalistic Fallacy because God is supernatural.',
        stemHi: '**Unit 3 (`Moral Realism and Its Varieties`)** की स्थितियों के बीच इनमें से कौन से कथन सही फर्क करते हैं?\n`I.` Moorean Non-Naturalism और Ethical Naturalism (`Antony & Garcia 2023`) दोनों **Moral Realism** (`मन से स्वतंत्र objective नैतिक सच मौजूद हैं`) को मानते हैं।\n`II.` Non-reductive naturalism मानता है कि नैतिक गुण भौतिकी के किसी एक सरल नियम में सिमटे बिना प्राकृतिक दुनिया में (`जैविक या आर्थिक प्रकारों की तरह`) रचे-बसे हैं।\n`III.` Moore ने तर्क दिया कि धार्मिक नीतिशास्त्र (`“good” को “ईश्वर के आदेश” के रूप में परिभाषित करना`) Naturalistic Fallacy से बच जाता है क्योंकि ईश्वर अलौकिक हैं।',
        options: [
          '`I` and `III` only',
          '`II` and `III` only',
          '`I` and `II` only',
          '`I`, `II`, and `III`',
        ],
        optionsHi: [
          'केवल `I` और `III`',
          'केवल `II` और `III`',
          'केवल `I` और `II`',
          '`I`, `II`, और `III`',
        ],
        correctIndex: 2,
        correctExplanation:
          '`I` is true: Unit 3 explores two rival *varieties* of Moral Realism (`Non-Naturalism vs. Naturalism`). `II` is true: **Antony & Garcia (2023)** highlight **multiple realizability** and non-reductive physical constitution as vital options for Ethical Naturalism. `III` is **false**: Moore explicitly emphasizes in *Principia Ethica* that metaphysical/theological ethics (`equating “good” with God’s will or the Absolute`) ALSO commits the **Naturalistic Fallacy** (`which he warns is equally a “metaphysical” fallacy`)!',
        teachingTakeaway:
          '**Moore’s Wide Net:** **Naturalistic Fallacy** catches *both* empirical naturalists (`pleasure, survival`) *and* metaphysical/theological definers (`God’s command`)!',
        explanationHi:
          'कथन I और II बिल्कुल सही हैं। कथन III गलत है क्योंकि Moore साफ कहते हैं कि "good" को चाहे प्राकृतिक गुण (सुख) से जोड़ें या अलौकिक/ईश्वरीय आदेश से, दोनों ही स्थितियों में **Naturalistic Fallacy** होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Literal “Naturalistic” Word Trap',
            whyTempting: 'The *word* “Naturalistic” sounds like it applies solely to physical nature, sparing God.',
            refutation: 'Moore explicitly names theological/metaphysical ethics (`Metaphysical Ethics`, Ch. 4 of *Principia Ethica*) as committing the exact same Naturalistic Fallacy.',
          },
          1: {
            trapName: 'Missing Shared Realism Trap',
            whyTempting: 'Forgets that Naturalists and Non-Naturalists share Moral Realism against Units 1–2.',
            refutation: 'Statement `I` is foundational to Unit 3’s title (`Moral Realism and Its Varieties`), whereas `III` is directly refuted by Moore.',
          },
          3: {
            trapName: 'All-True Default Trap',
            whyTempting: 'Sounds plausible if “supernatural” seems exempt from “naturalistic.”',
            refutation: 'Statement `III` is one of the most famous exam traps in *Principia Ethica*.',
          },
        },
      },

      // =======================================================================
      // UNIT 4 MCQs (u4_m1..u4_m5 — correctIndex: 3, 0, 1, 2, 3)
      // =======================================================================
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Michael Smith — “The Moral Problem” Triad',
        sourceAnchor: 'Smith (2007), "Realism," pp. 63–68',
        stem: 'Which **three** individually plausible theses generate **Michael Smith’s (2007)** *“Moral Problem”* triad (`pp. 63–68`)?',
        stemHi: 'कौन से **तीन** अलग-अलग सही लगने वाले सिद्धांत **Michael Smith (2007)** की *“Moral Problem”* वाली त्रयी (`pp. 63–68`) को जन्म देते हैं?',
        options: [
          '(1) Emotivism, (2) Error Theory, and (3) Moral Relativism.',
          '(1) Moorean Indefinability, (2) Ethical Egoism, and (3) Divine Command Theory.',
          '(1) Explanatory Pluralism, (2) Moral Twin Earth, and (3) The Frege–Geach Conditional.',
          '(1) Moral Objectivity (`Cognitivism/Realism`), (2) Practical Motivational Internalism, and (3) The Humean Theory of Motivation (`beliefs alone never entail desires`).',
        ],
        optionsHi: [
          '(1) Emotivism, (2) Error Theory, और (3) Moral Relativism।',
          '(1) Moorean Indefinability, (2) Ethical Egoism, और (3) Divine Command Theory।',
          '(1) Explanatory Pluralism, (2) Moral Twin Earth, और (3) The Frege–Geach Conditional।',
          '(1) Moral Objectivity (`Cognitivism/Realism`), (2) Practical Motivational Internalism, और (3) The Humean Theory of Motivation (`केवल विश्वास कभी इच्छा पैदा नहीं करते`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Michael Smith frames metaethics around the apparent inconsistency of **(1) Objectivity** (`moral judgments express truth-apt beliefs about facts`), **(2) Practicality / Motivational Internalism** (`judging right reliably motivates, ceteris paribus`), and **(3) Humeanism** (`beliefs and desires are distinct existences; motivation always requires an independent desire`). Smith’s **dispositional rational-convergence realism** preserves all three together!',
        teachingTakeaway:
          '**Smith’s Triad:** `Objectivity` (`Realism`) + `Practicality` (`Internalism`) + `Humeanism` (`Belief ≠ Desire`)—Smith refuses to drop *any* of the three!',
        explanationHi:
          'Michael Smith मेटाएथिक्स की केंद्रीय पहेली इन तीन बातों के टकराव में देखते हैं: नैतिक फैसले सच वाले beliefs हैं (Objectivity), वे हमें काम करने को प्रेरित करते हैं (Internalism), और बिना स्वतंत्र desire के कोई belief प्रेरित नहीं कर सकता (Humeanism)। Smith इनमें से किसी को छोड़े बिना तीनों को सुलझाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Realist Catalogue Trap',
            whyTempting: 'Lists three real metaethical theories from Units 1–2.',
            refutation: 'Those are rival anti-realist positions, not the three theses forming Smith’s *Moral Problem* triad.',
          },
          1: {
            trapName: 'Unit 3 / Normative Mix-up',
            whyTempting: 'Includes Moorean indefinability from Unit 3.',
            refutation: 'Smith’s triad specifically pits Cognitivism, Motivational Internalism, and Humean psychology against one another.',
          },
          2: {
            trapName: 'Contemporary Jargon Mashup',
            whyTempting: 'Uses genuine Unit 1, 3, and 4 concepts.',
            refutation: 'Those are three distinct arguments/problems across different units, not Smith’s inconsistent triad.',
          },
        },
      },
      {
        id: 'u4_m2',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Michael Smith — Advice Model vs. Example Model',
        sourceAnchor: 'Smith (2007), pp. 65–68',
        stem: 'Why does **Michael Smith (2007)** analyze *“It is right for me to do A in circumstances C”* via the **Advice Model** (`what my fully rational self would desire my actual self do in C`) rather than the **Example Model** (`what my fully rational self would do in C`)?',
        stemHi: '**Michael Smith (2007)** *“परिस्थिति C में मेरे लिए A करना सही है”* का विश्लेषण **Example Model** (`मेरा पूरी तरह तार्किक रूप C में क्या करेगा`) के बजाय **Advice Model** (`मेरा पूरी तरह तार्किक रूप मेरे आज के रूप से C में क्या करवाना चाहेगा`) से क्यों करते हैं?',
        options: [
          'Because a fully rational self would never even enter certain flawed emotional states (`e.g., blinded by rage after losing a game`), so we need her *advice* about what our flawed actual self should do (`e.g., walk away calmly`) rather than copying what she’d do.',
          'Because the Example Model collapses straight into A. J. Ayer’s non-cognitive Emotivism.',
          'Because fully rational selves lack any desires whatsoever under Smith’s Humean psychology.',
          'Because the Advice Model allows moral truth to vary arbitrarily from one culture’s bargaining agreement to another.',
        ],
        optionsHi: [
          'क्योंकि एक पूरी तरह तार्किक रूप कभी कुछ गलत भावनात्मक अवस्थाओं (`जैसे खेल हारने के बाद गुस्से से अंधा होना`) में जाएगा ही नहीं, इसलिए हमें उसकी नकल करने के बजाय उसकी *सलाह* चाहिए कि हमारा अधूरा आज का रूप क्या करे (`जैसे चुपचाप वहां से चला जाए`)।',
          'क्योंकि Example Model सीधे A. J. Ayer के गैर-तथ्यात्मक Emotivism में गिर जाता है।',
          'क्योंकि Smith के Humean मनोविज्ञान में पूरी तरह तार्किक रूपों की कोई इच्छा ही नहीं होती।',
          'क्योंकि Advice Model नैतिक सच को हर संस्कृति के समझौते के हिसाब से बदलने की छूट देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Smith’s famous **Squash Match** illustration shows why the **Example Model** fails: if I lose badly and feel violent anger, my *fully rational* self wouldn’t feel irrational rage at all—she’d shake hands graciously! Yet what is *right* for angry me right now might be *walking straight to the locker room before snapping*. Hence rightness tracks what my idealized rational self would **advise/desire** my non-ideal actual self to do (`Advice Model`).',
        teachingTakeaway:
          '**Smith’s Advice Model:** *Don’t ask “What would Saint/Ideal-Me do?”* (she wouldn’t be in my angry mess!)—ask **“What would Ideal-Me desire Messy-Me to do right now?”**',
        explanationHi:
          'Smith के प्रसिद्ध Squash Match उदाहरण में, गुस्से से पागल हारने वाला खिलाड़ी यह नहीं पूछ सकता कि "संत/आदर्श मैं क्या करेगा?" (क्योंकि आदर्श मैं कभी इतना पागल होगा ही नहीं!)। इसके बजाय उसे पूछना होगा कि "आदर्श मैं इस गुस्सैल मुझे अभी क्या करने की सलाह देगा?"—यही Advice Model है।',
        distractorAnalysis: {
          1: {
            trapName: 'Emotivism Misattribution',
            whyTempting: 'Both models involve attitudes/desires.',
            refutation: 'Both the Example Model and Advice Model are *cognitivist* analyses (`truth-apt claims about ideal desires`), not non-cognitivism.',
          },
          2: {
            trapName: 'Desireless Rationality Trap',
            whyTempting: 'Kantian caricatures imagine pure rationality without desires.',
            refutation: 'Smith retains **Humeanism**: his fully rational self possesses a coherent, fully informed set of *desires* (`not zero desires`).',
          },
          3: {
            trapName: 'Relativist Collapse Trap',
            whyTempting: 'Critics like Williams worry convergence fails, leading to relativism.',
            refutation: 'Smith explicitly defends **universal rational convergence** (`not cultural relativism`) on the Advice Model.',
          },
        },
      },
      {
        id: 'u4_m3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Robert Audi (2023) — Explanatory Roles & Harman’s Challenge',
        sourceAnchor: 'Audi (2023), "The Explanatory Roles of Moral Facts and the Case for Moral Realism," pp. 456–474',
        stem: 'How does **Robert Audi (2023)** answer **Gilbert Harman’s explanatory challenge** (`that moral facts seem explanatorily idle compared to physical and psychological facts`)?',
        stemHi: '**Robert Audi (2023)** **Gilbert Harman की explanatory challenge** (`कि भौतिक और मानसिक तथ्यों की तुलना में नैतिक तथ्य व्याख्या में बेकार लगते हैं`) का जवाब कैसे देते हैं?',
        options: [
          'By conceding that moral facts have zero explanatory roles and retreating to Moral Fictionalism.',
          'By defending **Explanatory Pluralism**: showing that legitimate explanation goes beyond physical-causal mechanics to include **rational, intentional, and normative explanations**, in which moral facts (`grounded in natural properties`) play indispensable roles.',
          'By adopting reductive behaviorism so “wrongness” literally means “neuron firing pattern #42.”',
          'By asserting that moral intuition is an infallible sixth sense comparable to X-ray vision.',
        ],
        optionsHi: [
          'यह मानकर कि नैतिक तथ्यों की कोई व्याख्यात्मक भूमिका नहीं है और Moral Fictionalism अपनाकर।',
          '**Explanatory Pluralism** का बचाव करके: यह दिखाकर कि वैध व्याख्या केवल भौतिक-कारण तंत्र से आगे **rational, intentional और normative व्याख्याओं** तक जाती है, जिनमें (`प्राकृतिक गुणों पर टिके`) नैतिक तथ्य जरूरी भूमिका निभाते हैं।',
          'Reductive behaviorism अपनाकर ताकि "wrongness" का शाब्दिक अर्थ "neuron firing pattern #42" बन जाए।',
          'यह दावा करके कि नैतिक अंतर्ज्ञान X-ray दृष्टि जैसा एक अचूक छठा इंद्रिय बोध है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Audi (`2023, pp. 456–474`) diagnoses Harman’s test as **scientistic (`overly narrow`)**: restricting explanation solely to physical efficient causation ignores how **rational, intentional, and normative reasons** explain human conduct, deliberation, and institutions (`just as logical/mathematical facts explain reasoning`). Moral properties—**non-reductive yet tightly grounded in natural properties**—exercise genuine explanatory roles supporting **Moral Realism**.',
        teachingTakeaway:
          '**Audi’s (2023) Counter-Move:** Harman treats physical causation as the *only* explanation; **Explanatory Pluralism** restores **rational, intentional, and grounded-moral explanations**.',
        explanationHi:
          'Audi (2023, pp. 456–474) Harman की शर्त को बहुत संकीर्ण (scientistic) बताते हैं। जब हम समझते हैं कि व्याख्या में तार्किक, इरादतन और मूल्य-आधारित कारण भी आते हैं, तो प्राकृतिक गुणों में टिके हुए नैतिक तथ्य मानव व्यवहार की पूरी और वैध व्याख्या करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Fictionalist Surrender Trap',
            whyTempting: 'Fictionalism is a genuine response to Error Theory.',
            refutation: 'Audi’s chapter explicitly constructs a **positive case for Moral Realism** (`never surrendering moral facts to fictionalism`).',
          },
          2: {
            trapName: 'Type-Identity Reduction Trap',
            whyTempting: 'Reductive physicalism also tries giving moral facts causal power.',
            refutation: 'Audi is a **non-reductive moral realist (`Intuitionist`)**, defending grounded moral explanation *without* reducing moral properties to neurophysiology.',
          },
          3: {
            trapName: 'Mackie’s Sixth-Sense Caricature',
            whyTempting: 'Critics often parody Intuitionism as claiming a spooky sixth sense.',
            refutation: 'Audi carefully grounds moral knowledge in **reflective rational intuition of self-evident *prima facie* principles**, rejecting any mystical sensory organ.',
          },
        },
      },
      {
        id: 'u4_m4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Suggested Readings Bridge — McDowell vs. Mackie on Secondary Qualities',
        sourceAnchor: 'McDowell (2007), "Values and Secondary Qualities"; Mackie (2007)',
        stem: 'Both **J. L. Mackie (Unit 2)** and **John McDowell (Unit 4 Suggested Reading)** compare moral values to **secondary qualities (`like colors`)**. What is the decisive difference between them?',
        stemHi: '**J. L. Mackie (Unit 2)** और **John McDowell (Unit 4 Suggested Reading)** दोनों नैतिक मूल्यों की तुलना **secondary qualities (`जैसे रंग`)** से करते हैं। इन दोनों के बीच निर्णायक अंतर क्या है?',
        options: [
          'Mackie holds colors are objective primary qualities in physics, whereas McDowell claims colors are hallucinations.',
          'McDowell holds moral values are non-cognitive `Hurrah!` expressions, whereas Mackie adopts Cornell Naturalism.',
          'Mackie treats secondary qualities as subjective mental projections falsely objectified (`supporting Error Theory`), whereas McDowell treats secondary qualities as genuine, irreducible response-dependent properties in the world (`supporting Moral Realism`).',
          'Both agree completely that colors and values exist only inside isolated individual minds, proving Moral Relativism.',
        ],
        optionsHi: [
          'Mackie मानते हैं कि रंग भौतिकी के objective primary qualities हैं, जबकि McDowell रंगों को मतिभ्रम बताते हैं।',
          'McDowell मानते हैं कि नैतिक मूल्य गैर-तथ्यात्मक `Hurrah!` उद्गार हैं, जबकि Mackie Cornell Naturalism अपनाते हैं।',
          'Mackie secondary qualities को मन के गलत ढंग से थोपे गए प्रक्षेपण मानते हैं (`जो Error Theory को समर्थन देता है`), जबकि McDowell उन्हें दुनिया में मौजूद असली, प्रतिक्रिया-निर्भर गुण मानते हैं (`जो Moral Realism को समर्थन देता है`)।',
          'दोनों पूरी तरह सहमत हैं कि रंग और मूल्य केवल अलग-थलग निजी मनों के भीतर रहते हैं, जो Moral Relativism साबित करता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Mackie** adopts a Lockean subjectivist view of secondary qualities: naive speakers project redness/wrongness onto bare matter and mistake their projections for objective features (`Error Theory`). **McDowell (`2007`)** rejects that bifurcation: being red (`or morally shameful/noble`) IS a **real, objective property of things in the world**, understood essentially as meriting/eliciting characteristic human experiential responses—yielding **non-reductive Sensibility Realism**.',
        teachingTakeaway:
          '**Color Analogy Split:** **Mackie** (`Lockean subjective projection → Error Theory`) vs. **McDowell** (`merit/response-dependent worldliness → Secondary-Quality Realism`).',
        explanationHi:
          'Mackie रंगों की तरह मूल्यों को भी मन का एक सब्जेक्टिव प्रक्षेपण (Lockean projection) मानते हैं जिसे हम गलती से बाहरी दुनिया में देख लेते हैं (Error Theory)। इसके उलट McDowell (2007) उन्हें दुनिया के ऐसे असली गुण मानते हैं जो सही मानवीय प्रतिक्रिया के योग्य होने (merit) के रूप में मौजूद हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Physics Reversal Trap',
            whyTempting: 'Uses familiar Lockean terminology (`primary vs. secondary`).',
            refutation: 'Neither calls colors primary qualities (`Locke’s secondary qualities = powers/sensations`); Mackie treats them as error-prone projections, McDowell as real response-dependent properties.',
          },
          1: {
            trapName: 'Labels Scramble Trap',
            whyTempting: 'Combines famous authors from Units 1, 2, 3, and 4.',
            refutation: 'McDowell is a Cognitivist Moral Realist (`not an emotivist`), and Mackie is an Error Theorist (`not a Cornell Naturalist`).',
          },
          3: {
            trapName: 'Solipsistic Convergence Trap',
            whyTempting: 'Assumes mentioning “response-dependence” automatically implies relativism.',
            refutation: 'McDowell insists secondary qualities (`like “meriting fear” or “being red”`) are **normatively constrained and world-involving**, not arbitrary individual whims.',
          },
        },
      },
      {
        id: 'u4_m5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Status of Morality — Foot, Horwich, Smith & Audi Synthesis',
        sourceAnchor: 'Smith (2007); Audi (2023); Foot (2007); Horwich (2023); Foster & Schroeder (2023)',
        stem: 'Which of the following statements accurately characterize **Unit 4** and its **Suggested Readings**?\n`I.` **Philippa Foot (2007)** argues that moral obligations function like **hypothetical imperatives** (`analogous to club rules or etiquette`), challenging Kantian assumptions of mysterious categorical authority.\n`II.` **Paul Horwich (2023)** applies **truth-deflationism** to dissolve inflationary metaphysical disputes over moral truth-makers, prompting debates (`Foster & Schroeder 2023`) over how to define **Moral Realism** cleanly against minimalism.\n`III.` Both **Michael Smith (2007)** and **Robert Audi (2023)** conclude that moral realism is impossible unless moral properties reduce analytically to evolutionary survival fitness.',
        stemHi: '**Unit 4** और उसकी **Suggested Readings** के बारे में इनमें से कौन से कथन सटीक हैं?\n`I.` **Philippa Foot (2007)** तर्क देती हैं कि नैतिक दायित्व **hypothetical imperatives** (`जैसे क्लब के नियम या शिष्टाचार`) की तरह काम करते हैं, जो Kant की रहस्यमयी categorical authority को चुनौती देते हैं।\n`II.` **Paul Horwich (2023)** नैतिक truth-makers पर भारी-भरकम तात्विक विवादों को सुलझाने के लिए **truth-deflationism** लागू करते हैं।\n`III.` **Michael Smith (2007)** और **Robert Audi (2023)** दोनों निष्कर्ष निकालते हैं कि नैतिक यथार्थवाद तब तक असंभव है जब तक नैतिक गुण विकासवादी अस्तित्व (evolutionary survival) में न बदल जाएं।',
        options: [
          '`I` and `III` only',
          '`II` and `III` only',
          '`I`, `II`, and `III`',
          '`I` and `II` only',
        ],
        optionsHi: [
          'केवल `I` और `III`',
          'केवल `II` और `III`',
          '`I`, `II`, और `III`',
          'केवल `I` और `II`',
        ],
        correctIndex: 3,
        correctExplanation:
          '`I` accurately summarizes Foot’s famous paper *"Morality as a System of Hypothetical Imperatives."* `II` accurately captures **Horwich’s (2023)** *"Deflationary Metaethics"* alongside **Foster & Schroeder’s (2023)** *"Defining Moral Realism"* (`addressing the problem of Creeping Minimalism`). `III` is **false**: **Audi (2023)** explicitly defends **non-reductive** moral realism (`never reducing moral properties to evolutionary fitness!`), and **Smith (2007)** analyzes rightness via **rational desire convergence**, not evolutionary survival fitness.',
        teachingTakeaway:
          '**Unit 4 Map:** **Foot** (`Hypothetical Imperatives`), **Horwich** (`Deflationism`), **Smith** (`Rational Convergence`), **Audi** (`Non-Reductive Explanatory Pluralism`).',
        explanationHi:
          'कथन I Philippa Foot के प्रसिद्ध लेख और कथन II Horwich के deflationism को बिल्कुल सही दिखाते हैं। कथन III गलत है क्योंकि न तो Smith और न ही Audi नैतिकता को evolutionary survival में सीमित करते हैं (Audi तो खासकर non-reductive realism के पक्षधर हैं)।',
        distractorAnalysis: {
          0: {
            trapName: 'Darwinian Reduction Trap',
            whyTempting: 'Evolutionary ethics is a popular topic in moral naturalism.',
            refutation: 'Neither Smith nor Audi reduces morality to evolutionary survival fitness (`Smith uses rational convergence; Audi is non-reductive`), and `II` is true.',
          },
          1: {
            trapName: 'Foot Omission Trap',
            whyTempting: 'Forgets Foot’s famous etiquette analogy from Suggested Readings.',
            refutation: 'Statement `I` is Foot’s signature thesis, whereas `III` falsely turns Audi and Smith into crude evolutionary reductionists.',
          },
          2: {
            trapName: 'All-True Default Trap',
            whyTempting: 'Contains accurate keywords (`Smith, Audi, survival fitness`).',
            refutation: 'Statement `III` flatly contradicts Robert Audi’s non-reductive realism and Michael Smith’s rational-convergence analysis.',
          },
        },
      },
    ],

    // =======================================================================
    // MATCHING COLUMNS (4 sets, 4 pairs each)
    // =======================================================================
    matchingColumns: [
      {
        id: 'u1_match',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Varieties of Moral Non-Cognitivism',
        instruction: 'Match each **Unit 1 Thinker / Problem** (`Column A`) with its defining **Metaethical Doctrine or Solution** (`Column B`).',
        instructionHi:
          'प्रत्येक **Unit 1 चिंतक / समस्या** (`Column A`) को उसके सही **Metaethical सिद्धांत या समाधान** (`Column B`) से मिलाएं।',
        columnAHeader: 'Thinker / Problem',
        columnBHeader: 'Core Non-Cognitivist Thesis',
        pairs: [
          {
            id: 'u1_p1',
            left: 'David Hume (Treatise II.3.3 & III.1.1)',
            right: 'Reason is motivationally inert (“slave of the passions”); no `ought` follows validly from bare `is` premises',
            rationale: 'Hume’s Motivation Argument and Is–Ought Guillotine (`2007, pp. 8–17`) ground moral distinctions in sentiment rather than pure reason.',
            rationaleHi:
              'Hume का Motivation Argument और Is–Ought Guillotine (`2007, pp. 8–17`) नैतिक भेदों को शुद्ध तर्क के बजाय भावना पर आधारित करते हैं।',
          },
          {
            id: 'u1_p2',
            left: 'A. J. Ayer (“A Critique of Ethics”)',
            right: 'Verificationist Emotivism: pure moral predicates express and evince feelings without asserting truth-apt facts',
            rationale: 'Applying Logical Positivism (`2007, pp. 18–24`), Ayer distinguishes emotive expression from autobiographical Speaker Subjectivism.',
            rationaleHi:
              'Logical Positivism का उपयोग करते हुए Ayer (`2007, pp. 18–24`) भावनात्मक अभिव्यक्ति (Emotivism) को आत्मकथात्मक Subjectivism से अलग करते हैं।',
          },
          {
            id: 'u1_p3',
            left: 'Peter Geach (Embedding Objection)',
            right: 'Pure emotivism equivocates when moral clauses appear unasserted inside conditional antecedents (`“If lying is wrong...”`)',
            rationale: 'Because a speaker uttering `“If p is wrong, q is wrong”` does not assert `Boo!(p)`, classical emotivism breaks moral modus ponens.',
            rationaleHi:
              'क्योंकि "अगर p गलत है, तो q गलत है" कहने वाला `Boo!(p)` का दावा नहीं कर रहा होता, इसलिए शुद्ध emotivism moral modus ponens को तोड़ देता है।',
          },
          {
            id: 'u1_p4',
            left: 'Simon Blackburn (Quasi-Realism)',
            right: 'Higher-order attitudes toward linked sensibilities (`H!(B!(p) → B!(q))`) preserve validity & realist talk on projectivism',
            rationale: 'Blackburn (`2006, pp. 349–360`) explains invalid moral reasoning as a fractured practical commitment without invoking moral facts.',
            rationaleHi:
              'Blackburn (`2006, pp. 349–360`) बिना किसी नैतिक तथ्य को माने ही higher-order attitudes के जरिए गलत नैतिक तर्क को प्रतिबद्धताओं का टकराव दिखाते हैं।',
          },
        ],
      },
      {
        id: 'u2_match',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Error Theory & Logical Form of Moral Relativism',
        instruction: 'Match each **Unit 2 Concept or Argument** (`Column A`) with its exact **Analytical Function** (`Column B`).',
        instructionHi:
          'प्रत्येक **Unit 2 अवधारणा या तर्क** (`Column A`) को उसके सटीक **विश्लेषणात्मक कार्य** (`Column B`) से मिलाएं।',
        columnAHeader: 'Unit 2 Concept / Argument',
        columnBHeader: 'Exact Metaethical Function',
        pairs: [
          {
            id: 'u2_p1',
            left: 'J. L. Mackie’s Moral Error Theory',
            right: 'Cognitivism + Ontological Anti-Realism: affirmative moral claims assert objective prescriptivity and are all systematically false',
            rationale: 'Unlike Ayer’s non-cognitivism, Mackie (`2007, pp. 25–35`) holds ordinary moral assertions are truth-apt—and universally mistaken.',
            rationaleHi:
              'Ayer के non-cognitivism के उलट, Mackie (`2007, pp. 25–35`) मानते हैं कि आम नैतिक दावे सच-झूठ की श्रेणी में आते हैं—और सब के सब गलत हैं।',
          },
          {
            id: 'u2_p2',
            left: 'Mackie’s Argument from Queerness',
            right: 'Twin critique targeting (a) metaphysical “to-be-pursuedness” + supervenience and (b) dubious special intuition faculties',
            rationale: 'Divides cleanly into metaphysical queerness and epistemological queerness (`pp. 32–35`).',
            rationaleHi:
              'Mackie का Argument from Queerness (`pp. 32–35`) साफ तौर पर metaphysical और epistemological दो हिस्सों में बंटता है।',
          },
          {
            id: 'u2_p3',
            left: 'Gilbert Harman’s “Inner Judgments”',
            right: 'Relational `ought`-claims (`Ought(S, A, R)`) attributing internal motivating reasons grounded in a shared bargaining agreement',
            rationale: 'Harman (`2007, pp. 41–50`) restricts inner judgments to shared motivational circles, exempting extreme outsiders like Murder Inc.',
            rationaleHi:
              'Harman (`2007, pp. 41–50`) inner judgments को साझा प्रेरणा के दायरे तक सीमित रखते हैं, जिससे Murder Inc. जैसे बाहरी लोग बाहर रहते हैं।',
          },
          {
            id: 'u2_p4',
            left: 'Harman’s General Evaluative Judgments',
            right: 'External assessments (`“Hitler was evil”`) that apply legitimately even without a shared motivational agreement',
            rationale: 'Crucial primary-text safeguard showing Harman’s Moral Relativism does not forbid calling Hitler evil.',
            rationaleHi:
              'यह प्राथमिक पाठ की अहम सुरक्षा है जो दिखाती है कि Harman का Moral Relativism Hitler को "evil" कहने से नहीं रोकता।',
          },
        ],
      },
      {
        id: 'u3_match',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Varieties of Moral Realism',
        instruction: 'Match each **Unit 3 Position or Objection** (`Column A`) with its **Signature Claim** (`Column B`).',
        instructionHi:
          'प्रत्येक **Unit 3 स्थिति या आपत्ति** (`Column A`) को उसके **मुख्य दावे** (`Column B`) से मिलाएं।',
        columnAHeader: 'Realist Position / Test',
        columnBHeader: 'Core Argument / Mechanism',
        pairs: [
          {
            id: 'u3_p1',
            left: 'G. E. Moore’s Ethical Non-Naturalism',
            right: '`“Good”` is a simple, indefinable, non-natural property analogous to the simple quality `“yellow”`',
            rationale: 'Presented in *Principia Ethica* (`Shafer-Landau 2007, pp. 58–61`), separating `good` from `the good`.',
            rationaleHi:
              '*Principia Ethica* (`Shafer-Landau 2007, pp. 58–61`) में Moore `good` (गुण) और `the good` (अच्छी चीजों) को अलग करते हैं।',
          },
          {
            id: 'u3_p2',
            left: 'Naturalistic Fallacy (Moore)',
            right: 'Error of defining `good` as identical to any natural (`pleasure`) or metaphysical/theological (`God’s will`) property',
            rationale: 'Moore emphasizes the fallacy applies equally to natural and supernatural definitions (`never merely empirical science`).',
            rationaleHi:
              'Moore जोर देते हैं कि Naturalistic Fallacy केवल प्राकृतिक विज्ञान ही नहीं, बल्कि ईश्वर की इच्छा जैसी अलौकिक परिभाषाओं पर भी बराबर लागू होती है।',
          },
          {
            id: 'u3_p3',
            left: 'Antony & Garcia (2023) — Synthetic Naturalism',
            right: 'Bypassing Moore’s OQA via *a posteriori* property identities (`like water = H₂O`), linking moral terms to natural kinds',
            rationale: 'Cornell/Synthetic naturalism (`2023, pp. 249–276`) distinguishes conceptual synonymy from metaphysical property identity.',
            rationaleHi:
              'Cornell/Synthetic naturalism (`2023, pp. 249–276`) शब्दों के पर्याय और तात्विक गुण एकता में फर्क करके OQA को पार कर जाती है।',
          },
          {
            id: 'u3_p4',
            left: 'Moral Twin Earth (Horgan & Timmons)',
            right: 'Objection that pure causal-reference naturalism turns genuine moral disagreement across planets into mere equivocation',
            rationale: 'A premier contemporary challenge to Cornell Realism analyzed by Antony & Garcia (`2023`).',
            rationaleHi:
              'Moral Twin Earth (Horgan & Timmons) Antony & Garcia (`2023`) द्वारा जांची गई Cornell Realism की एक प्रमुख समकालीन चुनौती है।',
          },
        ],
      },
      {
        id: 'u4_match',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Status of Morality, Objectivity & Explanation',
        instruction: 'Match each **Unit 4 / Suggested-Reading Thinker** (`Column A`) with their **Distinctive Metaethical Contribution** (`Column B`).',
        instructionHi:
          'प्रत्येक **Unit 4 / Suggested-Reading चिंतक** (`Column A`) को उनके **विशिष्ट Metaethical योगदान** (`Column B`) से मिलाएं।',
        columnAHeader: 'Thinker',
        columnBHeader: 'Account of Moral Status & Realism',
        pairs: [
          {
            id: 'u4_p1',
            left: 'Michael Smith (2007 — “Realism”)',
            right: 'Solves the Objectivity–Internalism–Humeanism triad via Advice-Model rational-convergence realism',
            rationale: 'Rightness = what fully informed, coherent agents would converge in desiring their actual non-ideal selves to do (`pp. 63–68`).',
            rationaleHi:
              'Michael Smith (`2007, pp. 63–68`) Advice Model के जरिए Objectivity, Internalism और Humeanism की त्रयी को सुलझाते हैं।',
          },
          {
            id: 'u4_p2',
            left: 'Robert Audi (2023)',
            right: 'Explanatory Pluralism: grounded moral facts play genuine rational, intentional, and normative explanatory roles',
            rationale: 'Rebuts Harman’s physicalist explanatory test while defending non-reductive Intuitionist Realism (`pp. 456–474`).',
            rationaleHi:
              'Robert Audi (`2023, pp. 456–474`) Explanatory Pluralism के जरिए Harman की भौतिकवादी परीक्षा का जवाब देकर non-reductive realism बचाते हैं।',
          },
          {
            id: 'u4_p3',
            left: 'Philippa Foot (2007)',
            right: 'Morality operates as a system of hypothetical imperatives (`like etiquette`), independent of Kantian categorical magic',
            rationale: 'Key Unit 4 Suggested Reading questioning whether moral reasons bind agents regardless of all ends.',
            rationaleHi:
              'Philippa Foot (`2007`) सवाल उठाती हैं कि क्या नैतिक कारण बिना किसी उद्देश्य के भी लोगों को बाध्य करते हैं, और उन्हें शिष्टाचार जैसे hypothetical imperatives मानती हैं।',
          },
          {
            id: 'u4_p4',
            left: 'John McDowell (2007) / Paul Horwich (2023)',
            right: 'Values as real response-dependent secondary qualities (`McDowell`) vs. truth-deflationist dissolution (`Horwich`)',
            rationale: 'Both appear in Unit 4 Suggested Readings mapping non-reductive realism and deflationary anti-inflationism.',
            rationaleHi:
              'John McDowell (`2007`) मूल्यों को रंगों जैसा वास्तविक गुण बताते हैं, जबकि Paul Horwich (`2023`) truth-deflationism से विवाद खत्म करते हैं।',
          },
        ],
      },
    ],

    // =======================================================================
    // WRITTEN Q&As (8 items: 4 Short, 2 Medium, 2 Long)
    // =======================================================================
    writtenQAs: [
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **David Hume’s Motivation Argument** (`“reason is the slave of the passions”`) and his **Is–Ought Guillotine** (`2007, pp. 8–17`), clarifying why pure reason still retains an indirect role in moral life.',
        questionHi:
          '**David Hume के Motivation Argument** (`“reason is the slave of the passions”`) और **Is–Ought Guillotine** (`2007, pp. 8–17`) को समझाएं, और स्पष्ट करें कि नैतिक जीवन में शुद्ध तर्क की अप्रत्यक्ष भूमिका क्यों बनी रहती है।',
        keyTermsToInclude: [
          'Demonstrative Relations vs. Matters of Fact',
          'Motivational Inertness of Reason',
          'Original Existence (`Passions`)',
          'Is–Ought Guillotine (`Hume’s Law`)',
        ],
        answerOutline: [
          'State Hume’s thesis: moral distinctions are not derived from reason alone (`Treatise II.3.3 & III.1.1`).',
          'Reconstruct the Motivation Argument (`reason is inert; morality influences the will directly; therefore morality rests on sentiment`).',
          'Clarify reason’s two genuine indirect roles (`correcting false causal/existential beliefs`) and formulate the **Is–Ought Gap** (`no deductive derivation of ought solely from is`).',
        ],
        modelAnswer:
          'In *A Treatise of Human Nature* (`Shafer-Landau 2007, pp. 8–17`), **David Hume** mounts a foundational anti-rationalist argument that shapes modern non-cognitivism. First, Hume restricts **reason** strictly to discovering either *relations of ideas* (`abstract mathematics/logic`) or *matters of fact* (`empirical causal connections`). Neither domain generates impulses of its own; pure reason is motivationally inert and *“is, and ought only to be the slave of the passions.”* Because a passion is an **original existence** rather than a truth-apt representation, reason never directly opposes a passion except indirectly—by exposing false factual assumptions (`e.g., showing this cup holds poison`) or inefficient means.\n\nSecond, Hume notes that **morality exerts an immediate practical influence on human actions and affections**. Since an inert faculty cannot by itself originate an active principle, **moral distinctions cannot be derived from reason**; they arise from felt **sentiments of approval and disapproval**. Finally, in his famous **Is–Ought Guillotine** (`Treatise III.1.1`), Hume warns against sliding from descriptive statements (`is / is not`) to normative prescriptions (`ought / ought not`) without justifying how a wholly new normative relation could deductively follow from purely factual premises.',
        simpleAnswerHi:
          '*A Treatise of Human Nature* (`pp. 8–17`) में David Hume तर्क देते हैं कि नैतिक भेद शुद्ध तर्क से नहीं निकलते। उनका **Motivation Argument** कहता है कि तर्क केवल *relations of ideas* (गणित/तर्क) या *matters of fact* (तथ्यों) को देखता है और खुद से कोई इच्छा या काम पैदा नहीं कर सकता; लेकिन नैतिक फैसले हमारे कर्मों को सीधे चलाते हैं, इसलिए उनका आधार भावना (sentiment) है। फिर भी तर्क अप्रत्यक्ष रूप से काम आता है—वह तथ्यों की गलतियां या लक्ष्य पाने के सही साधन बता सकता है। साथ ही, **Is–Ought Guillotine** चेतावनी देती है कि बिना कारण बताए केवल तथ्यात्मक `is`-कथनों से कभी नैतिक `ought`-निष्कर्ष नहीं निकाला जा सकता।',
        examinerNote:
          'Award full marks when students clearly state reason’s *indirect* factual/means-end role (`avoiding crude irrationalism`) alongside the exact Motivation Argument and Is–Ought Gap.',
        sourceAnchor: 'David Hume (2007), Shafer-Landau (Ed.), pp. 8–17',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Trace the evolution of non-cognitivism from **A. J. Ayer’s Emotivism** (`2007, pp. 18–24`) to **Simon Blackburn’s Quasi-Realism** (`2006, pp. 349–360`), demonstrating how Blackburn addresses the **Frege–Geach Problem** and where critics still press him.',
        questionHi:
          '**A. J. Ayer के Emotivism** (`2007, pp. 18–24`) से **Simon Blackburn के Quasi-Realism** (`2006, pp. 349–360`) तक non-cognitivism के विकास को समझाएं, और दिखाएं कि Blackburn **Frege–Geach Problem** का हल कैसे करते हैं व आलोचक अभी भी उन्हें कहां घेरते हैं।',
        keyTermsToInclude: [
          'Verification Criterion & Pure Emotivism',
          'Subjectivism vs. Emotivism',
          'Frege–Geach Embedding Problem (`Equivocation`)',
          'Higher-Order Attitudes (`H! / B!`) & Fractured Sensibilities',
          'Logical vs. Pragmatic Inconsistency (`Hale / van Roojen`)',
        ],
        answerOutline: [
          'Summarize **Ayer’s verificationist Emotivism**: why moral statements are neither analytic nor empirical, functioning as pure expressive exclamations rather than autobiographical reports (`unlike Subjectivism`).',
          'Set out **Geach’s Frege–Geach Problem**: moral modus ponens fails if `“lying is wrong”` loses its expressive speech-act force inside unasserted conditional antecedents.',
          'Explain **Blackburn’s Quasi-Realist solution** (`higher-order endorsements of linked attitudes`) and evaluate the **Hale/van Roojen** and **Creeping Minimalism** objections.',
        ],
        modelAnswer:
          'Early twentieth-century non-cognitivism begins starkly with **A. J. Ayer’s** *"A Critique of Ethics"* (`2007, pp. 18–24`). Deploying Logical Positivism’s **Verification Criterion**, Ayer contends that normative sentences (`“Stealing money is wrong”`) are neither analytically true nor empirically testable. Rejecting **Speaker Subjectivism** (`which makes moral claims true factual reports about one’s own psychology`) and **Moorean Intuitionism** (`unverifiable non-natural facts`), Ayer concludes that moral predicates add zero factual content: they purely **express** the speaker’s emotional disapproval and aim to **evoke** like feelings (`Emotivism`), leaving genuine moral debate confined to empirical consequences.\n\nHowever, **Peter Geach** exposed a fatal semantic flaw in bare emotivism—the **Frege–Geach Problem**. In a valid inference (`P1: Tormenting cats is wrong; P2: If tormenting cats is wrong, getting your little brother to do it is wrong; ⊢ C: Getting your little brother to do it is wrong`), the embedded clause inside `P2` is **unasserted** (`the speaker need not disapprove of tormenting cats`). If *“wrong”* meant `Boo!` only when asserted, the argument would commit the fallacy of equivocation.\n\n**Simon Blackburn’s (2006) Quasi-Realism** (`pp. 349–360`) rescues expressivism from within a **projectivist** framework. Instead of grounding `P2` in moral truth-tables, Blackburn models `“If p is wrong, q is wrong”` as expressing a **higher-order attitude (`H!`) endorsing a linked sensibility**: disapproving anyone who holds `B!(p)` (`disapproval of tormenting`) while failing to hold `B!(q)` (`disapproval of abetting`). Accepting `P1` and `P2` yet denying `C` displays a **fractured, practically incoherent sensibility**, explaining deductive moral validity without positing moral facts. Critics (**Bob Hale, Mark van Roojen**) object that clashing attitudes resemble *moral hypocrisy* rather than strict *logical contradiction*, while **Creeping Minimalism (`Horwich 2023`)** asks what remains of anti-realism once quasi-realists embrace minimalist moral truth—making Blackburn’s program one of metaethics’ most dynamic battlegrounds.',
        simpleAnswerHi:
          'A. J. Ayer (`2007, pp. 18–24`) Logical Positivism के आधार पर कहते हैं कि नैतिक वाक्य न तो परिभाषा से सच होते हैं और न ही प्रयोग से जांचे जा सकते हैं; वे Speaker Subjectivism की तरह भावना की रिपोर्ट नहीं करते, बल्कि सीधे भावना प्रकट करते हैं (**Emotivism**)। लेकिन **Frege–Geach Problem** दिखाती है कि "अगर झूठ बोलना गलत है..." जैसे unasserted वाक्यों में भावनात्मक उद्गार (`Boo!`) गायब हो जाता है और तार्किक निष्कर्ष टूट जाता है। **Simon Blackburn (`2006`)** अपनी **Quasi-Realism** में इसे सुलझाते हैं: वे कहते हैं कि ऐसे शर्तिया वाक्य दो रवैयों को जोड़ने वाले एक *higher-order attitude* को दिखाते हैं, जिससे बिना नैतिक तथ्यों को माने ही तर्क और सच जैसी भाषा बच जाती है। हालांकि Hale और van Roojen जैसे आलोचक पूछते हैं कि रवैयों में यह तालमेल तार्किक सच है या सिर्फ व्यावहारिक संगति।',
        examinerNote:
          'Strong answers contrast **Speaker Subjectivism** vs. **Ayerian Emotivism**, write out the exact embedded modus ponens, and explain Blackburn’s higher-order commitment logic cleanly.',
        sourceAnchor: 'A. J. Ayer (2007), pp. 18–24; Simon Blackburn (2006), pp. 349–360',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Why is **J. L. Mackie’s Moral Error Theory** (`2007, pp. 25–35`) classified as **Cognitivist Anti-Realism**, and how do his **Argument from Relativity** and **Argument from Queerness** jointly support it?',
        questionHi:
          '**J. L. Mackie की Moral Error Theory** (`2007, pp. 25–35`) को **Cognitivist Anti-Realism** क्यों कहा जाता है, और उनके **Argument from Relativity** व **Argument from Queerness** मिलकर इसका समर्थन कैसे करते हैं?',
        keyTermsToInclude: [
          'Moral Cognitivism (`Truth-Apt Presupposition`)',
          'Objective Prescriptivity (`To-Be-Pursuedness`)',
          'Argument from Relativity (`Explanatory Asymmetry`)',
          'Metaphysical & Epistemological Queerness',
        ],
        answerOutline: [
          'Explain why Mackie accepts **Cognitivism** (`ordinary moral claims purport to assert objective prescriptivity`) yet embraces **Anti-Realism** (`no such values exist → all positive claims false`).',
          'Summarize the **Argument from Relativity** (`moral codes reflect diverse ways of life rather than flawed perception of one truth`).',
          'Separate the **metaphysical** and **epistemological** strands of the **Argument from Queerness**.',
        ],
        modelAnswer:
          'In *"The Subjectivity of Values"* (`2007, pp. 25–35`), **J. L. Mackie** defends **Moral Error Theory**, famously opening with *“There are no objective values.”* Crucially, Mackie is a **Cognitivist**: he agrees with realists that ordinary moral assertions genuinely attempt to describe mind-independent, intrinsically action-guiding properties (**objective prescriptivity**). Yet because nothing in reality possesses built-in *“to-be-pursuedness,”* **all affirmative moral judgments are systematically false** (`Ontological Anti-Realism`).\n\nMackie supports this radical conclusion with two pillars. First, the **Argument from Relativity** notes radical diversity across cultural moral codes (`e.g., marriage, property, honor`). Unlike scientific disputes—which converge over shared empirical reality—moral differences reflect **pre-existing local ways of life**, better explained by human projection than flawed perception of objective values. Second, the **Argument from Queerness** mounts a dual critique: **metaphysically**, objective values would be bizarre *fact-plus-command* hybrids linked inexplicably via supervenience to natural facts; **epistemologically**, detecting them would require a mysterious non-empirical faculty of **moral intuition**.',
        simpleAnswerHi:
          'J. L. Mackie (`2007, pp. 25–35`) को **Cognitivist Anti-Realist** इसलिए कहा जाता है क्योंकि वे मानते हैं कि हमारी आम नैतिक भाषा सच में **objective prescriptivity** (मन से स्वतंत्र, आदेश देने वाले मूल्यों) का दावा करती है (**Cognitivism**), लेकिन दुनिया में ऐसी कोई चीज मौजूद ही नहीं है (**Anti-Realism**), इसलिए सारे सकारात्मक नैतिक दावे गलत हैं। इसके समर्थन में **Argument from Relativity** दिखाता है कि नैतिक नियमों की गहरी विविधता किसी साझा सच की खोज के बजाय अलग-अलग जीवनशैलियों का नतीजा है। वहीं **Argument from Queerness** के दो हिस्से हैं: ऐसे मूल्य तत्वमीमांसा की दृष्टि से अजीब (तथ्य+आदेश) होंगे और उन्हें जानने के लिए ज्ञान की एक अजीब छठी इंद्रिय चाहिए होगी।',
        examinerNote:
          'Verify strict separation between **Non-Cognitivism (`neither true nor false`)** and **Error Theory (`truth-apt yet systematically false`)**, plus both strands of Queerness.',
        sourceAnchor: 'J. L. Mackie (2007), Shafer-Landau (Ed.), pp. 25–35',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate **Gilbert Harman’s defense of Moral Relativism** (`2007, pp. 41–50`) through his logical-form analysis of **inner judgments** and **implicit bargaining agreements**, comparing his solution to **J. L. Mackie’s Error Theory** (`2007, pp. 25–35`) and **Absolutist/Realist criticisms**.',
        questionHi:
          '**inner judgments** और **implicit bargaining agreements** के तार्किक विश्लेषण के जरिए **Gilbert Harman के Moral Relativism** (`2007, pp. 41–50`) का आलोचनात्मक मूल्यांकन करें, और इसकी तुलना **J. L. Mackie की Error Theory** व **Absolutist/Realist आलोचनाओं** से करें।',
        keyTermsToInclude: [
          'Inner Judgments vs. General Evaluative Judgments',
          'Relational Logical Form (`Ought(S, A, R)`)',
          'Implicit Socio-Bargaining Agreements',
          'Hitler & Murder Inc. Examples',
          'Mackie’s Error Theory (`Objective Prescriptivity`) vs. Harman',
          'Moral Monster & Reformer Objections',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 2’s shared anti-absolutist landscape—how **Mackie** and **Harman** both reject universal categorical moral facts yet split dramatically over the **semantic logical form** of moral language.',
          '**Part 1 — Harman’s Logical-Form Relativism (`2007`)**: Distinguish **inner judgments** (`“S ought / ought not to do A”`) from general evaluations (`“Hitler was evil”`), explain the **dual motivational constraint** (`speaker + agent share reasons`), and trace how **implicit bargaining compromises** shape duties (`stronger negative duties against harm than positive duties to help`).',
          '**Part 2 — Harman vs. Mackie (`Relativism vs. Error Theory`)**: Show why Mackie insists ordinary `ought`-talk claims absolute objective prescriptivity (`rendering affirmative claims false`), whereas Harman saves ordinary moral truth by indexing `ought` relationally to agreements.',
          '**Part 3 — Critical Objections & Verdict**: Assess the **Moral Monster (`Hitler`) Paradox**, the **Social Reformer’s Dilemma**, and **Power-Asymmetry Exclusion** (`non-bargainers like infants/animals`), weighing realist categorical replies (`Shafer-Landau, Smith`).',
        ],
        modelAnswer:
          '**1. Introduction: Two Anti-Absolutist Paths in Unit 2**\nBoth **J. L. Mackie** (`2007, pp. 25–35`) and **Gilbert Harman** (`2007, pp. 41–50`) reject the existence of Platonic or Kantian objective moral laws binding every rational being across history. Yet they diverge sharply over **what ordinary moral sentences mean**. Mackie holds that moral discourse presupposes *absolute objective prescriptivity*, forcing us into **Error Theory** (`all positive moral claims are false`). By contrast, Harman rescues moral truth from error by uncovering a hidden **relational logical form** inside everyday moral language—yielding a sophisticated defense of **Moral Relativism**.\n\n**2. Harman’s Analysis of “Inner Judgments” and Implicit Agreements**\nHarman’s breakthrough in *"Moral Relativism Defended"* targets **inner judgments**—judgments asserting that an agent `S` *morally ought* (`or ought not`) to do `A`, or that *it was right/wrong of S* to do `A`. Crucially, Harman distinguishes inner judgments from **general evaluative claims** such as *“That earthquake was a terrible tragedy”* or *“Hitler was an evil monster.”* We can call Hitler *evil* without presupposing anything about Hitler’s own psychology; an **inner judgment**, however, carries two strict conceptual implications: **(a)** the agent `S` currently possesses **internal motivating reasons** capable of moving her toward or away from `A`, and **(b)** the speaker **endorses and shares those motivating reasons**.\n\nJust as statements of physical velocity (`“The train moves at 60 mph”`) appear absolute on the surface yet logically presuppose a reference frame (`relative to the earth`), Harman argues that inner judgments have the relational logical form **`Ought(S, A, R)`**—true only **relative to an implicit socio-bargaining agreement `R`** whose norms bind both speaker and agent. Why do moral frameworks exist? Through **implicit mutual compromise** among interacting people (`e.g., “I won’t harm you if you don’t harm me”`). This bargaining model strikingly explains everyday moral asymmetries: why negative prohibitions against **harming** others look far stricter than positive duties to **help** strangers (`everyone benefits from mutual non-interference, whereas wealthy actors resist heavy mutual-aid bargains`), and why moral rules historically shifted as marginalized groups gained bargaining power.\n\n**3. Harman vs. Mackie: Saving Truth vs. Preserving Categorical Grammar**\nWhere does Harman collide with **Mackie**? Consider an unrepentant **Murder Inc.** contract killer or **Hitler**, whose actual motivational set lacks any commitment against murdering outsiders. Harman insists it sounds linguistically odd to utter an inner judgment (*“Hitler ought not to have done that”*) because Hitler had zero internal reason tied to our moral bargain—though calling him *“evil”* remains completely apt. **Mackie**, conversely, argues ordinary speakers *do* mean to issue non-relational categorical condemnations against Hitler (`claiming objective prescriptivity`); precisely because speakers intend categorical authority that does not exist, Mackie convicts ordinary moral language of **systematic error** rather than implicit relativism.\n\n**4. Critical Objections & Assessment**\nHarman’s relativism faces three formidable realist objections:\n- **The Moral Monster Paradox:** Moral rationalists argue that if Hitler cared nothing for human life, that callousness makes him *more* blameworthy, not *immune* to moral `oughts`; ordinary speakers reject shrinking `“ought”` merely to what a villain already cares about.\n- **The Moral Reformer’s Dilemma:** Inside an entrenched slaveholding society whose implicit bargain permits slavery, how can a courageous abolitionist truthfully declare *“Slaveholders ought to abolish slavery”* if `ought` tracks prevailing motivational agreements?\n- **Exclusion of Non-Bargainers:** Infants, future generations, and non-human animals possess zero bargaining power; grounding moral duties solely in mutual compromise risks leaving the most vulnerable outside direct moral protection.\n\n**5. Verdict**\nHarman brilliantly exposes the connection between moral `ought`-judgments and practical motivation, avoiding Mackie’s sweeping Error Theory. Yet realists (`Units 3–4: Moore, Smith, Audi`) counter persuasively that genuine moral authority rests on **objective normative reasons** rather than contingent local compromises—setting up the realist counter-offensive in Unit 3.',
        simpleAnswerHi:
          'Gilbert Harman (`2007, pp. 41–50`) और J. L. Mackie दोनों निरपेक्ष (absolute) नैतिक नियमों को नकारते हैं, लेकिन आम नैतिक भाषा के अर्थ पर अलग रास्ता चुनते हैं। Harman कहते हैं कि **inner judgments** ("S को A करना चाहिए") का तार्किक रूप सापेक्ष (relational) होता है—वे मानकर चलते हैं कि S और बोलने वाले के बीच एक **implicit bargaining agreement** है जिससे S को अंदरूनी प्रेरणा मिलती है। इसलिए Hitler जैसे बाहरी लोगों को हम "evil" (सामान्य मूल्यांकन) तो कह सकते हैं, पर "ought not" नहीं कह सकते। जहां Mackie मानते हैं कि आम भाषा निरपेक्ष दावा करके गलत हो जाती है (**Error Theory**), वहीं Harman सापेक्ष रूप मानकर नैतिक सच को बचाते हैं (**Relativism**)। हालांकि, Absolutist आलोचक सवाल उठाते हैं कि क्या इससे सामाजिक सुधारकों के दावे कमजोर नहीं पड़ते।',
        examinerNote:
          'Top-band essays carefully separate **inner judgments** from **general evaluations (`“Hitler was evil”`)**, contrast Harman’s relational semantics directly with Mackie’s Error Theory, and tackle the Reformer & Moral Monster objections.',
        sourceAnchor: 'Gilbert Harman (2007), pp. 41–50; J. L. Mackie (2007), pp. 25–35',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **G. E. Moore’s Open Question Argument (`OQA`)** (`2007, pp. 58–61`) and explain why Moore accuses both **hedonistic naturalists** and **theological ethicists** of committing the **Naturalistic Fallacy**.',
        questionHi:
          '**G. E. Moore के Open Question Argument (`OQA`)** (`2007, pp. 58–61`) को फिर से प्रस्तुत करें और समझाएं कि Moore **hedonistic naturalists** और **theological ethicists** दोनों पर **Naturalistic Fallacy** करने का आरोप क्यों लगाते हैं।',
        keyTermsToInclude: [
          'Simple Indefinable Property (`“Yellow”` Analogy)',
          'Analytic Definition vs. Open Question',
          'Naturalistic Fallacy (`Natural & Metaphysical`)',
          '“Good” vs. “The Good”',
        ],
        answerOutline: [
          'Clarify Moore’s distinction between **`good`** (`simple property`) and **`the good`** (`things possessing goodness`).',
          'State the **Open Question Argument**: true analytic synonyms make *“Is N M?”* trivially closed, whereas *“Is N good?”* stays open for any candidate `N`.',
          'Explain why theological/metaphysical definitions (`“Good = willed by God”`) equally commit the **Naturalistic Fallacy**.',
        ],
        modelAnswer:
          'In *"The Subject Matter of Ethics"* (`Shafer-Landau 2007, pp. 58–61`), **G. E. Moore** argues that **`good`** (`intrinsic value`) is a **simple, unanalyzable, non-natural property**—comparable to the simple sensory quality **`yellow`**, which cannot be defined by physical light-wave equations. To prove `good` is indefinable, Moore advances the **Open Question Argument (`OQA`)**: if `“good”` were analytically synonymous with any proposed property `N` (`e.g., “pleasure”` or *“what we desire to desire”*), then asking *“Granted X is N, is X good?”* would be as trivial and **closed** as asking *“Is an unmarried man a bachelor?”* Yet for *every* candidate `N`, asking *“Is N good?”* remains genuinely **open and intelligible**—proving `“good”` cannot share the meaning of `N`.\n\nMistaking any property of **“the good”** (`things that are good`) for an identity definition of **`“good”`** itself commits the **Naturalistic Fallacy**. Crucially, Moore stresses this fallacy applies **not only to empirical naturalism** (`Mill’s pleasure, Spencer’s evolution`), **but equally to metaphysical/theological ethics** (`defining “good” as “commanded by God”`—asking *“God commands X, yet is X good?”* stays equally open!).',
        simpleAnswerHi:
          'G. E. Moore (`2007, pp. 58–61`) कहते हैं कि `good` (आंतरिक मूल्य) एक सरल, अपरिभाष्य, non-natural गुण है—बिल्कुल `yellow` रंग की तरह—जिसे अच्छी चीजों (`the good`) से अलग समझना चाहिए। इसे साबित करने के लिए वे **Open Question Argument (`OQA`)** देते हैं: अगर "good" का अर्थ किसी गुण N के बराबर होता, तो "क्या N अच्छा है?" पूछना "क्या कुंवारा अविवाहित है?" जैसा बंद (closed) सवाल होता। लेकिन सुख या ईश्वर की इच्छा जैसे हर N के लिए यह सवाल हमेशा खुला (open) और सार्थक रहता है। इसलिए `good` को किसी प्राकृतिक (जैसे सुख) या अलौकिक (जैसे ईश्वर का आदेश) गुण से परिभाषित करना **Naturalistic Fallacy** है।',
        examinerNote:
          'Explicitly include the closed (`bachelor`) vs. open (`pleasure/God’s will`) comparison and clarify that *supernatural* definitions also commit the Naturalistic Fallacy.',
        sourceAnchor: 'G. E. Moore (2007), Shafer-Landau (Ed.), pp. 58–61',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine how **Louise Antony & Ernesto V. Garcia (2023)** (`pp. 249–276`) defend **Ethical Naturalism** against **Moore’s Open Question Argument** and **Mackie’s Queerness**, and evaluate the chief contemporary challenges facing naturalist realism (**Moral Twin Earth** and **Normativity**).',
        questionHi:
          'जांचें कि **Louise Antony & Ernesto V. Garcia (2023)** (`pp. 249–276`) **Ethical Naturalism** को **Moore की Open Question Argument** और **Mackie की Queerness** से कैसे बचाते हैं, और naturalist realism के सामने खड़ी दो बड़ी चुनौतियों (**Moral Twin Earth** और **Normativity**) का मूल्यांकन करें।',
        keyTermsToInclude: [
          'Analytic vs. Synthetic (`Cornell`) Naturalism',
          'A Posteriori Property Identity (`Water = H₂O`)',
          'Reductive vs. Non-Reductive Realization',
          'Moral Twin Earth (`Horgan & Timmons`)',
          'Normativity / “Just Too Different” Objection',
        ],
        answerOutline: [
          'Contrast **Analytic Naturalism** (`conceptual synonymy`) with **Synthetic / Cornell Naturalism** (`a posteriori property identity like water = H₂O`), showing how the latter bypasses Moore’s OQA cleanly.',
          'Explain why Ethical Naturalism avoids **Mackie’s Queerness** (`locating moral properties inside the causal natural order via reductive or non-reductive realization`).',
          'Assess the two hardest tests examined by **Antony & Garcia (2023)**: **Moral Twin Earth** (`causal-reference ambiguity`) and the **Normativity Objection** (`non-naturalist claim that descriptive natural facts cannot capture “oughtness”`).',
        ],
        modelAnswer:
          'In *"Ethical Naturalism: Problems and Prospects"* (`Oxford Handbook of Moral Realism`, 2023, pp. 249–276), **Louise Antony and Ernesto V. Garcia** offer a rigorous defense of **Ethical Naturalism**—the thesis that moral properties (`goodness, justice, wrongness`) are genuine, objective **natural properties** continuous with empirical inquiry. Doing so promises a decisive dual victory over **Mackie’s Queerness (`Unit 2`)** and **Moore’s Non-Naturalism (`Unit 3`)**: if moral properties belong to the natural world, we need neither queer magnetic imperatives nor mysterious non-natural intuition faculties.\n\n**1. Escaping Moore’s Open Question Argument:** Antony & Garcia distinguish **Analytic Naturalism** (`attempting conceptual definitions of moral words`) from **Synthetic / *A Posteriori* Naturalism (`Cornell Realism`: Boyd, Brink, Sturgeon)**. Drawing on Kripke–Putnam semantics, synthetic naturalists concede Moore’s observation that `“good”` is not *synonymous* with any natural predicate. Yet **property identity does not require conceptual synonymy**: before modern chemistry, *“Is H₂O really water?”* felt completely open—yet **`water = H₂O`** holds *a posteriori*. Likewise, moral terms can refer causally to complex **homeostatic natural property clusters** (`e.g., human flourishing, fair cooperation`), whether **reductively** or **non-reductively** (`via multiple physical realization`).\n\n**2. Contemporary Challenges:** Despite these strengths, Antony & Garcia confront two formidable objections. First, **Moral Twin Earth (`Horgan & Timmons`)** tests causal-reference semantics: if Earthlings’ moral language tracks utilitarian welfare clusters while Twin-Earthlings’ tracks Kantian duty clusters, naive causal reference predicts they merely talk past each other (`like H₂O vs. XYZ`) rather than having genuine moral disagreement. Second, non-naturalists (`Parfit, Enoch`) press the **Normativity (`“Just Too Different”`) Objection**: `water` and `H₂O` are both *descriptive*, whereas identifying **normative** facts (`what we ought to do`) with descriptive natural facts allegedly drains morality of its reason-giving authority. Antony & Garcia argue refined functional-explanatory naturalism remains a compelling, parsimonious realist program.',
        simpleAnswerHi:
          'Louise Antony और Ernesto V. Garcia (2023) **Synthetic / Cornell Ethical Naturalism** का बचाव करते हैं, जो नैतिक गुणों को प्रकृति का ही हिस्सा मानती है। इससे **Mackie की Queerness** अपने आप खत्म हो जाती है क्योंकि नैतिक गुण विज्ञान की दुनिया से बाहर कोई जादुई चीज नहीं रहते। **Moore की OQA** का जवाब यह है कि शब्दों का पर्याय (analytic synonymy) न होने पर भी दो गुण *a posteriori* रूप से एक हो सकते हैं, जैसे `water = H₂O`। हालांकि उनके सामने दो बड़ी चुनौतियां हैं: पहला, **Moral Twin Earth**, जहां अलग-अलग प्राकृतिक गुणों से जुड़ने पर दो ग्रहों के बीच असली नैतिक बहस के बजाय शब्दों का भ्रम पैदा होता है; और दूसरा, **Normativity**, यानी केवल प्राकृतिक तथ्य हमें काम करने के लिए नैतिक रूप से बाध्य कैसे कर सकते हैं।',
        examinerNote:
          'High-scoring answers explicitly articulate the **`water = H₂O` synthetic-identity distinction** (`refuting OQA without analytic synonymy`) and contrast **Moral Twin Earth** with **Normativity**.',
        sourceAnchor: 'Louise Antony & Ernesto V. Garcia (2023), Oxford Handbook of Moral Realism, pp. 249–276',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'State **Michael Smith’s (2007)** **“Moral Problem”** triad (`pp. 63–68`) and explain how his distinction between **normative reasons** and **motivating reasons** (`via the Advice Model`) attempts to solve it.',
        questionHi:
          '**Michael Smith (2007)** की **“Moral Problem”** त्रयी (`pp. 63–68`) बताएं और समझाएं कि **normative reasons** व **motivating reasons** के बीच उनका फर्क (**Advice Model** के जरिए) इसे कैसे सुलझाता है।',
        keyTermsToInclude: [
          'Moral Objectivity (`Cognitivism`)',
          'Practical Motivational Internalism',
          'Humean Theory of Motivation',
          'Normative vs. Motivating Reasons',
          'Advice Model & Rational Convergence',
        ],
        answerOutline: [
          'State the three seemingly incompatible theses (`Objectivity, Motivational Internalism, Humean Belief-Desire Psychology`).',
          'Distinguish **motivating reasons** (`Humean belief + desire causing action`) from **normative reasons** (`beliefs about what one’s fully rational self would desire`).',
          'Explain why Smith prefers the **Advice Model** (`what Ideal-Me desires Actual-Me do`) over the **Example Model**.',
        ],
        modelAnswer:
          'In *"Realism"* (`Shafer-Landau 2007, pp. 63–68`), **Michael Smith** argues that the central puzzle of metaethics—*The Moral Problem*—stems from three deeply plausible yet apparently incompatible claims: **(1) Moral Objectivity** (`moral judgments express truth-apt beliefs about objective facts`), **(2) Practicality / Motivational Internalism** (`judging an action right reliably motivates, absent practical irrationality like depression`), and **(3) The Humean Theory of Motivation** (`beliefs alone never motivate without an independent desire`).\n\nSmith preserves all three together by separating **motivating reasons** (`psychological belief + desire pairs producing action`) from **normative reasons** (`justifying facts`). Analyzing `“A is right”` via his **Advice Model**, Smith proposes that rightness is an objective dispositional fact about **what our fully rational, fully informed selves would converge in desiring our actual non-ideal selves to do** (`avoiding the Example Model trap, since an ideal self wouldn’t share our messy anger after losing a squash match`). Because rational coherence disposes non-depressed agents to align desires with what they believe their rational selves would advise, **belief in objective moral facts reliably tracks motivation without violating Humean psychology**.',
        simpleAnswerHi:
          'Michael Smith (`2007, pp. 63–68`) बताते हैं कि मेटाएथिक्स की मुख्य समस्या तीन सही लगने वाली बातों के टकराव में है: (1) Moral Objectivity (नैतिक फैसले सच वाले beliefs हैं), (2) Motivational Internalism (सही मानने पर काम करने की प्रेरणा मिलती है), और (3) Humean Psychology (प्रेरणा के लिए belief के साथ एक अलग desire चाहिए)। इसे सुलझाने के लिए Smith **motivating reasons** (belief + desire) को **normative reasons** (यह belief कि मेरा पूरी तरह तार्किक रूप मेरे आज के रूप से क्या करवाना चाहेगा—**Advice Model**) से अलग करते हैं। वे Example Model की जगह Advice Model इसलिए चुनते हैं क्योंकि गुस्से जैसी कमजोर हालत में हमें आदर्श रूप की नकल नहीं, उसकी सलाह चाहिए होती है; और तार्किक सुसंगतता होने पर यह belief अपने आप सही desire पैदा कर देता है।',
        examinerNote:
          'Ensure crystal clarity on the **3-part triad** and why the **Advice Model** (`not Example Model`) handles non-ideal situations like the squash-match rage.',
        sourceAnchor: 'Michael Smith (2007), Shafer-Landau (Ed.), pp. 63–68',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesizing **DSE 35 (`Units 1–4`)**, critically assess whether **Moral Realism** can secure **ethical objectivity** and survive **Harman’s explanatory challenge**—comparing **Michael Smith’s (2007)** dispositional rational-convergence reduction (`pp. 63–68`) with **Robert Audi’s (2023)** explanatory-pluralist non-reductive realism (`pp. 456–474`), and situating **Foot, McDowell, and Horwich**.',
        questionHi:
          '**DSE 35 (`Units 1–4`)** को जोड़ते हुए आलोचनात्मक आकलन करें कि क्या **Moral Realism** **नैतिक वस्तुनिष्ठता (objectivity)** को बचा सकती है और **Harman की explanatory challenge** से पार पा सकती है—जिसमें **Michael Smith (2007)** के rational-convergence सिद्धांत की तुलना **Robert Audi (2023)** के explanatory-pluralist non-reductive realism से करें, और **Foot, McDowell व Horwich** की स्थिति भी स्पष्ट करें।',
        keyTermsToInclude: [
          'Non-Cognitivism (`Hume, Ayer, Blackburn`) & Error Theory (`Mackie`)',
          'Smith’s Dispositional Rational-Convergence Realism',
          'Harman’s Explanatory Test vs. Audi’s Explanatory Pluralism',
          'Grounded Non-Reductive Realism & Epistemic Intuitionism',
          'Hypothetical Imperatives (`Foot`), Secondary Qualities (`McDowell`), Deflationism (`Horwich`)',
        ],
        answerOutline: [
          '**Introduction (`The Metaethical Arc`)**: Trace how anti-realist challenges across Units 1–2 (`Humean motivational internalism, Ayer/Blackburn expressivism, Mackie’s Queerness, Harman’s Relativism & Explanatory Test`) set the twin exams of Unit 4: **Objectivity** and **Naturalistic Reduction vs. Non-Reductive Explanation**.',
          '**Part 1 — Smith’s Naturalist/Rationalist Reduction (`2007`)**: Reconstruct Smith’s solution to *The Moral Problem* triad (`Advice Model + Rational Convergence`), noting how it offers a **naturalistic/analytic reduction** while facing **Bernard Williams’s Convergence Doubt** (`collapse into Relativism if ideal desires diverge`).',
          '**Part 2 — Audi’s Non-Reductive Explanatory Defense (`2023`)**: Explain **Harman’s explanatory challenge**, then reconstruct **Audi’s Explanatory Pluralism** (`rational, intentional, and grounded normative explanations`), evaluating the naturalist **Causal Exclusion / Epiphenomenalism** reply (`Cornell Naturalism`).',
          '**Part 3 — Frontier Alternatives (`Foot, McDowell, Horwich`)**: Show how **Philippa Foot’s** hypothetical imperatives test categorical objectivity, **John McDowell’s** secondary-quality realism resists reduction, and **Paul Horwich’s** deflationism (`with Foster & Schroeder`) reframes realism vs. creeping minimalism.',
          '**Capstone Verdict**: Weigh reductive rational-convergence realism against grounded non-reductive explanatory pluralism.',
        ],
        modelAnswer:
          '**1. Introduction: The Twin Challenges Facing Moral Realism**\nAcross **DSE 35**, Moral Realism confronts two overarching tests formulated by anti-realists in Units 1 and 2. First, the **objectivity–motivation test** (`Hume, Blackburn, Mackie`): if moral facts are objective external truths, how do they reliably move rational agents without violating Humean psychology or invoking Mackie’s queer *“magnetic”* prescriptivity? Second, the **reduction–explanation test** (`Harman, Moore, Antony & Garcia`): must objective moral facts reduce to natural empirical properties (`Smith, Cornell Naturalism`), or can non-reductive moral facts play genuine explanatory roles against **Gilbert Harman’s** scientific challenge (`Audi 2023`)?\n\n**2. Michael Smith (2007): Objectivity via Dispositional Rational Convergence**\nIn *"Realism"* (`pp. 63–68`), **Michael Smith** answers the objectivity–motivation challenge while embracing **analytic/dispositional reduction**. Confronting *The Moral Problem* triad (`Objectivity + Motivational Internalism + Humean Belief-Desire Psychology`), Smith analyzes moral rightness as a **dispositional fact about idealized rational convergence**: `A` is right iff **all fully informed, logically coherent agents would converge in desiring their actual non-ideal selves to do `A`** (`the Advice Model`). This reconciles realism with Humeanism cleanly: moral judgments express cognitive beliefs (`Objectivity`), yet rational coherence disposes non-depressed agents to match desires to ideal advice (`Internalism`) without collapsing beliefs into desires (`Humeanism`).\n\nYet Smith’s reduction carries a crucial vulnerability: **the Convergence Doubt**. What guarantees that two maximally informed, coherent agents starting from sharply different basic temperaments—say, a compassionate humanitarian and a cool rational egoist—*must* converge on identical desires? If ideal desires diverge, Smith’s dispositional analysis slides back toward **Harman’s Moral Relativism**; if convergence holds only because substantive moral constraints were built into “rationality,” the naturalistic reduction risks circularity.\n\n**3. Robert Audi (2023): Explanatory Pluralism Against Harman’s Challenge**\nWhere Smith pursues dispositional reduction, **Robert Audi** (`2023, pp. 456–474`) mounts a powerful **non-reductive realist** defense against **Gilbert Harman’s Explanatory Test** (`“Moral facts don’t help explain observations—only our psychological upbringing does”`). Audi exposes Harman’s hidden **scientistic bias**: restricting legitimate explanation exclusively to physical efficient causation ignores how **rational, intentional, and normative explanations** work across logic, mathematics, and human agency. When a whistle-blower risks her career because a policy is unjust, the **grounded moral fact of injustice**—tightly dependent on natural facts of cruelty or deception, yet not identical to bare physics—genuinely explains her rational deliberation, action, and institutional critique (**Explanatory Pluralism**). Coupled with reflective **epistemic intuitionism** (`self-evident prima facie moral principles`), Audi shields Moral Realism from Mackie’s charge of mystical intuition without sacrificing irreducible normativity—though **Cornell Naturalists (`Antony & Garcia 2023`)** still press the **causal-exclusion worry** (`whether non-reductive properties remain causally redundant beneath their natural bases`).\n\n**4. Mapping the Surrounding Frontiers: Foot, McDowell, and Horwich**\nThe course’s Suggested Readings sharpen Unit 4’s remaining fault lines:\n- **Philippa Foot (2007)** challenges Kantian categorical objectivity directly in *"Morality as a System of Hypothetical Imperatives,"* arguing moral rules exert genuine reason-giving force only conditionally on agents’ caring ends (`echoing Hume and Harman against Smith’s universalism`).\n- **John McDowell (2007)** (*"Values and Secondary Qualities"*) models objective values on **colors (`response-dependent worldliness`)**, showing against Mackie that values need not be independent of human sensibilities to be objective—and against physical reduction that values are visible only from within an educated moral sensibility.\n- **Paul Horwich (2023)** (*"Deflationary Metaethics"*) applies semantic truth-deflationism (`“‘P’ is true ↔ P”`) to dissolve heavy metaphysical battles altogether, prompting **Foster & Schroeder (2023)** to warn that careless deflationism blurs **Blackburn’s Quasi-Realism** indistinguishably into **Moral Realism** (*Creeping Minimalism*).\n\n**5. Capstone Verdict**\nComparing the architecture of DSE 35, neither naive physical reduction nor bare non-cognitive emotivism captures moral life whole. **Smith’s** Advice Model brilliantly reconciles Humean psychology with rational objectivity where convergence holds, while **Audi’s (2023) Explanatory Pluralism** decisively breaks Harman’s physicalist monopoly—demonstrating that moral facts, grounded in natural human realities yet irreducible in their normative authority, remain philosophically indispensable to understanding human reason and action.',
        simpleAnswerHi:
          'Units 1 और 2 में Hume, Mackie और Harman ने Moral Realism के सामने दो बड़ी परीक्षाएं रखीं: नैतिक तथ्य हमें प्रेरित कैसे करते हैं (objectivity–motivation) और वे दुनिया की व्याख्या में जरूरी कैसे हैं (Harman’s test)। Unit 4 में **Michael Smith (2007)** अपने dispositional **Advice Model** के जरिए Humean मनोविज्ञान के भीतर ही नैतिक वस्तुनिष्ठता और प्रेरणा को जोड़ते हैं, हालांकि Williams जैसे आलोचक पूछते हैं कि क्या सारे तार्किक लोग वाकई एक ही बात पर सहमत होंगे। दूसरी ओर **Robert Audi (2023)** **Explanatory Pluralism** के जरिए Harman को जवाब देते हैं कि वैध व्याख्या सिर्फ भौतिक धक्का-मुक्की नहीं बल्कि तार्किक और नैतिक कारणों को भी मानती है। इसी कैनवास पर **Philippa Foot** नैतिकता को hypothetical imperatives मानती हैं, **John McDowell** मूल्यों को रंगों जैसी वास्तविक secondary qualities कहते हैं, और **Paul Horwich** truth-deflationism से इस भारी तात्विक विवाद को हल्का करते हैं।',
        examinerNote:
          'First-class comprehensive essays weave Unit 1–2 anti-realist challenges directly into Unit 4, accurately distinguish **Smith’s dispositional reduction (`Advice Model`)** from **Audi’s non-reductive Explanatory Pluralism**, and integrate **Foot, McDowell, and Horwich** seamlessly.',
        sourceAnchor: 'Full DSE 35 Synthesis: Hume, Ayer, Blackburn, Mackie, Harman, Moore, Antony & Garcia (2023), Smith (2007), Audi (2023), Foot, McDowell, Horwich',
      },
    ],
  },
};

export default suite;
