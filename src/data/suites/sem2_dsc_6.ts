import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dsc_6',
  code: 'DSC 6',
  semester: 2,
  title: 'Ethics',
  guideWords: 'ARETĒ — DUTY — NIṢKĀMA',
  orientation: {
    simpleOverview:
      'Suppose you find a wallet stuffed with cash on an empty street. Should you return it because an honest person naturally does so, because lying or stealing breaks a universal duty, or because returning it prevents someone else’s misery? Philosophical ethics steps back from social customs to ask what truly makes an action right or a human life admirable. This course begins with two classic Western frameworks: Aristotle’s focus on building good character for human flourishing and Kant’s focus on moral duty and self-chosen reason. Next, it tests utilitarianism, the idea that rightness means maximizing overall happiness, along with sharp objections about personal integrity. In Unit 3, Nietzsche and feminist care ethicist Annette Baier challenge cold, abstract moral rules altogether. Finally, Unit 4 brings Indian traditions into the conversation—Buddhist loving-kindness, Jain non-harm, and the Bhagavad Gītā’s call to act wholeheartedly without selfish attachment.',
    simpleOverviewHi:
      'मान लीजिए सुनसान सड़क पर आपको नोटों से भरा एक बटुआ मिलता है। क्या आपको उसे इसलिए लौटाना चाहिए कि एक ईमानदार इंसान की आदत ही ऐसी होती है, या इसलिए कि चोरी न करना एक सार्वभौम कर्तव्य है, या फिर इसलिए कि लौटाने से किसी दूसरे का बड़ा दुख टलेगा? **Ethics** सामाजिक रीति-रिवाज़ों से ऊपर उठकर यही पूछती है कि किसी काम को सही और जीवन को बेहतर क्या बनाता है। इस course में हम पहले **Aristotle** (अच्छे चरित्र और *Eudaimonia*) और **Kant** (नैतिक कर्तव्य और *Autonomy*) को पढ़ते हैं; फिर **Utilitarianism** में **J. S. Mill** और **Bernard Williams** की बहस देखते हैं; तीसरे unit में **Nietzsche** और **Annette Baier** आम नैतिक नियमों को चुनौती देते हैं; और अंत में **Indian Ethics** (बौद्ध *Mettā*, जैन *Ahiṃsā*, और *Bhagavad Gītā* का *Niṣkāma Karma*) का गहरा दर्शन समझते हैं।',
    whatIsIt:
      'Philosophical Ethics is the rigorous inquiry into the rational foundations, criteria, and lived practice of moral value—asking not merely what societies happen to praise or forbid, but *what actually makes an action right or wrong, a character admirable or corrupt, and a human life genuinely worth living*. Across classical and modern traditions, philosophers locate moral authority in dramatically different anchors: **cultivated excellence of character (*aretē*)** aiming at human flourishing (*eudaimonia*) in Aristotle; **pure practical reason’s self-legislated moral law** (*Autonomie*) in Kant; **impartial maximization of qualitative happiness** in J. S. Mill; and **non-attached duty, harmlessness, and boundless goodwill** (*niṣkāma karma*, *ahiṃsā*, *mettā*) in Indian ethics. Yet ethics also turns fiercely self-critical: Bernard Williams challenges whether impersonal consequentialism destroys personal integrity, Friedrich Nietzsche unmasks universalist morality as a symptom of herd-fear, and Annette Baier exposes how justice-only theories overlook human vulnerability, care, and trust.',
    whyItMatters:
      'Every practical conflict—whether to break a promise to prevent greater harm, whether loyalty to loved ones outweighs impartial calculation, whether suffering diminishes or deepens human greatness, and how to act in the world without spiritual bondage—turns on which ethical architecture you adopt. Studying primary texts rather than textbook caricatures reveals why seemingly familiar slogans ("Golden Mean," "Categorical Imperative," "Greatest Happiness," "Niṣkāma Karma") hide subtle, decisive mechanisms. Mastering these distinctions equips you to diagnose hidden assumptions in contemporary debates over rights, care, moral luck, agency, and spiritual liberation.',
    unitArc:
      '**Unit 1** (*Virtue Ethics and Deontology*) establishes the classical Western opposition between teleological character ethics and pure deontology: Aristotle’s *Nicomachean Ethics* (`1094a–1096a10`, `1097a15–1100a10`, `1102a–1109b28`) anchors *eudaimonia* in the rational Function (*ergon*) Argument and habituated excellence (*hexis* hitting a mean *mesotēs*), whereas Kant’s *Critique of Practical Reason* (Preface, Intro, Analytic Ch. 2, Dialectic Ch. 2 §§I–VI) reverses the priority of good over law (*Methodenparadox*), grounding duty in the *Faktum der Vernunft* and Autonomy while reconciling virtue with proportionate happiness through the Highest Good and its practical postulates. **Unit 2** (*Utilitarianism*) turns to consequentialism: J. S. Mill (*Utilitarianism* Ch. 2–3) refines Benthamite calculus into qualitative hedonism judged by competent judges and stabilized by secondary rules and social sanctions, while Bernard Williams (*Morality* Ch. 11) dismantles impersonal consequentialism for flattening value commensurability, erasing moral remainder, and threatening personal integrity via negative responsibility. **Unit 3** (*Critiques of Standard Normative Theories*) widens the assault on standard Enlightenment ethics: Friedrich Nietzsche (*Beyond Good and Evil* Parts 5 & 7) conducts a natural history of morals exposing European *Heerdenthier-Moral*, utilitarian pain-avoidance, and Kantian obedience while calling for rank-order (*Rangordnung*), the discipline of suffering, and intellectual honesty (*Redlichkeit*); Annette Baier (*The Need for More than Justice*) critiques Kantian and Rawlsian contract-justice from a feminist care perspective, arguing that human dependency and vulnerability require integrating justice with care through appropriate trust. **Unit 4** (*Indian Ethics*) shifts to traditions where moral discipline transforms consciousness itself: the *Karaṇīya Mettā Sutta* (Khp 9 / Sn 1.8) cultivates boundless loving-kindness (*mettā*) as gateway to the four *Brahmavihāras*; Umāsvāti’s *Tattvārtha Sūtra* (Ch. 6) dissects karmic influx (*āsrava*) through *yoga* and passions (*kaṣāya*) to ground *ahiṃsā* and the *vratas*; and the *Bhagavad Gītā* with Śaṅkarācārya’s *Bhāṣya* (`2.20`, `2.47–50`, `5.7–12`) unites the immortal *Ātman* with selfless *karma-yoga* (*samatva*, *brahmaṇy ādhāya karmāṇi*) to attain mental purity (*sattva-śuddhi*) and steadfast peace.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Moral Vocabulary & Core Frameworks',
        competency:
          'Grasp core concepts (*eudaimonia*, *mesotēs*, *autonomy*, qualitative utility, herd morality, care vs. justice, *Brahmavihāra*, *āsrava*, *niṣkāma karma*) without reducing them to pop-ethics clichés.',
        diagnosticCheck:
          'Can you explain why Aristotle’s mean is NOT mere moderation, why Kant’s moral law precedes "the good," and why Mill distinguishes quality from quantity of pleasure?',
      },
      {
        tier: 'Intermediate',
        focus: 'Textual Arguments & Internal Mechanics',
        competency:
          'Trace exact primary-text arguments: Aristotle’s *ergon* argument and craft/virtue conditions, Kant’s *Typik* and Antinomy, Mill’s competent judges and sanctions, Nietzsche’s *Redlichkeit*, Baier’s four justice blind spots, and Umāsvāti’s *sāmparāyika* vs. *īryāpatha* influx.',
        diagnosticCheck:
          'Can you distinguish Mill’s rule of action from motive of action, and explain how *kaṣāya* (passion) separates binding from non-binding karmic influx in *Tattvārtha Sūtra* 6.4?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Tradition Polemics & Structural Critiques',
        competency:
          'Reconstruct rigorous philosophical confrontations: Kant’s *Methodenparadox* against teleological/empiricist ethics, Williams’s integrity and negative-responsibility attack on consequentialism, Baier’s synthesis of justice and care via trust, and Śaṅkara’s stratification of *tattvavit* (`5.8–9`) vs. *karma-yogin* (`5.10–12`).',
        diagnosticCheck:
          'Can you defend Williams’s integrity objection against the charge of egoism, and show why Baier titles her essay "The Need for *More than* Justice" rather than "Against Justice"?',
      },
      {
        tier: 'Expert',
        focus: 'Commentarial Nuances, Edge Cases & Exam Trap Shields',
        competency:
          'Master granular textual distinctions: *ratio essendi* vs. *ratio cognoscendi* (`Ak. 5:4n`), *supremum* vs. *consummatum* Highest Good without theological heteronomy, exact locus of *Herren-/Sklaven-Moral* (`BGE §260`) vs. Parts 5 & 7, *sthitaprajña* context (`BG 2.54–72`) vs. `2.47–50`, and Śaṅkara’s anti-*samuccaya* reading of `ātma-śuddhaye` (`5.11`).',
        diagnosticCheck:
          'Can you explain why Kant’s postulates do not reintroduce heteronomous reward-ethics, and why Śaṅkara interprets *kevalair indriyair* (`BG 5.11`) as "devoid of ego-ownership" rather than "isolated senses"?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: VIRTUE ETHICS AND DEONTOLOGY
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Virtue Ethics and Deontology',
      whatThisUnitCovers:
        'Unit 1 pairs the two towering paradigms of Western normative theory through primary texts. Part A examines Aristotle’s *Nicomachean Ethics* (W. D. Ross trans., revised Ackrill & Urmson: `1094a–1096a10`, `1097a15–1100a10`, `1102a–1109b28`), tracing the hierarchy of ends, political science as architectonic, the Function (*ergon*) Argument for *eudaimonia*, the soul’s division, moral habituation (*ethos*), the craft–virtue distinction, and virtue as a *hexis* lying in a mean relative to us (*meson pros hēmas*). Part B turns to Immanuel Kant’s *Critique of Practical Reason* (Mary J. Gregor ed.: Preface, Introduction, Analytic Ch. 2, Dialectic Ch. 2 §§I–VI), covering freedom as *Schlussstein*, the *ratio essendi* / *ratio cognoscendi* thesis, the *Methodenparadox*, the Categories of Freedom, the *Typik* of judgment, the Antinomy of Practical Reason, and the Postulates of Immortality and God securing the Highest Good.',
      simpleIntro:
        'When we admire someone, do we praise their steady character or their strict obedience to moral rules? This unit pairs two giants who answer differently. Aristotle starts from a simple question: what is a good human life? Just as a good knife cuts well, a good human lives by exercising reason and building balanced habits until courage and generosity feel second nature—achieving eudaimonia, or deep flourishing. Immanuel Kant turns the spotlight inward to moral duty. For him, true morality cannot depend on luck, rewards, or passing moods; it rests on autonomy, our rational power to give ourselves a moral law valid for everyone, even when doing the right thing feels hard.',
      simpleIntroHi:
        'जब हम किसी की तारीफ करते हैं, तो क्या हम उसके सधे हुए अच्छे चरित्र की तारीफ करते हैं या नियमों के पक्के पालन की? इस unit में दो बड़े विचारक अलग-अलग जवाब देते हैं। **Aristotle** एक सीधे सवाल से शुरू करते हैं: एक अच्छा मानवीय जीवन क्या है? जैसे अच्छा चाकू ठीक से काटता है, वैसे ही अच्छा इंसान बुद्धि और संतुलित आदतों के ज़रिए साहस और उदारता को अपना स्वभाव बनाकर **Eudaimonia** (गहरी सार्थकता/flourishing) पाता है। वहीं **Immanuel Kant** कर्तव्य पर ज़ोर देते हैं: असली नैतिकता नसीब, इनाम या मूड पर नहीं, बल्कि **Autonomy**—यानी खुद को एक सार्वभौम नैतिक नियम देने की तार्किक आज़ादी—पर टिकी होती है।',
      readingGuides: [
        {
          citation: 'Aristotle, Nicomachean Ethics (Books I & II selections, trans. W. D. Ross)',
          simpleTakeaway:
            'Aristotle argues that every human activity aims at some good, and the ultimate goal is eudaimonia—a deeply fulfilled, flourishing life, not just a fleeting good mood. Just as you learn to play guitar by practicing daily, you become brave or fair by repeatedly choosing the balanced middle path between cowardice and recklessness until good character becomes a settled habit.',
          deepInsight:
            'Aristotle’s ergon (function) argument grounds flourishing in rational activity of the soul in accordance with virtue (aretē). Moral virtue is a hexis (stable disposition) formed through ethos (habituation) and guided by practical wisdom to hit the mesotēs—the mean relative to our situation, not an arithmetical midpoint—bridging natural temperament and reasoned choice.',
          simpleTakeawayHi:
            'Aristotle कहते हैं कि हर मानवीय काम का कोई लक्ष्य होता है, और सबसे ऊँचा लक्ष्य **Eudaimonia** है—यानी एक पूरी तरह खिलता हुआ सार्थक जीवन, न कि बस पल भर की खुशी। जैसे रोज़ अभ्यास से कोई अच्छा गिटार बजाना सीखता है, वैसे ही बार-बार कायरता और लापरवाही के बीच का संतुलित रास्ता चुनकर हम साहसी और न्यायप्रिय चरित्र बनाते हैं।',
          deepInsightHi:
            'Aristotle का **ergon** (function) argument मानवीय सार्थकता को सद्गुण (**aretē**) के अनुसार आत्मा की विवेकपूर्ण सक्रियता में स्थापित करता है। नैतिक गुण कोई जन्मजात भाव नहीं बल्कि अभ्यास (**ethos**) से बना एक स्थिर स्वभाव (**hexis**) है, जो व्यावहारिक बुद्धि की मदद से स्थिति के अनुसार सही मध्य बिंदु (**mesotēs**) पकड़ता है।',
        },
        {
          citation: 'Immanuel Kant, Critique of Practical Reason (Preface, Analytic Ch. 2, Dialectic Ch. 2 §§I–VI, trans. Mary J. Gregor)',
          simpleTakeaway:
            'Kant insists that morality is about doing your duty out of pure respect for reason, never just chasing happiness. Imagine returning borrowed money not to avoid a lawsuit, but simply because breaking promises could never work as a universal rule. Yet Kant also shows that moral striving still needs hope that virtue and happiness can eventually align.',
          deepInsight:
            'Kant’s Methodenparadox reverses standard ethics: the concept of the good is derived from the moral law, not vice versa. Through the Typik of pure practical judgment, the law of nature acts as a model for testing maxims. In the Dialectic, the Antinomy of Practical Reason—how virtue produces the Highest Good—prompts the postulates of freedom, immortality, and God.',
          simpleTakeawayHi:
            'Kant ज़ोर देते हैं कि नैतिकता केवल सुख के पीछे भागने का नाम नहीं, बल्कि तर्क के प्रति सम्मान से अपना कर्तव्य निभाना है। उधार पैसे मुकदमे के डर से नहीं, बल्कि इसलिए लौटाने चाहिए क्योंकि वादा तोड़ना कभी सबका नियम नहीं बन सकता। फिर भी Kant दिखाते हैं कि नैतिक संघर्ष को यह उम्मीद चाहिए कि सद्गुण और सुख अंत में मेल खा सकें।',
          deepInsightHi:
            'Kant का **Methodenparadox** पुरानी नैतिकता को उलट देता है: ’अच्छा क्या है’ यह नैतिक नियम से तय होता है, न कि पहले कोई अच्छा लक्ष्य चुनकर नियम बनाया जाता है। **Typik** के ज़रिए प्रकृति का नियम कसौटी बनता है, और *Dialectic* में **Highest Good** की समस्या हमें स्वतंत्रता, अमरता और ईश्वर को व्यावहारिक आधार (**postulates**) के रूप में मानने की ओर ले जाती है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Aristotle on Eudaimonia and the Function (Ergon) Argument',
          tier: 'Basic',
          simpleBasicsHi:
            'Aristotle के लिए **Eudaimonia** का मतलब केवल मज़ा या अस्थायी खुशमिज़ाजी नहीं, बल्कि एक संपूर्ण और सार्थक मानवीय जीवन (*human flourishing*) है। इसे समझने के लिए वे **Function (Ergon) Argument** देते हैं: हर चीज़ का एक खास काम होता है (जैसे आँख का देखना); इंसान का खास काम उसकी **तार्किक बुद्धि** से काम लेना है। इसलिए बुद्धि के साथ सद्गुण (**Aretē**) से भरा सक्रिय जीवन जीना ही *Eudaimonia* है।',
          simpleDeepHi:
            'Aristotle बताते हैं कि अगर हर चीज़ किसी दूसरी चीज़ के लिए ही चुनी जाए (पैसा आराम के लिए, आराम स्टेटस के लिए), तो इच्छाओं का अंत नहीं होगा। इसलिए *Eudaimonia* सबसे पूर्ण (*teleion*) और आत्मनिर्भर (*autarkes*) अंतिम लक्ष्य है—जो केवल आनंद, मान-सम्मान या धन से नहीं, बल्कि पूरे जीवनकाल में विवेकपूर्ण कर्मों से प्राप्त होता है।',
          layer1_whatIsIt:
            '*Eudaimonia* (traditionally rendered "happiness" or, more accurately, **human flourishing / living well and doing well**, *eu zēn kai eu prattein*) is for Aristotle the ultimate, self-sufficient end of all human action (*NE* I.4, I.7). Through the **Function (*ergon*) Argument**, Aristotle defines *eudaimonia* not as a passive feeling or fleeting mood, but as **an activity of soul in accordance with virtue (*psychēs energeia kat’ aretēn*)**, and if there are multiple virtues, in accordance with the best and most complete, across a complete life (`1098a16–20`).',
          layer2_whyItMattersAndAnalogy:
            'If every aim were chosen solely for something else—money for security, security for leisure, leisure for status—human desire would be futile and infinite (`1094a18–22`). Think of an orchestra: violinists tune strings so the section blends, the section plays to realize the score, and the conductor’s art (*politikē* in the city) coordinates every craft toward one overarching performance. Without a concrete definition of what counts as a human being functioning well, "happiness" collapses into whatever transient thrill a person happens to crave at the moment.',
          layer3_deepMechanism:
            'Aristotle builds his account across three textual stages in Book I: **(1) Architectonic Ends & Method (`1094a1–1095a13`):** Every craft, inquiry, action, and choice aims at some good; subordinate crafts (bridle-making) serve master crafts (horsemanship, strategy), culminating in **politics (*politikē*)** as the architectonic science (`1094a26–b11`). Yet ethics cannot demand mathematical demonstration (*akribeia*); its truths hold "for the most part" (*hōs epi to poly*), and the student must already possess decent character (`1095a2–11`). **(2) Eliminating Rival Lives (`1095b14–1096a10`):** In Ch. 5, Aristotle rejects the **life of enjoyment (*apolaustikos bios*)** as slavish and fit for grazing beasts; the **political life aiming at honor (*timē*)** as superficial, since honor depends on who confers it rather than the agent and is sought to confirm one’s own *aretē*; **mere virtue (*aretē*)** as incomplete, since a virtuous person might sleep through life or endure extreme misfortune; and **money-making (*chrēmatistēs*)** as pursued under compulsion for merely instrumental wealth (*chrēsimon*). **(3) Completeness, Self-Sufficiency, and the *Ergon* Argument (`1097a15–1100a10`):** *Eudaimonia* satisfies two formal tests: it is **most complete (*teleiotaton*)**—always chosen for itself and never for another—and **self-sufficient (*autarkes*)**, making life lacking in nothing for a naturally political being (*physei politikon*, including family, friends, and fellow citizens, `1097b8–11`). To specify *what* this life consists in, Ch. 7 asks whether humans, like a flute-player, sculptor, or eye/hand/foot, possess a characteristic *ergon* (`1097b22–33`). Nutrition and growth are shared with plants; sense-perception is shared with horses and oxen (`1097b33–1098a3`). What remains uniquely human is an **active life of the element that has a rational principle (*praktikē tis tou logon echontos*)**—both obeying reason and actively exercising reason (`1098a3–8`). Since a good harpist’s *ergon* differs from a harpist’s *ergon* by excellence (*kat’ aretēn*), the human good is *psychēs energeia kat’ aretēn* in a complete life (*en biō teleiō*, "one swallow does not make a summer," `1098a16–20`). Ch. 8–10 confirm that *eudaimonia* is active use (*energeia*), not dormant *hexis* (like the strongest spectator rather than the Olympic victor, `1099a3–5`), requires external goods (*ektos agatha*—friends, wealth, power) as instruments (*organa*, `1099a31–b8`), and raises Solon’s puzzle on fortune across a lifetime (`1100a10`).',
          layer4_dialecticalObjections:
            'A modern anti-essentialist or Kantian critic objects that inferring human moral good from a biological or teleological "function" (*ergon*) illegitimately treats humans like tools (flutes or knives) designed for a fixed role, and ignores that rationality can also be used ingeniously for cruelty. Aristotle’s reply operates internally to *NE* I.7 and I.13: *ergon* does not mean "instrumental utility for an external master"; it means the distinctive organizing activity (*energeia*) that constitutes flourishing for a creature of a given form of life. Because rational activity *kat’ aretēn* (guided by *phronēsis* and character excellence) defines excellence *of* reason itself, instrumental cunning (*deinotēs* divorced from virtue) is defective functioning, not fulfilled human *ergon*. Contrast Kant directly: whereas Aristotle locates morality inside fulfilling our rational *telos* toward *eudaimonia*, Kant (*KpV* `Ak. 5:62–64`) rejects grounding the moral law in any antecedent concept of human perfection or happiness.',
          layer5_expertFrontierAndTrap:
            'Watch three critical syllabus-boundary and conceptual traps: **(1)** Notice the DU syllabus jumps from `1096a10` to `1097a15`, intentionally skipping Ch. 6 (`1096a11–1097a14`) on Plato’s Form of the Good, and stops at `1100a10` (right as Solon’s dictum opens Ch. 10). **(2)** *Autarkes* (self-sufficient) in `1097b8–11` explicitly does **NOT** mean solitary hermit independence: humans are *physei politikon*, so *eudaimonia* includes parents, children, spouse, friends, and fellow-citizens! **(3)** *Eudaimonia* is *energeia* (activity), NOT a static possession (*hexis*)—you cannot win the Olympic wreath merely by sitting in the stands possessing muscle, nor be called flourishing while permanently asleep (`1095b31–1096a2`, `1099a3–5`).',
          primarySource: 'Aristotle, Nicomachean Ethics (Ross/Ackrill/Urmson), 1094a–1096a10, 1097a15–1100a10',
          recallAnchor: 'Ends → Politikē → Reject Pleasure/Honor/Wealth → Teleion & Autarkes → Ergon = rational soul active kat’ aretēn in a complete life.',
        },
        {
          id: 'u1_c2',
          name: 'Moral Virtue as Hexis, Habituation (Ethos), and the Mean Relative to Us (Mesotēs)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '*Nicomachean Ethics* Book II में Aristotle समझाते हैं कि सिर्फ किताबें पढ़कर कोई तैराक या अच्छा इंसान नहीं बनता—अच्छे काम बार-बार करने (**Habituation / Ethos**) से नैतिक गुण (**Hexis**) हमारी आदत और चरित्र बन जाते हैं। साथ ही हर सद्गुण दो अतियों के बीच का संतुलन (**Mean / Mesotēs**) होता है: जैसे साहस, कायरता (कमी) और दुस्साहस (ज़्यादती) के बीच का रास्ता है।',
          simpleDeepHi:
            'ध्यान देने की बात है कि यह **Mesotēs** कोई गणित का फिक्स बीच का नंबर नहीं, बल्कि *हमारी स्थिति के सापेक्ष* (**relative to us**) होता है—जिसे एक व्यावहारिक बुद्धि वाला इंसान (**Phronimos**) तय करता है। साथ ही अच्छा काम करने के लिए कर्ता को पूरी समझ, उसी अच्छे काम के लिए खुद की पसंद, और अडिग स्वभाव के साथ काम करना चाहिए; और हत्या, चोरी या ईर्ष्या जैसी चीज़ों में कोई संतुलन या ’मध्य’ नहीं होता।',
          layer1_whatIsIt:
            'In *Nicomachean Ethics* Book II (`1103a14–1109b28`), Aristotle defines moral virtue (*ēthikē aretē*) as **"a state of character concerned with choice, lying in a mean, i.e., the mean relative to us, this being determined by a rational principle (*logos*), and by that principle by which the person of practical wisdom (*phronimos*) would determine it"** (`1106b36–1107a2`: *hexis prohairetikē, en mesotēti ousa tē pros hēmas*).',
          layer2_whyItMattersAndAnalogy:
            'Knowledge alone does not make an athlete or a courageous person; reading books on swimming never keeps you afloat. Just as builders become builders by building and harpists by playing the harp, we become just by doing just acts (`1103a32–b2`). Crucially, finding the mean is NOT splitting the difference mechanically like dividing 10 by 2 to get 5. If 10 pounds of food is too much and 2 pounds is too little, the arithmetic mean is 6 pounds—yet a trainer prescribes far more for Milo the Olympic wrestler than for a beginner (`1106a36–b7`). Moral excellence calibrates feeling and action precisely to the right person, amount, time, motive, and manner (`1106b21–23`).',
          layer3_deepMechanism:
            'Aristotle develops moral virtue in five tight doctrinal steps across `1102a–1109b28`: **(1) Psychological Architecture (`1102a5–1103a10`):** The non-rational soul splits into a nutritive part (no share in human virtue) and an appetitive/desiderative part (*epithymētikon / orektikon*) that can *listen to and obey* reason (as a child obeys a father, unlike the *akratēs* whose impulses rebel). Hence **intellectual virtues** (*sophia, synesis, phronēsis*) grow via teaching (*didaskalia*), while **moral virtues** (*ēthikai*) grow via **habit (*ethos*, `1103a14–26`)**. Neither innate by nature (*physei*—stones never learn to fall upward) nor contrary to nature, we have natural capacity (*dynamis*) perfected by habituation (`1103a19–26`). **(2) Pleasure/Pain Test & Craft-Virtue Puzzle (`1104b3–1105b18`):** Pleasure and pain serve as the sign (*sēmeion*) of formed character: the temperate person *delights* in abstaining, whereas the continent person feels pain (`1104b3–8`). Solving the puzzle "how can we do just acts to become just unless we already are just?", Ch. 4 distinguishes *technē* (whose product carries goodness in itself) from virtuous *praxis*, which requires three agent-conditions (`1105a28–33`): (i) knowing what one is doing (*eidōs*), (ii) choosing the acts and choosing them **for their own sake** (*prohairoumenos di’ auta*), and (iii) acting from a **firm and unchangeable character** (*bebaiōs kai ametakinētōs*). **(3) Genus by Elimination (`1105b19–1106a13`):** Of the three things in the soul—passions (*pathē*), capacities (*dynameis*), and states of character (*hexeis*)—virtue is not a passion (we are not praised/blamed for bare anger/fear, which arise without choice *aprohairetōs* and "move" us) nor a capacity (nature gives capacities, and capability brings neither praise nor blame); thus virtue must be a **state of character (*hexis*)**. **(4) Mean *Relative to Us* vs. Un-Meanable Vices (`1106a14–1107a27`):** Distinguished from the arithmetic mean in the object, moral virtue hits *to meson pros hēmas*—lying in a mean **with respect to its essence (*kat’ ousian*)**, yet standing at an **extreme (*akrotēs*) with respect to what is best and right** (`1107a6–8`). Furthermore, some passions and actions admit **no mean whatever** because their very names imply badness: **spite (*epichairekakia*), shamelessness (*anaischyntia*), envy (*phthonos*)**, and **adultery (*moicheia*), theft (*klopē*), murder (*androphonia*)** (`1107a8–17`). **(5) Asymmetry & Practical Navigation (`1108b11–1109b28`):** Extremes oppose each other more than the mean, yet one vice often sits closer to the mean (rashness is nearer courage than cowardice; insensibility nearer temperance than self-indulgence). Because hitting the circle’s center is hard, Ch. 9 gives three rules: avoid the worse extreme (Calypso’s counsel), bend opposite our own natural bent (like straightening warped wood), and stay deeply suspicious of pleasure (`1109a30–b23`, concluding *en tē aisthēsei hē krisis*—decision rests with situational perception).',
          layer4_dialecticalObjections:
            'Critics charge Aristotle’s doctrine of the mean with **circularity and vacuity**: defining virtue via the *mean*, the *mean* via *logos*, and *logos* via whatever the *phronimos* decides seems to say "the good person does what the good person does," offering zero actionable rule for hard dilemmas—unlike Kant’s Categorical Imperative or Mill’s utility calculus. Aristotle anticipates this (`1109b18–23`) and turns the objection back on rule-fetishism: universal formulas cannot capture infinite circumstantial particulars without becoming rigid. Just as medicine relies on clinical judgment (*aisthēsis*) informed by biological expertise rather than a single dosage rule for all patients, moral judgment requires cultivated perceptual sensitivity (*phronēsis*) formed in a good community, alongside firm absolute prohibitions (`1107a9–17`) that block relativist "moderation in murder."',
          layer5_expertFrontierAndTrap:
            'Four lethal exam traps in *NE* Book II: **(1)** NEVER describe the Golden Mean as "moderate compromise" or "50/50 balance": Aristotle explicitly calls virtue an **extreme (*akrotēs*) in excellence** (`1107a6–8`)—sometimes great anger or great generosity is required! **(2)** Remember the explicit list of un-meanable things in `1107a9–17`: there is NO "right time and right person" for *adultery, theft, murder, spite, shamelessness, or envy*. **(3)** Contrast *technē* vs. *virtue* in II.4 (`1105a26–33`): a grammatically correct sentence spoken by luck or someone else’s prompting counts as fine grammar, whereas a just act performed merely by accident or for profit is NOT truly virtuous action without knowledge, choice *di’ auta*, and stable *hexis*. **(4)** Notice *Book II.7* is the famous table of virtues/vices (courage, temperance, liberality, magnificence, *megalopsychia*, mildness, truthfulness, wittiness, friendliness, *nemesis*).',
          primarySource: 'Aristotle, Nicomachean Ethics (Ross/Ackrill/Urmson), 1102a–1109b28',
          recallAnchor: 'Soul (orektikon obeys reason) → Ethos ≠ Nature → 3 Conditions (eidōs/di’ auta/bebaiōs) → Hexis (not pathē/dynameis) → Meson pros hēmas = Akrotēs (no mean for murder/theft/envy).',
        },
        {
          id: 'u1_c3',
          name: 'Kant’s Moral Law, Methodenparadox, Autonomy, and Typik',
          tier: 'Advanced',
          simpleBasicsHi:
            'Kant के पहले हर नैतिक सिद्धांत ने पहले कोई आकर्षक लक्ष्य (जैसे सुख या स्वर्ग) चुना और फिर कहा कि ’इसे पाने के नियम मानो’। Kant अपने **Methodenparadox** में इसे उलट देते हैं: पहले शुद्ध तर्क का **Moral Law** (जो **Autonomy** से आता है, न कि डर या लालच यानी *Heteronomy* से) आता है, और उसी से तय होता है कि अच्छा क्या है। किसी नियम को जाँचने के लिए वे पूछते हैं: क्या यह प्रकृति के एक सार्वभौम कानून जैसा चल सकता है (**Typik**)?',
          simpleDeepHi:
            '*Critique of Practical Reason* में Kant स्पष्ट करते हैं कि नैतिक नियम हमारे भीतर एक अटल तथ्य (**Faktum der Vernunft**) की तरह मौजूद है। यहाँ स्वतंत्रता (**Freedom**) पूरे तंत्र की चाबी (*Schlussstein*) है: स्वतंत्रता नैतिक नियम के अस्तित्व का आधार (*ratio essendi*) है, जबकि नैतिक नियम हमें अपनी स्वतंत्रता को जानने का माध्यम (*ratio cognoscendi*) देता है। *Typik* हमें अनुभववाद और अंध-रहस्यवाद दोनों से बचाता है।',
          layer1_whatIsIt:
            'In the *Critique of Practical Reason* (Preface, Introduction, and Analytic Ch. 2, `Ak. 5:3–16`, `5:57–71`), Kant establishes that pure reason *is* practical by itself—determining the will unconditionally through the **Moral Law** (*Faktum der Vernunft*, autonomy) rather than empirical inclination (heteronomy)—and executes his **Paradox of Method (*Methodenparadox*)**: **moral good (*das Gute*) and evil (*das Böse*) cannot be defined prior to the moral law, but must be derived strictly *after* and *by means of* the moral law** (`Ak. 5:62–65`).',
          layer2_whyItMattersAndAnalogy:
            'Every previous moral philosophy—whether Aristotle’s *eudaimonia*, Epicurean pleasure, Hutcheson’s moral feeling, Wolff’s perfection, or Crusius’s divine command—began by picking an attractive object ("the good") and telling us: "Do whatever achieves this good!" Kant shows why that order is fatal: if you start with an object you desire, the motive tying you to morality can only be empirical pleasure or fear of pain—turning categorical duty into hypothetical prudence (*heteronomy*). Imagine trying to design fair courtroom rules *after* picking which client must win: the rule becomes biased rigging. Only when the pure universal form of law comes first can "the good" genuinely mean *what an autonomous rational will must choose*.',
          layer3_deepMechanism:
            'Follow Kant’s exact architecture across the prescribed sections: **(1) Why "Critique of Practical Reason" (Preface & Intro, `Ak. 5:3–16`):** Unlike the first *Critique* (which critiqued *pure* theoretical reason to curb supersensible overreach), the second *Critique* critiques **empirically conditioned practical reason** so it does not claim to be the sole determining ground of the will (`Ak. 5:15–16`). **Freedom (*Freiheit*)** is the **keystone (*Schlussstein*)** of the entire arch of pure reason (`Ak. 5:3–4`). In the celebrated footnote (`Ak. 5:4n`), Kant solves the circularity worry: **Freedom is the *ratio essendi* (ground of being) of the moral law, while the moral law is the *ratio cognoscendi* (ground of knowing) of freedom**—without the moral law given as a *fact of reason* (*Faktum der Vernunft*, cf. `Ak. 5:6, 5:31`), we could never establish freedom; without freedom, the moral law could not exist in us. **(2) *Wohl/Übel* vs. *Gute/Böse* (`Ak. 5:57–62`):** English/Latin blur "well-being" and "moral good," whereas German separates *das Wohl / das Übel* (empirical agreeableness/disagreeableness, always tied to sensibility/inclination) from *das Gute / das Böse* (moral good/evil, always referred to the **will** determined by reason’s law). **(3) The *Methodenparadox* (`Ak. 5:62–65`):** Defining good before the law forces practical principles to rest on pleasure anticipated from an object, making all material principles empirical and heteronomous (`Ak. 5:64`, referencing Ch. 1’s autonomy/heteronomy theorem). Reversing the method—starting from the formal universal lawfulness of pure practical reason (**Autonomy**)—yields an *a priori* concept of *das Gute* as an object of pure will, followed by the **Categories of Freedom** (`Ak. 5:66`: Quantity, Quality, Relation, Modality). **(4) The *Typik* of Pure Practical Judgment (`Ak. 5:67–71`):** How do we apply a supersensible moral law to concrete actions in the sensible world? Unlike theoretical concepts, the moral law has no sensible intuition and hence **no *schema* of imagination** (`Ak. 5:69`). Instead, pure understanding supplies a **type (*Typus*)**: the **form of lawfulness in general** borrowed from a **law of nature**! *"Ask yourself whether, if the action you propose were to take place by a law of the nature of which you were yourself a part, you could indeed regard it as possible through your will"* (`Ak. 5:69`). This **rationalism of judgment** avoids both **empiricism of practical reason** (reducing good/evil to natural consequences/pleasure) and **mysticism of practical reason** (claiming supersensible intuition of an invisible divine kingdom).',
          layer4_dialecticalObjections:
            'Hegel and later virtue ethicists (echoing Aristotle) object that a purely formal law devoid of an antecedent substantive human good is "empty formalism" incapable of generating concrete duties, and that severing *das Gute* from *das Wohl* alienates morality from natural human fulfillment. Kant answers in two ways within the *Critique*: first, the *Typik* (`Ak. 5:69–70`) bridges pure form to concrete nature—testing maxims (such as universalized deception or indifference) as prospective natural laws yields determinate contradictions without importing selfish desire; second, as the Dialectic (`Ak. 5:110–113`) proves, Kant never excludes happiness (*Wohl*) from the complete *Highest Good*—he insists only that happiness must remain subordinate to virtue as the condition of worthiness to be happy, never acting as morality’s foundational ground.',
          layer5_expertFrontierAndTrap:
            'Memorize three pinpoint exam distinctions: **(1) `Ak. 5:4n` Reversal Trap:** Students frequently invert *ratio essendi* and *ratio cognoscendi*: remember **Freedom = *ratio essendi*** (ontological condition: *if no freedom, no moral law*), while **Moral Law = *ratio cognoscendi*** (epistemic condition: *through consciousness of moral obligation we discover we are free*). **(2) *Schema* vs. *Typus* (`Ak. 5:68–70`):** Never say moral judgment uses a "transcendental schema" (schemas belong to imagination bridging categories to *time* in the first *Critique*); pure practical judgment uses a **Type** (*Typus*), which takes *only the form of universal natural lawfulness* from the understanding without turning sensibility into the determining ground. **(3) Why *Critique of Practical Reason* rather than *Pure* Practical Reason (`Ak. 5:3, 15–16`):** Kant omits "pure" from the title because pure practical reason needs no critique to restrain it—once proven real, it is the supreme rule; rather, *empirically conditioned* practical reason must be criticized for pretending to be sole ruler!',
          primarySource: 'Kant, Critique of Practical Reason (Gregor 1996), Preface, Intro, Analytic Ch. 2 (Ak. 5:3–16, 5:57–71)',
          recallAnchor: 'Freedom = Schlussstein (ratio essendi) ↔ Moral Law (ratio cognoscendi / Faktum) → Methodenparadox (Law before Good) → Typik (Law of Nature as Typus, avoiding empiricism & mysticism).',
        },
        {
          id: 'u1_c4',
          name: 'Highest Good, Antinomy of Practical Reason, and the Postulates (§§I–VI)',
          tier: 'Expert',
          simpleBasicsHi:
            'Kant के *Dialectic* में एक बड़ी पहेली उठती है: नैतिक नियम कहता है कि हमें **Highest Good (*Das höchste Gut*)**—यानी सद्गुण (**Virtue**) और उसके ठीक अनुपात में सुख (**Happiness**)—को बढ़ावा देना चाहिए। लेकिन इस दुनिया में ईमानदार लोग अक्सर दुख झेलते हैं और बेईमान मज़े करते हैं! अगर यह लक्ष्य नामुमकिन लगे, तो क्या नैतिकता बेमानी हो जाएगी (**Antinomy of Practical Reason**)?',
          simpleDeepHi:
            'ग्रीक विचारकों ने सद्गुण और सुख को जबरन एक ही मान लिया था, पर Kant दिखाते हैं कि इनका संबंध कारण-कार्य का है। इस विरोधाभास को वे व्यावहारिक बुद्धि की प्रधानता (**Primacy of Practical Reason**) और तीन **Postulates** से सुलझाते हैं: पूर्ण पवित्रता के अनंत सफर (*progressus in infinitum*) के लिए **Immortality** और सद्गुण के अनुसार सुख के न्यायपूर्ण मेल के लिए **God** का होना नैतिक रूप से आवश्यक मान लिया जाता है—बिना *Autonomy* को नुकसान पहुँचाए।',
          layer1_whatIsIt:
            'In the Dialectic of Pure Practical Reason, Ch. 2 §§I–VI (`Ak. 5:110–134`), Kant confronts a structural tension: the Moral Law commands us to promote the **Highest Good (*das höchste Gut*)**—not merely **virtue** as the *supreme* good (*supremum*), but **virtue combined with happiness in exact proportion to morality** as the *complete* good (*consummatum*, `Ak. 5:110–111`). Because nature’s mechanical laws cannot guarantee that virtue causes happiness, practical reason faces an **Antinomy**, resolved only by postulating **Freedom, Immortality of the Soul, and the Existence of God**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose morality commands you to build a just world, yet the universe behaves like an indifferent stone crushing honest citizens while rewarding cheats. If achieving the goal commanded by duty were demonstrably impossible, the Moral Law itself would look like a noble delusion ("fantastic and directed to empty imaginary ends," `Ak. 5:114`). Think of a navigator ordered to sail to a harbor whose existence physics apparently rules out: unless there is a coherent chart allowing the voyage to be possible, the command collapses into absurdity. Kant’s Dialectic rescues the coherence of moral striving without turning duty into mercenary calculation for heavenly prizes.',
          layer3_deepMechanism:
            'Kant’s Dialectic Ch. 2 unfolds cleanly across opening definitions and Sections I–VI: **(1) Synthetic *Highest Good* (`Ak. 5:110–113`):** Greek schools erred by forcing an *analytic* identity between virtue and happiness: Epicureans collapsed virtue into prudential maxim-following for happiness, while Stoics collapsed happiness into mere self-consciousness of virtue. For Kant, virtue (*Tugend*) and happiness (*Glückseligkeit*) are heterogeneous elements united **synthetically** as cause and effect inside *das höchste Gut* (`consummatum`). **(2) Section I — The Antinomy (`Ak. 5:113–114`):** Either (Thesis 1) desire for happiness must cause maxims of virtue, OR (Thesis 2) maxims of virtue must be the efficient cause of happiness. Yet (1) destroys morality (heteronomy), and (2) seems impossible because natural outcomes follow physical laws indifferent to moral worth. **(3) Section II — Critical Resolution (`Ak. 5:114–119`):** Deploying transcendental idealism, Kant declares Proposition (1) **absolutely false** (*schlechterdings falsch*), whereas Proposition (2) is **only conditionally false**—false *only* if human existence is taken solely as sensible appearance (*phenomenon*), **NOT** false if the virtuous will belongs also to an intelligible world (*noumenon*) mediated by an intelligible moral author of nature! (He also notes *Selbstzufriedenheit*—negative intellectual contentment at needing nothing—is merely an analogue of happiness, not positive happiness.) **(4) Section III — Primacy of Pure Practical Reason (`Ak. 5:119–121`):** When pure practical reason and speculative reason unite, **practical reason holds primacy (*Primat*)**: speculative reason cannot independently prove or disprove immortality or God, so it must accept practical reason’s needed presuppositions once shown consistent with theoretical possibility. **(5) Section IV — Postulate of Immortality (`Ak. 5:122–124`):** Complete conformity of will with the moral law is **holiness (*Heiligkeit*)**, unattainable at any finite moment by a sensible rational being; yet as practically necessary, it can occur only as an **endless progress (*progressus in infinitum*)**, presupposing an infinitely enduring personal existence (**immortality**). **(6) Section V — Postulate of God (`Ak. 5:124–132`):** Because finite moral agents are not the cause of nature, proportionality between moral worth and happiness demands postulating a supreme, omniscient, omnipotent, just, and benevolent moral cause of nature (**God**). Crucially, Kant warns (`Ak. 5:125–129`): duty does **NOT** derive from God’s arbitrary will or fear of punishment (which would destroy autonomy); rather, the Moral Law leads *through* the Highest Good **to religion** (viewing duties as divine commands). **(7) Section VI — Nature of the Postulates (`Ak. 5:132–134`):** Freedom, Immortality, and God are **not theoretical dogmas** (*theoretische Dogmata*) expanding speculative knowledge of supersensible natures; they are **practically necessary presuppositions** (*Postulate der reinen praktischen Vernunft*) giving objective practical reality to speculative reason’s ideas.',
          layer4_dialecticalObjections:
            'Schopenhauer and Nietzsche (`BGE §187`) notoriously mocked Kant’s Dialectic as smuggling Christian heaven and divine reward back through the side door after gloriously ejecting empirical happiness at the front door! Kant explicitly blocks this charge in §§II and V (`Ak. 5:125, 5:128–130`): happiness is **never** the motivating ground (*Bewegungsgrund*) of duty; a rational agent must act strictly from respect for the law (*Achtung fürs Gesetz*). Yet reason itself—as an impartial judge surveying the whole—finds it intolerable that a virtuous being worthy of happiness should permanently suffer without proportionality; hence *promoting* the Highest Good follows from pure duty rather than bribing it. Contrast Aristotle too: Aristotle accepts tragic luck limiting *eudaimonia* within one mortal life (`1100a10`), whereas Kant extends moral completion across an infinite intelligible horizon.',
          layer5_expertFrontierAndTrap:
            'Two decisive expert traps: **(1) *Supremum* vs. *Consummatum* (`Ak. 5:110–111`):** Virtue alone is the **supreme** good (*das oberste*, unconditioned condition), NOT the **complete/whole** good (*das vollendete*, which adds proportionate happiness). Confusing these collapses Kant into Stoicism! **(2) Epistemic Status of Postulates (§VI, `Ak. 5:132–134`):** Postulates give *practical* objective reality ("*that* God and immortality exist as preconditions of our moral task"), **NOT** theoretical cognition of *how* God or an immortal soul is constituted—if an option claims Kant proves God speculatively or bases moral obligation on divine commands, it directly violates `Ak. 5:125–134`.',
          primarySource: 'Kant, Critique of Practical Reason (Gregor 1996), Dialectic Ch. 2 §§I–VI (Ak. 5:110–134)',
          recallAnchor: 'Highest Good (Supremum = Virtue; Consummatum = Virtue + Proportionate Happiness) → Antinomy → Noumenal resolution + Primacy of Practical Reason → Postulates (Freedom, Immortality via progressus in infinitum, God without heteronomy).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'Aristotle’s Function (Ergon) Argument for Eudaimonia',
          proponent: 'Aristotle',
          sourceWork: 'Nicomachean Ethics I.7 (1097b22–1098a20)',
          premises: [
            'P1 (Craft–Organ Analogy): Just as a flute-player, sculptor, carpenter, or eye/hand/foot has a characteristic function (*ergon*) in which its good resides, human beings *qua* human beings have a characteristic *ergon* (rather than being uniquely functionless).',
            'P2 (Elimination of Shared Capacities): Mere living (nutrition and growth) is shared with plants, and sense-perception is shared with all animals (horses, oxen); therefore neither can be the *distinctively human* *ergon*.',
            'P3 (Distinctive Rational Activity): What remains unique to human beings is an active life of the element that has a rational principle (*praktikē tis tou logon echontos*)—both listening to reason and possessing/exercising reason.',
            'P4 (Excellence Specification): Adding "excellence" (*aretē*) to a function specifies performing that function *well* (e.g., a good harpist plays the harp *well*), and the good must span a complete life (*en biō teleiō*).',
          ],
          bridgeRule:
            'By identifying the distinctively human *ergon* through disjunctive elimination and adding *aretē* as the perfection-condition of any *ergon*, flourishing (*eudaimonia*) equates to excellent execution of that rational activity.',
          conclusion:
            'Therefore, the human good (*eudaimonia*) is **activity of soul in accordance with virtue (*psychēs energeia kat’ aretēn*)**, and if there are several virtues, in accordance with the best and most complete, in a complete life (`1098a16–20`).',
          classicObjection:
            'Critics argue (a) species-level natural functions do not entail normative moral ends without an unargued teleology, and (b) humans also do unique *bad* things (like inventing cruelty or nuclear weapons), so uniqueness does not automatically equal goodness.',
          counterReply:
            'Aristotle replies within *NE* I.7 and I.13 that *ergon* refers not to mere statistical uniqueness, but to the **flourishing execution** of our rational nature (*kat’ aretēn*). Vicious cleverness (*deinotēs*) is a corruption of rational activity, whereas practical wisdom (*phronēsis*) and character excellence actualize human capacities coherently across a whole social life.',
          simpleSummaryHi:
            'Aristotle *NE* I.7 में हर शिल्पकार या अंग के खास काम (*ergon*) से तुलना करते हैं: सिर्फ जीवित रहना पौधों में भी है और इंद्रिय-अनुभव जानवरों में भी, इसलिए इंसान का अनोखा *ergon* तर्कशील तत्व का सक्रिय जीवन है, और उसे *excellence* (*aretē*) के साथ जीना ही *eudaimonia* है। आलोचक कहते हैं कि जैविक काम से नैतिक लक्ष्य नहीं निकलता और इंसान अनोखे बुरे काम भी कर सकता है, लेकिन Aristotle का जवाब है कि यहाँ *ergon* का मतलब केवल सांख्यिकीय अनोखापन नहीं बल्कि हमारी तर्क-शक्ति का सबसे बेहतरीन और विकसित उपयोग है।',
        },
        {
          id: 'u1_arg2',
          title: 'Kant’s Practical Postulation of God from the Highest Good',
          proponent: 'Immanuel Kant',
          sourceWork: 'Critique of Practical Reason, Dialectic Ch. 2 §§I–II, V (Ak. 5:113–115, 124–132)',
          premises: [
            'P1 (Duty to Promote the Highest Good): The Moral Law unconditionally commands us to promote the Highest Good (*das höchste Gut* as *consummatum*): moral virtue combined with happiness in exact proportion to morality (`Ak. 5:110–113`).',
            'P2 (Ought Implies Possibility): If the Highest Good were impossible according to practical rules, the Moral Law commanding its promotion would itself be directed toward empty imaginary ends (`Ak. 5:114`).',
            'P3 (Insufficient Natural Causality): Moral agents acting within sensible nature are not the cause of nature as a whole; hence moral dispositions alone have no necessary mechanical power to produce proportionate happiness in the empirical world (`Ak. 5:124–125`).',
            'P4 (Condition of Intelligible Connection): Happiness proportionate to morality can be necessary only if a supreme, omniscient, omnipotent, holy, and just moral cause of nature coordinates natural laws with moral dispositions (`Ak. 5:125`).',
          ],
          bridgeRule:
            'By the Primacy of Pure Practical Reason (`§III`), whatever is a necessary condition of the possibility of a duty commanded by pure practical reason—and uncontradicted by speculative reason—must be practically postulated.',
          conclusion:
            'Therefore, it is **morally necessary to postulate the existence of God** as a practical presupposition enabling the Highest Good (`Ak. 5:125–132`).',
          classicObjection:
            'Critics contend this reintroduces theological heteronomy (bribing moral obedience with divine happiness) and violates the First Critique’s ban on proving God’s existence.',
          counterReply:
            'Kant insists (`Ak. 5:125–134`) that duty is grounded solely in the autonomous Moral Law, never in fear of punishment or hope of divine reward; moreover, a postulate is a **practical presupposition** giving practical objective reality to an Idea of reason—it is **not** a theoretical dogma expanding speculative cognition.',
          simpleSummaryHi:
            'Kant तर्क देते हैं कि नैतिक नियम हमें *Highest Good* (सद्गुण और उसके अनुपात में सुख) को बढ़ावा देने का कर्तव्य देता है, और चूँकि *’ought implies possibility’*, इसलिए यह संभव होना चाहिए। पर सीमित इंसान प्रकृति को नैतिकता के हिसाब से नहीं चला सकता, इसलिए नैतिकता और सुख का न्यायपूर्ण मेल कराने के लिए एक सर्वज्ञ और सर्वशक्तिमान ईश्वर को मानना व्यावहारिक रूप से ज़रूरी (*postulate*) है। आलोचक इसे सुख के लालच वाली *heteronomy* और *First Critique* के नियमों का उल्लंघन बताते हैं, पर Kant स्पष्ट करते हैं कि कर्तव्य की नींव केवल स्वायत्त नैतिक नियम ही है, और यह विश्वास वैज्ञानिक ज्ञान नहीं बल्कि व्यावहारिक तर्क की प्राथमिकता पर टिका है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Eudaimonia',
          transliteration: 'εὐδαιμονία',
          tradition: 'Aristotelian Virtue Ethics',
          literalMeaning: 'Having a good guardian spirit (*eu* + *daimōn*); living/doing well',
          technicalMeaning:
            'The highest, most complete (*teleiotaton*), and self-sufficient (*autarkes*) human good defined in *NE* I.7 (`1098a16–20`) as activity of soul in accordance with virtue (*psychēs energeia kat’ aretēn*) across a complete life.',
          simpleMeaningHi:
            '*NE* I.7 (`1098a16–20`) में बताया गया सबसे ऊँचा, पूर्ण और आत्मनिर्भर मानवीय कल्याण—यानी पूरे जीवन भर सद्गुणों के अनुसार आत्मा की सक्रिय गतिविधि (*psychēs energeia kat’ aretēn*)। यह केवल क्षणिक सुख (*hēdonē*) या सोई हुई क्षमता (*hexis*) से अलग है।',
          contrastTerm: 'Hēdonē (mere pleasure) / Dormant Hexis (unexercised state)',
          sourceAnchor: 'Aristotle, Nicomachean Ethics I.4–7 (1095a–1098a20)',
        },
        {
          term: 'Mesotēs (pros hēmas)',
          transliteration: 'μεσότης πρὸς ἡμᾶς',
          tradition: 'Aristotelian Virtue Ethics',
          literalMeaning: 'Midpoint or mean relative to us',
          technicalMeaning:
            'The situational sweet spot of feeling and action calibrated by *logos* and the *phronimos*, avoiding excess (*hyperbolē*) and deficiency (*elleipsis*); an intermediate in essence (*kat’ ousian*) yet an extreme (*akrotēs*) in excellence (`1107a6–8`).',
          simpleMeaningHi:
            'बुद्धि (*logos*) और विवेकी व्यक्ति (*phronimos*) द्वारा तय किया गया स्थिति के अनुसार भावना व काम का सही संतुलन, जो अति (*excess*) और कमी (*deficiency*) से बचता है—यह स्वरूप में बीच का होने पर भी उत्कृष्टता में शिखर (*akrotēs*) है। यह वस्तु के बीच वाले गणितीय औसत (*arithmetic mean*) से अलग है।',
          contrastTerm: 'To meson tou pragmatos (arithmetic mean in the object)',
          sourceAnchor: 'Aristotle, Nicomachean Ethics II.6 (1106a26–1107a27)',
        },
        {
          term: 'Hexis (prohairetikē)',
          transliteration: 'ἕξις προαιρετική',
          tradition: 'Aristotelian Virtue Ethics',
          literalMeaning: 'Active disposition / state of character concerned with choice',
          technicalMeaning:
            'The genus of moral virtue (*NE* II.5–6), acquired through repeated habituation (*ethos*) rather than nature (*physis*), disposing us well or ill toward passions and deliberate choice (*prohairesis*).',
          simpleMeaningHi:
            'नैतिक सद्गुण का असली रूप (*NE* II.5–6)—बार-बार की आदत (*ethos*) से बना हुआ वह पक्का चरित्र-स्वभाव जो हमें सही भावनाओं और जानबूझकर किए गए चुनाव (*prohairesis*) के लिए तैयार करता है। यह क्षणिक भावना (*pathos*) या जन्मजात क्षमता (*dynamis*) से अलग है।',
          contrastTerm: 'Pathos (passing passion) / Dynamis (raw natural capacity)',
          sourceAnchor: 'Aristotle, Nicomachean Ethics II.5–6 (1105b19–1107a2)',
        },
        {
          term: 'Methodenparadox & Typik',
          transliteration: 'Paradoxon der Methode / Typik der reinen praktischen Urteilskraft',
          tradition: 'Kantian Deontology',
          literalMeaning: 'Paradox of method / Type of pure practical judgment',
          technicalMeaning:
            'Kant’s rule (`Ak. 5:62–65`) that moral good/evil must be derived *after* the moral law (not before it, which causes heteronomy), paired with the *Typik* (`5:67–71`), which uses the universal form of a **law of nature** as the *Typus* for testing concrete maxims.',
          simpleMeaningHi:
            'Kant का नियम (`Ak. 5:62–65`) कि ’अच्छे-बुरे’ का निर्णय नैतिक नियम के *बाद* होना चाहिए, न कि *पहले* (वरना *heteronomy* होगी); साथ ही *Typik* (`5:67–71`) में व्यावहारिक निर्णय के लिए *imagination schema* के बजाय प्रकृति के सार्वभौमिक नियम के रूप का उपयोग किया जाता है।',
          contrastTerm: 'Material Practical Principles / Schema of Imagination',
          sourceAnchor: 'Kant, Critique of Practical Reason, Analytic Ch. 2 (Ak. 5:62–71)',
        },
        {
          term: 'Das höchste Gut (Supremum vs. Consummatum)',
          transliteration: 'Das höchste Gut (oberstes vs. vollendetes)',
          tradition: 'Kantian Deontology',
          literalMeaning: 'The Highest Good (supreme vs. complete/consummate)',
          technicalMeaning:
            'Distinction in *KpV* Dialectic Ch. 2 (`Ak. 5:110–113`) between **virtue alone** as the unconditioned supreme condition (*supremum*) and **virtue combined with proportionate happiness** as the complete/whole good (*consummatum*), grounding the postulates of Immortality and God.',
          simpleMeaningHi:
            '*KpV* Dialectic Ch. 2 (`Ak. 5:110–113`) का अंतर: केवल सद्गुण सर्वोच्च शर्त (*supremum*) है, जबकि सद्गुण और उसके अनुपात में सुख का मेल पूरा और पूर्ण लक्ष्य (*consummatum*) है। यह Epicurean या Stoic के एक-पक्षीय समीकरण से अलग है।',
          contrastTerm: 'Analytic Identity (Epicurean prudence / Stoic self-sufficiency)',
          sourceAnchor: 'Kant, Critique of Practical Reason, Dialectic Ch. 2 §§I–VI (Ak. 5:110–134)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: UTILITARIANISM
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Utilitarianism',
      whatThisUnitCovers:
        'Unit 2 examines the classical architecture of utilitarianism and its deepest twentieth-century existential critique. Part A focuses on John Stuart Mill’s *Utilitarianism* (Mary Warnock ed., Chapters 2 & 3), analyzing his defense of the Greatest Happiness Principle through **qualitative hedonism** and the **Competent Judges test**, the distinction between rule of action and motive, **secondary principles** (the Nautical Almanac analogy), and **external vs. internal sanctions** anchored in humanity’s natural social feelings. Part B turns to Bernard Williams’s *Morality: An Introduction to Ethics* (Chapter 11, "Utilitarianism"), investigating his critique of value commensurability, Mill’s unstable deviation from strict hedonism, the erasure of tragic moral remainder, **negative responsibility**, and the threat impersonal consequentialism poses to **personal integrity** and authentic moral agency.',
      simpleIntro:
        'Almost everyone agrees that reducing suffering and increasing happiness matters. Utilitarianism turns that everyday instinct into a complete moral rule: the right act is always the one that produces the greatest net happiness for everyone affected. First, John Stuart Mill refines this idea by arguing that intellectual and moral joys outweigh cheap thrills, and that deeply ingrained feelings of conscience keep us fair. Then, Bernard Williams asks a troubling counter-question: if a system demands that we ignore our own deepest commitments and special loyalties just to optimize a global happiness score, does it ask us to give up our very integrity as human beings?',
      simpleIntroHi:
        'यह बात लगभग हर कोई मानता है कि दुख कम करना और सुख बढ़ाना अच्छी चीज़ है। **Utilitarianism** इसी आम समझ को पूरा नैतिक कानून बना देता है: वही काम सही है जो प्रभावित होने वाले सभी लोगों के लिए सबसे ज़्यादा कुल खुशी लाए। इस unit में पहले **John Stuart Mill** इस सिद्धांत को बचाते हुए कहते हैं कि बौद्धिक और नैतिक सुख सस्ते शारीरिक मज़े से ऊँचे होते हैं और हमारा अंतर्मन (*conscience*) हमें निष्पक्ष रखता है। फिर **Bernard Williams** एक तीखा सवाल पूछते हैं: अगर कोई प्रणाली हमसे कहे कि कुल खुशी का स्कोर बढ़ाने के लिए अपने गहरे निजी मूल्यों और रिश्तों को भी कुर्बान कर दो, तो क्या वह हमारी **Personal Integrity** ही नहीं छीन लेती?',
      readingGuides: [
        {
          citation: 'John Stuart Mill, Utilitarianism (Chapters 2 & 3)',
          simpleTakeaway:
            'Mill defends utilitarianism against the charge that it reduces humans to pleasure-seeking pigs. He argues that some pleasures are higher in quality—anyone who has experienced both reading rich poetry and mindlessly scrolling prefers the deeper satisfaction. We follow everyday rules like honesty as reliable shortcuts to general welfare, backed by both social expectations and our own conscience.',
          deepInsight:
            'Mill’s qualitative hedonism introduces the competent judges test to rank pleasures without abandoning utility, while Chapter 2 treats common moral rules as secondary principles distilled from collective human experience. Chapter 3 distinguishes external sanctions (social praise, law, divine fear) from the internal sanction—a cultivated feeling of unity with others—explaining how utilitarian obligation gains motivational grip.',
          simpleTakeawayHi:
            'Mill *Utilitarianism* को इस ताने से बचाते हैं कि यह इंसान को बस सुख खोजने वाला जानवर बना देता है। वे दिखाते हैं कि कुछ सुख गुणवत्ता में कहीं ऊँचे होते हैं—जिसने कविता पढ़ने और बिना सोचे स्क्रॉल करने दोनों का अनुभव किया हो, वह गहरे बौद्धिक सुख को ही चुनेगा। ईमानदारी जैसे आम नियम सदियों के अनुभव से बने शॉर्टकट हैं, जिन्हें सामाजिक दबाव और हमारा अंतर्मन दोनों सहारा देते हैं।',
          deepInsightHi:
            'Mill का **qualitative hedonism** उपयोगिता को छोड़े बिना सुखों का दर्जा तय करने के लिए **competent judges test** लाता है, और आम नैतिक नियमों को मानवता के सामूहिक अनुभव से निकले **secondary principles** मानता है। अध्याय 3 में वे बाहरी दबावों (*external sanctions*) से अलग एक आंतरिक प्रेरणा—दूसरों के साथ एकता की भावना (*internal sanction*)—को नैतिक जिम्मेदारी की जड़ बताते हैं।',
        },
        {
          citation: 'Bernard Williams, Morality: An Introduction to Ethics (Chapter 11, Utilitarianism)',
          simpleTakeaway:
            'Williams argues that utilitarianism makes morality weirdly impersonal. Suppose someone forces you to shoot one innocent person or else they will shoot twenty. Utilitarianism treats the outcome as purely your responsibility either way, ignoring that you have your own moral projects and clean hands to protect. By turning every value into a single happiness currency, it flattens real moral loss.',
          deepInsight:
            'Williams targets consequentialism’s doctrine of negative responsibility—holding agents equally accountable for what they allow others to do—and its requirement of universal commensurability. In famous dilemma cases, even when an agent chooses the lesser evil, genuine moral remainder persists; demanding pure impartial optimization alienates an agent from the ground projects that constitute personal integrity.',
          simpleTakeawayHi:
            'Williams कहते हैं कि utilitarianism नैतिकता को अजीब तरह से बेजान और गैर-निजी बना देता है। सोचिए कोई बंदूकधारी आपसे कहे कि एक निर्दोष को मारो वरना वह बीस को मारेगा—utilitarianism दोनों स्थितियों में पूरे नतीजे की जिम्मेदारी बराबर आपके सिर मढ़ देता है, यह भुलाकर कि आपकी अपनी ज़िंदगी और अपने सिद्धांत भी मायने रखते हैं। हर चीज़ को एक ’सुख के तराज़ू’ पर तौलने से असली नैतिक नुकसान मिट जाता है।',
          deepInsightHi:
            'Williams परिणामवाद की **negative responsibility** (आप दूसरों को जो करने देते हैं उसके लिए भी उतने ही जिम्मेदार हैं) और हर मूल्य को एक ही पैमाने पर मापने (**commensurability**) पर हमला करते हैं। मुश्किल दुविधाओं में कम बुरे विकल्प को चुनने पर भी एक वास्तविक **moral remainder** (नैतिक पीड़ा/क्षति) बचा रहता है; और शुद्ध निष्पक्षता की माँग कर्ता को उसके बुनियादी **ground projects** और *integrity* से काट देती है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Mill’s Qualitative Hedonism and the Competent Judges Test',
          tier: 'Basic',
          simpleBasicsHi:
            'Bentham ने कहा था कि अगर बराबर खुशी मिले तो ’पुश-पिन’ (एक बच्चों का खेल) कविता जितना ही अच्छा है—जिस पर आलोचकों ने कहा कि यह तो सूअरों का दर्शन है! **J. S. Mill** इसे सुधारते हुए **Qualitative Hedonism** लाते हैं: सुख सिर्फ मात्रा (*quantity*) से नहीं, बल्कि गुणवत्ता (*quality*) से भी मापा जाता है। दोनों तरह के सुखों को आज़मा चुके समझदार लोग (**Competent Judges**) हमेशा ऊँचे बौद्धिक और नैतिक सुख को चुनते हैं।',
          simpleDeepHi:
            'इसी वजह से Mill कहते हैं कि ’असंतुष्ट सुकरात होना संतुष्ट मूर्ख होने से बेहतर है’। अगर कोई व्यक्ति बाद में सस्ते मज़ों की तरफ चला भी जाए, तो यह कमज़ोर इच्छाशक्ति (*weakness of will*) या ऊँचे सुखों को महसूस करने की क्षमता खो देने की वजह से होता है—न कि इस वजह से कि निचले सुख ज़्यादा कीमती हैं।',
          layer1_whatIsIt:
            'In Chapter 2 of *Utilitarianism* ("What Utilitarianism Is"), J. S. Mill defends the Greatest Happiness Principle—that actions are right in proportion as they tend to promote happiness (pleasure and absence of pain), wrong as they tend to produce the reverse—by replacing Bentham’s purely quantitative calculus with **qualitative hedonism**: some kinds of pleasure (intellectual, imaginative, moral) are **intrinsically more valuable in kind (*quality*)** than bodily pleasures, independent of mere quantity.',
          layer2_whyItMattersAndAnalogy:
            'Bentham’s famous remark that "push-pin is as good as poetry" if both yield equal units of pleasure invited critics since Epicurus’s day to sneer that utilitarianism is a "doctrine worthy only of swine." Mill rescues utilitarianism from animal reductionism by showing that pleasure is not a single uniform currency like pennies in a jar. Compare an intense five-minute sugar rush with absorbing a symphony or solving a scientific mystery: even if the physical sensation is less frantic, nobody who genuinely possesses taste for both trades away human consciousness for an oyster’s blissful contentment.',
          layer3_deepMechanism:
            'Mill builds his qualitative defense across four tightly linked moves in Chapter 2: **(1) Clarifying "Utility":** Against the anti-literary slur that "utility" opposes beauty or pleasure, Mill notes that Epicureans and Benthamites mean pleasure itself together with exemption from pain, never dry commercial usefulness. **(2) Intrinsic Quality vs. Quantity:** *"It is quite compatible with the principle of utility to recognise the fact, that some kinds of pleasure are more desirable and more valuable than others."* Quantity alone does not exhaust value—just as quality weighs heavily alongside quantity in every other estimate. **(3) The Competent Judges Standard:** How do we know Pleasure P₁ is higher than Pleasure P₂? By the verdict of **all, or almost all, who have experience of both** (*irrespective of any feeling of moral obligation* to prefer it). Moreover, if qualified judges place one pleasure so decisively above another that they prefer it even knowing it brings greater discontent—and would not resign it for any quantity of the other—then that pleasure enjoys **superiority in quality** so far outweighing quantity as to render quantity comparatively small. **(4) Socrates vs. Fool & Character Infirmity:** This yields Mill’s celebrated formula: *"It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied."* If the pig or fool disagrees, they know only *their own* side, whereas Socrates knows both. Why do some who once appreciated higher pleasures sink back to sensual indulgence? Mill answers via **infirmity of character** (choosing a nearer lesser good out of weak will while knowing the higher is better) and **loss of capacity** (higher sensibilities are a tender plant easily killed by lack of leisure or uncongenial occupations).',
          layer4_dialecticalObjections:
            'Two sharp objections target Mill’s qualitative shift (pressed later by G. E. Moore, Bradley, and Bernard Williams in *Morality* Ch. 11): **(a) Hedonistic Inconsistency:** If one pleasure can be *more valuable* than another *even when containing less pleasure/greater discontent*, then Mill has quietly smuggled in a **non-hedonistic standard of value** (dignity, intellectual nobility, self-development) beyond mere pleasure itself! **(b) Arbitrariness of Competent Judges:** Who certifies who counts as a "competent judge," and what if two equally experienced critics disagree—say, a classical scholar and a passionate gourmet? Mill would reply that the sense of **dignity** is itself experienced *as part of* the happiness of beings with higher faculties (so it remains inside human happiness), and that *near-unanimous* empirical consensus across humanity—not individual whim—decides major quality rankings.',
          layer5_expertFrontierAndTrap:
            'Pinpoint three classic Mill Chapter 2 traps: **(1)** Competent judges must prefer the higher pleasure **irrespective of any feeling of moral obligation**—if they chose philosophy only out of duty rather than genuine experiential preference, the test would beg the question! **(2)** Mill explicitly states that **the *only* proof** of qualitative superiority is the empirical consensus of experienced judges, NOT an *a priori* metaphysical hierarchy. **(3)** Notice Mill’s precise diagnosis of why cultured youths turn cynical and indulge lower appetites: **infirmity of will** (picking the near minor good even while knowing the absent major good is superior) followed by **atrophy of higher capacity** ("men lose their high aspirations as they lose their intellectual tastes, because they have not time or opportunity for indulging them").',
          primarySource: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2',
          recallAnchor: 'Swine objection → Quality > Quantity → Competent Judges (experience both, regardless of moral duty) → Socrates dissatisfied > Fool satisfied → Weakness of will / capacity atrophy.',
        },
        {
          id: 'u2_c2',
          name: 'Impartiality, Secondary Principles, and the Sanctions of Utility',
          tier: 'Intermediate',
          simpleBasicsHi:
            'आलोचक पूछते हैं: ’क्या हम रोटी खरीदते वक्त भी पूरी दुनिया के नतीजों का हिसाब जोड़ें? और हम दूसरों की खुशी की परवाह क्यों करें?’ Mill पहले सवाल का शानदार जवाब देते हैं: जैसे नाविक हर रोज़ नए सिरे से तारों का गणित नहीं लगाते बल्कि पहले से बनी **Nautical Almanac** देखकर चलते हैं, वैसे ही हम सदियों से आज़माए **Secondary Principles** (सच बोलना, चोरी न करना) का इस्तेमाल करते हैं। और निष्पक्षता के लिए इंसान में दूसरों से जुड़ाव की प्राकृतिक चाह (**Desire for Unity**) होती है।',
          simpleDeepHi:
            'Mill *Rule of Action* (क्या करना सही है = खुशी बढ़ाना) और *Motive* (दिल की भावना) को अलग रखते हैं, और रोज़मर्रा की त्वरित स्वार्थी चालाकी (*expediency*) को असली *Utility* से अलग करते हैं। अध्याय 3 में बाहरी दबावों (कानून, समाज, ईश्वर का डर) के बजाय वे **Conscience** (अंतःकरण) की आंतरिक पीड़ा और इंसानों के साथ एकता के सामाजिक भाव को सबसे मज़बूत आधार बताते हैं।',
          layer1_whatIsIt:
            'In Chapters 2 and 3 of *Utilitarianism*, Mill shields the theory from practical unworkability and motivational skepticism through three pillars: **(1) Impartiality** (requiring the agent to weigh their own happiness no more than another’s, like a "disinterested and benevolent spectator"); **(2) Secondary Principles** (accumulated moral rules acting like pre-calculated navigational tables so agents need not calculate consequences before every act); and **(3) External and Internal Sanctions** (especially conscience rooted in humanity’s natural social feelings).',
          layer2_whyItMattersAndAnalogy:
            'Critics complain: "Nobody can compute global future consequences every time they buy bread or decide whether to lie—and even if they did, why should I sacrifice my own pleasure for strangers?" Mill’s reply to the first complaint is brilliant: **sailors do not calculate astronomical tables from scratch while steering through a storm**—they sail by the **Nautical Almanac** already computed! Similarly, humanity has spent millennia testing which actions help or harm happiness (do not murder, do not steal, keep promises), codifying them as **secondary principles**. His reply to the second complaint moves from rules to psychology: moral obligation sticks not through dry logic, but through our deep social desire to live in unity with fellow humans.',
          layer3_deepMechanism:
            'Trace Mill’s defense across Chapters 2 and 3: **(1) Impartiality & Rule vs. Motive (Ch. 2):** Utilitarianism demands strict impartiality—*"the golden rule of Jesus of Nazareth"* embodies its spirit. Crucially, Mill separates **the rule of action** (what makes an act right = maximizing happiness) from **the motive of action** (why the agent performs it). If a man rescues another from drowning, the act is morally right whether done from duty or hope of reward (though motive reveals the agent’s character, and a traitor betraying a friend to save him is judged worse as a person while the act remains evaluated by its consequences). Most acts are rightly driven by affection, habit, or private duty, requiring only that we avoid violating the general interest. **(2) Expediency vs. Utility & Secondary Principles (Ch. 2):** Short-term selfish *expediency* (e.g., lying to get out of trouble) destroys general trustworthiness—one of the dearest supports of human well-being—violating true utility. To answer "there is no time to calculate," Mill appeals to **secondary principles** (corollaries of the first principle of utility, just like Christian rules or the Nautical Almanac); one invokes the first principle directly *only* when secondary principles conflict! **(3) External vs. Internal Sanctions (Ch. 3, "Of the Ultimate Sanction"):** Why am I bound to obey utility? **External sanctions** include hope of favor and fear of displeasure from fellow humans and from the Ruler of the Universe (plus human affection/sympathy and religious awe). The **internal sanction** is **conscience**: a pain more or less intense attendant on violation of duty, embedded in a **"mass of feeling"** that must be broken through before acting wrongly. **(4) Acquired vs. Natural Basis (Ch. 3):** Even if the moral faculty is *implanted/acquired* rather than innate (like speech, reasoning, or city-building), it has a powerful **natural basis of sentiment**: **"the social feelings of mankind; the desire to be in unity with our fellow creatures."** Unlike arbitrary associations that dissolve under critical analysis, this social sympathy *strengthens* as civilization advances and master–slave inequality fades into equal social cooperation.',
          layer4_dialecticalObjections:
            'A Kantian or rule-deontologist raises two formidable challenges: **(a) Instability of Secondary Principles:** If secondary principles are merely empirical rules of thumb derived from utility, whenever breaking a promise or framing an innocent person produces net utility in a rare crisis, utilitarianism seems compelled to override the rule—making rights insecure. **(b) Fragility of Conscience if "Acquired":** Why wouldn’t an intellectually sharp egoist dissolve an *acquired* internal sanction by reminding herself it is just childhood conditioning? Mill counters that the *internal sanction* is anchored in a deep, non-arbitrary biological-social drive (identifying our own good with the social good of equals) that analytical scrutiny *reinforces* rather than dissolves—though critics like Williams question whether Mill’s confidence in historical moral progress is overly optimistic.',
          layer5_expertFrontierAndTrap:
            'Watch three razor-sharp Chapter 2 & 3 traps: **(1) Rule vs. Motive (Ch. 2):** Mill explicitly denies that utilitarianism demands every right action be motivated by "a feeling of universal philanthropy" (that conflates *criterion of rightness* with *decision motive*—Mill writes that 99% of actions are done from other motives!). **(2) "Ultimate Sanction" Question (Ch. 3):** Mill argues that **all moral systems** (not only utilitarianism!) depend ultimately on subjective feelings/conscience for motivation—so intuitionists have no motivational advantage over utilitarians! **(3) Nautical Almanac Analogy (Ch. 2):** Mill does **NOT** advocate pure *act-utilitarian* on-the-spot calculation for every routine act, nor rigid *rule-worship* that ignores conflicts; rather, secondary principles guide routine action and the first principle arbitrates conflicts between secondary principles.',
          primarySource: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2 & Ch. 3',
          recallAnchor: 'Spectator impartiality (Golden Rule) → Rule ≠ Motive → Expediency ≠ Utility → Nautical Almanac (Secondary Principles) → Sanctions (External + Conscience anchored in Desire for Unity).',
        },
        {
          id: 'u2_c3',
          name: 'Bernard Williams’s Structural Critique: Attractions, Commensurability, and Moral Remainder',
          tier: 'Advanced',
          simpleBasicsHi:
            'Bernard Williams पूछते हैं कि दो सौ साल से utilitarianism इतना आकर्षक क्यों लगता है? क्योंकि यह पेचीदा नैतिक संकटों को बिना किसी अंधविश्वास के एक साफ गणित जैसा दिखाता है। लेकिन इसकी सबसे बड़ी कमज़ोरी **Commensurability** का भ्रम है—यानी यह मानना कि दोस्ती, कला, न्याय और आइसक्रीम की खुशी सबको एक ही ’यूटीलिटी’ सिक्के में नापा जा सकता है।',
          simpleDeepHi:
            'Williams चार आकर्षण गिनते हैं (गैर-अलौकिक, कम शर्तें, **empirical**, गणना योग्य), पर दिखाते हैं कि Mill का *qualitative* सुधार खुद इसकी गणनात्मक एकता को तोड़ देता है। इसके अलावा जब किसी दुखद परिस्थिति में दो कर्तव्य टकराते हैं और हम कम बुरा रास्ता चुनते हैं, तब भी एक सच्चा नुकसान और पछतावा (**Moral Remainder**) बचा रहता है—जिसे utilitarian हिसाब किताब में मिटा देता है।',
          layer1_whatIsIt:
            'In Chapter 11 ("Utilitarianism") of *Morality: An Introduction to Ethics* (1972), Bernard Williams probes why utilitarianism looks uniquely rational and scientific—before arguing that its demand for **universal value commensurability** distorts human goods, forces Mill’s qualitative revision into incoherence, and falsely eliminates tragic **moral conflict and remainder**.',
          layer2_whyItMattersAndAnalogy:
            'Why has utilitarianism mesmerized policy-makers, economists, and philosophers for two centuries? It promises to turn messy, agonizing moral tragedies into clean cost–benefit spreadsheets—no spooky intuition, no unbendable taboos, just add up happiness and pick the bigger number! Williams exposes the hidden price of that spreadsheet illusion: try weighing "keeping a deathbed promise to a friend" against "funding a minor municipal park" on a single hedonic scale. Treating all qualitatively distinct human values as interchangeable units of one substance doesn’t solve moral conflict rationally—it amputates moral perception.',
          layer3_deepMechanism:
            'Williams’s structural diagnosis in *Morality* Ch. 11 unfolds across four precise arguments: **(1) Four Prima Facie Attractions:** Williams credits utilitarianism for appearing (i) **non-transcendental** (requiring no supernatural lawgiver), (ii) **minimal in premise** (asking only that we care about happiness, which nearly everyone wants), (iii) **empirically sensitive** (checking actual effects on suffering rather than blind dogma), and (iv) **decision-theoretically conclusive** (claiming a rational method to settle clashes between competing duties). **(2) Collapse of Value Commensurability & Mill’s Instability:** The promise of rational calculation requires treating all goods and harms as commensurable quantities of one medium ("happiness" or "utility"). Yet Benthamite quantitative happiness flattens distinct human values, while Mill’s attempt to rescue utilitarianism via *qualitative* differences (Ch. 2) fatally fractures the theory: once you rank pleasures by non-hedonic standards like dignity or nobility, there is no longer a single calculable currency for optimizing outcomes! **(3) Erasure of Moral Conflict & Regret (Remainder):** In real moral life, choosing the lesser of two evils still leaves **genuine moral remainder**—deep remorse, regret, or an unmet obligation toward the victim of one’s forced choice. Because utilitarianism identifies "doing the best available act on balance" with "having zero moral residue," it dismisses tragic remorse as irrational guilt. **(4) Esoteric / Manipulative Morality ("Government House" Drift):** If people’s sincere attachments, promises, and non-utilitarian loyalties maximize general utility better than conscious utilitarian calculation, consequentialism ironically recommends hiding utilitarian truth from ordinary citizens—splitting society into calculating utilitarian administrators and dutifully deluded subjects.',
          layer4_dialecticalObjections:
            'Defenders of sophisticated utilitarianism (like R. M. Hare or rule-utilitarians) reply that Williams mischaracterizes consequentialism as demanding cold spreadsheet calculation in daily life: a two-level utilitarian happily endorses deep non-calculative virtues, loyal dispositions, and genuine remorse precisely because agents who feel remorse when breaking promises produce better long-term social trust! Williams counters sharply in *Morality* Ch. 11: such a two-level defense splits the moral agent’s psychology in half—requiring you to feel unconditional horror at betrayal *as a naive level-1 agent* while knowing *as a level-2 utilitarian theorist* that your horror is merely a useful causal mechanism for aggregate utility. That alienation is precisely the disease Williams diagnoses.',
          layer5_expertFrontierAndTrap:
            'Crucial scholarly precision check: **Do NOT misattribute *Jim and the Indians* or *George the chemist* to *Morality* (1972) Ch. 11!** Those famous thought experiments were published the *following year* in Williams’s essay *"A Critique of Utilitarianism"* (in Smart & Williams, *Utilitarianism: For and Against*, 1973). In the DU-prescribed text (*Morality* Ch. 11), Williams attacks utilitarianism directly through its **four apparent attractions**, the **failure of value-commensurability** (highlighting Mill’s qualitative tension), the **denial of tragic moral remainder**, **negative responsibility**, and **integrity**.',
          primarySource: 'Bernard Williams, Morality: An Introduction to Ethics (1972), Ch. 11 ("Utilitarianism")',
          recallAnchor: '4 Attractions (non-transcendental, minimal, empirical, calculable) → Commensurability myth & Mill’s rupture → Moral remainder erased → Esoteric split.',
        },
        {
          id: 'u2_c4',
          name: 'Negative Responsibility, Impersonal Consequentialism, and Personal Integrity',
          tier: 'Expert',
          simpleBasicsHi:
            'Williams का सबसे गहरा हमला **Negative Responsibility** और **Personal Integrity** पर है। Utilitarianism मानता है कि मैं अपने हाथों से जो करता हूँ और जो मैं किसी दूसरे के बुरे काम को रोकने के लिए नहीं कर पाता, दोनों की जिम्मेदारी मुझ पर बराबर है। इससे किसी डॉक्टर या माता-पिता के अपने जीवन के मूल उद्देश्य (**Ground Projects**) भी सिर्फ दुनिया के एक बड़े हिसाब में मोहरों की तरह इस्तेमाल हो सकते हैं।',
          simpleDeepHi:
            'ध्यान रहे, Williams का मतलब यह नहीं है कि इंसान स्वार्थी होकर अपने ’हाथ साफ’ (*clean hands*) रखने के लिए दूसरों को मरने दे। असल मुद्दा **Alienation** का है: अगर नैतिकता मुझसे माँग करे कि मैं अपने उन गहरे लक्ष्यों और प्रतिबद्धताओं से खुद को अलग कर लूँ जो मुझे ’मैं’ बनाते हैं, ताकि मैं सिर्फ एक तटस्थ ’दुनिया का प्रबंधक’ बन जाऊँ, तो वह मेरी *Integrity* पर सीधा हमला है।',
          layer1_whatIsIt:
            'At the core of Williams’s critique in *Morality* Ch. 11 lies the clash between **impersonal consequentialism** and **personal integrity**. Because consequentialism values states of affairs impersonally and embraces **negative responsibility**—holding an agent just as responsible for outcomes others bring about when the agent could have prevented them as for what the agent directly *does*—it requires agents to abandon their deepest identity-defining **projects and commitments** whenever doing so produces a slightly better aggregate outcome.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a devoted doctor or parent whose entire life is organized around healing patients or keeping faith with her family, suddenly confronted by a blackmailer who threatens a worse harm unless she commits a terrible betrayal. Utilitarianism treats her lifelong moral identity as morally weightless compared to the aggregate net score of states of affairs—making *her* actions hostage to whoever threatens the worst alternative! Think of telling an artist that her dedication to painting matters *no more to her* than any stranger’s whim, and that she must slash her own canvas if someone else promises to donate a little more to charity in return: she stops being the author of her own life and becomes a mere causal funnel for external outcomes.',
          layer3_deepMechanism:
            'Reconstruct Williams’s exact philosophical steps against impersonal consequentialism: **(1) Impersonal Value Assignment:** Classical utilitarianism evaluates states of affairs *impersonally* ("from the point of view of the universe"): happiness has identical moral weight regardless of *whose* happiness it is or *through whose agency* it occurs. **(2) Principle of Negative Responsibility:** Once only outcomes count, there is no fundamental moral difference between **what I do** and **what I allow to happen** via another person’s action that I could have prevented—I become a generalized clearinghouse responsible for all preventable world-events within my causal reach. **(3) Erosion of Agency & Ground Projects:** Yet human beings are not empty utility-maximizing machines; we have **projects, attachments, and commitments** deeply bound up with our own character and *why we find life worth living at all*. To hold integrity is to live out actions that genuinely flow from one’s own convictions and commitments rather than merely reacting as an instrument to others’ threats or impersonal world-sums. **(4) The Alienation Paradox:** Utilitarianism demands that at the moment of conflict, the agent **alienate themselves** from their deepest moral convictions—treating their own commitment against murder, betrayal, or injustice as just one disposable input among millions. Paradoxically, if everyone abandoned personal projects to care *only* about maximizing total happiness, there would be no authentic human happiness left to maximize!',
          layer4_dialecticalObjections:
            'Utilitarians hit back with the **"Moral Self-Indulgence" / "Clean Hands" Objection**: isn’t Williams encouraging egoistic narcissism—caring more about *my* clean conscience or *my* integrity than about preventing real suffering to innocent victims? Williams anticipates and dismantles this misreading: integrity is **not** a separate virtuous jewel one selfishly polishes ("I want to feel pure!"). Rather, integrity is simply the form of having *first-order moral commitments* (e.g., caring for one’s child, refusing to frame an innocent person, pursuing justice) *seriously enough* that they are genuinely *yours*. You cannot demand that a person care deeply about truth or justice while simultaneously demanding they treat those commitments as utterly disposable whenever someone else’s threat tips the consequentialist scale.',
          layer5_expertFrontierAndTrap:
            'Two decisive exam traps on Williams’s Integrity Objection: **(1)** Do NOT caricature Williams as saying "Never violate a personal commitment under any circumstance, no matter how catastrophic the consequences!" Williams recognizes tragic moral conflicts (sometimes catastrophic outcomes *force* terrible compromises—leaving deep moral remainder). His target is the **utilitarian theory of decision-making** that treats such forced compromise as frictionless arithmetic with no genuine violation of agency. **(2)** Distinguish **integrity** from **self-interest**: integrity is NOT selfish preference-satisfaction; an agent’s defining project can be completely altruistic (defending vulnerable communities, scientific truth, justice), yet *still* collide with impersonal consequentialism’s demand to betray that very project as soon as aggregate math shifts.',
          primarySource: 'Bernard Williams, Morality: An Introduction to Ethics (1972), Ch. 11 ("Utilitarianism")',
          recallAnchor: 'Impersonal outcome focus → Negative Responsibility (my action = what I allow others to do) → Threatens ground projects & personal integrity → Alienation ≠ selfish "clean hands".',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Mill’s Competent Judges Argument for Qualitative Hedonism',
          proponent: 'John Stuart Mill',
          sourceWork: 'Utilitarianism, Ch. 2 ("What Utilitarianism Is")',
          premises: [
            'P1 (Value Standard Inside Experience): Questions of ultimate ends (what is desirable) cannot be proven by *a priori* deduction, but rest on what people actually desire when fully informed.',
            'P2 (Competent Judges Condition): Between two pleasures P_H (higher, intellectual/moral) and P_L (lower, merely bodily), the only competent judges are those **equally acquainted with and capable of appreciating both**.',
            'P3 (Empirical Verdict Independent of Duty): All or almost all competent judges give a marked, decided preference to P_H over P_L **irrespective of any feeling of moral obligation**, even knowing P_H is accompanied by greater discontent, and would not resign their higher faculties for the fullest measure of P_L.',
          ],
          bridgeRule:
            'If experienced judges capable of both pleasures overwhelmingly prefer P_H even at quantitative cost and free of moral compulsion, that preference proves P_H possesses superior intrinsic *quality*.',
          conclusion:
            'Therefore, pleasures differ in **quality** as well as quantity, refuting the "doctrine worthy only of swine" charge ("better to be Socrates dissatisfied than a fool satisfied").',
          classicObjection:
            'Critics (like G. E. Moore and Bernard Williams) object that preferring P_H *even when accompanied by greater discontent* proves competent judges are valuing something *other than pleasure* (dignity, self-realization), destroying pure hedonism.',
          counterReply:
            'Mill replies in Ch. 2 that human **dignity** is experienced *as an integral constituent of happiness* by creatures with higher faculties—not as an alien non-hedonic good—and that when people choose lower pleasures, it reflects *infirmity of character* or *atrophied higher capacity*, not equal competence.',
          simpleSummaryHi:
            'J. S. Mill कहते हैं कि कौन-सा सुख बेहतर है, यह तार्किक सबूत से नहीं बल्कि अनुभव से तय होता है: जिन **competent judges** ने ऊँचे (बौद्धिक/नैतिक) और निचले (शारीरिक) दोनों सुखों का अनुभव किया हो, वे लगभग हमेशा बिना किसी नैतिक दबाव के भी ऊँचे सुख को ही चुनते हैं (’संतुष्ट मूर्ख से असंतुष्ट सुकरात बनना बेहतर’)। Moore और Williams आपत्ति करते हैं कि असंतोष के बावजूद ऊँचा सुख चुनने का मतलब है कि सुख से अलग कोई मूल्य काम कर रहा है, पर Mill Ch. 2 में जवाब देते हैं कि ऊँची क्षमताओं वाले इंसानों में आत्म-गरिमा (*dignity*) सुख का ही एक अभिन्न हिस्सा बनकर अनुभव होती है।',
        },
        {
          id: 'u2_arg2',
          title: 'Williams’s Negative-Responsibility and Integrity Critique of Consequentialism',
          proponent: 'Bernard Williams',
          sourceWork: 'Morality: An Introduction to Ethics (1972), Ch. 11 ("Utilitarianism")',
          premises: [
            'P1 (Impersonal Valuation & Negative Responsibility): Consequentialism assigns value strictly to impersonal states of affairs, implying **negative responsibility**—no deep moral distinction exists between what an agent directly brings about and what the agent allows someone else to bring about when preventable.',
            'P2 (Necessity of Ground Projects): To have a coherent moral life and practical reason to act at all, a human being must be deeply identified with personal commitments, loyalties, and projects ("integrity") that are specifically *theirs*.',
            'P3 (Subordination & Alienation): Negative responsibility systematically forces an agent to treat their own deepest commitments as mere interchangeable causal variables in an impersonal utility calculus—potentially requiring them to violate their fundamental convictions whenever others threaten worse consequences.',
          ],
          bridgeRule:
            'Any moral framework whose core decision structure systematically alienates agents from the very projects that constitute moral agency undermines personal integrity.',
          conclusion:
            'Therefore, impersonal consequentialism (including classical utilitarianism) gives an inadequate, psychologically and morally destructive account of human agency.',
          classicObjection:
            'Consequentialists object that prioritizing "personal integrity" over preventing massive harm to others is moral squeamishness or selfish obsession with keeping one’s own hands clean.',
          counterReply:
            'Williams replies that integrity is not an extra egoistic project ("preserving my purity"); it simply describes *having* genuine non-utilitarian commitments (including care, justice, or truth) in the first place—without which there would be no authentic moral agents left to value anything at all.',
          simpleSummaryHi:
            'Bernard Williams दिखाते हैं कि परिणामवाद केवल कुल नतीजे को देखता है, जिससे **negative responsibility** पैदा होती है—यानी दूसरों के बुरे काम को न रोक पाने पर भी सारा दोष आप पर आता है, और आपको अपने सबसे गहरे जीवन-प्रोजेक्ट्स (*ground projects*) को भी केवल एक बदलाव लायक चर मानकर छोड़ना पड़ता है। इससे इंसान अपने ही कामों और पहचान से कट जाता है और उसकी *personal integrity* टूटती है। परिणामवादी इसे अपने हाथ साफ रखने का स्वार्थ कहते हैं, पर Williams का जवाब है कि *integrity* कोई अलग स्वार्थी प्रोजेक्ट नहीं, बल्कि किसी इंसान के पास अपने असल गैर-उपयोगितावादी लगाव होने का ही नाम है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Qualitative Hedonism',
          transliteration: 'Higher vs. Lower Pleasures (Mill)',
          tradition: 'Classical Utilitarianism',
          literalMeaning: 'Pleasure theory distinguishing *kind* alongside *amount*',
          technicalMeaning:
            'J. S. Mill’s revision of Benthamite utilitarianism (*Utilitarianism* Ch. 2) holding that intellectual, imaginative, and moral pleasures are intrinsically more valuable in *quality* than bodily sensations, verified by the consensus of **competent judges** acquainted with both.',
          simpleMeaningHi:
            'Bentham के मात्रा-वादी सुखवाद में J. S. Mill का बड़ा सुधार (*Utilitarianism* Ch. 2): बौद्धिक, कल्पनाशील और नैतिक सुख शारीरिक सुखों से *गुणवत्ता (quality)* में भी ऊँचे होते हैं, जिसे अनुभवी *competent judges* की पसंद साबित करती है।',
          contrastTerm: 'Quantitative Hedonism (Bentham’s felicific calculus)',
          sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2',
        },
        {
          term: 'Secondary Principles',
          transliteration: 'Intermediate Moral Rules ("Nautical Almanac")',
          tradition: 'Classical Utilitarianism',
          literalMeaning: 'Subordinate rules derived from the first principle of utility',
          technicalMeaning:
            'Everyday moral prohibitions and duties (truthfulness, keeping promises, non-injury) accumulated through human experience as corollaries of the Greatest Happiness Principle, guiding routine conduct without real-time consequence calculation except when principles conflict.',
          simpleMeaningHi:
            'पहली उपयोगिता के सिद्धांत से अनुभव के आधार पर निकले रोज़मर्रा के नैतिक नियम (सच बोलना, वादा निभाना, नुकसान न पहुँचाना), जो ’Nautical Almanac’ की तरह हर पल हिसाब लगाने से बचाते हैं और केवल आपसी टकराव होने पर मूल सिद्धांत से जोड़े जाते हैं।',
          contrastTerm: 'First Principle of Utility (direct act-by-act calculation)',
          sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2',
        },
        {
          term: 'Internal Sanction',
          transliteration: 'Conscience & Social Feelings of Mankind',
          tradition: 'Classical Utilitarianism',
          literalMeaning: 'Inward psychological binding force of duty',
          technicalMeaning:
            'In *Utilitarianism* Ch. 3, the subjective pain attendant on violating duty—conscience—whose ultimate durability rests not on innate intuition, but on humanity’s natural **social feeling** ("desire to be in unity with our fellow creatures").',
          simpleMeaningHi:
            '*Utilitarianism* Ch. 3 में कर्तव्य तोड़ने पर मन में होने वाली आंतरिक पीड़ा (अंतरात्मा), जिसकी असली ताकत जन्मजात डर में नहीं बल्कि इंसान की स्वाभाविक सामाजिक एकता की भावना (*social feeling*) में टिकी है। यह बाहरी सजा या इनाम (*external sanctions*) से अलग है।',
          contrastTerm: 'External Sanctions (hope of favor / fear of human or divine displeasure)',
          sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 3',
        },
        {
          term: 'Negative Responsibility',
          transliteration: 'Equivalence of Doing and Allowing (Williams)',
          tradition: 'Critique of Consequentialism',
          literalMeaning: 'Accountability for preventable omissions equal to direct acts',
          technicalMeaning:
            'The consequentialist thesis attacked by Bernard Williams (*Morality* Ch. 11) that an agent is just as responsible for outcomes produced by others that the agent fails to prevent as for what the agent directly performs, eroding personal agency.',
          simpleMeaningHi:
            'Bernard Williams द्वारा आलोचना किया गया परिणामवाद का वह सिद्धांत (*Morality* Ch. 11) कि जिन परिणामों को दूसरों ने पैदा किया पर आप रोक सकते थे, उनके लिए भी आप उतने ही जिम्मेदार हैं जितना अपने सीधे कामों के लिए। यह *agent-relative responsibility* के खिलाफ है।',
          contrastTerm: 'Agent-Relative Responsibility / Integrity Constraint',
          sourceAnchor: 'Bernard Williams, Morality (1972), Ch. 11',
        },
        {
          term: 'Personal Integrity',
          transliteration: 'Adherence to Ground Projects & Moral Identity',
          tradition: 'Critique of Consequentialism',
          literalMeaning: 'Wholeness of character anchored in one’s commitments',
          technicalMeaning:
            'Williams’s concept (*Morality* Ch. 11) denoting an agent’s authentic alignment with the deep projects and values that make their life meaningful—violated when impersonal utilitarianism demands abandoning those projects as disposable causal variables.',
          simpleMeaningHi:
            'Williams की अवधारणा (*Morality* Ch. 11) कि किसी व्यक्ति के जीवन को अर्थ देने वाले गहरे प्रोजेक्ट्स और मूल्यों से उसका सच्चा जुड़ाव, जो टूट जाता है जब निष्पक्ष उपयोगितावाद उन्हें किसी भी वक्त त्याग देने को कहता है।',
          contrastTerm: 'Impersonal Utility Maximization / Alienated Agency',
          sourceAnchor: 'Bernard Williams, Morality (1972), Ch. 11',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: CRITIQUES OF STANDARD NORMATIVE THEORIES
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Critiques of Standard Normative Theories',
      whatThisUnitCovers:
        'Unit 3 confronts standard Western normative theories—Kantian universalism, Rawlsian contractarian justice, and utilitarianism—through two diametrically opposed radical critiques. Part A explores Friedrich Nietzsche’s *Beyond Good and Evil* (Modern Library 1954 reprint, Parts 5 & 7: "The Natural History of Morals" `§§186–203` and "Our Virtues" `§§214–239`), tracing his demand for a *typology of morals*, his unmasking of European ethics as **herd-animal morality** (*Heerdenthier-Moral*) born of fear, his assault on utilitarianism’s worship of comfort and abolition of suffering (`§225`), and his call for **new philosophers**, rank-order (*Rangordnung*), and **honesty (*Redlichkeit*)** (connecting cleanly to master/slave valuation in `§260` and life-affirming fate). Part B examines Annette Baier’s *"The Need for More than Justice"* (*Contemporary Moral Problems*, pp. 89–96), analyzing her feminist care-ethics critique of Kantian and Rawlsian justice-only models and showing how asymmetric dependency, emotional responsiveness, and **appropriate trust** must complement rights and fairness.',
      simpleIntro:
        'What if standard moral theories—virtue, duty, and utility alike—all share hidden blind spots? This unit turns to two sharp critics from very different angles. Friedrich Nietzsche looks at European morality like an anthropologist studying a tribe: he suspects that praising meekness and equality began as a clever survival strategy by the weak to tame the bold, dulling human excellence. A century later, feminist philosopher Annette Baier examines modern justice-centered ethics and finds it shaped by an incomplete male model of independent strangers signing contracts—forgetting that every human begins life helpless, sustained by care, vulnerability, and well-placed trust.',
      simpleIntroHi:
        'क्या हो अगर सद्गुण, कर्तव्य और उपयोगिता—ये तीनों मानक नैतिक सिद्धांत—कुछ गहरी कमजोरियाँ साझा करते हों? इस unit में हम दो अलग दिशाओं से आए तीखे आलोचकों को पढ़ते हैं। **Friedrich Nietzsche** यूरोपीय नैतिकता को एक मानवविज्ञानी की तरह परखते हैं: वे शक करते हैं कि दया, विनम्रता और बराबरी को अच्छा मानने की शुरुआत शायद कमज़ोर लोगों की एक चाल थी ताकि वे ताकतवर और असाधारण लोगों को काबू में रख सकें। एक सदी बाद, नारीवादी दार्शनिक **Annette Baier** दिखाती हैं कि न्याय पर टिकी आधुनिक नैतिकता अकेले, समझौता करने वाले वयस्क अजनबियों के मॉडल पर बनी है—यह भूलकर कि हर इंसान असहाय बचपन में **Care** और **Trust** के सहारे बड़ा होता है।',
      readingGuides: [
        {
          citation: 'Friedrich Nietzsche, Beyond Good and Evil (Parts 5 & 7)',
          simpleTakeaway:
            'Nietzsche asks us to stop treating modern values like pity and conformity as timeless truths and instead inspect their psychological roots. Often, what people call good is just herd-animal safety that fears anyone bold or original. In place of comfortable moralizing, Nietzsche champions Redlichkeit—unflinching intellectual honesty—and the courage to create higher, life-affirming standards.',
          deepInsight:
            'In Parts 5 and 7, Nietzsche conducts a natural history of morals, diagnosing herd morality and egalitarianism as anti-natural tools that level excellence into mediocrity. Against hedonistic comfort, he prizes spiritualized cruelty toward one’s own illusions and Redlichkeit (probity) as the last surviving virtue needed to propel a revaluation of values beyond conventional good and evil.',
          simpleTakeawayHi:
            'Nietzsche कहते हैं कि दया और सबको एक जैसा मानने जैसे आधुनिक मूल्यों को शाश्वत सच मानना बंद करो और उनकी मनोवैज्ञानिक जड़ें देखो। अक्सर जिसे लोग ’अच्छा’ कहते हैं वह केवल झुंड की सुरक्षा (**herd-animal morality**) है जो किसी भी मौलिक या साहसी इंसान से डरती है। आरामदायक उपदेशों की जगह वे **Redlichkeit** (खुद से बिना झूठ बोले ईमानदारी) और ऊँचे मानक गढ़ने का साहस मांगते हैं।',
          deepInsightHi:
            'Parts 5 और 7 में Nietzsche नैतिकता का एक प्राकृतिक इतिहास (*natural history of morals*) लिखते हैं, जो झुंड-नैतिकता और सबको एक बराबर तौलने (**egalitarianism**) को उत्कृष्टता को दबाकर औसत दर्जे में बदलने वाला औज़ार बताता है। सुखवादी आराम के खिलाफ वे अपने भ्रमों के प्रति कठोर आत्म-अनुशासन और **Redlichkeit** को मूल्यों के पुनर्मूल्यांकन (*revaluation of values*) की कुंजी मानते हैं।',
        },
        {
          citation: 'Annette Baier, The Need for More Than Justice (2000)',
          simpleTakeaway:
            'Baier points out that theories built around equal rights and fair contracts work poorly inside families and friendships, where people are unequal and deeply dependent—like a parent caring for a newborn. Justice protects us from strangers, yet human society would collapse without care, affection, and knowing whom we can safely trust.',
          deepInsight:
            'Engaging Carol Gilligan’s care perspective against Rawlsian and Kantian justice frameworks, Baier critiques the fiction of autonomous, mutually disinterested contractors. Moral theory must account for asymmetric power, dependency, and relational moral agency, replacing pure rule-compliance with an ethics of appropriate trust and sustained care that grounds justice itself.',
          simpleTakeawayHi:
            'Baier बताती हैं कि बराबर के अधिकारों और निष्पक्ष अनुबंधों (*contracts*) पर बनी नैतिकता परिवारों और दोस्ती के बीच ठीक से काम नहीं करती, जहाँ लोग बराबरी पर नहीं बल्कि एक-दूसरे पर निर्भर होते हैं—जैसे एक नवजात शिशु अपनी माँ पर। न्याय हमें अजनबियों से तो बचाता है, लेकिन समाज असल में देखभाल (*care*), स्नेह और सही **Trust** के बिना चल ही नहीं सकता।',
          deepInsightHi:
            'Carol Gilligan के *care perspective* को Rawls और Kant के न्याय-ढाँचे के सामने रखकर Baier स्वायत्त, एक-दूसरे से बेपरवाह अनुबंधकर्ताओं की कल्पना की आलोचना करती हैं। एक पूर्ण नैतिक सिद्धांत को असमान शक्ति, निर्भरता और संबंधपरक एजेंसी को समझना होगा, जहाँ केवल नियमों के बजाय उचित **trust** और निरंतर **care** न्याय की भी नींव बनते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Nietzsche’s Natural History of Morals and Herd-Animal Morality',
          tier: 'Basic',
          simpleBasicsHi:
            '*Beyond Good and Evil* के Part 5 में Nietzsche कहते हैं कि Kant या Mill जैसे दार्शनिकों ने अपनी ही स्थानीय यूरोपीय नैतिकता को पूरी दुनिया का नियम मान लिया, बिना यह पूछे कि अलग-अलग नैतिकताएँ पैदा कैसे हुईं। वे दिखाते हैं कि आधुनिक ’समानता और करुणा’ वाली नैतिकता असल में **Herd-Animal Morality** (झुंड की नैतिकता) है, जिसकी जड़ में **डर** छिपा है—झुंड हर उस असाधारण व्यक्ति से डरता है जो अलग और ताकतवर दिखता है।',
          simpleDeepHi:
            'Nietzsche कहते हैं कि पहले नैतिकताओं की तुलना और उनका मनोवैज्ञानिक इतिहास (**Typology**) देखा जाना चाहिए (§186)। वे बताते हैं कि हर नैतिकता भीतर की भावनाओं की भाषा होती है (§187) और महान संस्कृतियाँ लंबे अनुशासन और दबाव से बनती हैं, न कि आसान आज़ादी से (§188)। इस औसत दर्जे की भीड़-नैतिकता से बाहर निकलने के लिए वे भविष्य के ’नए दार्शनिकों’ (§203) का आह्वान करते हैं।',
          layer1_whatIsIt:
            'In Part 5 of *Beyond Good and Evil* ("The Natural History of Morals," `§§186–203`), Friedrich Nietzsche refuses to invent another "rational foundation" for morality; instead, he treats existing moralities as psychological and historical phenomena—exposing modern European universalist ethics (Christian, Kantian, utilitarian, democratic) as **herd-animal morality (*Heerdenthier-Moral*)** driven by fear of whatever rises above the average.',
          layer2_whyItMattersAndAnalogy:
            'Moral philosophers like Kant and Mill acted like botanists who only ever saw carrots in their own backyard, declared "this is the universal essence of Plant!", and tried to prove why every garden must grow carrots (`§186`). Nietzsche pulls back the curtain: what Europeans call "morality itself"—universal equality, pity, safety, selflessness—is just *one* local moral type shaped by millennia of social domestication and fear. Imagine a flock of sheep deciding that "goodness" means grazing peacefully together and "evil" means the eagle’s sharp talons: "universal morality" turns out to be the herd’s self-protective survival strategy disguised as eternal Reason.',
          layer3_deepMechanism:
            'Part 5 unfolds in five incisive aphoristic strikes (`§§186–203`): **(1) Typology before Justification (`§186`):** Philosophers naively took their own inherited morality as unproblematic data and hunted for a *Begründung der Moral*; what is needed first is a comparative *natural history* and **typology of morals (*Typenlehre der Moral*)**. **(2) Sign-Language of the Affects (`§187`):** Every morality is a covert symptom of the philosopher’s drives—Kant’s Categorical Imperative speaks the proud affect of obedience: *"What is estimable in me is that I can obey—and with you it shall not be otherwise!"* **(3) Long Compulsion Creates Freedom (`§188`):** Contrary to romantic *laissez-aller*, every morality is a piece of tyranny against "nature" and "reason"; yet precisely **long compulsion (*lange Unfreiheit*)**, narrowing of perspective, and disciplined obedience over millennia produced every subtlety, art, and spiritual elevation in Europe. **(4) Fear & Herd-Animal Morality (`§§199–202`):** Long centuries of herd-obedience bred an innate *commanding-and-obeying* division; once external threats recede (`§201`), fear turns inward against strong, independent, dangerous drives within individuals—branding them "evil" (*böse*) while canonizing harmlessness, pity (*Mitleid*), utility, and equality (`§202`: modern democrats, utilitarians, and socialists all inherit this Christian *Heerdenthier-Moral*). **(5) Call for New Philosophers (`§203`):** Against the modern "degeneration and diminution of man into the perfect herd animal," Nietzsche summons **"new philosophers"** strong enough to initiate a revaluation of values (*Umwertung der Werte*) and deliberately legislate humanity’s future rank-order (*Rangordnung*).',
          layer4_dialecticalObjections:
            'A Kantian or egalitarian defender responds: even if our moral sense *evolved* historically out of fear or social cooperation (genetic genealogy), exposing psychological origins does **not** refute rational validity (the **genetic fallacy**)—arithmetic evolved from counting sheep, yet 2+2=4 remains objectively valid! Nietzsche counters (`§§186–187`) that moral principles are *not* neutral mathematical truths independent of human valuing; they *are* expressions of life-forms and power-drives (*Wille zur Macht*). When a morality pretends to be unconditional "Truth" while actively fostering mediocrity and resentment against human greatness, exposing its life-denying physiological function is a decisive philosophical refutation, not a fallacy.',
          layer5_expertFrontierAndTrap:
            'Guard against two widespread Part 5 misreadings: **(1) Nietzsche is NOT an advocate of impulse-driven lawlessness!** In `§188`, he explicitly praises **long tyranny and self-discipline** ("thou shalt obey someone and for a long time: *else* thou shalt perish") as the indispensable condition of spiritual greatness—his target is *unthinking herd leveling*, not discipline itself! **(2) Watch the exact target of `§202`:** Nietzsche explicitly equates Christian altruism, democratic rights-equality, utilitarianism, and anarchism/socialism as parallel varieties of modern **herd-animal morality**, NOT opposing alternatives!',
          primarySource: 'Friedrich Nietzsche, Beyond Good and Evil (Modern Library 1954), Part 5 (§§186–203)',
          recallAnchor: 'Typology > Justification (§186) → Sign-language of affects (§187) → Long compulsion breeds greatness (§188) → Fear = mother of morals (§201) → Herd-animal morality (§202) → New Philosophers (§203).',
        },
        {
          id: 'u3_c2',
          name: 'Our Virtues, Anti-Hedonism, Redlichkeit, and Revaluation of Values',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Part 7 (’Our Virtues’) में Nietzsche दो बड़ी बातें कहते हैं: एक, सभी पर एक जैसे नियम लागू करना ऊँचे लोगों के साथ अन्याय है क्योंकि गुणों में एक **Order of Rank (*Rangordnung*)** होता है। दूसरा, वे सुखवाद और *Utilitarianism* की निंदा करते हैं जो दुनिया से हर दुख मिटाकर सिर्फ आराम चाहते हैं—जबकि हर बड़ी कला और विचार **महान पीड़ा** की भट्ठी में ही तपकर निकलता है (§225)।',
          simpleDeepHi:
            'पारंपरिक दया या विनम्रता के बजाय Nietzsche मुक्त आत्माओं का सबसे असली सद्गुण **Redlichkeit** (निडर बौद्धिक ईमानदारी, §227) को मानते हैं—जिसके लिए इंसान को अपने ही आरामदायक भ्रमों के प्रति एक किस्म की ’आंतरिक कठोरता’ अपनानी पड़ती है (§§229–230)। यही रास्ता पारंपरिक ’अच्छे और बुरे’ से आगे **Revaluation of Values** (Master बनाम Slave मूल्यांकन, §260) तक जाता है।',
          layer1_whatIsIt:
            'In Part 7 of *Beyond Good and Evil* ("Our Virtues," `§§214–239`), Nietzsche attacks the very idea of universally binding virtues (`§221`), condemns hedonism and utilitarianism for seeking the **abolition of suffering** (`§225`), identifies **intellectual honesty (*Redlichkeit*, `§227`)** and disciplined inner cruelty (`§§229–230`) as the defining virtues of free spirits, and prepares the genealogical contrast between noble and slavish valuations.',
          layer2_whyItMattersAndAnalogy:
            'Utilitarianism assumes without blinking that pleasure is good, suffering is bad, and human progress means padding the world into painless comfort. Nietzsche stops that assumption cold in `§225`: **every deep artist, thinker, and spiritual creator was forged by severe suffering, inner tension, and solitude**. Think of sculpting marble or strengthening muscle: removing every hammer blow and every resistance does not create a masterpiece—it leaves shapeless putty. A philosophy whose ultimate ideal is "no suffering" aims to shrink humanity into contented, fragile creatures incapable of greatness.',
          layer3_deepMechanism:
            'Part 7 sharpens Nietzsche’s critique across four core theses (`§§214–239`): **(1) Order of Rank (*Rangordnung*, `§221`):** Universalizability is unjust toward higher individuals; moralities must bow before an **order of rank** ("What is right for one cannot by any means be right for another"). **(2) Critique of Pleasure/Pain Philosophies (`§225`):** Nietzsche lumps together *"hedonism, or pessimism, or utilitarianism, or eudaimonism"* as **foreground philosophies and naiveties** because they measure the value of things solely by pleasure and pain! Against their goal—*"the abolition of suffering"* (*Abschaffung des Leidens*)—Nietzsche declares: **"The discipline of suffering, of *great* suffering—do you not know that only *this* discipline has created all enhancements of man so far?"** Suffering breeds depth, tension, and creative force (*Schöpfer* vs. mere *Geschöpf* in humanity). **(3) Honesty (*Redlichkeit*, `§§227–230`):** Among free spirits, "our virtue" is **Redlichkeit** (unflinching honesty/probity, refusing comforting metaphysical delusions)—yet even honesty must be guarded by irony and pride lest it stiffen into pious pedantry (`§227`). In `§§229–230`, Nietzsche analyzes high culture as **sublimated cruelty turned inward**—the seeker of knowledge forcing the spirit against its own lazy wish for easy comfort and superficial appearance. **(4) Spiritual *Fatum* & Genealogical Horizon (`§231`, linking to `§260`):** Behind acquired doctrines lies an unteachable "granite of spiritual *fatum*" (`§231`), echoing Nietzsche’s broader **genealogical revaluation (*Umwertung*)**: overturning the reactive **slave-morality** inversion (which defines the dangerous powerful as "evil" and only then calls its meek opposite "good"—explicitly mapped in **Part 9 `§260`**) toward life-affirming **nobility** and embracing necessity (*amor fati*).',
          layer4_dialecticalObjections:
            'Both Millian utilitarians and Annette Baier’s care ethicists raise a piercing rebuttal: celebrating the "discipline of suffering" from an aestheticized philosopher’s study ignores the reality of **senseless, crushing, unchosen suffering**—starvation, abuse, chronic terror, and infant helplessness—which destroys agency rather than creating artistic genius! Moreover, insisting on strict *Rangordnung* risks rationalizing cruelty toward the vulnerable. Nietzsche’s sympathetic interpreters reply that *BGE* `§225` targets **mediocre, comfort-obsessed escapism** and praises **self-overcoming** (*cruelty turned inward* upon one’s own illusions, `§229`), not political tyranny over the weak—though his elitist rhetoric and notorious `§§232–239` remarks remain deeply contested.',
          layer5_expertFrontierAndTrap:
            'Watch this exact **textual-location trap** in *Beyond Good and Evil*: students often associate *BGE* immediately with **Master vs. Slave Morality (*Herren-Moral* vs. *Sklaven-Moral*)** and ***Amor Fati***. Keep the textual map razor-sharp: **(a)** The explicit distinction *Herren-Moral* / *Sklaven-Moral* appears in **Part 9 ("What is Noble?"), `§260`**, and is expanded in *On the Genealogy of Morality* Essay I—while **Parts 5 and 7** diagnose the *herd-animal morality* (`§§199–202`) and *discipline of suffering / Redlichkeit* (`§§225–230`) that enact that critique; **(b)** the exact phrase *amor fati* is coined in *The Gay Science* `§276` (and *Ecce Homo*), though its ethos of affirming necessity resonates with *BGE* `§231` ("spiritual *fatum*") and `§56` (*circulus vitiosus deus*). Never misstate `§260` as being inside Part 5 or Part 7!',
          primarySource: 'Friedrich Nietzsche, Beyond Good and Evil (Modern Library 1954), Part 7 (§§214–239); context of §260 (Part 9)',
          recallAnchor: 'Rangordnung (§221) → Anti-hedonism/utilitarianism & discipline of great suffering (§225) → Redlichkeit & inward cruelty (§§227–230) → Spiritual fatum (§231) → Links to §260 Master/Slave valuation.',
        },
        {
          id: 'u3_c3',
          name: 'Annette Baier’s Feminist Care Critique of Justice-Only Ethics',
          tier: 'Advanced',
          simpleBasicsHi:
            'Annette Baier, Carol Gilligan के विचारों को आगे बढ़ाते हुए Kant और John Rawls जैसे उदारवादी न्याय-सिद्धांतों के चार बड़े अंधे बिंदु (**Blind Spots**) दिखाती हैं: ये सिद्धांत मानते हैं कि समाज बराबर के, आज़ाद और सेहतमंद वयस्कों का एक क्लब है! लेकिन असल दुनिया में बीमार बुजुर्ग, बच्चे और थके हुए देखभाल करने वाले कहाँ गए? बचपन और परिवार के वे रिश्ते हमारी पसंद के *contract* से नहीं बनते, फिर भी उन्हीं पर पूरा समाज टिका होता है।',
          simpleDeepHi:
            'Baier दिखाती हैं कि सिर्फ न्याय पर चलने वाली नैतिकता ठंडी और न्यूनतम होती है (’बस दूसरे को नुकसान मत पहुँचाओ’) और अनदेखे घरेलू श्रम तथा महिलाओं की देखभाल को छिपा लेती है—जबकि खुद Rawls का *sense of justice* भी बचपन में मिले प्यार और देखभाल के बिना पैदा नहीं हो सकता। Kant की भावशून्य दूरी के उलट वे David Hume की तरह भावना और सहानुभूति को नैतिकता के केंद्र में लाती हैं।',
          layer1_whatIsIt:
            'In *"The Need for More than Justice"* (*Contemporary Moral Problems*, pp. 89–96), Annette C. Baier builds on psychologist Carol Gilligan’s distinction between the **justice perspective** and the **care perspective** to expose four structural blind spots in the dominant Western liberal tradition (Plato, Locke, Kant, and John Rawls): treating moral agents as equal, independent, voluntary contractors erases **inequality, infant/elderly dependency, uncompensated care labor, and moral emotion**.',
          layer2_whyItMattersAndAnalogy:
            'Read Kant or Rawls’s *Original Position* and ask: *Where are the babies, the sick grandparents, and the exhausted caregivers?* Justice-only theories imagine society as a meeting of already adult, healthy, independent business partners negotiating fair terms to stay out of each other’s hair! Think of celebrating a marathon runner’s "autonomous individual achievement" while rendering invisible the parents who raised her, the doctors who healed her, and the coaches who trained her—then building an ethical code that only governs handshake contracts between runners on race day. Without care, nobody could ever grow into a "just autonomous contractor" in the first place.',
          layer3_deepMechanism:
            'Baier’s critique proceeds systematically across four moves in her essay: **(1) Gilligan’s Two Voices:** Drawing on Carol Gilligan (*In a Different Voice*), Baier contrasts Kohlberg’s justice-centered moral stages (universal rules, rights, non-interference among equals) with a care-centered orientation (responsiveness, sustaining concrete relationships, preventing hurt). Far from being "immature," the care perspective exposes biases built into Western theory. **(2) Four Blind Spots of Justice-Only Theories:** **(a) Presupposition of Equality & Voluntary Contract:** Liberal justice models relations as **voluntary bargains among rough equals**; yet core human relationships—parent–child, caregiver–frail elder, teacher–pupil—are **unchosen and deeply unequal** in power and vulnerability. **(b) Moral Minimalism ("Coldness"):** Justice sets negative boundaries ("do not infringe my rights"); one can scrupulously respect every contractual right while remaining cold, neglectful, and unloving. **(c) Invisibility of Care & Private Sphere:** Public justice theories ignore the domestic sphere of nurturing work (historically borne disproportionately by women), even though—as Baier acutely notes in **Rawls’s *A Theory of Justice* Part III**—Rawls *himself* depends on loving parental care in childhood to cultivate the adult "sense of justice"! **(d) Exclusion of Moral Emotion & Partiality:** Kantian rationalism treats feelings and personal attachments as suspect heteronomy, whereas Baier turns to **David Hume** (sympathy, natural familial affection, and social artifice) to show that healthy moral agency relies on cultivated care and affective responsiveness.',
          layer4_dialecticalObjections:
            'A Kantian or Rawlsian defender protests: justice frameworks do *not* oppose love or parental care; Rawls intentionally restricts *principles of justice* to the **basic structure of society** so individuals remain free to form loving families, and impartial justice is precisely what protects women and children from domestic tyranny or arbitrary patriarchal whim! Baier accepts the second half—which is why she never rejects justice—yet counters the first half: treating the family as *outside* foundational moral theorizing distorts our very model of **moral agency** as self-sufficient individualism, hides the political injustice of gendered unpaid care labor, and wrongly treats impartial detached rules as the *whole* of mature morality.',
          layer5_expertFrontierAndTrap:
            'Spot two subtle exam traps in Baier’s essay: **(1) Rawls Nuance:** Never claim Rawls ignores families altogether! Baier explicitly notes that Rawls *does* rely on loving family upbringing in **Part III** of *A Theory of Justice* when explaining moral development—her critique is that this crucial care labor stays invisible inside his foundational **Original Position** contract theory in Part I! **(2) Baier’s Philosophical Ally:** Unlike many theorists who cite only Aristotle or Gilligan, Baier explicitly recruits **David Hume** ("the woman’s moral theorist") against Kantian rationalism because Hume rooted ethics in sympathy, natural affections, and trust.',
          primarySource: 'Annette Baier, "The Need for More than Justice," in Contemporary Moral Problems (2000, pp. 89–96)',
          recallAnchor: 'Gilligan (Justice vs. Care) → 4 Blind Spots (Inequality/Unchosen ties; Minimalist coldness; Invisible domestic care sustaining Rawlsian sense of justice; Humean emotion vs. Kantian detachment).',
        },
        {
          id: 'u3_c4',
          name: 'Vulnerability, Relational Moral Agency, and Appropriate Trust Beyond Justice',
          tier: 'Expert',
          simpleBasicsHi:
            'Baier न्याय को खत्म करने की बात नहीं करतीं; उनका प्रस्ताव **’More than Justice’** का एक संतुलन है। अकेला न्याय ठंडा है और असमानता को नहीं देखता; पर अकेली देखभाल (*pure care*) भी खतरनाक हो सकती है क्योंकि उसमें अपनों के प्रति पक्षपात या देखभाल करने वालों (अक्सर महिलाओं) का शोषण हो सकता है। इसलिए वे इन दोनों को जोड़ने के लिए **Appropriate Trust** (सही और गैर-शोषणकारी भरोसा) को बुनियाद बनाती हैं।',
          simpleDeepHi:
            'इस रचनात्मक जोड़ (**synthesis**) में नैतिक कर्ता कोई अकेला अजनबी नहीं, बल्कि एक संबंधपरक व्यक्ति (**’second person’**) है जो दूसरों के साथ रिश्ते में बड़ा होता है। Baier दिखाती हैं कि न्याय हमें भरोसा टूटने पर बचाता है, जबकि देखभाल और भरोसा ही यह तय करते हैं कि किन रिश्तों में न्याय की ज़रूरत क्यों पड़ती है—दोनों मिलकर ही एक पूर्ण मानवीय नैतिकता बनाते हैं।',
          layer1_whatIsIt:
            'Baier’s constructive thesis in *"The Need for More than Justice"* is **integrative, not abolitionist**: neither justice alone nor pure care alone suffices. Pure care without justice breeds favoritism, parochialism, paternalism, and caregiver exploitation; pure justice without care is cold, unstable, and parasitical. Baier proposes **appropriate trust** (non-exploitative, morally decent trust among interdependent "second persons") as the overarching concept capable of uniting **care’s responsiveness** with **justice’s fairness**.',
          layer2_whyItMattersAndAnalogy:
            'Consider two distorted extremes: in a cold bureaucratic hospital where every interaction is governed strictly by signed liability waivers (justice without care), patients feel abandoned and alienated; conversely, in a patriarchal household where a mother sacrifices her health and voice endlessly for family harmony without rights or fair division of labor (care without justice), care collapses into self-erasure and oppression. **Appropriate trust** is what thrives when you know others genuinely care for your vulnerability *and* will not exploit your dependence—combining warm responsiveness with fair moral boundaries.',
          layer3_deepMechanism:
            'Follow the dialectical synthesis closing Baier’s essay: **(1) Why Pure Care Fails Without Justice:** Baier explicitly warns against replacing justice with a purely sentimental care ethic. Unchecked partial care tends toward **parochial favoritism** (caring intensely for insiders while ignoring outsiders), **paternalism** (smothering the cared-for’s emerging autonomy), and **exploitation of caregivers** (leaving women trapped in unequal, unreciprocated self-sacrifice). Justice’s demand for equal respect and fair distribution protects care from becoming oppressive. **(2) Relational Agency ("Second Persons"):** Rather than Kantian noumenal wills inventing morality in isolation, human beings become moral persons only as **"second persons"**—educated into language, conscience, and mutual responsiveness through prolonged early dependence and shared vulnerability. **(3) Appropriate Trust as the Moral Bridge:** Trust involves allowing another person discretionary care over something one values, placing oneself in **vulnerability** to possible harm. Because **trust** can be misplaced or abused (e.g., naive trust in an abuser or exploitative master–servant ties), ethics must distinguish *morally decent, non-exploitative trust* from gullibility or coercion. Appropriate trust requires *both* the care-virtues of attentiveness and goodwill *and* the justice-virtues of trustworthiness, fairness, and respect for limits. **(4) Cross-Unit Contrast with Nietzsche:** Both Nietzsche and Baier dismantle Kantian universalism and utilitarian calculation—yet travel in opposite directions: Nietzsche diagnoses pity (*Mitleid*) and equality as herd sickness in favor of heroic solitary rank (*Rangordnung*), whereas Baier embraces ordinary human **vulnerability, dependency, and relational trust** as the real soil of moral life.',
          layer4_dialecticalObjections:
            'Critics ask: if **trust** depends on assessing whether someone is *trustworthy* and *non-exploitative*, doesn’t defining "appropriate trust" quietly smuggle **justice** back in as the primary criterion deciding which care/trust relations are legitimate? Baier’s response is dialectical rather than linear: she is *not* claiming trust replaces justice or reduces justice to care! Rather, justice and care are co-essential, mutually correcting aspects of one adequate moral psychology—each checking the pathology of the other, with **appropriate trust** naming the mature lived social fabric where impartial rights and partial care harmoniously sustain human vulnerability.',
          layer5_expertFrontierAndTrap:
            'Look closely at the **exact title** of Baier’s paper: *"The Need for **More than** Justice"*—NOT *"Beyond Justice"* and NOT *"Care Against Justice"*! Any MCQ option or essay claiming Baier calls for *abandoning* justice, rights, or Rawlsian fairness altogether is a textbook **Anti-Justice Overstatement Trap**. Equally watch the contrast between *blind trust* and *appropriate trust*: Baier explicitly observes that trust in oppressive or exploitative relationships is morally defective—only **morally decent, non-exploitative trust** bridges care and justice.',
          primarySource: 'Annette Baier, "The Need for More than Justice," in Contemporary Moral Problems (2000, pp. 89–96)',
          recallAnchor: 'Justice alone = cold & blind to dependency; Care alone = parochial & exploitative → Synthesis via "More than Justice": Relational agency ("second persons") + Appropriate (non-exploitative) Trust.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Nietzsche’s Genealogical Critique of Universalist and Utilitarian Morality',
          proponent: 'Friedrich Nietzsche',
          sourceWork: 'Beyond Good and Evil, Parts 5 & 7 (§§186–188, 199–202, 221, 225)',
          premises: [
            'P1 (Morality as Affective Symptom): Moral systems are never detached rational truths, but a "sign-language of the affects" (`§187`) shaped by specific physiological and historical conditions (`§186`).',
            'P2 (Herd-Fear Origin): Modern European morality (Christian altruism, Kantian equality, utilitarianism, socialism) arose from herd-instinct and fear of exceptional, dangerous individuals (`§§199–202`), elevating mediocrity and pity into universal law.',
            'P3 (Hedonistic Superficiality vs. Discipline of Suffering): Hedonism and utilitarianism measure value solely by pleasure/pain and aim to abolish suffering (`§225`), whereas all genuine human elevation has been forged exclusively through "the discipline of *great* suffering."',
          ],
          bridgeRule:
            'A normative standard that universalizes herd-fear while systematically destroying the conditions (rank-order and great suffering) required for higher human excellence must be rejected and revalued.',
          conclusion:
            'Therefore, universalist and utilitarian ethics represent a life-diminishing **herd-animal morality**, calling for "new philosophers" (`§203`) to restore *Rangordnung* (`§221`), *Redlichkeit* (`§227`), and creative value-legislation.',
          classicObjection:
            'Standard moral philosophy raises the **Genetic Fallacy** objection: tracing the psychological origin of equality or empathy to herd-fear does not refute their objective rational validity; moreover, glorifying suffering risks apologetics for social oppression.',
          counterReply:
            'Nietzsche counters (`§§186–188, 225–229`) that values are human creations rooted in health vs. decadence rather than timeless Platonic facts; what condemns herd-morality is not merely its past origin, but its **present anti-creative effect** of shrinking human spirit—whereas Nietzschean suffering refers foremost to disciplined *self-overcoming* (`§229`).',
          simpleSummaryHi:
            'Nietzsche कहते हैं कि नैतिकताएँ कोई शाश्वत सच नहीं बल्कि भावनाओं की संकेत-भाषा (*sign-language of the affects*, `§187`) हैं; आधुनिक यूरोपीय नैतिकता (ईसाई दया, Kant की समानता, उपयोगितावाद) ताकतवर व्यक्तियों के डर और झुंड-प्रवृत्ति (*herd-instinct*) से उपजी है, और सुख-दुख के पैमाने से दुख को मिटाने के चक्कर में इंसान को ऊँचा उठाने वाले बड़े संघर्ष को खत्म करती है। इस पर *Genetic Fallacy* की आपत्ति उठाई जाती है कि किसी मूल्य की उत्पत्ति बताने से उसका सच गलत नहीं होता, तो Nietzsche का जवाब है कि मूल्य कोई Platonic तथ्य नहीं हैं बल्कि स्वास्थ्य और पतन (*decadence*) से बनते हैं—और झुंड-मूल्य ऊँची मानवीय रचनात्मकता का रास्ता रोकते हैं।',
        },
        {
          id: 'u3_arg2',
          title: 'Baier’s Dependency-and-Trust Argument for Integrating Care with Justice',
          proponent: 'Annette C. Baier',
          sourceWork: 'The Need for More than Justice (2000, pp. 89–96)',
          premises: [
            'P1 (Empirical Condition of Human Dependency): Every human being enters life in prolonged, asymmetrical, unchosen dependency and relies on nurturing care both for survival and for acquiring the moral capacities (including Rawls’s "sense of justice") required in adulthood.',
            'P2 (Inadequacy of Justice-Only Models): Liberal justice frameworks (Kantian/Rawlsian) model morality primarily as non-interference and voluntary contract among rough equals—rendering unequal dependency invisible, leaving cold minimalism unchecked, and dismissing moral emotion.',
            'P3 (Inadequacy of Care-Only Models): Care without justice risks parochial favoritism, paternalism, and unfair exploitation of caregivers.',
          ],
          bridgeRule:
            'When two moral perspectives are mutually corrective—justice preventing exploitation inside care, and care sustaining the relational foundations justice presupposes—an adequate ethic must synthesize both.',
          conclusion:
            'Therefore, we need **"more than justice"**: a comprehensive ethic uniting rights/fairness with responsive care through **appropriate, non-exploitative trust** among relational moral agents.',
          classicObjection:
            'Justice theorists reply that family care belongs to supererogatory personal virtue or private affection, whereas moral theory’s *foundational* public job is solely to define enforceable rules of impartial justice.',
          counterReply:
            'Baier replies that treating relational care as merely optional private sentiment misrepresents human personhood itself (which is formed relationally as "second persons") and conceals the political injustice of leaving essential social reproduction unpaid and morally marginalized.',
          simpleSummaryHi:
            'Annette Baier कहती हैं कि हर इंसान जन्म से लंबे समय तक दूसरों पर निर्भर रहता है, जिसे Kant और Rawls जैसे *justice-only* सिद्धांत (जो बराबर और आज़ाद वयस्कों के समझौते पर टिके हैं) अनदेखा कर देते हैं; वहीं बिना *justice* के केवल *care* में भी पक्षपात और देखभाल करने वालों के शोषण का खतरा रहता है। इसलिए वे **’more than justice’** की माँग करती हैं जो अधिकारों और संवेदनशील देखभाल को **appropriate, non-exploitative trust** से जोड़े। न्यायवादी इसे निजी पारिवारिक गुण बताकर अलग रखना चाहते हैं, पर Baier का जवाब है कि इंसान खुद इन्हीं देखभाल वाले रिश्तों में पनपता है, इसलिए यह नैतिकता के केंद्र में है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Heerdenthier-Moral',
          transliteration: 'Herd-Animal Morality (Nietzsche)',
          tradition: 'Nietzschean Genealogy / Critique of Morals',
          literalMeaning: 'Morality of the herd animal',
          technicalMeaning:
            'Nietzsche’s diagnosis in *Beyond Good and Evil* Part 5 (`§§199–202`) of modern European morality—spanning Christianity, Kantian universalism, democracy, and utilitarianism—which masks collective fear of exceptional strength behind ideals of equality, pity, and harmlessness.',
          simpleMeaningHi:
            '*Beyond Good and Evil* Part 5 (`§§199–202`) में Nietzsche का आधुनिक यूरोपीय नैतिकता (ईसाई, Kant, लोकतंत्र, उपयोगितावाद) पर आरोप कि यह ताकतवर व्यक्तियों के डर से पैदा हुई ’झुंड-प्राणी नैतिकता’ है जो दया और बराबरी को आदर्श बनाती है। यह *Rangordnung* के विपरीत है।',
          contrastTerm: 'Rangordnung (Order of Rank) / New Philosophers (§203)',
          sourceAnchor: 'Nietzsche, Beyond Good and Evil, Part 5 (§§199–202)',
        },
        {
          term: 'Rangordnung',
          transliteration: 'Order of Rank (Nietzsche)',
          tradition: 'Nietzschean Critique of Morals',
          literalMeaning: 'Hierarchy or rank-order of values and human types',
          technicalMeaning:
            'Nietzsche’s anti-universalist thesis (`BGE §221`) that moral demands cannot validly equalize all human beings ("what is right for one cannot be right for another") and that higher, creative self-overcoming stands above comfort-seeking mediocrity.',
          simpleMeaningHi:
            'Nietzsche का समानता-विरोधी सिद्धांत (`BGE §221`) कि हर इंसान के लिए एक ही नैतिक नियम सही नहीं हो सकता (’जो एक के लिए सही है वह दूसरे के लिए नहीं हो सकता’), और ऊँचे रचनात्मक स्तरों को मानवीय श्रेणी-क्रम की ज़रूरत होती है।',
          contrastTerm: 'Egalitarian Universalizability (Kant / Utilitarian leveling)',
          sourceAnchor: 'Nietzsche, Beyond Good and Evil, Parts 5 & 7 (§§203, 221)',
        },
        {
          term: 'Redlichkeit',
          transliteration: 'Intellectual Honesty / Probity (Nietzsche)',
          tradition: 'Nietzschean Ethics of Free Spirits',
          literalMeaning: 'Honesty, uprightness, intellectual probity',
          technicalMeaning:
            'Identified in *BGE* Part 7 (`§227`) as "our virtue"—the uncompromising willingness of free spirits to strip away comforting metaphysical illusions, tempered against turning into solemn self-righteous vanity (`§§227–230`).',
          simpleMeaningHi:
            '*BGE* Part 7 (`§227`) में मुक्त आत्माओं का मुख्य सद्गुण—बिना किसी आरामदायक आत्म-छलावे के कठोर बौद्धिक ईमानदारी और खुद की जाँच करना, पर ध्यान रखना कि यह भी खुद को बड़ा मानने का घमंड न बन जाए।',
          contrastTerm: 'Moral Tartuffery / Herd Self-Deception',
          sourceAnchor: 'Nietzsche, Beyond Good and Evil, Part 7 (§§227–230)',
        },
        {
          term: 'Justice vs. Care Perspective',
          transliteration: 'Kohlberg–Gilligan–Baier Typology',
          tradition: 'Feminist Care Ethics',
          literalMeaning: 'Rule/rights orientation vs. relational responsiveness orientation',
          technicalMeaning:
            'Moral orientation contrast adapted by Annette Baier from Carol Gilligan: the **justice perspective** centers impartial rights, autonomy, and fairness among equals, whereas the **care perspective** centers concrete responsibility, vulnerability, and preventing hurt in asymmetrical ties.',
          simpleMeaningHi:
            'Annette Baier द्वारा Carol Gilligan से लिया गया अंतर: *justice perspective* बराबर लोगों के बीच निष्पक्ष अधिकारों और नियमों पर ज़ोर देता है, जबकि *care perspective* रिश्तों, संवेदनशीलता और दूसरों की कमज़ोरी सँभालने पर केंद्रित है।',
          contrastTerm: 'Justice-Only Liberal Contractarianism (Kant / Rawls)',
          sourceAnchor: 'Annette Baier, "The Need for More than Justice" (2000, pp. 89–96)',
        },
        {
          term: 'Appropriate Trust',
          transliteration: 'Non-Exploitative Moral Trust (Baier)',
          tradition: 'Feminist Care Ethics',
          literalMeaning: 'Morally decent reliance on another’s goodwill toward vulnerability',
          technicalMeaning:
            'Baier’s unifying bridge concept (*"The Need for More than Justice"*) connecting care’s acceptance of vulnerability with justice’s protection against oppression, characterizing healthy relational moral agency ("second persons").',
          simpleMeaningHi:
            'Baier का जोड़ने वाला मुख्य विचार (*’The Need for More than Justice’*): ऐसा नैतिक भरोसा जहाँ कमज़ोर की देखभाल में भी शोषण न हो—इस तरह यह *care* और *justice* दोनों को एक साथ लाता है।',
          contrastTerm: 'Mutually Disinterested Contract / Exploitative Dependence',
          sourceAnchor: 'Annette Baier, "The Need for More than Justice" (2000, pp. 89–96)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: INDIAN ETHICS
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Indian Ethics',
      whatThisUnitCovers:
        'Unit 4 explores three towering Indian ethical frameworks where moral action is inseparable from mental purification and liberation (*nibbāna* / *mokṣa*). First, the Pāli Buddhist **Karaṇīya Mettā Sutta** (Khp 9 / Sn 1.8, Piya Tan 1987) sets out preparatory moral virtues and boundless loving-kindness (*mettā*)—radiating like a mother protecting her only child toward all beings, framing the fourfold **Brahmavihāra** (*mettā, karuṇā, muditā, upekkhā*). Second, Umāsvāti’s Jaina **Tattvārtha Sūtra** (Chapter 6, Nathmal Tatia trans. 2007) analyzes **āsrava** (karmic influx) through activity (*yoga*) and passions (*kaṣāya*), grounding strict non-violence (*ahiṃsā*), compassion (*anukampā*), and the vows (*mahāvrata* and *aṇuvrata*) in precise psychological causality. Third, the **Bhagavad Gītā** with Śaṅkarācārya’s *Bhāṣya* (A. Mahadeva Sastri trans. 1901: `2.20`, `2.47–50`, `5.7–12`) weaves the metaphysics of the immortal *Ātman*, **niṣkāma karma** (*samatvaṃ yoga ucyate*, *yogaḥ karmasu kauśalam*), and selfless dedication (*brahmaṇy ādhāya karmāṇi*) into an integrated soteriology of **sattva-śuddhi** (mental purification) leading to steadfast liberation.',
      simpleIntro:
        'Ethics in Indian philosophy is never merely a puzzle about abstract principles; it is a disciplined training of attention, emotion, and action. This unit explores three distinct Indian visions of ethical life. In the Buddhist Karaṇīya Mettā Sutta, ethics grows outward from steady kindness toward every breathing creature, like a mother guarding her only child. In Jain philosopher Umāsvāti’s Tattvārtha Sūtra, careless passions literally stain and weigh down the soul, making ahiṃsā (non-harm) an exact science of mental and bodily restraint. Finally, the Bhagavad Gītā asks how to act boldly in a messy world without letting selfish craving hijack your peace.',
      simpleIntroHi:
        'भारतीय दर्शन में **Ethics** केवल कागज़ी सिद्धांतों की बहस नहीं, बल्कि हमारे ध्यान, भावना और कर्म को संवारने का सधा हुआ अभ्यास है। इस आखिरी unit में हम तीन अलग भारतीय नैतिक दृष्टियाँ देखते हैं। बौद्ध **Karaṇīya Mettā Sutta** में नैतिकता हर प्राणी के प्रति निस्वार्थ मैत्री (*Mettā*) से फैलती है—जैसे एक माँ अपने इकलौते बच्चे की रक्षा करती है। जैन विचारक Umāsvāti के **Tattvārtha Sūtra** में गुस्सा और लोभ जैसे विकार आत्मा पर धूल की तरह कर्म चिपकाते हैं, जिससे **Ahiṃsā** और संयम का सटीक विज्ञान बनता है। और **Bhagavad Gītā** सिखाती है कि कठिन जिम्मेदारियों से भागे बिना, फल की चिंता छोड़े (**Niṣkāma Karma**) कैसे काम किया जाए।',
      readingGuides: [
        {
          citation: 'Karaṇīya Mettā Sutta (trans. Piya Tan, Khp 9 / Sn 1.8)',
          simpleTakeaway:
            'This short Buddhist discourse teaches that genuine goodwill begins with simple daily integrity—being gentle, honest, and easy to satisfy. From that calm foundation, you intentionally radiate mettā (loving-kindness) to all beings, near and far, visible and unseen, wishing them safety and happiness as naturally as a mother protects her single child.',
          deepInsight:
            'The sutta outlines a progression from preparatory moral conduct (sīla—humility, contentment, non-deception) to cultivating the first brahmavihāra (sublime attitude) of boundless mettā. Practicing unconditional friendliness dismantles ego-boundaries and anger, serving both as ethical safeguard and contemplative preparation for insight beyond rebirth.',
          simpleTakeawayHi:
            'यह छोटा बौद्ध सूत्र सिखाता है कि सच्ची भलाई रोज़मर्रा के सरल आचरण—विनम्रता, ईमानदारी और संतोष—से शुरू होती है। इसी शांत ज़मीन से आप चारों दिशाओं के हर प्राणी (चाहे पास हो या दूर, दिखता हो या अनदेखा) के प्रति **Mettā** (मैत्री/करुणा) फैलाते हैं, ठीक वैसे ही जैसे एक माँ जान की बाज़ी लगाकर अपने इकलौते बच्चे की हिफाज़त करती है।',
          deepInsightHi:
            'यह सुत्त प्रारंभिक आचार (**sīla**—ईमानदारी, सरलता, अहिंसा) से पहले **brahmavihāra** यानी असीम **mettā** के ध्यान तक की क्रमबद्ध यात्रा दिखाता है। बिना शर्त मैत्री का अभ्यास अहंकार की दीवारें और द्वेष (*byārosanā*) मिटाता है, जिससे यह नैतिक सुरक्षा के साथ-साथ अंतिम शांति (*nibbāna*) की तैयारी भी बनता है।',
        },
        {
          citation: 'Umāsvāti, Tattvārtha Sūtra (Chapter 6, trans. Nathmal Tatia)',
          simpleTakeaway:
            'Umāsvāti treats ethical behavior like keeping a clean room free of sticky dust. Whenever we act out of anger, pride, deceit, or greed, our thoughts and actions pull subtle karma particles onto the soul. Practicing restraint, truthfulness, and ahiṃsā—careful non-harm toward all life—stops that spiritual buildup at the door.',
          deepInsight:
            'Chapter 6 systematizes the Jain mechanics of āsrava (karmic influx) triggered by yoga (vibrations of mind, speech, and body). The decisive determinant of karmic bondage is intention driven by the four kaṣāyas (passions: anger, pride, deceit, greed), making subtle vigilance in non-violence (ahiṃsā) both an ethical norm and an ontological purification.',
          simpleTakeawayHi:
            'Umāsvāti नैतिक आचरण को कुछ ऐसे समझाते हैं जैसे धूल से अपने घर को साफ रखना। जब भी हम गुस्से, घमंड, छल या लालच में आते हैं, तो हमारे मन, वाणी और शरीर के काम आत्मा पर सूक्ष्म कर्म-कण चिपका देते हैं। इसलिए सावधानी से चलना, सच बोलना और हर जीव के प्रति **Ahiṃsā** (अहिंसा) रखना उस आध्यात्मिक गंदगी को दरवाज़े पर ही रोक देता है।',
          deepInsightHi:
            'अध्याय 6 जैन धर्म के **āsrava** (कर्म का प्रवाह) के तंत्र को **yoga** (मन, वचन, काय की क्रिया) से जोड़ता है। कर्म का बंधन मुख्य रूप से चार **kaṣāyas** (क्रोध, मान, माया, लोभ) से प्रेरित भाव पर निर्भर करता है, जिससे **ahiṃsā** का सूक्ष्म अभ्यास एक साथ नैतिक नियम और आत्मा की शुद्धि का उपाय बन जाता है।',
        },
        {
          citation: 'Bhagavad Gītā (2.20, 2.47–50, 5.7–12) with Śaṅkara’s Commentary (trans. A. Mahadeva Sastri)',
          simpleTakeaway:
            'Facing a painful moral crisis, Arjuna is told by Krishna not to run away from responsibility, nor to obsess over winning or losing. Instead, do your rightful duty with steady focus while letting go of anxious attachment to the payoff. When your ego steps back, work itself becomes peaceful rather than exhausting.',
          deepInsight:
            'Across 2.20, 2.47–50, and 5.7–12, the Gītā grounds niṣkāma karma (desireless action) in the metaphysical immutability of the Ātman (self) that neither slays nor is slain. In Śaṅkara’s Advaita commentary, acting without ego-agency (5.7–12) purifies the mind (citta-śuddhi), harmonizing active engagement with ultimate liberation through non-dual knowledge.',
          simpleTakeawayHi:
            'गहरे नैतिक संकट में खड़े अर्जुन से कृष्ण कहते हैं कि जिम्मेदारी छोड़कर भागो मत, और न ही जीत-हार के नतीजे के पीछे पागल हो। इसके बजाय, फल की बेचैन उम्मीद छोड़कर पूरे ध्यान से अपना कर्तव्य निभाओ। जब आपका अहंकार पीछे हट जाता है, तो काम खुद ही बोझ के बजाय आंतरिक शांति का रास्ता बन जाता है।',
          deepInsightHi:
            'श्लोक 2.20, 2.47–50 और 5.7–12 में गीता **niṣkāma karma** (निष्काम कर्म) को **Ātman** की अमर और निर्विकार प्रकृति (जो न मारती है न मारी जाती है) पर टिकाती है। Śaṅkara अपने अद्वैत भाष्य में दिखाते हैं कि कर्तापन के अहंकार के बिना काम करने से मन की शुद्धि (**citta-śuddhi**) होती है, जो सक्रिय जीवन और ज्ञान-मुक्ति के बीच सेतु बनती है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Karaṇīya Mettā Sutta: Preparatory Conduct and Cultivation of Brahmavihāras',
          tier: 'Basic',
          simpleBasicsHi:
            '*Karaṇīya Mettā Sutta* (Sn 1.8) बताता है कि शांति (*Nibbāna*) चाहने वाले को पहले रोज़मर्रा के 15 गुण अपनाने चाहिए—जैसे सीधा और सच्चा होना (*ujū*), विनम्र (*mudu*) होना, कम चीज़ों में संतुष्ट रहना और छोटा-सा भी गलत काम न करना। फिर एक दीपक की तरह हर दिशा में सभी प्राणियों—कमज़ोर हों या ताकतवर, लंबे हों या छोटे—के लिए **Mettā** (गहरी मैत्री) फैलानी चाहिए।',
          simpleDeepHi:
            'इस सुत्त की सबसे मशहूर उपमा है: जैसे एक माँ अपने इकलौते बच्चे की रक्षा अपनी जान पर खेलकर करती है, वैसे ही हर प्राणी के लिए असीम प्रेम रखना। चलने, खड़े होने, बैठने या लेटने—हर स्थिति में इस जागरूकता को बनाए रखना थेरवाद परंपरा के चार **Brahmavihāras** (*Mettā, Karuṇā, Muditā, Upekkhā*) की शुरुआत करता है और भेदभाव को जड़ से काटता है।',
          layer1_whatIsIt:
            'The *Karaṇīya Mettā Sutta* ("Discourse on What Should Be Done by Way of Loving-Kindness," Khp 9 = Sn 1.8) outlines the moral foundation and meditative radiation of **mettā** (boundless loving-kindness/goodwill) for one aiming at peace (*santaṃ padaṃ* = *nibbāna*). In Theravāda practice, *mettā* inaugurates the four **Brahmavihāras** ("sublime/divine abidings" or *appamaññā*, immeasurables): **mettā** (loving-kindness), **karuṇā** (compassion), **muditā** (sympathetic joy), and **upekkhā** (equanimity).',
          layer2_whyItMattersAndAnalogy:
            'Many ethical theories treat goodwill as a cold duty or polite restraint; the *Mettā Sutta* treats goodwill as an **active, disciplined transformation of heart** extending without border. Think of a pure lamp radiating light equally in every direction—above, below, and across—without asking whether a passerby is friend, stranger, or rival. Yet the *Sutta* also insists you cannot radiate boundless light from a filthy lantern: before singing *"May all beings be happy,"* the opening verses demand everyday honesty, gentleness, contentment, and abstaining from even the tiniest blameworthy act!',
          layer3_deepMechanism:
            'The ten verses of Sn 1.8 move progressively from daily character ethics to liberating mindfulness: **(1) Fifteen Ethical Prerequisites (vv. 1–3a):** One skilled in the good (*atthakusalena*) seeking peace (*santaṃ padaṃ*) must be capable (*sakko*), upright (*ujū*), thoroughly upright (*suhujū*), easy to instruct (*suvaco*), gentle (*mudu*), free of pride (*anatimānī*), contented (*santussako*), easy to support (*subharo*), unburdened by busywork (*appakicco*), light in livelihood (*sallahukavutti*), calm in senses (*santindriyo*), wise (*nipako*), modest (*appagabbho*), unattached to households (*kulesu ananugiddho*), and refrain from even the slightest wrong (*na ca khuddaṃ samācare kiñci*) censured by the wise. **(2) Universal Taxonomy of Loving-Kindness (vv. 3d–5):** Wishing *"May all beings be happy and secure; may all beings be happy-minded!"* (*sukhino vā khemino hontu, sabbe sattā bhavantu sukhitattā*), spanning every class of life: trembling or firm (*tasā vā thāvarā vā*), long, large, medium, short, subtle, or gross, seen or unseen, near or far, already born or seeking birth (*bhūtā vā sambhavesī vā*). **(3) Non-Harm & the Mother–Child Simile (vv. 6–7):** None should deceive or despise another, nor out of anger or ill-will (*byārosanā paṭighasaññā*) wish suffering on another; rather, **just as a mother protects her only child with her very life (*mātā yathā niyaṃ puttam āyusā ekaputtam anurakkhe*)**, one cultivates a boundless heart (*mānasaṃ bhāvaye aparimāṇaṃ*) toward all beings. **(4) Boundless Radiance & Liberation (vv. 8–10):** Radiating *mettā* above, below, and across, unobstructed and free of hostility (*averaṃ*) or rivalry (*asapattaṃ*), whether standing, walking, sitting, or lying down while awake (*etam satiṃ adhiṭṭheyya*)—this is called **"the sublime abiding here" (*brahmam etaṃ vihāraṃ*)**. Virtuous (*sīlavā*), endowed with insight (*dassanena sampanno*), shedding wrong views and sensual greed, one never returns to a womb (*na hi jātu gabbhaseyyaṃ punar eti*). **(5) The Fourfold *Brahmavihāra* Matrix (Piya Tan / Theravāda Tradition):** *Mettā* (goodwill; antidote to ill-will *byāpāda*), *Karuṇā* (compassion for sufferers; antidote to cruelty *vihiṃsā*), *Muditā* (sympathetic joy at others’ flourishing; antidote to envy/discontent *arati*), and *Upekkhā* (impartial equanimity; antidote to clinging *rāga* and aversion *paṭigha*).',
          layer4_dialecticalObjections:
            'A Nietzschean or hard-nosed realist objects that wishing "all beings be happy" and refusing enmity (*averaṃ*) fosters weak sentimentality or gullible passivity; conversely, a care-ethicist asks how a mother’s fiercely *partial* protective love for her *only* child can be generalized impartially to enemies without diluting real intimacy. Theravāda commentators (including Piya Tan) answer both charges precisely: **(a)** the mother–child simile borrows the **depth and uncalculating readiness to protect**, *not* clinging possessiveness (*rāga*)—because v. 10 explicitly removes greed (*kāmesu vineyya gedhaṃ*), and *upekkhā* balances warmth with impartiality; **(b)** cultivating *mettā* is NOT weak sentimentality, because v. 6–8 combine gentle love with unflinching mindfulness (*sati*), non-deception, and moral integrity (*sīla*) that ends rebirth itself.',
          layer5_expertFrontierAndTrap:
            'Catch two high-precision textual details: **(1)** The *Karaṇīya Mettā Sutta* literally names only *mettā* as **"brahmaṃ etaṃ vihāraṃ"** (v. 9)—it does NOT recite all four names (*mettā, karuṇā, muditā, upekkhā*) inside its ten verses; rather, Piya Tan and Theravāda tradition systematically unpack *mettā* as the doorway to the fourfold *Brahmavihāra* (*Appamaññā*) practices! **(2)** Watch v. 10’s soteriological nuance: *"na hi jātu gabbhaseyyaṃ punar eti"* ("never comes again to lie in a womb") signifies attaining at minimum the stage of **non-returner (*anāgāmī*)** (leaving the sensual realm) or *arahantship*—proving *mettā* here is not mere social politeness, but a path uniting ethics (*sīla*), meditation (*samādhi/brahmavihāra*), and liberating wisdom (*dassana*)!',
          primarySource: 'Karaṇīya Mettā Sutta (Khp 9 = Sn 1.8), Piya Tan (1987); Miller (1979); Aronson (1980)',
          recallAnchor: '15 prerequisites (ujū, mudu, no slight wrong) → All beings (tasā/thāvarā) → No deceit/ill-will (byārosanā) → Mother’s only-child simile → Radiance across 4 postures → Brahmaṃ vihāraṃ (Mettā, Karuṇā, Muditā, Upekkhā).',
        },
        {
          id: 'u4_c2',
          name: 'Umāsvāti’s Tattvārtha Sūtra (Ch. 6): Yoga, Kaṣāya, Āsrava, and Ahiṃsā Ethics',
          tier: 'Intermediate',
          simpleBasicsHi:
            '*Tattvārtha Sūtra* के छठे अध्याय में Umāsvāti बताते हैं कि हमारे शरीर, वाणी और मन की गति (**Yoga**) से कर्म के कण आत्मा की ओर आते हैं—इसे **Āsrava** कहते हैं। इसे ऐसे समझिए कि खिड़की खोलने से धूल घर में आती है; पर वह धूल दीवारों पर चिपकेगी या उड़ जाएगी, यह इस बात पर निर्भर है कि दीवारों पर चार विकारों (**Kaṣāyas**—क्रोध, मान, माया, लोभ) का तेल लगा है या नहीं!',
          simpleDeepHi:
            'सूत्र 6.4 के अनुसार *Kaṣāya* सहित कर्म से लंबा बंधन (**Sāmparāyika Āsrava**) होता है, जबकि बिना विकार के सहज क्रिया (**Īryāpatha**) से कर्म तुरंत झड़ जाते हैं। अच्छे भाव (*śubha*) से *Puṇya* और बुरे से *Pāpa* आता है। सूत्र 6.7 कर्म-प्रवाह की तीव्रता तय करने वाले चार कारण बताता है, जो आगे **Ahiṃsā** और पांच *Vratas* (व्रतों) की व्यावहारिक नैतिकता को मज़बूत आधार देते हैं।',
          layer1_whatIsIt:
            'In Chapter 6 of the *Tattvārtha Sūtra* ("That Which Is," trans. Nathmal Tatia 2007), Umāsvāti systematically explains **āsrava** (the **influx of subtle karmic matter into the soul**) as the causal pivot between ethics and bondage: activity of body, speech, and mind (**yoga**, `6.1–2`) opens the channel for karma, while **passions (*kaṣāya*)** determine whether that influx binds the soul in transmigration (*sāmparāyika*) or passes harmlessly without bondage (*īryāpatha*, `6.4`).',
          layer2_whyItMattersAndAnalogy:
            'Imagine a house surrounded by fine desert dust: opening the doors and windows (bodily, vocal, and mental activity = *yoga*) lets dust drift inside (*āsrava*). Yet **whether the dust sticks permanently to the walls depends on whether the walls are smeared with wet oil/glue (*kaṣāya*: anger, pride, deceit, greed)**! A person smeared with passion traps karmic particles into enduring bondage (*sāmparāyika*); an enlightened *kevalin* whose walls are completely dry still moves and speaks (*īryāpatha yoga*), so dust enters and immediately falls away without sticking (`6.4`). This oil-and-dust image shows why Jaina ethics fuses outer non-violence (*ahiṃsā*) with deep inward purification of intent.',
          layer3_deepMechanism:
            'Trace Umāsvāti’s exact structure in *Tattvārtha Sūtra* Chapter 6: **(1) Mechanism of *Yoga* & *Āsrava* (`6.1–3`):** *Kāya-vāṅ-manaḥ-karma yogaḥ* ("Activity is the action of body, speech, and mind"); *sa āsravaḥ* ("that activity is karmic influx"). Virtuous activity (*śubha*) draws merit (*puṇya*), while unwholesome activity (*aśubha*) draws demerit (*pāpa*). **(2) Passionate vs. Passionless Influx (`6.4`):** Activity accompanied by **kaṣāya** (anger *krodha*, pride *māna*, deceit *māyā*, greed *lobha*) causes **sāmparāyika āsrava** (long-term transmigration-binding influx), whereas passionless activity (*akaṣāya*) causes **īryāpatha āsrava** (momentary, non-binding contact). **(3) Sources & Four Intensity Determinants (`6.5–10`):** Passionate influx arises from the 5 senses, 4 passions (*kaṣāya*), 5 **avratas** (non-restraints: injury *hiṃsā*, falsehood, stealing, unchastity, possessiveness *parigraha*), and 25 *kriyās*. Crucially, `6.7` enumerates four variables governing karmic weight: **intensity of mental state/feeling (*tīvra-manda-bhāva*)**, **knowing vs. unknowing (*jñātājñāta*)**, **substratum/living vs. non-living target (*adhikaraṇa*)**, and **effort/energy (*vīrya*)**. Commentaries unpack *jīva-adhikaraṇa* via **intent (*saṃrambha*), preparation (*samārambha*), and execution (*ārambha*)**, done oneself (*kṛta*), instigated (*kārita*), or approved (*anumata*), multiplied by the 4 passions. **(4) Karma Types & Ethics of *Ahiṃsā* / *Vratas* (`6.11–27`):** Pain-bearing karma (*asātā-vedanīya*) flows from suffering, grief, agony, weeping, killing (*vadha*), and lamentation in oneself or others; pleasure-bearing karma (*sātā-vedanīya*) flows from **compassion (*anukampā*) toward all living beings and vow-observers**, charity (*dāna*), and equanimity! Deceit (*māyā*) and excessive **possessiveness (*parigraha*) and injury (*ārambha*)** cause lower/animal or hellish lifespans, whereas straightforwardness (*ārjava*) and humility (*mārdava*) yield auspicious states. Thus eliminating the 5 *avratas* diagnosed in Ch. 6 directly grounds the five **Vratas** (*ahiṃsā, satya, asteya, brahmacarya, aparigraha*)—practiced unconditionally as **Mahāvratas** (great vows) by mendicants and proportionately as **Aṇuvratas** (small vows) by householders (systematically codified in Ch. 7).',
          layer4_dialecticalObjections:
            'Critics (such as early Buddhist and modern consequentialist thinkers) charge Jaina ethics with **excessive physical rigorism**: if stepping accidentally on an unseen microbe causes *āsrava* regardless of benevolence, does Jainism collapse ethics into mechanical physics rather than moral intention? Umāsvāti’s Chapter 6 refutes this caricature straight from the root text! First, `6.4` declares **kaṣāya (passion)**—a purely psychological state of greed, anger, pride, or deceit—to be the decisive factor turning neutral vibration (*īryāpatha*) into binding karma (*sāmparāyika*). Second, `6.7` explicitly lists **intensity of emotion (*tīvra-manda-bhāva*)** and **knowing vs. unknowing (*jñāta-ajñāta*)** as core determinants of karmic gravity, proving intention and awareness (*bhāva-hiṃsā* alongside *dravya-hiṃsā*) anchor Jaina responsibility.',
          layer5_expertFrontierAndTrap:
            'Two precision checkpoints for DU exams: **(1) Chapter 6 vs. Chapter 7 Boundary:** The formal taxonomy of **five *vratas* divided into *Mahāvratas* and *Aṇuvratas*** appears in **Chapter 7** (`7.1–2`), while **Chapter 6** analyzes their opposites—the **five *avratas* (non-restraints)**, *vadha* (killing), *parigraha* (possessiveness), *ārambha* (harmful undertaking), and *anukampā* (compassion)—showing *why* the vows are karmically necessary! **(2) Do NOT equate *āsrava* exclusively with *evil* (`pāpa`):** In `6.3`, *śubha yoga* (virtuous activity, compassion, charity) still causes **āsrava of *puṇya* (merit)**! Even meritorious *puṇya* binds the soul in *saṃsāra* unless passions are conquered and stoppage (*saṃvara*) + shedding (*nirjarā*) occur.',
          primarySource: 'Umāsvāti, Tattvārtha Sūtra Ch. 6 (Nathmal Tatia trans. 2007)',
          recallAnchor: 'Yoga (body/speech/mind = Āsrava, 6.1–2) → Śubha=Puṇya / Aśubha=Pāpa (6.3) → Kaṣāya makes Sāmparāyika vs. Akaṣāya = Īryāpatha (6.4) → 4 factors (6.7) → Avratas & Anukampā → grounds Ahiṃsā/Vratas.',
        },
        {
          id: 'u4_c3',
          name: 'Immutability of Ātman and Niṣkāma Karma in Bhagavad Gītā (2.20, 2.47–50)',
          tier: 'Advanced',
          simpleBasicsHi:
            '*Bhagavad Gītā* के दूसरे अध्याय में कृष्ण दो गहरी बातों को जोड़ते हैं: पहले (`2.20`) वे बताते हैं कि शरीर के गिरने पर भी **Ātman** (आत्मा) अजन्मा, शाश्वत और अमर है—उसमें कोई बदलाव नहीं आता। फिर (`2.47–50`) वे **Niṣkāma Karma** का प्रसिद्ध सूत्र देते हैं: आपका अधिकार सिर्फ कर्म करने पर है, उसके फल पर नहीं; सफलता-असफलता में समभाव (**Samatvam**) रखना ही असली योग और काम करने की कुशलता (*karmasu kauśalam*) है।',
          simpleDeepHi:
            'Śaṅkara के *Bhāṣya* के साथ देखें तो `2.20` आत्मा को शरीर के छह विकारों (जन्म, वृद्धि, क्षय आदि) से परे दिखाकर कर्ता के डर और मोह को काटता है। श्लोक `2.47–50` न केवल निष्क्रियता (*akarma*) से रोकता है, बल्कि फल की लालच से काम करने वालों को बेचारा (*kṛpaṇāḥ phalahetavaḥ*) बताता है—समभाव से किया कर्म अच्छे-बुरे दोनों बंधनों से ऊपर उठ जाता है।',
          layer1_whatIsIt:
            'At the ethical turning point of the *Bhagavad Gītā*, Krṣṇa pairs the metaphysical immortality of the Self (**`2.20`**: *Ātman* is unborn, eternal, changeless, unslain when the body falls) with **niṣkāma karma / karma-yoga** (**`2.47–50`**): one’s moral competence (*adhikāra*) extends **strictly to action (*karma*), never to its fruits (*phala*)**, cultivating equanimity (**samatvaṃ yoga ucyate**, `2.48`) and "skill in action" (**yogaḥ karmasu kauśalam**, `2.50`) rather than cowardly inaction (*akarma*).',
          layer2_whyItMattersAndAnalogy:
            'Why do moral agents burn out, freeze in anxiety, or compromise truth when outcomes look bleak? Because we treat personal victory or praise (*phala*) as the engine of action—so whenever success looks uncertain, duty collapses. Think of an expert surgeon operating in an emergency ward: if she obsesses anxiously over whether the patient’s family will sue or praise her, her hands tremble; if she throws down the scalpel to stay "uninvolved" (*akarma*), the patient dies. True **skill in action (*karmasu kauśalam*)** means pouring focused care into performing one’s rightful duty (*svadharma*) cleanly, while surrendering egoistic ownership over outcomes.',
          layer3_deepMechanism:
            'Unpack `2.20` and `2.47–50` together with Śaṅkarācārya’s *Bhāṣya* (Mahadeva Sastri trans.): **(1) Metaphysical Ground (`2.20`):** *Na jāyate mriyate vā kadācit... na hanyate hanyamāne śarīre*—the *Ātman* is unborn (*aja*), eternal (*nitya*), unchanging (*śāśvata*), ancient (*purāṇa*), utterly untouched by the six bodily modifications (*ṣaḍ-bhāva-vikāra*: birth, existence, growth, change, decay, destruction, cited by Śaṅkara). Agency, birth, and slaughter belong strictly to the empirical body–mind *upādhis*, dissolving Arjuna’s delusion (*moha*) of destroying eternal selves (though Śaṅkara carefully clarifies in `2.11, 2.21` that *Ātman*’s immortality does NOT sanction arbitrary killing—it removes grief so one may grasp true *dharma*). **(2) The Fourfold Principle of `2.47`:** (i) *Karmaṇy evādhikāras te*—your qualification/competence is to action alone; (ii) *mā phaleṣu kadācana*—never to the fruits at any time; (iii) *mā karma-phala-hetur bhūḥ*—never make the fruit of action your motive (acting *for* reward); (iv) *mā te saṅgo ’stv akarmaṇi*—nor be attached to inaction. **(3) Equanimity & Wisdom (`2.48–50`):** Standing firm in Yoga (*yogasthaḥ*), abandoning attachment (*saṅgaṃ tyaktvā*), even-minded in success and failure (**samatvaṃ yoga ucyate**, `2.48`). Action spurred by craving for fruit (*kāmya-karma*) is vastly inferior to **Buddhi-yoga** (discriminative wisdom/equanimity), and *"wretched are those whose motive is the fruit (*kṛpaṇāḥ phalahetavaḥ*)"* (`2.49`). One endowed with *buddhi-yoga* casts off **both merit (*sukṛta*) and demerit (*duṣkṛta*)** here and now (`2.50`), proving **yogaḥ karmasu kauśalam**—the skill by which normally binding duty ceases to bind! **(4) Śaṅkara’s Crucial Qualification:** In his *Bhāṣya* on `2.47`, Śaṅkara notes Arjuna’s *adhikāra* is specifically for **karma-niṣṭhā** (action without desire, offered as *Īśvarārtha*—for the Lord’s sake), NOT yet pure *jñāna-niṣṭhā*; non-attached *karma-yoga* purifies the mind toward the steady wisdom (*sthitaprajña*) immediately elaborated in `2.54–72`.',
          layer4_dialecticalObjections:
            'Two classic objections confront `2.47–50`: **(a) Psychological Impossibility (Mīmāṃsā / Empiricist Critique):** Pūrva Mīmāṃsā thinkers (*prayojanam anuddiśya na mando ’pi pravartate*) insist not even a fool acts without aiming at some result (*phala*), so "desireless action" is impossible! **(b) Kantian Comparison:** Does *niṣkāma karma* merely mirror Kant’s Categorical Imperative ("duty for duty’s sake")? Śaṅkara’s *Bhāṣya* answers both cleanly: *niṣkāma karma* does **NOT** mean "acting without conscious purpose or blind automatism"; the *karma-yogin* acts consciously for **world-order (*svadharma*)** and **dedication to the Lord (*Īśvarārtha*)** solely for **mental purification (*sattva-śuddhi*)**, renouncing *selfish craving for personal fruit* (*phala-tṛṣṇā*). And unlike Kant—where moral duty stops at an unbridgeable gulf between finite inclination and infinite holiness—the *Gītā* roots *samatva* in the liberating non-agency of eternal *Ātman* (`2.20`) leading to transcendence of both *puṇya* and *pāpa* (`2.50`).',
          layer5_expertFrontierAndTrap:
            'Beware three fatal traps on `2.20` and `2.47–50`: **(1)** `2.50` says the *buddhiyukta* casts off **BOTH *sukṛta* (good deeds/merit) AND *duṣkṛta* (evil deeds/demerit)**—students often miss why even *sukṛta* is abandoned (because selfish *puṇya* still keeps the soul spinning in *saṃsāra*!). **(2)** *Niṣkāma karma* rejects **motive-from-fruit** (*phala-hetu*), **NEVER** action itself (*mā te saṅgo ’stv akarmaṇi*)—stopping duty out of laziness is explicitly forbidden! **(3)** *Sthitaprajña* (the person of steady wisdom) is famously elaborated immediately *after* `2.50`, at **`2.54–72`**; keep `2.47–50` anchored accurately to *karma-yoga*, *buddhi-yoga*, *samatva*, and *karmasu kauśalam*.',
          primarySource: 'Bhagavad Gītā 2.20, 2.47–50 with Śaṅkarācārya’s Bhāṣya (Mahadeva Sastri trans. 1901)',
          recallAnchor: '2.20 (Ātman untouched by 6 vikāras) → 2.47 (Adhikāra to karma alone, no phala-hetu, no akarma) → 2.48 (Samatvam) → 2.49 (Kṛpaṇāḥ phalahetavaḥ) → 2.50 (Casts off both sukṛta & duṣkṛta; karmasu kauśalam).',
        },
        {
          id: 'u4_c4',
          name: 'Actionless Purity Within Action: Bhagavad Gītā 5.7–12 and Śaṅkara’s Advaita Synthesis',
          tier: 'Expert',
          simpleBasicsHi:
            '*Gītā* `5.7–12` में कृष्ण दिखाते हैं कि एक व्यक्ति समाज के बीच सक्रिय रहते हुए भी कर्मों के दाग से कैसे बचा रह सकता है: ठीक वैसे ही जैसे **कमल का पत्ता पानी में रहकर भी गीला नहीं होता** (*padmapatram ivāmbhasā*, `5.10`)। इसके लिए वह सब जीवों में एक ही आत्मा देखता है और मानता है कि देखना-सुनना-चलना केवल इंद्रियों का काम है, ’मैं’ कुछ नहीं कर रहा (`5.8–9`)।',
          simpleDeepHi:
            'Śaṅkara इस हिस्से में *Karma-yoga* और *Jñāna-niṣṭhā* का सुंदर तालमेल बैठाते हैं: साधक बिना ’मेरेपन’ के अहंकार के केवल मन की शुद्धि (**Sattva-śuddhi / Ātma-śuddhi**, `5.11`) के लिए कर्म करता है और सब कुछ ब्रह्म को समर्पित कर देता है। फल की आसक्ति छोड़कर किया गया कर्म शुद्ध चित्त के माध्यम से ज्ञान और स्थायी शांति (**Naiṣṭhikī śānti**, `5.12`) तक ले जाता है।',
          layer1_whatIsIt:
            'In *Bhagavad Gītā* `5.7–12`, Kṛṣṇa demonstrates how an engaged actor remains utterly untainted by karmic stain—like a **lotus leaf untouched by water (*padmapatram ivāmbhasā*, `5.10`)**—by acting without egoistic ownership (`5.7, 5.11`), recognizing that sensory functions belong solely to nature rather than the Self (`5.8–9`), dedicating all actions to Brahman (`5.10`), and working solely for **self-purification (*ātma-śuddhaye*, `5.11`)** to attain **steadfast peace (*śāntim naiṣṭhikīm*, `5.12`)**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine swimming in muddy water versus walking across a rainy pond as a lotus leaf: water touches the lotus leaf’s surface continuously, yet slides off without soaking or staining a single fiber. How can a moral agent remain active in messy social, political, and family duties without absorbing anxiety, arrogance, and karmic stain? Because stain (*lipya*) arises NOT from bare physical movement, but from ego-clinging (*"I am the doer; this result is mine"*). Once action is offered to Brahman for inner purification alone, even intense engagement turns liberating.',
          layer3_deepMechanism:
            'In Mahadeva Sastri’s translation of **Śaṅkarācārya’s *Bhāṣya* on `5.7–12`**, Śaṅkara executes a dazzlingly precise two-level exegesis resolving *karma-yoga* and *jñāna-niṣṭhā*: **(1) The Pure Karma-Yogin (`5.7`):** Endowed with Yoga (*yogayukta*), pure-minded (*viśuddhātmā*), self-controlled (*vijitātmā*), sense-conquering (*jitendriyaḥ*), realizing one’s Self as the Self of all beings (*sarva-bhūtātma-bhūtātmā*), **"even while acting, one is not tainted (*kurvann api na lipyate*)."** **(2) Śaṅkara’s Pivot to the *Tattvavit* (`5.8–9`):** Crucially, Śaṅkara marks `5.8–9` not as an ordinary *karma-yogin*’s attitude, but as the realized wisdom of the **knower of ultimate truth (*paramārtha-darśin / tattvavit*)**: while seeing, hearing, touching, speaking, breathing, or opening/closing eyes, the sage reflects **"I do nothing at all" (*naiva kiñcit karomi*)**, holding fast to the insight that **the senses merely operate upon sense-objects (*indriyāṇīndriyārtheṣu vartante*)** while immutable *Ātman* remains utterly non-agent! **(3) Dedicated Action & the Lotus Leaf (`5.10–11`):** Returning to the *karma-yogin* not yet established in full *tattva-jñāna*, `5.10` teaches that one who acts dedicating all deeds to Brahman/Īśvara (*brahmaṇy ādhāya karmāṇi*)—like a servant acting strictly for a master without personal greed—is **untainted by sin (*pāpena*) like a lotus leaf by water**. In `5.11`, *yogins* act with body, mind, intellect, or *"even mere senses"* (**kevalair indriyair api**) solely for **ātma-śuddhaye**. Here Śaṅkara delivers two masterstrokes: *kevalaiḥ* qualifies body, mind, intellect, and senses alike as **devoid of *mama-buddhi* (ego-possessiveness)**; and *ātma-śuddhaye* means **sattva-śuddhi** (purification of the internal mind/heart)! **(4) Liberation Sequence (`5.12`):** The *yukta* (integrated actor), abandoning fruit, attains **śāntim naiṣṭhikīm** (steadfast *mokṣa*)—which Śaṅkara explicitly unpacks as a four-step causal chain: **karma-yoga → *sattva-śuddhi* (purity of mind) → *jñāna-prāpti* (rise of Self-knowledge) → *sarva-karma-sannyāsa* (renunciation of all action) → *mokṣa***! By contrast, the *ayukta* driven by desire (*kāmakāreṇa*) clings to fruits and is **bound (*nibadhyate*)**.',
          layer4_dialecticalObjections:
            'Rāmānuja (*Viśiṣṭādvaita*), Tilak (*Gītā-Rahasya*), and modern *karma-yoga* activists challenge Śaṅkara’s sharp separation in `5.8–12`: doesn’t the *Gītā* teach **jñāna–karma–samuccaya** (lifelong combination of knowledge and action until death) rather than demoting action to a preparatory purifier (*sattva-śuddhi*) eventually transcended in *sannyāsa*? Śaṅkara’s reply rests squarely on `5.8–9` and `5.11–12`: if action *itself* directly produced *mokṣa*, why does `5.8–9` define the *tattvavit* as perceiving **"I do nothing at all"** (`naiva kiñcit karomi`), and why does `5.11` state that *yogins* perform action specifically **"for self-purification (*ātma-śuddhaye*)"**? Because an infinite, unproduced reality (*mokṣa*) cannot be manufactured as a finite product (*kārya*) of ritual or moral acts; action purifies the cognitive mirror (*sattva-śuddhi*) so *jñāna* can reveal the ever-free *Ātman*.',
          layer5_expertFrontierAndTrap:
            'Master these three Śaṅkara-bhāṣya traps from Mahadeva Sastri (1901): **(1) Structural Split in `5.8–9` vs. `5.10–12`:** Never lump `5.8–9` ("*naiva kiñcit karomi*") blindly into the same stage as `5.10–12`; Śaṅkara explicitly states `5.8–9` describes the *tattvavit / sāṅkhya* (*paramārtha-darśin*), whereas `5.10–12` guides the *karma-yogin* toward *sattva-śuddhi*! **(2) Meaning of *Kevalair indriyair* (`5.11`):** It does NOT mean "acting physically with disconnected senses"; Śaṅkara glosses *kevalaiḥ* as **"free from *mamatva* / egoistic sense of ownership"** across body, mind, intellect, and senses. **(3) Four-Step Chain of *Śānti* (`5.12`):** For Śaṅkara, *yuktaḥ... śāntim āpnoti naiṣṭhikīm* is NOT immediate action-induced liberation without *jñāna*; it denotes sequential liberation via *sattva-śuddhi → jñāna → karma-sannyāsa → mokṣa*.',
          primarySource: 'Bhagavad Gītā 5.7–12 with Śaṅkarācārya’s Bhāṣya (Mahadeva Sastri trans. 1901)',
          recallAnchor: '5.7 (Sarva-bhūtātma, na lipyate) → 5.8–9 (Tattvavit: "naiva kiñcit karomi") → 5.10 (Lotus leaf) → 5.11 (Kevalaiḥ = no ego; ātma-śuddhaye = sattva-śuddhi) → 5.12 (Naiṣṭhikī śānti via jñāna vs. ayukta bound).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Umāsvāti’s Psychological Criterion of Karmic Bondage (Kaṣāya over Bare Action)',
          proponent: 'Umāsvāti (with Pūjyapāda & Siddhasenagaṇi)',
          sourceWork: 'Tattvārtha Sūtra 6.1–4, 6.7 (Tatia trans. 2007)',
          premises: [
            'P1 (Action as Karmic Channel): All vibration/activity of body, speech, and mind constitutes *yoga*, which is the influx (*āsrava*) of subtle karmic matter into the soul (`6.1–2`).',
            'P2 (Dual Modes of Influx): Activity divides exhaustively into activity accompanied by passions (*sakaṣāya*: anger, pride, deceit, greed) and activity devoid of passions (*akaṣāya*, `6.4`).',
            'P3 (Differential Karmic Effect): Passion-free activity (*akaṣāya*) yields solely instantaneous, non-binding influx (*īryāpatha āsrava*), whereas passionate activity (*sakaṣāya*) binds long-term transmigration-producing karma (*sāmparāyika āsrava*, `6.4`), whose gravity scales with mental intensity and awareness (`6.7`).',
          ],
          bridgeRule:
            'Because *yoga* without *kaṣāya* fails to produce enduring bondage while *yoga* fused with *kaṣāya* binds the soul, *kaṣāya* (passion/intent) is the necessary psychological condition of karmic bondage.',
          conclusion:
            'Therefore, Jaina ethics of *ahiṃsā* and the *vratas* targets not bare physical motion alone, but the eradication of inner passions (*kaṣāya*) and careless non-restraint (*avrata*).',
          classicObjection:
            'Critics argue that if an enlightened *kevalin* still moves and breathes (*yoga*), they must keep accumulating new karmic bondage, trapping even liberated beings in *saṃsāra*; conversely, critics claim Jainism punishes unintentional biological movement.',
          counterReply:
            'Umāsvāti’s `6.4` and `6.7` neutralize both objections cleanly: the *kevalin*’s *akaṣāya* activity triggers only *īryāpatha* influx (instantly shed without sticky bondage), while ordinary agents’ karmic gravity explicitly depends on *tīvra-manda-bhāva* (passion intensity) and *jñātājñāta* (knowing vs. unknowing, `6.7`).',
          simpleSummaryHi:
            'Umāsvāti के अनुसार शरीर, वाणी और मन की हर हलचल (*yoga*) से कर्म-कणों का प्रवाह (*āsrava*) होता है, पर यह दो तरह का है: बिना कषाय (*akaṣāya*) वाला काम सिर्फ पल भर का *īryāpatha āsrava* लाता है जो बंधता नहीं, जबकि क्रोध-मान-माया-लोभ (*kaṣāya*) के साथ वाला काम जन्म-मरण में बाँधने वाला *sāmparāyika āsrava* बनता है। इसलिए जैन अहिंसा और व्रतों का असली निशाना बाहरी हरकत नहीं बल्कि भीतरी *kaṣāya* और *avrata* को मिटाना है। अगर कोई पूछे कि फिर तो *kevalin* भी चलते-बोलते रहने से नया कर्म बाँध लेंगे, तो `6.4` और `6.7` साफ करते हैं कि कषाय न होने से उनके कर्म जुड़ते नहीं बल्कि तुरंत झड़ जाते हैं।',
        },
        {
          id: 'u4_arg2',
          title: 'The Gītā–Śaṅkara Argument from Niṣkāma Karma to Liberation (Śāntim Naiṣṭhikīm)',
          proponent: 'Kṛṣṇa & Ādi Śaṅkarācārya',
          sourceWork: 'Bhagavad Gītā 2.20, 2.47–50, 5.7–12 & Śaṅkara-bhāṣya (Mahadeva Sastri trans.)',
          premises: [
            'P1 (Non-Agency of Eternal Ātman): The true Self (*Ātman*) is unborn, eternal, and exempt from all bodily modifications (`2.20`), so real agency belongs strictly to the sensory–mental apparatus (*indriyāṇīndriyārtheṣu vartante*, `5.8–9`).',
            'P2 (Bondage via Fruit-Desire): Action performed under desire (*kāmakāra*) and egoistic attachment to fruits (*phala-hetu*) binds the actor (*ayuktaḥ... nibadhyate*, `5.12`) through merit and demerit (*sukṛta–duṣkṛta*).',
            'P3 (Selfless Dedication as Purifier): Performing obligatory duty with equanimity (*samatva*, `2.48`), dedicating all deeds to Brahman (`5.10`) devoid of ego-ownership (`5.11`), leaves the actor untainted like a lotus leaf and purifies the mind (*ātma-śuddhaye / sattva-śuddhi*).',
          ],
          bridgeRule:
            'According to Śaṅkara’s *Bhāṣya* on `5.11–12`, only a purified mind (*sattva-śuddhi*) becomes fit to receive liberating Self-knowledge (*jñāna*), which dissolves all *avidyā*-driven bondage.',
          conclusion:
            'Therefore, *niṣkāma karma* neither causes inaction nor directly manufactures *mokṣa* mechanically; rather, acting without fruit-desire achieves *sattva-śuddhi*, leading sequentially through *jñāna* to **steadfast peace (*śāntim naiṣṭhikīm*)** (`5.12`).',
          classicObjection:
            'Pūrva Mīmāṃsā and activist commentators object that purposeless action without aiming at any *phala* is psychologically impossible (*prayojanam anuddiśya na mando ’pi pravartate*), or else that *karma* itself must co-cause liberation alongside *jñāna* (*samuccaya*).',
          counterReply:
            'Śaṅkara replies that *niṣkāma karma* retains an elevated purpose—**dedication to Īśvara/Brahman (*Īśvarārtha*) for *sattva-śuddhi***—rejecting only *egoistic craving*; yet once *jñāna* reveals the non-agent *Ātman* (`2.20, 5.8–9`), action ceases as a direct instrument of liberation because *mokṣa* is eternal recognition, not a produced effect.',
          simpleSummaryHi:
            '*Bhagavad Gītā* और Śaṅkara दिखाते हैं कि असली *Ātman* अजन्मा और अकर्ता है (`2.20`), जबकि फल की इच्छा (*kāmakāra*) से किया गया काम ही बंधन लाता है; इसलिए समभाव (*samatva*, `2.48`) के साथ ईश्वर को समर्पित करके किया गया *niṣkāma karma* मन को शुद्ध (*sattva-śuddhi*) करता है जिससे आगे आत्म-ज्ञान (*jñāna*) होकर परम शांति (*śāntim naiṣṭhikīm*) मिलती है। Mīmāṃsā वाले पूछते हैं कि बिना किसी फल की उम्मीद के इंसान काम कैसे कर सकता है (`prayojanam anuddiśya`), तो Śaṅkara जवाब देते हैं कि यहाँ एक ऊँचा उद्देश्य मौजूद है—स्वार्थपूर्ण बाहरी फल छोड़कर *sattva-śuddhi* के लिए ईश्वर-समर्पण (*Īśvarārtha*)।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Brahmavihāra',
          transliteration: 'ब्रह्मविहार (Pāli: Brahmavihārā)',
          tradition: 'Theravāda Buddhist Ethics',
          literalMeaning: 'Sublime / divine abidings or modes of dwelling',
          technicalMeaning:
            'Four boundless meditative virtues (*appamaññā*)—**mettā** (loving-kindness), **karuṇā** (compassion), **muditā** (sympathetic joy), and **upekkhā** (equanimity)—inaugurated by *mettā* as **"brahmaṃ etaṃ vihāraṃ"** in *Karaṇīya Mettā Sutta* (Sn 1.8 v. 9).',
          simpleMeaningHi:
            'चार असीमित ध्यान-गुण (*appamaññā*)—**mettā** (मैत्री), **karuṇā** (करुणा), **muditā** (मुदिता) और **upekkhā** (उपेक्षा/समता)—जिनकी शुरुआत *Mettā Sutta* v. 9 में *’brahmaṃ etaṃ vihāraṃ’* के रूप में होती है। यह द्वेष और क्रोध (*byārosanā*) का ठीक उल्टा है।',
          contrastTerm: 'Byārosanā / Paṭighasaññā (hostility and ill-will)',
          sourceAnchor: 'Karaṇīya Mettā Sutta (Khp 9 = Sn 1.8), Piya Tan (1987)',
        },
        {
          term: 'Āsrava (Sāmparāyika vs. Īryāpatha)',
          transliteration: 'आस्रव (साम्परायिक / ईर्यापथ)',
          tradition: 'Jaina Ethics (Tattvārtha Sūtra)',
          literalMeaning: 'Inflow / influx (of subtle karmic matter)',
          technicalMeaning:
            'Channeling of karmic matter into the soul via bodily, vocal, and mental *yoga* (`6.1–2`); **sāmparāyika āsrava** (with passions *kaṣāya*) binds transmigration, whereas **īryāpatha āsrava** (passionless *akaṣāya*) passes momentarily without bondage (`6.4`).',
          simpleMeaningHi:
            'शरीर, वाणी और मन की गतिविधि (*yoga*) से आत्मा में कर्म-कणों का आना (*Tattvārtha Sūtra* `6.1–4`): कषाय युक्त काम से जन्म-मरण में बाँधने वाला **sāmparāyika āsrava** होता है, जबकि कषाय-मुक्त काम से बिना बंधन का **īryāpatha āsrava**। इसका उल्टा *saṃvara* और *nirjarā* है।',
          contrastTerm: 'Saṃvara (stoppage of influx) / Nirjarā (shedding of karma)',
          sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra 6.1–4 (Tatia 2007)',
        },
        {
          term: 'Mahāvrata / Aṇuvrata & Ahiṃsā',
          transliteration: 'महाव्रत / अणुव्रत / अहिंसा',
          tradition: 'Jaina Ethics',
          literalMeaning: 'Great vows / small (limited) vows & non-violence',
          technicalMeaning:
            'Fivefold ethical discipline (*ahiṃsā, satya, asteya, brahmacarya, aparigraha*) overcoming the five *avratas* (non-restraints) identified in *Tattvārtha Sūtra* Ch. 6 as drivers of *sāmparāyika āsrava*: absolute for ascetics (*mahāvrata*) and scaled for householders (*aṇuvrata*, Ch. 7), centered on compassion (*anukampā*) and non-harm.',
          simpleMeaningHi:
            'पाँच *avratas* को हटाने वाले पाँच अनुशासन (*ahiṃsā, satya, asteya, brahmacarya, aparigraha*): साधुओं के लिए पूर्ण और कठोर *mahāvratas* तथा गृहस्थों के लिए सीमित *aṇuvratas*।',
          contrastTerm: 'Avrata (non-restraint) / Ārambha & Vadha (harmful injury & killing)',
          sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra Ch. 6 (with Ch. 7, Tatia 2007)',
        },
        {
          term: 'Niṣkāma Karma & Samatva',
          transliteration: 'निष्काम कर्म / समत्वम्',
          tradition: 'Bhagavad Gītā / Advaita Vedānta',
          literalMeaning: 'Desireless action & evenness of mind',
          technicalMeaning:
            'Core ethical discipline of *BG* `2.47–50`: exercising one’s competence (*adhikāra*) in action alone without taking the fruit as motive (*mā karmaphalahetur bhūḥ*) or retreating into inaction, rooted in equanimity in success and failure (**samatvaṃ yoga ucyate**, `2.48`).',
          simpleMeaningHi:
            '*BG* `2.47–50` का मुख्य नैतिक नियम: कर्म करने का ही अधिकार है, फल की इच्छा (*phalahetu*) या काम से भागने (*akarma*) का नहीं—सफलता-असफलता में एक समान मन (*samatva*) रखना ही योग है। यह स्वार्थपूर्ण *kāmya karma* से अलग है।',
          contrastTerm: 'Kāmya Karma (desire-driven action) / Akarma (shirking duty)',
          sourceAnchor: 'Bhagavad Gītā 2.47–50 & Śaṅkara-bhāṣya (Mahadeva Sastri 1901)',
        },
        {
          term: 'Sattva-śuddhi (Ātma-śuddhi)',
          transliteration: 'सत्त्वशुद्धि (आत्मशुद्धि)',
          tradition: 'Śaṅkara’s Gītā-bhāṣya',
          literalMeaning: 'Purification of the mind/inner instrument (*antaḥkaraṇa*)',
          technicalMeaning:
            'Śaṅkara’s gloss on *ātma-śuddhaye* in *BG* `5.11`: the sole legitimate outcome of selfless *karma-yoga* dedicated to Brahman (`5.10`), purifying the mind so liberating *jñāna* can arise and culminate in *śāntim naiṣṭhikīm* (`5.12`).',
          simpleMeaningHi:
            '*BG* `5.11` में *ātma-śuddhaye* पर Śaṅkara की व्याख्या: ब्रह्म को समर्पित निष्काम कर्म का एकमात्र सही फल मन की शुद्धि (*sattva-śuddhi*) है, जो आत्म-ज्ञान (*jñāna*) के लिए रास्ता साफ करके परम शांति (*śānti*) दिलाता है।',
          contrastTerm: 'Phala-saṅga (egoistic clinging to external rewards)',
          sourceAnchor: 'Bhagavad Gītā 5.10–12 & Śaṅkara-bhāṣya (Mahadeva Sastri 1901)',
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
        topic: 'Aristotle’s Function (Ergon) Argument and Eudaimonia',
        sourceAnchor: 'Aristotle, Nicomachean Ethics I.7 (1097a15–1098a20)',
        stem: 'In *Nicomachean Ethics* Book I Chapter 7 (`1097b22–1098a20`), how does Aristotle arrive at his definition of *eudaimonia* via the Function (*ergon*) Argument?',
        stemHi: '*Nicomachean Ethics* Book I Chapter 7 (`1097b22–1098a20`) में Aristotle Function (*ergon*) Argument के ज़रिए *eudaimonia* की परिभाषा तक कैसे पहुँचते हैं?',
        options: [
          'By eliminating nutrition/growth (shared with plants) and sense-perception (shared with animals) to locate the human *ergon* in an active rational life of soul in accordance with virtue across a complete life',
          'By showing that *eudaimonia* is the maximal accumulation of honor (*timē*) and political office independent of character',
          'By identifying *eudaimonia* as a dormant state (*hexis*) of soul capable of being enjoyed completely even while asleep throughout life',
          'By equating the human *ergon* with solitary contemplation utterly divorced from family, friends, or fellow citizens (*autarkes* as hermit isolation)',
        ],
        optionsHi: [
          'पौधों के समान पोषण-विकास और जानवरों के समान इंद्रिय-अनुभव को हटाकर इंसान के खास *ergon* को पूरे जीवन में सद्गुण के अनुसार आत्मा की सक्रिय तर्कशील गतिविधि के रूप में पहचान कर',
          'यह दिखाकर कि *eudaimonia* चरित्र से अलग केवल सम्मान (*timē*) और राजनीतिक पद इकट्ठा करना है',
          '*Eudaimonia* को आत्मा की एक सोई हुई स्थिति (*hexis*) मानकर जिसका मज़ा पूरे जीवन सोते हुए भी लिया जा सकता है',
          'इंसानी *ergon* को परिवार, दोस्तों और नागरिकों से पूरी तरह अलग एकांत चिंतन मानकर',
        ],
        correctIndex: 0,
        correctExplanation:
          'Aristotle eliminates nutritive life (shared with plants) and sentient life (shared with horses/oxen), isolating the uniquely human *ergon* as active life of the rational element (*praktikē tis tou logon echontos*). Adding excellence (*aretē*) yields *psychēs energeia kat’ aretēn* in a complete life (*en biō teleiō*, `1098a16–20`).',
        teachingTakeaway:
          '*Eudaimonia* is rational activity of soul (*energeia*) with excellence across a complete life—neither plant/animal biology nor passive possession.',
        explanationHi:
          'Aristotle पौधों (पोषण) और जानवरों (इंद्रियों) की साझा क्षमताओं को अलग करके इंसान का विशिष्ट *ergon* ’तर्क के अनुसार आत्मा की सक्रियता’ (*praktikē tis tou logon echontos*) तय करते हैं। इसमें सद्गुण (*aretē*) और पूरा जीवन जोड़कर *eudaimonia* की परिभाषा बनती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Honor-Life Reversal',
            whyTempting:
              'Politicians in I.5 prioritize *timē* (honor), and Aristotle calls *politikē* the master science in I.2.',
            refutation:
              'In I.5 (`1095b22–30`), Aristotle explicitly rejects *timē* as too superficial because honor depends on those conferring it rather than the agent, and people seek honor to assure themselves of their own virtue (*aretē*).',
          },
          2: {
            trapName: 'Hexis vs. Energeia Confusion',
            whyTempting:
              'Virtue itself is a *hexis* (Book II.5), tempting students to equate *eudaimonia* with merely possessing *hexis*.',
            refutation:
              'In I.5 (`1095b31–1096a2`) and I.8 (`1098b31–1099a5`), Aristotle emphasizes that *eudaimonia* is *energeia* (activity), not mere dormant *hexis*: one could possess virtue while asleep or suffering worst misfortunes, and only Olympic *competitors*—not strong spectators—win the wreath.',
          },
          3: {
            trapName: 'Solitary Self-Sufficiency Misreading',
            whyTempting:
              'Modern English "self-sufficient" (*autarkes*) often suggests rugged individual independence needing nobody.',
            refutation:
              'At `1097b8–11`, Aristotle explicitly blocks this misreading: by "self-sufficient" he does NOT mean a solitary hermit life, because human beings are naturally social/political (*physei politikon*)—so *autarkes* includes parents, children, spouse, friends, and fellow citizens.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Moral Virtue as Hexis, Craft–Virtue Distinction, and Mean Relative to Us',
        sourceAnchor: 'Aristotle, Nicomachean Ethics II.4–6 (1105a17–1107a27)',
        stem: 'Which combination accurately states Aristotle’s conditions for genuinely virtuous action (`1105a28–33`) and his account of the mean (`1106a26–1107a17`) in *Nicomachean Ethics* Book II?',
        stemHi: '*Nicomachean Ethics* Book II में सचमुच सद्गुणी कर्म (`1105a28–33`) की शर्तों और ’मध्य मार्ग’ (*mean*, `1106a26–1107a17`) के सिद्धांत को कौन-सा विकल्प सही बताता है?',
        options: [
          'Virtuous actions require only producing an externally fine outcome (just like a craft *technē*), and every passion or action—including spite and murder—admits a proper Golden Mean',
          'Virtuous action requires acting knowingly, choosing the acts for their own sake (*di’ auta*), and acting from a firm unchangeable character; the mean is *relative to us* (*meson pros hēmas*), yet stands as an extreme (*akrotēs*) in excellence, while vices like murder and envy admit no mean',
          'Virtue is one of the soul’s natural capacities (*dynamis*), lying at the exact arithmetic midpoint between two equal quantities regardless of person or circumstance',
          'Moral virtue is produced strictly by classroom lectures (*didaskalia*), whereas passions (*pathē*) themselves are called virtues whenever felt moderately',
        ],
        optionsHi: [
          'सद्गुणी कर्म में केवल अच्छा बाहरी नतीजा होना काफी है (जैसे किसी कला *technē* में), और ईर्ष्या व हत्या समेत हर भावना या काम का एक Golden Mean होता है',
          'सद्गुणी कर्म के लिए जानबूझकर जानना, उन कामों को उनके अपने लिए चुनना (*di’ auta*), और पक्के अटल चरित्र से काम करना ज़रूरी है; *mean* **हमारे अनुसार सापेक्ष (*meson pros hēmas*)** होता है पर उत्कृष्टता में यह शिखर (*akrotēs*) है, जबकि हत्या और ईर्ष्या जैसे बुरे कामों में कोई *mean* नहीं होता',
          'नैतिक सद्गुण आत्मा की जन्मजात क्षमता (*dynamis*) है और हर इंसान के लिए ठीक बीच का गणितीय औसत होता है',
          'नैतिक सद्गुण केवल क्लासरूम के भाषणों से पैदा होता है, और संतुलित भावनाओं को ही सद्गुण कहते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'In II.4 (`1105a28–33`), Aristotle specifies three internal conditions beyond craft (*technē*): knowing, choosing *di’ auta*, and firm unchangeable *hexis*. In II.6 (`1106a36–1107a17`), he distinguishes the arithmetic mean from *meson pros hēmas* (Milo the wrestler), notes that virtue is a mean *kat’ ousian* yet an **extreme (*akrotēs*)** *kata to ariston*, and excludes intrinsically bad acts/passions (*moicheia, klopē, androphonia, phthonos*) from any mean.',
        teachingTakeaway:
          'Aristotle’s mean is *relative to us* and *extreme in excellence*, requires internal choice *di’ auta*, and refuses moderation in intrinsically vicious acts.',
        explanationHi:
          'II.4 में Aristotle कला (*technē*) और सद्गुण का फर्क बताते हुए तीन आंतरिक शर्तें रखते हैं: जानकारी, अपने लिए चुनाव (*di’ auta*), और पक्का स्वभाव (*hexis*)। II.6 में वे *meson pros hēmas* को गुणों के लिहाज़ से *akrotēs* बताते हैं और साफ करते हैं कि हत्या-चोरी-ईर्ष्या में कोई मध्य मार्ग नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Universal Moderation & Craft Reduction',
            whyTempting:
              'Students generalize "everything in moderation" and assume outward acts alone suffice for justice.',
            refutation:
              'II.4 explicitly contrasts *technē* (whose products hold value internally) with *praxis* (requiring agent knowledge, intrinsic choice, and firm *hexis*), and II.6 (`1107a8–17`) explicitly forbids seeking a mean in adultery, theft, murder, spite, shamelessness, or envy.',
          },
          2: {
            trapName: 'Dynamis & Arithmetic Mean Trap',
            whyTempting:
              'II.5 lists *dynameis* alongside *hexeis*, and II.6 opens with the arithmetic example of 6 between 2 and 10.',
            refutation:
              'II.5 eliminates both *pathē* and *dynameis* to prove virtue is a *hexis*, and II.6 contrasts the arithmetic mean (6 between 2 and 10) specifically to reject it in favor of the *meson pros hēmas* calibrated by the *phronimos*!',
          },
          3: {
            trapName: 'Intellectual vs. Moral Virtue Inversion',
            whyTempting:
              'II.1 mentions *didaskalia* (teaching) right next to *ethos* (habit).',
            refutation:
              'In II.1 (`1103a14–18`), teaching produces **intellectual** virtue, whereas moral (*ēthikē*) virtue arises from **habit (*ethos*)**; and II.5 explicitly denies that *pathē* are virtues.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Kant’s Methodenparadox and Typik of Pure Practical Judgment',
        sourceAnchor: 'Kant, Critique of Practical Reason, Analytic Ch. 2 (Ak. 5:57–71)',
        stem: 'Consider the following statements regarding Chapter 2 of the Analytic of Pure Practical Reason in Kant’s *Critique of Practical Reason* (`Ak. 5:57–71`):\nI. Kant’s *Paradox of Method* (*Methodenparadox*) states that the concept of good and evil must be determined **prior to** the moral law so the will has an objective end to aim at.\nII. Kant distinguishes empirical *das Wohl / das Übel* (well-being / ill-being tied to feeling) from moral *das Gute / das Böse* (necessarily referred to the will determined by reason’s law).\nIII. Because the moral law has no sensible schema of imagination, practical judgment uses the **universal lawfulness of a law of nature** as the **Type (*Typus*)** of the moral law, avoiding both practical empiricism and practical mysticism.\nWhich of the above statements are correct?',
        stemHi: 'Kant की *Critique of Practical Reason* के Analytic Ch. 2 (`Ak. 5:57–71`) के बारे में इन कथनों को देखें: I. Kant का *Methodenparadox* कहता है कि अच्छे और बुरे का विचार नैतिक नियम से **पहले** तय होना चाहिए ताकि इच्छा के पास कोई लक्ष्य हो। II. Kant भावना से जुड़े *das Wohl / das Übel* और तर्क-आधारित नैतिक *das Gute / das Böse* में फर्क करते हैं। III. नैतिक नियम का कोई इंद्रिय-चित्र न होने से व्यावहारिक निर्णय **प्रकृति के नियम की सार्वभौमिकता** को **Type (*Typus*)** के रूप में इस्तेमाल करता है। इनमें कौन-से कथन सही हैं?',
        options: ['I and II only', 'I and III only', 'II and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल I और III',
          'केवल II और III',
          'I, II और III तीनों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements II and III accurately capture Analytic Ch. 2 (`Ak. 5:57–71`). Statement I directly **inverts** Kant’s *Methodenparadox* (`Ak. 5:62–65`): Kant insists the concept of good and evil must **NOT** be determined before the moral law, but *only after it and by means of it*—otherwise any prior concept of good forces the will into empirical heteronomy.',
        teachingTakeaway:
          'Moral law precedes "the good" (*Methodenparadox*), *das Gute* concerns the will (not *das Wohl*), and natural lawfulness serves as the *Typus* (not *schema*) of moral judgment.',
        explanationHi:
          'कथन II और III बिल्कुल सही हैं। कथन I *Methodenparadox* (`Ak. 5:62–65`) को ठीक उलटा कर देता है—Kant का नियम है कि अच्छा और बुरा नैतिक नियम से *पहले* नहीं बल्कि हमेशा नैतिक नियम के *बाद* और उसी से तय होना चाहिए, वरना *heteronomy* आ जाएगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Methodenparadox Inversion',
            whyTempting:
              'Pre-Kantian ethics always started with "the good" first; missing the negative "NOT" in Kant’s paradox makes I look standard.',
            refutation:
              'At `Ak. 5:62–64`, Kant explicitly states that all prior moral systems failed precisely because they determined an object as "good" *before* the moral law—which Kant’s *Methodenparadox* strictly reverses.',
          },
          1: {
            trapName: 'Double Inversion on Wohl vs. Gute',
            whyTempting:
              'Accepts I’s intuitive teleological order while recognizing III’s *Typik*.',
            refutation:
              'I directly contradicts `Ak. 5:62–65`, while II accurately reproduces `Ak. 5:59–61` separating *Wohl/Übel* (sensible condition) from *Gute/Böse* (rational will).',
          },
          3: {
            trapName: 'All-True Harmonization Bias',
            whyTempting:
              'Statement I sounds plausible because "having an objective end" feels necessary to rational action.',
            refutation:
              'Kant proves (`Ak. 5:63–65`) that putting an objective good *before* the law turns the determining ground into pleasure/desire for that object, destroying autonomy.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Freedom and Moral Law: Ratio Essendi vs. Ratio Cognoscendi',
        sourceAnchor: 'Kant, Critique of Practical Reason, Preface (Ak. 5:4n)',
        stem: '**Assertion [A]:** In the Preface to the *Critique of Practical Reason* (`Ak. 5:4n`), Kant avoids circularity between freedom and the moral law by declaring that **freedom is the *ratio essendi* of the moral law, whereas the moral law is the *ratio cognoscendi* of freedom**.\n**Reason [R]:** According to Kant, we first establish freedom through speculative theoretical intuition in the phenomenal world, and only subsequently infer that the moral law must exist inside us.',
        stemHi: '**Assertion [A]:** *Critique of Practical Reason* की भूमिका (`Ak. 5:4n`) में Kant स्वतंत्रता और नैतिक नियम के बीच गोल चक्कर से बचने के लिए कहते हैं कि **स्वतंत्रता नैतिक नियम का *ratio essendi* है, जबकि नैतिक नियम स्वतंत्रता का *ratio cognoscendi* है**। **Reason [R]:** Kant के अनुसार हम पहले भौतिक दुनिया में वैज्ञानिक अनुभव से स्वतंत्रता को सिद्ध करते हैं, और उसके बाद अनुमान लगाते हैं कि हमारे अंदर नैतिक नियम होना चाहिए।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
          '[A] is true, but [R] is false',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, लेकिन [R] सही है',
          '[A] सही है, लेकिन [R] गलत है',
        ],
        correctIndex: 3,
        correctExplanation:
          '[A] accurately states Kant’s famous footnote (`Ak. 5:4n`). [R] is completely false: Kant explicitly holds that speculative reason *cannot* intuit or prove freedom in the phenomenal world (where determinism reigns); rather, we first become immediately conscious of the **moral law** (as *Faktum der Vernunft*), and *from the moral law* (*ratio cognoscendi*) we deduce the practical reality of **freedom**—which was its ontological condition (*ratio essendi*).',
        teachingTakeaway:
          'Ontological order = Freedom → Moral Law (*ratio essendi*); Epistemic order = Moral Law → Freedom (*ratio cognoscendi*).',
        explanationHi:
          '[A] Kant की प्रसिद्ध पाद-टिप्पणी (`Ak. 5:4n`) का सटीक रूप है। [R] पूरी तरह गलत है क्योंकि Kant साफ मानते हैं कि भौतिक दुनिया में तो कारण-कार्य का नियम चलता है जहाँ स्वतंत्रता दिख ही नहीं सकती—हमें स्वतंत्रता का पता पहले नैतिक कर्तव्य के एहसास से चलता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Speculative Freedom Illusion',
            whyTempting:
              'Both [A] and [R] sound technical and Kantian, tempting readers to treat speculative cognition as the doorway to freedom.',
            refutation:
              'In the Preface (`Ak. 5:3–6`) and Introduction (`5:15`), Kant emphasizes that freedom cannot be proved theoretically in the phenomenal realm—only the *moral law* reveals our freedom.',
          },
          1: {
            trapName: 'Co-Truth Concession',
            whyTempting:
              'Noticing that [R] doesn’t match *ratio cognoscendi*, students sometimes still hesitate to reject [R] outright.',
            refutation:
              '[R] directly contradicts Kant’s First and Second *Critiques*: there is no speculative theoretical intuition of freedom in the phenomenal world.',
          },
          2: {
            trapName: 'Ratio-Order Swap',
            whyTempting:
              'Students occasionally swap *ratio essendi* and *ratio cognoscendi* in memory under exam pressure.',
            refutation:
              '[A] has the exact Kantian formula verbatim (`Ak. 5:4n`): Freedom = *ratio essendi*; Moral Law = *ratio cognoscendi*.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Modal Architecture of Kant’s Dialectic and the Postulates',
        sourceAnchor: 'Kant, Critique of Practical Reason, Dialectic Ch. 2 §§I–VI (Ak. 5:110–134)',
        stem: 'Let HG denote the **Highest Good** (*consummatum*: Virtue ∧ Proportionate Happiness), M the **Moral Law**, I **Immortality of the Soul**, and G **Existence of God**. Which logical schema faithfully models Kant’s argument in Dialectic Chapter 2 §§I–VI (`Ak. 5:110–134`) without sliding into theological heteronomy?',
        stemHi: 'यदि HG = **Highest Good** (*consummatum*: Virtue ∧ अनुपातिक सुख), M = **Moral Law**, I = **Immortality**, और G = **God** हो, तो Dialectic Ch. 2 §§I–VI (`Ak. 5:110–134`) में बिना *heteronomy* के Kant के तर्क को कौन-सा तार्किक ढाँचा सही दिखाता है?',
        options: [
          'M ⊢ Ought(Promote HG); Ought(HG) → ◇ HG; ◇ HG → (I ∧ G) [practical presuppositions] ⊣ M (yet ¬ [G or Reward ⊢ Basis of M])',
          '(G ∧ Fear of Punishment) ⊢ M; and Virtue ≡ₐnalytic Happiness',
          '◇ₜheoretical (I ∧ G) ⊢ Speculative Knowledge of God’s Nature; and Virtue = Consummatum without Happiness',
          'Thesis 1 (Desire for Happiness → Virtue) is conditionally false in phenomena, while Thesis 2 (Virtue → Happiness) is absolutely false in all worlds',
        ],
        optionsHi: [
          'M ⊢ Ought(Promote HG); Ought(HG) → ◇ HG; ◇ HG → (I ∧ G) [व्यावहारिक शर्तें] ⊣ M (लेकिन ¬ [G या इनाम ⊢ M का आधार])',
          '(G ∧ सज़ा का डर) ⊢ M; और Virtue ≡ सुख',
          'सैद्धांतिक संभावना (I ∧ G) ⊢ ईश्वर का वैज्ञानिक ज्ञान; और केवल Virtue = Consummatum',
          'पहला पक्ष (सुख की इच्छा → सद्गुण) आंशिक गलत है, जबकि दूसरा पक्ष (सद्गुण → सुख) हर दुनिया में पूरी तरह गलत है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Option A captures Kant’s exact practical derivation: the Moral Law (M) commands promoting HG (Ought(HG)), which practically implies its possibility (◇ HG), requiring the postulates I (endless progress toward holiness, §IV) and G (moral cause harmonizing nature with morality, §V)—**without** ever grounding moral duty (M) on God’s reward or punishment (`Ak. 5:125–129`).',
        teachingTakeaway:
          'Moral obligation precedes and requires the postulates (I, G) practically; God never precedes duty as a heteronomous enforcer.',
        explanationHi:
          'विकल्प A Kant के क्रम को सटीक दिखाता है: नैतिक नियम (M) हमें HG को बढ़ावा देने का आदेश देता है, इसलिए HG व्यावहारिक रूप से संभव होना चाहिए, जिसकी शर्त के रूप में अमरता (I) और ईश्वर (G) *postulate* किए जाते हैं—लेकिन ईश्वर या सुख कभी कर्तव्य (M) का आधार नहीं बनते।',
        distractorAnalysis: {
          1: {
            trapName: 'Theological Heteronomy & Stoic/Epicurean Reduction',
            whyTempting:
              'Looks like conventional religious ethics ("God commands duty") combined with Greek schools.',
            refutation:
              'Kant explicitly rejects grounding M on God’s will/punishment (`Ak. 5:125–129`) and rejects analytic identity between virtue and happiness (`Ak. 5:111–113`, criticizing Stoics and Epicureans).',
          },
          2: {
            trapName: 'Speculative Dogma & Supremum Conflation',
            whyTempting:
              'Confuses practical objective reality with speculative knowledge, and *supremum* with *consummatum*.',
            refutation:
              'In §VI (`Ak. 5:132–134`), postulates are NOT theoretical dogmas yielding speculative insight into *how* God/soul exist; and in `Ak. 5:110–111`, virtue alone is *supremum*, NOT *consummatum*.',
          },
          3: {
            trapName: 'Antinomy Resolution Reversal',
            whyTempting:
              'Correctly recalls the distinction "absolutely false vs. conditionally false" from §II (`Ak. 5:114`), but flips Thesis 1 and Thesis 2!',
            refutation:
              'In §II (`Ak. 5:114`), Thesis 1 (happiness as ground of virtue) is **absolutely false**, while Thesis 2 (virtue as ground of happiness) is **only conditionally false** (false only if confined to the sensible world).',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Aristotle’s Vice Asymmetry & Kant’s Primacy of Pure Practical Reason',
        sourceAnchor: 'Aristotle NE II.8 (1108b11–1109a19); Kant KpV Dialectic Ch. 2 §§II–VI (Ak. 5:115–134)',
        stem: 'Evaluate the following technical claims across Unit 1’s primary readings:\nI. In *Nicomachean Ethics* II.8 (`1108b11–1109a19`), Aristotle notes that one extreme vice can be more opposed to the mean than the other—for instance, cowardice is more opposed to courage than rashness, and self-indulgence more opposed to temperance than insensibility.\nII. In *KpV* Dialectic Ch. 2 §II (`Ak. 5:117–118`), Kant regards *Selbstzufriedenheit* (self-contentment—a negative satisfaction of independence from inclination) as identical to positive happiness (*Glückseligkeit*).\nIII. In *KpV* Dialectic Ch. 2 §III (`Ak. 5:119–121`), **pure practical reason holds primacy over speculative reason** when united in one interest, obliging speculative reason to accept practical postulates that do not contradict theoretical possibility.\nWhich claims are correct?',
        stemHi: 'Unit 1 के मूल पाठों पर इन तीन तकनीकी दावों की जाँच करें: I. *NE* II.8 में Aristotle कहते हैं कि दोनों अतियों में से एक मध्य मार्ग के ज़्यादा उल्टा हो सकता है—जैसे साहस के लिए उतावलेपन की तुलना में कायरता ज़्यादा विरोधी है, और संयम के लिए संवेदनहीनता की तुलना में असंयम। II. *KpV* `Ak. 5:117–118` में Kant *Selbstzufriedenheit* (आत्म-संतोष) को सकारात्मक सुख (*Glückseligkeit*) के बराबर मानते हैं। III. *KpV* `Ak. 5:119–121` में जब दोनों का हित एक हो, तो **pure practical reason** को **speculative reason** पर प्राथमिकता (*primacy*) मिलती है। कौन-से दावे सही हैं?',
        options: ['I only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और III',
          'I, II और III तीनों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Claims I and III are completely accurate: *NE* II.8 (`1108b35–1109a16`) proves cowardice (from the object’s nature) and self-indulgence (from our human inclination toward pleasure) stand farther from the mean than rashness and insensibility; *KpV* §III (`Ak. 5:119–121`) establishes the primacy (*Primat*) of pure practical reason. Claim II is false: at `Ak. 5:117–118`, Kant carefully notes *Selbstzufriedenheit* is **merely a negative analogue** of happiness—freedom from needing inclination—distinct from positive *Glückseligkeit*.',
        teachingTakeaway:
          'Vice asymmetry favors one extreme in *NE* II.8, practical reason holds primacy in *KpV* §III, and negative *Selbstzufriedenheit* is NOT positive *Glückseligkeit*.',
        explanationHi:
          'दावा I (*NE* II.8) और III (*KpV* §III) बिल्कुल सही हैं। दावा II गलत है क्योंकि Kant साफ कहते हैं कि *Selbstzufriedenheit* सिर्फ इच्छाओं से आज़ाद होने का एक *नकारात्मक* संतोष है, जो सकारात्मक सुख (*Glückseligkeit*) नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Speculative Primacy Assumption',
            whyTempting:
              'Because theoretical reason comes first in Kant’s *Critique* order, students assume speculative reason retains primacy over practical reason.',
            refutation:
              '*KpV* §III (`Ak. 5:121`) explicitly declares: *"every interest is ultimately practical, and even that of speculative reason is only conditional and is complete in practical use alone."* Thus practical reason has primacy.',
          },
          1: {
            trapName: 'Stoic Self-Contentment Trap',
            whyTempting:
              'Kant praises *Selbstzufriedenheit* warmly at `Ak. 5:117–118`, sounding close to Stoic happiness.',
            refutation:
              'Kant explicitly insists *Selbstzufriedenheit* is only a **negative analogue** ("negative satisfaction with one’s existence"), NOT positive *Glückseligkeit* (which remains a distinct element in *consummatum*).',
          },
          3: {
            trapName: 'Conflating Analogue with Identity',
            whyTempting:
              'Accepting all three misses the surgical distinction in `Ak. 5:117–118`.',
            refutation:
              'Statement II falsely identifies negative self-contentment with positive happiness, directly against Kant’s distinction in §II.',
          },
        },
      },

      // --- UNIT 2 (Keys: 1, 3, 0, 2, 1, 3) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Mill’s Qualitative Hedonism and the Competent Judges Test',
        sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2',
        stem: 'How does John Stuart Mill determine whether one kind of pleasure is intrinsically superior in **quality** to another in Chapter 2 of *Utilitarianism*?',
        stemHi: '*Utilitarianism* Chapter 2 में John Stuart Mill यह कैसे तय करते हैं कि एक तरह का सुख दूसरे सुख से **गुणवत्ता (*quality*)** में स्वाभाविक रूप से श्रेष्ठ है?',
        options: [
          'By measuring which pleasure scores higher on Bentham’s purely quantitative dimensions of intensity and duration',
          'By the marked preference of all or almost all **competent judges** who have experience of both pleasures, irrespective of any feeling of moral obligation',
          'By appealing to an *a priori* Platonic hierarchy of Forms independent of actual human experience',
          'By verifying which pleasure produces greater financial productivity and social status for the agent',
        ],
        optionsHi: [
          'यह नापकर कि Bentham के पैमाने पर किस सुख में ज़्यादा तीव्रता और अवधि है',
          'उन सभी या लगभग सभी **competent judges** की साफ पसंद से जिन्होंने दोनों सुखों का अनुभव किया हो, और वह भी किसी नैतिक कर्तव्य की भावना से मुक्त होकर',
          'वास्तविक अनुभव से अलग प्लेटो के आदर्शों की *a priori* श्रेणी का सहारा लेकर',
          'यह देखकर कि किस सुख से व्यक्ति की कमाई और सामाजिक प्रतिष्ठा ज़्यादा बढ़ती है',
        ],
        correctIndex: 1,
        correctExplanation:
          'In Ch. 2, Mill defines a pleasure as higher in quality if, of two pleasures, one is placed decidedly above the other by all or almost all who are **equally acquainted with and capable of appreciating both**, **irrespective of any feeling of moral obligation** to prefer it—even if accompanied by greater discontent ("better to be Socrates dissatisfied than a fool satisfied").',
        teachingTakeaway:
          'Quality in Mill is tested empirically by the obligation-free verdict of experienced competent judges.',
        explanationHi:
          'Ch. 2 में Mill गुणवत्ता का पैमाना पूरी तरह अनुभव पर रखते हैं: जो लोग दोनों तरह के सुखों से समान रूप से परिचित हैं और दोनों का आनंद ले सकते हैं, अगर वे बिना किसी नैतिक दबाव के एक को साफ तौर पर ऊपर रखते हैं, तो वही सुख गुणवत्ता में श्रेष्ठ है।',
        distractorAnalysis: {
          0: {
            trapName: 'Benthamite Quantitative Reduction',
            whyTempting:
              'Classic Benthamism is indeed purely quantitative (intensity, duration, certainty, propinquity, fecundity, purity, extent).',
            refutation:
              'Mill explicitly breaks from Bentham in Ch. 2 by arguing it is absurd to evaluate pleasures *solely* by quantity while ignoring quality in every other domain of value.',
          },
          2: {
            trapName: 'A Priori Intuitionism Trap',
            whyTempting:
              '"Higher vs. lower" sounds like rationalist or Platonic hierarchy.',
            refutation:
              'As an empiricist, Mill insists there is no tribunal for desirability beyond the actual experiential verdict of people who know both sides ("the only test").',
          },
          3: {
            trapName: 'Mercantile Utility Caricature',
            whyTempting:
              'Common misuse of the English word "utility" equates it with financial usefulness.',
            refutation:
              'The opening paragraphs of Ch. 2 explicitly refute this vulgar misuse: in philosophy, utility means *pleasure itself together with exemption from pain*, never commercial profit opposed to beauty or ornament.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Rule vs. Motive, Secondary Principles, and Utilitarian Sanctions',
        sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2 & Ch. 3',
        stem: 'Consider the following claims regarding J. S. Mill’s *Utilitarianism* (Chapters 2 & 3):\nI. Mill distinguishes the **rule of action** from the **motive of action**, holding that saving a drowning person is morally right even if motivated by hope of reward rather than universal philanthropy.\nII. Against the objection that there is no time to calculate consequences before every deed, Mill introduces **secondary principles** (analogous to the pre-computed **Nautical Almanac**), appealing to the first principle of utility primarily when secondary rules conflict.\nIII. In Chapter 3, Mill contends that moral obligation cannot rely on an *internal sanction* of feeling if moral consciousness is acquired rather than innate.\nWhich of the above statements are correct?',
        stemHi: 'J. S. Mill के *Utilitarianism* (Ch. 2 और 3) से जुड़े इन कथनों पर गौर करें: I. Mill **rule of action** और **motive of action** को अलग करते हैं—डूबते हुए को बचाना नैतिक रूप से सही है चाहे बचाने वाले का इरादा इनाम पाना ही क्यों न हो। II. ’हर बार नतीजे गिनने का समय नहीं होता’ की आपत्ति के जवाब में वे **secondary principles** (जैसे पहले से छपा **Nautical Almanac**) देते हैं, और मूल सिद्धांत तब काम आता है जब ये नियम आपस में टकराएँ। III. Ch. 3 में Mill मानते हैं कि अगर नैतिक भावना जन्मजात न होकर सीखी हुई हो, तो उसका *internal sanction* काम नहीं कर सकता। कौन-से कथन सही हैं?',
        options: ['I only', 'II and III only', 'I and III only', 'I and II only'],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और III',
          'केवल I और II',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and II accurately report Mill’s famous drowning-man / motive-vs.-rule distinction and Nautical Almanac analogy in Ch. 2. Statement III is false: in Ch. 3, Mill argues that **even if** the moral faculty is acquired/implanted rather than innate, an internal sanction (conscience) works powerfully because it rests on a deep natural basis—humanity’s social feelings!',
        teachingTakeaway:
          'Mill separates rightness-criterion from motive, deploys secondary principles for daily navigation, and insists acquired moral feeling remains robustly binding via social sympathy.',
        explanationHi:
          'कथन I और II Mill के Ch. 2 के प्रसिद्ध तर्क (डूबने वाले का उदाहरण और Nautical Almanac) हैं। कथन III गलत है क्योंकि Ch. 3 में Mill साफ कहते हैं कि नैतिक भावना अगर जन्मजात न होकर विकसित की गई हो, तब भी उसका आंतरिक दबाव उतना ही वास्तविक और मज़बूत रहता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Act-Calculation Overgeneralization',
            whyTempting:
              'Students often assume classical utilitarians reject rules and demand fresh consequence-calculation before every daily action.',
            refutation:
              'Mill explicitly mocks that charge in Ch. 2: humanity has had the whole past duration of the species to learn **secondary principles**—sailors do not re-calculate the *Nautical Almanac* at sea!',
          },
          1: {
            trapName: 'Innatist Sanction Confusion',
            whyTempting:
              'Intuitionists claimed an acquired conscience would crumble under analysis.',
            refutation:
              'Ch. 3 directly refutes this intuitionist claim: acquired feelings rooted in natural social sympathy grow *stronger*, not weaker, under reflection and intellectual culture.',
          },
          2: {
            trapName: 'Reversed Acquired-Feeling Claim',
            whyTempting:
              'Recognizes Mill’s empiricist skepticism toward innate moral intuition, yet misreads its implication for conscience.',
            refutation:
              'Mill explicitly contends that "speaking, reasoning, building cities" are natural despite being acquired—and so is the internal sanction of conscience grounded in social unity.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Mill on the Natural Foundation of the Internal Sanction',
        sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 3',
        stem: 'In Chapter 3 of *Utilitarianism*, what does Mill identify as the powerful **natural foundation** that prevents the internal sanction of utilitarian morality from dissolving under analytical scrutiny—even if moral feeling itself is cultivated rather than innate?',
        stemHi: '*Utilitarianism* Chapter 3 में Mill वह कौन-सी मज़बूत **प्राकृतिक नींव** बताते हैं जो बौद्धिक विश्लेषण के सामने भी उपयोगितावाद के *internal sanction* को बिखरने नहीं देती—चाहे नैतिक भावना सीखी हुई ही क्यों न हो?',
        options: [
          'The social feelings of mankind—the desire to be in unity with our fellow creatures, strengthened by advancing civilization and equality',
          'Inborn fear of eternal physical torment administered by an omnipotent cosmic sovereign',
          'Purely egoistic pride in demonstrating superior logical consistency over intuitionists',
          'Biological instinct for tribal hostility against rival nations and out-groups',
        ],
        optionsHi: [
          'इंसानों की सामाजिक भावनाएँ—यानी अपने साथी मनुष्यों के साथ एकता में रहने की स्वाभाविक इच्छा, जो सभ्यता और बराबरी बढ़ने के साथ और मज़बूत होती है',
          'सर्वशक्तिमान ईश्वर द्वारा अनंत शारीरिक सज़ा दिए जाने का जन्मजात डर',
          'दूसरों से बेहतर तर्क देने का स्वार्थी बौद्धिक घमंड',
          'प्रतिद्वंद्वी समूहों के खिलाफ कबीलाई दुश्मनी की जैविक प्रवृत्ति',
        ],
        correctIndex: 0,
        correctExplanation:
          'In Ch. 3, Mill locates the firm natural foundation of utilitarian morality in **"the social feelings of mankind; the desire to be in unity with our fellow creatures."** Unlike arbitrary associations dissolved by intellectual analysis, social feelings intensify as society moves away from master–slave hierarchies toward cooperation among equals.',
        teachingTakeaway:
          'Social unity—not external fear or abstract logic—is the durable engine of Mill’s internal sanction in Ch. 3.',
        explanationHi:
          'Ch. 3 में Mill कहते हैं कि बनावटी जुड़ाव तो तर्क से टूट जाते हैं, पर ’मनुष्यों की सामाजिक भावना—अपने साथियों से जुड़े रहने की इच्छा’ प्रकृति में इतनी गहरी जमी है कि यह नैतिक अंतरात्मा को टिकाऊ ताकत देती है।',
        distractorAnalysis: {
          1: {
            trapName: 'External Sanction Misplacement',
            whyTempting:
              'Ch. 3 *does* discuss fear of displeasure from the Ruler of the Universe as an **external** sanction.',
            refutation:
              'The prompt asks specifically for the **natural foundation of the *internal* sanction**: fear of divine punishment belongs to *external* sanctions, whereas social unity grounds the *internal* sanction.',
          },
          2: {
            trapName: 'Pure Rationalist Pride Trap',
            whyTempting:
              'Mill mentions "analyzing force of intellect" in Ch. 3.',
            refutation:
              'Mill invokes intellectual analysis to ask whether it *dissolves* artificial moral associations—concluding that social feelings endure precisely because they are rooted in sympathetic unity, not egoistic pride in logic.',
          },
          3: {
            trapName: 'Nietzschean/Tribal Inversion',
            whyTempting:
              'Evolutionary/genealogical accounts often invoke out-group hostility.',
            refutation:
              'Mill argues the exact opposite in Ch. 3: civilization progressively replaces antagonism and master–slave subordination with expanding sympathy among equals.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Williams on Value Commensurability and Mill’s Qualitative Revision',
        sourceAnchor: 'Bernard Williams, Morality (1972), Ch. 11 ("Utilitarianism")',
        stem: '**Assertion [A]:** In *Morality* Chapter 11, Bernard Williams argues that one apparent attraction of utilitarianism is its promise of a decisive, quasi-scientific calculus for resolving conflicts between competing duties.\n**Reason [R]:** According to Williams, J. S. Mill’s distinction between higher and lower qualities of pleasure successfully secures this commensurable balance-sheet without violating strict hedonism.',
        stemHi: '**Assertion [A]:** *Morality* Ch. 11 में Bernard Williams मानते हैं कि उपयोगितावाद का एक बड़ा आकर्षण टकराते कर्तव्यों को सुलझाने के लिए एक निर्णायक, लगभग वैज्ञानिक हिसाब-किताब देने का वादा है। **Reason [R]:** Williams के अनुसार, J. S. Mill का ऊँचे और निचले सुखों का बंटवारा बिना *hedonism* तोड़े इस एक-समान तराजू (commensurability) को कामयाबी से बचा लेता है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, लेकिन [R] गलत है',
          '[A] गलत है, लेकिन [R] सही है',
        ],
        correctIndex: 2,
        correctExplanation:
          '[A] is true: Williams highlights utilitarianism’s "scientific" promise of rational conflict resolution as one of its four core attractions in *Morality* Ch. 11. [R] is false: Williams argues the exact opposite—that Mill’s qualitative distinction introduces non-hedonic values that **break** pure commensurable happiness-calculation!',
        teachingTakeaway:
          'Williams credits utilitarianism’s calculative allure while arguing that Mill’s qualitative turn ruptures its single-currency commensurability.',
        explanationHi:
          '[A] सही है क्योंकि Williams *Morality* Ch. 11 में उपयोगितावाद के चार आकर्षणों में इस गणना-सुविधा को गिनते हैं। पर [R] बिल्कुल उल्टा है—Williams तर्क देते हैं कि Mill का गुणवत्ता वाला मोड़ सुख के एक ही पैमाने पर सबको नापने की पूरी योजना को तोड़ देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Mill-Saves-Calculus Misreading',
            whyTempting:
              'Students know Mill improved Bentham against the "swine" objection and assume Williams praised that fix.',
            refutation:
              'Williams argues in *Morality* Ch. 11 that once qualitative non-hedonic considerations enter, the Benthamite claim to reduce all values to one calculable unit breaks down.',
          },
          1: {
            trapName: 'Partial Concession Trap',
            whyTempting:
              'Recognizes [R] doesn’t explain [A], yet hesitates to call [R] false.',
            refutation:
              '[R] explicitly contradicts Williams’s argument in *Morality* Ch. 11: Mill’s revision disrupts strict hedonistic commensurability rather than securing it.',
          },
          3: {
            trapName: 'Anti-Attraction Oversight',
            whyTempting:
              'Knowing Williams is a fierce critic, readers forget that Ch. 11 starts by carefully acknowledging utilitarianism’s genuine attractions.',
            refutation:
              'Williams explicitly enumerates utilitarianism’s four strengths (non-transcendental, minimal commitment, empirical responsiveness, conflict-resolution air) before dismantling them.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Negative Responsibility vs. Personal Integrity',
        sourceAnchor: 'Bernard Williams, Morality (1972), Ch. 11 ("Utilitarianism")',
        stem: 'Consider two competing structural principles regarding an agent A and an outcome O directly brought about by another agent B unless A violates a core commitment C to prevent O:\n- **Principle Φ:** ∀ O\ [PreventableBy(A, O) → MorallyResponsible(A, O) ≡ DirectlyCausedBy(A, O)]\n- **Principle Ψ:** A’s own deep commitments C possess agent-relative authority constitutive of A’s practical identity, blocking treating A merely as a passive causal conduit for B’s threats.\nHow does Bernard Williams situate Φ and Ψ in *Morality* Chapter 11?',
        stemHi: 'एजेंट A और किसी दूसरे एजेंट B द्वारा किए जाने वाले परिणाम O पर दो सिद्धांत देखें: **Φ:** हर वह परिणाम O जिसे A रोक सकता है, उसके लिए A की नैतिक ज़िम्मेदारी वैसी ही है जैसे A ने खुद किया हो; **Ψ:** A के अपने गहरे जीवन-मूल्य C उसकी पहचान बनाते हैं, इसलिए A को महज़ B की धमकियों का जरिया नहीं बनाया जा सकता। *Morality* Ch. 11 में Bernard Williams Φ और Ψ को कैसे रखते हैं?',
        options: [
          'Utilitarianism endorses Ψ, whereas Williams defends Φ to keep agents strictly impartial',
          'Impersonal consequentialism entails Φ (**negative responsibility**), which Williams critiques because it undermines Ψ (**personal integrity**) and alienates the agent from their own actions and ground projects',
          'Williams proves Φ and Ψ are logically equivalent once secondary principles are adopted',
          'Williams rejects both Φ and Ψ in favor of theological voluntarism',
        ],
        optionsHi: [
          'उपयोगितावाद Ψ का समर्थन करता है, जबकि Williams निष्पक्ष रहने के लिए Φ का बचाव करते हैं',
          'निष्पक्ष परिणामवाद Φ (**negative responsibility**) को लाता है, जिसकी Williams इसलिए आलोचना करते हैं क्योंकि यह Ψ (**personal integrity**) को तोड़कर एजेंट को उसके अपने कामों और जीवन-प्रोजेक्ट्स से काट देता है',
          'Williams साबित करते हैं कि *secondary principles* अपनाते ही Φ और Ψ एक हो जाते हैं',
          'Williams ईश्वरीय इच्छा के पक्ष में Φ और Ψ दोनों को नकारते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'Principle Φ formalizes **negative responsibility**—impersonal consequentialism’s obliteration of the boundary between what *I do* and what *someone else does* if I could prevent it. Williams (*Morality* Ch. 11) argues that Φ attacks Ψ (**personal integrity**), forcing an agent to abandon identity-defining projects and become an alienated clearinghouse for external outcomes.',
        teachingTakeaway:
          'Negative responsibility (Φ) collapses doing/allowing distinctions and erodes integrity (Ψ) rooted in an agent’s own projects.',
        explanationHi:
          'सिद्धांत Φ *negative responsibility* को दिखाता है जो ’मैंने किया’ बनाम ’किसी और के करने को न रोका’ का फर्क मिटा देता है। Williams दिखाते हैं कि यही दबाव एजेंट के गहरे *ground projects* (Ψ) और *personal integrity* पर सीधा हमला करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Proponent Polarity Swap',
            whyTempting:
              'Reverses who endorses negative responsibility vs. personal integrity.',
            refutation:
              'Consequentialism entails negative responsibility (Φ), whereas Williams champions personal integrity (Ψ) against impersonal consequentialism.',
          },
          2: {
            trapName: 'Rule-Utilitarian Collapse Illusion',
            whyTempting:
              'Two-level utilitarians sometimes claim secondary dispositions reconcile consequentialism with integrity.',
            refutation:
              'Williams explicitly rejects that Φ and Ψ harmonize cleanly: treating one’s own deep moral commitments merely as utilitarian instruments produces psychological alienation, not reconciled integrity.',
          },
          3: {
            trapName: 'Religious-Reaction Misattribution',
            whyTempting:
              'Critics of utilitarianism are occasionally lumped with conservative religious absolutists.',
            refutation:
              'Williams shares utilitarianism’s secular, non-transcendental orientation (`Morality` Ch. 11)—he rejects theological voluntarism just as firmly as impersonal consequentialism.',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Moral Remainder, Alienation, and Esoteric Utilitarianism in Williams',
        sourceAnchor: 'Bernard Williams, Morality (1972), Ch. 11 ("Utilitarianism")',
        stem: 'Which of the following accurately express Bernard Williams’s deeper arguments in *Morality* Chapter 11?\nI. Utilitarianism leaves no genuine conceptual space for **tragic moral conflict and moral remainder** (justifiable remorse even after choosing the lesser evil), treating conflicts like balance-sheet calculations.\nII. Williams’s "integrity objection" reduces integrity to a selfish egoistic preference ("wanting to keep my own hands clean") comparable to wanting personal wealth.\nIII. Utilitarianism displays a troubling tendency toward **esoteric or manipulative morality** ("Government House" elitism), suggesting it might maximize overall utility if ordinary citizens remain non-utilitarians while elites apply utilitarian calculus.\nWhich statements are correct?',
        stemHi: '*Morality* Ch. 11 में Bernard Williams के गहरे तर्कों को कौन-से कथन सही व्यक्त करते हैं? I. उपयोगितावाद में दुखद नैतिक टकराव और **moral remainder** (सही फैसला लेने के बाद भी जायज़ पछतावे) के लिए कोई जगह नहीं बचती। II. Williams की *integrity* आपत्ति एक स्वार्थी इच्छा (’मेरे अपने हाथ साफ रहें’) जैसी है। III. उपयोगितावाद में एक **गुप्त/चालाक नैतिकता** (’Government House’ अभिजात्यवाद) की ओर झुकाव दिखता है कि आम जनता तो पुराने नियमों को मानती रहे और चुनिंदा अभिजात वर्ग उपयोगितावादी हिसाब लगाए।',
        options: ['I only', 'II and III only', 'I and II only', 'I and III only'],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और II',
          'केवल I और III',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and III accurately reflect *Morality* Ch. 11: Williams exposes consequentialism’s inability to honor moral remainder/regret and diagnoses its tendency to recommend esoteric/manipulative illusions for the public when non-utilitarian habits maximize aggregate happiness. Statement II is the exact **misreading** Williams warns against: integrity is NOT a selfish extra desire for "clean hands," but simply the structure of having genuine first-order commitments!',
        teachingTakeaway:
          'Williams critiques balance-sheet erasure of moral remainder and esoteric elitism, while denying that integrity is selfish "clean-hands" egoism.',
        explanationHi:
          'कथन I और III Williams के Ch. 11 के सटीक तर्क हैं। कथन II गलत है क्योंकि Williams खुद स्पष्ट करते हैं कि *integrity* अपने हाथ साफ रखने का कोई अलग स्वार्थी प्रोजेक्ट नहीं है, बल्कि अपनी वास्तविक प्रतिबद्धताओं पर टिके रहने का नाम है।',
        distractorAnalysis: {
          0: {
            trapName: 'Esotericism Oversight',
            whyTempting:
              'Moral remainder (I) is widely taught, while Williams’s critique of esoteric/manipulative utilitarianism (III) is subtler.',
            refutation:
              'In *Morality* Ch. 11, Williams explicitly exposes the manipulative paradox that consequentialism may work best if most people do *not* believe in consequentialism.',
          },
          1: {
            trapName: 'Self-Indulgence Caricature',
            whyTempting:
              'Utilitarian critics frequently dismiss Williams’s integrity objection as narcissistic hand-washing (II).',
            refutation:
              'Williams explicitly rejects II: an agent’s ground project may be wholly altruistic (e.g., justice or protecting vulnerable people), yet *still* constitute their personal integrity.',
          },
          2: {
            trapName: 'Egoistic Integrity Misreading',
            whyTempting:
              'Accepting I alongside II mistakenly treats "my integrity" as a self-centered possession.',
            refutation:
              'Statement II directly misrepresents Williams’s account of integrity as first-order identity with commitments rather than egoism.',
          },
        },
      },

      // --- UNIT 3 (Keys: 2, 0, 3, 1, 2, 0) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Nietzsche’s Natural History of Morals and Herd-Animal Morality',
        sourceAnchor: 'Nietzsche, Beyond Good and Evil, Part 5 (§§186–203)',
        stem: 'In Part 5 ("The Natural History of Morals," `§§186–203`) of *Beyond Good and Evil*, what fundamental error does Nietzsche diagnose in traditional European moral philosophers like Kant and the utilitarians?',
        stemHi: '*Beyond Good and Evil* Part 5 (`§§186–203`) में Nietzsche Kant और उपयोगितावादियों जैसे परंपरागत यूरोपीय नैतिक दार्शनिकों में कौन-सी बुनियादी भूल पकड़ते हैं?',
        options: [
          'They embraced excessive aristocratic cruelty and neglected the need for egalitarian democratic rights',
          'They promoted pure instinctual lawlessness (*laissez-aller*) instead of social discipline and compulsion',
          'They uncritically accepted their local **herd-animal morality (*Heerdenthier-Moral*)** as the only possible morality, trying to supply a "rational foundation" instead of first conducting a comparative typology of morals',
          'They grounded ethics in the Hindu concept of *mokṣa* rather than empirical British psychology',
        ],
        optionsHi: [
          'उन्होंने बहुत ज़्यादा कुलीन क्रूरता का समर्थन किया और लोकतांत्रिक अधिकारों को अनदेखा किया',
          'उन्होंने सामाजिक अनुशासन के बजाय पूरी मनमानी (*laissez-aller*) को बढ़ावा दिया',
          'उन्होंने पहले नैतिकताओं की तुलनात्मक जाँच (*typology of morals*) करने के बजाय अपनी स्थानीय **झुंड-प्राणी नैतिकता (*Heerdenthier-Moral*)** को ही एकमात्र संभव नैतिकता मानकर उसके लिए ’तार्किक आधार’ ढूँढने की कोशिश की',
          'उन्होंने ब्रिटिश मनोविज्ञान के बजाय भारतीय *mokṣa* की अवधारणा पर नीतिशास्त्र खड़ा किया',
        ],
        correctIndex: 2,
        correctExplanation:
          'In `§§186–202`, Nietzsche charges philosophers with naively assuming their local Christian/European morality—actually **herd-animal morality (*Heerdenthier-Moral*)** rooted in fear of exceptional strength—is "morality itself," rushing to justify (*begründen*) it rather than building a comparative **typology of morals** (`§186`).',
        teachingTakeaway:
          'Nietzsche demands a comparative typology of morals (`§186`) to unmask universalist ethics as regional herd-animal morality (`§§199–202`).',
        explanationHi:
          '`§§186–202` में Nietzsche कहते हैं कि दार्शनिकों ने बिना जांच किए ईसाई/लोकतांत्रिक यूरोपीय नैतिकता को ही ’स्वयं नैतिकता’ मान लिया, जबकि वह असल में ताकतवर लोगों के डर से बनी *Heerdenthier-Moral* है।',
        distractorAnalysis: {
          0: {
            trapName: 'Ideological Polarity Flip',
            whyTempting:
              'Students vaguely recall Nietzsche talks about cruelty and rank, and attribute that to his *opponents*.',
            refutation:
              'Nietzsche accuses Kantians, democrats, and utilitarians (`§202`) of **excessive herd leveling and pity**, NOT aristocratic cruelty.',
          },
          1: {
            trapName: 'Anarchic Laissez-Aller Confusion',
            whyTempting:
              'Nietzsche’s attack on herd morality can sound like rejecting all rules and discipline.',
            refutation:
              'In `§188`, Nietzsche explicitly attacks *laissez-aller* and celebrates **long compulsion and tyrannical discipline** as the creator of all spiritual freedom and subtlety!',
          },
          3: {
            trapName: 'Geographic/Tradition Distractor',
            whyTempting:
              'Unit 4 covers *mokṣa*, and Nietzsche sometimes comments on Indian thought elsewhere.',
            refutation:
              'In `BGE` Part 5 (`§§186–202`), Nietzsche specifically targets European Christian, Kantian, democratic, socialist, and British utilitarian morality.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Discipline of Suffering and Redlichkeit in BGE Part 7',
        sourceAnchor: 'Nietzsche, Beyond Good and Evil, Part 7 (§§225–230)',
        stem: 'Why does Nietzsche dismiss hedonism, pessimism, utilitarianism, and eudaimonism alike as "foreground philosophies and naiveties" in *Beyond Good and Evil* `§225`?',
        stemHi: '*Beyond Good and Evil* `§225` में Nietzsche सुखवाद, निराशावाद, उपयोगितावाद और *eudaimonism* चारों को ’सतही और बचकाने दर्शन’ कहकर क्यों खारिज करते हैं?',
        options: [
          'Because all four measure the value of human life strictly by pleasure and pain and seek the **abolition of suffering**, ignoring that **the discipline of *great* suffering** alone has created all human enhancements',
          'Because none of them uses Bentham’s mathematical calculus accurately enough to maximize physical pleasure',
          'Because they demand too much painful self-sacrifice and ascetic discipline from artists and thinkers',
          'Because they elevate intellectual honesty (*Redlichkeit*) over biological comfort and social equality',
        ],
        optionsHi: [
          'क्योंकि ये चारों जीवन का मूल्य केवल सुख-दुख से नापते हैं और **दुख को मिटाने** का लक्ष्य रखते हैं, यह अनदेखा करते हुए कि केवल **बड़े दुख के अनुशासन** ने ही इंसान की हर ऊँचाई को गढ़ा है',
          'क्योंकि उनमें से कोई भी Bentham के गणित का सही इस्तेमाल करके शारीरिक सुख नहीं बढ़ा पाता',
          'क्योंकि वे कलाकारों और विचारकों से बहुत ज़्यादा दर्दनाक त्याग की माँग करते हैं',
          'क्योंकि वे शारीरिक आराम से ऊपर बौद्धिक ईमानदारी (*Redlichkeit*) को रखते हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'In `§225`, Nietzsche explicitly lumps together hedonism, pessimism, utilitarianism, and eudaimonism for evaluating existence by pleasure and pain and aiming at *the abolition of suffering* (*Abschaffung des Leidens*). Against them, he asserts that **"the discipline of suffering, of *great* suffering—do you not know that only *this* discipline has created all enhancements of man so far?"**',
        teachingTakeaway:
          'Nietzsche’s anti-utilitarianism in `§225` rejects pain-elimination because great suffering—not comfort—forges human elevation.',
        explanationHi:
          '`§225` में Nietzsche इन चारों धाराओं को एक साथ रखकर खारिज करते हैं क्योंकि ये सब *Abschaffung des Leidens* (दुख का अंत) चाहती हैं, जबकि उनके अनुसार महान कष्ट और संघर्ष के अनुशासन से ही मानवीय महानता पैदा होती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Internal Technical Quibble Trap',
            whyTempting:
              'Critics of Bentham often fault his mathematical precision.',
            refutation:
              'Nietzsche rejects the entire pleasure–pain metric as shallow ("foreground"), not its arithmetic execution.',
          },
          2: {
            trapName: 'Ascetic-Punishment Inversion',
            whyTempting:
              'Kant and Christianity sometimes sound austere or anti-pleasure.',
            refutation:
              'In `§225`, Nietzsche specifically criticizes modern welfare/utilitarian philosophies for wanting to **abolish suffering** and create comfortable, painless herd-existence ("green-pasture happiness").',
          },
          3: {
            trapName: 'Virtue Attribution Swap',
            whyTempting:
              'Honesty (*Redlichkeit*) appears prominently two aphorisms later in `§227`.',
            refutation:
              'Nietzsche claims **Redlichkeit** as *"our virtue"* (the free spirits’ virtue, `§227`), NOT the mistake of utilitarianism and hedonism.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Textual Nuances of BGE Parts 5 & 7 and §260 (Master vs. Slave Morality)',
        sourceAnchor: 'Nietzsche, Beyond Good and Evil, Parts 5 & 7 (§§188, 203, 221, 227) & §260',
        stem: 'Assess the following precise scholarly statements about Nietzsche’s *Beyond Good and Evil*:\nI. In `§188`, Nietzsche argues that all lasting human elevation, subtlety, and spiritual freedom arise from *laissez-aller* rejection of every constraint.\nII. In `§221`, Nietzsche affirms an **order of rank (*Rangordnung*)**, insisting that moralities must abandon universal equivalence ("what is right for one cannot be right for another").\nIII. While Parts 5 and 7 establish the herd-instinct diagnosis (`§§199–202`), the call for new philosophers (`§203`), and the critique of utilitarian pain-avoidance (`§225`), the explicit typology of **Master vs. Slave Morality (*Herren-Moral* vs. *Sklaven-Moral*)** occurs in **Part 9 (`§260`)**.\nWhich statements are correct?',
        stemHi: 'Nietzsche के *Beyond Good and Evil* के बारे में इन तीन शोधपरक कथनों को परखें: I. `§188` में Nietzsche कहते हैं कि सारी मानवीय ऊँचाई और आध्यात्मिक आज़ादी हर नियम को तोड़ने वाली ढील (*laissez-aller*) से आती है। II. `§221` में वे **श्रेणी-क्रम (*Rangordnung*)** का समर्थन करते हैं (’जो एक के लिए सही है वह दूसरे के लिए नहीं हो सकता’)। III. जहाँ Parts 5 और 7 झुंड-प्रवृत्ति (`§§199–202`), नए दार्शनिकों (`§203`) और दुख-निवारण की आलोचना (`§225`) रखते हैं, वहीं **Master बनाम Slave Morality** का स्पष्ट वर्णन **Part 9 (`§260`)** में आता है। कौन-से कथन सही हैं?',
        options: ['I and II only', 'I and III only', 'I, II, and III', 'II and III only'],
        optionsHi: [
          'केवल I और II',
          'केवल I और III',
          'I, II और III तीनों',
          'केवल II और III',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements II and III are completely accurate: `§221` defends *Rangordnung* against universalizable morality, and *Herren-Moral* vs. *Sklaven-Moral* is explicitly presented in `§260` (Part 9, "What is Noble?"), extending Parts 5 and 7. Statement I is false: `§188` explicitly attacks *laissez-aller* and insists *long compulsion* (*lange Unfreiheit*) creates everything worth having.',
        teachingTakeaway:
          'Remember: `§188` praises *long discipline* (not *laissez-aller*), `§221` establishes *Rangordnung*, and *Herren-/Sklaven-Moral* lives explicitly in `§260` (Part 9).',
        explanationHi:
          'कथन II और III बिल्कुल सटीक हैं (`§221` में *Rangordnung* और `§260` Part 9 में *Herren-Moral/Sklaven-Moral*)। कथन I ठीक उल्टा है क्योंकि `§188` ढील (*laissez-aller*) का खंडन करके लंबे कठोर अनुशासन और मजबूरी को रचनात्मकता की जड़ बताता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Romantic Nietzsche Caricature & Textual Misplacement',
            whyTempting:
              'Many readers imagine Nietzsche praises pure unrestrained impulse (I) and assume *Master vs. Slave* must be inside Part 5 or 7 (missing III).',
            refutation:
              '`§188` explicitly declares *laissez-aller* destroys human excellence; and *Herren-/Sklaven-Moral* is famously located at `§260` (Part 9).',
          },
          1: {
            trapName: 'Impulse-Freedom Confusion',
            whyTempting:
              'Accepts III’s textual accuracy while slipping on `§188`.',
            refutation:
              'Statement I directly contradicts the opening sentence of `§188` praising long compulsion over *laissez-aller*.',
          },
          2: {
            trapName: 'All-True Inclusion Trap',
            whyTempting:
              'Nietzsche’s talk of "free spirits" misleads readers into equating him with *laissez-aller*.',
            refutation:
              'Nietzsche’s free spirits are forged by severe self-discipline (`§188, §§225–230`), never lazy *laissez-aller*.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Annette Baier’s Critique of Kantian and Rawlsian Justice-Only Frameworks',
        sourceAnchor: 'Annette Baier, "The Need for More than Justice" (2000, pp. 89–96)',
        stem: 'According to Annette Baier in *"The Need for More than Justice"*, what is the central blind spot shared by traditional Kantian and Rawlsian liberal justice theories?',
        stemHi: '*’The Need for More than Justice’* में Annette Baier के अनुसार Kant और Rawls जैसे पारंपरिक उदारवादी न्याय सिद्धांतों का सबसे बड़ा अंधा कोना (*blind spot*) क्या है?',
        options: [
          'They prohibit individual citizens from making contracts or exercising autonomous legal rights',
          'They model moral agency on independent, rough equals entering voluntary agreements—ignoring prolonged human dependency, asymmetrical unchosen care ties, emotional responsiveness, and the domestic nurturing work that makes justice itself possible',
          'They place too much weight on David Hume’s philosophy of sympathy and parental affection',
          'They unconditionally adopt Carol Gilligan’s "care voice" as superior to impartial fairness',
        ],
        optionsHi: [
          'वे नागरिकों को कानूनी समझौते करने या अपने अधिकार इस्तेमाल करने से रोकते हैं',
          'वे नैतिक व्यक्ति को स्वतंत्र और लगभग बराबर वयस्कों के बीच स्वैच्छिक समझौते के मॉडल पर गढ़ते हैं—जिससे बचपन/बीमारी की लंबी निर्भरता, बिना चुने हुए असमान रिश्ते, भावनात्मक देखभाल और वह घरेलू पोषण काम गायब हो जाता है जो खुद न्याय को संभव बनाता है',
          'वे David Hume की सहानुभूति और माता-पिता के स्नेह को बहुत ज़्यादा महत्व दे देते हैं',
          'वे बिना शर्त Carol Gilligan की *care voice* को निष्पक्षता से ऊपर मान लेते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'Baier demonstrates that justice-only models (Plato, Locke, Kant, Rawls) presuppose independent, roughly equal, mutually disinterested contractors—rendering invisible infancy, illness, unchosen unequal ties, emotional attunement, and the care labor (acknowledged only quietly by Rawls in Part III!) needed to cultivate a sense of justice.',
        teachingTakeaway:
          'Liberal justice theories presuppose care-formed autonomous equals while omitting dependency, inequality, and emotion from their core architecture.',
        explanationHi:
          'Baier दिखाती हैं कि न्याय-केंद्रित सिद्धांत मान लेते हैं कि इंसान मानो मशरूम की तरह अचानक आज़ाद वयस्क पैदा होता है—वे उस पूरी देखभाल और निर्भरता के ढाँचे को नजरअंदाज करते हैं जो वयस्क नागरिक को तैयार करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Contract Prohibition Inversion',
            whyTempting:
              'Simple inversion of contractarianism.',
            refutation:
              'Kantian/Rawlsian justice *centers* voluntary contracts and equal rights—that is precisely why it distorts unchosen unequal relationships like parenting!',
          },
          2: {
            trapName: 'Humean Ally Misplacement',
            whyTempting:
              'Baier discusses Hume extensively in the essay, tempting students to lump Hume with the targets.',
            refutation:
              'Baier champions **David Hume** as her philosophical *ally* ("the woman’s moral theorist") against Kantian rationalism because Hume honored sympathy and natural care.',
          },
          3: {
            trapName: 'Gilligan Adoption Error',
            whyTempting:
              'Baier draws heavily on Carol Gilligan.',
            refutation:
              'Kohlbergian/Kantian/Rawlsian theorists *overlooked* or subordinated Gilligan’s care perspective—Baier uses Gilligan to critique them!',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Why We Need "More than Justice": Appropriate Trust as Synthesis',
        sourceAnchor: 'Annette Baier, "The Need for More than Justice" (2000, pp. 89–96)',
        stem: '**Assertion [A]:** Annette Baier argues that feminist ethics must completely abolish concepts of justice, equality, and rights in favor of a pure ethic of emotional care.\n**Reason [R]:** In Baier’s view, care without justice risks parochial favoritism and exploitation of caregivers, while justice without care ignores vulnerability—requiring both perspectives to be integrated through **appropriate, non-exploitative trust**.',
        stemHi: '**Assertion [A]:** Annette Baier तर्क देती हैं कि नारीवादी नीतिशास्त्र को न्याय, समानता और अधिकारों की अवधारणा को पूरी तरह मिटाकर केवल भावनात्मक देखभाल (*care*) की नैतिकता रखनी चाहिए। **Reason [R]:** Baier की नज़र में बिना न्याय की देखभाल से पक्षपात और देखभाल करने वालों के शोषण का खतरा रहता है, जबकि बिना देखभाल का न्याय कमज़ोरी को अनदेखा करता है—इसलिए दोनों को **उचित, शोषण-रहित विश्वास (*appropriate trust*)** से जोड़ना ज़रूरी है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
          '[A] is true, but [R] is false',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, लेकिन [R] सही है',
          '[A] सही है, लेकिन [R] गलत है',
        ],
        correctIndex: 2,
        correctExplanation:
          '[A] is false: Baier’s title is deliberately *"The Need for **More than** Justice"*—she insists justice remains indispensable to guard against oppression and caregiver exploitation. [R] accurately captures Baier’s exact integrative thesis: care and justice correct each other’s pathologies and unite via **appropriate, non-exploitative trust**.',
        teachingTakeaway:
          'Baier calls for *integrating* care and justice through appropriate trust—never abolishing justice.',
        explanationHi:
          '[A] गलत है क्योंकि Baier के लेख का शीर्षक ही *’More than Justice’* है—वे न्याय को हटाने के नहीं, उसे *पूरा करने* के पक्ष में हैं। [R] उनके दोनों पहलुओं के संतुलित मेल को ठीक-ठीक व्यक्त करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Justice Extremism Trap',
            whyTempting:
              'Critiques of Rawls/Kant can sound like calls to scrap justice altogether.',
            refutation:
              'Baier explicitly cautions that care alone without justice easily breeds favoritism, paternalism, and the subordination of women caregivers.',
          },
          1: {
            trapName: 'Inconsistent Affirmation Trap',
            whyTempting:
              'Seeing [R] is right, readers forget that [R] directly *contradicts* [A]’s claim to "completely abolish" justice.',
            refutation:
              'If care without justice risks exploitation ([R]), justice clearly *cannot* be abolished ([A] is false).',
          },
          3: {
            trapName: 'Polarized Care/Justice Swap',
            whyTempting:
              'Mistakenly identifies care ethics with pure anti-justice sentimentalism.',
            refutation:
              '[R] accurately states Baier’s mature synthesis via appropriate trust.',
          },
        },
      },
      {
        id: 'u3_q6',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Structural Mapping: Kant vs. Nietzsche vs. Baier',
        sourceAnchor: 'Kant KpV; Nietzsche BGE Parts 5 & 7; Baier "Need for More than Justice"',
        stem: 'Consider three normative architectures:\n- **Model T₁:** Moral normativity requires universalizable rational laws authored by autonomous, mutually independent wills, abstracting from empirical feelings and particular attachments.\n- **Model T₂:** Universalizable equality and anti-suffering norms are symptoms of herd-fear diminishing human rank; higher values demand creative inequality (*Rangordnung*) and the discipline of suffering.\n- **Model T₃:** Impartial rights and equality are necessary moral minimums, yet human vulnerability and relational "second-person" agency require augmenting justice with responsive care and non-exploitative trust.\nWhich attribution is strictly correct?',
        stemHi: 'तीन नैतिक ढाँचे देखें: **T₁:** नैतिकता के लिए स्वायत्त, एक-दूसरे से स्वतंत्र इच्छाओं द्वारा बनाए गए सार्वभौमिक तार्किक नियम चाहिए जो भावनाओं और निजी लगाव से अलग हों। **T₂:** सार्वभौमिक समानता और दुख मिटाने वाले नियम झुंड-डर के लक्षण हैं; ऊँचे मूल्य रचनात्मक असमानता (*Rangordnung*) और दुख के अनुशासन से बनते हैं। **T₃:** निष्पक्ष अधिकार न्यूनतम ज़रूरत हैं, पर मानवीय कमज़ोरी और रिश्तों की वास्तविकता के लिए न्याय को संवेदनशील देखभाल और शोषण-रहित विश्वास से जोड़ना होगा। इनका सही मिलान कौन-सा है?',
        options: [
          'T₁ = Kantian Deontology; T₂ = Nietzsche (*Beyond Good and Evil* Parts 5 & 7); T₃ = Annette Baier (*The Need for More than Justice*)',
          'T₁ = Nietzsche; T₂ = Annette Baier; T₃ = Kantian Deontology',
          'T₁ = Annette Baier; T₂ = Kantian Deontology; T₃ = J. S. Mill',
          'T₁ = J. S. Mill; T₂ = Nietzsche; T₃ = Strict Kohlbergian Justice',
        ],
        optionsHi: [
          'T₁ = Kantian Deontology; T₂ = Nietzsche (*Beyond Good and Evil* Parts 5 & 7); और T₃ = Annette Baier (*The Need for More than Justice*)',
          'T₁ = Nietzsche; T₂ = Annette Baier; और T₃ = Kantian Deontology',
          'T₁ = Annette Baier; T₂ = Kantian Deontology; और T₃ = J. S. Mill',
          'T₁ = J. S. Mill; T₂ = Nietzsche; और T₃ = सख्त Kohlbergian Justice',
        ],
        correctIndex: 0,
        correctExplanation:
          'T₁ captures Kant’s formal autonomous law; T₂ captures Nietzsche’s critique in *BGE* Parts 5 & 7 (`§§199–203, 221, 225`); and T₃ captures Baier’s relational synthesis of justice, care, and appropriate trust.',
        teachingTakeaway:
          'Nietzsche and Baier both dismantle T₁’s detached universalism, yet diverge sharply—rank and hardness (T₂) vs. shared vulnerability and trust (T₃).',
        explanationHi:
          'T₁ Kant के स्वायत्त सार्वभौमिक नियम को, T₂ Nietzsche के *Rangordnung* और दुख-अनुशासन को, तथा T₃ Baier के न्याय + देखभाल + विश्वास के समन्वय को ठीक-ठीक दिखाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Three-Way Attribution Scramble',
            whyTempting:
              'Quickly confuses who attacks vs. defends universalizable autonomy.',
            refutation:
              'Nietzsche attacks universalizable autonomy (T₁) from the angle of rank (T₂), whereas Baier augments it with care and trust (T₃).',
          },
          2: {
            trapName: 'Baier–Kant Conflation',
            whyTempting:
              'Both Baier and Mill discuss feelings/sympathy, blurring T₃.',
            refutation:
              'Baier rejects *only*-autonomous detachment (T₁) while synthesizing justice and care (T₃), NOT championing detached Kantian rationalism.',
          },
          3: {
            trapName: 'Kohlberg vs. Baier Mix-up',
            whyTempting:
              'Baier opens her essay by discussing Kohlberg and Gilligan.',
            refutation:
              'Strict Kohlbergian justice embodies T₁’s justice-only ceiling, which Baier critiques via Gilligan in T₃.',
          },
        },
      },

      // --- UNIT 4 (Keys: 3, 1, 2, 0, 3, 1) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Karaṇīya Mettā Sutta: Moral Prerequisites and Mother–Child Simile',
        sourceAnchor: 'Karaṇīya Mettā Sutta (Khp 9 = Sn 1.8), Piya Tan (1987)',
        stem: 'Which set of statements faithfully reflects the *Karaṇīya Mettā Sutta* (Khp 9 / Sn 1.8)?',
        stemHi: '*Karaṇīya Mettā Sutta* (Khp 9 / Sn 1.8) की शिक्षा को इनमें से कौन-सा विकल्प सही तरह व्यक्त करता है?',
        options: [
          'Loving-kindness (*mettā*) is restricted exclusively to human beings who have already attained *arahantship*, excluding animals and unseen spirits',
          'The mother–only-child simile teaches partial preference for one’s biological family over strangers and enemies',
          'Because *mettā* is a purely mental wish, everyday moral conduct (*sīla*) and abstaining from minor wrongs are irrelevant to cultivating it',
          'Before radiating boundless *mettā* (like a mother protecting her only child with her life) toward all weak/strong, visible/invisible beings, one cultivates uprightness, gentleness, contentment, and abstains from even the slightest censurable wrong',
        ],
        optionsHi: [
          'मैत्री (*mettā*) केवल उन मनुष्यों तक सीमित है जो *arahantship* पा चुके हैं, इसमें जानवर या अदृश्य प्राणी नहीं आते',
          'इकलौते बच्चे की रक्षा करती माँ का उदाहरण बताता है कि अनजान लोगों के बजाय अपने परिवार से पक्षपात करना चाहिए',
          'चूँकि *mettā* केवल मानसिक इच्छा है, इसलिए रोज़मर्रा के आचरण (*sīla*) और छोटे दोषों से बचने का कोई महत्व नहीं',
          'सभी कमज़ोर/ताकतवर, दिखने/न दिखने वाले प्राणियों पर (माँ द्वारा जान की बाज़ी लगाकर इकलौते बच्चे की रक्षा की तरह) असीमित *mettā* फैलाने से पहले, व्यक्ति को सीधापन, कोमलता, संतोष अपनाना और छोटी से छोटी निंदनीय गलती से भी बचना होता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'The *Karaṇīya Mettā Sutta* opens (vv. 1–3) with 15 moral prerequisites (*sakko, ujū, mudu, santussako*, avoiding even the slightest wrong censured by the wise), extends goodwill to all beings (*tasā vā thāvarā vā*, seen/unseen, near/far), forbids deception/ill-will (*byārosanā paṭighasaññā*), and invokes the mother–only-child simile (v. 7) to express boundless universal protection.',
        teachingTakeaway:
          'In the *Mettā Sutta*, boundless universal loving-kindness grows directly out of rigorous daily *sīla* and non-deception.',
        explanationHi:
          '*Mettā Sutta* की शुरुआत (vv. 1–3) ही 15 नैतिक सद्गुणों (*sīla*—सक्षम, सीधा, कोमल, संतुष्ट, बुद्धिमानों द्वारा निंदित छोटे दोष से भी दूर) से होती है, और फिर माँ के उदाहरण के साथ बिना किसी अपवाद के सभी प्राणियों तक मैत्री फैलाने की शिक्षा दी जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anthropocentric Restriction Trap',
            whyTempting:
              'Many Western moral theories limit direct moral standing to rational human adults.',
            refutation:
              'Verses 4–5 explicitly encompass *all* living beings (*sabbe sattā*): trembling or firm, tiny or huge, seen or unseen, born or seeking birth.',
          },
          1: {
            trapName: 'Partial Clinging Misreading',
            whyTempting:
              'In everyday life, a mother’s love is partial toward her own child.',
            refutation:
              'Verse 7 uses the mother’s *intensity and self-sacrificing protection* as a simile for extending boundless care *"toward **all** beings"* (*sabba-bhūtesu mānasaṃ bhāvaye aparimāṇaṃ*), while v. 10 rejects sensual clinging (*gedha*).',
          },
          2: {
            trapName: 'Antinomian Meditation Trap',
            whyTempting:
              'Pop presentations treat loving-kindness meditation as merely smiling inwardly without ethical restraint.',
            refutation:
              'Verses 1–3 explicitly require uprightness, humility, contentment, light livelihood, and never committing even the slightest blameworthy act (*na ca khuddaṃ samācare kiñci*).',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'The Four Brahmavihāras and Liberation in the Mettā Sutta',
        sourceAnchor: 'Karaṇīya Mettā Sutta (Sn 1.8), Piya Tan (1987); Miller (1979); Aronson (1980)',
        stem: 'Consider the following statements regarding *mettā* and the *Brahmavihāras* in the *Karaṇīya Mettā Sutta* and Theravāda commentary:\nI. In the complete fourfold *Brahmavihāra* matrix, *mettā* (loving-kindness), *karuṇā* (compassion), *muditā* (sympathetic joy), and *upekkhā* (equanimity) counteract ill-will, cruelty, envy, and partiality/aversion respectively.\nII. Verse 9 of the *Mettā Sutta* designates cultivating this mindfulness of loving-kindness across all four postures as **"this sublime abiding here" (*brahmam etaṃ vihāraṃ*)**.\nIII. The *Mettā Sutta* teaches that cultivating *mettā* aims solely at pleasant social harmony and rebirth in heaven, never at transcending rebirth (*na hi jātu gabbhaseyyaṃ punar eti*).\nWhich statements are correct?',
        stemHi: '*Karaṇīya Mettā Sutta* और थेरवाद परंपरा में *mettā* व *Brahmavihāras* पर इन कथनों की जाँच करें: I. चारों *Brahmavihāras* में *mettā* (मैत्री), *karuṇā* (करुणा), *muditā* (मुदिता) और *upekkhā* (समता) क्रमशः द्वेष, क्रूरता, ईर्ष्या और राग-द्वेष के पक्षपात को काटते हैं। II. सूत्त का नौवाँ श्लोक चारों मुद्राओं में मैत्री-स्मृति को **’यहाँ का यह श्रेष्ठ निवास’ (*brahmam etaṃ vihāraṃ*)** कहता है। III. *Mettā Sutta* केवल स्वर्ग और सामाजिक शांति के लिए है, इसका पुनर्जन्म से मुक्ति से कोई लेना-देना नहीं। कौन-से कथन सही हैं?',
        options: ['I only', 'I and II only', 'II and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I',
          'केवल I और II',
          'केवल II और III',
          'I, II और III तीनों',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I and II are accurate: Theravāda ethics maps the four *Brahmavihāras* (*mettā, karuṇā, muditā, upekkhā*) against their exact opposite mental defilements, and Sn 1.8 v. 9 explicitly calls *mettā*-mindfulness *brahmaṃ etaṃ vihāraṃ*. Statement III is false: v. 10 declares that combined with *sīla*, insight (*dassana*), and abandoning sensual greed, one **"never comes again to lie in a womb"** (*non-returner* / *nibbāna* trajectory)!',
        teachingTakeaway:
          'In the *Mettā Sutta*, *brahmaṃ vihāraṃ* is not merely worldly harmony—linked with insight (*dassana*) and non-greed, it culminates in transcendence of rebirth.',
        explanationHi:
          'कथन I और II बिल्कुल सही हैं। कथन III गलत है क्योंकि श्लोक 10 साफ कहता है कि मिथ्या-दृष्टि छोड़कर, शीलवान और अंतर्दृष्टि (*dassana*) से युक्त होकर कामनाओं से मुक्त होने वाला साधक फिर कभी गर्भ में नहीं लौटता (*na hi jātu gabbhaseyyaṃ punar eti*)।',
        distractorAnalysis: {
          0: {
            trapName: 'Posture & Brahmam-Vihāram Oversight',
            whyTempting:
              'Students recall the four *Brahmavihāras* from textbooks but miss that Sn 1.8 v. 9 actually coins *brahmam etaṃ vihāraṃ* directly.',
            refutation:
              'Verse 9 explicitly states: *"tiṭṭhaṃ caraṃ nisinno vā sayāno vā... brahmam etaṃ vihāram idha-m-āhu."* Thus II is directly textual.',
          },
          2: {
            trapName: 'Worldly-Reward Reduction',
            whyTempting:
              'Later folk piety sometimes reduced *mettā* chanting solely to worldly protection or heavenly merit.',
            refutation:
              'Verse 10 explicitly culminates in abandoning wrong views, gaining insight (*dassana*), removing greed, and ending womb-rebirth (*na hi jātu gabbhaseyyaṃ punar eti*).',
          },
          3: {
            trapName: 'Soteriological Blind Spot',
            whyTempting:
              'Misses the negation in III by treating *Brahmavihāras* as merely ethical rather than liberating.',
            refutation:
              'Verse 10 explicitly establishes liberation from rebirth (*anāgāmī / nibbāna* goal), contradicting III’s claim.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Yoga, Kaṣāya, and Sāmparāyika vs. Īryāpatha Āsrava',
        sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra 6.1–4 (Tatia trans. 2007)',
        stem: 'According to Umāsvāti’s *Tattvārtha Sūtra* (`6.1–4`), what distinguishes **sāmparāyika āsrava** (transmigration-binding karmic influx) from **īryāpatha āsrava** (momentary, non-binding influx)?',
        stemHi: 'Umāsvāti के *Tattvārtha Sūtra* (`6.1–4`) के अनुसार जन्म-मरण में बाँधने वाले **sāmparāyika āsrava** और बिना बंधन वाले क्षणिक **īryāpatha āsrava** में क्या अंतर है?',
        options: [
          'Whether the physical action is performed with the body versus spoken or merely thought in the mind',
          'Whether the external object harmed is a five-sensed mobile animal rather than an immobile plant',
          'Whether the *yoga* (activity of body, speech, or mind) is accompanied by **passions (*kaṣāya*: anger, pride, deceit, greed)** or is **devoid of passions (*akaṣāya*)**',
          'Whether the agent offers Vedic fire-sacrifices in accordance with *śruti* injunctions',
        ],
        optionsHi: [
          'कर्म शरीर से किया गया है या केवल वाणी और मन से सोचा गया है',
          'बाहरी नुकसान पाँच-इंद्रिय वाले चलते जीव को पहुँचा है या स्थिर पौधे को',
          'क्रिया (*yoga*) **कषाय (*kaṣāya*: क्रोध, मान, माया, लोभ)** के साथ हुई है या **कषाय से पूरी तरह मुक्त (*akaṣāya*)** होकर हुई है',
          'कर्ता *śruti* के नियमों के अनुसार वैदिक यज्ञ कर रहा है या नहीं',
        ],
        correctIndex: 2,
        correctExplanation:
          '*Tattvārtha Sūtra* `6.4` (*sakaṣāyākaṣāyayoḥ sāmparāyikeryāpathayoḥ*) explicitly distinguishes them by **kaṣāya** (passions): activity driven by anger, pride, deceit, or greed causes *sāmparāyika* (binding) influx, whereas passionless (*akaṣāya*) activity (such as a *kevalin*’s movement) causes merely *īryāpatha* influx without enduring bondage.',
        teachingTakeaway:
          'Passionate intent (*kaṣāya*)—not bare physical movement (*yoga*)—turns karmic contact into transmigration-binding bondage (`6.4`).',
        explanationHi:
          '*Tattvārtha Sūtra* `6.4` (*sakaṣāyākaṣāyayoḥ sāmparāyikeryāpathayoḥ*) साफ करता है कि बाहरी हिलना-डुलना नहीं, बल्कि भीतर का कषाय (*kaṣāya*) ही कर्म को आत्मा में चिपकाकर *sāmparāyika* बंधन बनाता है; बिना कषाय वाली गतिविधि केवल *īryāpatha* होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Threefold Yoga Confusion',
            whyTempting:
              '`6.1` defines *yoga* as action of body, speech, and mind.',
            refutation:
              'All three (*kāya, vāk, manas*) constitute *yoga* (`6.1`) and *āsrava* (`6.2`); `6.4` separates *sāmparāyika* from *īryāpatha* strictly by presence or absence of *kaṣāya*.',
          },
          1: {
            trapName: 'Adhikaraṇa Factor Substitution',
            whyTempting:
              '`6.7`–`6.9` discuss *adhikaraṇa* (living/non-living substratum and sense-tiers) for scaling karmic gravity.',
            refutation:
              '*Adhikaraṇa* differentiates the *degree/type* of karmic intensity among passionate acts (`6.7`), NOT the fundamental boundary between *sāmparāyika* and *īryāpatha* (`6.4`).',
          },
          3: {
            trapName: 'Vedic Ritualism Intrusion',
            whyTempting:
              'Confuses Jaina *śramaṇa* ethics with Mīmāṃsā Vedic *dharma*.',
            refutation:
              'Jainism rejects Vedic ritual sacrifice (*hiṃsā* of animals) outright as unwholesome *aśubha āsrava*.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Tattvārtha Sūtra Ch. 6: Intensity Factors, Avratas, and Compassion',
        sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra Ch. 6 (6.3, 6.7–13; Tatia trans. 2007)',
        stem: '**Assertion [A]:** In *Tattvārtha Sūtra* Chapter 6, Jaina ethics rejects crude physicalism by grading karmic influx according to mental passion intensity (*tīvra-manda-bhāva*), knowing vs. unknowing action (*jñātājñāta*), substratum (*adhikaraṇa*), and effort (*vīrya*), while linking *sātā-vedanīya* (pleasure-bearing) influx to compassion (*anukampā*) for all beings and vow-observers.\n**Reason [R]:** Furthermore, because *śubha* (wholesome) activity produces meritorious *puṇya āsrava* (`6.3`), Jaina ethics regards accumulating *puṇya* through the five *avratas* (non-restraints) as identical to final liberation (*mokṣa*).',
        stemHi: '**Assertion [A]:** *Tattvārtha Sūtra* Ch. 6 में जैन नीतिशास्त्र स्थूल भौतिकवाद को नकारते हुए कर्म-प्रवाह को कषाय की तीव्रता (*tīvra-manda-bhāva*), जानबूझकर/अनजाने होने (*jñātājñāta*), आधार और प्रयास (*vīrya*) से नापता है, और सभी जीवों व व्रतियों के प्रति करुणा (*anukampā*) को सुखद *sātā-vedanīya* कर्म से जोड़ता है। **Reason [R]:** इसके अलावा, चूँकि *śubha* गतिविधि से पुण्य (*puṇya āsrava*, `6.3`) मिलता है, इसलिए जैन नीतिशास्त्र पाँच *avratas* (असंयम) से पुण्य इकट्ठा करने को ही अंतिम *mokṣa* मानता है।',
        options: [
          '[A] is true, but [R] is false',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, लेकिन [R] सही है',
        ],
        correctIndex: 0,
        correctExplanation:
          '[A] accurately states `6.7` (the four intensity factors) and `6.12/13` (*anukampā* and restraint yielding *sātā-vedanīya*). [R] is doubly false: first, *avratas* (non-restraints: violence, falsehood, stealing, unchastity, possessiveness) cause **demerit/bondage**, NOT *puṇya* (it is the **vratas**—*mahāvrata* and *aṇuvrata*—that eliminate *avratas*); second, even *puṇya* binds the soul in *saṃsāra* and is distinct from *mokṣa* (which requires stoppage *saṃvara* and shedding *nirjarā*).',
        teachingTakeaway:
          'Chapter 6 grades karma by intent/awareness (`6.7`), rewards *anukampā* (`6.12`), condemns the 5 *avratas*, and distinguishes *puṇya* from passionless *mokṣa*.',
        explanationHi:
          '[A] सूत्र `6.7` और `6.12/13` का बिल्कुल सही सारांश है। [R] दोहरी गलती करता है: पाँच *avratas* पुण्य नहीं बल्कि *pāpa* लाते हैं, और जैन दर्शन में *puṇya* भी एक बंधन ही है जिसे पार करके कषाय-रहित *mokṣa* मिलता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Puṇya = Mokṣa & Avrata Flip',
            whyTempting:
              'Students casually equate "good karma (*puṇya*)" with liberation and skim past the negative prefix in *a-vrata*.',
            refutation:
              '*Avrata* means **non-restraint** (lack of vows!), and in Jainism *puṇya* is still karmic bondage—far short of *mokṣa*.',
          },
          2: {
            trapName: 'Partial Approval Oversight',
            whyTempting:
              'Recognizing `6.3` mentions *śubha → puṇya*, students miss the two errors embedded at the end of [R].',
            refutation:
              'Both *avratas* yielding *puṇya* and *puṇya* equaling *mokṣa* are outright falsehoods in Jaina philosophy.',
          },
          3: {
            trapName: 'Rigorous-Physicalism Stereotype',
            whyTempting:
              'Textbooks sometimes caricature Jainism as treating accidental physical harm identically to intentional murder.',
            refutation:
              'Sūtra `6.7` explicitly grades influx by *tīvra-manda-bhāva* (passion intensity) and *jñātājñāta* (awareness), verifying [A].',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Bhagavad Gītā 2.20 and 2.47–50: Ātman, Samatva, and Karmasu Kauśalam',
        sourceAnchor: 'Bhagavad Gītā 2.20, 2.47–50 with Śaṅkara-bhāṣya (Mahadeva Sastri 1901)',
        stem: 'Which synthesis accurately reflects the exact textual teaching of *Bhagavad Gītā* `2.20` and `2.47–50`?',
        stemHi: '*Bhagavad Gītā* `2.20` और `2.47–50` की मूल शिक्षा को इनमें से कौन-सा विकल्प सही रूप में रखता है?',
        options: [
          'The *Ātman* undergoes subtle birth and decay along with the body (`2.20`), so Arjuna should abandon all action (*akarma*) immediately to avoid karma (`2.47`)',
          'Because one’s *adhikāra* includes control over results (*phala*), *buddhi-yoga* directs the agent to maximize *sukṛta* (merit) while avoiding *duṣkṛta* (`2.50`)',
          'Action driven by fruit-desire (*phalahetavaḥ*) is superior to *buddhi-yoga* because desire energizes *svadharma* (`2.49`)',
          'The *Ātman* is unborn and eternal (`2.20`), one’s *adhikāra* extends to action alone—never to fruits nor inaction (`2.47`)—*samatva* (evenness in success and failure) is Yoga (`2.48`), and *buddhi-yoga* casts off **both** merit (*sukṛta*) and demerit (*duṣkṛta*) (`2.50`)',
        ],
        optionsHi: [
          '*Ātman* शरीर के साथ सूक्ष्म जन्म और नाश से गुज़रता है (`2.20`), इसलिए अर्जुन को कर्म छोड़कर *akarma* अपना लेना चाहिए (`2.47`)',
          'चूँकि व्यक्ति का अधिकार फल पर भी होता है, *buddhi-yoga* पुण्य बढ़ाने और पाप से बचने की सलाह देता है (`2.50`)',
          'फल की इच्छा से किया गया काम (*phalahetavaḥ*) *buddhi-yoga* से बेहतर है क्योंकि इच्छा *svadharma* को ऊर्जा देती है (`2.49`)',
          '*Ātman* अजन्मा और शाश्वत है (`2.20`), व्यक्ति का अधिकार केवल कर्म करने तक है—न फल पर, न अकर्मण्यता में (`2.47`); सफलता-विफलता में समभाव (*samatva*) ही योग है (`2.48`), और *buddhi-yoga* पुण्य (*sukṛta*) व पाप (*duṣkṛta*) **दोनों** को छोड़ देता है (`2.50`)',
        ],
        correctIndex: 3,
        correctExplanation:
          'Option D reproduces `2.20` and `2.47–50` faithfully: `2.20` declares *Ātman* unborn (*aja*) and unslain; `2.47` restricts *adhikāra* to *karma* alone while barring both fruit-motive and attachment to *akarma*; `2.48` defines Yoga as *samatva*; and `2.50` declares the *buddhiyukta* casts off **both** *sukṛta* (merit) and *duṣkṛta* (demerit), defining Yoga as *karmasu kauśalam*.',
        teachingTakeaway:
          '*Niṣkāma karma* forbids both fruit-craving and shirking action (*akarma*), grounding equanimity (*samatva*) that transcends both *puṇya* and *pāpa*.',
        explanationHi:
          'विकल्प D चारों श्लोकों (`2.20` और `2.47–50`) की सटीक बात रखता है: `2.47` फल की लालसा और काम से भागने (*akarma*) दोनों को रोकता है, `2.48` *samatva* को योग बताता है, और `2.50` समबुद्धि वाले को पुण्य-पाप दोनों से ऊपर उठा देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Quietistic Akarma & Mortal Ātman Error',
            whyTempting:
              'Arjuna initially proposes dropping his bow in Ch. 1–2, and *Gītā* is sometimes misread as preaching world-flight.',
            refutation:
              '`2.20` explicitly states *na jāyate mriyate vā kadācit*, and `2.47d` commands *mā te saṅgo ’stv akarmaṇi* ("let not your attachment be to inaction").',
          },
          1: {
            trapName: 'Merit-Accumulation Trap',
            whyTempting:
              'Conventional moral systems urge maximizing merit (*sukṛta*) and avoiding demerit (*duṣkṛta*).',
            refutation:
              '`2.50a` astonishingly says *buddhiyukto jahātīha **ubhe sukṛtaduṣkṛte***—casting off **both** merit and demerit, because *kāmya* merit still binds!',
          },
          2: {
            trapName: 'Kāmya-Karma Inversion',
            whyTempting:
              'Mīmāṃsā defends desire-motivated ritual (*kāmya-karma*) as indispensable.',
            refutation:
              '`2.49` explicitly declares *dūreṇa hy avaraṃ karma buddhiyogād... kṛpaṇāḥ phalahetavaḥ* ("far inferior is desire-driven action... wretched are those whose motive is the fruit").',
          },
        },
      },
      {
        id: 'u4_q6',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Śaṅkara’s Bhāṣya on Bhagavad Gītā 5.7–12: Tattvavit vs. Karma-Yogin',
        sourceAnchor: 'Bhagavad Gītā 5.7–12 & Śaṅkara-bhāṣya (Mahadeva Sastri 1901)',
        stem: 'How does Śaṅkarācārya’s *Bhāṣya* structurally resolve the relationship between `5.8–9` (*"naiva kiñcit karomīti..."*), `5.10–11` (*"brahmaṇy ādhāya karmāṇi... ātma-śuddhaye"*), and `5.12` (*"śāntim āpnoti naiṣṭhikīm"*) in *Bhagavad Gītā* Chapter 5?',
        stemHi: 'Śaṅkarācārya का *Bhāṣya* *Bhagavad Gītā* Ch. 5 में `5.8–9` (*’naiva kiñcit karomīti...’*), `5.10–11` (*’brahmaṇy ādhāya karmāṇi... ātma-śuddhaye’*), और `5.12` (*’śāntim āpnoti naiṣṭhikīm’*) के संबंध को किस तरह सुलझाता है?',
        options: [
          'Śaṅkara treats `5.7–12` as proving *jñāna–karma–samuccaya*, arguing that physical *karma* continues forever as a direct co-cause of *mokṣa* alongside *jñāna*',
          'Śaṅkara distinguishes `5.8–9` (the realized *tattvavit / paramārtha-darśin* who knows the Self never acts) from `5.10–12` (the *karma-yogin* dedicating ego-free [*kevalaiḥ*] deeds to Brahman solely for *sattva-śuddhi*, attaining *mokṣa* sequentially via *sattva-śuddhi → jñāna → karma-sannyāsa → śāntim naiṣṭhikīm*)',
          'Śaṅkara interprets *kevalair indriyair* (`5.11`) as proving that liberated sages act solely through physical sense organs detached from any mental awareness',
          'Śaṅkara rejects the lotus-leaf simile (`5.10`) as interpolated by Mīmāṃsā ritualists',
        ],
        optionsHi: [
          'Śaṅkara `5.7–12` को *jñāna–karma–samuccaya* का प्रमाण मानते हैं कि कर्म हमेशा ज्ञान के साथ *mokṣa* का सीधा कारण बना रहता है',
          'Śaṅkara `5.8–9` (तत्त्व को जानने वाले *tattvavit* की दृष्टि कि ’मैं कुछ नहीं करता’) को `5.10–12` (*karma-yogin* जो अहंकार छोड़कर केवल *sattva-śuddhi* के लिए ब्रह्म को कर्म समर्पित करता है) से अलग करते हैं—जिससे क्रमशः *sattva-śuddhi → jñāna → karma-sannyāsa → śāntim naiṣṭhikīm* मिलता है',
          'Śaṅkara `5.11` के *kevalair indriyair* का अर्थ लगाते हैं कि मुक्त संत बिना किसी मानसिक चेतना के सिर्फ इंद्रियों से काम करते हैं',
          'Śaṅkara `5.10` के कमल-पत्ते वाले उदाहरण को बाद का जोड़ा हुआ मानते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'In Mahadeva Sastri’s *Śaṅkara-bhāṣya*, Śaṅkara makes a surgical distinction: **`5.8–9`** articulates the vision of the **tattvavit** (*paramārtha-darśin*, one established in Self-knowledge) seeing non-agency (*naiva kiñcit karomi*); **`5.10–12`** guides the **karma-yogin**, where *kevalaiḥ* means *"free from egoistic ’mine’-appropriation"* (across body, mind, intellect, and senses) and *ātma-śuddhaye* means **sattva-śuddhi** (mental purity), leading sequentially through *jñāna* and *sannyāsa* to *śāntim naiṣṭhikīm* (`5.12`).',
        teachingTakeaway:
          'Śaṅkara guards Advaita against *samuccaya* by separating *tattvavit* (`5.8–9`) from *karma-yogin* (`5.10–12`), using *sattva-śuddhi* as the bridge to *jñāna*.',
        explanationHi:
          'Advaita में ज्ञान और कर्म का सीधा मेल (*samuccaya*) न होने देने के लिए Śaṅkara `5.8–9` को *tattvavit* (ज्ञानी) का अनुभव बताते हैं और `5.10–12` को साधक *karma-yogin* की अवस्था, जहाँ कर्म *sattva-śuddhi* करके *jñāna* का रास्ता तैयार करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Samuccayavāda Misattribution',
            whyTempting:
              'Later commentators (like Tilak and Rāmānuja’s tradition) read Ch. 5 as harmonizing *jñāna* and *karma* as lifelong co-causes.',
            refutation:
              'Śaṅkara’s *Gītā-bhāṣya* explicitly **refutes** *jñāna–karma–samuccaya*, insisting action only produces *sattva-śuddhi*, whereas *jñāna* alone removes *avidyā*.',
          },
          2: {
            trapName: 'Literalistic Kevalaiḥ Trap',
            whyTempting:
              'Literally translating *kevalair indriyair api* as "by the mere senses alone" sounds like unconscious physical reflex.',
            refutation:
              'Śaṅkara explicitly glosses *kevalaiḥ* as **devoid of *mamatva* ("mine"-egoism)** and applies that qualifier to *kāya, manas, buddhi,* and *indriya* alike!',
          },
          3: {
            trapName: 'Fabricated Interpolation Claim',
            whyTempting:
              'Students unsure about *brahmaṇy ādhāya karmāṇi* wonder if Advaita dislikes *Brahman*-dedication.',
            refutation:
              'Śaṅkara warmly endorses `5.10`’s lotus-leaf simile (*padmapatram ivāmbhasā*), explaining *brahmaṇy ādhāya* as dedicating action to *Īśvara* like a servant acting for a master.',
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
        title: 'Unit 1 Match: Aristotle & Kant — Core Ethical Architecture',
        instruction:
          'Match each Aristotelian or Kantian concept in List I with its exact canonical specification in List II.',
        instructionHi:
          'List I के हर Aristotelian या Kantian सिद्धांत को List II में उसकी सटीक परिभाषा से मिलाइए।',
        columnAHeader: 'Concept / Principle',
        columnBHeader: 'Canonical Philosophical Specification',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: '*Eudaimonia* (*NE* I.7, `1098a16–20`)',
            right: 'Activity of soul in accordance with virtue across a complete life',
            rationale:
              'Aristotle defines the human good via the *ergon* argument not as dormant possession (*hexis*) or pleasure, but *psychēs energeia kat’ aretēn* in a complete life (*en biō teleiō*).',
            rationaleHi:
              'Aristotle *eudaimonia* को कोई निष्क्रिय स्थिति या सुख नहीं, बल्कि पूरे जीवन भर सद्गुण के अनुसार आत्मा की सक्रिय गतिविधि मानते हैं (*NE* I.7)।',
          },
          {
            id: 'u1_m1_p2',
            left: '*Mesotēs pros hēmas* (*NE* II.6)',
            right: 'Situational mean calibrated by phronimos; extreme (akrotēs) in excellence',
            rationale:
              'Unlike an arithmetic midpoint (6 between 2 and 10), moral virtue hits the mean relative to us (*Milo* vs. beginner), standing as an extreme with respect to what is best (`1107a6–8`).',
            rationaleHi:
              '*Mesotēs pros hēmas* (*NE* II.6) कोई गणितीय बीच का अंक नहीं, बल्कि *phronimos* द्वारा तय स्थिति-सापेक्ष संतुलन और गुण में शिखर (*akrotēs*) है।',
          },
          {
            id: 'u1_m1_p3',
            left: '*Methodenparadox* (*KpV*, `Ak. 5:62–65`)',
            right: 'Deriving good/evil strictly after and through the Moral Law',
            rationale:
              'Determining "the good" prior to the moral law forces the will to seek empirical pleasure in that object (heteronomy); Kant reverses this order in Analytic Ch. 2.',
            rationaleHi:
              'Kant का *Methodenparadox* (`Ak. 5:62–65`) *heteronomy* रोकने के लिए कहता है कि ’अच्छा-बुरा’ नैतिक नियम के बाद तय होता है, पहले नहीं।',
          },
          {
            id: 'u1_m1_p4',
            left: '*Typik* of Practical Judgment (*Ak.* 5:67–71)',
            right: 'Law of nature serving as formal Typus for testing concrete maxims',
            rationale:
              'Because no sensible imagination-schema exists for a supersensible moral law, understanding supplies universal natural lawfulness as the *Typus*, avoiding empiricism and mysticism.',
            rationaleHi:
              'नैतिक नियम के लिए इंद्रियों का कोई *schema* न होने से Kant *Typik* में प्रकृति के नियम के रूप को *Typus* बनाकर उदाहरण जाँचते हैं (`5:67–71`)।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Postulate of Immortality (*KpV* §IV, `Ak. 5:122–124`)',
            right: 'Endless progress (progressus in infinitum) toward complete holiness',
            rationale:
              'No sensible rational being achieves complete conformity of will with the moral law (*Heiligkeit*) at any instant, requiring infinite personal duration to realize the supreme condition of the Highest Good.',
            rationaleHi:
              'सीमित जीवन में पूर्ण पवित्रता (*Heiligkeit*) तक न पहुँच पाने के कारण Kant *Highest Good* की शर्त के रूप में आत्मा की अनंत प्रगति (अमरता) *postulate* करते हैं।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2 Match: Mill & Williams — Utilitarian Theory & Critique',
        instruction:
          'Match each concept from Mill (*Utilitarianism* Ch. 2–3) or Williams (*Morality* Ch. 11) in List I with its exact function in List II.',
        instructionHi:
          'List I के Mill (*Utilitarianism* Ch. 2–3) और Williams (*Morality* Ch. 11) के सिद्धांतों को List II में उनके काम से मिलाइए।',
        columnAHeader: 'Utilitarian / Critical Concept',
        columnBHeader: 'Precise Philosophical Role',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Competent Judges Test (*Mill* Ch. 2)',
            right: 'Experienced preference for higher pleasures irrespective of moral duty',
            rationale:
              'Only those equally acquainted with both higher and lower pleasures adjudicate qualitative superiority—preferring Socratic dissatisfaction over foolish satisfaction without moral coercion.',
            rationaleHi:
              'दोनों सुखों को जानने वाले *competent judges* की बिना कर्तव्य-दबाव वाली पसंद से Mill Ch. 2 में ऊँचे सुखों की गुणवत्ता साबित करते हैं।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Secondary Principles (*Mill* Ch. 2)',
            right: 'Pre-computed historical rules ("Nautical Almanac") guiding routine conduct',
            rationale:
              'Mill answers the "no time to calculate" objection by pointing to rules accumulated over human history, invoking the first principle of utility primarily when secondary rules clash.',
            rationaleHi:
              '*Secondary principles* (’Nautical Almanac’) इतिहास से बने नियम हैं जो रोज़मर्रा में हर कदम पर गणना करने से बचाते हैं, जब तक नियमों में टकराव न हो।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Internal Sanction (*Mill* Ch. 3)',
            right: 'Conscience anchored in the natural desire for unity with fellow creatures',
            rationale:
              'Unlike external rewards or divine fear, the internal sanction is an inward pain upon violating duty rooted in humanity’s expanding social sympathy.',
            rationaleHi:
              'Mill Ch. 3 का *internal sanction* बाहरी डर के बजाय साथी मनुष्यों के साथ एकता की प्राकृतिक सामाजिक भावना से जुड़ी अंतरात्मा है।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Negative Responsibility (*Williams* Ch. 11)',
            right: 'Equating what I do with what I allow others to do via preventable omission',
            rationale:
              'Impersonal consequentialism erases moral asymmetry between my own agency and outcomes brought about by others that I could have prevented.',
            rationaleHi:
              'Williams की *negative responsibility* बताती है कि परिणामवाद मेरे खुद किए काम और दूसरों के न रोके गए काम के बीच का फर्क मिटा देता है।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Personal Integrity (*Williams* Ch. 11)',
            right: 'Coherence of agency rooted in identity-defining ground projects',
            rationale:
              'Williams argues consequentialism alienates agents by demanding they treat their deepest personal commitments merely as disposable variables in aggregate optimization.',
            rationaleHi:
              '*Personal integrity* व्यक्ति के उन गहरे *ground projects* के साथ जुड़ाव का नाम है जिन्हें उपयोगितावादी हिसाब तोड़ देता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Nietzsche & Baier — Critiques of Normative Ethics',
        instruction:
          'Match each concept in Nietzsche (*Beyond Good and Evil* Parts 5 & 7) or Baier (*The Need for More than Justice*) in List I with its precise meaning in List II.',
        instructionHi:
          'List I के Nietzsche और Baier के विचारों को List II में उनके सही अर्थ से मिलाइए।',
        columnAHeader: 'Critical Term / Idea',
        columnBHeader: 'Philosophical Diagnosis or Proposal',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: '*Heerdenthier-Moral* (*BGE* §§199–202)',
            right: 'European universalist ethics born of herd-fear elevating pity and equality',
            rationale:
              'Nietzsche diagnoses Christian, Kantian, democratic, and utilitarian universalism as variants of herd-animal morality condemning dangerous individual excellence.',
            rationaleHi:
              '*Heerdenthier-Moral* (`BGE §§199–202`) दया और बराबरी वाली उस यूरोपीय नैतिकता पर हमला है जो ताकतवर व्यक्तियों के डर से पैदा हुई।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Discipline of Great Suffering (*BGE* §225)',
            right: 'Nietzschean counter-ideal against utilitarian/hedonistic pain elimination',
            rationale:
              'Dismissing hedonism, pessimism, and utilitarianism as shallow foreground philosophies, §225 argues great suffering alone forged all human elevation.',
            rationaleHi:
              '*BGE §225* में दुख मिटाने वाले सुखवाद और उपयोगितावाद के उलट Nietzsche कहते हैं कि बड़े दुख के अनुशासन से ही मानवीय उत्थान हुआ है।',
          },
          {
            id: 'u3_m1_p3',
            left: '*Redlichkeit* (*BGE* §§227–230)',
            right: 'Free spirits’ uncompromising intellectual honesty and inward self-scrutiny',
            rationale:
              'Nietzsche names probity (*Redlichkeit*) "our virtue," turning psychological rigor inward to strip away comforting metaphysical self-deceptions.',
            rationaleHi:
              '*Redlichkeit* (`BGE §§227–230`) मुक्त आत्माओं की वह कठोर बौद्धिक ईमानदारी है जो हर आरामदायक भ्रम को चीरकर खुद की जाँच करती है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Care Perspective (*Gilligan / Baier*)',
            right: 'Responsiveness to concrete vulnerability within unequal, unchosen relations',
            rationale:
              'Contrasted with Kohlbergian/Rawlsian contract-equality, care centers nurturing ties like parenting, illness, and dependency neglected by justice-only theory.',
            rationaleHi:
              '*Care perspective* बराबर अनुबंध के बजाय बचपन, बीमारी और बिना चुने असमान रिश्तों में कमज़ोरी सँभालने पर केंद्रित होता है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Appropriate Trust (*Baier*, pp. 89–96)',
            right: 'Non-exploitative moral bridge uniting fair boundaries with responsive care',
            rationale:
              'Baier avoids replacing justice with exploitative care by proposing morally decent trust among "second persons," needing both rights-limits and caring attentiveness.',
            rationaleHi:
              'Baier का *appropriate trust* ऐसा नैतिक पुल है जो *justice* की सीमाओं और *care* की संवेदनशीलता को बिना शोषण के जोड़ता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Intermediate',
        title: 'Unit 4 Match: Buddhist, Jaina & Bhagavad Gītā Ethical Categories',
        instruction:
          'Match each Indian ethical concept in List I with its exact canonical definition in List II.',
        instructionHi:
          'List I के हर भारतीय नैतिक विचार को List II में उसकी सटीक शास्त्रीय परिभाषा से मिलाइए।',
        columnAHeader: 'Indian Ethical Term',
        columnBHeader: 'Textual Definition & Role',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: '*Mettā* (*Karaṇīya Mettā Sutta* vv. 7–9)',
            right: 'Boundless protective goodwill like a mother shielding her only child',
            rationale:
              'Inaugurating *brahmaṃ etaṃ vihāraṃ*, *mettā* radiates non-hostile goodwill toward all beings (*tasā/thāvarā*, near/far, seen/unseen) built on pure *sīla*.',
            rationaleHi:
              'शुद्ध *sīla* पर टिकी *mettā* माँ द्वारा इकलौते बच्चे की रक्षा करने की तरह दिखने-न दिखने वाले सभी प्राणियों तक असीमित मैत्री फैलाती है।',
          },
          {
            id: 'u4_m1_p2',
            left: '*Upekkhā* (Fourth *Brahmavihāra*)',
            right: 'Impartial equanimity countering clinging (rāga) and aversion (paṭigha)',
            rationale:
              'Completing *mettā, karuṇā,* and *muditā*, *upekkhā* stabilizes boundless goodwill without partial attachment or emotional bias.',
            rationaleHi:
              'चौथा *Brahmavihāra* यानी *upekkhā* राग और द्वेष से ऊपर उठकर मैत्री, करुणा और मुदिता को बिना किसी पक्षपात के संतुलित रखता है।',
          },
          {
            id: 'u4_m1_p3',
            left: '*Īryāpatha Āsrava* (*Tattvārtha Sūtra* 6.4)',
            right: 'Instantaneous, non-binding karmic contact from passionless (akaṣāya) activity',
            rationale:
              'When activity (*yoga*) is completely free of anger, pride, deceit, and greed (*akaṣāya*), karma touches and drops off immediately without binding transmigration.',
            rationaleHi:
              'बिना कषाय (*akaṣāya*) के होने वाली गतिविधि से केवल क्षणिक *īryāpatha āsrava* होता है जो तुरंत झड़ जाता है और बंधन नहीं बनाता (*TS* `6.4`)।',
          },
          {
            id: 'u4_m1_p4',
            left: '*Sāmparāyika Āsrava* (*Tattvārtha Sūtra* 6.4–7)',
            right: 'Transmigration-binding karmic influx propelled by passions (kaṣāya)',
            rationale:
              'Activity accompanied by *kaṣāya* and the 5 *avratas* sticks to the soul into enduring bondage, scaled by intensity (*tīvra-manda-bhāva*) and awareness.',
            rationaleHi:
              'कषाय और *avratas* से जुड़ा काम *sāmparāyika āsrava* लाता है जो तीव्रता और जानकारी के अनुसार आत्मा को जन्म-मरण में बाँधता है (`6.4–7`)।',
          },
          {
            id: 'u4_m1_p5',
            left: '*Sattva-śuddhi* (*BG* 5.11, Śaṅkara-bhāṣya)',
            right: 'Purification of mind through Brahman-dedicated, ego-free karma-yoga',
            rationale:
              'Śaṅkara glosses *ātma-śuddhaye* (`5.11`) as *sattva-śuddhi*—the purifying result of selfless action (*kevalair indriyair*) preparing the aspirant for liberating *jñāna* (`5.12`).',
            rationaleHi:
              'Śaṅkara *BG* `5.11` के *ātma-śuddhaye* को *sattva-śuddhi* कहते हैं—यानी ब्रह्म-समर्पित कर्म-योग से मन साफ होकर *jñāna* और शांति (`5.12`) लाता है।',
          },
        ],
      },
    ],

    // =========================================================================
    // 12 WRITTEN Q&AS (3 PER UNIT: SHORT 5M, MEDIUM 10M, LONG 20M)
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
          'Explain Aristotle’s distinction between an *arithmetic mean* and the *mean relative to us* (*meson pros hēmas*) in *Nicomachean Ethics* Book II.6, and clarify why certain actions and passions admit of no mean.',
        questionHi:
          '*Nicomachean Ethics* Book II.6 में Aristotle के *arithmetic mean* और *mean relative to us* (*meson pros hēmas*) का फर्क समझाइए, तथा स्पष्ट कीजिए कि कुछ कर्मों और भावनाओं में कोई *mean* क्यों नहीं होता।',
        keyTermsToInclude: ['Meson pros hēmas', 'Arithmetic mean', 'Milo the wrestler', 'Akrotēs', 'Phronimos'],
        answerOutline: [
          'Define the arithmetic mean in the object (equidistant between extremes, e.g., 6 between 2 and 10) vs. *meson pros hēmas*.',
          'Explain the Milo the wrestler example (`1106a36–b7`) showing moral proportion calibrated by *logos* and the *phronimos*.',
          'Clarify *mesotēs* (*kat’ ousian*) vs. *akrotēs* (*kata to ariston*, `1107a6–8`) and list un-meanable passions/actions (`1107a8–17`).',
        ],
        modelAnswer:
          'In *Nicomachean Ethics* II.6 (`1106a26–1107a27`), Aristotle rejects equating moral virtue with mechanical moderation by separating the **mean in the object** (arithmetic mean) from the **mean relative to us (*meson pros hēmas*)**. An arithmetic mean sits identically equidistant from two extremes regardless of context: six pounds is halfway between ten and two. However, if ten pounds of food is too much for anyone and two is too little, a trainer does not prescribe six pounds blindly—she gives far more to **Milo the wrestler** than to a beginner (`1106b1–7`).\n\nMoral virtue therefore hits *to meson pros hēmas*: feeling and acting at the right times, about the right things, toward the right people, for the right motive, and in the right way—determined by reason (*logos*) as the **person of practical wisdom (*phronimos*)** determines it (`1106b21–23, 1106b36–1107a2`). Crucially, Aristotle notes that while virtue is a mean in essence (*kat’ ousian*), with respect to what is best and right (*kata to ariston*) it is an **extreme (*akrotēs*, `1107a6–8`)**—never tepid mediocrity.\n\nFinally, Aristotle explicitly blocks relativism by denying any mean to intrinsically bad passions (**spite, shamelessness, envy**) and actions (**adultery, theft, murder**, `1107a8–17`). Their very names imply vice; asking how to commit adultery or murder "moderately" is logically absurd.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर की शुरुआत *arithmetic mean* (जो हर परिस्थिति में ठीक बीच की संख्या होती है, जैसे 2 और 10 के बीच 6) और *meson pros hēmas* (जो व्यक्ति व स्थिति के अनुसार बुद्धि व *phronimos* द्वारा तय होता है) के अंतर से करें। पहलवान Milo और शुरुआती खिलाड़ी के खाने का उदाहरण देकर समझाएँ कि 6 पाउंड खाना सबके लिए एक जैसा ठीक नहीं हो सकता। अंत में यह ज़रूरी मोड़ जोड़ें कि स्वरूप से बीच का (*mesotēs kat’ ousian*) होने पर भी सद्गुण श्रेष्ठता में शिखर (*akrotēs*) है, और *moicheia* (व्यभिचार), *klopē* (चोरी), *androphonia* (हत्या) या ईर्ष्या जैसे काम खुद में बुरे होने से उनमें कोई मध्य मार्ग नहीं होता।',
        examinerNote:
          'Reward exact distinction between arithmetic mean and *meson pros hēmas*, the Milo illustration, the *akrotēs* twist, and citing un-meanable acts (*moicheia, klopē, androphonia*).',
        sourceAnchor: 'Aristotle, Nicomachean Ethics II.6 (1106a26–1107a27)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Kant’s *Paradox of Method* (*Methodenparadox*) and the role of the *Typic of Pure Practical Judgment* in Chapter 2 of the Analytic of the *Critique of Practical Reason* (`Ak. 5:57–71`).',
        questionHi:
          'Kant की *Critique of Practical Reason* (`Ak. 5:57–71`) के Analytic Chapter 2 में **Paradox of Method (*Methodenparadox*)** और **Typic of Pure Practical Judgment** की भूमिका का विश्लेषण कीजिए।',
        keyTermsToInclude: [
          'Methodenparadox',
          'Das Wohl vs. das Gute',
          'Autonomy vs. Heteronomy',
          'Typik / Typus',
          'Empiricism and Mysticism of practical reason',
        ],
        answerOutline: [
          'Explain *das Wohl / das Übel* (sensible well-/ill-being) vs. *das Gute / das Böse* (will determined by rational law, `Ak. 5:57–62`).',
          'Explicate the *Methodenparadox* (`Ak. 5:62–65`): why deriving moral law *from* an antecedent good produces heteronomy, whereas deriving good *after* the moral law secures autonomy.',
          'Examine the Categories of Freedom (`5:66`) and the application gap bridging supersensible moral law to sensible actions.',
          'Analyze the *Typik* (`Ak. 5:67–71`): natural lawfulness as *Typus* (not *schema*), guarding against practical empiricism and mysticism.',
        ],
        modelAnswer:
          '**1. Clarifying Moral Objects (*Wohl* vs. *Gute*, `Ak. 5:57–62`):** In Analytic Chapter 2 of the *Critique of Practical Reason* ("On the Concept of an Object of Pure Practical Reason"), Kant first dismantles an ambiguity in ordinary moral vocabulary. While English blurs "good," German strictly separates **das Wohl / das Übel** (well-being / ill-being—empirical sensations of pleasure or pain tied to inclination) from **das Gute / das Böse** (moral good / evil—necessarily referred to the **will** insofar as it is determined by the law of reason to adopt an object). An object of pure practical reason is thus an effect possible through freedom.\n\n**2. The *Methodenparadox* (`Ak. 5:62–65`):** Against critics of his *Groundwork* who complained he began with the moral law instead of first defining "the good," Kant articulates the **Paradox of Method**: *"The concept of good and evil must **not** be determined before the moral law (for which, as it would seem, this concept would have to be made the basis), but only (as was done here) **after** it and **by means of** it."* Kant’s diagnosis of all prior moral philosophy (Epicurean pleasure, Wolffian perfection, Hutcheson’s moral feeling, Crusius’s divine will) turns on this reversal. If an ethicist first posits some material object as "the good" and defines duty as pursuing that object, the will’s determining ground can only be anticipated pleasure or satisfaction in that object’s existence. Because pleasure is empirical and contingent, every such system collapses into **heteronomy**—capable at best of hypothetical counsels, never universal, categorical moral necessity (`Ak. 5:63–65`). Only by starting from the formal lawfulness of pure practical reason (**autonomy**, grounded in the *Faktum der Vernunft*) can *das Gute* emerge as an unconditional *a priori* object, ordered under the **Categories of Freedom** (`Ak. 5:66`).\n\n**3. The *Typik* of Pure Practical Judgment (`Ak. 5:67–71`):** Once the moral law precedes the good, a delicate problem of application arises: how can a supersensible idea of reason (morally good maxim) be applied to a concrete empirical action occurring in space and time? In the first *Critique*, pure understanding bridges concepts to sensory appearances via a transcendental **schema** of the imagination (time-determinations). Yet the moral law corresponds to **no sensible intuition** and therefore possesses **no schema** (`Ak. 5:69`). Kant resolves this gap via the **Typic of Pure Practical Judgment**: pure understanding supplies a **type (*Typus*)** of the moral law—namely, the bare **form of lawfulness in general** borrowed from a **law of nature**. The agent asks: *"If the action you propose were to take place by a law of the nature of which you were yourself a part, could you regard it as possible through your will?"* (`Ak. 5:69`).\n\n**4. Guarding Against Twin Errors:** This **rationalism of judgment** avoids two deadly extremes (`Ak. 5:70–71`): **empiricism of practical reason** (which reduces moral goodness to natural consequences, utility, or inclination) and **mysticism of practical reason** (which treats the moral symbol as an actual schema, hallucinating direct supersensible intuition of an invisible kingdom of God). Using physical nature strictly as a formal *type* preserves moral purity while enabling concrete judgment.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर को तीन स्पष्ट भागों में लिखें। पहले Kant का भाषायी अंतर समझाएँ कि कैसे इंद्रियों का सुख-दुख (*das Wohl / das Übel*) नैतिक अच्छे-बुरे (*das Gute / das Böse*, जो तर्क से तय इच्छा से जुड़ा है) से अलग है (`5:57–62`)। दूसरे भाग में *Methodenparadox* (`5:62–65`) रखें कि अगर नैतिक नियम से *पहले* ’अच्छा’ तय कर लिया जाए तो इच्छा उस वस्तु के सुख की गुलाम होकर *heteronomy* में फँस जाएगी, इसलिए नियम हमेशा पहले आता है। तीसरे भाग में बताएँ कि इंद्रिय-जगत के बाहर कोई *schema* न होने से *Typik* (`5:67–71`) प्रकृति के नियम की सार्वभौमिकता को *Typus* बनाकर हमें अनुभववाद और रहस्यवाद दोनों से बचाता है।',
        examinerNote:
          'Top scripts trace the exact causal link between pre-law "good" and heteronomy (`5:63–64`), distinguish *Schema* (imagination/time) from *Typus* (understanding/form of natural law), and name both errors blocked by the *Typik* (empiricism and mysticism).',
        sourceAnchor: 'Kant, Critique of Practical Reason, Analytic Ch. 2 (Ak. 5:57–71)',
      },
      {
        id: 'u1_w3',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically compare Aristotle’s teleological grounding of *eudaimonia* (*Nicomachean Ethics* I.1–5, I.7, II.1–6) with Kant’s resolution of the Antinomy of Practical Reason and Postulates of Pure Practical Reason (*Critique of Practical Reason*, Dialectic Ch. 2 §§I–VI). How do both thinkers confront the tension between virtue and happiness?',
        questionHi:
          'Aristotle द्वारा *eudaimonia* की उद्देश्यपरक नींव (*NE* I.1–5, I.7, II.1–6) और Kant द्वारा व्यावहारिक तर्क की अंतर्विरोध-समस्या व *Postulates* (*KpV*, Dialectic Ch. 2 §§I–VI) के समाधान की आलोचनात्मक तुलना कीजिए। दोनों सद्गुण और सुख के तनाव को कैसे सुलझाते हैं?',
        keyTermsToInclude: [
          'Eudaimonia / Ergon',
          'Hexis prohairetikē',
          'Methodenparadox',
          'Supremum vs. Consummatum',
          'Antinomy of Practical Reason',
          'Progressus in infinitum',
          'Primacy of Pure Practical Reason',
        ],
        answerOutline: [
          'Introduction: The shared structural problem of character/virtue vs. happiness/fortune across Aristotle and Kant.',
          'Aristotle’s teleological synthesis: hierarchy of ends, Function (*ergon*) Argument, *eudaimonia* as virtuous activity + external *organa* + Solon’s fortune problem (`1094a–1100a10, 1102a–1109b28`).',
          'Kant’s deontological rupture (*Methodenparadox*) and restoration of happiness inside the *Highest Good* (*supremum* vs. *consummatum*, `Ak. 5:110–113`).',
          'The Antinomy (§I), Critical Noumenal Resolution (§II), Primacy of Practical Reason (§III), and Postulates of Immortality & God (§§IV–VI) without heteronomy.',
          'Comparative synthesis & critical evaluation: natural immanent flourishing vs. transcendent intelligible proportionality.',
        ],
        modelAnswer:
          '**1. The Shared Philosophical Problem:** At first glance, Aristotle and Kant occupy opposite poles of Western moral philosophy: Aristotle grounds ethics teleologically in human flourishing (*eudaimonia*) shaped by habituated character (*ethos*), whereas Kant grounds ethics deontologically in an *a priori* moral law independent of all empirical inclination (*Methodenparadox*). Yet when the dust settles, both thinkers confront the identical existential crisis: **virtue alone does not automatically guarantee happiness in a world governed by physical contingency**. Examining how Aristotle integrates fortune inside mortal *eudaimonia* while Kant projects the union of virtue and proportionate happiness into the noumenal **Highest Good (*das höchste Gut*)** illuminates the deepest dividing line between ancient virtue ethics and modern critical deontology.\n\n**2. Aristotle’s Immanent Teleology (*NE* I.1–5, I.7, II.1–6):** Aristotle begins from human purposiveness: every craft, inquiry, action, and choice aims at some good (`1094a1–2`), organized beneath the architectonic science of *politikē* (`1094a26–b11`). Eliminating the slavish life of enjoyment (*apolaustikos*), superficial honor (*timē*—dependent on conferrers rather than the possessor), mere unexercised virtue (*hexis* while asleep), and instrumental wealth (*chrēmatistēs*, `1095b14–1096a10`), Aristotle anchors the most complete (*teleiotaton*) and self-sufficient (*autarkes*) good in his **Function (*ergon*) Argument** (`1097b22–1098a20`). Setting aside plant nutrition and animal perception, the uniquely human *ergon* is an active life of the rational soul (*praktikē tis tou logon echontos*). *Eudaimonia* is thus **activity of soul in accordance with virtue (*psychēs energeia kat’ aretēn*)** across a complete life (*en biō teleiō*). Book II unpacks this virtue as a **hexis prohairetikē** acquired through habituation (*ethos*, distinct from intellectual teaching *didaskalia*) and calibrated by *phronēsis* to hit the **mean relative to us (*meson pros hēmas*)**—an intermediate in essence yet an extreme (*akrotēs*) in excellence (`1106b36–1107a8`). Crucially, because *eudaimonia* is *energeia* in the empirical polis (`1099a31–b8`), virtuous activity inherently delights the lover of the noble (*philokalos*), yet still requires external goods (*ektos agatha*—friends, resources, security) as instruments (*organa*) and remains vulnerable to catastrophic misfortune—precisely the anxiety raised by Solon’s warning at `1100a10`.\n\n**3. Kant’s Rupture and the Synthetic *Highest Good* (`Ak. 5:110–113`):** Kant’s *Critique of Practical Reason* begins by forbidding Aristotle’s starting point. In the Preface (`Ak. 5:3–14`) and Analytic Ch. 2 (`Ak. 5:57–71`), Kant insists that freedom is the *ratio essendi* of the moral law while the moral law is the *ratio cognoscendi* of freedom (`5:4n`). By his **Methodenparadox** (`5:62–65`), defining an ultimate good *before* the moral law reduces ethics to empirical heteronomy; only the pure universal form of law (tested via the natural-law *Typik*, `5:67–71`) determines *das Gute*. Yet in **Dialectic Ch. 2 (`Ak. 5:110–134`)**, Kant acknowledges that pure practical reason still seeks an unconditioned totality for its object: **das höchste Gut** (the Highest Good). Here Kant criticizes Greek schools—Epicureans (who collapsed virtue into prudence for happiness) and Stoics (who collapsed happiness into self-consciousness of virtue)—for forcing an *analytic* identity between two heterogeneous concepts (`5:111–113`). Virtue (*Tugend*) is the **supreme good (*supremum*)**, the unconditioned condition of worthiness to be happy; yet the **complete good (*consummatum*)** requires **virtue united with happiness in exact proportion to morality** (`5:110–111`).\n\n**4. Antinomy, Critical Resolution, and the Postulates (`Ak. 5:113–134`):** Because virtue and happiness are linked **synthetically** as cause and effect, pure practical reason confronts an **Antinomy (§I, `5:113–114`)**: either (1) desire for happiness causes maxims of virtue, or (2) maxims of virtue efficiently cause happiness. Thesis (1) destroys morality outright, while Thesis (2) fails within mechanical nature, threatening to render the Moral Law *"fantastic and directed to empty imaginary ends."* In **§II (`5:114–119`)**, Kant resolves the Antinomy via transcendental idealism: Thesis (1) is **absolutely false**, whereas Thesis (2) is **only conditionally false**—false *if* we confine human existence to sensible appearances (*phenomena*), yet genuinely possible *if* we recognize our noumenal membership in an intelligible world mediated by a moral author of nature! Invoking **the Primacy of Pure Practical Reason (§III, `5:119–121`)**—whereby speculative reason must accept practical presuppositions uncontradicted by theoretical reason—Kant derives two further postulates alongside Freedom (`5:132`): **(a) Immortality of the Soul (§IV, `5:122–124`):** complete conformity of will with the moral law (**holiness**, *Heiligkeit*) is unattainable in finite sensible existence, requiring an **endless progress (*progressus in infinitum*)** possible only through enduring personal existence; **(b) Existence of God (§V, `5:124–132`):** because moral agents are not the physical cause of nature, proportionality between morality and happiness presupposes an omniscient, omnipotent, just, and benevolent moral author of nature. Crucially, **§V–VI (`5:125–134`)** guard against heteronomy: duty never rests on God’s reward or punishment (morality leads *to* religion, not religion *to* morality), and the postulates are **practical presuppositions**, never theoretical dogmas expanding speculative science.\n\n**5. Comparative Critical Evaluation:** Aristotle and Kant thus reveal complementary strengths and vulnerabilities. **Aristotle’s strength** is psychological realism and immanent integration: *eudaimonia* unites reason, habituated emotion, friendship, and civic life without splitting human nature into warring noumenal duty and phenomenal inclination; yet Aristotle must concede that severe bad luck can mar even a virtuous citizen’s flourishing (`1100a10`), and his *ergon* teleology faces modern anti-essentialist doubts. **Kant’s strength** is inviolable moral dignity: no stroke of bad luck or tyrant can strip a dutiful will of *supremum* moral worth, and his *Methodenparadox* insulates justice against self-serving expediency. Yet critics note that Kant purchases harmony between virtue and happiness only at a high metaphysical cost—postulating immortality and God to heal a rift created by separating *das Gute* from *das Wohl* in the first place. Ultimately, reading Unit 1’s two masters together exposes the enduring polarity of ethics: whether moral goodness flourishes naturally inside perfected human nature (*aretē*), or stands sovereign above empirical nature by legislative freedom (*Autonomie*).',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में पहले दोनों की साझा समस्या रखें कि नैतिक चरित्र और जीवन की खुशी का रिश्ता क्या है? Aristotle वाले हिस्से में लक्ष्यों के पदानुक्रम, *ergon* तर्क, *eudaimonia* (सद्गुणी सक्रियता + बाहरी साधन `organa` और `1100a10`), *hexis* और *mesotēs* को लिखें। Kant वाले हिस्से में *Methodenparadox* से शुरू करके *Highest Good* के दो रूप (*supremum* = केवल सद्गुण बनाम *consummatum* = सद्गुण + अनुपातिक सुख), *Antinomy* (§I), *noumenal* समाधान (§II), व्यावहारिक तर्क की प्राथमिकता (§III), और अमरता व ईश्वर के *Postulates* (§§IV–V) स्पष्ट करें। अंत में तुलना करें कि Aristotle इसी जीवन में *polis* के भीतर स्वाभाविक सामंजस्य खोजते हैं जबकि Kant कर्तव्य की स्वायत्तता बचाकर अनुपातिक मेल को परलोक के व्यावहारिक विश्वास पर रखते हैं।',
        examinerNote:
          '20-mark excellence requires equal textual mastery of Aristotle (`ergon`, `hexis`, `mesotēs`, `organa`, `1100a10`) AND Kant (`Methodenparadox`, `supremum` vs. `consummatum`, §I–II Antinomy distinction between absolutely vs. conditionally false, §III–VI postulates without heteronomy), culminating in genuine comparative critique.',
        sourceAnchor: 'Aristotle NE I.1–5, I.7, II.1–6; Kant KpV Preface, Intro, Analytic Ch. 2, Dialectic Ch. 2 §§I–VI',
      },

      // --- UNIT 2 WRITTEN Q&As ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain J. S. Mill’s *Competent Judges* test for qualitative superiority among pleasures and show how it answers the charge that utilitarianism is "a doctrine worthy only of swine" (*Utilitarianism*, Ch. 2).',
        questionHi:
          'J. S. Mill के **Competent Judges** परीक्षण को समझाइए और दिखाइए कि कैसे यह इस आरोप का जवाब देता है कि उपयोगितावाद ’सूअरों के लायक सिद्धांत’ (*a doctrine worthy only of swine*) है (*Utilitarianism*, Ch. 2)।',
        keyTermsToInclude: ['Qualitative hedonism', 'Competent judges', 'Irrespective of moral obligation', 'Socrates dissatisfied', 'Infirmity of character'],
        answerOutline: [
          'State the "doctrine worthy only of swine" objection aimed at Benthamite quantitative hedonism.',
          'Explain Mill’s qualitative claim: pleasures differ in *kind* as well as quantity.',
          'Present the Competent Judges criterion (equal acquaintance with both, preference independent of moral duty, Socrates vs. fool) and explain backsliding via weakness of will/atrophied capacity.',
        ],
        modelAnswer:
          'Early critics attacked utilitarianism as **"a doctrine worthy only of swine"** because treating pleasure as the sole intrinsic good seemed to reduce human life to animal sensations. While Jeremy Bentham evaluated pleasures purely by **quantity** (intensity, duration, etc.), J. S. Mill rescues utilitarianism in *Utilitarianism* Chapter 2 by introducing **qualitative hedonism**: *"some kinds of pleasure are more desirable and more valuable than others."* Intellectual, imaginative, and moral pleasures enjoy intrinsic superiority in *quality* over bodily sensations.\n\nTo avoid arbitrary elitism, Mill tests quality empirically through **competent judges**: of two pleasures, whichever is markedly preferred by **all or almost all who have experience of both**—**irrespective of any feeling of moral obligation**—is qualitatively superior. When those acquainted with both give such decisive preference to higher faculties that they would never resign them even at the price of greater discontent, quality outweighs quantity: *"It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied."* If the fool or pig disagrees, they know only their own side, whereas Socrates knows both.\n\nMill explains why some educated people lapse toward lower pleasures not by disputing the verdict, but through **infirmity of character** (choosing the nearer lesser pleasure out of weak will) and gradual **loss of higher capacity** through neglect.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर में पहले वह आरोप रखें कि Bentham के सिर्फ मात्रा गिनने वाले सुखवाद पर लोगों ने हमला किया कि यह इंसान को जानवरों के शारीरिक सुख तक गिरा देता है। फिर समझाएँ कि Mill Ch. 2 में *qualitative hedonism* लाकर दिखाते हैं कि सुख मात्रा के साथ-साथ **गुणवत्ता (*kind*)** में भी अलग होते हैं, और बौद्धिक व नैतिक सुख शरीर के सुखों से ऊँचे हैं। इसके लिए *Competent Judges* की दो पक्की शर्तें लिखें: (1) दोनों सुखों का समान अनुभव, और (2) **बिना किसी नैतिक कर्तव्य के दबाव के** (’irrespective of any feeling of moral obligation’) दी गई साफ पसंद (’संतुष्ट मूर्ख से असंतुष्ट सुकरात बेहतर’), और अंत में कमज़ोर इच्छाशक्ति (*backsliding*) पर Mill की सफाई जोड़ें।',
        examinerNote:
          'Ensure the crucial phrase *"irrespective of any feeling of moral obligation"* and Mill’s explanation of backsliding (weakness of will / atrophy of capacity) are explicitly stated.',
        sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 2',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine J. S. Mill’s account of the *ultimate sanction* of the Principle of Utility in *Utilitarianism* Chapter 3, explaining the distinction between external and internal sanctions and how humanity’s natural social feelings answer the threat of intellectual dissolution.',
        questionHi:
          '*Utilitarianism* Chapter 3 में J. S. Mill के *ultimate sanction* के सिद्धांत की जाँच कीजिए—बाहरी और भीतरी *sanctions* का फर्क और बौद्धिक विश्लेषण के सामने इंसान की प्राकृतिक सामाजिक भावनाओं का बचाव समझाइए।',
        keyTermsToInclude: ['External sanctions', 'Internal sanction', 'Conscience', 'Acquired vs. natural', 'Desire to be in unity with fellow creatures'],
        answerOutline: [
          'State the core question of Ch. 3: what is the binding motivating force (*sanction*) behind promoting general happiness?',
          'Distinguish **external sanctions** (human favor/displeasure, divine favor/displeasure, sympathy/awe) from the **internal sanction** (conscience as painful mass of feeling).',
          'Address the objection: if moral feeling is *acquired* rather than innate, won’t critical intelligence dissolve it?',
          'Show Mill’s reply: natural basis in **the social feelings of mankind** (desire for unity with equals), which strengthens rather than weakens as civilization advances.',
        ],
        modelAnswer:
          '**1. The Problem of Moral Motivation (Ch. 3):** Even after establishing what makes actions right in Chapter 2, J. S. Mill confronts a decisive practical question in Chapter 3 (*"Of the Ultimate Sanction of the Principle of Utility"*): **Why am I bound to obey the utilitarian standard—especially when promoting general happiness conflicts with my narrow self-interest?** Mill emphasizes that *every* moral theory faces this motivational puzzle, not utilitarianism alone: customary morals feel obligatory purely through education and habit, whereas a newly refined principle must show where its binding force (*sanction*) originates.\n\n**2. External vs. Internal Sanctions:** Mill classifies utilitarian sanctions into two families. First, **external sanctions** consist of *"the hope of favour and the fear of displeasure, from our fellow creatures or from the Ruler of the Universe,"* reinforced by natural sympathy toward other persons and religious reverence toward a benevolent God (assuming God desires creaturely happiness). Second, the **internal sanction** of *every* moral standard is **conscience**: *"a feeling in our own mind; a pain, more or less intense, attendant on violation of duty,"* embedded in a disinterested **"mass of feeling"** that a person of cultivated moral character must violently break through before acting against duty. Crucially, Mill argues that intuitionist ethics enjoys no motivational superiority over utilitarianism here, because even belief in an *a priori* moral law moves action only via subjective moral feeling.\n\n**3. The "Acquired vs. Innate" Objection:** Intuitionists raise a sharp challenge: if conscience is **not innate**, but an implanted/acquired association created by education and social conditioning, won’t the **"analyzing force of intellect"** expose it as artificial prejudice and dissolve its authority? Mill replies on two levels. First, *if* there were an innate moral sense, nothing prevents it from favoring general happiness (since people universally approve beneficence). Second, *even if* moral feeling is acquired rather than innate, that does **not** make it unnatural or fragile: **speaking, reasoning, building cities, and cultivating the soil** are equally acquired capacities, yet entirely natural to human development and capable of intense durability.\n\n**4. The Natural Basis — Desire for Social Unity:** What prevents the acquired utilitarian conscience from crumbling under critical scrutiny? Mill identifies its **"powerful natural basis of sentiment"**: **the social feelings of mankind—the desire to be in unity with our fellow creatures**. Already an active principle in human nature, social life makes it progressively impossible for individuals to conceive a state of total disregard for others’ interests. As civilization advances and master–slave hierarchies yield to **society among equals**, individuals naturally come to identify their own good with cooperative equal flourishing—so reflective scrutiny *deepens* rather than dissolves the internal sanction of utility.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर में Ch. 3 का मुख्य प्रश्न रखें कि ’अगर किसी काम से मेरी अपनी भलाई टकराए, तो मैं सबके सुख के लिए क्यों काम करूँ?’ इसके बाद *external sanctions* (इंसानी या ईश्वरीय नाराजगी का डर और सहानुभूति) तथा *internal sanction* (कर्तव्य तोड़ने पर अंतरात्मा की पीड़ा) का फर्क बताएँ, और जोड़ें कि अंतरात्मा के दबाव के मामले में उपयोगितावाद और *intuitionism* बराबर जमीन पर खड़े हैं। फिर उस बड़ी आपत्ति को लें कि अगर नैतिक भावना सीखी हुई है तो दिमाग़ का विश्लेषण इसे खत्म कर देगा—और Mill का मज़बूत जवाब लिखें कि इसकी जड़ इंसान की प्राकृतिक सामाजिक एकता (*social feelings of mankind*) में है, जो भाषा या शहर बसाने की तरह स्वाभाविक और सभ्यता बढ़ने के साथ और गहरी होती है।',
        examinerNote:
          'Reward highlighting that Mill puts intuitionism and utilitarianism on equal footing regarding subjective conscience, citing the exact analogy of speech/reasoning/city-building as acquired-yet-natural.',
        sourceAnchor: 'J. S. Mill, Utilitarianism (Warnock 1962), Ch. 3',
      },
      {
        id: 'u2_w3',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate Bernard Williams’s assault on utilitarianism in *Morality: An Introduction to Ethics* (Chapter 11), examining value commensurability, moral remainder, negative responsibility, and personal integrity. Can J. S. Mill’s qualitative hedonism and secondary principles withstand Williams’s critique?',
        questionHi:
          '*Morality: An Introduction to Ethics* (Ch. 11) में Bernard Williams द्वारा उपयोगितावाद पर किए गए हमले का आलोचनात्मक मूल्यांकन कीजिए—मूल्य तुलनीयता, *moral remainder*, *negative responsibility* और *personal integrity* की जाँच करते हुए बताइए कि क्या Mill का सिद्धांत इससे बच पाता है।',
        keyTermsToInclude: [
          'Four attractions',
          'Value commensurability',
          'Moral remainder / regret',
          'Negative responsibility',
          'Personal integrity',
          'Secondary principles',
          'Qualitative hedonism',
        ],
        answerOutline: [
          'Introduction: Why Williams treats utilitarianism as both compelling and uniquely dangerous.',
          'Williams’s diagnosis of utilitarianism’s 4 apparent attractions and its collapse on value commensurability (including Mill’s unstable qualitative rupture).',
          'Erasure of tragic moral conflict and **moral remainder**; tendency toward esoteric/manipulative elitism.',
          'The core structural assault: **negative responsibility** and **personal integrity** (ground projects vs. alienated agency, answering the "clean hands" rejoinder).',
          'Critical evaluation against Mill’s defenses (Ch. 2–3): can secondary principles, rule-vs.-motive, and qualitative hedonism rescue utilitarianism from Williams?',
        ],
        modelAnswer:
          '**1. Introduction: Respecting the Target Before Dismantling It:** Bernard Williams’s Chapter 11 ("Utilitarianism") of *Morality: An Introduction to Ethics* (1972) offers one of twentieth-century philosophy’s sharpest structural critiques of consequentialism. Rather than attacking strawmen, Williams begins by crediting utilitarianism with four real theoretical attractions: it is **(i) non-transcendental** (requiring no supernatural authority), **(ii) minimal in moral assumption** (appealing only to happiness, which virtually everyone cares about), **(iii) empirically sensitive** to real-world suffering, and **(iv) decision-theoretically decisive** (promising a rational calculus to arbitrate conflicting moral claims). Yet Williams demonstrates that precisely this ambition to convert all moral life into a single impartial optimization calculus corrodes both value theory and human agency.\n\n**2. Failure of Commensurability and Mill’s Unstable Revision:** Utilitarianism’s promise of scientific calculation presupposes **universal value commensurability**: all goods and harms across all lives must reduce to comparable quantities of one currency ("happiness" or "utility"). Classical Benthamism attempts this by measuring quantitative pleasure, leaving it open to the "swine" caricature. When J. S. Mill (*Utilitarianism* Ch. 2) repairs Bentham via **qualitative hedonism**—invoking competent judges who rank intellectual and moral dignity above quantitative pleasure even amid greater discontent (*"Socrates dissatisfied"*)—Williams spots a fatal structural fracture: once pleasures are ranked by non-hedonic standards such as dignity, truth, or nobility, **there is no longer a single commensurable medium left to add and subtract!** Utilitarianism can preserve clean calculability only by flattening human values, or preserve human depth only by abandoning simple aggregative calculus.\n\n**3. Erasure of Moral Remainder and Esoteric Manipulation:** Turning from value to practical conflict, Williams argues that utilitarianism falsifies tragic moral dilemmas. When an agent faces two agonizingly incompatible obligations—say, protecting an innocent confidant vs. averting wider harm—choosing the lesser evil leaves **genuine moral remainder**: justified remorse, regret, and an unresolved stain on the action. Because utilitarianism equates "maximizing aggregate expected utility" with "doing the uniquely right thing leaving zero rational residue," it treats deep moral regret as irrational squeamishness. Worse still, recognizing that spontaneous personal loyalties, promise-keeping, and non-utilitarian scruples often produce better long-term consequences than constant calculation, utilitarianism quietly gravitates toward **esoteric or manipulative morality**—suggesting society might fare best if ordinary people sincerely hold non-utilitarian beliefs while an enlightened elite coordinates policy on utilitarian terms.\n\n**4. Negative Responsibility and the Integrity Objection:** The heart of Williams’s indictment targets how impersonal consequentialism models moral agency. Because consequentialism evaluates outcomes purely impersonally, it entails **negative responsibility**: there is no fundamental moral difference between **what I directly do** and **what I allow another person to bring about** when I could prevent it. Every agent becomes equally accountable for the entire causal network of preventable outcomes in their reach. Yet real human agents are not empty utility-clearinghouses; our practical identities are constituted by **deep projects, attachments, and moral commitments** that give us reasons to care about living at all—what Williams terms **personal integrity**. Negative responsibility forces an agent, at the moment of blackmail or crisis, to step outside their own defining commitments and treat them merely as one disposable variable among millions in the universal utility sum. Utilitarianism thus demands **alienation** from one’s own actions and convictions.\n\nUtilitarians commonly hit back with the **"Clean Hands" / Moral Self-Indulgence Objection**: isn’t privileging "my integrity" over preventing greater harm to others just selfish squeamishness? Williams destroys this caricature: integrity is **not** a narcissistic extra desire ("I want to admire my pure soul"). Rather, integrity simply describes *having* genuine first-order commitments (such as loyalty, justice, or care for one’s family) seriously enough that they are *yours*. Demanding that someone hold deep moral convictions while remaining instantly ready to betray them whenever another’s threat shifts aggregate totals destroys the psychological prerequisite of moral agency itself.\n\n**5. Can Mill’s Defenses Survive Williams’s Critique?** Putting Mill (Unit 2A) directly into dialogue with Williams (Unit 2B) yields a nuanced verdict. Mill’s Ch. 2 distinction between **rule of action and motive of action** (a rescue is right regardless of motive) and his **Nautical Almanac analogy** (*secondary principles* guiding daily life) protect him against crude caricatures that utilitarians must compute global sums before tying their shoes. Moreover, Mill’s Ch. 3 appeal to **social unity** anchors morality in real human sympathy rather than bloodless arithmetic. **Nevertheless, Williams’s deepest structural blows still strike home:** (a) Mill’s *secondary principles* remain purely derivative—whenever an exceptional conflict arises, Mill explicitly returns to the *first principle* of utility, reinstating negative responsibility over personal commitments; (b) Mill’s *rule-vs.-motive* split actually illustrates the very *alienation* Williams diagnoses between an agent’s lived non-utilitarian commitments and the theory’s impersonal justification; and (c) Mill’s qualitative turn *itself* confirms Williams’s point that human values resist single-scale reduction. Together, Mill and Williams illuminate why consequentialism remains indispensable for public policy accountability, yet perilously incomplete as an account of the moral agent’s lived integrity.',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में केवल *Morality* Ch. 11 के सटीक तर्कों पर रहें (यहाँ अलग किताब के *Jim/George* उदाहरण न घुसाएँ)। पहले Williams द्वारा बताए उपयोगितावाद के चारों आकर्षण और फिर उनके चार बड़े वार रखें: (1) अलग-अलग मूल्यों को एक सुख-पैमाने पर न तौल पाना (जहाँ Mill का गुणवत्ता सिद्धांत खुद ही हिसाब तोड़ देता है); (2) दुखद नैतिक टकराव में *moral remainder* (जायज़ पछतावे) को बैलेंस-शीट मानकर मिटाना; (3) आम लोगों को अँधेरे में रखने वाला ’Government House’ अभिजात्यवाद; और (4) सबसे गहरा हमला—**negative responsibility** जो एजेंट के अपने *ground projects* और **personal integrity** को कुचल देती है। अंत में मूल्यांकन करें कि क्या Mill के *secondary principles* या *rule-vs.-motive* का फर्क इस संरचनात्मक अलगाव को पूरी तरह रोक सकता है।',
        examinerNote:
          'This 20-mark essay must NOT import *Jim and the Indians* or *George* falsely into *Morality* Ch. 11; keep the critique anchored cleanly in *Morality* Ch. 11’s exact arguments (4 attractions, commensurability/Mill’s rupture, moral remainder, esotericism, negative responsibility, integrity) while putting Mill’s actual Ch. 2–3 tools (secondary principles, rule/motive, social feelings) on the witness stand.',
        sourceAnchor: 'J. S. Mill, Utilitarianism Ch. 2–3; Bernard Williams, Morality (1972) Ch. 11',
      },

      // --- UNIT 3 WRITTEN Q&As ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain what Nietzsche means by calling morality a "sign-language of the affects" and diagnosing European ethics as *herd-animal morality* (*Heerdenthier-Moral*) in *Beyond Good and Evil* Part 5.',
        questionHi:
          '*Beyond Good and Evil* Part 5 में Nietzsche का यह कहने से क्या आशय है कि नैतिकता ’भावनाओं की संकेत-भाषा’ (*sign-language of the affects*) है और यूरोपीय नीतिशास्त्र **झुंड-प्राणी नैतिकता (*Heerdenthier-Moral*)** है?',
        keyTermsToInclude: ['Typology of morals', 'Sign-language of the affects', 'Heerdenthier-Moral', 'Fear as mother of morals', 'New philosophers'],
        answerOutline: [
          'Note Nietzsche’s critique of philosophers trying to "ground" one unexamined morality (`§186`).',
          'Explain "sign-language of the affects" (`§187`—Kant’s Categorical Imperative expressing pride in obedience).',
          'Trace fear (`§201`) and *Heerdenthier-Moral* (`§§199–202`) canonizing equality/pity over independent excellence, ending with new philosophers (`§203`).',
        ],
        modelAnswer:
          'In Part 5 of *Beyond Good and Evil* ("The Natural History of Morals," `§§186–203`), Nietzsche rejects traditional philosophers’ attempts to supply a "rational foundation" (*Begründung*) for universal morality. Philosophers naively treated their own local European prejudices as "morality itself" instead of first building a comparative **typology of morals** (`§186`).\n\nViewing moralities psychologically, Nietzsche calls every moral doctrine a **"sign-language of the affects"** (`§187`): abstract formulas disguise the philosopher’s dominant instincts. Kant’s Categorical Imperative, for instance, secretly voices the pride of obedience (*"What is estimable in me is that I can obey"*).\n\nAcross `§§199–202`, Nietzsche diagnoses modern European morality—spanning Christianity, Kantianism, democracy, utilitarianism, and socialism—as **herd-animal morality (*Heerdenthier-Moral*)**. Once external dangers subside, **fear** becomes the mother of morals (`§201`): the collective herd fears whatever is dangerous, solitary, and elevated above the average, branding independence "evil" while elevating harmlessness, pity (*Mitleid*), utility, and equal rights into supreme ideals. Against this leveling diminution of humanity, `§203` summons **"new philosophers"** to revalue values and restore human greatness.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर की शुरुआत `§186` से करें जहाँ Nietzsche दार्शनिकों पर आरोप लगाते हैं कि उन्होंने नैतिकताओं की तुलनात्मक सूची बनाने के बजाय अपनी स्थानीय नैतिकता को ही ’तार्किक रूप से सिद्ध’ करने की कोशिश की। फिर `§187` समझाएँ कि Kant का *Categorical Imperative* जैसी बातें असल में आज्ञा मानने के गर्व जैसी भावनाओं की ’संकेत-भाषा’ (*sign-language of the affects*) हैं। अंत में `§§199–202` का डर (*§201*) और *Heerdenthier-Moral* लिखें कि कैसे कमजोर झुंड ने अपने डर को छिपाने के लिए बराबरी और दया को कानून बना दिया, और `§203` में *new philosophers* के आह्वान पर समाप्त करें (सावधानी रखें कि `§188` ढील का समर्थन नहीं करता)।',
        examinerNote:
          'Reward citing §§186–187, §201 (fear), §202 (herd-animal morality), and §203 (new philosophers), while avoiding the false claim that §188 favors lazy *laissez-aller*.',
        sourceAnchor: 'Friedrich Nietzsche, Beyond Good and Evil, Part 5 (§§186–203)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Annette Baier’s argument in *"The Need for More than Justice"* on why justice-only ethical theories (such as those of Kant and Rawls) remain philosophically incomplete, and explain how *care* and *appropriate trust* address their blind spots.',
        questionHi:
          '*’The Need for More than Justice’* में Annette Baier के इस तर्क का विश्लेषण कीजिए कि Kant और Rawls जैसे *justice-only* नैतिक सिद्धांत अधूरे क्यों हैं, और *care* तथा *appropriate trust* इन कमियों को कैसे पूरा करते हैं।',
        keyTermsToInclude: ['Justice vs. care perspective', 'Carol Gilligan', 'Asymmetrical dependency', 'David Hume', 'Appropriate trust'],
        answerOutline: [
          'Introduce Gilligan’s two moral voices and Baier’s target (liberal justice tradition: Plato, Locke, Kant, Rawls).',
          'Detail the 4 blind spots: unchosen unequal dependency (infancy/frailty), invisibility of domestic care (even behind Rawls Part III), minimalist coldness, exclusion of emotion (contra Hume).',
          'Explain why care *alone* fails without justice (parochialism, paternalism, caregiver exploitation).',
          'Show how **appropriate, non-exploitative trust** unites justice and care for relational "second persons."',
        ],
        modelAnswer:
          '**1. The Justice Tradition and Gilligan’s Challenge:** Building on Carol Gilligan’s distinction between the **justice perspective** (prioritizing abstract rights, universal rules, and fair reciprocity among independent equals) and the **care perspective** (prioritizing responsiveness, sustaining relationships, and preventing hurt), Annette Baier interrogates why mainstream Western moral theory—from Plato and Locke through Kant and John Rawls—elevates justice as the whole of moral maturity.\n\n**2. Four Blind Spots of Justice-Only Theories:** Baier exposes four structural distortions built into Kantian and Rawlsian contractarian frameworks: **(a) Presupposing Voluntary Equality:** Contract-justice models moral agents as autonomous, roughly equal, mutually disinterested adults entering voluntary agreements. Yet the foundational human relationships—infant–parent, frail elder–caregiver, sick–healer—are **unchosen and radically unequal** in power and vulnerability. **(b) Invisibility of Care Labor:** Traditional theory confines itself to public courts and markets while rendering invisible the unpaid nurturing work (historically performed largely by women) without which no "autonomous citizen" could survive childhood. Acutely, Baier notes that **Rawls himself** quietly relies on loving family upbringing in *A Theory of Justice* Part III to explain how the "sense of justice" develops—yet leaves this asymmetrical care invisible inside his foundational Original Position! **(c) Moral Minimalism ("Coldness"):** Justice sets only negative non-interference thresholds; an agent can respect every contractual right while remaining emotionally cold, uncaring, and neglectful. **(d) Distrust of Moral Emotion:** Kantian rationalism fears feelings as heteronomous, whereas Baier recruits **David Hume** to demonstrate that sympathy and natural affection sustain real moral agency.\n\n**3. Why Care Without Justice Also Fails:** Crucially, Baier rejects replacing justice with pure sentimental care. Unregulated care risks **parochial favoritism** (neglecting strangers outside one’s circle), **paternalism** over dependents, and **chronic exploitation of caregivers** (trapping women in unreciprocated self-sacrifice without fair rights).\n\n**4. Synthesis via Appropriate Trust:** That is why Baier titles her essay *"The Need for **More than** Justice."* Human beings develop morally as **relational "second persons"** rooted in mutual vulnerability. Uniting justice’s fair boundaries with care’s attentiveness yields **appropriate trust**—morally decent, non-exploitative reliance on others’ goodwill—completing an ethics adequate to the full human life cycle.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर में पहले Carol Gilligan के *justice* बनाम *care* दृष्टिकोण का परिचय दें और बताएँ कि Baier मुख्यधारा की उदारवादी परंपरा (Plato, Locke, Kant, Rawls) पर सवाल उठाती हैं। फिर उनके चार बड़े अंधे कोने लिखें: (1) बचपन और बुढ़ापे की लंबी असमान निर्भरता; (2) बिना चुने हुए रिश्ते; (3) Rawls के बुनियादी समझौता-मॉडल में घरेलू देखभाल का गायब होना (भले ही वे Part III में परिवार का जिक्र करें); और (4) भावनात्मक जुड़ाव की उपेक्षा। अंत में साफ करें कि अकेला *care* भी बिना *justice* के पक्षपात व देखभाल करने वालों के शोषण का खतरा लाता है, इसलिए Baier **appropriate, non-exploitative trust** से दोनों को जोड़ती हैं।',
        examinerNote:
          'Credit accurate nuance on Rawls Part III (not claiming Rawls never mentions families, rather that care is excluded from his foundational contract model) and explicit rejection of abolishing justice.',
        sourceAnchor: 'Annette Baier, "The Need for More than Justice" (2000, pp. 89–96)',
      },
      {
        id: 'u3_w3',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Compare and critically evaluate the radical critiques of standard Enlightenment normative ethics mounted by Friedrich Nietzsche (*Beyond Good and Evil*, Parts 5 & 7) and Annette Baier (*"The Need for More than Justice"*). How can both thinkers reject Kantian universalism and utilitarian abstraction while arriving at diametrically opposite moral visions?',
        questionHi:
          'Friedrich Nietzsche (*Beyond Good and Evil*, Parts 5 & 7) और Annette Baier (*’The Need for More than Justice’*) द्वारा मानक ज्ञानोदय (*Enlightenment*) नीतिशास्त्र की कट्टर आलोचना की तुलना और मूल्यांकन कीजिए; दोनों Kant व Mill की अमूर्तता को नकारते हुए भी बिल्कुल उलटे नैतिक नतीजों पर कैसे पहुँचते हैं?',
        keyTermsToInclude: [
          'Heerdenthier-Moral',
          'Rangordnung',
          'Discipline of suffering (§225)',
          'Redlichkeit',
          'Justice vs. Care',
          'Second persons / Dependency',
          'Appropriate trust',
        ],
        answerOutline: [
          'Introduction: The twin Unit 3 assaults on standard Enlightenment ethics (Kantian autonomy & utilitarian impartiality).',
          'Nietzsche’s genealogical/aristocratic critique (*BGE* Parts 5 & 7, plus `§260` horizon): herd-fear, affects, anti-hedonism (`§225`), *Rangordnung* (`§221`), *Redlichkeit* (`§227`).',
          'Baier’s feminist care-and-trust critique: Gilligan’s care voice, Humean sympathy, dependency/vulnerability, integrating justice and care via appropriate trust.',
          'Structural convergence (rejecting bloodless ahistorical universalism & abstract atomized agents) vs. Radical divergence (hardness/hierarchy/anti-pity vs. vulnerability/care/mutual trust).',
          'Critical appraisal: assessing Nietzsche’s cruelty/suffering risk against Baier’s structural realism—and Baier’s challenge to prevent care from sliding into Nietzschean "herd conformity".',
        ],
        modelAnswer:
          '**1. Introduction: Two Revolts Against Enlightenment Abstraction:** Standard modern normative ethics—epitomized by Kant’s autonomous universal law (Unit 1) and Mill’s impartial Greatest Happiness Principle (Unit 2)—shares a characteristic Enlightenment portrait of moral rationality: ethics consists of **impartial, universalizable principles** binding all rational individuals equally, transcending personal attachments, historical power struggles, and bodily vulnerability. Unit 3 stages two formidable yet diametrically opposed revolts against this paradigm. **Friedrich Nietzsche** (*Beyond Good and Evil*, Parts 5 & 7) attacks universalist and utilitarian ethics **from above**, unmasking them as *herd-animal morality* that suffocates human rank and great suffering; **Annette Baier** (*"The Need for More than Justice"*) critiques liberal justice frameworks **from within human relationality**, arguing that abstract contract equality conceals asymmetrical dependency, vulnerability, and care.\n\n**2. Nietzsche’s Natural History and Virtues (*BGE* Parts 5 & 7):** In Part 5 (*Natural History of Morals*, `§§186–203`), Nietzsche mocks philosophers for seeking a rational *Begründung* for their parochial European prejudice instead of conducting a comparative **typology of morals** (`§186`). Morality is a **"sign-language of the affects"** (`§187`): Kant’s Categorical Imperative masks pride in obedience, while modern European ideals—Christian altruism, democratic equality, socialism, and utilitarianism (`§202`)—express **herd-animal morality (*Heerdenthier-Moral*)** born of **fear** (`§201`). Whatever rises dangerously above the herd is branded "evil," while pity (*Mitleid*), comfort, and equal rights are canonized. Crucially, `§188` shows Nietzsche does *not* endorse lazy *laissez-aller* impulse: every creative culture needs **long compulsion and discipline**, yet directed toward elevation rather than herd-leveling. In Part 7 (*Our Virtues*, `§§214–239`), Nietzsche asserts **order of rank (*Rangordnung*, `§221`)** against universalizability ("what is right for one cannot be right for another"), and in `§225` attacks **hedonism, pessimism, utilitarianism, and eudaimonism** as shallow foreground philosophies seeking the *abolition of suffering*—insisting **"only the discipline of *great* suffering has created all enhancements of man so far."** Free spirits cultivate **honesty (*Redlichkeit*, `§227`)** and disciplined inward rigor (`§§229–230`), pointing toward the "new philosophers" (`§203`), the master/slave valuation shift (explicitly formulated later in Part 9 `§260`), and affirmation of spiritual *fatum* (`§231`, resonating with *amor fati*).\n\n**3. Baier’s Feminist Care-and-Trust Critique (*The Need for More than Justice*):** Annette Baier arrives at the same Enlightenment courtroom with the opposite indictment. Drawing on Carol Gilligan’s distinction between the **justice perspective** (rules, rights, non-interference among equals) and the **care perspective** (responsiveness to concrete need and vulnerability), Baier shows that Kantian and Rawlsian liberal theories build a moral world exclusively for **autonomous, roughly equal, mutually disinterested adult contractors**. This produces four blind spots: **(a)** it cannot handle **unchosen, unequal relations** such as infancy, severe illness, and frailty; **(b)** it treats society as self-generating, erasing domestic care labor—even while **Rawls himself** depends silently in *A Theory of Justice* Part III on loving families to nurture the adult "sense of justice"; **(c)** justice permits **moral minimalism and coldness** (respecting formal contracts without care); and **(d)** Kantian rationalism disparages moral emotion, whereas **David Hume** recognized sympathy and familial tenderness as core moral springs. Yet Baier refuses simply to abandon justice: care without justice risks **parochialism, paternalism, and caregiver exploitation**. Hence we need **"more than justice"**: **appropriate, non-exploitative trust** uniting fair legal boundaries with caring responsiveness for relational **"second persons."**\n\n**4. Structural Convergences and Radical Divergences:** Remarkably, Nietzsche and Baier agree on three foundational diagnostic points against standard theories: **(i) Anti-Abstraction:** Both reject the fiction of a timeless, genderless, purely detached rational legislator floating free of psychology and lived history; **(ii) Critique of Cold Impartiality:** Both deny that human excellence or moral depth is captured by equal-weight aggregation or mechanical rule-universalization; **(iii) Developmental Realism:** Both stress how moral dispositions are shaped historically—though Nietzsche traces *herd conditioning* via fear while Baier traces *trusting personhood* via infancy and maternal/communal care. From that shared starting point, they diverge utterly:\n- **Vulnerability & Dependence:** For Baier, prolonged vulnerability is an inescapable, morally generative human truth demanding mutual responsiveness; for Nietzsche, making universal vulnerability and pity (*Mitleid*) the supreme moral norm lowers the ceiling of human greatness.\n- **Equality vs. Rank:** Baier preserves equal human rights as the indispensable safeguard protecting caregivers from exploitation inside care; Nietzsche attacks egalitarianism (`§§202, 221`) as herd envy masking rank-order.\n- **Suffering vs. Care:** Nietzsche honors *great suffering* (`§225`) as the anvil of higher culture; Baier centers preventing needless hurt and nurturing concrete trust without romanticizing unchosen misery.\n\n**5. Critical Evaluation:** Confronting both critiques side by side exposes each thinker’s blind spot. **Nietzsche’s deepest vulnerability** lies in aestheticizing suffering and glorifying *Rangordnung* without institutional safeguards: as Baier’s analysis of asymmetric power proves, celebrating "natural rank" while mocking justice-equality historically masks concrete exploitation of vulnerable groups—women, dependents, and marginalized workers—whose unacknowledged care labor even solitary "higher creators" relied upon from infancy! Conversely, **Nietzsche sharpens a vital warning for care ethics**: uncritical maternalism or sentimental community-care can easily slide into smothering **herd conformity**, stifling dissent, creative originality, and **Redlichkeit** unless balanced by independence and critical truth-telling. In sum, Unit 3 dismantles naive Enlightenment universalism from two flanks—showing that any adequate contemporary ethics must honor both **non-exploitative relational trust** (Baier) and **courageous critical self-overcoming against conformist mediocrity** (Nietzsche).',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में पहले दिखाएँ कि Kant की स्वायत्त सार्वभौमिकता और Mill की निष्पक्ष उपयोगितावाद दोनों नैतिकता को अमूर्त, भावना-मुक्त और एक जैसे स्वतंत्र व्यक्तियों के नियम मानते हैं। फिर पहले भाग में Nietzsche की वंशावली व कुलीन आलोचना (*BGE* Parts 5 & 7, और Part 9 का `§260` संदर्भ अलग से बताते हुए) तथा दूसरे भाग में Baier की नारीवादी *care-and-trust* आलोचना रखें। तुलनात्मक खंड में स्पष्ट करें कि दोनों इस कोरी अमूर्तता और व्यक्तिगत जुड़ाव की उपेक्षा को एक साथ खारिज करते हैं, लेकिन कमज़ोरी के सवाल पर ठीक उलटी दिशा में जाते हैं—Nietzsche *Rangordnung* व दुख के कठोर अनुशासन को चुनते हैं, जबकि Baier साझा मानवीय निर्भरता, देखभाल और शोषण-रहित विश्वास पर समाज खड़ा करती हैं।',
        examinerNote:
          'Distinguish clearly where `§260` (Part 9) sits relative to Parts 5 & 7, capture *both* thinkers’ shared rejection of Kant/Mill abstraction *and* their polar divergence over vulnerability vs. rank/suffering, and deliver a genuinely mutual cross-critique.',
        sourceAnchor: 'Nietzsche BGE Parts 5 & 7 (§§186–203, 214–239; context §260); Baier "The Need for More than Justice" (pp. 89–96)',
      },

      // --- UNIT 4 WRITTEN Q&As ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain the ethical cultivation of *mettā* in the *Karaṇīya Mettā Sutta* (Khp 9 / Sn 1.8) and clarify how it anchors the four *Brahmavihāras*.',
        questionHi:
          '*Karaṇīya Mettā Sutta* (Khp 9 / Sn 1.8) में *mettā* के नैतिक अभ्यास को स्पष्ट कीजिए और बताइए कि यह चारों *Brahmavihāras* का आधार कैसे बनता है।',
        keyTermsToInclude: ['Mettā', 'Brahmavihāra', 'Sīla prerequisites', 'Mother–only-child simile', 'Karuṇā / Muditā / Upekkhā'],
        answerOutline: [
          'Outline the 15 preparatory moral virtues (vv. 1–3: uprightness, gentleness, contentment, avoiding even the slightest wrong).',
          'Present universal radiation of *mettā* across all classes of beings (`tasā vā thāvarā vā`), rejecting deception and ill-will (`byārosanā`), illustrated by the mother–only-child simile (v. 7).',
          'Note v. 9 (*brahmaṃ etaṃ vihāraṃ*) and v. 10 (*nibbāna* / non-return), situating *mettā* within the four *Brahmavihāras* (*mettā, karuṇā, muditā, upekkhā*).',
        ],
        modelAnswer:
          'The *Karaṇīya Mettā Sutta* (Khp 9 = Sn 1.8) presents **mettā** (boundless loving-kindness) not as shallow sentimentality, but as a rigorous discipline leading to ultimate peace (*santaṃ padaṃ* = *nibbāna*). Verses 1–3 establish **fifteen foundational moral virtues** (*sīla*): one must be capable, upright (*ujū*), gentle (*mudu*), humble, contented, calm in senses, modest, and abstain from even the slightest blameworthy wrong (*na ca khuddaṃ samācare kiñci*).\n\nBuilt on this moral purity, verses 4–8 cultivate the universal wish *"May all beings be happy-minded!"*—extending inclusively to weak or strong (*tasā vā thāvarā vā*), seen or unseen, near or far, born or seeking birth. Forbidding deception, contempt, and angry ill-will (*byārosanā paṭighasaññā*), verse 7 offers the celebrated **mother–only-child simile**: just as a mother protects her sole child with her very life, one develops a boundless protective heart impartially toward *all* beings, radiating goodwill above, below, and across without enmity (*averaṃ asapattaṃ*) in every waking posture—called **"the sublime abiding here" (*brahmam etaṃ vihāraṃ*, v. 9)**, culminating in insight and freedom from rebirth (v. 10).\n\nIn Theravāda practice (Piya Tan), *mettā* serves as the root of the four **Brahmavihāras**: **mettā** (goodwill defeating ill-will), **karuṇā** (compassion defeating cruelty), **muditā** (sympathetic joy defeating envy), and **upekkhā** (equanimity defeating partial attachment).',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर में पहले श्लोक 1–3 के उन 15 बुनियादी नैतिक गुणों (*sīla*—सक्षम, सीधा *ujū*, कोमल *mudu*, संतुष्ट और छोटे निंदनीय दोष से भी दूर) को लिखें जो *mettā* की पहली शर्त हैं। फिर बताएँ कि कैसे साधक बिना किसी धोखे या क्रोध के, चल-अचल (*tasā vā thāvarā vā*), दिखने-न दिखने वाले हर प्राणी पर माँ की तरह जान की बाज़ी लगाकर रक्षा करने वाली असीमित मैत्री फैलाता है। अंत में श्लोक 9 (*brahmaṃ etaṃ vihāraṃ*) और श्लोक 10 (*nibbāna* / पुनर्जन्म से मुक्ति) का हवाला देते हुए बताएँ कि *mettā* (मैत्री) ही *karuṇā*, *muditā* और *upekkhā* के चारों *Brahmavihāras* की आधारशिला है।',
        examinerNote:
          'Note accurately that the *Sutta* itself names *brahmaṃ vihāraṃ* directly in v. 9 for *mettā*, while the fourfold set frames *mettā* alongside *karuṇā, muditā,* and *upekkhā*.',
        sourceAnchor: 'Karaṇīya Mettā Sutta (Khp 9 = Sn 1.8), Piya Tan (1987)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Umāsvāti’s classification of *āsrava* (karmic influx) in *Tattvārtha Sūtra* Chapter 6, demonstrating how inner passions (*kaṣāya*) and non-restraint (*avrata*) ground Jaina ethics of *ahiṃsā* and vows (*mahāvrata* / *aṇuvrata*).',
        questionHi:
          'Umāsvāti के *Tattvārtha Sūtra* Chapter 6 में *āsrava* (कर्म-प्रवाह) के वर्गीकरण का विश्लेषण कीजिए और दिखाइए कि कैसे भीतर के कषाय (*kaṣāya*) और असंयम (*avrata*) जैन अहिंसा व व्रतों (*mahāvrata* / *aṇuvrata*) की नींव रखते हैं।',
        keyTermsToInclude: ['Āsrava', 'Yoga (kāya-vāk-manas)', 'Sāmparāyika vs. Īryāpatha', 'Kaṣāya', 'Four intensity factors (6.7)', 'Anukampā & Mahāvrata/Aṇuvrata'],
        answerOutline: [
          'Define *yoga* (body/speech/mind activity) as *āsrava* (`6.1–2`) and wholesome/unwholesome polarity (`6.3`).',
          'Explicate the decisive psychological boundary (`6.4`): *sakaṣāya* → *sāmparāyika* (binding) vs. *akaṣāya* → *īryāpatha* (non-binding).',
          'Detail the sources (*avratas, kaṣāyas, indriyas*) and the four intensity determinants (`6.7`: *tīvra-manda-bhāva*, *jñātājñāta*, *adhikaraṇa*, *vīrya*).',
          'Connect *sātā-vedanīya* (*anukampā* for all beings/vow-holders) vs. *vadha/parigraha* (`6.11–13`) to the five vows (*mahāvrata* / *aṇuvrata*).',
        ],
        modelAnswer:
          '**1. *Āsrava* as the Moral Pivot (`6.1–3`):** Among the seven Jaina *tattvas*, Chapter 6 of Umāsvāti’s *Tattvārtha Sūtra* (Tatia trans. 2007) dissects **āsrava**—the inflow of subtle karmic matter into the soul (*jīva*). Opening directly with **kāya-vāṅ-manaḥ-karma yogaḥ; sa āsravaḥ** (`6.1–2`), Umāsvāti defines **yoga** as any vibration or activity of body, speech, and mind, and identifies that activity as the channel of karmic influx. Wholesome (*śubha*) activity draws merit (*puṇya*), while unwholesome (*aśubha*) activity draws demerit (*pāpa*, `6.3`).\n\n**2. *Sāmparāyika* vs. *Īryāpatha* — Refuting Physicalism (`6.4`):** Crucially, Jaina ethics is not blind physicalism. Sūtra `6.4` (*sakaṣāyākaṣāyayoḥ sāmparāyikeryāpathayoḥ*) draws an essential psychological line: activity accompanied by the four **passions (*kaṣāya*: anger, pride, deceit, greed)** triggers **sāmparāyika āsrava**—enduring transmigration-binding influx—whereas activity **devoid of passions (*akaṣāya*)**, as in an enlightened *kevalin*, produces only **īryāpatha āsrava**, touching and shedding instantly without binding the soul! Passionate attachment—the "wet oil" on the soul’s wall—rather than bare motion determines bondage.\n\n**3. Sources and Four Determinants of Karmic Gravity (`6.5–10`):** Passionate *sāmparāyika* influx pours in through the five senses, four *kaṣāyas*, twenty-five *kriyās*, and five **avratas** (non-restraints: violence *hiṃsā*, falsehood, stealing, unchastity, and possessiveness *parigraha*). In `6.7`, Umāsvāti proves karmic weight scales rigorously by intention and care: **(i) intensity of mental feeling (*tīvra-manda-bhāva*)**, **(ii) knowing vs. unknowing action (*jñātājñāta*)**, **(iii) substratum (*adhikaraṇa*, e.g., injuring living vs. inanimate objects)**, and **(iv) effort (*vīrya*)**. Commentaries (*Pūjyapāda, Siddhasenagaṇi*) analyze *jīva-adhikaraṇa* across mental planning (*saṃrambha*), preparation (*samārambha*), and execution (*ārambha*), whether done oneself (*kṛta*), instigated (*kārita*), or approved (*anumata*).\n\n**4. Grounding *Ahiṃsā*, *Anukampā*, and the *Vratas* (`6.11–27`):** Surveying the eight karmas, Chapter 6 contrasts causes of painful (*asātā-vedanīya*) karma—sorrow, agony, killing (*vadha*), and excessive *parigraha/ārambha* leading to subhuman or hellish rebirth—with causes of pleasant (*sātā-vedanīya*) karma: **compassion (*anukampā*) toward all living beings and vow-observers**, charity, and equanimity. By exposing how the five *avratas* and violent *kaṣāyas* drive karmic bondage, Chapter 6 directly grounds the five Jaina **Vratas** led by **ahiṃsā** (codified in Ch. 7 as unconditional **mahāvratas** for ascetics and proportioned **aṇuvratas** for householders).',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर की शुरुआत `6.1–3` से करें कि शरीर, वाणी और मन की गतिविधि (*yoga*) ही कर्म का प्रवाह (*āsrava*) है जो शुभ या अशुभ हो सकता है। फिर `6.4` की सबसे बड़ी मनोवैज्ञानिक रेखा स्पष्ट करें: कषाय सहित (*sakaṣāya*) गतिविधि बंधन वाला *sāmparāyika āsrava* लाती है जबकि कषाय-रहित (*akaṣāya*) सिर्फ क्षणिक *īryāpatha*। इसके बाद पांच *avratas*, चार *kaṣāyas* और `6.7` के चार तीव्रता कारकों (*tīvra-manda-bhāva*, *jñātājñāta*, आदि) को लिखकर `6.11–13` से जोड़ें कि *anukampā* से *sātā-vedanīya* मिलता है जबकि हिंसा और परिग्रह से अशुभ बंधन। अंत में सही तरह से जोड़ें कि Ch. 6 इन कारणों से जिन व्रतों को अनिवार्य बनाता है, Ch. 7 उन्हें *mahāvrata* और *aṇuvrata* के रूप में व्यवस्थित करता है।',
        examinerNote:
          'Reward showing accurately that the formal *mahāvrata/aṇuvrata* division sits in Ch. 7 while Ch. 6 lays their causal necessity via *avrata, kaṣāya, vadha, parigraha,* and *anukampā*; and emphasize that even *śubha puṇya* (`6.3`) is still binding *āsrava* rather than *mokṣa*.',
        sourceAnchor: 'Umāsvāti, Tattvārtha Sūtra Ch. 6 (Tatia trans. 2007)',
      },
      {
        id: 'u4_w3',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically expound the ethics of *niṣkāma karma* and *karma-yoga* in the *Bhagavad Gītā* (`2.20`, `2.47–50`, `5.7–12`) in light of Śaṅkarācārya’s *Bhāṣya*. How does Śaṅkara reconcile selfless action with Advaita non-agency and mental purification (*sattva-śuddhi*) toward liberation (*naiṣṭhikī śānti*)?',
        questionHi:
          'Śaṅkarācārya के *Bhāṣya* के प्रकाश में *Bhagavad Gītā* (`2.20`, `2.47–50`, `5.7–12`) के *niṣkāma karma* और *karma-yoga* की आलोचनात्मक व्याख्या कीजिए; Śaṅkara निष्काम कर्म को अद्वैत अकर्तापन और चित्त-शुद्धि (*sattva-śuddhi*) के ज़रिए परम शांति (*naiṣṭhikī śānti*) से कैसे जोड़ते हैं?',
        keyTermsToInclude: [
          'Ātman (2.20)',
          'Adhikāra (2.47)',
          'Samatvam & Karmasu kauśalam',
          'Kṛpaṇāḥ phalahetavaḥ',
          'Tattvavit (5.8–9)',
          'Kevalair indriyair & Sattva-śuddhi',
          'Śāntim naiṣṭhikīm',
        ],
        answerOutline: [
          'Introduction: Arjuna’s crisis and how the *Gītā* bridges metaphysical knowledge (*Ātman*) with engaged moral action (*karma-yoga*).',
          'Metaphysical anchor (`2.20`): Eternal, unborn *Ātman* beyond the 6 *bhāva-vikāras*—why non-slayability removes *moha* without permitting reckless violence.',
          'Core discipline (`2.47–50`): 4 limbs of `2.47`, *samatva* (`2.48`), critique of fruit-seekers (`2.49`), transcending both *sukṛta* and *duṣkṛta* (`2.50`, linking to *svadharma* and *sthitaprajña* in `2.54–72`).',
          'Śaṅkara’s two-tier exegesis of `5.7–12`: *tattvavit* (`5.8–9`: *naiva kiñcit karomi*) vs. *karma-yogin* (`5.10–12`: lotus leaf, *kevalair indriyair*, *sattva-śuddhi → jñāna → sannyāsa → śāntim naiṣṭhikīm*).',
          'Critical evaluation: Mīmāṃsā psychological objection (*prayojana*), Rāmānuja/Tilak *samuccaya* debate vs. Śaṅkara, and comparison with Kantian duty.',
        ],
        modelAnswer:
          '**1. Introduction: The Dilemma of Engaged Action:** At the heart of Indian moral philosophy lies an apparent contradiction: if karma binds every actor to *saṃsāra*, how can one perform urgent worldly duties without spiritual bondage? Rather than endorsing cowardly desertion (*akarma*) or selfish ambition (*kāmya-karma*), the *Bhagavad Gītā*—as expounded in Śaṅkarācārya’s *Bhāṣya* (trans. A. Mahadeva Sastri 1901)—forges an extraordinary synthesis across `2.20`, `2.47–50`, and `5.7–12`: grounding **niṣkāma karma** (action free from egoistic fruit-desire) in the eternal non-agency of the **Ātman**, transforming action into an instrument of **sattva-śuddhi** (inner purity) leading to **naiṣṭhikī śānti** (steadfast liberation).\n\n**2. Metaphysical Grounding in the Eternal *Ātman* (`2.20`):** Before demanding selfless action, Kṛṣṇa cuts the root of Arjuna’s grief (*moha*) in **`2.20`**: *"It is never born, nor does it ever die; nor having come to be will it cease to be; unborn (*aja*), eternal (*nitya*), changeless (*śāśvata*), ancient (*purāṇa*), it is not slain when the body is slain."* In his *Bhāṣya*, Śaṅkara demonstrates that the *Ātman* is utterly exempt from all six bodily modifications (*ṣaḍ-bhāva-vikāra*: birth, subsistence, growth, transformation, decay, and destruction). Because agency, birth, and destruction belong exclusively to the psychophysical *upādhis* (body–mind), the Self neither slays nor is slain. Crucially, Śaṅkara clarifies (`2.11, 2.21`) that *Ātman*’s immortality does **not** grant moral license for murder; rather, removing ignorant grief frees the qualified actor (*karma-adhikārin*) to discern and perform rightful *svadharma* calmly.\n\n**3. The Fourfold Charter of *Niṣkāma Karma* (`2.47–50`):** Verses `2.47–50` formulate the classical code of *karma-yoga*. First, **`2.47`** issues four surgical injunctions: **(i)** your qualification/competence (*adhikāra*) extends **to action alone** (*karmaṇy evādhikāraḥ*); **(ii)** **never to the fruits** at any time (*mā phaleṣu kadācana*); **(iii)** never make the reward your motive (*mā karma-phala-hetur bhūḥ*); and **(iv)** never succumb to attachment toward **inaction** (*mā te saṅgo ’stv akarmaṇi*). Second, **`2.48`** defines Yoga psychologically: steadfast in Yoga, abandoning clinging (*saṅgaṃ tyaktvā*), one remains even-minded in success and failure—**"evenness of mind is called Yoga" (*samatvaṃ yoga ucyate*)**. Third, **`2.49`** elevates *buddhi-yoga* (discriminative equanimity) far above desire-driven deeds, branding reward-chasers *"wretched" (*kṛpaṇāḥ phalahetavaḥ*)*. Fourth, **`2.50`** reveals the startling outcome: the *buddhiyukta* casts off **both merit (*sukṛta*) and demerit (*duṣkṛta*)** here and now, proving **"Yoga is skill in action" (*yogaḥ karmasu kauśalam*)**—the art of turning normally binding deeds into liberating preparation (which immediately blossoms into the *sthitaprajña* portrait of steady wisdom in `2.54–72`).\n\n**4. Śaṅkara’s Stratification of `5.7–12` and *Sattva-śuddhi*:** In Chapter 5 (`5.7–12`), Śaṅkara executes a celebrated Advaitic distinction preventing readers from collapsing *karma-yoga* and *jñāna-niṣṭhā* into an equal mixture (*jñāna–karma–samuccaya*):\n- **Pure Yoga (`5.7`):** The integrated, pure-minded (*viśuddhātmā*), sense-conquering *yogin* who realizes his Self as the Self of all beings (*sarva-bhūtātma-bhūtātmā*) remains untainted even while acting (*kurvann api na lipyate*).\n- **The *Tattvavit* Pivot (`5.8–9`):** Śaṅkara explicitly notes that `5.8–9` shifts to the **realized knower of truth (*tattvavit / paramārtha-darśin*)**. Seeing, hearing, touching, speaking, walking, or sleeping, the sage knows **"I do nothing at all" (*naiva kiñcit karomi*)**, recognizing that merely **the senses operate among sense-objects (*indriyāṇīndriyārtheṣu vartante*)** while immutable *Ātman* stays utterly non-agent.\n- **Dedicated *Karma-Yoga* & the Lotus Leaf (`5.10–12`):** Returning to the *karma-yogin* still pursuing purification, **`5.10`** teaches that one who dedicates all actions to Brahman (*brahmaṇy ādhāya karmāṇi*—acting like a servant for *Īśvara* without selfish expectation) remains **untainted by sin like a lotus leaf by water (*padmapatram ivāmbhasā*)**. In **`5.11`**, *yogins* act with body, mind, intellect, and *"even mere senses"* (**kevalair indriyair api**) solely **"for self-purification" (*ātma-śuddhaye*)**. Here Śaṅkara delivers two crucial glosses: *kevalaiḥ* qualifies body, mind, intellect, and senses alike as **devoid of *mama-buddhi* (egoistic appropriation)**, and *ātma-śuddhaye* denotes **sattva-śuddhi** (purification of the internal mind). Consequently, **`5.12`** contrasts two destinies: the unintegrated *ayukta*, driven by desire (*kāmakāreṇa*) and attached to fruits, is **bound (*nibadhyate*)**; whereas the *yukta* attains **steadfast peace (*śāntim naiṣṭhikīm*)**—which Śaṅkara traces strictly as a four-step chain: **dedicated karma-yoga → *sattva-śuddhi* → rise of *jñāna* → renunciation of all agency (*sannyāsa*) → *mokṣa***.\n\n**5. Critical Evaluation & Cross-Tradition Bridge:** Two classical objections test this synthesis. First, **Pūrva Mīmāṃsā** objects that action without aiming at any result is psychologically impossible (*prayojanam anuddiśya na mando ’pi pravartate*). Śaṅkara answers cleanly: *niṣkāma karma* is **not** purposeless; its deliberate end is **dedication to Brahman (*Īśvarārtha*) for *sattva-śuddhi***, excluding *only* egoistic reward-craving (*phala-tṛṣṇā*). Second, **Rāmānuja and modern commentators like Tilak** protest Śaṅkara’s relegation of *karma* to a preparatory role (`5.11–12`), arguing the *Gītā* prescribes lifelong *samuccaya* of action and knowledge. Yet Śaṅkara’s textual reading of `5.8–9` (*"naiva kiñcit karomi"*) alongside `5.11` (*ātma-śuddhaye*) powerfully explains why liberation (*mokṣa*) cannot be a manufactured product of finite deeds, while still honoring active duty as indispensable purification. Compared with Kantian duty (Unit 1), *niṣkāma karma* shares the stern rejection of fruit-bribery (*phalahetavaḥ* vs. heteronomy), yet pushes deeper: whereas Kant postulates endless striving across immortality to reach holiness, the *Gītā* and Śaṅkara locate liberation in awakening right here (`2.50, 5.10`) to the ever-free, non-agent *Ātman*.',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में पहले कर्म के बंधन बनाम कर्म-त्याग (*akarma*) की दुविधा रखें। फिर `2.20` से *Ātman* की नित्यता व छह *bhāva-vikāras* से परे होने को दार्शनिक आधार बनाकर `2.47` की चारों बातें (कर्म का अधिकार, फल पर नहीं, फल-हेतु न बनना, अकर्म में आसक्ति न रखना), `2.48` का *samatva*, और `2.50` का पुण्य-पाप (*ubhe sukṛtaduṣkṛte*) दोनों को पार करना समझाएँ। निबंध का मुख्य केंद्र Śaṅkara की दो-स्तरीय व्याख्या होनी चाहिए: `5.8–9` में *tattvavit* (’मैं कुछ नहीं करता’ वाला अकर्तापन) और `5.10–12` में कमल-पत्ते की तरह निष्काम भाव से *sattva-śuddhi* के लिए कर्म करता हुआ *karma-yogin*, जिसे क्रमशः *jñāna*, *karma-sannyāsa* और *naiṣṭhikī śānti* मिलती है। अंत में Mīmāṃsā की *prayojana* आपत्ति और *jñāna-karma-samuccaya* विवाद पर Śaṅkara का पक्ष स्पष्ट करें।',
        examinerNote:
          '20-mark distinction depends on citing `2.20`’s 6 *bhāva-vikāras*, all 4 clauses of `2.47`, *ubhe sukṛtaduṣkṛte* (`2.50`), Śaṅkara’s explicit separation of `5.8–9` (*tattvavit*) from `5.10–12` (*karma-yogin*), *kevalair indriyair* as ego-free (not mindless), and the 4-stage chain to *śāntim naiṣṭhikīm*.',
        sourceAnchor: 'Bhagavad Gītā 2.20, 2.47–50, 5.7–12 with Śaṅkarācārya’s Bhāṣya (Mahadeva Sastri 1901)',
      },
    ],
  },
};

export default suite;
