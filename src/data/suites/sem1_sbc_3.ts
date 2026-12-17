import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_sbc_3',
  code: 'SBC 3',
  semester: 1,
  title: 'Critical Thinking and Abstract Thought',
  guideWords: 'ELEMENTS — DIAGRAMMING — ELENCHUS',
  orientation: {
    simpleOverview:
      'People often imagine critical thinking means sitting back with arms crossed and picking holes in everyone else’s ideas. Real critical thinking is far more creative and practical: it is the skill of slowing down your own automatic thoughts, checking what you are taking for granted, and building stronger ideas from the ground up. This hands-on course teaches you the core toolkit of philosophical reasoning. In the first half, we look inward at how your mind forms beliefs—distinguishing what you observe from what you assume, applying clear standards like accuracy and fairness, and noticing how critical rigor actually fuels creativity. In the second half, we map arguments visually like blueprints, apply a three-step method to test whether premises truly support conclusions, and practice Socrates’ timeless art of asking gentle, probing questions that expose hidden confusion.',
    simpleOverviewHi:
      'अक्सर लोग समझते हैं कि critical thinking का मतलब हाथ बांधकर बैठना और हर किसी की बात में नुक्स निकालना है। असली critical thinking इससे कहीं ज्यादा रचनात्मक और काम की चीज है: यह अपनी ही तेज चलने वाली सोच को थोड़ा धीमा करने, अनदेखी मान्यताओं को जांचने और बुनियाद से मजबूत विचार खड़े करने का हुनर है। यह व्यावहारिक course आपको दार्शनिक तर्क के जरूरी औजार सिखाता है। पहले हिस्से में हम अपने दिमाग की कार्यशैली देखते हैं—जो देखा है उसे जो मान लिया है उससे अलग करना, स्पष्टता और निष्पक्षता जैसे मानक लगाना, और देखना कि सख्त तर्क रचनात्मकता को कैसे बढ़ाता है। दूसरे हिस्से में हम तर्कों का नक्शा बनाना सीखते हैं, तीन कदमों से उनकी मजबूती जांचते हैं, और सुकरात की विनम्र लेकिन गहरी सवाल पूछने की कला का अभ्यास करते हैं।',
    whatIsIt:
      '**Critical Thinking and Abstract Thought (`DU SBC 3`, NEP 2025–26, 2 Credits)** equips students with concrete diagnostic tools at the core of "doing philosophy": pairing **Joe Y. F. Lau’s (2011)** creative–analytical rigor and **Richard Paul & Linda Elder’s (2021)** *Elements of Thought* & *Intellectual Standards* in Unit 1 with **Anand Vaidya & A. Erickson’s (2011)** formal *Argument Diagramming* & *Three-Stage Appraisal* alongside **Peter Wyss (2014)** and **Ronald Riggio (2017)** on **Socratic *Elenchus*, *Aporeia*, and *Dialectics*** in Unit 2.',
    whyItMatters:
      'Think through four sharp traps that trip even clever graduates: *(1)* Mistaking cynical negativity (`tearing ideas down blindly`) or isolated memorization for true **Critical Thinking (`Lau 2011`)**—which demands clear, fair, creative truth-seeking! *(2)* Mixing up hidden **Assumptions** (`background taken-for-granted beliefs`), **Inferences** (`active leaps made from data`), and **Implications** (`what logically follows downstream`, **Paul & Elder 2021**)! *(3)* Confusing **Linked/Dependent premises** (`where cutting ONE breaks the whole support link`) against **Convergent/Independent premises** (`where independent pillars hold even if one drops` — **Vaidya & Erickson 2011**)! *(4)* Confusing **Socratic *Aporeia*** (`humble productive bewilderment initiating inquiry`) with cheap skeptical despair or aggressive lawyer sophistry (**Wyss 2014**)!',
    unitArc:
      '**Unit 1 (*Introduction To Critical Thinking*)** builds cognitive architecture from **Joe Y. F. Lau (2011)** (*pp. 1–28*: defining critical thinking alongside creativity, metacognition, and bias traps) and **Paul & Elder (2021)** (*pp. 85–125*: *8 Elements of Thought*, *Universal Intellectual Standards*, separating *Assumptions / Inferences / Implications*, and *Intellectual Virtues*). **Unit 2 (*Arguments, Types, Techniques, and Fallacies*)** turns analytical mastery directly onto text and dialogue via **Vaidya & Erickson (2011)** (*pp. 6–43*: isolating claims vs. non-arguments, *Linked vs. Convergent* argument diagramming, *Three-Stage Argument Appraisal*) paired with **Ronald Riggio (2017)** and **Peter Wyss (2014)** on Socratic **Elenchus, Aporeia, and Dialectic** across *Euthyphro* and *Republic*.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Concepts, Standards & Recognition',
        competency:
          'Define **Critical Thinking (`Lau 2011`)**, list **Paul & Elder’s 8 Elements of Thought** and core **Intellectual Standards** (`Clarity, Accuracy, Precision, Relevance, Depth, Breadth, Logic, Fairness`), distinguish **arguments vs. mere explanations/descriptions**, and define **Elenchus** vs. **Aporeia**.',
        diagnosticCheck:
          'Why can a claim be **100% True (`Accurate`)** yet fail **Precision** or **Relevance** in critical evaluation (`Paul & Elder 2021`)?',
      },
      {
        tier: 'Intermediate',
        focus: 'Assumptions vs. Inferences & Structural Diagramming',
        competency:
          'Separate **Inferences, Assumptions, and Implications** cleanly across ambiguous real-world claims, and diagram multi-premise texts separating **Linked (`+`)** from **Convergent (`independent arrows`)** support structures (`Vaidya & Erickson 2011`).',
        diagnosticCheck:
          'In *"My watch stopped AND no trains came on time, so wait—actually: Every whale is a mammal, and Moby is a whale, therefore Moby is a mammal,"* why are those two premises strictly **Linked** rather than Convergent?',
      },
      {
        tier: 'Advanced',
        focus: 'Three-Stage Appraisal & Socratic Dialectic (*Euthyphro / Republic*)',
        competency:
          'Execute **Vaidya & Erickson’s Three-Stage Appraisal Strategy** (`Logic/Link → Premise Truth/Acceptability → Dialectical Depth/Completeness`) and reconstruct how **Socratic *Elenchus*** generates constructive ***Aporeia*** (`clearing dogmatic fog without descending into nihilism`, **Wyss 2014**).',
        diagnosticCheck:
          'How does **Socratic *Elenchus*** differ fundamentally from modern competitive debate or **Eristic Sophistry**?',
      },
      {
        tier: 'Expert',
        focus: 'Metacognitive Nuances & Critical Traps',
        competency:
          'Preserve razor boundaries: **Creativity + Critical Thinking are mutually dependent allies (`Lau 2011`), NOT opposites**; **Argument vs. Explanation** turns on *epistemic dispute vs. known-event causation*; **Socratic *Aporeia* clears false arrogance (*opinion / doxa*) to awaken love of wisdom—unlike dogmatic Skepticism**.',
        diagnosticCheck:
          'Why does *"The bridge collapsed because winter floods weakened its iron trusses"* ordinarily count as an **Explanation**, whereas *"This bridge WILL collapse unless repaired, because engineers found hairline cracks inside every truss"* counts as an **Argument**?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION TO CRITICAL THINKING
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction To Critical Thinking',
      whatThisUnitCovers:
        'Explores the nature, cognitive barriers, and structural anatomy of reflective reasoning through **Joe Y. F. Lau (2011)** (*An Introduction to Critical Thinking and Creativity*, pp. 1–28) and **Richard Paul & Linda Elder (2021)** (*Critical Thinking: Tools for Taking Charge of Your Learning and Your Life*, 4th ed., pp. 85–125).',
      simpleIntro:
        'Have you ever jumped to a conclusion after reading just one headline, only to realize later that an unexamined assumption led you astray? We think constantly, yet rarely step back to inspect how our thinking works. This unit introduces critical thinking as an active, creative craft rather than mere fault-finding. You will learn how to break any piece of reasoning down into eight basic parts—such as purpose, evidence, assumptions, and consequences—and test each part against simple quality checks like clarity, relevance, and open-minded fairness.',
      simpleIntroHi:
        'क्या कभी ऐसा हुआ है कि आपने सिर्फ एक headline पढ़कर तुरंत राय बना ली, और बाद में पता चला कि कोई अनदेखी मान्यता आपको गलत दिशा में ले गई? हम लगातार सोचते हैं, पर बहुत कम रुककर देखते हैं कि हमारी सोच काम कैसे करती है। यह unit critical thinking को कोरी आलोचना के बजाय एक सक्रिय, रचनात्मक कला के रूप में पेश करता है। आप सीखेंगे कि किसी भी सोच को आठ बुनियादी हिस्सों—जैसे उद्देश्य, सबूत, मान्यताएं और नतीजे—में कैसे बांटा जाए और उन्हें स्पष्टता, प्रासंगिकता व खुले मन की निष्पक्षता से कैसे परखा जाए।',
      readingGuides: [
        {
          citation: 'Lau, J. Y. F. (2011). An Introduction to Critical Thinking and Creativity (pp. 1–28).',
          simpleTakeaway:
            'Lau busts the myth that critical thinking kills imagination. Just as an architect needs both bold sketches and sound engineering so a roof does not collapse, good thinkers combine creativity to generate fresh options with critical reflection to check which ones actually hold up in practice.',
          deepInsight:
            'Lau integrates normative critical thinking with metacognitive self-regulation and cognitive psychology, showing how deliberate reflection monitors automatic System 1 heuristics. Rather than stifling imagination, structured analytical constraints scaffold divergent problem-solving by clarifying goals, testing hidden assumptions, and filtering weak hypotheses early.',
          simpleTakeawayHi:
            'Lau इस भ्रम को तोड़ते हैं कि critical thinking कल्पना को मार देती है। जैसे किसी architect को नए डिजाइन के साथ-साथ मजबूत engineering भी चाहिए ताकि छत न गिरे, वैसे ही अच्छे विचारक नए विकल्प खोजने वाली creativity और उन्हें जमीन पर परखने वाले critical reflection को एक साथ लेकर चलते हैं।',
          deepInsightHi:
            'Lau normative critical thinking को metacognitive self-regulation और cognitive psychology से जोड़ते हैं, और दिखाते हैं कि सोच-समझकर किया गया चिंतन तेज System 1 आदतों की निगरानी कैसे करता है। कल्पना को दबाने के बजाय व्यवस्थित विश्लेषणात्मक नियम लक्ष्य स्पष्ट करके, छिपी मान्यताओं को जांचकर और कमजोर अनुमानों को समय रहते छांटकर समस्या-समाधान को मजबूत सहारा देते हैं।',
        },
        {
          citation: 'Paul, R., & Elder, L. (2021). Critical Thinking: Tools for Taking Charge (pp. 85–125).',
          simpleTakeaway:
            'Paul and Elder offer a practical checklist for inspecting any argument or personal decision. Every time we reason, eight parts are in motion—our goal, question, facts, assumptions, concepts, inferences, point of view, and consequences—and we can audit them using universal standards like clarity, fairness, and depth.',
          deepInsight:
            'The Paul–Elder framework operationalizes reasoning through the triad of Elements of Thought, Universal Intellectual Standards, and Intellectual Virtues (humility, courage, empathy, perseverance). It diagnoses how egocentric and sociocentric biases systematically distort inferences by concealing unstated assumptions, framing, and overlooked implications in everyday judgment.',
          simpleTakeawayHi:
            'Paul और Elder किसी भी तर्क या निजी फैसले को जांचने की एक व्यावहारिक जांच-सूची देते हैं। जब भी हम सोचते हैं, आठ हिस्से एक साथ चलते हैं—हमारा उद्देश्य, सवाल, तथ्य, मान्यताएं, अवधारणाएं, निष्कर्ष, नजरिया और परिणाम—और हम इन्हें स्पष्टता, निष्पक्षता और गहराई जैसे सार्वभौमिक मानकों से परख सकते हैं।',
          deepInsightHi:
            'Paul–Elder ढांचा तर्क को तीन स्तंभों—Elements of Thought, Universal Intellectual Standards और Intellectual Virtues (विनम्रता, साहस, सहानुभूति, धैर्य)—के जरिए लागू करता है। यह स्पष्ट करता है कि स्वार्थी (egocentric) और समूह-केंद्रित (sociocentric) पूर्वाग्रह रोज के फैसलों में छिपी मान्यताओं, नजरिए और अनदेखे परिणामों को ढककर निष्कर्षों को कैसे विकृत करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Joe Y. F. Lau (2011): Critical Thinking, Metacognition & Alliance With Creativity',
          tier: 'Basic',
          simpleBasicsHi:
            'Joe Y. F. Lau बताते हैं कि critical thinking का मतलब कड़वाहट या हर बात काटना नहीं, बल्कि साफ और तार्किक ढंग से सोचना और अपनी ही सोच पर नजर रखना (metacognition) है। जैसे एक अच्छा चित्रकार सिर्फ नियमों के भरोसे बेजान नकल नहीं बनाता और न ही बिना अनुपात सोचे रंग फेंकता है, वैसे ही creativity और critical evaluation एक साथ मिलकर बेहतर हल निकालते हैं।',
          simpleDeepHi:
            'Lau रट्टा मारने को विचारशीलता से अलग करते हैं और छह मुख्य कौशल गिनाते हैं: विचारों के तार्किक जोड़ समझना, विरोधाभास पकड़ना, क्रमबद्ध समस्या सुलझाना, प्रासंगिकता पहचानना, अपने विश्वासों पर खुद सवाल उठाना और उन्हें सुसंगत रूप से व्यवस्थित करना। उनके अनुसार अच्छी तार्किक सोच कल्पना की दुश्मन नहीं बल्कि उसका दिशा-निर्देशक सहारा है।',
          layer1_whatIsIt:
            'In *An Introduction to Critical Thinking and Creativity* (`2011, pp. 1–28`), philosopher **Joe Y. F. Lau** defines **critical thinking** clearly as **thinking clearly and rationally**—following precise logical links between ideas, checking hidden assumptions systematically, evaluating evidence charitably without prejudice, and turning **metacognitive scrutiny** onto *one’s own* biases! Crucially, Lau rejects the tired cliché pitting dull `"critical logic"` against `"free creativity"`: genuine breakthroughs require **both generating novel ideas (`Creativity`) AND rigorously testing/refining them (`Critical Thinking`)**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine two disastrous painters working apart: Painter A blindly follows rigid technical rules (`pure mechanical logic without a spark of fresh imagination`), producing cold copies; Painter B splashes neon paint wildly without ever stepping back to check perspective, color balance, or structural craft (`untested "creativity" turning messy`). **Lau (2011)** proves **Creativity without Critical Judgment fails quality, while Critical Thinking without Creativity merely audits old ideas!** Furthermore, Lau separates **criticality from mean cynicism**: mocking every thesis recklessly isn’t critical thinking—improving clarity and truth is!',
          layer3_deepMechanism:
            'Unpack **Lau’s four defining competencies (`2011, pp. 1–28`)**:\n**(1) Six Core Diagnostic Skills:** *(i)* Understanding logical connections clearly; *(ii)* Detecting inconsistencies/systematic mistakes; *(iii)* Solving structured problems coherently; *(iv)* Identifying relevance & importance (`avoiding trivial clutter`); *(v)* Constructing/evaluating sound justifications; *(vi)* Reflecting rationally on one’s own core values (**Metacognition**).\n**(2) Separating Knowledge From Critical Capacity:** Possessing vast memorized trivia (`like an encyclopedia or raw search database`) is **NOT** critical thinking—critical thinking is a *domain-general skill* governing how effectively you audit and reorganize facts!\n**(3) Creativity as Controlled Rule-Breaking + Synthesis:** Divergent exploration paired continuously with convergent critical filtering (`evaluating originality + practical truth`).',
          layer4_dialecticalObjections:
            'Disciplinarists (`citing John McPeck`) sometimes challenge `"general critical thinking courses"`, arguing you can’t critique quantum mechanics or Mughal taxation **without deep specialist domain knowledge first**! **Lau (2011)** answers charitably: domain facts are certainly indispensable when judging concrete physics—yet **formal consistency checking, spotting equivocation, and auditing assumptions transfer universally across disciplines (`boosting expert judgment everywhere!`)**.',
          layer5_expertFrontierAndTrap:
            '**Reading Nuance (`Lau 2011`):** NEVER describe critical thinking in Lau as **"always arguing angrily to win"** or **"rejecting imagination"**! Lau emphasizes **fairness, constructive truth-seeking, metacognitive self-audit, and active synergy with creativity**.',
          primarySource: 'Joe Y. F. Lau (2011), An Introduction to Critical Thinking and Creativity: Think More, Think Better, pp. 1–28',
          recallAnchor: '**Lau (2011):** Critical thinking = clear, rational, metacognitive reflection (`never mean cynicism`); **Creativity + Critical Evaluation** act as twin partners, distinct from mere fact-memorization.',
        },
        {
          id: 'u1_c2',
          name: 'Paul & Elder (2021, pp. 85–125): The Eight Elements of Thought',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Richard Paul और Linda Elder समझाते हैं कि जब भी इंसान कुछ सोचता है—चाहे परीक्षा पर बहस हो या जीवन का बड़ा फैसला—उसकी सोच में आठ हिस्से (Elements of Thought) काम कर रहे होते हैं: Purpose, Question at Issue, Information, Interpretation/Inference, Concepts, Assumptions, Implications और Point of View। सिर्फ ’तुम गलत हो’ चिल्लाने के बजाय इन आठ हिस्सों को खोलकर देखना समस्या की असली जड़ पकड़वा देता है।',
          simpleDeepHi:
            'यह आठ-पहियों वाला ढांचा किसी तर्क की गुणवत्ता नहीं बल्कि उसकी संरचना (anatomy) दिखाता है—यह हमेशा मौजूद रहता है, चाहे सोच अच्छी हो या बुरी। जब हम किसी बहस में सामने वाले के Concepts, उसके चुने हुए Information और उसकी अनकही Assumptions को अलग करके देखते हैं, तो टकराव की असली वजह साफ दिखाई देने लगती है।',
          layer1_whatIsIt:
            'In Chapter 5 (`pp. 85–125`) of *Critical Thinking: Tools for Taking Charge of Your Learning and Your Life* (4th ed., 2021), **Richard Paul and Linda Elder** decompose **every act of human thinking** into an interactive wheel of **Eight Universal Elements of Thought**: whenever humans reason about *anything*—science, friendships, law, or morality—we inevitably operate with a **Purpose**, an articulated **Question**, **Information**, **Inferences**, **Concepts**, **Assumptions**, **Implications**, and a **Point of View**!',
          layer2_whyItMattersAndAnalogy:
            'Think of looking under the hood of an engine (`Paul & Elder’s "Elements Wheel"`): if a friend insists angrily *"College exams are total scams!"*, novice critics shout back vaguely *"No they aren’t!"* By popping open the **8 Elements**, you calmly check every part separately: What is their **Purpose** (`reforming rote memory or defending laziness?`), what exact **Question** are they answering, what selective **Information** (`bad exams`) did they rely upon, what unspoken **Assumption** (`"no imperfect measurement holds any educational value"`) silently runs underneath, and what **Implications** follow if exams vanish tomorrow?',
          layer3_deepMechanism:
            'Master **all Eight Elements verbatim (`Paul & Elder 2021, pp. 85–105`)**:\n  1. **Purpose:** Goal/objective animating the reasoning.\n  2. **Question at Issue:** Precise problem being settled.\n  3. **Information:** Data, facts, experiences cited.\n  4. **Interpretation & Inference:** Active conclusions drawn from that information.\n  5. **Concepts:** Organizing theories, laws, axioms, definitions guiding interpretation.\n  6. **Assumptions:** Unstated presuppositions taken cleanly for granted (`frequently hidden subconsciously!`).\n  7. **Implications & Consequences:** Downstream results logically entailed *if* one acts on this reasoning.\n  8. **Point of View:** Frame of reference (`cultural/disciplinary lens`) shaping attention.',
          layer4_dialecticalObjections:
            'Notice a sneaky pitfall: students sometimes treat the **8 Elements** like a mechanical grocery checklist (`writing empty one-word bullets: "Purpose: write essay"` without probing tension)! **Paul & Elder** emphasize these 8 parts work **interdependently (`changing your Point of View immediately alters which Information you notice and which Assumptions seem obvious!`)**, demanding critical probing *into* each element via **Universal Intellectual Standards**.',
          layer5_expertFrontierAndTrap:
            '**Precision Drill (`Elements vs. Standards`):** Never confuse **Elements of Thought (`the 8 descriptive parts present in ALL thinking—good OR bad!`)** with **Intellectual Standards (`the 9 evaluative criteria judging whether thinking is good vs. sloppy!`)**! Even biased conspiracy theories possess all 8 Elements (`Purpose, Assumptions, Point of View...`); they simply fail **Standards** (`Accuracy, Relevance, Breadth, Logic`)!',
          primarySource: 'Richard Paul & Linda Elder (2021), Critical Thinking, 4th ed., pp. 85–125',
          recallAnchor: '**8 Elements (`Paul & Elder`):** `Purpose, Question, Info, Inference, Concepts, Assumptions, Implications, Point of View` — descriptive anatomy present in **ALL** reasoning.',
        },
        {
          id: 'u1_c3',
          name: 'Universal Intellectual Standards & Intellectual Virtues (Paul & Elder 2021)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'सोच के आठ हिस्सों की गुणवत्ता परखने के लिए Paul और Elder नौ Universal Intellectual Standards देते हैं, जिनमें सबसे पहला दरवाजा Clarity है—क्योंकि अगर बात साफ ही नहीं है, तो यह पता ही नहीं चल सकता कि वह सच है या नहीं। साथ ही Precision, Accuracy और Relevance अलग हैं: कोई बात बहुत सटीक आंकड़ों वाली (Precise) होकर भी तथ्य से गलत (Inaccurate) या मुद्दे से भटकी (Irrelevant) हो सकती है।',
          simpleDeepHi:
            'अच्छी सोच के लिए Depth (ऊपरी लक्षणों के बजाय जड़ की जटिलता देखना) और Breadth (विरोधी नजरियों को भी जगह देना) जरूरी है। लेकिन Paul और Elder चेतावनी देते हैं कि सिर्फ चालाकी काफी नहीं: ’Weak-Sense’ आलोचना सिर्फ दूसरों को हराने के लिए कौशल चलाती है, जबकि ’Strong-Sense’ चिंतक अपने खुद के पूर्वाग्रहों पर लागू करने के लिए Humility, Courage, Empathy और Integrity जैसे गुण अपनाता है।',
          layer1_whatIsIt:
            'Having dissected the 8 Elements of reasoning, **Paul & Elder (2021, pp. 105–125)** apply **Nine Universal Intellectual Standards** (`Clarity, Accuracy, Precision, Relevance, Depth, Breadth, Logic, Significance, Fairness`) to audit quality across every Element—pairing analytical technique with essential **Intellectual Virtues (`Humility, Courage, Empathy, Integrity, Perseverance, Autonomy`)** preventing smart thinkers from turning into ruthless *"sophists"* (`clever manipulators winning bad causes`)!',
          layer2_whyItMattersAndAnalogy:
            'Check how swiftly **Precision ≠ Accuracy ≠ Relevance** catch real blunders! Suppose someone testifies: *"A giant heavy meteor weighed 9,412.638 kilograms when Napoleon defeated Britain at Waterloo!"* Wait—the measurement looks super **Precise** (`three decimal digits!`), yet utterly **Inaccurate** (`false history — Napoleon lost, and no meteor struck!`). Or suppose someone says accurately *"Our professor owns a green umbrella (`Clarity + Accuracy`), therefore raise tuition 40%!"* Totally true fact—yet zero **Relevance** to tuition! Meanwhile **Breadth** checks *"did we ignore opposing viewpoints?"* and **Depth** checks *"did we address root systemic causes vs. superficial symptoms?"*',
          layer3_deepMechanism:
            'Master **both evaluative safeguards (`Paul & Elder pp. 105–125`)**:\n**(1) Key Intellectual Standards Contrasts:**\n  - *Clarity* (`gateway standard — unclear prose can’t even be checked for truth!`) vs. *Precision* (`specific detail level needed`).\n  - *Accuracy* (`free from factual error`) vs. *Relevance* (`bears directly on the Question at Issue`).\n  - *Depth* (`grappling with underlying complexity rather than bumper-sticker slogans`) vs. *Breadth* (`incorporating rival Points of View fairly`).\n  - *Logic* (`parts cohere without contradiction`) & *Fairness* (`justifying neutrally without self-serving bias`).\n**(2) Strong-Sense vs. Weak-Sense Critical Thinking (`Intellectual Virtues`):** **Weak-sense** critical thinkers use logic purely aggressively as courtroom weapons to smash enemies while shielding their own tribal beliefs! **Strong-sense** critical thinkers exercise **Intellectual Humility** (`recognizing limits of one’s own knowledge`), **Intellectual Empathy** (`reconstructing opposing standpoints in their strongest fair form`), and **Intellectual Integrity** (`applying identical high proof bars to *oneself* as to rivals!`).',
          layer4_dialecticalObjections:
            'Moral relativists sometimes protest calling these `"Universal"` Intellectual Standards (`asking "isn’t Logic or Fairness just a Western bias?"`). **Paul & Elder (2021)** refute this effortlessly: **even arguing *"Western standards aren’t fair or clear"* appeals directly to *Fairness, Clarity, and Logic* inside its own protest!** No coherent rational dialogue anywhere operates cleanly while praising vagueness, falsehood, incoherence, or irrelevance.',
          layer5_expertFrontierAndTrap:
            '**Critical Standard Distinction (`Weak-Sense vs. Strong-Sense`):** Exam essays love testing **Paul & Elder’s Weak-Sense vs. Strong-Sense contrast**! Merely mastering technical fallacy names without **Intellectual Humility, Empathy, and Integrity** leaves you trapped in **Weak-Sense egocentric sophistry**—never authentic Strong-Sense Critical Thinking!',
          primarySource: 'Richard Paul & Linda Elder (2021), pp. 105–125',
          recallAnchor: '**Standards (`GATE = Clarity`):** Accuracy ≠ Precision ≠ Relevance; **Breadth** (`rival views`) vs. **Depth** (`root complexity`); **Strong-Sense** adds *Humility, Empathy, Integrity*.',
        },
        {
          id: 'u1_c4',
          name: 'Surgical Triad: Distinguishing Assumptions, Inferences & Implications (SBC 3 Practical Core)',
          tier: 'Expert',
          simpleBasicsHi:
            'अक्सर लोग तीन अलग शब्दों को एक मान लेते हैं: Information (जो सामने दिखा), Assumption (जो बिना जांचे पहले ही मान लिया गया), Inference (जो दिमाग ने छलांग लगाकर नतीजा निकाला) और Implication (उस नतीजे से आगे क्या निकलेगा)। जैसे रात की गली में टूटी खिड़की के पास हाथ में लोहे की छड़ लिए किसी आदमी को देखकर आपका दिमाग तुरंत Inference निकालता है कि ’वह चोरी कर रहा है’—जबकि आपने चुपचाप यह Assumption बना लिया कि वह दुकान का मालिक या पहरेदार नहीं है।',
          simpleDeepHi:
            'इनकी दिशा समझना बेहद जरूरी है: Assumptions हमेशा तर्क के नीचे या पहले छिपी हुई आधारशिला होती हैं, उन्हीं और सबूत के आधार पर दिमाग Inference नाम का कदम उठाता है, और उस निष्कर्ष या दावे से आगे जो परिणाम निकलते हैं वे Implications कहलाते हैं। सीधी पहचान यह है: इंसान हमेशा infer करता है, जबकि दावे या स्थितियां आगे की बातें imply करती हैं।',
          layer1_whatIsIt:
            'One of SBC 3’s highest-value diagnostic skills (`Practical Sessions 4–5` + **Paul & Elder pp. 95–120**) is tearing apart three everyday terms students routinely mash together blindly: **(1) Assumptions** (`background beliefs taken for granted *BEFORE/BENEATH* a leap`), **(2) Inferences** (`active cognitive *steps/conclusions* drawn cleanly by the thinker from cues`), and **(3) Implications** (`logical/practical *consequences* flowing *FORWARD* from an utterance/claim regardless of whether the speaker noticed them!`).',
          layer2_whyItMattersAndAnalogy:
            'Run this famous real-world crystal-clear vignette (**Paul & Elder**): A man walks down an unlit midnight alley wearing a torn black trench coat carrying a crowbar toward a broken jewelry-store window—and you think immediately: *"Whoa—that guy is breaking in to rob the shop (`**INFERENCE**`)!"* What silent background premise drove your snap inference? **Unstated Assumption (`"People near broken shops with crowbars at midnight are burglars — NOT the shop’s poor owner arriving after an accidental truck crash!"`)**. Now suppose you loudly call armed SWAT claiming *"Shoot that thief!"* What **IMPLICATION** follows forward from treating an innocent panicked shopkeeper as a burglar (`endangering an innocent neighbor’s life!`)?!',
          layer3_deepMechanism:
            'Anchor **direction and conscious status** across the triad:\n- **Situational Fact / Cue (`Information`):** Bare observable event (*"Man standing near smashed window holding crowbar"*).\n- **Assumption (`Upstream Hidden Base`):** Presupposition accepted silently *without verification* (`frequently operating below conscious scrutiny — e.g. cultural bias: "Midnight coat = robber"`).\n- **Inference (`Mental Act / Step`):** Active interpretive leap performed by the mind moving from observable cue + assumption → conclusion (`Note: humans *infer*; facts/statements *imply*!` — **never write "The data inferred X"**!).\n- **Implication (`Downstream Consequence`):** What **logically or causally follows** from the claim/decision *ahead* (`Note: speakers imply indirectly OR statements entail logical implications whether speaker intends them or not!`).',
          layer4_dialecticalObjections:
            'Wait: why do people constantly argue over whether *"the speaker really implied that!"* Because **Implicit Consequence (`Logical Implication`)** belongs strictly to what propositions entail (`"All humans need water"` implies `"I need water"` objectively), whereas pragmatic **conversational implication** requires testing context charitably rather than mind-reading malicious motives!',
          layer5_expertFrontierAndTrap:
            '**Grammar–Logic Exam Trap (`Infer vs. Imply`):** Never confuse **"Imply"** (`statements/speakers send or entail downstream consequences`) with **"Infer"** (`listeners/minds actively draw conclusions from cues`)! Saying *"The statistics inferred poverty rose"* marks an instant logical error—**people infer; data/claims imply (`or indicate`)**!',
          primarySource: 'Paul & Elder (2021), pp. 95–120; SBC 3 Unit 1 Practical Syllabus',
          recallAnchor: '**Upstream → Step → Downstream:** **Assumption** (`unverified foundation`) + Cue → **Inference** (`mind’s conclusion leap`) → **Implication** (`downstream consequence`). *Minds infer; claims imply!*',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Joe Y. F. Lau’s Argument for Critical–Creative Integration Over Isolated Trivia',
          proponent: 'Joe Y. F. Lau (2011)',
          sourceWork: 'An Introduction to Critical Thinking and Creativity, pp. 1–28',
          premises: [
            'P1 (Non-Equivalence of Trivia): Possessing vast factual memory (`like encyclopedic recall`) supplies raw materials yet fails to safeguard against logical incoherence, overlooked assumptions, or bias.',
            'P2 (Necessity of Creative Ideation): Pure critical filtering without imaginative hypothesis-generation (`creativity`) never creates new explanations, scientific breakthroughs, or moral reforms.',
            'P3 (Necessity of Critical Auditing): Divergent creative brainstorming unguided by clarity, empirical checking, and consistency produces chaotic fantasy rather than lasting truth or practical utility.',
          ],
          bridgeRule:
            'Genuine intellectual mastery requires coupling generative exploration (**creativity**) continuously with rigorous logical–metacognitive auditing (**critical thinking**).',
          conclusion:
            'Therefore, education and abstract thought must cultivate **Critical Thinking and Creativity** together (`combining fair open reflection with self-auditing metacognition`), opposing dry rote memory and mean cynicism.',
          classicObjection:
            'Specialist scholars (`McPeck`) maintain general critical thinking doesn’t exist separately outside specific subject expertise (`physics vs. poetry criticism`).',
          counterReply:
            'Lau affirms concrete subject facts remain necessary, yet proves cross-disciplinary **consistency auditing, relevance checking, and bias metacognition** transfer fruitfully across all professions.',
          simpleSummaryHi:
            'Joe Y. F. Lau का तर्क है कि ढेर सारे तथ्य रट लेना (`encyclopedic trivia`) हमें तार्किक गलतियों से नहीं बचाता, इसलिए असली बौद्धिक विकास के लिए **Creativity** और **Critical Thinking** का साथ होना ज़रूरी है। बिना क्रिएटिविटी के केवल आलोचना करने से नए विचार नहीं आते, और बिना तार्किक जांच के क्रिएटिविटी सिर्फ बिखरी कल्पना बनकर रह जाती है—इसलिए दोनों को `metacognition` के साथ जोड़कर सीखना चाहिए। कुछ विद्वान (`McPeck`) कहते हैं कि सामान्य critical thinking जैसी कोई चीज़ विषय के बाहर नहीं होती, जिस पर Lau जवाब देते हैं कि विषय का ज्ञान ज़रूरी होते हुए भी संगति जांचना (`consistency auditing`) और bias पकड़ना हर क्षेत्र में काम आता है।',
        },
        {
          id: 'u1_a2',
          title: 'Paul & Elder’s Strong-Sense Critique Against Sophistic Weak-Sense Critical Thinking',
          proponent: 'Richard Paul & Linda Elder (2021)',
          sourceWork: 'Critical Thinking: Tools for Taking Charge, 4th ed., pp. 85–125',
          premises: [
            'P1 (Technical Proficiency Insufficient): Skills in rhetoric, fallacy identification, and Elements analysis can be deployed purely selfishly to defend tribal ego and defeat rivals unfairly (**Weak-Sense Critical Thinking**).',
            'P2 (Egocentric Blindness): Unless regulated by **Universal Intellectual Standards** (`Clarity, Accuracy, Breadth, Logic, Fairness`) applied symmetrically to one’s *own* convictions, bright minds simply rationalize personal prejudices more cleverly.',
            'P3 (Virtue Anchoring): Authentic inquiry requires cultivating **Intellectual Humility, Empathy, and Integrity** alongside analytical technique.',
          ],
          bridgeRule:
            'Reasoning disconnected from symmetrical fairness and self-criticism corrupts intelligence into sophistic manipulation rather than truth-seeking.',
          conclusion:
            'Therefore, genuine **Strong-Sense Critical Thinking** integrates analytical mastery (`8 Elements + 9 Standards`) with disciplined **Intellectual Virtues**.',
          classicObjection:
            'Pragmatic debaters insist adversarial advocacy ("defending one’s assigned side fiercely regardless of merit") improves public debate without needing personal intellectual humility.',
          counterReply:
            'Paul & Elder show adversarial sophistry wins applause while leaving participants blind to their own biased **Assumptions** and **Points of View**, whereas **Intellectual Empathy** (`understanding rivals better than they expect`) sharpens truth for everyone.',
          simpleSummaryHi:
            'Paul और Elder का कहना है कि केवल तर्कशास्त्र और fallacies के नियम जानना (`8 Elements + 9 Standards`) काफी नहीं है, क्योंकि चालाक लोग इनका इस्तेमाल सिर्फ अपने स्वार्थ और पूर्वाग्रहों को बचाने (`Weak-Sense`) के लिए कर सकते हैं। जब तक हम **Universal Intellectual Standards** को खुद पर भी बराबर लागू न करें और **Intellectual Humility, Empathy और Integrity** जैसे गुण न अपनाएं, तब तक चिंतन केवल वाक्पटुता (`sophistry`) बना रहता है। जो लोग कहते हैं कि बहस में बस अपना पक्ष दमदार रखना काफी है, उन्हें जवाब मिलता है कि ऐसी कट्टर वकालत से लोग अपने ही अंधे `Assumptions` को कभी नहीं देख पाते।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Metacognition in Critical Thinking',
          tradition: 'Philosophical Pedagogy (Joe Lau 2011)',
          literalMeaning: 'Higher-order thinking that critically monitors one’s own thinking.',
          technicalMeaning: 'Turning clarity, relevance, and bias-detection standards inward upon one’s own reasoning habits (`checking hidden assumptions and self-serving errors rather than solely attacking rivals`).',
          simpleMeaningHi:
            'अपनी ही सोच पर बाहर से नज़र रखकर उसकी स्पष्टता, प्रासंगिकता और छिपे पक्षपात (`biases`) को जांचना `Metacognition` कहलाता है—यह रट्टू तोता बनने (`passive memorization`) से बिल्कुल उलट है।',
          contrastTerm: 'Passive Fact-Memorization',
          sourceAnchor: 'Joe Y. F. Lau (2011), pp. 1–28',
        },
        {
          term: 'Strong-Sense vs. Weak-Sense Critical Thinking',
          tradition: 'Critical Pedagogy (Paul & Elder 2021)',
          literalMeaning: 'Truth-seeking virtuous reflection versus egocentric rhetorical weaponization.',
          technicalMeaning: 'Weak-sense applies logical tools solely asymmetrically to score debate points against others; Strong-sense demands symmetrical **Intellectual Humility, Empathy, and Integrity** auditing one’s own beliefs equally.',
          simpleMeaningHi:
            '`Weak-Sense` चिंतक तर्क का इस्तेमाल केवल दूसरों को हराने के लिए करते हैं, जबकि `Strong-Sense Critical Thinking` का मतलब `Intellectual Humility, Empathy और Integrity` के साथ अपने ही विचारों की निष्पक्ष जांच करना है।',
          contrastTerm: 'Sophistic Eristic Debate',
          sourceAnchor: 'Paul & Elder (2021), pp. 105–125',
        },
        {
          term: 'Assumptions vs. Inferences vs. Implications',
          tradition: 'Elements of Thought (Paul & Elder 2021)',
          literalMeaning: 'Upstream taken-for-granted basis, mental conclusion step, downstream entailments.',
          technicalMeaning: 'Assumptions sit unexamined *behind* thought; Inferences are active *conclusions* minds draw from cues (`minds infer!`); Implications are logical/practical *consequences* flowing from claims (`statements imply!`).',
          simpleMeaningHi:
            '`Assumption` वह अनदेखी पृष्ठभूमि है जिसे हम पहले से मान लेते हैं, `Inference` वह नतीजा है जो इंसान का दिमाग सबूत से निकालता है (`minds infer!`), और `Implication` वह परिणाम है जो बात से आगे निकलता है (`statements imply!`)।',
          contrastTerm: 'Direct Observable Information',
          sourceAnchor: 'Paul & Elder (2021), pp. 85–115',
        },
        {
          term: 'Accuracy vs. Precision vs. Relevance',
          tradition: 'Universal Intellectual Standards (Paul & Elder 2021)',
          literalMeaning: 'Truthfulness versus granularity versus pertinence to the question at hand.',
          technicalMeaning: 'An absurd claim can be numerically ultra-detailed (`precise`) yet factually false (`inaccurate`), or 100% factually true (`accurate`) yet wholly unrelated (`irrelevant`) to settling the Question at Issue.',
          simpleMeaningHi:
            'कोई बात बेहद बारीक (`Precise`) होने के बावजूद सच (`Accurate`) से कोसों दूर हो सकती है, या 100% सच होने पर भी मुद्दे से कटी हुई (`Irrelevant`) हो सकती है—और इन सबसे पहले `Clarity` यानी बात का साफ समझ आना ज़रूरी है।',
          contrastTerm: 'Clarity (Gateway Standard)',
          sourceAnchor: 'Paul & Elder (2021), pp. 105–115',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: ARGUMENTS, TYPES, TECHNIQUES, AND FALLACIES
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Arguments, Types, Techniques, and Fallacies',
      whatThisUnitCovers:
        'Equips learners with structural analytical evaluation and dialogical dialectic through **Anand Vaidya & A. Erickson (2011)** (*Logic and Critical Reasoning*, pp. 6–43: *Identifying, Diagramming, Three-Stage Appraisal*), **Ronald E. Riggio (2017)** (*"Socratic Method"*), and **Peter Wyss (2014)** (*"Socratic Method: Aporeia, Elenchus, and Dialectics"* on *Euthyphro*, *Meno*, *Republic*).',
      simpleIntro:
        'When two people trade paragraphs in an editorial or online debate, it is easy to lose track of which sentence is supposed to prove which. One clean trick is to draw an argument map—like sketching a quick family tree showing which reasons hold up the main claim together and which offer independent support. In this unit, you will practice diagramming real arguments, running a systematic three-stage check on their strength, and using Socrates’ famous questioning style to uncover contradictions and reach deeper clarity.',
      simpleIntroHi:
        'जब दो लोग किसी लेख या ऑनलाइन बहस में लंबे-लंबे पैराग्राफ लिखते हैं, तो यह पकड़ना मुश्किल हो जाता है कि कौन-सा वाक्य किसे साबित करने के लिए कहा गया है। इसका आसान तरीका है argument map बनाना—जैसे एक छोटा नक्शा खींचकर दिखाना कि कौन से कारण मिलकर मुख्य दावे को संभाल रहे हैं और कौन से अलग से सहारा दे रहे हैं। इस unit में आप असली तर्कों के नक्शे बनाना, तीन चरणों में उनकी मजबूती जांचना और सुकरात के सवाल पूछने वाले ढंग से छिपे विरोधाभास बाहर लाना सीखेंगे।',
      readingGuides: [
        {
          citation: 'Vaidya & Erickson (2011), Riggio (2017), Wyss (2014) & Unit 1 Practical Header.',
          simpleTakeaway:
            'Vaidya and Erickson teach you to draw clean diagrams of arguments and judge them in three clear steps—check the structure, check if the premises are true, and check for hidden traps. Riggio and Wyss show how Socrates used friendly, persistent questions to help people discover contradictions in their own beliefs.',
          deepInsight:
            'Combining Vaidya and Erickson’s formal argument-mapping (convergent versus linked support) and three-stage appraisal (acceptability, relevance, sufficiency) with the Socratic elenchus bridges modern informal logic with Plato’s dialectical method. Rather than winning debates through rhetoric, questioning exposes contradictions and induces productive perplexity (aporia).',
          simpleTakeawayHi:
            'Vaidya और Erickson आपको तर्कों के साफ नक्शे बनाना और तीन कदमों में उन्हें परखना सिखाते हैं—संरचना जांचो, देखो कि बातें सच हैं या नहीं, और छिपे फंदे पकड़ो। Riggio और Wyss दिखाते हैं कि सुकरात दोस्ताना लेकिन लगातार सवाल पूछकर लोगों को खुद अपने विश्वासों के भीतर छिपे टकराव पहचानने में कैसे मदद करते थे।',
          deepInsightHi:
            'Vaidya और Erickson के औपचारिक argument-mapping (convergent बनाम linked सहारा) और तीन-चरणीय मूल्यांकन (acceptability, relevance, sufficiency) को Socratic elenchus के साथ जोड़ना आधुनिक informal logic को प्लेटो की द्वंद्वात्मक पद्धति से मिलाता है। भाषणबाजी से जीतने के बजाय सवाल पूछना विरोधाभासों को उजागर करके सार्थक उलझन (aporia) जगाता है।',
        },
        {
          citation: 'Unit 1 Practice 1: Understand the Logical Connections Between Ideas.',
          simpleTakeaway:
            'Here you practice spotting whether idea B actually follows from idea A, or merely sits next to it in the same paragraph. Seeing the invisible glue between sentences stops clever transitions from disguising weak logic.',
          deepInsight:
            'Parsing inferential structure trains sensitivity to entailment, probabilistic support, and rhetorical non-sequiturs beneath surface prose cohesion.',
          simpleTakeawayHi:
            'यहां आप यह पकड़ने का अभ्यास करते हैं कि क्या विचार B सचमुच विचार A से निकलता है, या बस एक ही पैराग्राफ में बगल में रखा हुआ है। वाक्यों के बीच का अदृश्य जोड़ देखने से चालाक शब्दों के पीछे छिपा कमजोर तर्क साफ दिख जाता है।',
          deepInsightHi:
            'अनुमान की संरचना का विश्लेषण करना सतही भाषाई जुड़ाव के नीचे छिपे entailment, संभाव्य सहारे और वाक्पटु non-sequiturs के प्रति संवेदनशीलता विकसित करता है।',
        },
        {
          citation: 'Unit 1 Practice 2: Formulate Ideas Succinctly and Precisely.',
          simpleTakeaway:
            'Rambling sentences often hide fuzzy thinking. In this exercise, you boil sprawling paragraphs down to crisp, clear claims so everyone can see exactly what is being argued and test it fairly.',
          deepInsight:
            'Distilling natural-language discourse into canonical premise–conclusion form enforces semantic precision and eliminates protective vagueness.',
          simpleTakeawayHi:
            'बिखरे और लंबे वाक्य अक्सर धुंधली सोच को छिपा लेते हैं। इस अभ्यास में आप लंबे पैराग्राफ को छोटे, स्पष्ट दावों में निचोड़ते हैं ताकि हर कोई साफ देख सके कि क्या तर्क दिया जा रहा है और उसे निष्पक्षता से परख सके।',
          deepInsightHi:
            'प्राकृतिक भाषा के संवाद को मानक premise–conclusion रूप में ढालना अर्थगत सटीकता लाता है और बचाव करने वाली अस्पष्टता को हटाता है।',
        },
        {
          citation: 'Unit 1 Practice 3: Identify, Construct, and Evaluate Arguments.',
          simpleTakeaway:
            'Instead of only criticizing other people’s mistakes, you build strong arguments of your own from scratch and stress-test them for weak spots before presenting them.',
          deepInsight:
            'Alternating between argument construction and steel-manning critique cultivates balanced epistemic agency rather than purely adversarial skepticism.',
          simpleTakeawayHi:
            'सिर्फ दूसरों की गलतियां निकालने के बजाय यहां आप खुद नए मजबूत तर्क गढ़ते हैं और उन्हें सामने रखने से पहले खुद ही कमजोर कड़ियों के लिए परखते हैं।',
          deepInsightHi:
            'तर्क गढ़ने और विरोधी पक्ष के सबसे मजबूत रूप (steel-manning) की समीक्षा के बीच अभ्यास केवल विरोध के बजाय संतुलित ज्ञान-क्षमता विकसित करता है।',
        },
        {
          citation: 'Unit 1 Practice 4: Inferences and Assumptions.',
          simpleTakeaway:
            'Suppose you hear footsteps in the hall and think, my roommate is home. The footsteps are data; concluding your roommate is home is an inference; taking for granted that no burglar or neighbor is inside is an assumption. Separating these three prevents jumping to conclusions.',
          deepInsight:
            'Disentangling observed evidence, implicit enthymematic premises (assumptions), and inferential leaps exposes the hidden normative or empirical bridges on which everyday reasoning depends.',
          simpleTakeawayHi:
            'मान लीजिए आप हॉल में कदमों की आहट सुनकर सोचते हैं कि आपका रूममेट आ गया है। आहट सबूत है; रूममेट का अंदाजा inference है; और यह मान लेना कि कोई पड़ोसी या चोर अंदर नहीं है, assumption है। इन तीनों को अलग करने से जल्दबाजी में गलत नतीजे निकालने से बचाव होता है।',
          deepInsightHi:
            'देखे गए सबूतों, अनकही आधारभूत मान्यताओं और अनुमान की छलांग को अलग करने से वे छिपे व्यावहारिक या अनुभवजन्य पुल सामने आते हैं जिन पर रोज की सोच टिकी होती है।',
        },
        {
          citation: 'Unit 1 Practice 5: Implications.',
          simpleTakeaway:
            'Every belief brings follow-on consequences whether you notice them or not. Practicing implications trains you to ask, if I accept this rule here, what else am I committed to accepting tomorrow?',
          deepInsight:
            'Tracing logical and practical implications tests theoretical consistency via reductio-style stress tests across wider scenarios.',
          simpleTakeawayHi:
            'हर विश्वास अपने साथ आगे के नतीजे लाता है, चाहे आप उन पर ध्यान दें या न दें। Implications का अभ्यास आपको पूछना सिखाता है कि अगर मैं आज यह नियम मान लेता हूं, तो कल मुझे और क्या-क्या मानना पड़ेगा?',
          deepInsightHi:
            'तार्किक और व्यावहारिक परिणामों का पता लगाना व्यापक स्थितियों में reductio-style तनाव-परीक्षण के जरिए सैद्धांतिक सुसंगतता की जांच करता है।',
        },
        {
          citation: 'Exercises Unit 2 (15 hrs).',
          simpleTakeaway:
            'Unit 2’s fifteen-hour lab shifts from understanding single statements to unpacking full multi-step debates using diagrams, fallacy checks, Socratic dialogues, and real-world case studies.',
          deepInsight:
            'Structured laboratory exercises integrate visual argument mapping, dialectical questioning, and applied ethical/public-policy cases into unified analytical fluency.',
          simpleTakeawayHi:
            'Unit 2 की पंद्रह घंटे की प्रयोगशाला एकल वाक्यों को समझने से आगे बढ़कर नक्शों, fallacy जांच, Socratic संवाद और असली केस स्टडीज के जरिए पूरी बहसों को खोलती है।',
          deepInsightHi:
            'ये व्यवस्थित अभ्यास दृश्य तर्क-मानचित्रण, द्वंद्वात्मक प्रश्नोत्तरी और व्यावहारिक नीतिगत मामलों को एक साथ जोड़कर विश्लेषणात्मक प्रवाह तैयार करते हैं।',
        },
        {
          citation: 'Unit 2 Exercise 1: Identifying.',
          simpleTakeaway:
            'Before evaluating any claim, you first spot which sentences are actually giving reasons, which sentence is the main conclusion, and which lines are just background noise or side remarks.',
          deepInsight:
            'Distinguishing argumentative inference from mere explanation, illustration, or narrative description prevents misdiagnosing non-arguments.',
          simpleTakeawayHi:
            'किसी दावे को परखने से पहले आप यह पहचानते हैं कि कौन से वाक्य सचमुच कारण दे रहे हैं, कौन-सा वाक्य मुख्य निष्कर्ष है, और कौन सी पंक्तियां सिर्फ पृष्ठभूमि या इधर-उधर की टिप्पणी हैं।',
          deepInsightHi:
            'तार्किक अनुमान को केवल व्याख्या, उदाहरण या कथात्मक विवरण से अलग करना गैर-तर्कों को गलत ढंग से तर्क मानने की भूल से बचाता है।',
        },
        {
          citation: 'Unit 2 Exercise 2: Diagramming.',
          simpleTakeaway:
            'You draw numbered boxes and arrows for real passages—showing when two reasons depend on each other like legs of a stool versus when each gives separate support like backup ropes.',
          deepInsight:
            'Mapping linked versus convergent premise architectures reveals structural fragility: breaking one premise collapses a linked chain while leaving convergent branches intact.',
          simpleTakeawayHi:
            'आप असली गद्यांशों के लिए नंबर वाले बक्से और तीर बनाते हैं—यह दिखाते हुए कि कब दो कारण तिपाई के पैरों की तरह एक-दूसरे पर निर्भर हैं और कब वे अलग-अलग रस्सियों की तरह स्वतंत्र सहारा देते हैं।',
          deepInsightHi:
            'Linked बनाम convergent आधार-संरचनाओं का मानचित्रण ढांचागत नाजुकता दिखाता है: एक भी कड़ी टूटने से linked श्रृंखला गिर जाती है जबकि convergent शाखाएं बची रहती हैं।',
        },
        {
          citation: 'Unit 2 Exercise 3: Fallacious Argumentation.',
          simpleTakeaway:
            'Once an argument is sketched out on paper, faulty shortcuts stand out immediately—like circular loops, unfair caricatures of an opponent, or false either-or choices.',
          deepInsight:
            'Integrating fallacy diagnostics with argument maps demonstrates why fallacies are context-sensitive defects in relevance, acceptability, or sufficiency rather than mechanical magic words.',
          simpleTakeawayHi:
            'जब किसी तर्क का नक्शा कागज पर बन जाता है, तो उसके शॉर्टकट तुरंत दिखने लगते हैं—जैसे गोल-गोल घूमते तर्क, विरोधी की गलत तस्वीर बनाना, या झूठे दो-विकल्प पेश करना।',
          deepInsightHi:
            'Fallacy जांच को argument maps के साथ जोड़ने से स्पष्ट होता है कि fallacies कोई यांत्रिक शब्द नहीं बल्कि संदर्भ के अनुसार प्रासंगिकता, स्वीकार्यता या पर्याप्तता के दोष हैं।',
        },
        {
          citation: 'Unit 2 Exercise 4: Three-Stage Strategies.',
          simpleTakeaway:
            'You test arguments through three steady checkpoints: are the premises believable, do they actually connect to the conclusion, and are they strong enough together to settle the case?',
          deepInsight:
            'Applying the ARS criteria (Acceptability, Relevance, Sufficiency) separates truth-value assessment of premises from inferential-strength assessment, countering confirmation bias.',
          simpleTakeawayHi:
            'आप तर्कों को तीन स्थिर जांच-चौकियों से गुजारते हैं: क्या आधार-वाक्य भरोसेमंद हैं, क्या वे सचमुच निष्कर्ष से जुड़ते हैं, और क्या वे मिलकर बात साबित करने के लिए काफी हैं?',
          deepInsightHi:
            'ARS मानदंडों (Acceptability, Relevance, Sufficiency) को लागू करना आधार-वाक्यों की सच्चाई के आकलन को अनुमान की मजबूती के आकलन से अलग करके confirmation bias का मुकाबला करता है।',
        },
        {
          citation: 'Unit 2 Exercise 5: Socratic Method & Aporia in Euthyphro and Republic.',
          simpleTakeaway:
            'Reading Plato’s dialogues Euthyphro and Republic, you watch Socrates gently test bold claims about piety and justice until confident speakers reach aporia—an honest moment of puzzlement that clears space for real learning.',
          deepInsight:
            'Examining Socratic elenchus in Plato illustrates how destructive refutation serves a constructive maieutic aim: inducing aporia dismantles unexamined conventional dogma to motivate genuine inquiry.',
          simpleTakeawayHi:
            'प्लेटो के संवाद Euthyphro और Republic पढ़ते हुए आप देखते हैं कि सुकरात धर्म और न्याय के बड़े दावों को विनम्रता से कैसे परखते हैं, जब तक कि आत्मविश्वासी वक्ता aporia—यानी सीखने के लिए जगह बनाने वाली ईमानदार उलझन—तक न पहुंच जाएं।',
          deepInsightHi:
            'प्लेटो में Socratic elenchus की जांच दिखाती है कि खंडन की प्रक्रिया असल में रचनात्मक उद्देश्यों की सेवा करती है: aporia जगाकर बिना परखी पारंपरिक रूढ़ियों को तोड़ना ताकि सच्ची खोज शुरू हो सके।',
        },
        {
          citation: 'Unit 2 Exercise 6: Case Study Method.',
          simpleTakeaway:
            'Finally, you bring all your tools—standards, diagrams, three-stage checks, and Socratic questions—to bear on messy real-life dilemmas in law, media, or everyday life.',
          deepInsight:
            'Applied case analysis synthesizes analytic diagramming and dialectical inquiry under realistic ambiguity, demonstrating how critical thinking arbitrates contested empirical and normative stakes.',
          simpleTakeawayHi:
            'अंत में आप अपने सारे औजार—मानक, नक्शे, तीन-चरणीय जांच और सुकरात के सवाल—कानून, मीडिया या रोजमर्रा के उलझे हुए असली मामलों पर आजमाते हैं।',
          deepInsightHi:
            'व्यावहारिक केस विश्लेषण वास्तविक अस्पष्टता के बीच विश्लेषणात्मक मानचित्रण और द्वंद्वात्मक प्रश्नोत्तरी को मिलाकर दिखाता है कि critical thinking विवादित तथ्यात्मक और नैतिक दांवों को कैसे सुलझाती है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Vaidya & Erickson (2011): Identifying & Diagramming Linked vs. Convergent Arguments',
          tier: 'Basic',
          simpleBasicsHi:
            'Vaidya और Erickson तर्क को साफ देखने के लिए उसका नक्शा बनाना सिखाते हैं। पहले तो हमें Argument (जहां कारण देकर किसी विवादित बात को साबित किया जाता है) को Explanation (जहां किसी पहले से मानी हुई बात के घटने की वजह बताई जाती है) से अलग करना होता है, क्योंकि दोनों में ’because’ शब्द आता है। फिर नक्शे में देखना होता है कि कारण Linked हैं (जैसे एक गिरते ही दोनों बेकार) या Convergent (जहां एक टूटे तो दूसरा स्वतंत्र रूप से निष्कर्ष को संभाले रहे)।',
          simpleDeepHi:
            'नक्शा बनाने की चार-चरणीय विधि में पहले बिना तर्क वाले वाक्यों को छांटा जाता है, फिर ’because’ या ’therefore’ जैसे शब्दों से premises और conclusion नंबर किए जाते हैं, और अंत में तीरों से उनकी बनावट दिखती है। Linked मॉडल [1 + 2] → 3 की तरह काम करता है जहां दोनों को जुड़ना जरूरी है, जबकि Convergent मॉडल 1 → 3 और 2 → 3 की अलग शाखाएं बनाता है, जिससे तर्क की कमजोरी एक नजर में पकड़ी जाती है।',
          layer1_whatIsIt:
            'In *Logic and Critical Reasoning* (`2011, pp. 6–30`), **Anand Vaidya and A. Erickson** move beyond vague intuition to build exact structural **Argument Diagrams**: first stripping away non-argumentative prose (`unsupported opinions, illustrations, narrative descriptions, causal **Explanations** of *already accepted* events`) using **Indicator Words** (*Premise: "since, because, for"* vs. *Conclusion: "therefore, thus, hence"*), then visually mapping whether premises support conclusions **Dependently (`Linked`: needing one another jointly)** or **Independently (`Convergent`: standing as separate pillars)**!',
          layer2_whyItMattersAndAnalogy:
            'Look at two totally contrasting bridge designs:\n- **Linked Premises (`Arch Bridge`):** `(1) Every DU graduate must pass 4 semesters. (2) Meera has only completed 3 semesters. ∴ Meera has not graduated yet.` Notice how Premise 1 and Premise 2 **lock arms (`[1 + 2] → 3`)**! If you smash *either* 1 OR 2 alone, **the bridge drops 100% into the river (`because neither premise works independently!`)**.\n- **Convergent Premises (`Parallel Suspension Cables`):** `(1) Electric cars cut tailpipe urban smog. (2) Electric cars need fewer oil-change repairs. ∴ Cities should expand electric transit.` If someone refutes Premise 2 (`battery repairs cost plenty`), Premise 1 **still stands independently (`separate arrow [1] → [3]`, `[2] → [3]`)** supporting the conclusion!',
          layer3_deepMechanism:
            'Master **Vaidya & Erickson’s exact 4-step Diagramming & Distinction Toolkit (`pp. 6–35`)**:\n**(1) Argument vs. Explanation (`Epistemic Intent Test`):** Both use `"because"`! **Explanations** clarify *WHY/HOW* an **already undisputed fact** occurred (*"The Titanic sank because an iceberg ripped its hull"* — everyone agrees it sank!). **Arguments** provide *justificatory evidence* proving **that a contested conclusion IS true/reasonable** (*"We should tighten maritime ice-radar laws because unprotected hulls sink ships"*).\n**(2) Standardized Numbering (`Brackets`) & Noise-Filtering:** Strip conversational filler (`rhetorical repetitions, discount clauses like "while critics note..."`), number remaining claims `[1], [2], [3]...`, and isolate missing implicit **Sub-Conclusions**.\n**(3) Linked (`+` bracket) vs. Convergent (`independent arrows`):** Run the **Elimination Test**: pretend Premise A is wholly false—does Premise B’s remaining support drop to **zero** (`Linked`) or continue giving partial support (`Convergent`)? Often multi-stage arguments layer **Serial Sub-Arguments (`[1] → [2] → [3]`)** cleanly!',
          layer4_dialecticalObjections:
            'Tricky real-world texts sometimes blur **Linked vs. Convergent** (`or embed disguised arguments inside seeming explanations, e.g., arguing whether an unseen crime happened *via* inference to the best explanation!`). **Vaidya & Erickson** advise applying charitable **contextual reconstruction**: ask *"Is the speaker trying to convince a doubtful listener THAT `C` happened (`Argument`), or clarify HOW uncontested `E` occurred (`Explanation`)?"*',
          layer5_expertFrontierAndTrap:
            '**#1 Diagramming Error (`"Because" = Automatic Argument Myth`):** NEVER label every sentence containing `"because"` or `"therefore"` automatically an argument! Check **what stays undisputed**: `"My phone died because the battery hit 0%"` uses `"because"` purely as a factual **causal Explanation**, zero persuasion argument!',
          primarySource: 'Anand Vaidya & A. Erickson (2011), Logic and Critical Reasoning, pp. 6–35',
          recallAnchor: '**Vaidya & Erickson:** **Explanation** (`why uncontested X happened`) vs. **Argument** (`reasons proving contested C`); **Linked (`1 + 2 → 3`)** fails if one breaks vs. **Convergent (`1 → 3, 2 → 3`)** survives independently!',
        },
        {
          id: 'u2_c2',
          name: 'Vaidya & Erickson (2011): The Three-Stage Argument Appraisal Strategy',
          tier: 'Intermediate',
          simpleBasicsHi:
            'नक्शा बन जाने के बाद Vaidya और Erickson तुक्के से आलोचना करने के बजाय Three-Stage Appraisal Strategy देते हैं। पहले चरण (Stage 1) में देखते हैं कि मान लीजिए कारण सच हैं, तो क्या उनसे निष्कर्ष निकलता है (Logic); दूसरे चरण (Stage 2) में देखते हैं कि क्या वे कारण असल में सच या भरोसेमंद हैं (Truth/Acceptability); और तीसरे चरण (Stage 3) में देखते हैं कि क्या तर्क गोल-गोल तो नहीं घूम रहा या बड़े विरोधी सबूतों को छिपा तो नहीं रहा (Dialectics)।',
          simpleDeepHi:
            'तीनों चरणों को अलग रखने से आम बहस की गलती रुकती है: ’सभी बत्तखें अदृश्य गेंडे हैं; डोनाल्ड एक बत्तख है; इसलिए डोनाल्ड अदृश्य गेंडा है’—Stage 1 में यह तर्क तार्किक रूप से पूरी तरह Valid है, और यह Stage 2 में आकर झूठे आधार के कारण Unsound बनता है। इसी तरह Stage 3 सुनिश्चित करता है कि तर्क न तो circular (petitio principii) हो और न ही मजबूत counter-arguments से आंख मूंदे।',
          layer1_whatIsIt:
            'Having diagrammed an argument’s skeleton clearly, **Vaidya & Erickson (`2011, pp. 30–43`)** prescribe a disciplined **Three-Stage Argument Appraisal Strategy** replacing scattershot nitpicking: evaluate systematically **(Stage 1) Structural Logic (`Valid Deductive / Strong Inductive Link`)**, **(Stage 2) Premise Truth / Acceptability (`Soundness / Cogency`)**, and **(Stage 3) Dialectical Resilience (`Non-Circularity, Complete Evidence & Anticipating Counter-Arguments`)**!',
          layer2_whyItMattersAndAnalogy:
            'Look how cleanly separating those three stages stops classic debating blunders! Suppose someone argues: *"All ducks are invisible unicorns; Donald is a duck; ∴ Donald is an invisible unicorn."* Beginners shout `"Invalid logic!"`—**WRONG!** Stage 1 checks purely conditional structure (`if both premises were true, MUST conclusion hold?`) → **Stage 1 passes 100% (`Logically Valid Modus Barbara`)**! The argument crashes cleanly at **Stage 2 (`False Premise #1` ⇒ Unsound)**! Conversely, *"Mars has two moons; Delhi sits in India; ∴ Cats are wise"* has **100% true Stage-2 premises** yet fails horribly at **Stage 1 (`Zero Logical Support Link`)**!',
          layer3_deepMechanism:
            'Execute **all three Appraisal Stages cleanly (`pp. 30–43`)**:\n**(1) Stage 1 — Inferential Connection (`Validity / Strength`):** Assuming premises true provisionally, do they *guarantee* (**Deductive Validity**) or *make probable* (**Inductive Strength**) the conclusion? Catch formal jumps (`Affirming the Consequent`) and weak sample extrapolations here.\n**(2) Stage 2 — Premise Acceptability (`Truth / Justification`):** Are stated (`and implicit unstated!`) premises actually true or backed by credible non-contradictory evidence? Check **Soundness (`Valid + All True Premises`)** and **Cogency (`Strong Inductive + All True Premises`)**.\n**(3) Stage 3 — Dialectical Assessment (`Contextual Completeness`):** Does the argument smuggle circular **Begging the Question** (`passes Stages 1–2 trivially yet fails Stage 3 dialectically!` — because *"P, ∴ P"* is technically Deductively Valid and Sound if P is true, yet dialogically useless!), cherry-pick confirming evidence (**Total Evidence Violation**), or dodge glaring opposing counterexamples (`Paul & Elder Breadth check`)?',
          layer4_dialecticalObjections:
            'Why even bother adding **Stage 3 (`Dialectical Appraisal`)** if an argument already cleared **Valid (`Stage 1`) + True Premises (`Stage 2`) = Sound**?! **Vaidya & Erickson (`& Circular Logic epistemology`)** pinpoint the killer proof: **"God exists because God exists"** (`or "This script is sacred because this script declares itself sacred"`) can look formally **Valid (`A ⊢ A`)** and (if `A` holds) even **Sound**, yet **fails utterly as rational justification (`Petitio Principii`)**—only Stage 3 Dialectical Relevance catches circular persuasion and cherry-picked Total Evidence omissions!',
          layer5_expertFrontierAndTrap:
            '**Appraisal Trap (`Circular Soundness Paradox`):** Always separate **Deductive Soundness (`Valid + True`)** from **Dialectical Non-Circularity (`Stage 3`)**! Asking *"Can a circular argument (`p ⊢ p`) still be technically Valid?"* tests **Stage 1 vs. Stage 3** directly (`YES: strictly valid logically, yet dialectically worthless at Stage 3!`).',
          primarySource: 'Anand Vaidya & A. Erickson (2011), Logic and Critical Reasoning, pp. 30–43',
          recallAnchor: '**Three-Stage Appraisal:** **Stage 1 Logic** (`Valid/Strong link?`) → **Stage 2 Truth** (`True premises? Sound/Cogent?`) → **Stage 3 Dialectics** (`Not circular? Faces total evidence & counter-arguments?`).',
        },
        {
          id: 'u2_c3',
          name: 'Socratic Method: Elenchus, Aporeia & Dialectics (Peter Wyss 2014 & Ronald Riggio 2017)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Peter Wyss और Ronald Riggio कागजी नक्शों से आगे बढ़कर सुकरात की जीवंत प्रश्न-कला समझाते हैं। प्लेटो के Euthyphro में जब Euthyphro अकड़कर कहता है कि वह धर्म (Piety) को सौ फीसदी जानता है, तो सुकरात भाषण देने के बजाय उसी की मानी हुई बातों से विनम्र सवाल पूछते हैं—और जल्दी ही खुद Euthyphro अपने ही विचारों के टकराव में फंसकर उलझ जाता है।',
          simpleDeepHi:
            'सुकरात की विधि के तीन चरण हैं: Elenchus (विरोधी की अपनी ही मान्यताओं से शुरू करके उनमें छिपा आंतरिक विरोधाभास दिखाना), Aporeia (झूठे ज्ञान के घमंड को तोड़कर एक स्वस्थ और ईमानदार उलझन पैदा करना) और Dialectic (सिर्फ बहस जीतने वाले eristic झगड़े के बजाय मिलकर सच्चाई खोजने की साझा यात्रा)। यही इसकी रचनात्मक ताकत है।',
          layer1_whatIsIt:
            'Across **Ronald E. Riggio (2017)** (*"Socratic Method"*) and **Peter Wyss (2014)** (*"Socratic Method: Aporeia, Elenchus, and Dialectics"*, Oxford Handout 3), philosophy turns away from solitary paper diagrams into **living philosophical inquiry**: Socrates’ distinctive **Elenchus** (`critical refutative cross-examination` testing whether a speaker’s own beliefs contradict their confident definition), leading constructively into **Aporeia** (`healing philosophical perplexity — "I realize I didn’t truly know what Justice/Piety meant!"`) as the necessary doorway to genuine **Dialectics** (`collaborative dialogic ascent toward deeper clarity in Plato’s *Euthyphro*, *Meno*, and *Republic*`)!',
          layer2_whyItMattersAndAnalogy:
            'Look closely at **Plato’s *Euthyphro*** (`explicitly cited in SBC 3 Practical Exercises!`): Euthyphro struts outside court arrogantly claiming *"I know 100% what Piety is!"* Does Socrates scream *"Shut up, moron!"* or deliver a boring 2-hour textbook lecture? **Neither!** Using gentle questions (**Elenchus**), Socrates draws out Euthyphro’s *own* assumptions: *"Okay, you say Piety is what all the gods love (`Definition 2`). Wait—do the gods also disagree angrily over good vs. bad? Yes! Then the very same act gets both loved by Zeus and hated by Hera (`both pious AND impious!`)."* Suddenly Euthyphro’s confident world freezes (**Aporeia** — *"my answers keep walking around like living statues!"*). Far from cruel mockery, shattering **false certainty (`doxa`)** clears humble ground so genuine truth-seeking (**Dialectic**) can actually begin!',
          layer3_deepMechanism:
            'Master **all three exact Socratic moments (`Peter Wyss 2014` & `Riggio 2017`)**:\n**(1) *Elenchus* (`Refutative Cross-Examination`):** Starting strictly from the **interlocutor’s *own* sincerely held premises (`not external dogma!`)**, Socrates elicits hidden auxiliary commitments (`q, r`) that jointly prove **the negation of the interlocutor’s opening definition (`¬p`)**—exposing internal **self-contradiction**!\n**(2) *Aporeia* (`Constructive Impasse / "No-Passage"`):** Literal Greek *a-poros* (`without a pass/way forward`). **Not pessimistic skepticism (`"truth doesn’t exist!"`)**, nor mean humiliation—it is the **therapeutic purgation of false conceit of knowledge (`knowing that one does not know`)** (`Meno’s torpedo-fish shock moving Meno’s enslaved boy from fake guesses to authentic curiosity!`).\n**(3) *Dialectic* (`Dialogos` — Collaborative Reasoned Ascent):** Unlike competitive **Eristic** (`sophists arguing strictly to crush opponents for glory/fees`), Socratic **Dialectic** treats conversation partners as **co-investigators** pursuing definitions (`e.g. *Republic* Books I–VII moving from Thrasymachus/Cephalus crude Justice upward toward the Form of the Good`)!',
          layer4_dialecticalObjections:
            'Both ancient citizens (`Meletus/Anytus executing Socrates!`) and **Vlastos scholars (`Suggested Reading!`)** press a sharp problem on **Socratic *Elenchus*** (**The Problem of the Socratic Elenchus**, Gregory Vlastos 1982): *Wait—proving your opponent’s set `{Definition P + Auxiliary Beliefs Q, R}` yields contradiction only shows **at least one belief in `{P, Q, R}` is false!** How on earth can pure negative *Elenchus* ever claim to prove positive moral truth (`e.g. "Doing injustice is worse than suffering it"` in Gorgias) instead of just revealing messy contradiction?!* Socrates’ implicit confidence trusts that deep moral truth survives systematic universal cross-examination without inconsistency!',
          layer5_expertFrontierAndTrap:
            '**Socratic Precision Trap (`Aporeia ≠ Cynical Skepticism`; `Dialectic ≠ Eristic`):** NEVER confuse **Socratic *Aporeia*** (`clearing arrogant delusion to awaken collaborative inquiry`) with nihilistic denial (`"nothing is true!"`), and ALWAYS separate Socratic **Dialectic (`truth-seeking co-inquiry`)** sharply from **Eristic Sophistry (`winning arguments purely for ego/victory`, *Republic I*)**!',
          primarySource: 'Peter Wyss (2014), Oxford Handout 3 ("Aporeia, Elenchus, and Dialectics"); Ronald E. Riggio (2017)',
          recallAnchor: '**Socratic Triad (`Wyss 2014`):** **Elenchus** (`exposes internal contradiction from partner’s own premises`) → **Aporeia** (`purging false conceit of knowing`) → **Dialectic** (`shared quest for truth ≠ sophistic eristic`).',
        },
        {
          id: 'u2_c4',
          name: 'Case Study Integration: Bridging Diagramming, 3-Stage Appraisal & Socratic Dialectic in Practice',
          tier: 'Expert',
          simpleBasicsHi:
            'Unit 2 की दोनों विधियां—लिखे हुए नक्शे बनाना और सुकरात की तरह सवाल पूछना—आपस में विरोधी नहीं बल्कि एक-दूसरे की साथी हैं। मान लीजिए कोई नीतिगत रिपोर्ट कहती है कि automation से काम 40% तेज होगा और कीमत घटेगी इसलिए सुरक्षा नियम ढीले कर देने चाहिए—तो पहले आप नक्शे और 3-Stage जांच से उसकी तकनीकी और तथ्यात्मक कमियां पकड़ते हैं, और फिर Socratic सवालों से पूछते हैं कि क्या अकेली ’रफ्तार’ ही इंसान की सुरक्षा से बड़ी चीज है?',
          simpleDeepHi:
            'इस पूरे SBC 3 ढांचे में चारों औजार क्रम से जुड़ते हैं: पहले Lau/Paul के जरिए भावनात्मक शोर हटाना और Explanation को Argument से अलग करना; फिर Linked/Convergent नक्शा बनाना; इसके बाद Stage 1–3 से तर्क, सच्चाई और विरोधी पक्ष परखना; और अंत में Socratic Elenchus से उस व्यक्ति या संस्था की अनदेखी जीवन-दृष्टि के विरोधाभासों को उजागर करना।',
          layer1_whatIsIt:
            'Comparing **Unit 2’s two methodologies**—structural **Diagramming & Three-Stage Appraisal (`Vaidya & Erickson`)** versus dialogical **Socratic *Elenchus* & Case-Study Method (`Wyss, Riggio, Mago`)**—demonstrates that abstract philosophy isn’t split between "cold formal checklists" and "live human questioning": **formal diagramming unpacks *written/policy arguments*, while Socratic elenchus probes *the hidden unexamined worldview behind them*!**',
          layer2_whyItMattersAndAnalogy:
            'Suppose a corporate policy brief argues cleanly: *"[1] Automation boosts warehouse speed 40%. [2] Lower costs lower shopper prices. Therefore [3] cities should remove labor safety delays."* Run **Vaidya & Erickson** first: map **Linked vs. Convergent support** cleanly, catch **Stage-2 false premises** or **Stage-3 cherry-picked omissions (`worker injury rates!`)**. Now sit across from the brief’s author using **Socratic Dialectic**: ask gently *"Wait—do you agree society’s purpose is human flourishing? Yes! Does unchecked disabling injury destroy flourishing? Yes! Then why does your policy subordinate worker survival to 2-hour faster parcel shipping?"* **Formal diagramming exposes structure on paper; Socratic elenchus illuminates moral self-contradiction inside the thinker!**',
          layer3_deepMechanism:
            'Coordinate **four complementary analytical moves** across Unit 2 + Unit 1:\n1. **Clarify & Filter:** Strip emotional noise (`Lau/Paul`) and separate causal **Explanations** from contested **Arguments** (`Vaidya & Erickson`).\n2. **Map Structural Dependency:** Diagram **Linked (`+`)** vs. **Convergent** dependencies so you know whether toppling *one* key premise collapses the entire claim.\n3. **Audit All 3 Appraisal Levels:** Test **Validity/Strength (`Stage 1`)**, **True/Justified Premises (`Stage 2`)**, and **Dialectical Total Evidence (`Stage 3`)**.\n4. **Test via Socratic Elenchus:** Probe underlying **Assumptions (`Paul & Elder`)** through gentle cooperative counterexamples (`like Euthyphro/Republic`) until **Aporeia** turns stubborn dogma into open collaborative reasoning!',
          layer4_dialecticalObjections:
            'Wait—in fast asymmetrical legal or corporate power conflicts (`where opponents refuse genuine good-faith cooperation!`), doesn’t **Socratic Dialectic** assume more goodwill than real bad-faith speakers possess? **Peter Wyss** and **Vaidya & Erickson** highlight *both* shields: when interlocutors act evasively/eristically (`like Thrasymachus initially in *Republic* I`), strict **Stage 1–3 structural diagramming + fallacy checking** pins down public rhetoric objectively, whereas open seekers benefit infinitely from cooperative **Socratic dialectic**!',
          layer5_expertFrontierAndTrap:
            '**Dialogue–Analysis Capstone Rule:** In SBC 3 applied questions, never stop at naming `"Valid/Invalid"`—demonstrate *both* structural **Diagram Type (`Linked vs. Convergent`)**, **Appraisal Stage (`1, 2, or 3`)**, AND how a targeted **Socratic *Elenchus* question** triggers productive **Aporeia** on the unstated Assumption!',
          primarySource: 'Vaidya & Erickson (2011); Wyss (2014); Riggio (2017); Paul & Elder (2021)',
          recallAnchor: '**SBC 3 Synthesis:** **Diagramming (`Linked/Convergent`)** maps written structure; **3-Stage Appraisal** audits Logic/Truth/Dialectics; **Socratic Elenchus → Aporeia** exposes hidden worldview contradictions dialogically.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Vaidya & Erickson’s Justification for Stage-3 Dialectical Appraisal Beyond Formal Soundness',
          proponent: 'Anand Vaidya & A. Erickson (2011)',
          sourceWork: 'Logic and Critical Reasoning, pp. 30–43',
          premises: [
            'P1 (Limits of Stage-1 Validity & Stage-2 Truth): A purely circular inference (`"P is true because P is true"`) automatically satisfies Deductive Validity (`Stage 1: impossible for P to be true and P false!`) and even Soundness (`Stage 2`) whenever P happens factually true.',
            'P2 (Total-Evidence Suppression): Equally, an argument presenting strictly cherry-picked true premises supporting C (`ignoring crushing counterexamples already known`) satisfies Validity/Soundness superficially while deceiving audiences.',
            'P3 (Dialectical Justification Purpose): Genuine arguments exist to resolve rational doubt **non-circularly while confronting known counter-evidence** (`Paul & Elder Intellectual Breadth`).',
          ],
          bridgeRule:
            'Any appraisal system stopping solely at formal validity and selective truth fails to catch question-begging circularity and suppressed counter-evidence.',
          conclusion:
            'Therefore, rigorous critical evaluation requires a distinct **Stage-3 Dialectical Appraisal** alongside **Stage-1 Logic** and **Stage-2 Premise Truth**.',
          classicObjection:
            'Strict formal logicians reply that validity and soundness define objective deductive proof cleanly without introducing messy conversational "dialectics."',
          counterReply:
            'Vaidya & Erickson clarify Stage 1 & 2 handle *semantic entailment*, whereas **Stage 3 guards *epistemic persuasiveness and rational non-circularity***—essential in living critical reasoning.',
          simpleSummaryHi:
            'Vaidya और Erickson दिखाते हैं कि कोई तर्क सिर्फ `Stage-1 Validity` और `Stage-2 Premise Truth` पास करके भी कमज़ोर हो सकता है—जैसे गोल-गोल घूमता तर्क (`"P सच है क्योंकि P सच है"`) या विरोधी सबूतों को छिपाकर (`cherry-picking`) केवल मनपसंद सच चुन लेना। चूंकि असली तर्क का मकसद बिना गोल घुमाए और सभी सबूतों का सामना करते हुए संदेह मिटाना है, इसलिए एक अलग **Stage-3 Dialectical Appraisal** ज़रूरी है। कट्टर औपचारिक तर्कशास्त्री कहते हैं कि validity और soundness अपने आप में पर्याप्त हैं, लेकिन लेखक साफ करते हैं कि Stage 1–2 तकनीकी अर्थ देखते हैं जबकि **Stage 3** तार्किक ईमानदारी और `Total Evidence` की रक्षा करता है।',
        },
        {
          id: 'u2_a2',
          title: 'Peter Wyss’s Analysis of Constructive Aporeia in Socratic Elenchus (`Euthyphro / Meno`)',
          proponent: 'Peter Wyss (2014) / Ronald E. Riggio (2017)',
          sourceWork: '"Socratic Method: Aporeia, Elenchus, and Dialectics" (Oxford 2014); Riggio (2017)',
          premises: [
            'P1 (Premise Ownership Rule): Unlike authoritative lecturing, Socratic **Elenchus** derives contradictions strictly out of the respondent’s *own* accepted beliefs (`e.g., Euthyphro’s pious = god-loved yet gods quarrel over justice`).',
            'P2 (Obstruction of False Conceit): As long as thinkers mistakenly believe they already possess infallible answers (*false conceit of wisdom*), real philosophical learning stays locked out.',
            'P3 (Constructive Aporeia Transition): Being brought cleanly into humble perplexity (**Aporeia**) dissolves arrogant dogmatism without erasing objective reality, motivating shared dialectical investigation (`Dialectic`).',
          ],
          bridgeRule:
            'Refuting false unexamined beliefs solely through internal consistency checks turns destructive humiliation into shared pursuit of clearer truth.',
          conclusion:
            'Therefore, **Socratic *Aporeia*** functions as a positive, educational doorway into **Dialectics** rather than hostile skepticism or sophistic eristic.',
          classicObjection:
            'Following Gregory Vlastos (1982), commentators note **Elenchus** proves only that the belief-set `{P, Q, R}` is mutually inconsistent—never automatically *which* premise is false or what positive truth replaces P.',
          counterReply:
            'Wyss & Socratic defenders reply that testing deep candidates relentlessly over repeated dialectical rounds (**Republic** / *Meno*) progressively filters durable ethical insight while purging weak *doxa*.',
          simpleSummaryHi:
            'Peter Wyss समझाते हैं कि सुकरात का **Elenchus** ऊपर से भाषण थोपने के बजाय सामने वाले के *अपने ही* माने हुए विचारों से विरोधाभास निकालता है। जब तक लोगों को झूठा घमंड (*false conceit of wisdom*) रहता है कि वे सब जानते हैं, तब तक सच्ची खोज शुरू नहीं हो सकती—इसलिए **Aporeia** (असमंजस या निरुत्तर होना) अहंकार तोड़कर सकारात्मक संवाद का दरवाज़ा खोलता है। Gregory Vlastos जैसे विद्वान नोट करते हैं कि Elenchus सिर्फ यह बताता है कि `{P, Q, R}` का समूह असंगत है न कि ठीक कौन सा वाक्य गलत है, जिस पर Wyss कहते हैं कि *Republic* और *Meno* जैसी लंबी **Dialectics** से ही सही बात छनकर बाहर आती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Linked vs. Convergent Premises',
          tradition: 'Argument Diagramming (Vaidya & Erickson 2011)',
          literalMeaning: 'Mutually interdependent premises versus independent parallel reasons.',
          technicalMeaning: 'Linked premises (`1 + 2 → 3`) require joint cooperation—falsifying one collapses the link completely (`e.g. deduction`); Convergent premises (`1 → 3` and `2 → 3` separately) supply independent lines of partial support.',
          simpleMeaningHi:
            '`Linked Premises` (`1 + 2 → 3`) आपस में जुड़ी होती हैं कि एक टूटी तो पूरा निष्कर्ष गिर जाए, जबकि `Convergent Premises` (`1 → 3` और `2 → 3`) अलग-अलग स्वतंत्र सहारे देती हैं ताकि एक कटने पर भी दूसरा बचा रहे।',
          contrastTerm: 'Serial Sub-Argument Chain',
          sourceAnchor: 'Vaidya & Erickson (2011), pp. 14–28',
        },
        {
          term: 'Argument vs. Explanation',
          tradition: 'Critical Reasoning Diagnostics (Vaidya & Erickson 2011)',
          literalMeaning: 'Justifying disputed truth versus clarifying uncontested causal origin.',
          technicalMeaning: 'Both frequently use `"because"`/`"therefore"`; Arguments aim to persuade doubtful listeners THAT a contested conclusion holds, whereas Explanations assume event X occurred and tell WHY/HOW X happened.',
          simpleMeaningHi:
            'दोनों में `’क्योंकि’` शब्द आ सकता है, पर `Argument` किसी विवादित निष्कर्ष को सच साबित करने की कोशिश है, जबकि `Explanation` किसी मानी हुई घटना के होने का कारण (`WHY/HOW`) बताता है।',
          contrastTerm: 'Unsupported Narrative Description',
          sourceAnchor: 'Vaidya & Erickson (2011), pp. 6–14',
        },
        {
          term: 'Socratic Elenchus (`Refutative Cross-Examination`)',
          tradition: 'Ancient & Critical Philosophy (Wyss 2014; Vlastos)',
          literalMeaning: 'Testing coherence strictly via questioning partner’s own commitments.',
          technicalMeaning: 'Socratic method eliciting auxiliary beliefs from an interlocutor’s own worldview to reveal contradiction inside their proposed definition (`Euthyphro`), exposing untested *doxa*.',
          simpleMeaningHi:
            'सामने वाले की ही मान्यताओं से सवाल पूछ-पूछकर उनके भीतर छिपे विरोधाभास को सामने लाना (`Euthyphro` की तरह) `Socratic Elenchus` है—जो केवल बहस जीतने की `Eristic Sophistry` से बिल्कुल अलग है।',
          contrastTerm: 'Eristic Sophistry (Winning for Ego)',
          sourceAnchor: 'Peter Wyss (2014), Oxford Handout 3; Riggio (2017)',
        },
        {
          term: 'Aporeia (`Productive Philosophical Perplexity`)',
          tradition: 'Platonic–Socratic Dialectic (Wyss 2014)',
          literalMeaning: 'State of being at a loss / having "no passage" forward.',
          technicalMeaning: 'Healthy cognitive clearing caused by successful *elenchus*: breaking illusory dogmatic confidence (`thinking one knows what one doesn’t`) so collaborative **Dialectic** can genuinely begin.',
          simpleMeaningHi:
            'सफल `Elenchus` के बाद जब झूठे ज्ञान का घमंड टूटता है और इंसान उलझन में रुककर सोचने लगता है, तो उस रचनात्मक असमंजस को `Aporeia` कहते हैं—यही आगे के सहयोगी `Dialectic` की शुरुआत है।',
          contrastTerm: 'Dogmatic Conceit (`Doxa`) / Nihilistic Skepticism',
          sourceAnchor: 'Peter Wyss (2014), Oxford Handout 3',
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
        topic: 'Joe Lau (2011): Critical Thinking vs. Creativity & Memorization',
        sourceAnchor: 'Joe Y. F. Lau (2011), pp. 1–28',
        stem: 'In **Joe Y. F. Lau’s (2011)** *An Introduction to Critical Thinking and Creativity*, how do **Critical Thinking** and **Creativity** actually relate?',
        stemHi: '**Joe Y. F. Lau (`2011`)** की किताब *An Introduction to Critical Thinking and Creativity* में **Critical Thinking** और **Creativity** का आपसी रिश्ता कैसा बताया गया है?',
        options: [
          'They operate as mutually supporting allies: **Creativity** generates novel ideas/hypotheses, while **Critical Thinking** rigorously evaluates consistency, relevance, and clarity (`and both stand distinct from passive trivia memorization`).',
          'They are eternal deadly enemies—becoming creative forces you to abandon rational logic forever.',
          'Critical thinking consists strictly of memorizing huge encyclopedia dates quickly without asking questions.',
          'Critical thinking requires mocking every rival’s feelings aggressively without checking facts.',
        ],
        optionsHi: [
          'दोनों एक-दूसरे के मददगार साथी हैं: **Creativity** नए विचार और परिकल्पनाएं बनाती है, जबकि **Critical Thinking** उनकी संगति, प्रासंगिकता और स्पष्टता जांचती है (और ये दोनों ही कोरे रटने से अलग हैं)।',
          'दोनों जन्मजात दुश्मन हैं—रचनात्मक बनने के लिए आपको हमेशा तर्कशास्त्र छोड़ना पड़ता है।',
          'Critical thinking का मतलब बिना कोई सवाल पूछे बस मोटी किताबों की तारीखें याद करना है।',
          'Critical thinking का मतलब बिना तथ्य जांचे हर विरोधी की भावनाओं का मज़ाक उड़ाना है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Lau’s subtitle itself (*Think More, Think Better*, pp. 1–28) dissolves the false wall separating logic from imagination: **Creativity** expands possibilities while **Critical Thinking** audits quality (`testing assumptions, consistency, metacognition`), freeing minds from blind rote memorization and rude cynicism alike!',
        teachingTakeaway:
          '**Lau (2011):** `Creativity` (`novel synthesis`) + `Critical Judgment` (`clear logical auditing`) = Partners (`NOT opposites`, NOT rote trivia, NOT cynical hostility!).',
        explanationHi:
          'Lau (`pp. 1–28`) तर्क और कल्पना के बीच की नकली दीवार गिराते हैं: **Creativity** नए रास्ते खोलती है और **Critical Thinking** उनकी गुणवत्ता परखती है। ये दोनों न तो विरोधी हैं, न ही सिर्फ तथ्य रटने या झगड़ा करने के तरीके।',
        distractorAnalysis: {
          1: {
            trapName: 'False Dichotomy Stereotype',
            whyTempting:
              'Common pop-psych myth.',
            refutation:
              'Lau’s core thesis directly refutes the `"logic vs. creativity"` split!',
          },
          2: {
            trapName: 'Knowledge-Trivia Conflation',
            whyTempting:
              'Confuses static memory with analytical skill.',
            refutation:
              'Lau proves encyclopedias hold huge information while holding zero critical skill.',
          },
          3: {
            trapName: 'Cynicism Mistake',
            whyTempting:
              'Confuses "critical" with hostile nagging.',
            refutation:
              'Critical reflection prioritizes **fair constructive truth**, never mean cynicism!',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Paul & Elder (2021): Elements of Thought vs. Intellectual Standards',
        sourceAnchor: 'Richard Paul & Linda Elder (2021), pp. 85–125',
        stem: 'In **Paul & Elder’s (2021)** framework, what fundamentally separates the **8 Elements of Thought** from the **Universal Intellectual Standards**?',
        stemHi: '**Paul & Elder (`2021`)** के ढांचे में **8 Elements of Thought** और **Universal Intellectual Standards** के बीच बुनियादी फर्क क्या है?',
        options: [
          'The 8 Elements apply strictly to physics textbooks whereas Standards apply strictly to poetry.',
          'The **8 Elements** (`Purpose, Question, Info, Inference, Concepts, Assumptions, Implications, Point of View`) describe the structural parts present in **ALL human thinking** (`flawed or brilliant`), whereas the **Intellectual Standards** (`Clarity, Accuracy, Precision, Relevance, Depth, Breadth, Logic, Fairness`) are normative criteria judging **how well** those parts function.',
          'The Intellectual Standards list personal character flaws whereas Elements describe emotions.',
          'Only philosophers possess Points of View or Assumptions; ordinary speakers never hold them.',
        ],
        optionsHi: [
          '8 Elements केवल भौतिकी की किताबों पर लगते हैं जबकि Standards केवल कविता पर लगते हैं।',
          '**8 Elements** (`Purpose, Question, Info, Inference, Concepts, Assumptions, Implications, Point of View`) **हर इंसानी सोच** (अच्छी या बुरी) के हिस्से बताते हैं, जबकि **Intellectual Standards** (`Clarity, Accuracy, Relevance, Fairness` आदि) यह जांचते हैं कि वे हिस्से **कितने सही** काम कर रहे हैं।',
          'Intellectual Standards व्यक्तिगत चरित्र की कमियां गिनते हैं जबकि Elements भावनाओं के नाम हैं।',
          'केवल दार्शनिकों के पास Points of View या Assumptions होते हैं; आम लोगों के पास कभी नहीं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Core distinction (`pp. 85–125`): **Elements = Descriptive Anatomy** (`even a biased rumor has Purpose, Question, Info, Assumptions, Inferences!`); **Standards = Quality Audit Tools** testing whether our Purpose is fair, Info accurate, Assumptions justified, and Inferences logical!',
        teachingTakeaway:
          '**Paul & Elder Matrix:** **8 Elements** = Parts inside *every* thought; **9 Standards** = Evaluative tests auditing quality!',
        explanationHi:
          'सीधे शब्दों में (`pp. 85–125`): **Elements = सोच की बनावट (`Anatomy`)**, जो किसी झूठी अफवाह में भी होते हैं; और **Standards = गुणवत्ता की कसौटी**, जिनसे हम परखते हैं कि जानकारी सटीक, निष्पक्ष और गहराई वाली है या नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Artificial Genre Split',
            whyTempting:
              'Arbitrary.',
            refutation:
              'Both apply universally across science, ethics, law, and everyday life.',
          },
          2: {
            trapName: 'Virtue/Standard Swap',
            whyTempting:
              'Confuses Intellectual Traits with Standards.',
            refutation:
              'Intellectual Standards (`Clarity, Accuracy, Breadth`) test reasoning quality; Virtues (`Humility, Courage`) cultivate moral character.',
          },
          3: {
            trapName: 'Self-Exemption Myth',
            whyTempting:
              'Thinks unbiased speakers hold "no Point of View."',
            refutation:
              'Every thinker holds a Point of View and Assumptions—wisdom lies in **examining** them!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Paul & Elder (2021): Accuracy vs. Precision vs. Relevance',
        sourceAnchor: 'Paul & Elder (2021), pp. 105–115',
        stem: 'Consider this sentence uttered during a campus fee debate: *"Because Jupiter’s orbital semi-major axis measures precisely 778,547,200 kilometers (`correct figure!`), library closing hours should stay at 8 PM."* Which **Intellectual Standard (`Paul & Elder 2021`)** does this reasoning blatantly violate?',
        stemHi: 'कैंपस फीस की बहस में कहा गया यह वाक्य पढ़ें: *"चूंकि बृहस्पति (`Jupiter`) की कक्षा की औसत त्रिज्या ठीक 778,547,200 किलोमीटर है (बिल्कुल सही आंकड़ा!), इसलिए लाइब्रेरी रात 8 बजे बंद होनी चाहिए।"* यह तर्क किस **Intellectual Standard (`Paul & Elder 2021`)** को साफ तौर पर तोड़ता है?',
        options: [
          'Accuracy (`because the astronomer number is completely false`).',
          'Precision (`because kilometers are vague guesses`).',
          '**Relevance** (`the figure is both 100% Accurate AND ultra-Precise, yet bears zero logical connection to library hours!`).',
          'Clarity (`because the words are unreadable gibberish`).',
        ],
        optionsHi: [
          'Accuracy (क्योंकि खगोल विज्ञान वाला आंकड़ा पूरी तरह झूठा है)।',
          'Precision (क्योंकि किलोमीटर बहुत मोटा अंदाज़ा है)।',
          '**Relevance** (आंकड़ा 100% सटीक और बेहद बारीक होने के बावजूद लाइब्रेरी के समय से इसका कोई तार्किक संबंध नहीं है!)।',
          'Clarity (क्योंकि शब्द पढ़ने लायक ही नहीं हैं)।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Crystal-clear test of **Standards independence (`Paul & Elder 2021`)**: **Clarity (`understandable`), Accuracy (`factually true`), and Precision (`exact km figure`)** ALL pass easily here—yet the claim drops dead on **Relevance** (`zero bearing on the Question at Issue!`).',
        teachingTakeaway:
          '**Independent Standards:** A true, crystal-clear, hyper-precise statistic (`Jupiter’s orbit!`) fails completely if it lacks **Relevance** (`or Depth / Breadth`)!',
        explanationHi:
          'यह `Standards` की स्वतंत्रता का बहुत बढ़िया उदाहरण है: यहाँ **Clarity** (साफ वाक्य), **Accuracy** (तथ्य सच है), और **Precision** (बिल्कुल सटीक नंबर) तीनों पास हैं—लेकिन **Relevance** यानी मुद्दे से जुड़ाव शून्य होने के कारण पूरा तर्क बेकार हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Conflated Standards',
            whyTempting:
              'Guessed truth failed.',
            refutation:
              'The stem explicitly verifies Jupiter’s semi-major axis figure is accurate!',
          },
          1: {
            trapName: 'Precision Swap',
            whyTempting:
              'Forgot how detailed `778,547,200 km` is.',
            refutation:
              'That number is famously high-precision (`down to 100s of km`), NOT vague!',
          },
          3: {
            trapName: 'Clarity Mislabeling',
            whyTempting:
              'Confuses illogical with unclear.',
            refutation:
              'The grammatical sentence is grammatically clear even while logically irrelevant.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'SBC 3 Diagnostic: Assumptions vs. Inferences vs. Implications',
        sourceAnchor: 'Paul & Elder (2021), pp. 95–120',
        stem: 'Seeing a dark rain-soaked umbrella leaning beside her roommate’s wet coat in the hallway (`Cue`), Priya concludes *"It must be pouring outside right now (`X`)"* while assuming silently *"Umbrellas only get dripping wet outdoors from falling rain (`not spilled tea or shower pranks`) (`Y`)"*. If Priya consequently cancels the outdoor picnic (`Z`), classify **X**, **Y**, and **Z** cleanly:',
        stemHi: 'हॉलवे में अपनी रूममेट के गीले कोट के पास एक भीगी हुई छतरी (`Cue`) देखकर प्रिया नतीजा निकालती है, *"बाहर अभी पक्का तेज़ बारिश हो रही होगी (`X`)"*, और चुपचाप मान लेती है *"छतरियाँ घर के बाहर बारिश से ही भीगती हैं, किसी के चाय गिराने या मज़ाक से नहीं (`Y`)"*। इसके बाद वह बाहर पिकनिक का प्लान रद्द कर देती है (`Z`)। **X, Y, और Z** को सही क्रम में पहचानें:',
        options: [
          'X = Assumption; Y = Implication; Z = Direct Observation.',
          'X = Implication; Y = Deduction; Z = Inference.',
          'X = Fact; Y = Inference; Z = Assumption.',
          'X = **Inference** (`mind’s conclusion step drawn from wet cues`); Y = **Assumption** (`unstated background belief taken for granted`); Z = **Practical Implication/Consequence** (`flowing downstream from X`).',
        ],
        optionsHi: [
          'X = Assumption; Y = Implication; Z = Direct Observation।',
          'X = Implication; Y = Deduction; Z = Inference।',
          'X = Fact; Y = Inference; Z = Assumption।',
          'X = **Inference** (`सबूत देखकर दिमाग द्वारा निकाला गया निष्कर्ष`); Y = **Assumption** (`पीछे छिपी अनकही मान्यता`); Z = **Practical Implication/Consequence** (`X से आगे निकलने वाला परिणाम`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Verbatim diagnostic mastery (`Paul & Elder pp. 95–120`): **Assumption (`Y`)** operates *upstream* taken for granted (`no shower prank`), **Inference (`X`)** is the *active mental leap* drawn from sensory evidence (`"it’s raining!"`), and **Implication (`Z`)** flows *downstream* as logical/practical consequence (`cancel picnic`). Remember: **minds *infer*; claims/acts *imply*!**',
        teachingTakeaway:
          '**Upstream–Step–Downstream:** `Background Assumption` + `Cue` → `Mind’s Inference` → `Downstream Implication`.',
        explanationHi:
          '`Paul & Elder` (`pp. 95–120`) के अनुसार यह क्रम हमेशा ध्यान रखें: पीछे छिपी बिना जांची मान्यता **Assumption (`Y`)** है, सबूत देखकर दिमाग का सोचा गया कदम **Inference (`X`)** है, और उसके आधार पर लिया गया फैसला या नतीजा **Implication (`Z`)** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Triad Rotation Error',
            whyTempting:
              'Scrambled roles.',
            refutation:
              'Concluding `"it is pouring"` from cues is literally the **Inference**, not an Assumption!',
          },
          1: {
            trapName: 'Infer/Imply Flip',
            whyTempting:
              'Confused mental conclusions with downstream consequences.',
            refutation:
              'Canceling the picnic follows forward as **consequence/implication** of believing it rains.',
          },
          2: {
            trapName: 'Fact-Inference Blur',
            whyTempting:
              'Treats mental guess `"it is pouring"` as direct observation.',
            refutation:
              'Priya hasn’t looked outside yet—she *inferred* pouring rain from wet umbrella cues!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Paul & Elder (2021): Breadth vs. Depth Standards',
        sourceAnchor: 'Paul & Elder (2021), pp. 110–120',
        stem: 'When evaluating a multi-faceted debate over mandatory urban car bans, what specific gap distinguishes lacking **Breadth** from lacking **Depth** (`Paul & Elder 2021`)?',
        stemHi: 'शहर में कारों पर अनिवार्य पाबंदी लगाने की बहस में **Breadth** की कमी और **Depth** की कमी (`Paul & Elder 2021`) के बीच ठीक क्या फर्क है?',
        options: [
          'Lacking **Breadth** means ignoring **alternative viewpoints (`disabled commuters, night-shift workers, rural freight`)**, whereas lacking **Depth** means skimming superficial slogans **without confronting structural complexity (`battery supply chains, grid capacity, zoning roots`)**.',
          'Breadth measures word-count length in paragraphs while Depth measures tiny font size.',
          'Breadth opposes exploring diverse perspectives while Depth opposes complex causation.',
          'Both words mean strictly identical grammatical clarity.',
        ],
        optionsHi: [
          '**Breadth** की कमी का मतलब **दूसरे दृष्टिकोणों** (`दिव्यांग यात्री, नाइट-शिफ्ट कर्मचारी, ग्रामीण माल ढुलाई`) को नज़रअंदाज़ करना है, जबकि **Depth** की कमी का मतलब जमीनी जटिलताओं (`ग्रिड क्षमता, सप्लाई चेन, शहरी प्लानिंग`) में जाए बिना सतही नारे लगाना है।',
          'Breadth पैराग्राफ के शब्दों की लंबाई नापती है जबकि Depth छोटे फॉन्ट का आकार।',
          'Breadth अलग-अलग विचार सुनने से रोकती है और Depth गहरे कारण खोजने से।',
          'दोनों शब्दों का मतलब बिल्कुल एक जैसा व्याकरणिक स्पष्टीकरण है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Paul & Elder’s crisp two-axis contrast: **Depth** drives **vertically down** beneath shallow clichés (`"Just ban cars tomorrow!"`) into underlying structural complexities; **Breadth** looks **horizontally sideways** to ask *"Whose legitimate perspective or opposing argument did we exclude?"*',
        teachingTakeaway:
          '**2D Geometry of Critique:** **Depth** = *Vertical root complexity*; **Breadth** = *Horizontal inclusion of rival perspectives*.',
        explanationHi:
          'Paul और Elder इसे दो दिशाओं में समझाते हैं: **Depth** ऊपर के नारों से **नीचे गहराई** में जाकर जड़ें और जटिलताएं देखती है, जबकि **Breadth** **दाएं-बाएं फैलकर** पूछती है कि इस मामले से जुड़े दूसरे पक्षों या दृष्टिकोणों को सुना गया या नहीं।',
        distractorAnalysis: {
          1: {
            trapName: 'Formatting Distractor',
            whyTempting:
              'Silly literalism.',
            refutation:
              'Philosophical standards measure substantive cognition, not page formatting.',
          },
          2: {
            trapName: 'Inverted Standards',
            whyTempting:
              'Backwards.',
            refutation:
              'Breadth *demands* multiple perspectives; Depth *demands* confronting systemic complexities.',
          },
          3: {
            trapName: 'Conflation Error',
            whyTempting:
              'Treats all standards identically.',
            refutation:
              'One-sided deep technical economics can score high **Depth** yet terribly low **Breadth** (`blind to workers/equity`)!',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Paul & Elder (2021): Strong-Sense vs. Weak-Sense Critical Thinking',
        sourceAnchor: 'Richard Paul & Linda Elder (2021), pp. 115–125',
        stem: 'Why do **Paul & Elder (2021)** warn teachers and philosophers against training **Weak-Sense Critical Thinkers** (`capable lawyers/debaters who spot fallacies instantly`)?',
        stemHi: '**Paul & Elder (`2021`)** शिक्षकों और दार्शनिकों को **Weak-Sense Critical Thinkers** (ऐसे तेज़ वकील या वक्ता जो तुरंत कमियां पकड़ लें) तैयार करने से क्यों आगाह करते हैं?',
        options: [
          'Because weak-sense thinkers never manage to memorize deductive rules or spot strawmen.',
          'Because without **Intellectual Humility, Empathy, and Integrity**, sharp logical skills become **sophistic weapons used ruthlessly to defend personal/tribal prejudices while dismantling only opponents’ errors** (`Strong-Sense requires symmetrical self-audit!`).',
          'Because logic rules fail whenever applied inside courtrooms or civic debates.',
          'Because Strong-Sense critical thinking demands abandoning all logical consistency.',
        ],
        optionsHi: [
          'क्योंकि weak-sense चिंतक कभी भी तर्क के नियम या strawman नहीं पकड़ पाते।',
          'क्योंकि **Intellectual Humility, Empathy और Integrity** के बिना तेज़ तार्किक कौशल केवल **निजी या गुटीय पक्षपात बचाने और सिर्फ दूसरों की गलतियां काटने के स्वार्थी हथियार** बन जाते हैं (`Strong-Sense` में खुद की निष्पक्ष जांच ज़रूरी है!)।',
          'क्योंकि अदालतों या नागरिक बहसों में तर्क के नियम काम ही नहीं करते।',
          'क्योंकि Strong-Sense चिंतन में सारी तार्किक संगति छोड़नी पड़ती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Crucial **Paul & Elder** moral–epistemic insight: intelligence *without* intellectual character simply builds **clever rationalizers (`Sophists`)**! True **Strong-Sense Critical Thinking** pairs technical rigor cleanly with **Intellectual Humility (`knowing when I might be wrong`)**, **Intellectual Empathy (`reconstructing rivals generously`)**, and **Fairness**.',
        teachingTakeaway:
          '**Strong-Sense Formula:** `Logical Skill` + **`Symmetrical Self-Scrutiny & Empathy`** (vs. `Weak-Sense = logic as partisan weapon`).',
        explanationHi:
          'बौद्धिक चरित्र के बिना तेज़ बुद्धि सिर्फ चालाक तर्क गढ़ने वाले (`Sophists`) पैदा करती है। असली **Strong-Sense Critical Thinking** में तकनीकी कुशलता के साथ `Intellectual Empathy` और खुद को भी उसी तराजू पर तौलने की ईमानदारी होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Incompetence Confusion',
            whyTempting:
              'Reads "Weak-Sense" as low IQ.',
            refutation:
              'Weak-Sense thinkers are often *brilliantly skilled* sophists—their flaw is **egocentric asymmetric application**, not lack of skill!',
          },
          2: {
            trapName: 'Domain Denial',
            whyTempting:
              'False claim.',
            refutation:
              'Logic functions identically in courts; ethical integrity governs *how* we deploy it.',
          },
          3: {
            trapName: 'Rationality Flip',
            whyTempting:
              'Mistakes humility for sloppiness.',
            refutation:
              'Strong-Sense demands *stricter* self-consistency, never less!',
          },
        },
      },
      {
        id: 'u1_q7',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Gateway Role of Clarity & Semantic Precision (`Lau / Paul & Elder`)',
        sourceAnchor: 'Lau (2011); Paul & Elder (2021), pp. 105–112',
        stem: 'Why do **Paul & Elder (2021)** call **Clarity** the indispensable **"Gateway Standard"** ahead of testing **Accuracy (`Truth`)** or **Logic**?',
        stemHi: '**Paul & Elder (`2021`)** **Clarity** को **Accuracy (`Truth`)** या **Logic** जांचने से पहले का ज़रूरी **"Gateway Standard"** क्यों कहते हैं?',
        options: [
          'Because poets always prefer vague unreadable statements over simple phrasing.',
          'Because clear sentences automatically turn false claims 100% factually true.',
          'Because **you cannot even verify whether an obscure, ambiguous claim (`e.g. "Democracy needs true holistic optimization"`) is True (`Accurate`) or Valid (`Logical`) until clarifying what the words actually assert!**',
          'Because Clarity eliminates the need for any empirical research or data.',
        ],
        optionsHi: [
          'क्योंकि कवि हमेशा सरल भाषा के बजाय अस्पष्ट वाक्य पसंद करते हैं।',
          'क्योंकि साफ वाक्य लिखते ही हर झूठा दावा अपने आप 100% सच बन जाता है।',
          'क्योंकि **जब तक किसी धुंधले, उलझे हुए दावे (`जैसे "लोकतंत्र को सच्चे समग्र अनुकूलन की ज़रूरत है"`) का असली मतलब साफ न हो, आप यह जांच ही नहीं सकते कि वह सच (`Accurate`) है या तार्किक (`Logical`)!**',
          'क्योंकि Clarity होने पर किसी भी अनुभवजन्य शोध या डेटा की ज़रूरत नहीं रहती।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Fundamental epistemological principle (`Paul & Elder p. 107; Lau p. 12`): **vague fog is immune to falsification** (`not even wrong!`). Only once ambiguous jargon is unpacked clearly (`Clarity`) can investigators meaningfully check **Accuracy**, **Relevance**, or **Consistency**!',
        teachingTakeaway:
          '**Clarity First:** You can’t verify Truth (`Accuracy`) or Logic of a statement while its meaning still floats in ambiguous fog!',
        explanationHi:
          '`Paul & Elder (p. 107)` और `Lau (p. 12)` बताते हैं कि धुंधली बात को तो गलत भी साबित नहीं किया जा सकता (`not even wrong!`)। जब तक जटिल शब्दावली को खोलकर बात साफ (`Clarity`) न की जाए, तब तक सच या तर्क की जांच शुरू ही नहीं हो सकती।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Clarity Caricature',
            whyTempting:
              'Distractor.',
            refutation:
              'Irrelevant generalization.',
          },
          1: {
            trapName: 'Clarity = Truth Fallacy',
            whyTempting:
              'Confuses two distinct standards.',
            refutation:
              '**"The moon consists of Swiss cheese"** is **100% Clear**—and **100% False (`Inaccurate`)**!',
          },
          3: {
            trapName: 'Armchair Self-Sufficiency',
            whyTempting:
              'Thinks clarity replaces empirical facts.',
            refutation:
              'Clarity *prepares* claims for factual **Accuracy** testing—never replaces evidence.',
          },
        },
      },
      {
        id: 'u1_q8',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Complete Synthesis: Lau (2011) & Paul & Elder (2021)',
        sourceAnchor: 'Joe Lau (2011); Paul & Elder (2021)',
        stem: 'Audit three precise claims from **Unit 1 (*Introduction To Critical Thinking*)**:\n(I) Even **validly structured** and **highly precise** rhetoric collapses on **Universal Intellectual Standards** if it cherry-picks facts without **Breadth (`fair counter-viewpoints`)** or lacks **Depth (`root causal analysis`)**.\n(II) In **Paul & Elder (2021)**, because **Point of View** sits among the **8 Elements**, every human inquiry approaches problems through some disciplinary or cultural frame—requiring self-awareness rather than pretending to speak from zero perspective.\n(III) Using the phrase `"the lab data inferred higher pollution"` follows exact philosophical terminology for distinguishing data cues from human reasoning.\nWhich statements are valid?',
        stemHi: '**Unit 1 (*Introduction To Critical Thinking*)** के इन तीन सटीक दावों की जांच करें:\n(I) तार्किक रूप से सही और बेहद बारीक बात भी **Universal Intellectual Standards** पर फेल हो जाती है अगर वह बिना **Breadth (`विरोधी पक्ष`)** या बिना **Depth (`गहरे कारण`)** के सिर्फ चुनिंदा तथ्य दिखाए।\n(II) **Paul & Elder (`2021`)** में चूंकि **Point of View** 8 Elements में शामिल है, इसलिए हर इंसान किसी न किसी फ्रेम से सोचता है—ज़रूरत इस बात की है कि हम अपने नजरिए को लेकर सचेत रहें, न कि निष्पक्ष होने का झूठा दिखावा करें।\n(III) `’लैब डेटा ने ज़्यादा प्रदूषण infer किया’` लिखना डेटा के संकेतों और इंसानी तर्क के बीच फर्क करने की बिल्कुल सटीक दार्शनिक शब्दावली है।\nइनमें से कौन से कथन सही हैं?',
        options: [
          '(I) only',
          '(III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (III)',
          '(I), (II), और (III)',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) demonstrate genuine mastery of **Paul & Elder’s Standards & Elements** (`Breadth/Depth checks + honest Point-of-View awareness`). Statement (III) traps the classic semantic blunder: **lab data never *infers***—data *implies / indicates*, whereas **conscious researchers *infer* conclusions from data**!',
        teachingTakeaway:
          '**Semantic Vigilance:** Data/claims **imply** (`indicate`); thinking minds **infer**! Never say `"the graph inferred..."`.',
        explanationHi:
          '(I) और (II) `Paul & Elder` की पूरी समझ दिखाते हैं (`Breadth/Depth` की ज़रूरत और अपने `Point of View` की ईमानदार पहचान)। कथन (III) में क्लासिक शब्दावली की गलती है: **डेटा कभी *infer* नहीं करता**—डेटा या सबूत **`imply`** (संकेत) करते हैं, और **`infer`** केवल सोचने वाला इंसान करता है!',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Point-of-View Element',
            whyTempting:
              'Thought objective people lack a Point of View.',
            refutation:
              'Every thinker operates from a Point of View (`Paul & Elder`); honesty checks and widens it (**Breadth**)!',
          },
          1: {
            trapName: 'Missed Infer/Imply Error',
            whyTempting:
              'Overlooked misuse of "inferred."',
            refutation:
              'Data itself performs zero mental inferences—scientists infer *from* data!',
          },
          2: {
            trapName: 'Included Misuse in (III)',
            whyTempting:
              'Accepted casual colloquial slang.',
            refutation:
              'SBC 3 strictly enforces **Infer (`mind`) vs. Imply (`evidence/claim`)** precision.',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Vaidya & Erickson (2011): Argument vs. Explanation ("Because" Trap)',
        sourceAnchor: 'Anand Vaidya & A. Erickson (2011), pp. 6–15',
        stem: 'Compare two sentences both containing the indicator word **"because"**:\n*(1)* **"The city reservoir dropped 3 meters *because* monsoon rainfall failed for eight straight weeks."** (`after everyone verified empty gauges on the news`)\n*(2)* **"We must restrict industrial groundwater pumping immediately, *because* depleted city reservoirs threaten emergency summer collapse."**\nHow does **Vaidya & Erickson (2011)** classify (1) vs. (2)?',
        stemHi: '**"because"** शब्द वाले इन दो वाक्यों की तुलना करें:\n*(1)* **"शहर का जलाशय 3 मीटर नीचे चला गया *क्योंकि* लगातार आठ हफ्ते मानसून की बारिश नहीं हुई।"** (जब सबने न्यूज़ पर खाली बांध देख लिया हो)\n*(2)* **"हमें औद्योगिक भूजल दोहन तुरंत रोकना होगा, *क्योंकि* घटते जलाशयों से गर्मियों में भारी संकट आ सकता है।"**\n**Vaidya & Erickson (`2011`)** (1) और (2) को कैसे वर्गीकृत करते हैं?',
        options: [
          'Both (1) and (2) are pure deductive Arguments because both contain the word `"because"`.',
          '(1) is an **Explanation** (`giving a causal account *why* an already uncontested fact happened`), whereas (2) is an **Argument** (`offering reasons *justifying* a normative/contested conclusion`).',
          '(1) is an Argument whereas (2) is purely an uncontested Narrative Story.',
          'Neither contains premises, conclusions, causes, or rational coherence.',
        ],
        optionsHi: [
          'दोनों (1) और (2) शुद्ध deductive Arguments हैं क्योंकि दोनों में `’क्योंकि’` आया है।',
          '(1) एक **Explanation** है (पहले से मानी जा चुकी बात के होने का *कारण* बताना), जबकि (2) एक **Argument** है (किसी विवादित/नीतिगत निष्कर्ष को *सही ठहराने के कारण* देना)।',
          '(1) एक Argument है जबकि (2) केवल एक बिना विवाद की कहानी है।',
          'दोनों में न कोई आधार है, न निष्कर्ष, न कोई तार्किक जुड़ाव।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Exact **Vaidya & Erickson (`pp. 6–15`)** epistemic criterion: `"because"` serves **two distinct roles**! In **(1)**, `"the reservoir dropped 3 meters"` isn’t in dispute—the sentence **Explains** *causal mechanism why*; in **(2)**, `"we must restrict industrial pumping"` IS contested policy—using depleted reservoirs as **justificatory Premise** inside an **Argument**!',
        teachingTakeaway:
          '**Epistemic Check:** Don’t trust `"because"` blindly! Ask: **Is it explaining *HOW/WHY uncontested fact X occurred* (`Explanation`) or giving *REASONS proving disputed C* (`Argument`)?**',
        explanationHi:
          '`Vaidya & Erickson (pp. 6–15)` का नियम साफ है: सिर्फ `’because’` देखकर फैसला न करें। वाक्य `(1)` में `3 मीटर पानी घटने` पर कोई विवाद नहीं, बस कारण बताया गया है (`Explanation`); जबकि `(2)` में `पंपिंग रोकने` के फैसले को सही साबित किया जा रहा है (`Argument`)।',
        distractorAnalysis: {
          0: {
            trapName: 'Mechanical Indicator Trap',
            whyTempting:
              'Looked strictly for keyword `"because"`.',
            refutation:
              'Vaidya & Erickson stress `"because, since, for"` signal *causes in explanations* identically as *premises in arguments*!',
          },
          2: {
            trapName: 'Reversed Roles',
            whyTempting:
              'Swapped Explanation and Argument cleanly.',
            refutation:
              'Policy prescriptions (`"We must restrict..."`) aren’t settled natural facts needing causal autopsy—they are **normative Arguments**!',
          },
          3: {
            trapName: 'Blanket Nihilism',
            whyTempting:
              'Dismissed clarity.',
            refutation:
              'Both are crystal-clear textbook examples.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Vaidya & Erickson (2011): Linked (`+`) vs. Convergent Diagramming',
        sourceAnchor: 'Anand Vaidya & A. Erickson (2011), pp. 14–28',
        stem: 'Consider this short ethical argument:\n`[1] Killing innocent people solely for mild entertainment is always wrong. [2] Roman gladiatorial games killed innocent captives purely for spectator amusement. Therefore, [3] Roman gladiatorial games were morally wrong.`\nUnder **Vaidya & Erickson’s (2011)** diagramming rules, how do premises `[1]` and `[2]` support conclusion `[3]`?',
        stemHi: 'इस छोटे नैतिक तर्क को देखें:\n`[1] केवल हल्के मनोरंजन के लिए निर्दोष लोगों को मारना हमेशा गलत है। [2] रोमन ग्लैडिएटर खेलों में दर्शकों के मज़े के लिए निर्दोष कैदियों को मारा जाता था। इसलिए, [3] रोमन ग्लैडिएटर खेल नैतिक रूप से गलत थे।`\n**Vaidya & Erickson (`2011`)** के diagramming नियमों में `[1]` और `[2]` निष्कर्ष `[3]` का समर्थन कैसे करते हैं?',
        options: [
          'As **Convergent (`Independent`)** premises (`each standing alone independently without the other`).',
          'Strictly as a non-argumentative causal Explanation.',
          'As **Linked (`Dependent`)** premises (**`[1 + 2] → [3]`**) because *without* the general moral rule `[1]`, empirical fact `[2]` proves no moral judgment—and *without* historical fact `[2]`, principle `[1]` never mentions Rome!',
          'As a serial chain where `[1] → [2] → [3]`.',
        ],
        optionsHi: [
          '**Convergent (`Independent`)** premises के रूप में (हर एक बिना दूसरे के अकेले खड़ा है)।',
          'पूरी तरह एक गैर-तार्किक कारण बताने वाले Explanation के रूप में।',
          '**Linked (`Dependent`)** premises के रूप में (**`[1 + 2] → [3]`**) क्योंकि सामान्य नैतिक नियम `[1]` के बिना तथ्य `[2]` कोई नैतिक फैसला नहीं दे सकता—और तथ्य `[2]` के बिना नियम `[1]` में रोम का ज़िक्र ही नहीं है!',
          'एक सीधी श्रृंखला के रूप में जहाँ `[1] → [2] → [3]`।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book **Elimination Test (`Vaidya & Erickson pp. 16–24`)**! Notice the classic **Is–Ought / Universal–Particular Lock**: `[1]` gives the universal norm (`entertainment killing = wrong`), `[2]` applies the factual instance (`gladiators = entertainment killing`). Knock out *either* `[1]` or `[2]`, and the inference to `[3]` drops cleanly to zero (`making them strictly **Linked [1+2] → [3]**`)!',
        teachingTakeaway:
          '**Linked Elimination Test:** Delete Premise 1 mentally—does Premise 2 alone yield zero support for C? If YES ⇒ **Linked (`[1 + 2] → [3]`)**!',
        explanationHi:
          'यहाँ **Elimination Test** (`pp. 16–24`) लगाएं: अगर आप `[1]` को हटा दें, तो सिर्फ `[2]` (कैदियों को मारा गया) यह साबित नहीं करता कि वह नैतिक रूप से गलत था; और `[2]` हटाने पर `[1]` रोम तक पहुँचता ही नहीं। दोनों मिलकर ही निष्कर्ष संभालते हैं, इसलिए यह **Linked** ढांचा है।',
        distractorAnalysis: {
          0: {
            trapName: 'Convergent Confusion',
            whyTempting:
              'Thought every two-premise passage is two separate reasons.',
            refutation:
              'Fact `[2]` *without* norm `[1]` has zero ethical force (`Hume’s Is–Ought`!); norm `[1]` *without* `[2]` doesn’t mention Rome!',
          },
          1: {
            trapName: 'Explanation Drift',
            whyTempting:
              'Mistakes historical topic for causal story.',
            refutation:
              'Normative verdict `[3]` is established logically via deductive inference—pure **Argument**!',
          },
          3: {
            trapName: 'Serial Misread',
            whyTempting:
              'Thought `[1]` proves historical fact `[2]`.',
            refutation:
              'Moral principle `[1]` does NOT empirically prove Roman history `[2]` happened—they join side-by-side (**Linked**)!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Vaidya & Erickson (2011): Convergent Support Pattern',
        sourceAnchor: 'Anand Vaidya & A. Erickson (2011), pp. 16–26',
        stem: 'Now apply **Vaidya & Erickson’s Elimination Test** to this everyday policy passage:\n`[1] Public metro rail slashes downtown carbon emissions dramatically. [2] Furthermore, metro transit spares commuters from exhausting gridlock stress. Therefore, [3] funding expanded urban metro rail makes sense.`\nHow must `[1]` and `[2]` be diagrammed toward `[3]`?',
        stemHi: 'अब इसी **Elimination Test** को इस नीतिगत तर्क पर लागू करें:\n`[1] पब्लिक मेट्रो रेल शहर के कार्बन उत्सर्जन को बहुत कम करती है। [2] इसके अलावा, मेट्रो यात्रियों को ट्रैफिक जाम के थकाऊ तनाव से बचाती है। इसलिए, [3] शहरी मेट्रो के विस्तार पर पैसा लगाना समझदारी है।`\n`[1]` और `[2]` का `[3]` से क्या संबंध दिखाया जाएगा?',
        options: [
          'As strict Linked premises where disproving commuter stress destroys the environmental argument completely.',
          'As purely unlinked circular assumptions (*Petitio Principii*).',
          'As an impossible self-contradiction (*Aporeia*).',
          'As **Convergent (`Independent`)** premises (`two separate arrows [1] → [3] and [2] → [3]`): even if stress reduction failed (`[2]` falsified), environmental carbon cuts (`[1]`) continue supplying independent partial support for `[3]`!',
        ],
        optionsHi: [
          'कट्टर Linked premises के रूप में जहाँ तनाव कम न होने पर पर्यावरण वाला तर्क भी टूट जाए।',
          'केवल बिना जुड़े गोल-गोल घूमने वाली मान्यताओं (*Petitio Principii*) के रूप में।',
          'एक असंभव आत्म-विरोधाभास (*Aporeia*) के रूप में।',
          '**Convergent (`Independent`)** premises के रूप में (`दो अलग तीर [1] → [3] और [2] → [3]`): भले ही तनाव कम होने वाली बात `[2]` गलत निकल जाए, कार्बन में कमी `[1]` फिर भी अकेले `[3]` को स्वतंत्र सहारा देती रहेगी!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Cleanest contrast against the previous question! Here **`[1]`** (`carbon cuts`) and **`[2]`** (`stress relief`) act like two separate steel cables supporting `[3]` (**Convergent**): cutting one cable weakens total persuasion yet **never collapses the other independent reason to zero**!',
        teachingTakeaway:
          '**Convergent Independence:** Each independent reason arrow stands on its own feet (`if [2] turns false, [1] still pulls independently for [3]`).',
        explanationHi:
          'पिछले सवाल से साफ फर्क देखें: यहाँ `[1]` (कार्बन कटौती) और `[2]` (तनाव में राहत) निष्कर्ष `[3]` को थामे हुए दो अलग रस्सियों की तरह हैं। एक के टूटने पर दूसरा कारण अपने पैरों पर खड़ा रहता है, इसलिए यह **Convergent** ढांचा है।',
        distractorAnalysis: {
          0: {
            trapName: 'Linked Over-Applying',
            whyTempting:
              'Forced Linked rule mechanically.',
            refutation:
              'Ask yourself: if metro trains stayed slightly stressful, would cutting giant carbon emissions *still* count as a genuine reason for building metro lines? YES—so they are **Convergent**!',
          },
          1: {
            trapName: 'Circular Mislabel',
            whyTempting:
              'Random label.',
            refutation:
              'Neither premise merely repeats `"funding makes sense"` verbatim.',
          },
          2: {
            trapName: 'Concept Mixing',
            whyTempting:
              'Pulled Socratic term randomly.',
            refutation:
              'Consistent complementary policy reasons create zero *aporeia* contradiction.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Vaidya & Erickson (2011): Why Soundness Needs Stage-3 Dialectics',
        sourceAnchor: 'Anand Vaidya & A. Erickson (2011), pp. 30–43',
        stem: 'According to **Vaidya & Erickson’s Three-Stage Appraisal Strategy (`Logic → Truth → Dialectics`)**, why can an argument still **FAIL Stage 3 (`Dialectical Evaluation`)** *even after* passing **Stage 1 (`Deductively Valid`)** and **Stage 2 (`All True Premises` — technically "Sound")**?',
        stemHi: '**Vaidya & Erickson के Three-Stage Appraisal (`Logic → Truth → Dialectics`)** के मुताबिक, कोई तर्क **Stage 1 (`Deductively Valid`)** और **Stage 2 (`All True Premises` — तकनीकी रूप से ’Sound’)** पास करने के बाद भी **Stage 3 (`Dialectical Evaluation`) में FAIL** क्यों हो सकता है?',
        options: [
          'Because a circular argument (`"P; therefore P"`) or an inductive cherry-picking claim (`suppressing strong counter-evidence`) can satisfy Stage-1 Validity and Stage-2 Truth superficially while **failing to provide non-circular dialectical justification or Total Evidence engagement (`Stage 3`)**!',
          'Because every true deductive syllogism fails all three stages automatically.',
          'Because Stage 3 ignores logical contradictions completely.',
          'Because Vaidya & Erickson define Soundness as having strictly false premises.',
        ],
        optionsHi: [
          'क्योंकि गोल-गोल घूमता तर्क (`"P; इसलिए P"`) या बड़े विरोधी सबूतों को छिपाकर चुनिंदा सच पेश करना Stage-1 Validity और Stage-2 Truth तो ऊपर से पास कर लेते हैं, लेकिन **बिना गोल घुमाए सही जवाब देने और Total Evidence का सामना करने (`Stage 3`) में फेल हो जाते हैं!**',
          'क्योंकि हर सच्चा निगमन तर्क अपने आप तीनों चरणों में फेल हो जाता है।',
          'क्योंकि Stage 3 तार्किक विरोधाभासों को पूरी तरह नज़रअंदाज़ करता है।',
          'क्योंकि Vaidya & Erickson के हिसाब से Soundness का मतलब हमेशा झूठे premises होना है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Crucial textbook nuance (`pp. 30–43`)! Notice **`p ⊢ p`** (`or "this sacred oracle speaks truth because it says so"`, if true) technically guarantees **impossible-for-premise-true-and-conclusion-false (`Stage 1 Valid + Stage 2 True`)**, yet remains **epistemically worthless (`Stage 3 Circular / Cherry-Picked`)**—proving why real-world critical thinking demands **Stage-3 Dialectical Breadth and Non-Circularity**!',
        teachingTakeaway:
          '**Beyond Formal Soundness (`Stage 3`):** Logic (`1`) + True Premises (`2`) can still hide **Circularity (`p ⊢ p`)** or **Cherry-Picking (`Violating Total Evidence`)**, caught strictly at **Stage 3**!',
        explanationHi:
          '`pp. 30–43` की यह बारीक बात बहुत महत्वपूर्ण है: अगर `P` सच हो, तो `’P इसलिए P’` तकनीकी रूप से Valid और Sound दोनों है, लेकिन संवाद में किसी का संदेह दूर नहीं करता (`circular`)। इसी तरह चुनिंदा सच दिखाकर बड़ा काउंटर-सबूत छिपाना भी **Stage 3** में पकड़ा जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Skeptical Nonsense',
            whyTempting:
              'Overstates flaw.',
            refutation:
              'Genuine informative proofs clear Stages 1, 2, AND 3 cleanly!',
          },
          2: {
            trapName: 'Flipped Stage 3',
            whyTempting:
              'Misreads dialectic.',
            refutation:
              'Stage 3 enforces *stricter* completeness alongside logical coherence.',
          },
          3: {
            trapName: 'Definition Error',
            whyTempting:
              'Invented nonsense.',
            refutation:
              'Soundness universally means **Valid + True Premises**.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Peter Wyss (2014): Socratic Elenchus & Aporeia in Euthyphro / Meno',
        sourceAnchor: 'Peter Wyss (2014), Oxford Handout 3; Riggio (2017)',
        stem: 'In **Peter Wyss’s (2014)** account of the **Socratic Method**, what constructive role does **Aporeia** (`"perplexity / being at a loss"`) play right after Socratic **Elenchus** exposes contradiction in *Euthyphro* or *Meno*?',
        stemHi: '**Peter Wyss (`2014`)** के **Socratic Method** के वर्णन में, *Euthyphro* या *Meno* में **Elenchus** द्वारा विरोधाभास उजागर होने के ठीक बाद **Aporeia** (उलझन / निरुत्तर होने) की क्या रचनात्मक भूमिका होती है?',
        options: [
          'It proves objective truth does not exist anywhere and orders students to quit thinking.',
          'It lets Socrates insult interlocutors solely for cheap public entertainment (`Eristic`).',
          'It acts as a **healing cognitive purgation shattering false conceit of knowing (*doxa*)** (`e.g. realizing "I didn’t actually understand Piety!"`), motivating humble, collaborative **Dialectical inquiry** forward.',
          'It memorizes rigid textbook definitions uncritically without ever questioning assumptions.',
        ],
        optionsHi: [
          'यह साबित करता है कि सच कहीं होता ही नहीं और छात्रों को सोचना बंद करने को कहता है।',
          'यह सुकरात को सस्ते सार्वजनिक मनोरंजन (`Eristic`) के लिए लोगों का मज़ाक उड़ाने देता है।',
          'यह **झूठे ज्ञान के घमंड (*doxa*) को तोड़ने वाली एक सुधारक मानसिक सफाई** की तरह काम करता है (जैसे यह एहसास होना कि ’मुझे तो न्याय का सही मतलब पता ही नहीं था!’), जिससे विनम्र और सहयोगी **Dialectical खोज** आगे बढ़ती है।',
          'यह बिना कोई सवाल उठाए किताब की परिभाषाओं को रटवाता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Verbatim **Wyss (2014, pp. 1–3)**: **Aporeia** (`literally "no clear path"`) isn’t despairing dead-end nihilism! Think of Socrates’ famous **Meno torpedo-fish shock**: stinging away cocky pseudo-knowledge (`"I know Justice perfectly!"`) converts arrogant complacency into **wonder and honest shared search (`Dialectic`)**!',
        teachingTakeaway:
          '**Constructive *Aporeia*:** Purges **false certainty** → Awakens authentic **humble inquiry (`Dialectic`)**, NEVER nihilism or mean debate victory!',
        explanationHi:
          '`Wyss (2014, pp. 1–3)` साफ करते हैं कि **Aporeia** कोई निराशावादी शून्यवाद नहीं है। जैसे *Meno* में टारपीडो मछली का झटका झूठे अहंकार को सुन्न करके असली सीखने की प्यास जगाता है, वैसे ही *Aporeia* अहंकार मिटाकर सच्ची दार्शनिक खोज शुरू कराती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Nihilist Misreading',
            whyTempting:
              'Mistakes ending without tidy answers (`aporetic dialogues`) for despair.',
            refutation:
              'Clearing rotten assumptions IS positive progress toward truth (`Republic / Meno` prove inquiry continues!).',
          },
          1: {
            trapName: 'Eristic Confusion',
            whyTempting:
              'Mistakes Socrates for an aggressive sophist.',
            refutation:
              'Wyss sharply contrasts **Socratic Dialectic (`co-seeking truth`)** against **Sophistic Eristic (`ego combat`)**!',
          },
          3: {
            trapName: 'Exact Dogmatic Opposite',
            whyTempting:
              'Reversed the entire Socratic spirit.',
            refutation:
              'Uncritical memorization is the *exact disease* elenchus cures!',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'How Socratic Elenchus Operates (`Premise Ownership`, Wyss 2014 / Riggio 2017)',
        sourceAnchor: 'Peter Wyss (2014); Ronald E. Riggio (2017)',
        stem: 'Which **methodological rule** makes **Socratic *Elenchus*** fundamentally different from delivering an outside dogmatic lecture or quoting authoritative textbooks?',
        stemHi: 'कौन सा **methodological नियम** **Socratic *Elenchus*** को किसी बाहरी उपदेश या किताबों के रटे-रटाए उद्धरण देने से बुनियादी तौर पर अलग बनाता है?',
        options: [
          'Socrates always refuses to ask any questions and reads aloud strictly from scrolls.',
          'Socrates asks listeners to ignore their own convictions completely and memorize Plato’s Forms instantaneously.',
          'Socrates guarantees every initial opinion held by respondents is infallibly true.',
          'Socrates begins **strictly from the respondent’s *own* sincerely held premises**, drawing out logical implications (`auxiliary beliefs`) until **their own commitments contradict their opening definition (`¬P`)**!',
        ],
        optionsHi: [
          'सुकरात कभी कोई सवाल पूछने से मना करते हैं और सिर्फ पत्रों से पढ़कर सुनाते हैं।',
          'सुकरात श्रोताओं से कहते हैं कि अपनी मान्यताएं भूलकर तुरंत प्लेटो के Forms रट लें।',
          'सुकरात गारंटी देते हैं कि सुनने वालों की हर शुरुआती राय हमेशा अचूक सच होती है।',
          'सुकरात **पूरी तरह से सामने वाले के *अपने ही* ईमानदारी से माने गए premises** से शुरू करते हैं, और उसी में से नतीजे निकालते हुए दिखाते हैं कि **उन्हीं के अपने विचार उनकी शुरुआती परिभाषा (`¬P`) से टकरा रहे हैं!**',
        ],
        correctIndex: 3,
        correctExplanation:
          'Exact rule of **Socratic *Elenchus* (`Wyss 2014; Vlastos 1982`)**: `"Say strictly what YOU truly believe!"` Because the contradiction emerges cleanly out of **the speaker’s *own* accepted beliefs (`not imported outside authorities`)**, the interlocutor cannot dismiss the refutation as partisan bias—forcing honest **Aporeia** and deeper self-examination!',
        teachingTakeaway:
          '**Elenchus Rule (`Internal Refutation`):** Start strictly from **the partner’s own premises** (`"say what you believe!"`) → show how *their own* beliefs clash with their thesis!',
        explanationHi:
          '**Socratic *Elenchus*** (`Wyss 2014`; `Vlastos 1982`) की सुनहरी शर्त यही है: ’सिर्फ वही कहो जो *तुम* सच में मानते हो!’ चूंकि विरोधाभास किसी बाहरी किताब के बजाय खुद वक्ता की अपनी मान्यताओं से निकलता है, इसलिए सामने वाले के पास भागने की कोई जगह नहीं बचती।',
        distractorAnalysis: {
          0: {
            trapName: 'Lecture Inversion',
            whyTempting:
              'Describes non-Socratic pedagogy.',
            refutation:
              'Riggio (2017) defines the Socratic Method explicitly via **active cooperative questioning**, never passive scroll-reading!',
          },
          1: {
            trapName: 'Blind Memorization Trap',
            whyTempting:
              'Opposite of elenchus.',
            refutation:
              'Socrates’ irony disclaims personal dogma (`"I only know I don’t know"`), eliciting the partner’s reasoning directly.',
          },
          2: {
            trapName: 'Relativism Distortion',
            whyTempting:
              'Confuses respecting starting opinions with agreeing they are true.',
            refutation:
              'Elenchus probes starting *doxa* specifically to **expose contradictions inside them**!',
          },
        },
      },
      {
        id: 'u2_q7',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Vlastos / Wyss Nuance: Limits of Pure Elenchus Alone',
        sourceAnchor: 'Peter Wyss (2014); Gregory Vlastos (1982, Suggested Reading)',
        stem: '**Assertion (A):** As logicians note (`Vlastos 1982 / Wyss 2014`), exposing a logical contradiction between an interlocutor’s opening thesis P and auxiliary commitments Q, R proves strictly that the **joint set `{P, Q, R}` cannot all be true**, rather than automatically establishing which single premise is false.\n**Reason (R):** Because logical consistency requires only rejecting *at least one* member of an inconsistent belief cluster, positive philosophical confidence demands **continued constructive Dialectics** testing auxiliary assumptions across broad inquiries (`rather than stopping at a single clever catch`).',
        stemHi: '**Assertion (A):** जैसा कि तर्कशास्त्री (`Vlastos 1982 / Wyss 2014`) बताते हैं, किसी के शुरुआती विचार `P` और सहायक मान्यताओं `Q, R` के बीच विरोधाभास दिखाना सिर्फ यह साबित करता है कि **पूरा समूह `{P, Q, R}` एक साथ सच नहीं हो सकता**, न कि यह कि ठीक `P` ही झूठा है।\n**Reason (R):** चूंकि तार्किक संगति के लिए इस असंगत समूह के *कम से कम एक* सदस्य को छोड़ना ज़रूरी होता है, इसलिए पक्के दार्शनिक भरोसे के लिए एक चालाक पकड़ पर रुकने के बजाय **लगातार रचनात्मक Dialectics** से सहायक मान्यताओं को जांचते रहना पड़ता है।',
        options: [
          'Both (A) and (R) are true, and (R) identifies *why* Socratic Elenchus leads into ongoing Dialectic (`as seen in Plato’s Republic`).',
          'Both (A) and (R) are true, yet (R) advocates abandoning logic forever.',
          '(A) is false because finding one contradiction automatically guarantees every positive alternative theorem unconditionally.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सच हैं, और (R) बताता है कि *क्यों* Socratic Elenchus आगे चलकर लगातार Dialectic (`जैसे Plato की Republic में`) की तरफ बढ़ता है।',
          '(A) और (R) दोनों सच हैं, लेकिन (R) हमेशा के लिए तर्क छोड़ने की वकालत करता है।',
          '(A) झूठा है क्योंकि एक विरोधाभास मिलते ही हर सकारात्मक सिद्धांत बिना शर्त साबित हो जाता है।',
          '(A) और (R) दोनों झूठे हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Brilliant **M.A.-level logical–Socratic synthesis (`Vlastos 1982` + `Wyss 2014`)**! Technically in propositional logic, discovering `P ∧ Q ∧ R ⊢ \bot` proves solely `¬P ∨ ¬Q ∨ ¬R` (`maybe Q got guessed carelessly instead of thesis P!`). Recognizing this **Problem of the Elenchus** explains precisely *why* Plato moves past brief negative cross-examinations (`Euthyphro`) into sustained constructive **Dialectics (`Meno, Republic`)** testing *every* premise coherently!',
        teachingTakeaway:
          '**Vlastos Insight (`Elenchus → Dialectic`):** Inconsistency inside `{P, Q, R}` means *at least one fails* (`not guaranteed solely P!`), motivating patient cumulative **Dialectic**.',
        explanationHi:
          'तर्कशास्त्र में `P ∧ Q ∧ R` से विरोधाभास आने का मतलब सिर्फ `¬P ∨ ¬Q ∨ ¬R` होता है—हो सकता है सहायक मान्यता `Q` में गलती हुई हो, न कि `P` में! इसी कमी को पूरा करने के लिए सुकरात *Elenchus* से आगे बढ़कर *Republic* जैसी गहरी **Dialectic** करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Conclusive Flip',
            whyTempting:
              'Misread (R).',
            refutation:
              '(R) explicitly calls for *deeper sustained Dialectical testing*, never quitting logic!',
          },
          2: {
            trapName: 'Quine–Duhem Blindspot',
            whyTempting:
              'Assumes refuting `{P, Q, R}` uniquely isolates `P`.',
            refutation:
              'Logic strictly tells us the *conjunction* fails—the thinker must re-examine `{P, Q, R}` iteratively (**Dialectic**)!',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Unfamiliar with Vlastos (1982).',
            refutation:
              'This exact insight defines **Vlastos’s classic *Journal of Philosophy* paper** in SBC 3 Suggested Readings!',
          },
        },
      },
      {
        id: 'u2_q8',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full SBC 3 Capstone Integration (`Units 1 & 2`)',
        sourceAnchor: 'Lau (2011); Paul & Elder (2021); Vaidya & Erickson (2011); Wyss (2014)',
        stem: 'Verify three integrative propositions across **SBC 3 (*Critical Thinking and Abstract Thought*)**:\n(I) Diagramming whether premises are **Linked (`[1+2] → 3`)** or **Convergent (`[1]→3, [2]→3`)** directly clarifies **Stage 1–2 Appraisal**: falsifying *one* premise ruins a Linked bridge immediately, whereas a Convergent pillar still survives independently.\n(II) **Paul & Elder’s Intellectual Empathy** directly complements **Socratic Dialectic (`Wyss`)** by demanding thinkers step inside an opponent’s assumptions fairly before testing coherence.\n(III) True **Socratic Dialectic** mirrors competitive **Sophistic Eristic** (`aiming strictly to crush rivals silently via Stage-3 cherry-picking and weak-sense rhetoric`).\nWhich propositions hold accurately?',
        stemHi: '**SBC 3 (*Critical Thinking and Abstract Thought*)** के इन तीन एकीकृत कथनों की जांच करें:\n(I) यह दिखाना कि premises **Linked (`[1+2] → 3`)** हैं या **Convergent (`[1]→3, [2]→3`)**, सीधे **Stage 1–2 Appraisal** को साफ करता है: एक premise झूठा होने पर Linked पुल तुरंत गिर जाता है, जबकि Convergent स्तंभ स्वतंत्र रूप से टिके रहते हैं।\n(II) **Paul & Elder की Intellectual Empathy** सीधे **Socratic Dialectic (`Wyss`)** की मदद करती है क्योंकि दोनों ही जांच करने से पहले विरोधी की मान्यताओं के भीतर निष्पक्षता से उतरने की मांग करते हैं।\n(III) सच्ची **Socratic Dialectic** असल में प्रतिस्पर्धी **Sophistic Eristic** की नकल है (जिसका मकसद Stage-3 में चुनिंदा सबूत और weak-sense वाक्पटुता से सामने वाले को कुचलना है)।\nइनमें से कौन से कथन सही हैं?',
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
          '(I) and (II) forge deep conceptual unity tying **Unit 1 (`Paul & Elder Intellectual Empathy / Lau metacognition`)** directly into **Unit 2 (`Vaidya & Erickson Linked/Convergent robustness` + `Wyss Socratic Dialectic`)**! Statement (III) violently inverts Socratic philosophy into its arch-enemy (**Eristic Sophistry / Weak-Sense manipulation**)!',
        teachingTakeaway:
          '**SBC 3 Unified Core:** `Diagram Link Stability` + `3-Stage Audit (Logic/Truth/Total-Evidence)` + `Intellectual Empathy & Constructive Aporeia` (vs. Eristic Sophistry!).',
        explanationHi:
          '(I) और (II) खूबसूरती से `Unit 1` और `Unit 2` को जोड़ते हैं (`Linked/Convergent` मजबूती और `Intellectual Empathy + Socratic Dialectic`)। कथन (III) बिल्कुल उल्टा है क्योंकि सुकरात का संवाद सत्य खोजने के लिए है, न कि `Sophistic Eristic` की तरह अहंकार के लिए दूसरों को कुचलने के लिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Virtue–Dialectic Bridge',
            whyTempting:
              'Focused purely on diagrams.',
            refutation:
              '(II) captures the seamless philosophical harmony uniting Paul & Elder’s empathy with Socratic dialogue.',
          },
          2: {
            trapName: 'Accepted Eristic Trap in (III)',
            whyTempting:
              'Blurred Socratic debate with modern aggressive adversarial points-scoring.',
            refutation:
              'Both Paul & Elder (`Weak vs. Strong`) and Wyss (`Eristic vs. Dialectic`) draw an absolute wall separating truth-seeking Dialectic from manipulative Eristic!',
          },
          3: {
            trapName: 'Included Inverted (III)',
            whyTempting:
              'Did not check (III) carefully.',
            refutation:
              '(III) literally contradicts the central mission of SBC 3!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Critical Elements, Standards & Triad (Lau / Paul & Elder)',
        instruction: 'Match each Unit 1 diagnostic tool or standard accurately with its exact role.',
        instructionHi:
          'Unit 1 के हर जांच उपकरण या मानक को उसके ठीक काम से मिलाएं।',
        columnAHeader: 'Concept / Standard',
        columnBHeader: 'Exact Diagnostic Role',
        pairs: [
          {
            id: 'p1',
            left: 'Clarity (Gateway Standard)',
            right: 'Must be achieved first because vague ambiguous statements cannot even be tested for truth or logic',
            rationale: 'Paul & Elder position Clarity ahead of Accuracy, Relevance, and Logic.',
            rationaleHi:
              '`Clarity (Gateway Standard)` सबसे पहले ज़रूरी है क्योंकि जब तक धुंधले वाक्य का अर्थ साफ न हो, तब तक उसके सच या तर्क की जांच हो ही नहीं सकती (`Paul & Elder`)।',
          },
          {
            id: 'p2',
            left: 'Breadth vs. Depth Standards',
            right: 'Examines diverse rival viewpoints horizontally versus probing underlying structural complexity vertically',
            rationale: 'Prevents both one-sided echo chambers and shallow slogan-thinking.',
            rationaleHi:
              '`Breadth` क्षैतिज रूप से अलग-अलग पक्षों की राय देखती है, जबकि `Depth` सतही नारों से नीचे जाकर गहरी जटिलताओं की पड़ताल करती है।',
          },
          {
            id: 'p3',
            left: 'Assumption vs. Inference vs. Implication',
            right: 'Upstream unverified premise versus mind’s conclusion leap versus downstream logical consequence',
            rationale: 'Disciplines analysis and prevents confusing active human inferring with what data implies.',
            rationaleHi:
              '`Assumption` पीछे छिपी बिना जांची मान्यता है, `Inference` दिमाग द्वारा निकाला निष्कर्ष है, और `Implication` आगे निकलने वाला परिणाम—यह फर्क डेटा और इंसान का अंतर बचाता है।',
          },
          {
            id: 'p4',
            left: 'Strong-Sense Critical Thinking',
            right: 'Pairs formal fallacy-spotting with symmetrical Intellectual Humility, Empathy, and Integrity',
            rationale: 'Protects reason from degrading into Weak-Sense sophistic self-defense.',
            rationaleHi:
              '`Strong-Sense Critical Thinking` तार्किक पकड़ को `Intellectual Humility, Empathy और Integrity` से जोड़ती है ताकि तर्क स्वार्थी हथियार न बने।',
          },
          {
            id: 'p5',
            left: 'Creativity + Critical Thinking (Lau 2011)',
            right: 'Combines divergent novel ideation cleanly with convergent logical auditing and metacognition',
            rationale: 'Refutes false dichotomies pitting dry critical logic against imagination.',
            rationaleHi:
              '`Creativity + Critical Thinking` (`Lau 2011`) नए विचार बनाने और उनकी सख्त जांच करने को एक साथ जोड़ती है, न कि उन्हें विरोधी मानती है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Diagramming, 3-Stage Appraisal & Socratic Method',
        instruction: 'Match each Unit 2 analytical technique or Socratic concept to its exact definition.',
        instructionHi:
          'Unit 2 की हर विश्लेषणात्मक तकनीक या सुकराती अवधारणा को उसकी सटीक परिभाषा से जोड़ें।',
        columnAHeader: 'Technique / Socratic Concept',
        columnBHeader: 'Exact Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Argument vs. Explanation (Vaidya)',
            right: 'Supplying reasons to prove disputed conclusion versus giving causal origin of already accepted fact',
            rationale: 'Stops mechanical mislabeling of sentences containing the keyword because.',
            rationaleHi:
              '`Argument` विवादित निष्कर्ष साबित करने के कारण देता है, जबकि `Explanation` मानी जा चुकी घटना की वजह बताता है—इससे केवल `’because’` देखकर होने वाली गलती रुकती है।',
          },
          {
            id: 'p2',
            left: 'Linked vs. Convergent Diagramming',
            right: 'Jointly interdependent premises collapsing if one fails versus independent parallel pillars of support',
            rationale: 'Resolved cleanly via the single-premise Elimination Test.',
            rationaleHi:
              '`Linked vs. Convergent Diagramming` को `Elimination Test` से सुलझाया जाता है कि एक premise हटने पर पूरा तर्क गिरता है या बाकी सहारे बने रहते हैं।',
          },
          {
            id: 'p3',
            left: 'Stage 3 Dialectical Appraisal',
            right: 'Checks circularity and suppressed total-evidence counterexamples even after formal validity passes',
            rationale: 'Catches technically sound yet unpersuasive tautologies like P therefore P.',
            rationaleHi:
              '`Stage 3 Dialectical Appraisal` यह देखता है कि तकनीकी रूप से `valid` होने के बाद भी तर्क `P इसलिए P` जैसा गोल-गोल या चुनिंदा सबूत वाला तो नहीं है।',
          },
          {
            id: 'p4',
            left: 'Socratic Elenchus (Wyss 2014)',
            right: 'Derives self-contradiction strictly out of interlocutor’s own sincerely endorsed beliefs',
            rationale: 'Avoids dogmatic authoritarian imposition while testing internal consistency.',
            rationaleHi:
              '`Socratic Elenchus` (`Wyss 2014`) बाहर से हुक्म चलाने के बजाय सामने वाले के ही माने हुए विचारों से विरोधाभास निकालता है।',
          },
          {
            id: 'p5',
            left: 'Aporeia vs. Eristic Sophistry',
            right: 'Constructive perplexity clearing false conceit for cooperative dialectic versus competitive victory ego',
            rationale: 'Transforms bewilderment (Meno/Euthyphro) into shared philosophical discovery.',
            rationaleHi:
              '`Aporeia` अहंकार मिटाकर सहयोगी खोज का रास्ता खोलती है, जबकि `Eristic Sophistry` केवल बहस में अहंकार की जीत चाहती है।',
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
          'Differentiate clearly between **Assumptions**, **Inferences**, and **Implications** (`Paul & Elder 2021`), illustrating with an everyday example—and clarify the grammar-logic rule distinguishing **`"infer"`** from **`"imply"`**.',
        questionHi:
          '**Assumptions**, **Inferences**, और **Implications** (`Paul & Elder 2021`) के बीच साफ अंतर बताएं, एक रोज़मर्रा का उदाहरण दें—और **`"infer"`** बनाम **`"imply"`** का व्याकरण-तर्क नियम समझाएं।',
        keyTermsToInclude: [
          'Elements of Thought (Paul & Elder)',
          'Assumptions (upstream taken-for-granted basis)',
          'Inferences (mental conclusion leap)',
          'Implications (downstream logical/practical consequences)',
          'Minds infer; statements/evidence imply',
        ],
        answerOutline: [
          'Define **Assumptions** (`background beliefs quietly taken for granted *before/underneath* reasoning`), **Inferences** (`mental steps moving from observed info to a conclusion`), and **Implications** (`what logically or practically follows *forward* from a claim`).',
          'Walk one crisp example (`hearing loud footsteps outside midnight door → assuming strangers aren’t neighbors → inferring prowler danger → implication of locking down / startling innocent friend`).',
          'State exact usage precision: **conscious thinkers *infer*** from evidence, whereas **claims/evidence *imply* conclusions**.',
        ],
        modelAnswer:
          'Inside **Paul & Elder’s (2021, pp. 85–125) Elements of Thought**, untangling **Assumptions**, **Inferences**, and **Implications** turns fuzzy instinct into transparent critical reflection:\n\n1. **Assumption (`Upstream Foundation`):** What a thinker silently accepts as already settled **without verification**—operating beneath consciousness (`e.g., hearing footsteps outside at 1 AM while **assuming** nobody living in the building works night-shifts`).\n2. **Inference (`Active Mental Step`):** The cognitive leap drawn from sensory cues (`footsteps`) paired with background assumptions → *"Someone unfamiliar is prowling near my lock!"*\n3. **Implication (`Downstream Consequence`):** What follows logically or practically *forward* if that claim holds (`e.g., phoning campus security risks falsely alarming an innocent returning neighbor!`).\n\nCrucially, remember the analytical grammar rule separating direction: **Thinking minds *infer*** (`drawing conclusions upstream-to-step`), whereas **utterances, facts, and premises *imply*** (`pointing toward downstream entailments`). Never write `"the footsteps inferred a burglar"`—only human minds infer!',
        simpleAnswerHi:
          'Paul और Elder के अनुसार इन तीनों का एक साफ प्रवाह होता है: **Assumption** वह अनकही पृष्ठभूमि है जिसे हम बिना जांचे मान लेते हैं; **Inference** वह सक्रिय निष्कर्ष है जो हमारा दिमाग किसी संकेत से निकालता है; और **Implication** वे नतीजे हैं जो उस बात से आगे निकलते हैं। उदाहरण के लिए, आधी रात को दरवाज़े पर भारी कदमों की आहट सुनकर यह मान लेना कि ’इतनी रात को पड़ोसी नहीं आते’ (`Assumption`), यह सोचना कि ’बाहर कोई अजनबी या खतरा हो सकता है’ (`Inference`), और फिर पुलिस को फोन करने या सतर्क होने की ज़रूरत पैदा होना (`Implication`)। ध्यान रहे कि **इंसानी दिमाग हमेशा `infer` करते हैं** जबकि **तथ्य या आंकड़े हमेशा `imply` करते हैं**—परीक्षा में कभी यह न लिखें कि ’ग्राफ ने infer किया’।',
        examinerNote:
          'Always verify clean spatial flow (**Assumption → Inference → Implication**) and exact **Infer (`agent`) vs. Imply (`evidence/claim`)** distinction.',
        sourceAnchor: 'Richard Paul & Linda Elder (2021), pp. 85–125; SBC 3 Unit 1 Practical Core',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze how **Paul & Elder’s (2021) Universal Intellectual Standards** (`Clarity, Accuracy, Precision, Relevance, Depth, Breadth, Logic, Fairness`) pair with **Intellectual Virtues (`Strong-Sense Critical Thinking`)** and **Joe Lau’s (2011) Creativity–Metacognition partnership** to guard abstract thought from sophisticated self-deception.',
        questionHi:
          'विश्लेषण करें कि **Paul & Elder (`2021`) के Universal Intellectual Standards** किस तरह **Intellectual Virtues (`Strong-Sense`)** और **Joe Lau (`2011`) के Creativity–Metacognition** के साथ मिलकर सोच को चालाक आत्म-छल से बचाते हैं।',
        keyTermsToInclude: [
          '8 Elements vs. 9 Intellectual Standards',
          'Clarity as Gateway Standard',
          'Accuracy ≠ Precision ≠ Relevance / Depth vs. Breadth',
          'Weak-Sense sophistry vs. Strong-Sense Intellectual Humility/Empathy',
          'Lau’s Creativity–Critical Thinking–Metacognition',
        ],
        answerOutline: [
          'Distinguish descriptive **Elements** (`present inside bad OR good thought`) from evaluative **Intellectual Standards** (`Clarity` opening verification for `Accuracy, Precision, Relevance, Depth, Breadth, Logic, Fairness`).',
          'Illustrate how **Accuracy, Precision, and Relevance** work independently (`e.g. an accurate, precise fact can still be 100% irrelevant!`).',
          'Contrast **Weak-Sense Critical Thinking** (`weaponizing logic selfishly to crush rivals`) vs. **Strong-Sense** (`applying **Intellectual Humility, Empathy, Integrity** symmetrically to oneself`), connecting seamlessly with **Joe Lau’s (2011) metacognitive & creative partnership**.',
        ],
        modelAnswer:
          'Smart individuals do not escape dogmatism automatically—often higher intelligence simply builds fancier excuses (**MySide rationalization**)! Uniting **Joe Y. F. Lau (2011)** with **Paul & Elder (2021, pp. 85–125)** shows why authentic critical thinking requires **two shields operating together**: **auditing structural Standards** AND **cultivating Intellectual Virtues + Metacognition**.\n\n**1. Standards Auditing Independent Dimensions (`Paul & Elder`):** While all thinking uses the **8 Elements** (`Purpose, Question, Info, Assumptions, Concepts, Inferences, Implications, Point of View`), quality holds only when checked against distinct **Intellectual Standards**. **Clarity** serves as the **Gateway Standard**—ambiguous jargon cannot even be tested for truth! Beyond clarity, standards operate independently: a figure can be factually **Accurate** and **Precise** (`"Jupiter orbits at 778,547,200 km"`) yet carry zero **Relevance** to tuition bills; equally, a focused specialist proof can show impressive **Depth** (`mechanical complexity`) while failing **Breadth** (`ignoring affected workers’ viewpoints`).\n\n**2. Why Technique Needs *Strong-Sense* Virtues & Metacognition (`Paul & Elder + Lau`):** Crucially, mastering logic and fallacies strictly as argumentative ammunition produces **Weak-Sense Critical Thinkers** (`merely modern sophists crushing opponents without questioning their own unexamined Points of View!`). **Strong-Sense Critical Thinking** demands **Intellectual Humility** (`admitting limits`), **Intellectual Empathy** (`reconstructing rival positions fairly`), and **Integrity** (`requiring identical rigor from one’s own pet beliefs`). Paired with **Joe Lau’s (2011)** insight uniting **Metacognitive self-scrutiny** with **imaginative Creativity**, reason becomes simultaneously disciplined, generative, and genuinely truth-seeking.',
        simpleAnswerHi:
          'ज़्यादा बुद्धिमान होना हमें अंधविश्वास या पक्षपात से नहीं बचाता—कई बार तेज़ दिमाग केवल अपने पक्ष में बड़े बहाने गढ़ता है। पहले `Elements` (सोच के हिस्से) और `Intellectual Standards` (गुणवत्ता के पैमाने) का अंतर समझाएं, और उदाहरण से दिखाएं कि कैसे `Accuracy` और `Precision` होने के बावजूद कोई दावा `Irrelevant` हो सकता है। इसके बाद **Weak-Sense** (तर्क से केवल विरोधियों को हराना) और **Strong-Sense** (`Humility, Empathy, Integrity` से खुद को जांचना) का फर्क लिखें, और इसे **Joe Lau** की `Creativity + Metacognition` साझेदारी से जोड़ें। परीक्षक खासतौर पर `Accurate + Precise ≠ Relevant` वाला उदाहरण और `Strong-Sense` चरित्र-निर्माण की स्पष्टता देखते हैं।',
        examinerNote:
          'Reward sharp illustration proving **Standards independence** (`Accurate + Precise ≠ Relevant`) AND clear **Weak-Sense vs. Strong-Sense** character analysis.',
        sourceAnchor: 'Joe Y. F. Lau (2011), pp. 1–28; Richard Paul & Linda Elder (2021), pp. 85–125',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Vaidya & Erickson’s (2011)** distinction between **Arguments** and **Explanations**, and show how the **Elimination Test** cleanly separates **Linked** from **Convergent** argument structures across **Three-Stage Appraisal**.',
        questionHi:
          '**Vaidya & Erickson (`2011`)** के **Arguments बनाम Explanations** के अंतर को समझाएं, और दिखाएं कि **Elimination Test** कैसे **Three-Stage Appraisal** में **Linked** और **Convergent** ढांचों को साफ अलग करता है।',
        keyTermsToInclude: [
          'Contested conclusion vs. Uncontested causal fact',
          'Because/Therefore ambiguity',
          'Linked ([1+2] -> 3) Elimination Test',
          'Convergent ([1]->3, [2]->3) Independence',
          'Stage 1 Logic, Stage 2 Truth, Stage 3 Dialectics',
        ],
        answerOutline: [
          'Separate **Explanations** (`telling *why* already-accepted event X occurred`) from **Arguments** (`providing justificatory reasons establishing *that* disputed C holds`), avoiding naive `"because"` confusion.',
          'Explain the **Elimination Test**: delete one premise provisionally—if remaining premises lose *all* rational force toward C, they are **Linked (`+`)**; if each preserves independent force, they are **Convergent**.',
          'Tie briefly into **Stages 1–3**: Linked failures break the entire bridge (`Stage 1–2`), while Stage 3 audits circularity and omitted counter-evidence.',
        ],
        modelAnswer:
          'In *Logic and Critical Reasoning* (`2011, pp. 6–43`), **Anand Vaidya and A. Erickson** establish precision tools before passing judgment on complex prose.\n\n**1. Arguments vs. Explanations:** Indicator words like `"because"` and `"therefore"` deceive beginners regularly! When someone states `"The bridge collapsed because corroded cables snapped,"` everyone agrees the bridge already fell—that sentence is a causal **Explanation**, NOT a persuasive argument! An **Argument** exists strictly when reasons justify **whether a contested claim (`C`) is true or ought to be accepted**.\n\n**2. Linked vs. Convergent Diagramming:** Running the **Elimination Test** clarifies vulnerability effortlessly: assume Premise 1 is false. Inside `[1] Every mammal breathes oxygen + [2] Whales are mammals → [3] Whales breathe oxygen`, falsifying `[1]` leaves bare `[2]` helpless (`zero logical bridge to [3]`), proving `[1 + 2]` are **Linked (`Dependent`)**. Conversely, inside `[1] Solar power lowers bills` + `[2] Solar cuts emissions → [3] Install solar`, refuting lower bills (`[1]`) still leaves emission cuts (`[2]`) motivating installation—making them **Convergent (`Independent`)**. Checking **Three-Stage Appraisal** (`1: Valid/Strong link → 2: True premises → 3: Non-circular & dialectically complete`) finishes structural scrutiny.',
        simpleAnswerHi:
          'शुरुआत में बताएं कि `’because’` और `’therefore’` दोनों जगह आते हैं: **Explanation** पहले से मानी हुई घटना (`पुल क्यों गिरा`) का कारण बताता है, जबकि **Argument** किसी विवादित दावे (`हमें नियम बदलना चाहिए`) को साबित करने के कारण देता है। फिर **Elimination Test** समझाएं: एक premise को अस्थायी रूप से हटाकर देखें—अगर बचे हुए premise से निष्कर्ष को *कोई* सहारा न मिले (जैसे `Universal नियम + Particular तथ्य`), तो वह **Linked** है और एक टूटने पर पूरा पुल गिर जाता है; अगर हर कारण अकेले भी कुछ ताकत रखे, तो वह **Convergent** है। अंत में बताएं कि Stage 1–2 में Linked की विफलता पूरा तर्क गिराती है, और **Stage 3** गोल-गोल घूमने व चुनिंदा सबूत को पकड़ता है।',
        examinerNote:
          'Demand clear demonstration of **Linked collapse (`Universal + Particular`) vs. Convergent survival** via explicit elimination testing.',
        sourceAnchor: 'Anand Vaidya & A. Erickson (2011), pp. 6–43',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesize **Unit 1 (`Lau 2011`, `Paul & Elder 2021`)** and **Unit 2 (`Vaidya & Erickson 2011`, `Wyss 2014`, `Riggio 2017`)** to evaluate how **formal structural argument appraisal (`Diagramming + Stages 1–3`)** and **living Socratic Method (`Elenchus, Aporeia, Dialectic` in *Euthyphro* and *Republic*)** complement each other across critical thinking and abstract philosophy.',
        questionHi:
          '**Unit 1 (`Lau 2011`, `Paul & Elder 2021`)** और **Unit 2 (`Vaidya & Erickson 2011`, `Wyss 2014`, `Riggio 2017`)** को मिलाकर मूल्यांकन करें कि **तर्क के औपचारिक ढांचे (`Diagramming + Stages 1–3`)** और **जीवंत Socratic Method (`Elenchus, Aporeia, Dialectic`)** दर्शन और आलोचनात्मक चिंतन में कैसे एक-दूसरे के पूरक हैं।',
        keyTermsToInclude: [
          'Creative–Critical Metacognition (Lau)',
          '8 Elements & 9 Intellectual Standards + Strong-Sense Virtues',
          'Linked/Convergent Diagrams & Explanation-vs.-Argument',
          '3-Stage Appraisal (Logic, Truth, Circularity/Total-Evidence)',
          'Socratic Elenchus, Constructive Aporeia & Dialectic vs. Eristic',
          'Vlastos Problem of the Elenchus',
        ],
        answerOutline: [
          '**Introduction**: Rejecting the false gulf between cold formal diagramming and living Socratic dialogue (`showing both belong inside doing philosophy`).',
          '**Part 1 — Internal Foundations (`Lau` & `Paul–Elder`)**: Map **Lau’s** creative–critical metacognition (`never rote memory/cynicism`) alongside **Paul & Elder’s 8 Elements**, **Assumptions/Inferences/Implications**, **Clarity-gated Intellectual Standards**, and **Strong-Sense Virtues**.',
          '**Part 2 — Structural Mapping & Appraisal (`Vaidya & Erickson 2011`)**: Explain Explanation-vs.-Argument sorting, **Linked vs. Convergent** structural mapping, and why **Stage 3 Dialectics** exceeds mere formal Soundness (`catching circular tautologies `p ⊢ p` and cherry-picked omission`).',
          '**Part 3 — Living Dialogue (`Wyss 2014` & `Riggio 2017`):** Trace **Elenchus (`premise-ownership consistency audit`) → Constructive *Aporeia* (purging *doxa* arrogance in *Euthyphro*/*Meno*) → Collaborative Dialectic (`Republic`, contrasting Eristic Sophistry)**, addressing **Gregory Vlastos’s** logical nuance (inconsistency in `{P, Q, R}` spurs sustained Dialectics rather than proving `¬P` lazily).',
          '**Unified Capstone Model**: Demonstrate step-by-step how formal diagramming + Socratic *elenchus* execute complete philosophical inquiry together.',
        ],
        modelAnswer:
          '**1. Bridging Paper Diagrams and Living Dialogue:** Students sometimes encounter logic courses split awkwardly into two disconnected camps: dry textbook checklists of boxes and arrows on one side, or romantic praise for open philosophical conversation on the other. **DU SBC 3 (*Critical Thinking and Abstract Thought*)** bridges that divide deliberately—showing how **reflective conceptual hygiene (`Lau 2011; Paul & Elder 2021`)**, **structural Argument Diagramming & Three-Stage Appraisal (`Vaidya & Erickson 2011`)**, and **Socratic *Elenchus–Aporeia–Dialectic* (`Wyss 2014; Riggio 2017`)** interlock as progressive layers of one coherent art of inquiry.\n\n**2. Internal Foundations — Creative Metacognition & Intellectual Standards (`Unit 1`):** Genuine abstraction begins before diagramming a single sentence. **Joe Y. F. Lau (2011)** dismantles both rote encyclopedic memorization and sterile cynicism—demonstrating that critical rigor *feeds* **Creativity** (`generating hypotheses and pruning flaws cleanly`) through vigilant **Metacognition**. **Paul & Elder (2021)** operationalize that self-audit across **8 Elements of Thought** (`Purpose, Question, Info, Concepts, Assumptions, Inferences, Implications, Point of View`) governed by **9 Universal Intellectual Standards**. Sorting **upstream Assumptions** from **active Inferences** (`minds infer!`) and **downstream Implications** (`claims imply!`), verifying **Clarity** before Accuracy/Precision/Relevance, and pairing **Depth** (`root structure`) with **Breadth** (`rival standpoints`) protects reasoners against turning logic into **Weak-Sense Sophistry** (`demanding **Strong-Sense Humility, Empathy, and Integrity**`).\n\n**3. Structural Dissection — Diagramming & Three-Stage Appraisal (`Vaidya & Erickson 2011`):** Once claims enter public texts, **Vaidya & Erickson** enforce architectural discipline:\n- *Filtering Explanations:* Separating causal histories of uncontested events from persuasive **Arguments** (`preventing "because" confusion`).\n- *Visual Mapping (`Linked vs. Convergent`):* Running the Elimination Test locates exact structural fragility (`falsifying one Linked premise collapses `[1+2] → 3` immediately, whereas Convergent arguments preserve independent cables`).\n- *Beyond Bare Soundness (`Stages 1–3`):* Most profoundly, **Three-Stage Appraisal** refuses to stop at **Stage-1 Validity** and **Stage-2 Premise Truth**. Even `"P, therefore P"` can look technically Valid and Sound while staying completely **uninformative and question-begging**; only **Stage 3 (`Dialectical Appraisal`)** enforces non-circularity, **Total Evidence completeness**, and rigorous anticipation of counter-arguments!\n\n**4. Dialogical Ignition — Socratic Elenchus, Aporeia & Dialectic (`Wyss 2014; Riggio 2017`):** Notice where written Stage-3 appraisal points directly: straight into **living Dialectical dialogue**! In **Plato’s *Euthyphro*, *Meno*, and *Republic***:\n- **Elenchus** demands *Premise Ownership* (`"State what YOU sincerely believe"`), probing internal assumptions until the speaker’s *own* auxiliary beliefs collide against their proud definition.\n- **Aporeia** (`fruitful perplexity`) cleanses dogmatic arrogance (`clearing illusory *doxa*`), waking authentic curiosity (*Meno*) rather than nihilism or rude sophistic **Eristic** victory.\n- Answering **Gregory Vlastos’s (1982)** famous insight—that refuting `{P, Q, R}` merely reveals at least one inconsistency (`never mechanically handing over positive truth overnight`)—Plato embeds brief *elenchus* directly inside sustained **Dialectics**, rebuilding clearer definitions collaboratively.\n\n**5. Unified Inquiry Protocol:** Together, SBC 3 arms thinkers from every angle: **clarify Elements and Standards cleanly (`Unit 1`) → strip Explanations, diagram Linked/Convergent bonds, and execute 3-Stage Appraisal (`Vaidya & Erickson`) → engage hidden worldview Assumptions charitably through Socratic *Elenchus* and Dialectic (`Wyss/Riggio`)**. Neither rigid formalists nor empty talkers match a thinker fluent in both!',
        simpleAnswerHi:
          'यह `20-mark` का प्रश्न कागज़ी तर्क-चित्रों और जीवंत दार्शनिक संवाद के बीच की नकली दूरी को पाटता है। पहले **Unit 1** से दिखाएं कि **Lau** की `creativity + metacognition` और **Paul–Elder** के `Elements, Standards, व Strong-Sense Virtues` अंदरूनी मानसिक अनुशासन तैयार करते हैं। फिर **Unit 2** में **Vaidya & Erickson** के तरीके (`Explanation vs. Argument`, `Linked/Convergent Elimination Test`, और `Stage-3 Total Evidence`) से तर्क की बाहरी संरचना जांचें, और इसे **Wyss (`2014`)** व **Riggio** के जीवंत सुकराती संवाद से जोड़ें—जहाँ *Elenchus* सामने वाले की ही मान्यताओं से अहंकार तोड़कर *Aporeia* लाता है और *Republic/Meno* जैसी *Dialectic* शुरू करता है। अंत में एक एकीकृत मॉडल दिखाएं कि दोनों मिलकर ही सतही वाद-विवाद (`eristic`) से बचकर सच्ची दार्शनिक समझ देते हैं।',
        examinerNote:
          'Verify clean synthesis bridging **Lau + Paul/Elder (`Elements/Standards/Strong-Sense`)**, **Vaidya/Erickson (`Explanation/Linked–Convergent/Stage-3 Dialectics`)**, and **Wyss/Riggio (`Elenchus/Aporeia/Vlastos`)** seamlessly.',
        sourceAnchor: 'Full SBC 3 Synthesis: Lau (2011), Paul & Elder (2021), Vaidya & Erickson (2011), Wyss (2014), Riggio (2017)',
      },
    ],
  },
};

export default suite;
