import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_10',
  code: 'DSE 10',
  semester: 2,
  title: 'Epistemology',
  guideWords: 'SKEPTICISM — GETTIER — NATURALISM',
  orientation: {
    simpleOverview:
      'How do you actually know you are sitting in a room reading these words right now rather than dreaming or inside a lifelike computer simulation? Epistemology is the philosophical study of knowledge—what separates genuine knowing from lucky guessing, and how far human certainty reaches. Unit 1 stages the classic showdown between radical skepticism and G. E. Moore’s famous common-sense proof holding up his two hands. Unit 2 asks what exact ingredients turn a true belief into knowledge, moving from Gettier’s clever counterexamples to Robert Nozick’s truth-tracking theory and medieval Indian thinker Śrīharṣa’s ruthless critique of definitions. Unit 3 investigates whether knowledge rests on rock-bottom foundations or supports itself like a raft afloat at sea. Finally, Unit 4 explores naturalized epistemology, reliability, and modern experiments testing our philosophical intuitions.',
    simpleOverviewHi:
      'आपको यह पक्के तौर पर कैसे पता है कि आप अभी एक कमरे में बैठकर ये शब्द पढ़ रहे हैं, न कि कोई बेहद असली लगने वाला सपना देख रहे हैं या किसी कंप्यूटर सिमुलेशन में बंद हैं? **Epistemology** इसी सवाल की जांच करती है कि असली ज्ञान और महज़ संयोग में क्या फर्क है। Unit 1 में हम कट्टर संदेहवाद (**Skepticism**) और **G. E. Moore** के मशहूर हाथ उठाने वाले आम-समझ के सबूत की भिड़ंत देखते हैं। Unit 2 में **Gettier** दिखाते हैं कि *Justified True Belief* ज्ञान क्यों नहीं है, जबकि **Nozick** (*Truth-Tracking*) और 12वीं सदी के भारतीय दार्शनिक **Śrīharṣa** नए रास्ते खोलते हैं। Unit 3 पूछता है कि ज्ञान किसी चट्टान पर टिका है या नाव की तरह आपस में जुड़ा है, और Unit 4 **Quine**, **Goldman** व **X-Phi** के ज़रिए इसे विज्ञान और मनोविज्ञान से जोड़ता है।',
    whatIsIt:
      '**Epistemology (`DU DSE 10 / CBCS PHIL 219`, 4 Credits)** delivers an intensive analytical and comparative investigation into **what human knowledge is, whether radical skepticism can be answered, how beliefs gain justification, and whether epistemology should surrender armchair intuition to empirical cognitive psychology (`Naturalism`)**. Bridging Anglo-American classics (*G. E. Moore, Michael Huemer, Edmund Gettier, Robert Nozick, Wilfrid Sellars, Laurence BonJour, W. V. O. Quine, Alvin Goldman, Wesley Buckwalter*) directly with **12th-century Indian philosopher Śrīharṣa’s radical anti-definitional epistemology (`Jonardon Ganeri 2017`)**, DSE 10 places Indian *pramāṇa* skepticism centuries ahead of Western Gettier puzzles!',
    whyItMatters:
      'Think through four explosive epistemological puzzles central to DSE 10: *(1)* If you can’t strictly prove you aren’t a bodiless **Brain in a Vat**, does that force admitting *"I don’t know I have two hands"* (`Michael Huemer 2001`), or can **G. E. Moore** turn skeptical logic backwards with a famous **Moorean Shift**? *(2)* Why did **Edmund Gettier’s (1963)** 3-page paper shatter the 2,400-year **Justified True Belief (`JTB`)** consensus (`and how did Indian *Advaitin* **Śrīharṣa** already invent Gettier-style traps centuries earlier, as **Ganeri 2017** proves?!`), launching **Robert Nozick’s Truth-Tracking (`Sensitivity`)**? *(3)* Inside justification architecture, does **Wilfrid Sellars’s "Myth of the Given"** (`confusing mute causal senses with propositional reasons`) kill Foundationalism—or does **Laurence BonJour’s (2017)** dilemma push us between Foundationalism and Coherentism? *(4)* Should philosophy dissolve inside empirical psychology (**Quine’s Epistemology Naturalized**), anchor in reliable brain processes (**Goldman’s Reliabilism**), and question armchair **Thought Experiments (`Buckwalter 2024`)**?',
    unitArc:
      '**Unit 1 (*Introduction*)** confronts Cartesian & Closure **Skepticism** via **Michael Huemer’s (2001)** *"The Lure of Skepticism"* and **G. E. Moore’s (2008)** *"Proof of an External World"* & *"Certainty."* **Unit 2 (*The Definition of Knowledge*)** dissects **Edmund Gettier’s (1963)** *JTB* demolition alongside **Robert Nozick’s (2008)** conditional *Tracking Theory* (`denying Closure!`) and **Jonardon Ganeri’s (2017)** study of **Śrīharṣa’s** pre-Gettier *"Knowledge as Assurance"* against Nyāya. **Unit 3 (*The Question of Foundations*)** stages the **Agrippan Trilemma (`Foundationalism vs. Coherentism`)** through **Wilfrid Sellars’s (2008)** *Myth of the Given* and **Laurence BonJour’s (2017)** dialectical audit. **Unit 4 (*Naturalism*)** moves outward into **W. V. O. Quine’s (2008)** *Epistemology Naturalized*, **Alvin Goldman’s (2008)** *Process Reliabilism*, and **Wesley Buckwalter’s (2024)** metaphilosophical critique of **Thought Experiments (`X-Phi`)**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Skepticism, JTB/Gettier, Given & Naturalism Core Concepts',
        competency:
          'Reconstruct the standard **Cartesian Closure Skeptical Argument (`BIV`)** and **Moore’s Hand Proof**, state **Gettier’s (1963)** counterexamples to `JTB`, define **Sellars’s Myth of the Given**, and explain **Quine’s Naturalism** and **Goldman’s Process Reliabilism**.',
        diagnosticCheck:
          'Why does **G. E. Moore’s** *"Here is one hand..."* refuse to play the skeptic’s game by claiming he can hold external-world certainty *more strongly* than skeptical premises?',
      },
      {
        tier: 'Intermediate',
        focus: 'Tracking Theories (`Nozick`), Śrīharṣa (`Ganeri`) & Agrippan Dialectic (`BonJour`)',
        competency:
          'Analyze **Nozick’s four Tracking Conditions (`Belief, Truth, Sensitivity, Adherence`)** and see why rejecting **Epistemic Closure** saves *"I know I have hands"* even while conceding *"I don’t know I’m not a BIV!"*; reconstruct **Śrīharṣa’s** Gettier-like examples against *Nyāya*; map the **Agrippan Trilemma**.',
        diagnosticCheck:
          'Using **Nozick’s Sensitivity test (`if ¬p, wouldn’t believe p`)**, why do you pass for `"I have hands"` yet FAIL for `"I am not a Brain in a Vat"`?!',
      },
      {
        tier: 'Advanced',
        focus: 'Internalism vs. Externalism (`BonJour / Goldman / Quine`) & Experimental Epistemology',
        competency:
          'Evaluate **Jaegwon Kim’s normativity objection against Quine’s Naturalism** (`dropping "ought/justification" destroys epistemology altogether`), test **Goldman’s Reliabilism** against **BonJour’s Norman the Clairvoyant & New Evil Demon**, and assess **Buckwalter’s (2024)** audit of Gettier cross-cultural intuitions.',
        diagnosticCheck:
          'Why does **Norman the perfectly reliable clairvoyant (`ignoring his complete lack of reasons`)** pose an acute crisis for **Goldman’s externalist Reliabilism**?',
      },
      {
        tier: 'Expert',
        focus: 'Subtle Structural & Comparative Nuances',
        competency:
          'Hold sharp distinctions cleanly: **Gettier relies strictly on Fallibilism + Deductive Closure (`justifying a FALSE lemma that accidentally entails a TRUE proposition!`)**; **Śrīharṣa’s critique (`Ganeri 2017`) rejects *universal invariant definitions (`lakṣaṇa`)* of knowledge altogether, retreating to fallible practical "assurance"**; **Sellars’s attack on "The Given" does NOT force naive relativism—he defends empirical epistemic self-correction inside the *Logical Space of Reasons*!**',
        diagnosticCheck:
          'Can you explain **precisely** why **Sellars (2008)** claims *"Science is rational NOT because it rests on an un-inferred Given foundation, but because it is a **self-correcting enterprise**"*?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION (SKEPTICISM & MOORE)
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Examines philosophical skepticism (`Veil of Perception` & Brain-in-a-Vat Closure puzzles) alongside common-sense and direct-realist defenses through **Michael Huemer (2001)** (*"The Lure of Skepticism"*, Ch. II in *Skepticism and the Veil of Perception*) and **G. E. Moore (2008)** (*"Proof of an External World"* pp. 26–28 & *"Certainty"* pp. 31–34).',
      simpleIntro:
        'Think of a movie where a character wakes up only to discover their whole life was a hallucination. Skeptics turn that sci-fi chill into a logical puzzle: if all your sensory experiences would feel identical inside a vivid dream, how can you rule out that you are dreaming right now—and if you cannot rule that out, do you really know anything about the world outside your mind? Michael Huemer breaks down how skeptical arguments trap us behind a veil of private mental images. Then G. E. Moore strikes back with an unforgettable move: he holds up his hands and says, here is one hand, here is another—claiming we can be far surer of our hands than of any clever philosophical doubt.',
      simpleIntroHi:
        'किसी ऐसी फिल्म के बारे में सोचिए जहाँ मुख्य किरदार जागता है और पता चलता है कि उसकी पूरी ज़िंदगी एक डिजिटल भ्रम थी। संदेहवादी इसी डर को एक तार्किक जाल बना देते हैं: अगर किसी ’Brain-in-a-Vat’ (जार में रखे दिमाग) को भी ठीक वही अनुभव कराए जा सकते हैं जो अभी आपको हो रहे हैं, तो आप यह साबित नहीं कर सकते कि आप जार में नहीं हैं—और अगर यह नहीं पता, तो क्या आपको कुछ भी पता है? **Michael Huemer** दिखाते हैं कि इंद्रिय-छवियों का पर्दा (*Veil of Perception*) हमें कैसे फँसाता है, जबकि **G. E. Moore** मंच पर अपने दोनों हाथ उठाकर सीधा और बोल्ड जवाब देते हैं!',
      readingGuides: [
        {
          citation: 'Michael Huemer, The Lure of Skepticism (2001)',
          simpleTakeaway:
            'Huemer explains why philosophical skepticism feels so hard to beat once you accept a tempting picture of perception. If we never directly touch apples and chairs, but only see private mental snapshots inside our heads, a clever deceiver could fake those snapshots easily. Skepticism gets its bite by pairing that veil of perception with a rule saying knowledge transfers to ruling out wild alternatives.',
          deepInsight:
            'Huemer formalizes the standard skeptical argument via epistemic closure: if you know you have hands, and knowing that entails knowing you are not a disembodied brain-in-a-vat, yet you cannot know the latter, then ordinary perceptual knowledge collapses. He diagnoses the trap as indirect realism—treating sense-data as an evidentiary barrier—setting up direct realism as the cure.',
          simpleTakeawayHi:
            'Huemer बताते हैं कि संदेहवाद को हराना इतना मुश्किल क्यों लगता है जब हम यह मान लेते हैं कि हम कभी मेज़-कुर्सी को सीधे नहीं देखते, बल्कि केवल अपने दिमाग के भीतर उनकी मानसिक तस्वीरें (*sense-data*) देखते हैं। अगर हम उन तस्वीरों के पर्दे के पीछे कैद हैं, तो कोई भी उन्हें नकली बना सकता है—और **Epistemic Closure** का नियम जुड़ते ही हमारा सारा साधारण ज्ञान ढह जाता है।',
          deepInsightHi:
            'Huemer मानक संदेहवादी तर्क को **epistemic closure** के रूप में रखते हैं: यदि आप जानते हैं कि आपके पास हाथ हैं, और यह भी कि इसके लिए जार में दिमाग न होना जरूरी है, पर आप यह नहीं जान सकते कि आप जार में नहीं हैं, तो आपका साधारण ज्ञान खतरे में पड़ जाता है। वे इसकी जड़ **indirect realism** (मानसिक पर्दा) को बताकर **direct realism** को इलाज मानते हैं।',
        },
        {
          citation: 'G. E. Moore, Proof of an External World (2008)',
          simpleTakeaway:
            'Instead of debating abstract theories of reality, Moore steps up to a podium, raises both hands, and offers a crisp two-step proof: here is one hand, here is another, so at least two external objects exist. His point is not to ignore skeptics out of laziness, but to show that everyday facts have stronger evidence than skeptical premises.',
          deepInsight:
            'Moore’s proof illustrates the famous Moorean Shift: faced with an argument whose premises entail rejecting everyday knowledge, it is more rational to reject one of the skeptic’s philosophical premises than to abandon the starting certainties of common sense. Yet critics object that the proof begs the question against radical skepticism by presupposing perceptual reliability.',
          simpleTakeawayHi:
            'अमूर्त सिद्धांतों में उलझने के बजाय Moore मंच पर खड़े होकर अपने दोनों हाथ ऊपर उठाते हैं और एक दो-कदम का सीधा सबूत देते हैं: ’यह एक हाथ है, और यह दूसरा—इसलिए दुनिया में कम से कम दो बाहरी चीज़ें मौजूद हैं।’ उनका मकसद संदेहवादियों को नज़रअंदाज़ करना नहीं, बल्कि यह दिखाना है कि आम जीवन की सच्चाइयों के पक्ष में किसी भी दार्शनिक संदेह से ज़्यादा मज़बूत सबूत होते हैं।',
          deepInsightHi:
            'Moore का यह सबूत मशहूर **Moorean Shift** का उदाहरण है: जब किसी तर्क के निष्कर्ष से हमारे सबसे पक्के आम अनुभव कटते हों, तो आम ज्ञान छोड़ने के बजाय संदेहवादी के किसी एक दार्शनिक आधार को ठुकराना ज़्यादा तार्किक है। हालांकि आलोचक पूछते हैं कि क्या यह सबूत इंद्रियों की विश्वसनीयता को पहले से मान लेने (*begging the question*) का दोषी है।',
        },
        {
          citation: 'G. E. Moore, Certainty (2008)',
          simpleTakeaway:
            'Moore examines what it takes to say you know something with complete certainty, focusing on simple claims like I am standing up right now. Even if he cannot prove he is not dreaming by pointing to a single guaranteed sign, Moore argues that our certainty about ordinary physical surroundings remains more credible than the skeptic’s sweeping doubt.',
          deepInsight:
            'In Certainty, Moore distinguishes grammatical, logical, and epistemic senses of certainty and confronts the dream argument head-on. While acknowledging he lacks a strict deductive proof of not dreaming, Moore insists the skeptic also presupposes external empirical claims in formulating the skeptical scenario, exposing an internal asymmetry in the skeptic’s burden of proof.',
          simpleTakeawayHi:
            '*Certainty* में Moore ’मैं अभी खड़ा हूँ’ जैसे सरल वाक्यों के संदर्भ में जाँचते हैं कि किसी बात को पूरे यकीन से जानने का क्या मतलब है। वे मानते हैं कि उनके पास यह दिखाने का कोई पक्का गणितीय सबूत नहीं है कि वे सपना नहीं देख रहे, फिर भी अपने आसपास के ठोस माहौल का यकीन संदेहवादी के व्यापक शक से कहीं ज़्यादा भरोसेमंद बना रहता है।',
          deepInsightHi:
            'Moore निश्चितता के व्याकरणिक, तार्किक और **epistemic** अर्थों में फर्क करते हैं और *dream argument* का सीधा सामना करते हैं। खुद एक सख्त **deductive** प्रमाण न दे पाने पर भी वे दिखाते हैं कि संदेहवादी भी अपना सपना-तर्क गढ़ने के लिए बाहरी अनुभव की बातों का ही सहारा लेता है—जिससे सबूत के बोझ में एक भीतर का असंतुलन खुल जाता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Michael Huemer (2001): Anatomy of Skepticism, Veil of Perception & Closure Puzzles',
          tier: 'Basic',
          simpleBasicsHi:
            'Michael Huemer (2001) बताते हैं कि संदेहवाद हमें दो चीज़ों से फँसाता है: एक तरफ **Veil of Perception** (*Indirect Realism*—कि हम बाहर की दुनिया को सीधे नहीं, बल्कि अपने मन के अंदर की 4K टीवी स्क्रीन जैसी तस्वीरों के ज़रिए देखते हैं); और दूसरी तरफ **Epistemic Closure** (कि अगर मैं जानता हूँ मेरे पास हाथ हैं, तो मुझे यह भी जानना होगा कि मैं कोई जार में रखा दिमाग यानी *Brain-in-a-Vat / BIV* नहीं हूँ)।',
          simpleDeepHi:
            'Huemer संदेहवाद के कई रूपों (जैसे *Agrippan infinite regress* और *Dream/BIV error possibilities*) की जांच करते हैं। चूँकि एक *BIV* के पास भी बिल्कुल वही मानसिक स्क्रीन हो सकती है, इसलिए परोक्ष यथार्थवाद में फँसा दिमाग कभी साबित नहीं कर पाता कि स्क्रीन के बाहर असली बगीचा है। Huemer का मानना है कि इसे तोड़ने के लिए हमें *Direct Realism* और सामान्य समझ को वापस लाना होगा।',
          layer1_whatIsIt:
            'In Chapter II (**"The Lure of Skepticism"**) of *Skepticism and the Veil of Perception* (`2001`), epistemologist **Michael Huemer** anatomizes why radical external-world **Skepticism** feels so hypnotically hard to refute: combining **Cartesian Demon / Brain-in-a-Vat (`BIV`)** scenarios with the **Epistemic Closure Principle** (`If you know P, and know P entails ¬BIV, you must know ¬BIV!`) AND classical **"Veil of Perception"** indirect realism (`assuming we directly know only private internal sense-ideas, leaving outer physical chairs forever hidden behind a mental curtain!`).',
          layer2_whyItMattersAndAnalogy:
            'Picture locking yourself inside a windowless room staring solely at a flawless 4K television screen showing a sunny garden (`your private "sense-data" — Indirect Realism`). Could an evil prankster unplug the outdoor camera and loop realistic digital CGI inside the monitor without changing a single pixel you see?! **Wait (`Huemer 2001`):** *If* you truly accept you only ever look at a private inner TV screen (**The Veil of Perception**), **you can NEVER peek behind the screen to check whether a real tree stands outside!** Worse still, run the Skeptic’s 3-step trap: *(1)* If I know `"I have two hands"`, and I know having hands entails `"I’m NOT a handless Brain-in-a-Vat"`, then I know `"I’m NOT a BIV"`. *(2)* Yet I *don’t* know I’m not a BIV (`experiences match identically!`). *(3)* ∴ **I don’t even know I have two hands!**',
          layer3_deepMechanism:
            'Master **Huemer’s (`2001, Ch. II`) typology of skeptical engines**:\n**(1) Infinite Regress / Agrippan Criteria:** Any justification J demands supporting criterion C₁, triggering regress, circle, or arbitrary stop.\n**(2) The Contextual / Error Possibility (`Dream / BIV`) Argument:** Demands **ruling out skeptical alternatives** whose sensory appearances are qualitatively indistinguishable from normal life.\n**(3) The *Veil of Perception* Assumption (`Descartes/Locke error`):** Treating perceptual awareness strictly as **mediated mental objects ("representations / sense-data")** blocking direct acquaintance with chairs and tables—Huemer later dismantles this via **Direct Realism + Phenomenal Conservatism** (`seemings yield non-inferential prima facie justification unless defeated!`).',
          layer4_dialecticalObjections:
            'Wait—even if Huemer rejects indirect *"sense-data screens"* via **Direct Realism**, radical skeptics strike right back with **Hallucination / Vivid BIV symmetry**: *Wait—even on Direct Realism, couldn’t an indistinguishable hallucination produce the **exact identical internal seeming** right now?!* Huemer responds in later chapters (`& Moore right next!`) that **asymmetrical positive "seemings"** (`having non-defeated direct perceptual seeming "here is a tree"` without positive reason to think I’m a BIV) shift rational burden onto skeptics rather than granting hypothetical fantasies equal epistemic weight!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Huemer 2001`):** Distinguish carefully between **Pyrrhonian Epoche (`suspending judgment evenly due to equipollence / Agrippan regress`)** and **Cartesian / Closure BIV Skepticism (`requiring certainty / eliminating indistinguishable alternatives`)**—and remember **Indirect Realism ("Veil of Perception")** practically gifts victory to the skeptic!',
          primarySource: 'Michael Huemer (2001), Skepticism and the Veil of Perception, Chapter II ("The Lure of Skepticism")',
          recallAnchor: '**Huemer (2001):** Skepticism thrives on **Closure (`K(h) & K(h→¬sk) → K(¬sk)`) + Indistinguishable BIV Alternatives + "Veil of Perception" (`indirect sense-ideas`)**.',
        },
        {
          id: 'u1_c2',
          name: 'G. E. Moore (2008): Proof of an External World & The Moorean Shift',
          tier: 'Intermediate',
          simpleBasicsHi:
            'G. E. Moore (2008) संदेहवादी के उसी तार्किक नियम को पलट देते हैं जिसे **Moorean Shift** कहते हैं। संदेहवादी और Moore दोनों मानते हैं कि ’अगर मुझे पता है मेरे पास हाथ हैं, तो मुझे पता है मैं *BIV* नहीं हूँ’। संदेहवादी कहता है: ’तुम्हें *BIV* न होने का सबूत नहीं पता, इसलिए तुम्हें हाथ भी नहीं पता!’ Moore पलटकर कहते हैं: ’मुझे अपने दोनों हाथ बिल्कुल साफ दिख रहे हैं—यह बात तुम्हारे किसी भी संदेहवादी सिद्धांत से ज़्यादा पक्की है, इसलिए मैं *BIV* नहीं हूँ!’',
          simpleDeepHi:
            'Moore दिखाते हैं कि उनका ’Here is one hand’ वाला तर्क एक सख्त प्रमाण की तीनों शर्तें पूरी करता है (आधार निष्कर्ष से अलग है, आधार सच में ज्ञात है, और निष्कर्ष उससे निकलता है)। वे मानते हैं कि कुछ सीधे अनुभव बिना किसी और सबूत की अनंत श्रृंखला के भी पक्के जाने जा सकते हैं—हालांकि संदेहवादी इसे हमेशा *circular* मानकर चुनौती देते हैं।',
          layer1_whatIsIt:
            'In his legendary papers *"Proof of an External World"* (`pp. 26–28`) and *"Certainty"* (`pp. 31–34`, Sosa et al. 2008), Cambridge philosopher **G. E. Moore** shocks generations of philosophers by marching onstage, holding up both hands, and declaring calmly: **"Here is one hand... and here is another! Hands exist outside our minds; ∴ at least two external things exist!"**—not as naive dismissal of logic, **but as a rigorous epistemic inversion called *The Moorean Shift*: ordinary perceptual truths (`"I am holding up a hand right now"`) stand vastly MORE certain than abstract skeptical premises!**',
          layer2_whyItMattersAndAnalogy:
            'Notice the exact logical magic trick happening between the **Skeptic** and **G. E. Moore**! Both agree completely on one shared valid conditional: **`If I know I have hands, then I know I’m NOT dreaming / NOT a BIV!`** Now watch! Every valid deduction faces two choices: keep the premises and accept the conclusion (**Modus Ponens**), OR flip the deduction backwards to reject a suspect premise (**Modus Tollens**)! The Skeptic uses *"I might be dreaming"* to knock down *"I know I have hands"*. **Moore grins and performs the *Moorean Shift***: *"Hold on! Look how shaky philosophical skepticism’s abstract premise is compared to the rock-solid common-sense fact that I am standing here holding up a hand! **Clearly `I know I have hands` is MORE CERTAIN than your clever dream argument (`Certainty`, pp. 31–34), so BY YOUR OWN LOGIC your skeptical premise MUST BE FALSE!**"*',
          layer3_deepMechanism:
            'Master **Moore’s two technical papers (`2008, pp. 26–34`)**:\n**(1) Conditions of Rigorous Proof (*Proof of an External World*, pp. 26–28):** Moore proves his hand deduction satisfies all **three strict rules of valid proof**: *(a)* Premise (`"Here is one hand"`) differs cleanly from Conclusion (`"External things exist"`); *(b)* Premise is **known with certainty** (`not merely assumed!`); *(c)* Conclusion **follows deductively** from premises.\n**(2) Why Can’t Moore "Prove" the Premise `"Here Is One Hand"`?** Because **not every true known thing requires prior deductive proof** (`blocking infinite regress`!)—knowing `"I have a hand"` is immediate direct perceptual knowledge!\n**(3) *Certainty* (`pp. 31–34`) & Reversing Skeptical Modus Tollens:** Facing Russell’s objection (*"Maybe you’re dreaming!"*), Moore observes **no philosophical argument pretending I might be dreaming now carries anywhere near the epistemic certainty of immediate perceptual observation `"I am standing right here speaking!"`**—forcing the **Moorean Shift** cleanly!',
          layer4_dialecticalObjections:
            'Critics (**Barry Stroud, Crispin Wright**) level the famous **"Transmission Failure / Begging the Question"** charge against Moore: *"Look—holding up your hand (`E`) already presupposes external world reliability (`¬Dream/¬BIV`)! If a listener already doubts whether experiences come from a dream, citing ‘Here is a hand’ fails to transmit non-question-begging warrant against the skeptical hypothesis!"* Defenders (`Pryor, Huemer`) answer via **Dogmatism / Immediate Justification**: Moore needn’t persuade a committed BIV fan rhetorically—he strictly proves **knowing ordinary truths without prior anti-skeptic proof remains rationally warranted**!',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Proof vs. Proving Everything`):** NEVER accuse **G. E. Moore** of saying *"Skeptics are dumb so I don’t need arguments"* OR *"I can prove I’m not dreaming without senses"*! Explicitly cite **Moore’s three exact criteria of proof (`different premise/conclusion, known premise, valid deduction`)**, his admission that **`"Here is one hand"` itself goes un-proven yet *known***, and the exact **Moorean Shift (`comparing relative certainty of common sense vs. philosophical premise`)**!',
          primarySource: 'G. E. Moore (2008), "Proof of an External World" (pp. 26–28) & "Certainty" (pp. 31–34)',
          recallAnchor: '**G. E. Moore (2008):** **"Here is one hand"** (`satisfies 3 proof rules; premise known directly without infinite proof`) + **Moorean Shift** (`"I have hands" stands MORE CERTAIN than abstract skeptical premises!`).',
        },
        {
          id: 'u1_c3',
          name: 'Evaluating the Skeptical Dilemma: Closure, Fallibilism & Realism (`Unit 1 Bridge`)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Huemer और Moore को साथ रखने पर **Epistemology** का एक बड़ा तिकोना संकट (**Master Trilemma**) दिखता है। इन तीन आकर्षक बातों में से कोई एक ज़रूर टूटेगी: (1) **Closure** सही है, (2) हम यह नहीं जान सकते कि हम *BIV* नहीं हैं, और (3) हम जानते हैं कि हमारे पास हाथ हैं। संदेहवादी (3) को छोड़ते हैं, Moore और Huemer (2) को नकारते हैं, और आगे Robert Nozick (1) यानी *Closure* को ही छोड़ देंगे!',
          simpleDeepHi:
            'यहाँ एक और अहम फर्क उभरता है: संदेहवाद अक्सर चुपचाप **Infallibilism** की शर्त रख देता है (’कुछ जानने का मतलब है कि गलती की 0% संभावना हो’)। इसके उलट Moore और Huemer **Fallibilism** अपनाते हैं—यानी मानवीय ज्ञान पूरी तरह भरोसेमंद हो सकता है, भले ही सैद्धांतिक तौर पर भ्रम की कोई दूर की कल्पना की जा सके।',
          layer1_whatIsIt:
            'Putting **Michael Huemer (2001)** alongside **G. E. Moore (2008)** frames **Epistemology’s Master Trilemma**: out of three deeply appealing claims—**(1) Closure holds (`if K(h) & K(h→¬BIV), then K(¬BIV)`), (2) We cannot know `¬BIV` (`indistinguishable appearances`), and (3) We know ordinary truths (`"I have hands"`)**—logically **at least ONE must bend!** Unit 1–2 explores *each* bold escape route!',
          layer2_whyItMattersAndAnalogy:
            'Look at the **three famous philosophical exits** from this exact triangle (launching Units 1, 2, and 4 directly!):\n- **Exit 1 — Skepticism (`Bite the Bullet`):** Keep (1) Closure + Keep (2) Ignorance of `¬BIV` ⇒ Surrender (3): *"Nobody knows ordinary hands!"*\n- **Exit 2 — Moorean Dogmatism (`Huemer / Moore`):** Keep (1) Closure + Keep (3) Knowledge of hands ⇒ Reject (2): *"Yes, via hands I DO know I’m not a BIV (`even without proving ¬BIV independently first`)"!*\n- **Exit 3 — Nozick’s Tracking (`Unit 2 preview!`):** Keep (2) Ignorance of `¬BIV` (`un-sensitive!`) + Keep (3) Knowledge of hands ⇒ **Deny (1) Epistemic Closure**!',
          layer3_deepMechanism:
            'Synthesize **how Unit 1 primes the entire course**:\n- **Infallibilism vs. Fallibilism:** Skepticism thrives on sneaking **Infallibilism** (`"knowing P requires 100% impossibility of error"`). Moore and Huemer embrace modest **Fallibilism** (`justification can hold reliably even while logical conceivability of freak BIVs remains`)—which immediately unleashes **Unit 2’s Gettier crisis** (`when fallible justified true belief strikes accidental luck!`).\n- **Direct Realism vs. Indirect Realism:** Huemer exposes how **Lockean/Cartesian Indirect Realism (`Veil of Perception`)** locks minds inside private illusions permanently, proving external realism needs immediate non-inferential perceptual warrant.',
          layer4_dialecticalObjections:
            'Contextualists (`Stewart Cohen, Keith DeRose`) add a linguistic twist: *"Maybe everyday speakers apply ‘know’ loosely in normal contexts (`Moore right in coffee shops!`), while skeptics jack standards up unattainably inside philosophy seminars (`Skeptic right in seminars!`)."* Huemer (`2001`) rejects Contextualism fiercely as sacrificing objective truth-standards purely to soothe intuitions, insisting **ordinary Moorean common sense defeats skepticism objectively**.',
          layer5_expertFrontierAndTrap:
            '**Cross-Unit Clarity:** Memorize the **3-way Skeptical Inconsistent Triad (`Closure, No K(¬BIV), K(Hands)`)** cleanly—because **Huemer/Moore** deny **`No K(¬BIV)`**, while **Nozick (`Unit 2`)** denies **`Closure`**!',
          primarySource: 'Michael Huemer (2001), Ch. II; G. E. Moore (2008), pp. 26–34',
          recallAnchor: '**Skeptical Triad:** `K(Hands)` + `Closure` + `¬K(¬BIV)` clash! **Skeptic** sacrifices `K(Hands)`; **Moore/Huemer** keep `Closure` & claim `K(¬BIV)`; **Nozick (Unit 2)** rejects **`Closure`**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'The Cartesian–Closure Skeptical Argument (`Analyzed by Michael Huemer 2001`)',
          proponent: 'Radical Epistemic Skeptic (reconstructed in Huemer 2001, Ch. II)',
          sourceWork: 'Michael Huemer (2001), Skepticism and the Veil of Perception, Ch. II',
          premises: [
            'P1 (BIV Indistinguishability): Sensory experiences produced by real physical chairs/hands are internally indistinguishable from cunning computer stimulation inside a Brain-in-a-Vat (`BIV`), giving zero sensory proof against `BIV` ⇒ ¬ K(¬ BIV).',
            'P2 (Epistemic Closure Principle): Whenever a rational subject knows P (`"I have hands"`) and recognizes P logically entails Q (`"I am not a handless BIV"`), she must also know Q: [K(P) ∧ K(P → Q)] → K(Q).',
            'P3 (Veil of Perception Reinforcement): On indirect representationalism, the mind directly accesses strictly internal ideas/appearances, never verifying correspondence behind the veil.',
          ],
          bridgeRule:
            'Applying deductive *Modus Tollens* to Closure (`P2`): since knowing external hands requires knowing you aren’t a handless BIV (`P1`), lacking the latter strips the former.',
          conclusion:
            'Therefore, ordinary human beings fail to possess genuine knowledge of everyday physical objects (`¬K(Hands)`).',
          classicObjection:
            '**G. E. Moore’s Shift & Huemer’s Direct Realism**: Knowing `"I have two hands"` rests vastly *more securely* than questionable skeptical Closure/Veil premises (`turning Modus Tollens backwards into Moorean Modus Ponens!`).',
          counterReply:
            'Hard skeptics (`Stroud`) argue claiming `"Here is a hand"` begs the question against BIV doubts unless independent non-circular verification defeats the Veil—pushing Unit 2 & 3 into **Tracking** and **Foundationalism** debates.',
          simpleSummaryHi:
            'Michael Huemer (2001) दिखाते हैं कि Cartesian संदेहवाद हमारे अंदरूनी अनुभव के **BIV** जैसा होने और **Epistemic Closure (`अगर K(P) और P → Q तो K(Q)`)** को जोड़कर काम करता है: चूँकि हमें यह नहीं पता कि हम बिना हाथ वाले BIV नहीं हैं, इसलिए हमें यह भी नहीं पता कि हमारे पास हाथ हैं। Indirect Realism का **Veil of Perception** इसे और गहरा कर देता है क्योंकि मन सीधे सिर्फ अंदरूनी तस्वीरों को देखता है। इसके जवाब में Moore और Huemer कहते हैं कि हाथ होने का ज्ञान किसी दर्शन की अटकल से कहीं ज़्यादा पक्का है, जबकि Stroud जैसे कट्टर संदेहवादी आरोप लगाते हैं कि बाहर की दुनिया को बिना अलग सबूत के मान लेना circular (begging the question) है।',
        },
        {
          id: 'u1_a2',
          title: 'G. E. Moore’s External-World Proof & Relative-Certainty "Moorean Shift"',
          proponent: 'G. E. Moore (2008)',
          sourceWork: '"Proof of an External World" (pp. 26–28) & "Certainty" (pp. 31–34)',
          premises: [
            'P1 (Three Proof Criteria): Valid proof requires (a) premise distinct from conclusion, (b) genuinely known premise, and (c) deductive validity.',
            'P2 (Direct Perceptual Knowledge): Looking carefully at my raised hands in bright light yields direct certain knowledge: "Here is one hand, and here is another" (`without needing prior deductive proof — blocking infinite regress`).',
            'P3 (Comparative Epistemic Weight — *Certainty*): Everyday common-sense certainty (`"I am standing speaking here now"`) holds markedly higher rational credibility than abstract philosophical arguments purporting `"maybe I am dreaming!"`',
          ],
          bridgeRule:
            'Where a common-sense perceptual claim contradicts a philosophical skeptical deduction, rationality mandates rejecting the less-certain abstract philosophical premise.',
          conclusion:
            'Therefore, external physical objects exist (`Proof of External World`), and skeptical dream premises collapse under the **Moorean Shift**.',
          classicObjection:
            'Epistemologists (`Crispin Wright`) charge **"Transmission Failure"**: warrant for `"Here is a hand"` already presupposes no-dream/external-world trust, failing to justify `¬Dream` non-circularly.',
          counterReply:
            'Immediate-justification theorists (`Pryor, Huemer`) respond that perceptual seemings grant non-inferential default justification cleanly *until* positive evidence shows deception—no circular pre-check required!',
          simpleSummaryHi:
            'G. E. Moore अपने External-World Proof में साफ रोशनी में दोनों हाथ दिखाकर दावा करते हैं कि यह पक्का ज्ञान है कि हाथ मौजूद हैं, और एक सही तर्क के तीनों नियम (अलग premise, ज्ञात premise, और valid deduction) यहाँ पूरे होते हैं। इसके अलावा वे **Moorean Shift** से दिखाते हैं कि जब कोई दार्शनिक संदेहवाद रोज़मर्रा के पक्के सच (`"मैं यहाँ खड़ा हूँ"`) से टकराए, तो ज़्यादा कमजोर दार्शनिक premise को ही छोड़ना समझदारी है। हालांकि Crispin Wright **Transmission Failure** की आलोचना करते हैं कि हाथ दिखने का भरोसा पहले ही बिना सपने वाली दुनिया को मानकर चलता है, जिस पर Pryor और Huemer जवाब देते हैं कि आँखों का सीधा दिखना बिना किसी विरोधी सबूत के अपने आप शुरुआती जायज आधार (default justification) देता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Veil of Perception (`Indirect Realism`)',
          tradition: 'Modern Epistemology Critique (Michael Huemer 2001)',
          literalMeaning: 'Mental curtain of private sense-ideas separating minds from physical objects.',
          technicalMeaning: 'Representationalist trap holding we immediately perceive strictly private mental copies (`sense-data`), inadvertently locking out empirical verification of external tables/hands.',
          simpleMeaningHi:
            '**Veil of Perception (`Indirect Realism`)** वह जाल है जहाँ हम बाहरी मेज़-कुर्सी के बजाय सीधे अपने मन की निजी तस्वीरों (`sense-data`) को देखते हैं, जिससे बाहरी दुनिया की सच्चाई की जांच करना नामुमकिन हो जाता है और Direct Realism से अलग संदेहवाद जीतता है।',
          contrastTerm: 'Direct Realism / Naive Realism',
          sourceAnchor: 'Michael Huemer (2001), Ch. II',
        },
        {
          term: 'Epistemic Closure Principle',
          tradition: 'Contemporary Skepticism Debate (Huemer / Nozick)',
          literalMeaning: 'Knowledge extends cleanly across known logical entailments.',
          technicalMeaning: 'Principle stating `[K(P) & K(P → Q)] → K(Q)`: exploited by Cartesian skeptics against `¬BIV`, championed by Mooreans, and explicitly rejected by Robert Nozick’s Tracking Theory.',
          simpleMeaningHi:
            '**Epistemic Closure Principle (`[K(P) & K(P → Q)] → K(Q)`)** कहता है कि अगर आप P जानते हैं और जानते हैं कि P से Q निकलता है तो आप Q भी जानते हैं—जिसका इस्तेमाल संदेहवादी `¬BIV` के खिलाफ और Mooreans उसके पक्ष में करते हैं, जबकि Nozick इसे छोड़ देते हैं।',
          contrastTerm: 'Nozickian Closure Failure',
          sourceAnchor: 'Huemer (2001); Nozick (2008), pp. 255–279',
        },
        {
          term: 'The Moorean Shift',
          tradition: 'Common-Sense Epistemology (G. E. Moore 2008)',
          literalMeaning: 'Flipping a skeptic’s Modus Tollens deduction backwards via relative certainty.',
          technicalMeaning: 'Responding to `K(Hands) → K(¬BIV), ¬K(¬BIV) ⊢ ¬K(Hands)` by observing `K(Hands)` stands *far more certain* than skeptical premises—converting conclusion cleanly into `K(¬BIV)`!',
          simpleMeaningHi:
            '**The Moorean Shift** संदेहवादी के *Modus Tollens* को पलटने की चाल है: चूँकि सामान्य ज्ञान (`"मेरे हाथ हैं"`) किसी दार्शनिक संदेहवादी बात से कहीं ज़्यादा पक्का है, इसलिए संदेह की बात को ही गलत माना जाता है।',
          contrastTerm: 'Cartesian Radical Doubt (`Modus Tollens`)',
          sourceAnchor: 'G. E. Moore (2008), Certainty, pp. 31–34',
        },
        {
          term: 'Fallibilism vs. Infallibilism',
          tradition: 'Contemporary Epistemology (Huemer / Gettier setup)',
          literalMeaning: 'Knowledge without absolute mathematical impossibility of error.',
          technicalMeaning: 'Infallibilism equates knowledge with zero conceivable chance of error (`handing victory to skepticism`); Fallibilism grants justified beliefs can count as knowledge even while logically fallible (`triggering Gettier luck puzzles`).',
          simpleMeaningHi:
            '**Fallibilism vs. Infallibilism** का फर्क यही है कि Infallibilism गलती की शून्य गुंजाइश माँगकर संदेहवाद को जिता देता है, जबकि **Fallibilism** मानता है कि गलती की हल्की संभावना रहते हुए भी जायज विश्वास ज्ञान बन सकता है (`जिससे Gettier की समस्या जन्म लेती है`)।',
          contrastTerm: 'Cartesian Indubitable Certainty',
          sourceAnchor: 'Huemer (2001); Gettier (1963)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: THE DEFINITION OF KNOWLEDGE (GETTIER, NOZICK, ŚRĪHARṢA)
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'The Definition of Knowledge',
      whatThisUnitCovers:
        'Examines the breakdown of the classical tripartite definition (`JTB`) and rival post-Gettier rescues across traditions via **Edmund Gettier (1963)** (*"Is Justified True Belief Knowledge?"*, *Analysis* 23(6): 121–123), **Robert Nozick (2008)** (*"Knowledge and Skepticism"*, pp. 255–279), and **Jonardon Ganeri (2017)** (*"Śrīharṣa’s Dissident Epistemology: Of Knowledge as Assurance"*, *Oxford Handbook of Indian Philosophy*).',
      simpleIntro:
        'Suppose a broken clock happens to stop at 3:15, and you glance at it at exactly 3:15—your belief about the time is both true and backed by a usually reliable clock, yet nobody calls that real knowledge! For centuries, philosophers thought knowledge meant simply Justified True Belief (JTB). In a three-page bombshell, Edmund Gettier wrecked that formula with clever cases of double luck where you end up right for the wrong reasons. Robert Nozick responds by requiring beliefs to track the truth across nearby possibilities, while Jonardon Ganeri introduces 12th-century Indian thinker Śrīharṣa, who uncovered Gettier-like traps centuries earlier while dismantling Nyāya definitions of knowledge.',
      simpleIntroHi:
        'मान लीजिए एक खराब घड़ी ठीक 3:15 पर रुक गई है, और आप ठीक 3:15 पर उस घड़ी को देखकर मान लेते हैं कि सवा तीन बजे हैं—आपका विश्वास सच भी है और एक भरोसेमंद दिखती घड़ी पर टिका है, पर क्या कोई इसे असली ज्ञान कहेगा? सदियों से माना जाता रहा कि ज्ञान का मतलब **Justified True Belief (JTB)** है। लेकिन **Edmund Gettier** ने सिर्फ तीन पन्नों के एक लेख में किस्मत के ऐसे संयोग (**Double Luck**) दिखाए जिन्होंने JTB की धज्जियाँ उड़ा दीं। इसके जवाब में **Robert Nozick** ने **Truth-Tracking** का सिद्धांत दिया, जबकि **Jonardon Ganeri** हमें 12वीं सदी के भारतीय दार्शनिक **Śrīharṣa** से मिलाते हैं जिन्होंने Gettier से 800 साल पहले ठीक यही पहेलियाँ खोज निकाली थीं!',
      readingGuides: [
        {
          citation: 'Edmund Gettier, Is Justified True Belief Knowledge? (1963)',
          simpleTakeaway:
            'Gettier shattered a two-thousand-year-old recipe for knowledge using two simple stories about lucky accidents. Suppose a friend gives you good reason to think Jones owns a Ford, so you infer either Jones owns a Ford or Brown is in Barcelona—and it turns out Jones does not, yet Brown happens by sheer coincidence to be in Barcelona. Your belief is justified and true, yet clearly not knowledge.',
          deepInsight:
            'Gettier exploits two assumptions: fallibilism (justification does not guarantee truth) and closure of justification under entailment. Because a justified false belief can entail a truth that holds for completely unrelated reasons, JTB leaves an open gap for epistemic luck, triggering decades of post-Gettier attempts to add an anti-luck or safety condition.',
          simpleTakeawayHi:
            'Gettier ने दो हजार साल पुराने ज्ञान के फॉर्मूले को संयोग से सच हुई दो आसान कहानियों से तोड़ दिया। मान लीजिए बॉस के भरोसे और खुद जेब में गिने हुए 10 सिक्कों से आप मानते हैं कि ’जोन्स को नौकरी मिलेगी, जिसके पास 10 सिक्के हैं’—और संयोग से जोन्स की जगह *आपको* नौकरी मिल जाए और आपकी जेब में भी 10 सिक्के हों! आपका विश्वास उचित भी था और सच भी निकला, पर ज्ञान बिल्कुल नहीं था।',
          deepInsightHi:
            'Gettier दो नियमों का इस्तेमाल करते हैं: **fallibilism** (उचित कारण होने पर भी कोई विश्वास झूठा हो सकता है) और **closure of justification under entailment**। जब किसी गलत लेकिन उचित आधार से कोई ऐसा निष्कर्ष निकाला जाए जो बिल्कुल किसी अनजानी वजह से सच निकल आए, तो **JTB** में **epistemic luck** घुस आती है—जिसने इसके बाद ’anti-luck’ शर्तों की लंबी खोज शुरू की।',
        },
        {
          citation: 'Robert Nozick, Knowledge and Skepticism (2008)',
          simpleTakeaway:
            'Nozick replaces standard justification with truth-tracking: you know something only if your belief acts like a good thermometer—if the truth had been different, you would not have believed it, and if it holds in slightly varied circumstances, you still believe it. Cleverly, this lets you know you have hands without needing to know you are not a brain in a vat.',
          deepInsight:
            'Nozick’s tracking account pairs sensitivity (if ¬p were true, S would not believe p) with adherence across close possible worlds. Because the brain-in-a-vat world is too remote to undermine sensitivity for ordinary beliefs, yet our belief in not being envatted fails sensitivity, Nozick rescues everyday knowledge by boldly denying epistemic closure.',
          simpleTakeawayHi:
            'Nozick पारंपरिक justification की जगह **Truth-Tracking** रखते हैं: आप तभी कुछ जानते हैं जब आपका विश्वास एक अच्छे थर्मामीटर जैसा काम करे—अगर सच अलग होता तो आप उसे न मानते, और अगर सच थोड़ा बदलकर भी बना रहे तो आप उसे मानते रहें। इसकी चतुराई यह है कि आप जान सकते हैं कि आपके पास हाथ हैं, बिना यह जाने कि आप जार में रखे दिमाग नहीं हैं।',
          deepInsightHi:
            'Nozick का मॉडल संभावित दुनियाओं (*possible worlds*) में **sensitivity** (यदि ¬p होता, तो S p को न मानता) और **adherence** को जोड़ता है। चूँकि ’दिमाग जार में होने’ की दुनिया बहुत दूर की है, वह सामान्य ज्ञान की *sensitivity* नहीं बिगाड़ती; लेकिन ’मैं जार में नहीं हूँ’ पर खुद *sensitivity* फेल हो जाती है—जिससे Nozick **epistemic closure** को नकारकर आम ज्ञान बचा लेते हैं।',
        },
        {
          citation: 'Jonardon Ganeri, Śrīharṣa’s Dissident Epistemology: Of Knowledge as Assurance (2017)',
          simpleTakeaway:
            'Long before Gettier, the 12th-century Indian philosopher Śrīharṣa spotted the exact same flaw in classical Indian definitions of knowledge. Imagine mistaking shimmering fog for smoke and correctly guessing there is fire—your guess happens to be true, yet it is sheer luck. Śrīharṣa argued that knowledge cannot be neatly defined by rules; instead, we treat beliefs as knowledge when they give practical assurance.',
          deepInsight:
            'Ganeri reconstructs Śrīharṣa’s Khaṇḍanakhaṇḍakhādya as a radical critique of Nyāya causal definitions of pramā (veridical cognition). By generating Gettier-style counterexamples (e.g., mistaking dust for smoke over a hidden fire) and regress puzzles around defining rightness, Śrīharṣa anticipates modern skepticism toward conceptual analysis and proposes an anti-essentialist, pragmatic model of knowledge as assured inquiry.',
          simpleTakeawayHi:
            'Gettier से सदियों पहले 12वीं सदी के भारतीय दार्शनिक Śrīharṣa ने भारतीय ज्ञान-परिभाषाओं में ठीक यही कमी पकड़ ली थी। सोचिए कि आप दूर उड़ती धूल या कोहरे को धुआँ समझकर अनुमान लगा लें कि वहाँ आग है—और संयोग से वहाँ सचमुच आग छिपी हो! Śrīharṣa ने कहा कि ज्ञान को सख्त नियमों में नहीं बाँधा जा सकता; हम उन विश्वासों को ज्ञान मानते हैं जो व्यावहारिक भरोसा (**Assurance**) देते हैं।',
          deepInsightHi:
            'Ganeri *Khaṇḍanakhaṇḍakhādya* को *Nyāya* की **pramā** परिभाषाओं के एक क्रांतिकारी खंडन के रूप में पेश करते हैं। Gettier जैसे उदाहरण (कोहरे को धुआँ समझना या जुए में कौड़ियों का तुक्का) और परिभाषा के अनंत दोष दिखाकर Śrīharṣa आधुनिक परिभाषा-विरोधी दर्शन से पहले ही ज्ञान का एक व्यावहारिक **assurance model** देते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Edmund Gettier (1963): Refuting Justified True Belief (`JTB`) via Fallible Epistemic Luck',
          tier: 'Basic',
          simpleBasicsHi:
            'Edmund Gettier (1963) ने ढाई पन्नों के अपने ऐतिहासिक लेख में साबित किया कि **Justified True Belief (JTB)** ज्ञान के लिए काफी नहीं है। चाहे Smith और Jones के **10 Coins** वाला किस्सा हो या Brown के **Barcelona** में होने का संयोग—दोनों में कर्ता के पास अच्छा सबूत (*fallible justification*) होता है, पर उसकी बुनियादी बात झूठी निकलती है और उसका आखिरी वाक्य किसी बिल्कुल दूसरी वजह से सच हो जाता है!',
          simpleDeepHi:
            'इस ’Double Luck’ में पहले बुरी किस्मत से सबूत धोखा देता है, और फिर अच्छी किस्मत से निष्कर्ष सच हो जाता है। इसके लिए Gettier केवल दो बातें मानते हैं: पहली, कोई उचित विश्वास भी झूठा हो सकता है (**Fallibilism**); और दूसरी, अगर किसी उचित विश्वास से तार्किक रूप से कोई दूसरी बात निकलती है तो वह भी उचित होती है। यह संयोग **JTB ≠ Knowledge** साबित कर देता है।',
          layer1_whatIsIt:
            'In a legendary three-page paper (*"Is Justified True Belief Knowledge?"*, *Analysis* 1963, pp. 121–123), **Edmund Gettier** refuted the 2,400-year tripartite consensus defining Knowledge (**S knows P ↔ P is true, S believes P, and S is justified in believing P — `JTB`**) using two unforgettable **Double-Luck Counterexamples**: combining **(1) Fallible Justification (`having strong rational warrant for a FALSE belief`)** + **(2) Deductive Entailment (`deducing a distinct conclusion that turns out TRUE strictly by freak coincidence`)**—producing **Justified True Belief that is emphatically NOT Knowledge!**',
          layer2_whyItMattersAndAnalogy:
            'Walk through **both classic Gettier (1963) bombshells**:\n- **Case I (`Smith, Jones & 10 Coins`):** Company boss assures Smith that Jones will get the job, AND Smith personally counted **10 coins** inside Jones’s pocket (`strong fallible warrant`!). Smith rightly deduces: **"`The man who will get the job has 10 coins in his pocket`"** (`justified!`). Twist: **Smith himself secretly wins the job**—*AND unbeknownst to Smith, Smith happens to carry **10 coins in his own pocket**!* Look: Smith’s proposition IS **True**, **Believed**, and **Justified (`via deductive entailment from well-supported evidence`)**—yet Smith clearly had **ZERO Knowledge** (pure double accident)! \n- **Case II (`Jones owns a Ford OR Brown is in Barcelona`):** Seeing Jones always driving a Ford (`really Jones sold it & drove a rental!`), Smith playfully picks a totally random city—*Barcelona*—deducing **`(Jones owns a Ford) ∨ (Brown is in Barcelona)`**. Amazingly, Brown *just happened* to fly randomly into Barcelona! Again **JTB holds cleanly (`Zero Knowledge!`)**.',
          layer3_deepMechanism:
            'Trace **Gettier’s two explicit structural assumptions (`1963, p. 121`)**:\n**(1) Fallibilism Principle:** It is wholly possible for a person to be **Epistemically Justified** in believing a proposition Q that is **actually FALSE** (`boss misled Smith; stopped clock reading 12:00 at exact 12:00 noon!`).\n**(2) Justification Closure Principle:** If S is justified in believing Q, and Q logically entails R, and S cleanly deduces R from Q, then S is **equally justified in believing R**.\n**(3) Anatomy of Gettier Luck (`Double Luck: Bad Luck + Canceling Good Luck`):** Bad luck turns intermediate premise Q **false** (`Jones lost the job`); freak unrelated coincidence turns derived conclusion R **true** (`Smith secretly held 10 coins too`), exposing why `JTB` needs either a **4th "No False Lemma / Anti-Luck" condition** or complete **Modal Restructuring (`Nozick`)**!',
          layer4_dialecticalObjections:
            'Early defenders tried patching `JTB` cheaply via **"No False Lemmas (`JTB + Never infer through ANY false belief`)"**! Later epistemologists (**Keith Lehrer’s Nogot/Havit, Alvin Goldman’s Fake Barn County**) swiftly proved **fake-barn cases need ZERO conscious false inference**: looking straight at **the one single real barn** standing amid **99 identical cardboard movie-set barn facades** gives direct perceptual belief *zero false reasoning steps*—yet **still fails Knowledge (`environmental luck!`)**!',
          layer5_expertFrontierAndTrap:
            '**#1 Gettier Exactness Guard (`1963`):** NEVER claim **Gettier** refuted `JTB` using **completely irrational wild guesses**! Every Gettier counterexample works *precisely* because the protagonist holds **strong legitimate *Fallibilist Justification* (`not blind guessing!`)**—and remember **"No False Lemmas"** fails Fake Barn cases later too!',
          primarySource: 'Edmund Gettier (1963), "Is Justified True Belief Knowledge?," Analysis 23(6): 121–123',
          recallAnchor: '**Gettier (1963):** **Fallible Justification** (for *false* premise) + **Deductive Closure** + **Freak Coincidental Truth** = **JTB ≠ Knowledge** (`10 coins / Barcelona`).',
        },
        {
          id: 'u2_c2',
          name: 'Robert Nozick (2008): Truth-Tracking Theory (`Sensitivity`) & Rejecting Closure',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Gettier और संदेहवाद दोनों को एक साथ हराने के लिए Robert Nozick (2008) ने **Tracking Theory** दिया: S जानता है कि p केवल तब जब (1) p सच हो, (2) S मानता हो कि p, (3) **Sensitivity** (अगर p सच न होता, तो S उसे न मानता), और (4) **Adherence** (थोड़े बदले हालातों में भी अगर p सच होता, तो S उसे मानता)। Gettier के मामलों में अगर सिक्के न होते तब भी Smith वही मानता—इसलिए *Sensitivity* उन्हें ज्ञान होने से रोक देती है!',
          simpleDeepHi:
            'इसी *Sensitivity* से Nozick **Epistemic Closure** को खारिज करते हैं: मेरे पास हाथ हैं यह ज्ञान *sensitive* है (अगर हाथ न होते तो मुझे न दिखते), पर ’मैं BIV नहीं हूँ’ *sensitive* नहीं है (क्योंकि BIV होने पर भी मुझे हाथ दिखते!)। हालांकि इससे एक अजीब नतीजा (**’Abominable Conjunction’**) निकलता है: ’मैं जानता हूँ मेरे पास हाथ हैं, पर मैं यह नहीं जानता कि मैं बिना हाथों वाला BIV नहीं हूँ!’',
          layer1_whatIsIt:
            'In *"Knowledge and Skepticism"* (`Sosa et al. 2008, pp. 255–279`; *Philosophical Explanations*), **Robert Nozick** scraps internal "Justification" entirely to conquer **BOTH Gettier AND Skepticism** in one bold **Subjunctive/Modal Tracking Formula**: S knows p if and only if: **(1) p is true**, **(2) S believes p**, **(3) Sensitivity (`If p weren’t true, S wouldn’t believe p` — ¬ p □→ ¬ B(p))**, and **(4) Adherence (`If p were true, S would believe p` — p □→ B(p))** (*indexed cleanly to S’s exact belief-forming **Method M***)!',
          layer2_whyItMattersAndAnalogy:
            'Watch how **Nozick’s Sensitivity Condition (`#3`)** effortlessly slices through **Gettier** AND **Sketpics’ Closure Trap** like a laser:\n- **Why Gettier Smith FAILS:** Suppose Smith had *no* 10 coins in his pocket (**¬ p**): Smith would *still* look at Jones’s fake 10 coins and **STILL believe p!** (`Fails Sensitivity: ¬ p ¬□→ ¬ B(p)` ⇒ **No Knowledge!**)\n- **Why You KNOW "I Have Hands":** If somehow a bear bit off your hand (`nearest possible world where ¬Hands`), you’d instantly look down screaming `"My hand’s gone!"` (`wouldn’t believe Hands` ⇒ **Passes Sensitivity ⇒ YES Knowledge!**)\n- **Why You DON’T Know "I Am Not a BIV" (`Exploding Closure!`):** Look at the nearest possible world where `¬(not a BIV)` (`i.e., you **ARE** a Brain-in-a-Vat!`): because the scientist feeds identical nerve signals, **you would STILL believe `"I’m not a BIV"`!** (`Fails Sensitivity` ⇒ **No Knowledge of ¬BIV**!). **Shocker:** **Knowledge IS NOT Closed under Known Entailment** (`you CAN know Hands WITHOUT knowing ¬BIV!`)!',
          layer3_deepMechanism:
            'Master **Nozick’s (`2008, pp. 255–279`) four conditions + two nuances**:\n**(1) Four Subjunctive Conditions:** `1. p holds`, `2. S believes p`, `3. ¬p □→ ¬B(p)` (**Sensitivity** — tracks falsehood across nearest ¬p worlds!), `4. p □→ B(p)` (**Adherence** — tracks truth stably across nearby p worlds!).\n**(2) Indexing to Method *M* (`Grandmother Case`):** A grandmother sees her healthy grandson walking and believes `"he’s alive"`; had he died secretly, relatives would have lied gently so she *still* believed via family phone calls! Does she fail Sensitivity seeing him alive directly? **NO (`Nozick indexes Method M: using eyesight directly, had he not been alive in front of her, she wouldn’t see him!`)**.\n**(3) Radical Anti-Closure Consequence:** Notice **Sensitivity fails upward onto `¬BIV`** precisely because **"nearest `BIV` worlds"** jump straight to vat-hallucination illusions, whereas **"nearest `no-hands` worlds"** involve ordinary real accidents without sci-fi brains in vats!',
          layer4_dialecticalObjections:
            'Critics (**Saul Kripke**, **Ernest Sosa**, **Keith DeRose**) slam **Nozick’s Rejection of Closure** as an **"Abominable Conjunction"**: *How on earth can anyone coherently state `"I KNOW I have two hands (`P`), and I know having hands entails I’m NOT a handless Brain-in-a-Vat (`P → ¬BIV`), YET I DO NOT KNOW I’m not a handless BIV"`?!* Plus **Kripke’s Fake-Barn Trap** showed Nozick’s adherence/method rules falter oddly on **Fake Barn (`red-barn vs. any-barn`)** deductions (`knowing "this is a red barn" yet failing "this is a barn"` if all fake barns weren’t painted red)!',
          layer5_expertFrontierAndTrap:
            '**Critical Conditional Trap (`Sensitivity ≠ Contraposition`):** Watch closely in subjunctive logic! In standard indicative `→`, `A → B` equals `¬B → ¬A` (`contraposition`). **In Lewis/Nozick Counterfactual `□→`, Sensitivity (`¬p □→ ¬B(p)`) does NOT automatically match standard implication (`so Closure fails`!)**—AND always recall the famous **"Abominable Conjunction" critique** targeting Nozick!',
          primarySource: 'Robert Nozick (2008), "Knowledge and Skepticism," Epistemology: An Anthology, pp. 255–279',
          recallAnchor: '**Nozick (2008):** `Belief + Truth + Sensitivity (¬p □→ ¬Bp) + Adherence (p □→ Bp)` via Method `M` → Saves `K(Hands)`, fails `K(¬BIV)` by **rejecting Epistemic Closure** (`"Abominable Conjunction"` hazard!).',
        },
        {
          id: 'u2_c3',
          name: 'Jonardon Ganeri (2017): Śrīharṣa’s Pre-Gettier Refutation of Nyāya & "Knowledge as Assurance"',
          tier: 'Expert',
          simpleBasicsHi:
            'Jonardon Ganeri (2017) दिखाते हैं कि 12वीं सदी के बनारस में Advaita दार्शनिक **Śrīharṣa** ने अपनी किताब *Khaṇḍanakhaṇḍakhādya* में Gettier से 800 साल पहले ठीक वैसी ही पहेलियाँ बनाई थीं! जैसे कोई तार्किक व्यक्ति दूर पहाड़ी पर कोहरे या मच्छरों के झुंड को गलती से धुआँ समझ ले और कह दे कि वहाँ आग है—और संयोग से नीचे सचमुच आग जल रही हो; या कोई जुआरी बंद मुट्ठी की कौड़ियों का सही तुक्का लगा दे!',
          simpleDeepHi:
            'Śrīharṣa केवल Nyāya की *pramā* परिभाषाओं को नहीं तोड़ते, बल्कि किसी भी सख्त और अंतिम परिभाषा (*Lakṣaṇa-Khaṇḍana*) की संभावना पर ही सवाल उठाते हैं। इसकी जगह वे एक लचीला, व्यावहारिक मॉडल देते हैं: ज्ञान कोई अटूट तार्किक कवच नहीं, बल्कि अनुभव और जांच से मिला एक कामचलाऊ भरोसा (**Knowledge as Assurance**) है।',
          layer1_whatIsIt:
            'In *"Śrīharṣa’s Dissident Epistemology: Of Knowledge as Assurance"* (*Oxford Handbook of Indian Philosophy*, 2017), **Jonardon Ganeri** unveils an astonishing historical discovery transforming Unit 2: **nearly EIGHT CENTURIES before Edmund Gettier (1963)**, twelfth-century Indian Advaitin dialectician **Śrīharṣa (*Khaṇḍanakhaṇḍakhādya*)** shattered the *Nyāya* school’s tidy definitions of **knowledge (*pramā*)** using the **EXACT same Double-Luck Gettier structure** (*the Gambler’s Five-Shells Lucky Guess* & *Fog-Mistaken-for-Smoke Fire Case*!), concluding playfully that **no airtight definitional boundary (`lakṣaṇa`) captures knowledge—leaving human life strictly with provisional, fallible *Assurance*!**',
          layer2_whyItMattersAndAnalogy:
            'Read **Śrīharṣa’s two devastating pre-Gettier puzzles (`Ganeri 2017`)** straight out of 12th-century Benares (`matching Gettier 1963 cleanly!`):\n1. **The Smoke–Fog Illusion (`Gettier Accidental Inference`):** Looking across a misty mountain valley, a logician sees billowing white **morning fog (`really NOT fire-smoke!`)**, mistakes it cleanly for **smoke**, applies valid Nyāya *vyāpti* (`"Wherever smoke sits, fire burns!"`), and concludes **`"There is fire on that mountain!"`** Just by sheer coincidence, **fire IS secretly burning hidden behind the fog!** Just like Gettier’s Smith (`10 coins`), the thinker enjoys **True Cognition (`yathārtha`) arrived via standard inferential reasoning—yet holds ZERO genuine *Pramā* Knowledge!**\n2. **The Gambler’s Fist (`Lucky Match`):** A gambler closes his eyes, guesses *"My opponent holds **five cowrie shells** in his closed fist!"*, and by sheer chance wins the bet (`exactly 5 shells!` — *matching true reality without grounding!*). Notice **Nyāya** struggled patching *pramā* definitions (`"true, non-erroneous cognition produced by reliable causal defects-free *pramāṇas*"`) against Śrīharṣa’s relentless counterexamples!',
          layer3_deepMechanism:
            'Master **Śrīharṣa’s (`via Ganeri 2017`) radical epistemological turn**:\n**(1) Demolition of Necessary-and-Sufficient Definitions (`Lakṣaṇa-Khaṇḍana`):** Anticipating post-Gettier frustration (`& Timothy Williamson’s "Knowledge First" humility!`), Śrīharṣa attacks *every* technical *Nyāya* patch (`adding "defect-free instrument" *adoṣa* or "correspondence" *tadvati tat-prakārakatva*`), generating counterexamples every time a patch tries closing luck out!\n**(2) Why "Knowledge as Assurance" Replaces Invariant Definition:** Stripped of rigid analytical guarantees, **what remains practically across inquiry?** Simply **pragmatic, revisable *Assurance* (`belief sufficient for practical human action and conversation here and now — *vyavahāra*, NEVER guaranteed against radical external luck or metaphysical refutation!`)**.\n**(3) Advaitin Skeptical Dialectic (*Khaṇḍana* Method):** Like **Nāgārjuna** and **Gorgias**, Śrīharṣa uses the opponent’s *own* Nyāya logical standards destructively (**Vaitaṇḍika / Non-Thesis Refutation**) strictly to humble pluralist metaphysical pride so non-dual self-luminous awareness shines!',
          layer4_dialecticalObjections:
            '**Navya-Nyāya (`Gaṅgeśa Upādhyāya`!)** fought back heroically for three centuries right after Śrīharṣa—forging ultra-precise relational logic (**Navya-Nyāya**) defining **Absence of *Defective Causal Factors* (`doṣa-abhāva`) + Causal Veridicality** (`comparable to Goldman’s Process Reliabilism!`) to fence out the Smoke–Fog counterexample cleanly! **Ganeri (2017)** shows this Indian Śrīharṣa ↔ Gaṅgeśa battle anticipated the entire post-1963 Western Gettier literature (`causal, tracking, safety, assurance debates`)!',
          layer5_expertFrontierAndTrap:
            '**Cross-Cultural Capstone Precision (`Ganeri 2017`):** Be able to cite **BOTH Śrīharṣa’s Mist/Fog-over-Fire case AND Gambler’s 5-Shells case**, clarify *precisely* why Śrīharṣa rejects rigid **Definitional Guarantees (`lakṣaṇa`)** in favor of revisable practical **Assurance** (`echoing Advaita’s provisional status of vyāvahārika cognition!`), and note **Gaṅgeśa’s Navya-Nyāya causal rebuttal**!',
          primarySource: 'Jonardon Ganeri (2017), "Śrīharṣa’s Dissident Epistemology: Of Knowledge as Assurance," Oxford Handbook of Indian Philosophy',
          recallAnchor: '**Śrīharṣa (`Ganeri 2017`):** Invented Gettier 800 years before 1963 (**Fog-mistaken-for-Smoke over hidden Fire + Gambler’s 5 Shells**), exploding rigid `pramā` definitions into fallible **Assurance**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Edmund Gettier’s Counterexample Argument Against Justified True Belief (`JTB`)',
          proponent: 'Edmund Gettier (1963)',
          sourceWork: '"Is Justified True Belief Knowledge?," Analysis 23(6): 121–123',
          premises: [
            'P1 (Tripartite Target): The classical `JTB` account asserts S knows p if and only if p is true, S believes p, and S is justified in believing p.',
            'P2 (Two Bridging Principles): *(a)* Fallible justification permits S to be justified in believing a **false** proposition q (`e.g. Jones gets the job and has 10 coins`); *(b)* If S is justified in q and competently deduces r from q, S holds justification for r (`"The winner has 10 coins"` / `"Ford ∨ Barcelona"`).',
            'P3 (Double-Luck Construction): Whenever q happens false (`Smith actually wins`) yet an unknown hidden coincidence makes r true (`Smith unexpectedly has 10 coins too!`), Smith possesses genuine `JTB` for r strictly by freak coincidence—manifestly lacking Knowledge.',
          ],
          bridgeRule:
            'A single genuine counterexample exhibiting all necessary-and-sufficient conditions of a definition (`JTB`) while clearly failing the target concept (`Knowledge`) refutes the definition.',
          conclusion:
            'Therefore, **Justified True Belief is NOT sufficient for Knowledge** (`requiring anti-luck, tracking, or causal reliability repairs`).',
          classicObjection:
            'Early responses proposed **"No False Lemmas"** (`add Condition 4: belief must not rest on any false premise q`).',
          counterReply:
            'Fake-Barn County cases (`Goldman`) and **Śrīharṣa’s** deeper skepticism defeat `"No False Lemmas"` cleanly (`direct eyesight on the single real barn among 99 facades uses ZERO false steps yet still fails knowledge by environmental luck!`).',
          simpleSummaryHi:
            'Edmund Gettier (1963) साबित करते हैं कि क्लासिक **JTB (`Justified True Belief`)** ज्ञान की पूरी परिभाषा नहीं हो सकता, क्योंकि **Fallibilism** की वजह से कोई किसी गलत बात (`q`: Jones को नौकरी मिलेगी) को जायज मान सकता है और उससे निकले नतीजे (`r`: जिसके 10 सिक्के हैं उसे नौकरी मिलेगी) तक सही तर्क से पहुँच सकता है—और फिर किसी अनजान संयोग से खुद Smith के जेब में 10 सिक्के होने से `r` सच निकल जाता है। इस तरह सारी शर्तें पूरी होकर भी सिर्फ संयोग से सच होने की वजह से वह ज्ञान नहीं कहलाता। शुरू में लोगों ने **"No False Lemmas"** की चौथी शर्त जोड़नी चाही, पर Goldman के Fake-Barn County और **Śrīharṣa** की पुरानी मिसालों ने इसे भी तोड़ दिया।',
        },
        {
          id: 'u2_a2',
          title: 'Robert Nozick’s Subjunctive Tracking Solution Against Both Gettier and Skepticism',
          proponent: 'Robert Nozick (2008)',
          sourceWork: '"Knowledge and Skepticism," Epistemology: An Anthology, pp. 255–279',
          premises: [
            'P1 (Tracking Conditions): Knowledge requires belief matching truth subjunctively across nearby worlds via Method M: **Sensitivity** (`if p weren’t true, S wouldn’t believe p`: ¬ p □→ ¬ B(p)) and **Adherence** (`if p were true cleanly nearby, S would still believe p`).',
            'P2 (Gettier Exclusion): In Gettier scenarios (`Smith 10 coins, Fake Barns, Stopped Clock`), had the truth failed (`¬p`), Smith would STILL believe p via the misleading clue (`failing Sensitivity`).',
            'P3 (Closure Rejection & Skeptic Split): Because checking **"not-a-BIV"** leaps to distant vat worlds where sensations still fool us (`failing Sensitivity`), whereas checking **"I have hands"** tracks ordinary bodily worlds sensitively, K(Hands) holds *without* K(¬ BIV).',
          ],
          bridgeRule:
            'Whenever Sensitivity evaluates counterfactual proximity differently for ordinary empirical claims than for radical global skeptical possibilities, **Epistemic Closure fails**.',
          conclusion:
            'Therefore, Nozick’s **Truth-Tracking Theory** dissolves Gettier cases AND rescues everyday knowledge (`Hands`) while candidly conceding ignorance regarding indistinguishable global illusions (`¬BIV`).',
          classicObjection:
            'Kripke, Sosa, and DeRose indict denying Closure as yielding the **"Abominable Conjunction"** (*"I know I have two hands, yet I don’t know I’m not a handless BIV"*), plus Kripke’s colored-barn contradiction.',
          counterReply:
            'Nozick defends non-closure as the precise structural reason skepticism feels simultaneously seductive (`we can’t track ¬BIV`) yet impotent against ordinary perception (`we track hands sensitively!`).',
          simpleSummaryHi:
            'Robert Nozick Gettier की समस्या और संदेहवाद दोनों से एक साथ निपटने के लिए Method `M` पर टिकी दो शर्तें रखते हैं: **Sensitivity (`अगर p झूठ होता तो S इसे न मानता`)** और **Adherence (`अगर p सच होता तो S इसे मानता`)**। Gettier मामलों (`10 सिक्के, Fake Barns, रुकी हुई घड़ी`) में अगर बात झूठ भी होती तो इंसान वही मानता रहता, इसलिए वे ज्ञान नहीं गिने जाते; इसी तरह सामान्य बातों (`हाथ होना`) में हम संवेदनशील हैं पर दूर की BIV दुनिया में हम वही भ्रम मानते रहेंगे, इसलिए **Epistemic Closure** को छोड़कर दोनों बातें संभल जाती हैं। हालांकि Kripke, Sosa और DeRose इसे **"Abominable Conjunction"** (`मुझे पता है मेरे हाथ हैं पर यह नहीं पता कि मैं BIV नहीं हूँ`) कहकर घेरते हैं, जिसे Nozick संदेहवाद की ताकत और कमजोरी दोनों का सही नक्शा बताकर स्वीकार करते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Gettier Double-Luck Counterexample',
          tradition: 'Post-1963 Analytic Epistemology (Edmund Gettier 1963)',
          literalMeaning: 'Justified false premise accidentally coinciding with unrelated truth.',
          technicalMeaning: 'Demonstrates `JTB` is insufficient for Knowledge via Fallibilism + Closure (`10 coins / Barcelona`), initiating decades of epistemic anti-luck, tracking, and virtue epistemology.',
          simpleMeaningHi:
            '**Gettier Double-Luck Counterexample** दिखाता है कि Fallibilism और Closure के चलते एक जायज पर गलत आधार से निकला विश्वास संयोग से सच होने पर भी ज्ञान नहीं बनता, जिससे `JTB` अपर्याप्त साबित होता है।',
          contrastTerm: 'Infallible Epistemic Warrant',
          sourceAnchor: 'Edmund Gettier (1963), Analysis 23(6): 121–123',
        },
        {
          term: 'Sensitivity Condition (`Truth-Tracking`)',
          tradition: 'Externalist Modal Epistemology (Robert Nozick 2008)',
          literalMeaning: 'Would you still believe p if p happened to be false?',
          technicalMeaning: 'Subjunctive conditional `¬p □→ ¬B(p)` (via Method M): distinguishes real knowledge (`hands`) from Gettier luck and `¬BIV`, forcing Nozick’s famous rejection of Epistemic Closure.',
          simpleMeaningHi:
            '**Sensitivity Condition (`¬p □→ ¬B(p)`)** पूछती है कि अगर `p` झूठ होता तो क्या आप फिर भी `p` मानते? यह शर्त Gettier संयोग और `¬BIV` को अलग करती है, पर इसकी वजह से Nozick को **Epistemic Closure** छोड़ना पड़ता है।',
          contrastTerm: 'Safety Condition / Epistemic Closure',
          sourceAnchor: 'Robert Nozick (2008), pp. 255–279',
        },
        {
          term: 'The Abominable Conjunction',
          tradition: 'Critique of Closure Failure (DeRose / Kripke on Nozick)',
          literalMeaning: 'Claiming to know hands while admitting ignorance of handless BIV status.',
          technicalMeaning: 'Notorious intuitive cost resulting when Nozick drops Closure (`"I know I’m standing in Delhi, yet don’t know I’m not dreaming on Mars"`).',
          simpleMeaningHi:
            '**The Abominable Conjunction** वह अजीब कीमत है जो Nozick को Closure छोड़ने पर चुकानी पड़ती है: *"मुझे पता है कि मैं दिल्ली में खड़ा हूँ, पर यह नहीं पता कि मैं मंगल पर सोया हुआ BIV नहीं हूँ"*।',
          contrastTerm: 'Closure-Preserving Skepticism or Mooreanism',
          sourceAnchor: 'Nozick (2008) / Skepticism literature',
        },
        {
          term: 'Śrīharṣa’s *Pramā* Critique & "Assurance"',
          tradition: 'Indian Advaita–Dissident Epistemology (Jonardon Ganeri 2017)',
          literalMeaning: 'Pre-Gettier demolition of rigid knowledge definitions into practical trust.',
          technicalMeaning: '12th-century thinker Śrīharṣa exposed *Nyāya* via Fog-mistaken-for-Smoke over real Fire and Gambler’s 5 Shells, arguing invariant definitions (`lakṣaṇa`) collapse into fallible pragmatic **Assurance**.',
          simpleMeaningHi:
            '12वीं सदी के भारतीय दार्शनिक **Śrīharṣa** ने *Nyāya* के पक्के ज्ञान लक्षणों (*lakṣaṇa*) को कोहरे को धुआँ समझकर आग निकालने और जुआरी के 5 कौड़ियों वाले Gettier-जैसे उदाहरणों से तोड़ा, और इंसान के पास केवल व्यावहारिक भरोसे (**Assurance**) को बचा बताया।',
          contrastTerm: 'Navya-Nyāya Causal Definitions (*Gaṅgeśa*)',
          sourceAnchor: 'Jonardon Ganeri (2017), Oxford Handbook of Indian Philosophy',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: THE QUESTION OF FOUNDATIONS (SELLARS & BONJOUR)
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'The Question of Foundations',
      whatThisUnitCovers:
        'Unpacks the **Regress Problem of Justification** (`Foundationalism vs. Coherentism`) and the decisive assault on naive empiricism via **Wilfrid Sellars (2008)** (*"Does Empirical Knowledge Have a Foundation?"*, pp. 94–98 — **The Myth of the Given**) and **Laurence BonJour (2017)** (*"The dialectic of foundationalism and coherentism"*, *Blackwell Guide to Epistemology*, pp. 117–142).',
      simpleIntro:
        'Ask a curious child why? enough times, and every answer sparks another question. Beliefs work the same way: if Belief A is justified by Belief B, and B by C, where does the chain end? Ancient skeptics argued there are only three messy exits—an endless regress, a circular loop, or an arbitrary stop. Foundationalists answer that basic sensory experiences halt the chain safely like concrete footings beneath a house. In this unit, Wilfrid Sellars attacks that idea as the Myth of the Given, arguing a raw sensation cannot justify anything unless you already possess concepts, while Laurence BonJour weighs coherentism—a web of mutually supporting beliefs—against revised forms of foundationalism.',
      simpleIntroHi:
        'किसी जिज्ञासु बच्चे से हर जवाब पर ’क्यों?’ सुनते रहिए, तो हर उत्तर एक नए सवाल को जन्म देता है। विश्वासों के साथ भी यही होता है: अगर विश्वास A का कारण B है और B का C, तो यह कड़ी कहाँ रुकेगी? पुराने संदेहवादियों ने कहा कि इसके तीन ही बुरे नतीजे (**Agrippan Trilemma**) हैं: अनंत सिलसिला, गोल चक्कर, या मनमानी रोक। **Foundationalists** कहते हैं कि सीधे इंद्रिय-अनुभव इस कड़ी को ज़मीन की तरह रोक लेते हैं। इस unit में **Wilfrid Sellars** उस विचार पर **Myth of the Given** कहकर हमला करते हैं, जबकि **Laurence BonJour** एक तैरते बेड़े जैसे आपसी जुड़ाव (**Coherentism**) और परिष्कृत आधारवाद के बीच की लड़ाई समझाते हैं।',
      readingGuides: [
        {
          citation: 'Wilfrid Sellars, Does Empirical Knowledge Have a Foundation? (2008)',
          simpleTakeaway:
            'Sellars challenges the comforting idea that pure sensory flashes—just feeling redness—can automatically anchor all our knowledge without help from language or concepts. A parrot or thermometer reacts to red light without knowing anything. To justify a belief, an experience must enter the logical space of reasons, where we can question, infer, and defend claims.',
          deepInsight:
            'Sellars dismantles the Myth of the Given—the claim that non-conceptual episodes can be both causally immediate and epistemically authoritative. Justification requires placing beliefs within the normative space of reasons rather than mere causal impact. Rather than flatly rejecting foundations, Sellars reinterprets observation reports as reliable social-conceptual responses whose authority depends on broader background competence.',
          simpleTakeawayHi:
            'Sellars इस आरामदायक विचार को चुनौती देते हैं कि शुद्ध इंद्रिय-झलक—जैसे बस ’लालपन’ महसूस करना—बिना भाषा या **concepts** की मदद के हमारे पूरे ज्ञान की नींव बन सकती है। एक तोता या थर्मामीटर भी लाल रंग या गर्मी पर प्रतिक्रिया करता है, पर उसे ’ज्ञान’ नहीं होता! किसी अनुभव को सबूत बनने के लिए **logical space of reasons** में आना ज़रूरी है, जहाँ हम तर्क दे और सवाल पूछ सकें।',
          deepInsightHi:
            'Sellars **Myth of the Given** का खंडन करते हैं—यानी यह भ्रम कि बिना सोच-विचार और **concepts** (*non-conceptual*) वाले अनुभव एक साथ मात्र भौतिक कारण भी हों और ज्ञान को सही ठहराने वाले अधिकारी भी। वे आधारों को पूरी तरह खत्म करने के बजाय अवलोकन को एक सामाजिक-व्यावहारिक अभ्यास के रूप में देखते हैं, और विज्ञान को उसकी खुद को सुधारने की क्षमता पर टिका मानते हैं।',
        },
        {
          citation: 'Laurence BonJour, The Dialectic of Foundationalism and Coherentism (2017)',
          simpleTakeaway:
            'BonJour maps the classic tug-of-war over how beliefs get justified. If foundations cannot stop the endless why? chain without seeming arbitrary, maybe beliefs support one another like interlocking planks in a raft floating at sea (coherentism). Yet pure coherence seems cut off from the real world—pushing BonJour to explore whether direct conscious awareness can safely anchor us after all.',
          deepInsight:
            'BonJour frames the epistemic regress problem (Agrippan trilemma) and systematically evaluates classical foundationalism against coherentism. After exposing coherentism’s vulnerability to the input and alternative-coherent-systems objections, he probes modest foundationalism and direct acquaintance with one’s own conscious states as ways to combine rational non-arbitrariness with world-directed constraint.',
          simpleTakeawayHi:
            'BonJour यह दिखाते हैं कि विश्वासों को सही ठहराने की रस्साकशी कैसे चलती है। अगर कच्ची नींव मनमानी लगे, तो शायद सारे विश्वास समुद्र में तैरती नाव की लकड़ियों की तरह एक-दूसरे को संभालते हैं (**Coherentism**)। पर शुद्ध सामंजस्य बाहरी दुनिया से कटा हुआ एक सुसंगत सपना भी हो सकता है—इसलिए BonJour आखिर में पूछते हैं कि क्या खुद अपनी चेतना का सीधा अनुभव हमें सुरक्षित नींव दे सकता है।',
          deepInsightHi:
            'BonJour **epistemic regress problem** को रखकर शास्त्रीय आधारवाद और सुसंगतवाद (*coherentism*) का बारीक मूल्यांकन करते हैं। *Coherentism* के खिलाफ **input objection** और **alternative coherent systems** जैसी कमज़ोरियाँ दिखाने के बाद वे नरम आधारवाद और अपने मानसिक अनुभवों से सीधे परिचय (**direct acquaintance**) की संभावना तलाशते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Wilfrid Sellars (2008): Refuting "The Myth of the Given" & The Logical Space of Reasons',
          tier: 'Basic',
          simpleBasicsHi:
            'Wilfrid Sellars (2008) ने Locke, Russell और Ayer के इस विचार को **Myth of the Given** कहकर तोड़ा कि बिना किसी सोच या भाषा के मिलने वाले कच्चे ’sense-data’ (जैसे सिर्फ एक लाल धब्बा दिखना) हमारे ज्ञान की अटल नींव हो सकते हैं। एक स्मोक-अलार्म भी धुएँ पर बजता है, पर वह कुछ ’जानता’ नहीं! किसी अनुभव के आधार पर दावा करने के लिए हमें पहले से ’लाल’, ’रोशनी’ और ’भ्रम’ जैसे **concepts** जानने पड़ते हैं।',
          simpleDeepHi:
            'Sellars का कहना है कि ’जानना’ दिमाग में न्यूरॉन चलने की कोई जैविक घटना नहीं है—बल्कि यह किसी दावे को **Logical Space of Reasons** (जहाँ कारण दिए और माँगे जाते हैं) में रखना है। इसका मतलब यह नहीं कि इंद्रियों का कोई रोल नहीं, बल्कि विज्ञान किसी अटल निचली फर्श पर नहीं टिकता; वह एक **self-correcting enterprise** है जो किसी भी पुराने अवलोकन को ज़रूरत पड़ने पर खुद सुधार सकता है।',
          layer1_whatIsIt:
            'In his landmark excerpt *"Does Empirical Knowledge Have a Foundation?"* (`Sosa et al. 2008, pp. 94–98`, from *Empiricism and the Philosophy of Mind*), **Wilfrid Sellars** explodes classical empiricist foundationalism (**Locke, Russell, Ayer’s raw *"sense-data"***) as **"The Myth of the Given"**: exposing the fatal confusion between **(1) non-conceptual causal sensory hits (`a sharp photon tickling the retina`)** and **(2) conceptually articulated *epistemic justification* operating strictly inside the normative "Logical Space of Reasons"!**',
          layer2_whyItMattersAndAnalogy:
            'Imagine claiming a newborn kitten or colorblind smoke-alarm `"knows"` the kitchen is crimson! Why can’t raw unconceptualized red patches (`mere sense stimulation without knowing what "red" or "lighting conditions" mean`) serve as foundational `"Given"` premises guaranteeing `"I see a red apple"`?! Look at **Sellars’s famous diagnosis (`pp. 94–98`)**: *either* that inner sensory feeling carries **zero propositional/conceptual content** (`like a thermometer mercury column or parrot squawking "Red!"` — so it **cannot logically justify** anything at all!), *OR* it ALREADY carries **learned conceptual/linguistic competence** (`grasping color categories, lighting illusions — meaning it is **NOT pre-conceptual "Given"** anymore!`)! Classic empiricism tries greedily to get **justification without concepts (`impossible conflation of Causation with Reason!`)**.',
          layer3_deepMechanism:
            'Master **Sellars’s (`2008, pp. 94–98`) three lasting insights**:\n**(1) The Naturalistic Fallacy in Epistemology (`Logical Space of Reasons`):** Characterizing a state as *knowing* isn’t giving a raw biological causal description (`neurons firing`); it places that episode inside the **"Logical Space of Reasons, of justifying and being able to justify what one says!"**\n**(2) The *Givenness* Dilemma (`Sellarsian Fork`):** No purely non-epistemic, non-conceptual sensory impulse can justify epistemic beliefs (`only beliefs/conceptualized claims justify beliefs!`).\n**(3) Self-Correction Metaphor (`Not Foundation Stones, But Self-Correcting Enterprise!`):** Closing `pp. 97–98` memorably, Sellars rejects classical static building foundations (`"Science stands solidly NOT because every brick rests on an infallible Given floor, **but because empirical knowledge is a self-correcting enterprise capable of putting ANY claim in jeopardy—though not ALL at once!**"`).',
          layer4_dialecticalObjections:
            '**Moderate Foundationalists (`Laurence BonJour later!`, `Michael Huemer`, `Ernest Sosa`)** push hard against Sellars’s *“Only a belief can justify a belief”* slogan (**Donald Davidson’s later twist!**): *Wait—when you feel acute toothache pain or see bright yellow clearly, isn’t that non-belief conscious **experience itself** providing genuine rational justification (rather than blind arbitrary belief)?!* **Sellars’s defenders (`McDowell`)** clarify: raw causal physics doesn’t justify, **yet conceptual perceptual openness (`already saturated with passive conceptual capacities!`)** reconciles experience with the Space of Reasons cleanly!',
          layer5_expertFrontierAndTrap:
            '**#1 Sellarsian Exam Trap (`What Sellars Rejects`):** NEVER misread **Wilfrid Sellars (2008)** as saying *"We should abandon empirical science or deny physical reality causes sensations!"* Sellars explicitly welcomes sensory causal inputs (`non-epistemic triggers`) AND champions **science’s empirical rationality (`"a self-correcting enterprise"`!)**—his razor target is **strictly the "Myth of the Given" (`treating raw un-conceptualized senses as self-justifying foundational truths!`)**.',
          primarySource: 'Wilfrid Sellars (2008), "Does Empirical Knowledge Have a Foundation?," Epistemology: An Anthology, pp. 94–98',
          recallAnchor: '**Sellars (2008):** **Myth of the Given** confuses raw sensory causation with normative **Logical Space of Reasons**; science endures NOT via static infallible floors, **but as a self-correcting enterprise**!',
        },
        {
          id: 'u3_c2',
          name: 'Laurence BonJour (2017): The Epistemic Regress Problem (Agrippan Trilemma)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Laurence BonJour (2017) **Epistemic Regress Problem** की चार ही संभावनाएँ गिनते हैं: या तो कारणों की कड़ी अनंत चलती रहे, या गोल घूमकर वापस आए, या किसी मनमाने बिंदु पर रुक जाए, या फिर कुछ ऐसे **Basic Beliefs** हों जो खुद अपनी रोशनी से चमकते हों (**Foundationalism**)। इसके ठीक उलट **Coherentism** (Neurath की समुद्र में तैरती नाव की तरह) कहता है कि कोई एक ईंट सबसे नीचे नहीं, बल्कि सभी विश्वास एक जाल में एक-दूसरे को थामते हैं।',
          simpleDeepHi:
            'BonJour दोनों पक्षों की कमज़ोरियाँ तौलते हैं: मजबूत आधारवाद **Myth of the Given** और मेटा-विश्वासों के नए *regress* में फँसता है (’यह कैसे पता कि यह अनुभव सच की गारंटी है?’); वहीं शुद्ध *Coherentism* के सामने तीन बड़े खतरे हैं—बाहरी दुनिया के अनुभव (**Input**) को कैसे शामिल करे, एक ही जैसे दो काल्पनिक सुसंगत किस्सों (**Alternative Coherent Systems**) में से किसे चुने, और क्या सुसंगतता ही सच का रास्ता है।',
          layer1_whatIsIt:
            'In *"The dialectic of foundationalism and coherentism"* (*Blackwell Guide to Epistemology*, 2017, pp. 117–142), **Laurence BonJour** presents the rigorous logical engine driving the entire foundations battle (**The Epistemic Regress Argument / Agrippan Trilemma**): If knowing/justifying belief B₁ requires holding inferential reason B₂, and B₂ requires B₃... how does justification avoid crashing into **(1) Infinite Regress**, **(2) Vicious Circularity**, **(3) Unjustified Dogmatic Stop**, OR **(4) Non-Inferential Basic Beliefs (`Foundationalism`)** vs. **(5) Holistic Mutual System Support (`Coherentism`)**?!',
          layer2_whyItMattersAndAnalogy:
            'Ask a skeptical five-year-old *"Why?"* across four steps: *"Why think Socrates is mortal?"* → `"Because all humans die."` *"Wait—how do you justify THAT?!"* → `"Biology medical journals!"` *"Why trust journals?!"*... Notice **four structural exits** on **BonJour’s (`2017`) map**: *(A)* Keep giving excuses forever (`Infinite Regress — impossible for finite human minds!`); *(B)* Loop straight back around onto `"journals are right because Socrates is mortal!"` (`Crude small-loop Circularity — worthless!`); *(C)* Slam your fist yelling `"STOP ASKING!"` (`Arbitrary Dogmatism — unjustified!`); OR build one of **Epistemology’s two grand rival architectures**: **Foundationalism** (`solid self-justifying floor stopping regress honestly`) vs. **Holistic Coherentism** (`Otto Neurath’s boat repaired cleanly at sea without ever touching dry bottom land!`).',
          layer3_deepMechanism:
            'Trace **BonJour’s (`2017, pp. 117–142`) exact internal anatomy of BOTH rivals**:\n**(1) Classical vs. Weak/Moderate Foundationalism:**\n  - *Classical (`Descartes`):* Basic beliefs are **infallible, indubitable (`sense-data` / *"I think"*)**—criticized fiercely via **Sellars’s Myth of the Given** AND failing to bridge outward onto physical apples cleanly!\n  - *Moderate Foundationalism:* Basic beliefs enjoy *defeasible* non-inferential warrant (`until defeated`), yet STILL confront BonJour’s crisp **Meta-Justification Puzzle**: *Does a basic belief carry NO reason why it is truth-conducive (`arbitrary leap!`), OR require conscious awareness that sensations track truth (`making it inferential via meta-premise -> regress returns!`)?!*\n**(2) Holistic Coherentism (`Neurath’s Ship`):** Rejects linear vertical chains altogether; **justification spreads horizontally across mutual consistency, explanatory tightness, and inference within one giant interconnected web**!\n  - *Crucial Cracks in Pure Coherentism:* *(i) **Isolation Objection*** (*without external perceptual input, a vivid paranoid novel stays 100% internally coherent yet totally detached from Earth!*); *(ii) **Alternative Equally Coherent Systems***; *(iii) **Lack of Direct Contact with Reality (`Truth-Connection`)**.*',
          layer4_dialecticalObjections:
            'Fascinating historical turn: in 1978–1985 (*The Structure of Empirical Knowledge*), **Laurence BonJour** famously championed **Coherentism** (`adding an **Observation Requirement** trying to rescue input without "The Given"`)—yet by **`1999 / 2017`** (`after realizing pure coherentism fails conscious empirical observation without self-defeating circularity!`), BonJour **dramatically converted back to *Internalist Moderate Foundationalism* (`grounding empirical beliefs in non-doxastic conscious sensory acquaintance`!)**—a rare thrilling philosophical turnaround you MUST know!',
          layer5_expertFrontierAndTrap:
            '**Critical Dialectic Nuance (`BonJour 2017`):** Remember **both sides of BonJour’s sharp sword**: Foundationalism battles **Sellars’s Dilemma (`Basic beliefs need either impossible raw Givenness OR hidden inferential meta-beliefs!`)**, while Coherentism battles the **Isolation / Alternative-Fairytale Objections** (`how does a pure coherent system stay anchored to external reality?`)—and note Susan Haack’s **`Foundherentism` (`hybrid`)**!',
          primarySource: 'Laurence BonJour (2017), Blackwell Guide to Epistemology, pp. 117–142',
          recallAnchor: '**BonJour (2017):** **Regress Argument** pits **Foundationalism** (`risks Myth of the Given / meta-belief regress`) against **Coherentism** (`Neurath’s Boat — risks Isolation & Fairytale Coherent Systems`).',
        },
        {
          id: 'u3_c3',
          name: 'Foundationalism vs. Coherentism Verdict: Direct Acquaintance, Neurath’s Boat & Foundherentism',
          tier: 'Expert',
          simpleBasicsHi:
            'Sellars और BonJour की बहस का आधुनिक निचोड़ **Susan Haack** की **Crossword Puzzle Analogy** में बहुत साफ दिखता है। जैसे क्रॉसवर्ड भरते वक्त हमें संकेतों (**Clues** = अनुभव के संकेत) की भी ज़रूरत होती है और पहले से भरे गए दूसरे शब्दों से मेल खाने (**Cross-checking** = आपसी सुसंगतता) की भी—कोई भी शब्द पत्थर की लकीर नहीं होता, और न ही पूरा क्रॉसवर्ड हवा में बनता है!',
          simpleDeepHi:
            'आज लगभग कोई भी दार्शनिक न तो Descartes जैसा अभेद्य *Sense-Data Foundationalism* मानता है और न ही बाहरी दुनिया से कटा *Armchair Coherentism*। इसके बजाय **Moderate Foundationalism** (जो चेतना के सीधे परिचय यानी *direct acquaintance* और सुधर सकने वाले अनुभवों पर टिकता है) और **Foundherentism** (जो अनुभव और सुसंगतता दोनों को जोड़ता है) बीच का सबसे मजबूत रास्ता बनते हैं।',
          layer1_whatIsIt:
            'Weighing **Sellars (`2008`)** directly against **BonJour (`2017`)** clarifies why virtually no living epistemologist defends either **naive Cartesian Infallible Sense-Data Foundationalism** OR **hermetically sealed pure armchair Coherentism**: modern epistemology synthesizes **defeasible experiential grounding (`moderate acquaintance / non-Mythical seemings`)** together with **holistic mutual coherence (`Sellars’s self-correcting enterprise` & `Susan Haack’s crossword puzzle Foundherentism`)**!',
          layer2_whyItMattersAndAnalogy:
            'Look at **Susan Haack’s unforgettable Crossword Puzzle analogy** (`uniting BonJour 2017 & Sellars 2008 cleanly`): Solving a tough crossword combines **(1) Clues (`empirical perceptual experiences` — foundational experiential anchors, NEVER infallible since you sometimes misread a clue!)** AND **(2) Intersecting filled letters (`coherent mutual cross-checking across neighboring rows and columns`!)**. Notice how neither pure static foundations nor floating pure cross-words without clues works cleanly—and notice how **Sellars’s `"any single entry can be scratched and repaired, though never all simultaneously"`** fits Neurath’s floating ship AND the Crossword effortlessly!',
          layer3_deepMechanism:
            'Map **four key structural syntheses (`Unit 3 Capstone`)**:\n- **Sellars (`Critical Self-Correcting Enterprise`)**: Drops *infallible non-conceptual Given*; respects fallible observation reports (`learned within shared conceptual Space of Reasons`) audited globally by empirical coherence.\n- **BonJour (`2017 Moderate Acquaintance Shift`)**: Concedes Coherentism cannot explain passive perceptual awareness without input; defends *direct non-conceptualized conscious acquaintance (`built right into perceptual awareness`)* rather than blind external causal hits.\n- **Haack (`Foundherentism`)**: Combines non-arbitrary perceptual experience (`clues`) dynamically with explanatory coherence (`interlocking letters`) **without unidirectional linear arrows**.\n- **Transition straight into Unit 4 (`Naturalism`)**: Wait—if *both* strict Cartesian foundations AND pure internal coherence struggle inside the armchair, why didn’t **W. V. O. Quine (2008)** walk straight out of the armchair into **Empirical Cognitive Science**?!',
          layer4_dialecticalObjections:
            'Purist internalists push back against Foundherentist compromises warning against **blurring epistemic directions (`doesn’t circular interplay still violate Agrippan non-circularity unless *experiential acquaintance* holds genuine primary weight?`)**. Defenders note moderate bidirectional checking isn’t crude small-circle begging (`p → p`), but wide mutual convergence grounded in independent empirical input!',
          layer5_expertFrontierAndTrap:
            '**Course-Arc Transition (`Unit 3 → Unit 4`):** Show explicitly on M.A. exams how **the exhaustion of the Foundationalism–Coherentism Regress Trilemma directly motivates `Quine’s Unit 4 Naturalism`** (`"Stop chasing impossible First-Philosophy foundations; ask empirical psychology how brains actually turn sensory stimulation into world theory!"`).',
          primarySource: 'Wilfrid Sellars (2008); Laurence BonJour (2017), pp. 117–142',
          recallAnchor: '**Unit 3 Verdict:** Cartesian Infallible Given (`dead via Sellars`) & Pure Sealed Coherentism (`dead via Isolation`) yield to **Moderate Acquaintance / Crossword Foundherentism**—setting up **Quine’s Naturalism**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Wilfrid Sellars’s Master Dilemma Against "The Myth of the Given"',
          proponent: 'Wilfrid Sellars (2008)',
          sourceWork: '"Does Empirical Knowledge Have a Foundation?," Epistemology: An Anthology, pp. 94–98',
          premises: [
            'P1 (Space of Reasons Principle): Epistemic states (`knowing, justifying`) belong irreducibly inside the **Logical Space of Reasons**—requiring conceptual grasp enabling rational justification, rather than raw non-normative causal events.',
            'P2 (Horn 1 — Non-Conceptual Sensations): If an immediate "Given" sensory episode lacks all learned concepts and propositional structure (`like brute photon strikes or raw pain ticks`), it sits purely in causal physics and **cannot logically justify any proposition**.',
            'P3 (Horn 2 — Conceptualized Reports): Conversely, if the episode ALREADY involves propositional conceptualization (`"This appears red now"` — presupposing mastery of color concepts and normal viewing checks), it is **epistemically dependent and fallible, NOT an independent un-derived "Given" foundation**.',
          ],
          bridgeRule:
            'To serve as an epistemic foundation without presupposing conceptual competence, "The Given" would have to sit simultaneously inside *and* outside the normative Space of Reasons (`an incoherent impossibility`).',
          conclusion:
            'Therefore, **"The Given" is a myth**; empirical science operates rationally not via infallible bedrock floors, but as a **self-correcting enterprise (`able to challenge any claim piecemeal`)**.',
          classicObjection:
            'Moderate foundationalists (`BonJour 2017`) counter that non-doxastic **conscious sensory acquaintance** (`not mindless blind physics, yet pre-linguistic conscious presentation`) provides genuine non-inferential epistemic reason without conceptual bootstrapping.',
          counterReply:
            'Neo-Sellarsians (`McDowell, Brandom`) reply that conscious visual appearances already *actualize* conceptual capacities (`or require inferential reliability checks before conferring propositional warrant`).',
          simpleSummaryHi:
            'Wilfrid Sellars अपनी मशहूर दुविधा से **"The Myth of the Given"** पर हमला करते हैं: ज्ञान और सही ठहराने की दुनिया यानी **Logical Space of Reasons** में वही चीज़ कारण बन सकती है जिसमें भाषा और concepts की समझ हो। अगर इंद्रियों से मिलने वाला कोई "Given" बिना concept का कच्चा एहसास है तो वह किसी बात को सही नहीं ठहरा सकता, और अगर उसमें पहले से `"यह लाल दिखता है"` जैसी समझ शामिल है तो वह दूसरों पर निर्भर हो गया, यानी नींव नहीं रहा। BonJour (2017) जवाब में कहते हैं कि बिना भाषा वाली सचेत **sensory acquaintance** अंधी भौतिक टक्कर नहीं होती, जबकि McDowell और Brandom मानते हैं कि सचेत दिखने में भी हमारी conceptual क्षमता पहले से काम कर रही होती है।',
        },
        {
          id: 'u3_a2',
          title: 'Laurence BonJour’s Critique of Pure Coherentism (`Isolation & Alternative Systems`)',
          proponent: 'Laurence BonJour (2017)',
          sourceWork: '"The dialectic of foundationalism and coherentism," Blackwell Guide to Epistemology, pp. 117–142',
          premises: [
            'P1 (Pure Coherentist Premise): Pure Coherentism maintains that nothing can justify a belief except internal relations of consistency and mutual support with other beliefs (`no non-belief perceptual input confers warrant`).',
            'P2 (Alternative Fairytales Objection): Infinite wholly fictional stories or coherent paranoid delusions can achieve **maximum internal logical coherence** while matching zero real external facts.',
            'P3 (Isolation Objection): Without genuine non-doxastic **empirical input from reality (`sensory acquaintance`)** constraining belief webs from outside, coherent systems remain completely cut off (`isolated`) from objective world-truth.',
          ],
          bridgeRule:
            'An account of empirical justification lacking any non-arbitrary mechanism anchoring coherent webs to external perceptual reality cannot ensure truth-conduciveness.',
          conclusion:
            'Therefore, **Pure Coherentism fails**, forcing epistemology either back toward **Moderate Foundationalism** (`sensory acquaintance`) or **Externalist Reliabilism (`Unit 4`)**.',
          classicObjection:
            'Coherentists (`Davidson, BonJour-1985`) try building an internal **"Observation Requirement"** (`requiring beliefs triggered involuntarily in experience`) without violating the Myth of the Given.',
          counterReply:
            'BonJour (`2017`) himself concedes that purely *internal* observation rules still rely circularly on trusting we hold reliable beliefs *about* our observations—prompting his celebrated return to moderate experiential foundationalism!',
          simpleSummaryHi:
            'Laurence BonJour दिखाते हैं कि **Pure Coherentism** केवल विचारों के आपसी तालमेल को आधार मानती है, जिससे दो बड़े खतरे पैदा होते हैं: एक तो पूरी तरह मनगढ़ंत पर अंदर से एकदम सुसंगत कई कहानियाँ या भ्रम भी पूरे "justified" कहलाएँगे (**Alternative Fairytales**), और दूसरे, बिना बाहरी अनुभव के इनपुट के वह जाल असली दुनिया से बिल्कुल कटा रहेगा (**Isolation Objection**)। Coherentists ने इसके जवाब में अंदरूनी **"Observation Requirement"** जोड़ने की कोशिश की, लेकिन 2017 में खुद BonJour मानते हैं कि अपने ही अवलोकनों के सही होने का भरोसा भी फिर से बाहरी वास्तविकता की माँग करता है, जो अंत में **Moderate Foundationalism** या **Reliabilism** की ओर ले जाता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'The Myth of the Given',
          tradition: 'Analytic Epistemology Critique (Wilfrid Sellars 2008)',
          literalMeaning: 'Illusion of self-justifying pre-conceptual sensory bedrock.',
          technicalMeaning: 'Sellars’s famous diagnosis exposing how empiricist sense-data theories conflate non-conceptual causal stimulation with normative propositional justification inside the Space of Reasons.',
          simpleMeaningHi:
            '**The Myth of the Given** Sellars का वह निदान है जो दिखाता है कि बिना भाषा-समझ वाली इंद्रियों की कच्ची चोटें **Space of Reasons** के अंदर किसी बात को सही ठहराने की नींव नहीं बन सकतीं।',
          contrastTerm: 'Logical Space of Reasons / Self-Correcting Science',
          sourceAnchor: 'Wilfrid Sellars (2008), pp. 94–98',
        },
        {
          term: 'The Logical Space of Reasons',
          tradition: 'Wilfrid Sellars (2008)',
          literalMeaning: 'Normative domain of conceptual justification and inference.',
          technicalMeaning: 'Domain where states qualify as knowledge strictly because agents possess conceptual competence to *justify and answer for claims*—contrasting sharply with purely mechanical causal physics.',
          simpleMeaningHi:
            '**The Logical Space of Reasons** तर्क और जिम्मेदारी की वह दुनिया है जहाँ कोई बात केवल तब ज्ञान बनती है जब इंसान कारण देकर उसका जवाब दे सके—जो भौतिक विज्ञान के अंधे कारण-नियमों से बिल्कुल अलग है।',
          contrastTerm: 'Pure Causal Space of Empirical Physics',
          sourceAnchor: 'Sellars (2008), pp. 95–98',
        },
        {
          term: 'Agrippan Trilemma (`Epistemic Regress`)',
          tradition: 'Pyrrhonian / Modern Epistemology (BonJour 2017)',
          literalMeaning: 'Three dead-ends threatening any chain of reasons.',
          technicalMeaning: 'Every inferential chain threatens **(1) Infinite Regress**, **(2) Vicious Circularity**, or **(3) Arbitrary Dogmatic Stop**—driving the debate between Foundationalism and Coherentism.',
          simpleMeaningHi:
            '**Agrippan Trilemma (`Epistemic Regress`)** हर तर्क की जंजीर के सामने आने वाले तीन रास्ते हैं—अनंत सिलसिला, गोल चक्कर, या मनमानी रोक—जिससे निकलने के लिए Foundationalism और Coherentism जूझते हैं।',
          contrastTerm: 'Moderate Foundationalism / Coherentist Web',
          sourceAnchor: 'Laurence BonJour (2017), pp. 117–142',
        },
        {
          term: 'The Isolation Objection (`vs. Coherentism`)',
          tradition: 'Critique of Coherentism (BonJour 2017)',
          literalMeaning: 'Internal consistency cuts the belief web off from external reality.',
          technicalMeaning: 'Shows pure Coherentism cannot prevent an ultra-consistent dream, novel, or delusion from scoring fully "justified" without real empirical sensory constraints (`"Fairytale Objection"`).',
          simpleMeaningHi:
            '**The Isolation Objection** Pure Coherentism पर यह हमला है कि अगर सिर्फ विचारों का आपसी मेल देखा जाए तो बाहरी अनुभव के बिना कोई सुसंगत सपना या कहानी भी पूरा "justified" मान लिया जाएगा।',
          contrastTerm: 'Empirically Constrained Experiential Input',
          sourceAnchor: 'Laurence BonJour (2017), pp. 128–138',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: NATURALISM (QUINE, GOLDMAN, BUCKWALTER)
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Naturalism',
      whatThisUnitCovers:
        'Examines the naturalistic turn away from traditional armchair justification toward cognitive science, reliable processes, and experimental metaphilosophy via **W. V. O. Quine (2008)** (*"Epistemology Naturalized"*, pp. 528–537), **Alvin Goldman (2008)** (*"What is Justified Belief?"*, pp. 333–347), and **Wesley Buckwalter (2024)** (*"A Guide to Thought Experiments in Epistemology"*, 3rd ed.).',
      simpleIntro:
        'Instead of sitting in an armchair inventing airtight definitions of knowledge, what if philosophy teamed up with psychology and brain science to study how real humans actually form reliable beliefs? W. V. O. Quine makes that bold proposal in Epistemology Naturalized—suggesting we hand the question of how limited sensory inputs produce rich theories over to empirical psychology, sparking fierce debate over whether science can capture what we ought to believe. Alvin Goldman offers a bridge with process reliabilism: a belief counts as justified when produced by a trustworthy cognitive habit like sharp vision rather than wishful thinking. Finally, Wesley Buckwalter shows how experimental philosophy tests real people’s intuitions about thought experiments.',
      simpleIntroHi:
        'आरामकुर्सी पर बैठकर ज्ञान की अचूक परिभाषाएँ गढ़ने के बजाय, क्या हो अगर दर्शनशास्त्र मनोविज्ञान और विज्ञान के साथ मिलकर यह पढ़े कि असली इंसान भरोसेमंद विश्वास कैसे बनाते हैं? **W. V. O. Quine** अपने मशहूर लेख *Epistemology Naturalized* में यही सुझाव देते हैं—कि ज्ञान की जांच को **empirical psychology** का हिस्सा बना दो, हालांकि **Jaegwon Kim** चेतावनी देते हैं कि इससे ’सही क्या होना चाहिए’ (*normativity*) छूट जाता है। इसके बाद **Alvin Goldman** **Process Reliabilism** के ज़रिए इस कमी को भरते हैं, और **Wesley Buckwalter** दिखाते हैं कि **Experimental Philosophy (X-Phi)** दार्शनिक कहानियों पर आम लोगों के सोचने के तरीकों को कैसे परखती है।',
      readingGuides: [
        {
          citation: 'W. V. O. Quine, Epistemology Naturalized (2008)',
          simpleTakeaway:
            'Quine argues that the traditional quest to prove science from pure logic and sensory certainty has failed completely. Instead of trying to build knowledge from scratch outside science, epistemologists should study how real human brains turn tiny hits of light and sound into whole maps of the physical world—making epistemology a chapter of psychology.',
          deepInsight:
            'Following Carnap’s failure to reduce theoretical sentences to sensory observation, Quine urges replacing foundationalist justification with naturalistic description of the causal link between sensory stimulation and scientific theory. Critics like Jaegwon Kim object that stripping away normative evaluation (what counts as good evidence) leaves Quine changing the subject rather than answering epistemology.',
          simpleTakeawayHi:
            'Quine कहते हैं कि शुद्ध तर्क और पक्के इंद्रिय-अनुभवों से विज्ञान को साबित करने का पुराना दार्शनिक सपना पूरी तरह नाकाम हो चुका है। दुनिया के बाहर खड़े होकर ज्ञान की नींव बनाने के बजाय हमें अध्ययन करना चाहिए कि असली इंसानी दिमाग रोशनी और आवाज़ के छोटे संकेतों से पूरी भौतिक दुनिया का नक्शा कैसे बना लेता है—यानी **Epistemology** को मनोविज्ञान का एक अध्याय बन जाना चाहिए।',
          deepInsightHi:
            'Carnap द्वारा सैद्धांतिक वाक्यों को इंद्रिय-अवलोकन में बदलने की विफलता के बाद, Quine आधारवादी न्याय-सिद्धांत को छोड़कर संवेदी उत्तेजना और वैज्ञानिक सिद्धांत के बीच के **causal** संबंध के **naturalistic description** की वकालत करते हैं। Jaegwon Kim आपत्ति करते हैं कि ’क्या सही सबूत है’ जैसे परखने वाले सवाल (*normativity*) हटा देने से Quine मूल दार्शनिक सवाल ही बदल देते हैं।',
        },
        {
          citation: 'Alvin Goldman, What is Justified Belief? (2008)',
          simpleTakeaway:
            'Why is trusting careful memory justified while trusting a horoscope is not? Goldman offers a delightfully simple answer: a belief is justified whenever it comes from a reliable mental process—one that produces mostly true beliefs in the real world. You do not even have to inspect your brain’s wiring to benefit from its reliability.',
          deepInsight:
            'Goldman pioneers externalist process reliabilism, defining justification in terms of truth-conducive cognitive mechanisms rather than internal conscious access. While cleanly naturalizing epistemic normativity, the view faces two iconic counterexamples: BonJour’s reliable clairvoyant (reliability without subjective evidence appears insufficient) and the New Evil Demon problem (deceived victims still seem intuitively justified).',
          simpleTakeawayHi:
            'सावधानी से की गई याददाश्त पर भरोसा करना सही और राशिफल पर भरोसा करना गलत क्यों है? Goldman एक सीधा और ताज़ा जवाब देते हैं: कोई विश्वास तब **Justified** होता है जब वह एक ऐसे भरोसेमंद मानसिक तरीके (**reliable process**—जैसे स्वस्थ आँखें या सही तर्क) से पैदा हो जो असल दुनिया में ज़्यादातर सच नतीजे देता है। इसके लिए आपको खुद अपने दिमाग के भीतर झाँकने की ज़रूरत भी नहीं।',
          deepInsightHi:
            'Goldman **externalist process reliabilism** की शुरुआत करते हैं, जो भीतर की सचेत पहुँच के बजाय सच तक ले जाने वाले मानसिक तरीकों से **justification** को परिभाषित करते हैं। हालांकि प्राकृतिक दुनिया में फिट होने वाले इस सिद्धांत को दो बड़ी चुनौतियों का सामना करना पड़ता है: BonJour का विश्वसनीय भविष्यवक्ता (*clairvoyant*) और **New Evil Demon** की समस्या।',
        },
        {
          citation: 'Wesley Buckwalter, A Guide to Thought Experiments in Epistemology (2024)',
          simpleTakeaway:
            'Philosophers love wild stories—broken clocks, evil demons, fake barns—to test what counts as knowledge. Buckwalter asks a practical check: do ordinary people actually agree with philosophers’ verdicts about those stories, or do results shift with framing and background? Experimental philosophy treats armchair intuitions as real psychological data worth testing carefully.',
          deepInsight:
            'Buckwalter audits the role of intuition pumps and thought experiments across contemporary epistemology through the lens of experimental philosophy (X-Phi). Examining empirical studies on Gettier cases, fake-barn scenarios, and contextualism, he explores when variation across demographics or framing reveals cognitive bias versus genuine conceptual sensitivity, sharpening philosophical methodology.',
          simpleTakeawayHi:
            'दार्शनिक ज्ञान को परखने के लिए अजीब कहानियाँ—टूटी घड़ियाँ, नकली खलिहान, शैतान—बनाते हैं। Buckwalter एक व्यावहारिक जांच करते हैं: क्या आम लोग उन कहानियों पर दार्शनिकों से सहमत होते हैं, या कहानी सुनाने के तरीके और पृष्ठभूमि बदलने से उनके जवाब बदल जाते हैं? **Experimental Philosophy (X-Phi)** आरामकुर्सी की सहज समझ को वैज्ञानिक डेटा की तरह परखती है।',
          deepInsightHi:
            'Buckwalter समकालीन **Epistemology** में **thought experiments** और *intuition pumps* की भूमिका का X-Phi के नजरिए से ऑडिट करते हैं। *Gettier cases*, *fake-barn* परिदृश्यों और *contextualism* पर हुए प्रयोगों को देखकर वे जाँचते हैं कि कब लोगों के जवाबों में फर्क **cognitive bias** दिखाता है और कब भाषा या **concepts** की असली संवेदनशीलता।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'W. V. O. Quine (2008): Epistemology Naturalized & Jaegwon Kim’s Normativity Objection',
          tier: 'Basic',
          simpleBasicsHi:
            'W. V. O. Quine (2008) ऐलान करते हैं कि Descartes और Rudolf Carnap का यह सपना मर चुका है कि विज्ञान को सिर्फ इंद्रियों के पक्के अनुभवों और तर्क से नीचे से ऊपर तक साबित किया जा सकता है। Hume ने दिखाया कि एक-दो अनुभव से भविष्य के कानून नहीं निकलते, और Carnap के अर्थ-परिवर्तन भी फेल रहे। इसलिए Quine कहते हैं कि **Epistemology** को ’प्रथम दर्शन’ छोड़कर **Empirical Psychology** का हिस्सा बन जाना चाहिए (**Naturalism**)।',
          simpleDeepHi:
            'लेकिन **Jaegwon Kim** एक तीखा सवाल उठाते हैं: **Epistemology** का काम केवल यह *बताना* नहीं कि दिमाग कैसे सोचता है, बल्कि यह *तय करना* है कि कौन-सा विश्वास **justified** (सही/उचित) है और कौन-सा नहीं! अगर आप मूल्यांकन (*normativity / ’ought’*) को निकालकर सिर्फ कारण-प्रभाव का वर्णन करेंगे, तो आप सवाल का जवाब नहीं दे रहे बल्कि विषय ही बदल रहे हैं।',
          layer1_whatIsIt:
            'In his revolutionary manifesto *"Epistemology Naturalized"* (`Sosa et al. 2008, pp. 528–537`, orig. 1969), **W. V. O. Quine** declares the centuries-old Cartesian–Carnapian dream of **deriving science securely from infallible sense-data foundations** dead—calling philosophers to abandon armchair "First Philosophy" completely and rebuild epistemology **simply as a descriptive chapter of empirical psychology and cognitive neuroscience**: studying *scientifically how limited human brains take meager two-dimensional retinal nerve-inputs and construct rich four-dimensional theories of the world!*',
          layer2_whyItMattersAndAnalogy:
            'Think of how **Rudolf Carnap (*Aufbau*)** tried reducing all physical science cleanly down into logical constructions over pure private sense impressions (`just like trying to rebuild all steel skyscrapers using purely cardboard glue`!). Seeing two decisive walls collapse (`Hume’s Induction fails certainty; Carnap’s translation reduction fails holism!`), **Quine (2008)** announces: *"Why pretend epistemology sits magically ABOVE natural science (`First Philosophy`) when cognitive psychology can inspect real perception and learning right inside nature (`neuronal sensory inputs → torrential world-theory output`, checking Neurath’s Boat from inside!)?"* Wait—immediately **Jaegwon Kim (1988)** yells *"HOLD EVERYTHING, QUINE!"*: Psychology describes how people **DO** reason (`even superstitions and base-rate fallacies!`), whereas epistemology asks how people **OUGHT** to justify truth (**Normativity**)! If Quine eliminates normative justification completely, **Quine hasn’t "naturalized" epistemology—he has literally CHANGED THE SUBJECT (`killing epistemology!`)**!',
          layer3_deepMechanism:
            'Master **Quine’s (`2008, pp. 528–537`) exact logical moves & critique**:\n**(1) Twin Collapse of Traditional Conceptual & Doctrinal Reductions:**\n  - *Doctrinal Failure (`Justifying Truth from Senses` — Hume):* Universal physical laws never follow strictly deductively out of finite sensory observations (`nor can we deduce external permanence safely`).\n  - *Conceptual Failure (`Translating Meaning into Sense-Data` — Carnap’s Aufbau):* Because statements face sensory experience *holistically as a corporate body (`Duhem–Quine Thesis`)*, isolated sentences cannot translate cleanly 1-to-1 into sense-impression codes!\n**(2) Replacement Thesis (`Descriptive Psychology`):** Epistemology simply "falls into place as a chapter of psychology and hence of natural science"—studying causal input–output relations (`stimuli → scientific theory`) using natural science itself (`no circularity ban once foundationalist certainty dies!`).\n**(3) Moderate vs. Radical Replacement Naturalism (`Goldman vs. Quine`):** **Radical Quine (`Replacement`)** drops normative *"ought/justification"* entirely (`drawing Kim’s devastating Normativity objection!`); **Cooperative / Reform Naturalism (`Alvin Goldman`)** preserves **normative justification**, defining it *naturalistically* via **empirical reliability**!',
          layer4_dialecticalObjections:
            'Notice **two fierce objections** aimed directly at Quine: *(1) Circularity Alarm:* Using empirical biology/psychology to validate empirical human perception seems crudely circular! Quine’s breezy reply: *"Once Cartesian First Philosophy certainty is dead, Neurath’s ship repairs itself with science—scruples against using science to study knowledge vanish!"* *(2) **Jaegwon Kim’s Normativity Knockout**:* Epistemology *essentially* evaluates **"Good vs. Bad Evidence"** (`normative epistemic appraisal`)—so descriptive psychology (`counting how often humans hallucinate or commit Base-Rate Neglect`) leaves out the entire point unless paired with normative reliability standards (**Goldman’s bridge**)!',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`Quine 2008`):** Distinguish **Doctrinal Reduction (`truth proof failed via Hume`)** from **Conceptual Reduction (`meaning translation failed via Carnap/Holism`)** AND clearly separate **Quine’s Radical *Replacement* Naturalism (`drop normativity → psychology`)** from **Goldman’s *Normative Naturalism* (`keep justification, define it via reliable brain processes!`)**!',
          primarySource: 'W. V. O. Quine (2008), "Epistemology Naturalized," Epistemology: An Anthology, pp. 528–537',
          recallAnchor: '**Quine (2008):** **Hume (truth)** & **Carnap (meaning/holism)** kill foundational reduction → turn Epistemology into **empirical psychology (`Naturalism`)**—sparking **Kim’s Normativity critique** (`dropping "ought"` changes the subject!).',
        },
        {
          id: 'u4_c2',
          name: 'Alvin Goldman (2008): Process Reliabilism vs. Clairvoyance & Evil Demon Challenges',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Kim की इसी चुनौती का जवाब प्राकृतिक दुनिया में रहकर **Alvin Goldman** (2008) देते हैं। उनके **Process Reliabilism** के अनुसार एक विश्वास इसलिए उचित (**Justified**) है क्योंकि वह एक ऐसे मानसिक तरीके (*reliable cognitive process*—जैसे अच्छी नज़र, याददाश्त, या सही अनुमान) से बना है जो लगातार ऊँचे अनुपात में सच देता है। एक छोटे बच्चे को यह समझाने की ज़रूरत नहीं कि उसकी आँखें कैसे काम करती हैं—उसका पहचानना फिर भी *Externalism* की वजह से सही है!',
          simpleDeepHi:
            'इस मज़बूत सिद्धांत के सामने तीन प्रसिद्ध चुनौतियाँ आती हैं: (1) **Norman the Clairvoyant** (उसके पास जादुई विश्वसनीय शक्ति है, पर खुद उसे कोई सबूत नहीं दिखता—फिर भी क्या वह *justified* है?); (2) **New Evil Demon** (अगर कोई राक्षस मुझे धोखा दे रहा है पर मैं सामान्य तर्क से सोच रहा हूँ, तो प्रक्रिया *unreliable* होकर भी हम उसे *justified* मानते हैं); और (3) **Generality Problem** (किसी खास घटना में ’प्रक्रिया’ को कितना बड़ा या छोटा मानें)।',
          layer1_whatIsIt:
            'Rescuing normative Epistemology *inside* a naturalistic worldview (`answering Kim’s critique of Quine!`), **Alvin Goldman (2008)** (*"What is Justified Belief?"*, pp. 333–347) proposes **Process Reliabilism**: a belief B counts as **Epistemically Justified** (`not by transparent conscious reasons, Cartesian introspections, or internal arguments!`) if and only if B is **produced (`or sustained`) by a reliable cognitive belief-forming process**—one possessing a high objective tendency to produce **true beliefs rather than falsehoods (`truth-ratio`!)**!',
          layer2_whyItMattersAndAnalogy:
            'Look closely at a clever young toddler or chicken-sexer (`externalism in action`!): a bright four-year-old spots her grandmother’s face reliably across crowds *without* ever articulating deductive arguments (`"Face width X implies Identity Y"`), while a seasoned conspiracy thinker spins ultra-coherent internal rationalizations grounded on faulty emotional paranoia! **Internalists (`BonJour, Descartes`)** insist justification MUST be **accessible inside the believer’s conscious reflection (`"What reasons can YOU cite?"`)**—leaving babies and animals non-justified! **Goldman’s Externalist Process Reliabilism** flips the table cleanly: **cognitive vision in good light is *reliable* (`produces ~98% truths`), whereas wishful guessing is *unreliable* (`~15% truths`)—no armchair meta-theory needed inside the toddler’s head!**',
          layer3_deepMechanism:
            'Master **Goldman’s (`2008, pp. 333–347`) architecture AND its three legendary counterexamples**:\n**(1) Belief-Dependent vs. Belief-Independent Processes:** Distinguishes raw perceptual intake (`taking non-belief inputs → belief`) from logical inference (`requiring **conditional reliability**: *if* inputs are true, outputs stay mostly true — explaining why Garbage-In-Garbage-Out logical reasoning on false myths stays unjustified!`).\n**(2) Three Famous Challenges Testing Process Reliabilism:**\n  - **Norman the Clairvoyant (`BonJour 1980`):** Suppose Norman mysteriously possesses 100% physically reliable clairvoyance (`yet ZERO evidence he has clairvoyance — and everyone knows psychic power fails!`), and suddenly finds `"The President is in New York"` popping inside his head without any clue! *Verdict:* Intuitively **UNJUSTIFIED (`epistemically irresponsible`)** despite 100% objective reliability!\n  - **The New Evil Demon Problem (`Cohen/Lehrer`):** Our exact sensory twin trapped inside an Evil Demon deception holds **identical impeccable evidence and perceptual carefulness**, yet processes fail globally in truth-ratio (`0% true`)! *Intuition:* Demon twin IS **just as justified** (`though unlucky!`), threatening pure truth-ratio reliability!\n  - **The Generality Problem (`Conee & Feldman`):** When you see a birch tree through foggy dusk wearing scratched glasses, WHICH cognitive process type (`"vision"`, `"squinting in fog"`, `"birch recognition at dusk"`) sets the true reliability ratio?! (`No clean natural non-arbitrary boundary!`).',
          layer4_dialecticalObjections:
            'Goldman’s subtle replies refine Reliabilism dramatically: *(a)* Adding a **No-Undefeated-Defeater Clause (`Negative Coherence Check`)** disqualifies irresponsible **Norman** cleanly (`since Norman possesses positive defeating reason *against* unverified psychic flashes!`); *(b)* Adopting **Normal-Worlds Reliability** (`evaluating process track-records in *our* normal actual world rather than deceptive demon worlds!`) saves the **New Evil Demon Twin**!',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Internalism vs. Externalism`):** Always place **BonJour (`reasons accessible to subject’s awareness`)** squarely vs. **Goldman (`Externalist Process Reliability — truth-conduciveness outside conscious access`)**—and NEVER miss explaining **why Norman the Clairvoyant** specifically tests **sufficiency** (`reliable yet un-justified without negative-defeater awareness`) while **New Evil Demon** tests **necessity** (`unreliable yet justified!`)!',
          primarySource: 'Alvin Goldman (2008), "What is Justified Belief?," Epistemology: An Anthology, pp. 333–347',
          recallAnchor: '**Goldman (2008):** **Justification = Reliable Process (`high truth-ratio`)**! Critiqued via **Norman Clairvoyant** (`reliable, yet intuitively unjustified`), **Evil Demon** (`unreliable, yet justified`), & **Generality Problem**.',
        },
        {
          id: 'u4_c3',
          name: 'Wesley Buckwalter (2024): Auditing Thought Experiments & Experimental Philosophy (X-Phi)',
          tier: 'Expert',
          simpleBasicsHi:
            'पूरे पाठ्यक्रम का समापन करते हुए **Wesley Buckwalter** (2024) खुद **Epistemology** के सबसे बड़े औज़ार—**Thought Experiments** (*Gettier के 10 सिक्के, Fake Barns, BIV, Norman*)—को विज्ञान की कसौटी पर रखते हैं! साठ साल तक दार्शनिकों ने मान लिया कि ’हर कोई ऐसा ही सोचेगा’। **Experimental Philosophy (X-Phi)** ने असल लोगों से पूछकर जांच की कि क्या सचमुच ऐसा है।',
          simpleDeepHi:
            'Buckwalter दिखाते हैं कि ये कहानियाँ अलग-अलग पहलुओं (जैसे किस्मत और उचित कारण) को अलग करने में बेहद काम आती हैं, पर प्रयोगों से पता चला कि कभी-कभी लोगों के जवाब कहानी सुनाने के ढंग (*framing biases*) से भी हिल जाते हैं। फिर भी *Gettier* के मूल **anti-luck** निष्कर्ष विभिन्न संस्कृतियों और भाषाओं में बेहद मज़बूत पाए गए—जो दार्शनिक सहज ज्ञान (*armchair intuition*) को **empirical** जांच के साथ संतुलित करने का रास्ता दिखाते हैं।',
          layer1_whatIsIt:
            'Concluding the entire course with cutting-edge twenty-first-century metaphilosophy, **Wesley Buckwalter (2024)** (*"A Guide to Thought Experiments in Epistemology"*, *Contemporary Debates in Epistemology*, 3rd ed.) places **epistemology’s own core method—Thought Experiments (`Gettier coins, Fake Barns, Truetemp/Norman, Brain-in-a-Vat, Chinese Rooms`)**—under **empirical naturalistic audit (`Experimental Philosophy / X-Phi`)**: probing how intuitions vary across phrasing, culture, expertise, and stakes, and clarifying whether philosopher intuitions discover genuine knowledge boundaries or merely **folk-linguistic bias!**',
          layer2_whyItMattersAndAnalogy:
            'Stop and notice what **every single Unit 1–4 paper (`Huemer BIV, Gettier 10 coins, Nozick Grandmother/Fake Barns, Goldman Norman/Demon`)** relied upon as final courtroom judge! *Thought Experiments!* For sixty years, analytic epistemologists casually declared `"Clearly EVERY human agrees Smith lacks knowledge in Gettier!"` or `"Clearly Fake Barns fail knowledge!"` **Experimental Epistemologists (`Weinberg, Nichols, Stich 2001` & reviewed carefully by Buckwalter 2024)** actually stepped out of armchairs to poll real diverse populations worldwide (`East Asian vs. Western samples, non-philosophers, subtle wording twists`)! Shockingly, early results sparked intense controversy—revealing **some intuitions (`like Fake Barns or Stakes-Shifting`) fracture surprisingly across contexts (`while core Gettier luck shows remarkable cross-cultural robustness in follow-up replications!` — Buckwalter 2024)**!',
          layer3_deepMechanism:
            'Master **Buckwalter’s (`2024`) structural assessment of Epistemic Thought Experiments**:\n**(1) Positive Functions (`Why Thought Experiments Work`):** Isolate tricky confounding variables cleanly (`decoupling Fallible Justification from Truth in Gettier`; `decoupling Reliability from Internal Reasons in Norman`).\n**(2) The X-Phi Demographic & Framing Audit:** Tests whether intuitions exhibit **Framing Sensitivity (`Order effects, Stake prominence`)** or **Demographic Divergence (`cultural/gender splits`)** (`though careful replication studies — Turri, Kim & Yuan, Machery et al. — show nuanced universal core Gettier sensitivity alongside cross-cultural variation on Fake Barns/Pragmatic Encroachment!`).\n**(3) The Expertise Defense vs. Naturalistic Check:** Do PhD epistemologists (`"trained experts"`) overcome superficial biases better than novices—or merely lock into specialized theoretical dogma? **Buckwalter (2024)** emphasizes empirical **cross-checking (`combining conceptual precision with rigorous experimental psychology`)**, turning **Quinean Naturalism (`Unit 4`)** right onto philosophical methodology itself!',
          layer4_dialecticalObjections:
            'Pure armchair conceptual analysts (`Timothy Williamson, Herman Cappelen`) challenge **Experimental Philosophy (`X-Phi`)**: *"Wait—asking random distracted undergraduates online ‘Does Smith know?’ measures sloppy everyday *word-usage*, NOT careful philosophical truth—just as polling strangers over physics wouldn’t decide quantum mechanics!"* **Buckwalter (`2024`)** responds carefully: **because epistemologists explicitly build theories atop *"ordinary folk intuitions of Knowledge"*, measuring accurately *when* folk concepts converge cleanly (`core Gettier`) vs. diverge under pragmatic stakes (`Fake Barns / Knowledge-Action links`) disciplines philosophy empirically against biased armchair projection!**',
          layer5_expertFrontierAndTrap:
            '**Contemporary Capstone Nuance (`Buckwalter 2024`):** Do NOT report simplistic 2001 clichés pretending *"X-Phi proved East Asians ignore Gettier completely"*! Explicitly note **Buckwalter’s up-to-date 2024 synthesis**: later massive cross-cultural replications proved **core Gettier-style accident rejections hold widely across cultures**, whereas **stakes-shifting, Fake Barn safety, and testimonial framing** expose complex **pragmatic/linguistic nuances** demanding empirical rigor!',
          primarySource: 'Wesley Buckwalter (2024), "A Guide to Thought Experiments in Epistemology," Contemporary Debates in Epistemology, 3rd ed.',
          recallAnchor: '**Buckwalter (2024):** Turns empirical **Naturalism (`X-Phi`)** onto **Epistemic Thought Experiments (`Gettier, Fake Barns, Norman`)**—separating durable cross-cultural *anti-luck* cores from fragile framing biases!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'W. V. O. Quine’s Naturalistic Replacement Argument vs. Jaegwon Kim’s Normativity Objection',
          proponent: 'W. V. O. Quine (2008) vs. Jaegwon Kim',
          sourceWork: '"Epistemology Naturalized," Epistemology: An Anthology, pp. 528–537',
          premises: [
            'P1 (Doctrinal Failure — Hume): Scientific generalizations (`all emeralds are green`) cannot be strictly deduced with certainty from finite sensory impressions.',
            'P2 (Conceptual Failure — Carnap / Holism): Because holistic theoretical sentences face sensory courts collectively (**Duhem–Quine**), reducing scientific terms individually into sense-datum observation translations collapses.',
            'P3 (Quinean Shift): With foundationalist "First Philosophy" impossible, epistemology should drop Cartesian certainty quests and investigate empirically—as a chapter of psychology—how physical sensory inputs trigger natural world-theories.',
          ],
          bridgeRule:
            'Where non-circular externalist validation outside empirical science collapses completely, natural science itself provides the sole legitimate explanatory framework for studying human cognition.',
          conclusion:
            'Therefore, epistemology becomes **Naturalized** inside cognitive psychology (`"a chapter of natural science"`).',
          classicObjection:
            '**Jaegwon Kim’s Normativity Knockout**: Traditional epistemology isn’t merely causal description (`what happens in synapses`); it is irreducibly **normative (`what counts as justified/good vs. bad reasoning`)**—dropping normativity abandons epistemology rather than solving it!',
          counterReply:
            'Quineans offer **instrumental hypothetical normativity** (`engineering rules predicting effective science`), while **Alvin Goldman (2008)** upgrades Naturalism cleanly by tying **Normative Justification directly to Process Reliability**!',
          simpleSummaryHi:
            'W. V. O. Quine साबित करते हैं कि Hume के चलते सारे अनुभव से पक्का वैज्ञानिक नियम नहीं निकल सकता (*Doctrinal failure*) और Carnap के विपरीत विज्ञान के वाक्य अकेले नहीं बल्कि पूरे समूह में अनुभव से जाँचे जाते हैं (*Conceptual failure / Holism*)। इसलिए First Philosophy छोड़कर epistemology को मनोविज्ञान और प्राकृतिक विज्ञान के एक हिस्से के रूप में बदल देना (**Naturalized Epistemology**) चाहिए। इस पर **Jaegwon Kim** कड़ा एतराज उठाते हैं कि विज्ञान केवल *क्या होता है* बताता है जबकि epistemology *क्या मानना सही है* (**normative justification**) पूछती है—जिसका जवाब Quineans व्यावहारिक नियमों से और **Alvin Goldman (2008)** **Process Reliabilism** से देते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Internalist Challenges to Process Reliabilism (`Norman & New Evil Demon`)',
          proponent: 'Laurence BonJour / Internalist Critics vs. Alvin Goldman (2008)',
          sourceWork: 'Alvin Goldman (2008), "What is Justified Belief?," pp. 333–347',
          premises: [
            'P1 (Reliabilist Formula): Goldman analyzes epistemic justification purely externally as truth-conducive reliability of cognitive belief-forming processes (`requiring zero conscious awareness of why a process works`).',
            'P2 (Sufficiency Counterexample — Norman Clairvoyant): If Norman forms true beliefs via a covert 100% reliable clairvoyance faculty while lacking any supporting evidence (`and ignoring contrary scientific reasons against ESP`), his beliefs look **epistemically reckless/unjustified** despite reliability.',
            'P3 (Necessity Counterexample — New Evil Demon): An unwitting victim deceived systematically by an Evil Demon uses identical conscientious rational perception as us (`internally faultless`), intuitively remaining **justified** even though truth-ratio collapses toward 0%.',
          ],
          bridgeRule:
            'An analysis of justification facing clear counterexamples to *both* sufficiency (`Norman`) and necessity (`Evil Demon`) cannot equate justification simpliciter with raw actual-world frequency without modification.',
          conclusion:
            'Therefore, pure bare Reliabilism must integrate **No-Defeater conditions (`fixing Norman`)** and **Normal-World / Epistemic-Virtue indexing (`fixing Evil Demon`)**—or yield back to internalist constraints.',
          classicObjection:
            'Strict externalists (`Goldman`) point to young children and non-reflective everyday perception (`"toddlers know faces reliably without internal essays!"`) to argue internalism demands impossible intellectual gymnastics.',
          counterReply:
            'Contemporary **Virtue & Hybrid Epistemologists (`Sosa, Greco, Haack`)** blend **normative agent competence (`fixing Norman`)** with **external truth-reliability (`fixing pure introspection traps`)**!',
          simpleSummaryHi:
            'Alvin Goldman के अनुसार कोई विश्वास तभी justified है जब वह किसी भरोसेमंद सच पैदा करने वाली दिमागी प्रक्रिया से बने, लेकिन इस पर दो तरफ से हमले होते हैं: **Norman the Clairvoyant** का केस दिखाता है कि बिना किसी सबूत के सिर्फ 100% सही भविष्यवाणी करने वाली शक्ति होने से ही वह justified नहीं हो जाता (Sufficiency failure), जबकि **New Evil Demon** दिखाता है कि पूरी सावधानी से आँखों का इस्तेमाल करने वाला पीड़ित शून्य सफलता के बावजूद justified लगता है (Necessity failure)। Goldman बच्चों और सहज अनुभव के भरोसे का हवाला देकर बचाव करते हैं, और आज के **Virtue व Hybrid Epistemologists (`Sosa, Greco, Haack`)** **No-Defeater** तथा सामान्य-दुनिया की योग्यता जोड़कर इन दोनों पक्षों में संतुलन बनाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Replacement Naturalism (`Doctrinal & Conceptual`)',
          tradition: 'Naturalized Epistemology (W. V. O. Quine 2008)',
          literalMeaning: 'Abandoning Cartesian reductions to study cognition within empirical science.',
          technicalMeaning: 'Because Humean truth-deduction (*Doctrinal*) and Carnapian sense-translation (*Conceptual*) fail, Quine folds epistemology directly inside causal psychology (`critiqued by Kim for losing Normativity`).',
          simpleMeaningHi:
            '**Replacement Naturalism** Quine का वह कदम है जहाँ Hume (`Doctrinal`) और Carnap (`Conceptual`) के फेल होने के बाद वे दर्शन की armchair नींव छोड़कर epistemology को मनोविज्ञान के अंदर ले आते हैं—जिस पर Kim **Normativity** खोने का आरोप लगाते हैं।',
          contrastTerm: 'Cartesian Armchair First Philosophy',
          sourceAnchor: 'W. V. O. Quine (2008), pp. 528–537',
        },
        {
          term: 'Process Reliabilism (`Internalism vs. Externalism`)',
          tradition: 'Normative Naturalist Epistemology (Alvin Goldman 2008)',
          literalMeaning: 'Justified beliefs trace to reliable truth-producing cognitive mechanisms.',
          technicalMeaning: 'Externalist criterion grounding epistemic justification in high statistical truth-ratios of belief-forming mechanisms (`fixing Kim’s normativity challenge to Quine`), tested via Norman & Evil Demon.',
          simpleMeaningHi:
            '**Process Reliabilism** बाहरी नजरिया (**Externalism**) है जो किसी विश्वास को तभी justified मानता है जब उसे बनाने वाली दिमागी मशीनरी ज्यादातर सच पैदा करती हो—जो Kim की normativity चिंता का जवाब देते हुए Norman व Evil Demon की परीक्षा से गुजरती है।',
          contrastTerm: 'Internalist Evidential Accessibility',
          sourceAnchor: 'Alvin Goldman (2008), pp. 333–347',
        },
        {
          term: 'The Generality Problem (`vs. Reliabilism`)',
          tradition: 'Conee & Feldman Critique of Goldman (2008)',
          literalMeaning: 'Ambiguity over specifying exact process type setting truth ratio.',
          technicalMeaning: 'Every concrete cognitive episode instantiates infinitely broad or narrow process types (`"eyesight"` vs. `"looking at elm in twilight fog"`), leaving no obvious objective basis fixing reliability scores.',
          simpleMeaningHi:
            '**The Generality Problem** Reliabilism की यह मुश्किल है कि किसी एक पल के देखने को अनगिनत अलग-अलग स्तरों (`"आँखों से देखना"` बनाम `"धुंधले शाम में पेड़ देखना"`) में बाँटा जा सकता है, जिससे सटीक सत्य-दर तय करना कठिन हो जाता है।',
          contrastTerm: 'Unique Process-Token Determination',
          sourceAnchor: 'Goldman (2008) / Conee & Feldman literature',
        },
        {
          term: 'Experimental Epistemology (`X-Phi` on Thought Experiments)',
          tradition: 'Metaphilosophy & Naturalism (Wesley Buckwalter 2024)',
          literalMeaning: 'Empirically auditing philosophical case-intuitions across diverse subjects.',
          technicalMeaning: 'Tests classic cases (`Gettier, Fake Barns, Stakes, Norman`) across demographics and framing setups (`confirming robust cross-cultural anti-luck cores alongside contextual/stakes sensitivity`).',
          simpleMeaningHi:
            '**Experimental Epistemology (`X-Phi`)** `Gettier, Fake Barns` और `Norman` जैसे दार्शनिक उदाहरणों को आम लोगों पर जाँचकर देखती है कि किस हिस्से में सबकी समझ एक जैसी है (`जैसे Gettier संयोग को नकारना`) और कहाँ संदर्भ या दांव का असर पड़ता है।',
          contrastTerm: 'Pure Armchair Intuition Certainty',
          sourceAnchor: 'Wesley Buckwalter (2024), Contemporary Debates in Epistemology 3rd ed.',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // --- UNIT 1 (Targets: 0, 1, 2, 3, 0) ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Michael Huemer (2001): Indirect Realism & Veil of Perception',
        sourceAnchor: 'Michael Huemer (2001), Skepticism and the Veil of Perception, Ch. II',
        stem: 'According to **Michael Huemer (2001)**, why does **Indirect Realism ("The Veil of Perception")** hand an easy victory over external reality directly to the radical **Skeptic**?',
        stemHi: '**Michael Huemer (2001)** के अनुसार, **Indirect Realism ("The Veil of Perception")** बाहरी दुनिया के मामले में कट्टर **Skeptic** को इतनी आसानी से जीत कैसे दिला देता है?',
        options: [
          'Because claiming we immediately experience strictly **private inner mental representations ("sense-data")** creates an impenetrable curtain blocking direct contact with physical objects—leaving no non-circular check proving external causes aren’t an Evil Demon.',
          'Because Indirect Realism teaches human eyeballs emit solid physical laser beams.',
          'Because Direct Realists agree human beings can never see tables or chairs cleanly.',
          'Because physical brains inside skulls have zero optical nerves.',
        ],
        optionsHi: [
          'क्योंकि यह मानने से कि हम सीधे केवल **निजी अंदरूनी मानसिक तस्वीरों ("sense-data")** को देखते हैं, एक ऐसा पर्दा खिंच जाता है जो असली भौतिक चीज़ों से सीधा संपर्क रोक देता है—और यह जाँचने का कोई रास्ता नहीं बचता कि इनके पीछे कोई Evil Demon तो नहीं।',
          'क्योंकि Indirect Realism सिखाता है कि इंसानी आँखें ठोस लेजर किरणें छोड़ती हैं।',
          'क्योंकि Direct Realists भी मानते हैं कि इंसान कभी मेज़ या कुर्सी को साफ नहीं देख सकता।',
          'क्योंकि खोपड़ी के अंदर के दिमाग में कोई देखने वाली नसें ही नहीं होतीं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Verbatim **Huemer (2001, Ch. II)**: locking awareness permanently inside a private inner movie screen (`Sense-Data / Veil of Perception`) turns external trees into forever unobservable hidden causes—making Brain-in-a-Vat illusions un-refutable unless replaced by **Direct Realism & Phenomenal Conservatism**!',
        teachingTakeaway:
          '**Veil Trap (`Huemer 2001`):** `Awareness stops at inner sense-ideas` ⇒ **No peek behind the curtain** ⇒ Skeptic wins effortlessly!',
        explanationHi:
          '**Huemer (2001, Ch. II)** बताते हैं कि अगर हमारी सीधी पहुँच सिर्फ मन के अंदर की निजी स्क्रीन (`Veil of Perception`) तक ही है, तो असली पेड़ और मेज़ हमेशा पर्दे के पीछे छिपे रहते हैं। इससे बिना गोल चक्कर में फँसे BIV या Evil Demon के शक को काटना नामुमकिन हो जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Physics Nonsense',
            whyTempting:
              'Random error.',
            refutation:
              'Optical physiology isn’t emission beams.',
          },
          2: {
            trapName: 'Reversed Realism',
            whyTempting:
              'Confuses Indirect vs. Direct Realists.',
            refutation:
              '**Direct Realists (`Huemer`)** affirm immediate perceptual awareness of ordinary physical objects!',
          },
          3: {
            trapName: 'Biological Absurdity',
            whyTempting:
              'Silly.',
            refutation:
              'Obviously false.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'G. E. Moore (2008): Three Conditions of Proof & Unproven Known Premises',
        sourceAnchor: 'G. E. Moore (2008), "Proof of an External World," pp. 26–28',
        stem: 'When critics complain *"Wait, Moore—you didn’t prove your opening premise **`Here is one hand`**!"*, how does **G. E. Moore (2008)** defend his *Proof of an External World*?',
        stemHi: 'जब आलोचक शिकायत करते हैं *"रुको Moore—तुमने अपना पहला premise **`Here is one hand`** तो साबित ही नहीं किया!"*, तो **G. E. Moore (2008)** अपने *Proof of an External World* का बचाव कैसे करते हैं?',
        options: [
          'He concedes completely that nobody can know `"Here is one hand"` without proving every assumption backward infinitely.',
          'He clarifies a **thing can be *KNOWN* with complete direct certainty (`"Here is one hand"`) without needing a prior deductive proof** (`stopping infinite regress`), while his hand-argument fulfills all three criteria of rigorous **Proof**.',
          'He cites an ancient Sanskrit theorem demonstrating mathematical triangles create human palms.',
          'He declares `"Here is one hand"` literally means the exact same statement as `"No Brain-in-a-Vat exists."`',
        ],
        optionsHi: [
          'वे पूरी तरह मान लेते हैं कि बिना अनंत पीछे तक हर बात साबित किए कोई `"Here is one hand"` नहीं जान सकता।',
          'वे साफ करते हैं कि **बिना पहले deductive proof दिए भी किसी बात को पूरे यकीन के साथ *जाना* जा सकता है (`"Here is one hand"`)**, जिससे अनंत सिलसिला रुकता है, और उनका हाथ वाला तर्क एक पक्के **Proof** की तीनों शर्तें पूरी करता है।',
          'वे एक प्राचीन ग्रंथ का हवाला देते हैं कि गणितीय त्रिभुज इंसानी हाथ बनाते हैं।',
          'वे कहते हैं कि `"Here is one hand"` का सीधा मतलब यही है कि कोई Brain-in-a-Vat नहीं है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Exact **Moore (`pp. 26–28`)**: *"How absurd it would be to suggest that I did not KNOW it, but only believed it, and that perhaps it was not the case!"* Moore distinguishes **knowing** (`possible directly without prior argument!`) sharply from **deductively proving**—checking all 3 conditions (`distinct conclusion, known premise, valid deduction`) cleanly!',
        teachingTakeaway:
          '**Moore’s Nuance:** `Known with certainty` ≠ `Must first be proven deductively` (`"Here is one hand"` = known directly; proves external things exist)!',
        explanationHi:
          '**Moore (`pp. 26–28`)** साफ फर्क करते हैं कि किसी बात को सीधे **जानना** (`knowing`) और उसे किसी तर्क से **सिद्ध करना** (`proving`) दो अलग बातें हैं। हमें अपना हाथ दिखना किसी सबूत के बिना ही पक्का पता होता है, और उसी से बाहरी दुनिया का होना साबित हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Capitulation Error',
            whyTempting:
              'Thinks demands for prior proof defeat Moore.',
            refutation:
              'Moore rejects demanding infinite backward proofs squarely!',
          },
          2: {
            trapName: 'Anachronistic Invention',
            whyTempting:
              'Random mashup.',
            refutation:
              'Zero relation to Moore’s Cambridge lecture.',
          },
          3: {
            trapName: 'Condition #1 Violation',
            whyTempting:
              'Collapses premise into conclusion.',
            refutation:
              'Moore explicitly proves his premise (`Here is one hand`) differs from conclusion (`External objects exist`).',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'The Moorean Shift (`Certainty`, pp. 31–34)',
        sourceAnchor: 'G. E. Moore (2008), "Certainty," pp. 31–34',
        stem: 'Which exact logical counter-maneuver defines **The Moorean Shift** against Cartesian Dream/BIV Skepticism?',
        stemHi: 'Cartesian Dream या BIV संदेहवाद के खिलाफ **The Moorean Shift** की सटीक तार्किक चाल क्या है?',
        options: [
          'Rejecting formal logical *Modus Ponens* and *Modus Tollens* as meaningless grammar rules.',
          'Admitting skeletal philosophical skepticism holds 100% higher rational certainty than human eyes.',
          'Taking the skeptic’s own valid link (`If I don’t know ¬Dreaming, I don’t know I’m standing`) and **reversing it via comparative certainty**: since `"I know I am standing here speaking"` is vastly **more certain** than any abstract skeptical premise, the skeptical doubt must be false!',
          'Banishing philosophical inquiry completely inside physics clinics.',
        ],
        optionsHi: [
          'तर्क के *Modus Ponens* और *Modus Tollens* नियमों को बेकार व्याकरण मानकर छोड़ देना।',
          'यह मान लेना कि संदेहवाद की दार्शनिक बात हमारी आँखों से 100% ज़्यादा पक्की है।',
          'संदेहवादी की ही सही कड़ी (`अगर मुझे ¬Dreaming नहीं पता, तो मुझे खड़ा होना भी नहीं पता`) को **तुलनात्मक पक्केपन (comparative certainty) से पलट देना**: चूँकि `"मैं यहाँ खड़ा होकर बोल रहा हूँ"` किसी भी दार्शनिक अटकल से कहीं **ज़्यादा पक्का** है, इसलिए संदेहवादी की शर्त ही गलत होनी चाहिए।',
          'दर्शन की पढ़ाई को हमेशा के लिए अस्पतालों तक सीमित कर देना।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book **Moorean Shift (`Certainty`, pp. 31–34)**: any deduction can either run forward (`P → Q, P ⊢ Q`) or backward (`¬Q ⊢ ¬P`). Because **ordinary perceptual truths (`"Here is a hand"`) hold far higher rational plausibility than skeptical brain-in-a-vat puzzles**, rationality rejects the abstract skeptical premise (`¬K(¬Dream)`), rather than surrendering common sense!',
        teachingTakeaway:
          '**Moorean Shift Logic:** Compare certainty of **Common Sense (`Hands`)** vs. **Skeptical Premise** → Reverse *Modus Tollens* cleanly back onto skepticism!',
        explanationHi:
          '**Moorean Shift (`Certainty`, pp. 31–34)** संदेहवादी के *Modus Tollens* को उल्टा चलाता है। जब आम समझ की सच्चाई (`मेरे हाथ हैं`) किसी अमूर्त दार्शनिक शक से कहीं ज़्यादा मजबूत हो, तो तर्क उसी शक के खिलाफ चला जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Logic Confusion',
            whyTempting:
              'Thinks shifting means ditching deduction.',
            refutation:
              'Moorean Shift relies strictly on valid **Modus Ponens / Tollens** reversal!',
          },
          1: {
            trapName: 'Exact Reversal',
            whyTempting:
              'States the *Skeptic’s* verdict instead of Moore’s!',
            refutation:
              'Moore argues common-sense certainty dramatically outranks skeptical premises.',
          },
          3: {
            trapName: 'Quinean Confusion',
            whyTempting:
              'Confuses Moore (Unit 1) with Quine (Unit 4).',
            refutation:
              'Moore stays squarely in common-sense analytic philosophy.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Transmission Failure Critique of Moore (`Wright / Stroud`)',
        sourceAnchor: 'Huemer (2001); Moore (2008) commentary',
        stem: 'Why do contemporary critics (`Crispin Wright, Barry Stroud`) charge **G. E. Moore’s "Here is one hand" argument** with **"Warrant Transmission Failure"** against a committed skeptic?',
        stemHi: 'समकालीन आलोचक (`Crispin Wright, Barry Stroud`) कट्टर संदेहवादी के सामने **G. E. Moore के "Here is one hand"** तर्क पर **"Warrant Transmission Failure"** का आरोप क्यों लगाते हैं?',
        options: [
          'Because speaking out loud uses physical sound waves rather than optical photons.',
          'Because Moore’s lecture omitted naming his left thumb specifically.',
          'Because Moore assumed mathematical fractions cannot represent probabilities.',
          'Because your perceptual warrant for believing `"Here is one hand"` *already presupposes* trusting that senses aren’t trapped inside a deceptive dream/BIV—so deducing `"¬Dream / External World"` from `"Here is one hand"` **fails to transmit new independent warrant** to a listener already doubting sense reliability!',
        ],
        optionsHi: [
          'क्योंकि जोर से बोलने में रोशनी के बजाय आवाज की तरंगें इस्तेमाल होती हैं।',
          'क्योंकि Moore ने अपने भाषण में बाएँ अंगूठे का नाम नहीं लिया।',
          'क्योंकि Moore ने मान लिया कि गणित के भिन्न (fractions) संभावना नहीं दिखा सकते।',
          'क्योंकि `"Here is one hand"` पर भरोसा करने का आधार *पहले ही* यह मानकर चलता है कि इंद्रियाँ किसी सपने/BIV के धोखे में नहीं हैं—इसलिए उससे `"बाहरी दुनिया है"` निकालना उस श्रोता को **कोई नया स्वतंत्र आधार नहीं दे पाता** जो पहले से इंद्रियों पर शक कर रहा है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Elite **Unit 1 critique**: Compare `"If I’m paying for groceries (`E`), I’m not dreaming (`¬D`)!"` Even if `E` validly entails `¬D`, you only hold initial warrant to accept `E` *given antecedent background trust that senses track reality (`¬D`)*—so warrant fails cleanly to transmit across the inference against a committed skeptic (`distinguishing valid logic from epistemic circularity`!).',
        teachingTakeaway:
          '**Transmission Failure:** Deductively valid (`Hand ⊢ External World`) ≠ **Non-circular epistemic warrant** if trusting `"Hand"` already assumed external sense-reliability!',
        explanationHi:
          'Wright और Stroud की यह बारीक आलोचना दिखाती है कि अगर किसी premise (`यहाँ हाथ है`) पर भरोसा करने की शर्त ही यही हो कि हम सपना नहीं देख रहे, तो उस premise से `हम सपना नहीं देख रहे` साबित करने से संदेहवादी को कोई नया गैर-circular भरोसा नहीं मिलता।',
        distractorAnalysis: {
          0: {
            trapName: 'Physics Wordplay',
            whyTempting:
              'Reads "transmission" physically.',
            refutation:
              'Refers strictly to *epistemic warrant transmission* across premises to conclusions.',
          },
          1: {
            trapName: 'Trivial Detail Distractor',
            whyTempting:
              'Joke.',
            refutation:
              'Irrelevant.',
          },
          2: {
            trapName: 'Misplaced Concept',
            whyTempting:
              'Unrelated math.',
            refutation:
              'Moore never talks about probabilistic axioms there.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Triad: Huemer, Moore & Skeptical Closure',
        sourceAnchor: 'Michael Huemer (2001); G. E. Moore (2008)',
        stem: 'Verify three nuanced propositions spanning **Unit 1 (*Introduction*)**:\n(I) The Skeptic (`Closure + ¬K(¬BIV) ⊢ ¬K(Hands)`), the Moorean (`Closure + K(Hands) ⊢ K(¬BIV)`), and the Tracking Theorist (`Nozick`: `K(Hands) + ¬K(¬BIV) ⊢ ¬Closure`) map the three logical exits out of the **Skeptical Inconsistent Triad**.\n(II) **Michael Huemer (2001)** blames Indirect Realism’s **"Veil of Perception"** for creating gratuitous skeptical imprisonment over external physical objects.\n(III) **G. E. Moore (2008)** concludes ordinary empirical facts (`"I am wearing shoes"`) carry *lower* epistemic certainty than abstract Cartesian Demon skepticism.\nWhich statements hold accurately?',
        stemHi: '**Unit 1 (*Introduction*)** से जुड़े इन तीन कथनों की जाँच कीजिए:\n(I) Skeptic (`Closure + ¬K(¬BIV) ⊢ ¬K(Hands)`), Moorean (`Closure + K(Hands) ⊢ K(¬BIV)`), और Tracking Theorist (`Nozick`: `K(Hands) + ¬K(¬BIV) ⊢ ¬Closure`) **Skeptical Inconsistent Triad** से बाहर निकलने के तीन तार्किक रास्ते दिखाते हैं।\n(II) **Michael Huemer (2001)** बाहरी चीज़ों पर संदेहवाद को बढ़ावा देने के लिए Indirect Realism के **"Veil of Perception"** को जिम्मेदार मानते हैं।\n(III) **G. E. Moore (2008)** नतीजा निकालते हैं कि आम अनुभव की बातें (`"मैं जूते पहने हूँ"`) Cartesian संदेहवाद से *कम* पक्की होती हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (II) only',
          '(II) only',
          '(I) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (II)',
          'केवल (I)',
          '(I), (II), और (III)',
        ],
        correctIndex: 0,
        correctExplanation:
          '(I) and (II) organize **Unit 1–2** cleanly (`Skeptical Triad + Veil critique`). Statement (III) turns **G. E. Moore’s** signature thesis backwards—Moore famously proves common-sense certainty sits **vastly *HIGHER*** (`never lower!`) than skeptical philosophical abstractions!',
        teachingTakeaway:
          '**Unit 1 Architectural Summary:** **Skeptical Triad** cleanly sorts **Skeptic (`¬Hands`)**, **Moore/Huemer (`K(¬BIV)`)**, and **Nozick (`¬Closure`)**; Moore ranks common sense **HIGHER**, not lower!',
        explanationHi:
          '(I) और (II) Unit 1 के मुख्य नक्शे (`Skeptical Triad` और Huemer का `Veil` विश्लेषण) को बिल्कुल सही दिखाते हैं। (III) गलत है क्योंकि Moore का पूरा जोर इसी बात पर है कि आम अनुभव की सच्चाई संदेहवाद से *कहीं ज़्यादा पक्की* होती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Missed Triad Structure',
            whyTempting:
              'Caught Veil cleanly.',
            refutation:
              '(I) maps the exact three formal exits guiding Units 1 and 2.',
          },
          2: {
            trapName: 'Omitted Veil Diagnosis',
            whyTempting:
              'Skipped Huemer’s anti-sense-data thesis.',
            refutation:
              '(II) states the core thesis right inside Huemer’s book title!',
          },
          3: {
            trapName: 'Missed Inverted Certainty in (III)',
            whyTempting:
              'Overlooked `"lower"`.',
            refutation:
              '(III) directly reverses Moore’s *Certainty* paper!',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Edmund Gettier (1963): Two Underlying Assumptions Exposing JTB',
        sourceAnchor: 'Edmund Gettier (1963), Analysis 23(6): 121–123',
        stem: 'Which **two explicit structural principles** does **Edmund Gettier (1963)** invoke to build his counterexamples showing **Justified True Belief (`JTB`) is NOT sufficient for Knowledge**?',
        stemHi: '**Justified True Belief (`JTB`) ज्ञान के लिए काफी नहीं है**, यह दिखाने के लिए **Edmund Gettier (1963)** किन **दो साफ सिद्धांतों** का इस्तेमाल करते हैं?',
        options: [
          'Cartesian absolute Infallibility (`beliefs can never be false`) + Rejection of deductive inference.',
          '**(1) Epistemic Fallibilism** (`it is possible to be justified in believing a **false** proposition`) AND **(2) Justification Closure under Deduction** (`deducing r competently from justified q yields justification for r`)—letting accidental luck align r true.',
          'Behaviorist elimination of conscious belief + Random guessing without any evidence.',
          'Complete abolition of truth-values from logic.',
        ],
        optionsHi: [
          'पूर्ण Cartesian अचूकता (`विश्वास कभी गलत नहीं हो सकता`) + तार्किक निष्कर्ष से इनकार।',
          '**(1) Epistemic Fallibilism** (`किसी **गलत** बात में भी जायज विश्वास संभव है`) और **(2) Justification Closure under Deduction** (`जायज विश्वास q से सही तर्क द्वारा निकला r भी जायज होता है`)—जिससे अनजान संयोग से r सच हो सकता है।',
          'सचेत विश्वास को खत्म करना + बिना किसी सबूत के अंधा तुक्का मारना।',
          'तर्क से सच और झूठ के मान को पूरी तरह हटा देना।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Text-book precision on **Gettier (1963, p. 121)**: Gettier isn’t cheating with dumb ungrounded guesses! His two bullets on page 121 stipulate **(1) justified false belief** (`boss assures Jones gets job; Ford habits`) + **(2) deductive entailment preserving justification** (`10 coins / Barcelona`), letting unrelated luck make the conclusion accidentally true without Knowledge!',
        teachingTakeaway:
          '**Gettier Engine:** `Fallible Justification` + `Deductive Justification Closure` + `Canceling Lucky Truth` = **JTB without Knowledge**!',
        explanationHi:
          '**Gettier (1963, p. 121)** दिखाते हैं कि आप किसी गलत बात (`Jones को नौकरी मिलेगी`) के लिए पूरा ठोस सबूत रख सकते हैं (`Fallibilism`), और उससे सही तर्क से नया निष्कर्ष निकाल सकते हैं (`Closure`)—जो इत्तेफाक से किसी दूसरी वजह से सच हो जाए पर ज्ञान न बने।',
        distractorAnalysis: {
          0: {
            trapName: 'Infallibility Inversion',
            whyTempting:
              'Assumes `J` meant impossible-to-be-false.',
            refutation:
              'Actually, adopting **Infallibility** *blocks* Gettier (`at the ruinous price of letting Skepticism win`!).',
          },
          2: {
            trapName: 'Blind Guess Confusion',
            whyTempting:
              'Confuses Gettier with pure luck lacking justification.',
            refutation:
              'If Smith lacked strong justification, it wouldn’t even be `JTB` (`failing to refute JTB`!).',
          },
          3: {
            trapName: 'Semantic Absurdity',
            whyTempting:
              'Irrelevant.',
            refutation:
              'Obviously `JTB` explicitly requires Truth.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Robert Nozick (2008): Sensitivity, BIV Failure & Non-Closure',
        sourceAnchor: 'Robert Nozick (2008), Epistemology: An Anthology, pp. 255–279',
        stem: 'Using **Robert Nozick’s (2008) Sensitivity Condition (`If p were false, S wouldn’t believe p`: ¬ p □→ ¬ B(p))**, why do you **KNOW** `"I am sitting reading right now"` (`H`) yet **FAIL TO KNOW** `"I am not a deceived Brain-in-a-Vat"` (`¬BIV`)?',
        stemHi: '**Robert Nozick (2008) की Sensitivity Condition (`अगर p झूठ होता, तो S इसे नहीं मानता`: `¬p □→ ¬B(p)`)** से कैसे साबित होता है कि आप **`"मैं अभी बैठकर पढ़ रहा हूँ"` (`H`) तो जानते हैं**, पर **`"मैं कोई धोखा खाया Brain-in-a-Vat नहीं हूँ"` (`¬BIV`) नहीं जानते**?',
        options: [
          'Because Nozick claims sitting bodies are completely invisible to biological eyeballs.',
          'Because reading philosophy makes humans lose logical deduction ability automatically.',
          'Because in nearest worlds where `H` is false (`walking outside instead`), you **wouldn’t believe `H`** (**Sensitive ⇒ Knows `H`**), whereas in nearest worlds where `¬BIV` is false (`you ARE a vat brain!`), virtual signals ensure **you WOULD STILL believe `¬BIV`** (**Insensitive ⇒ Ignores `¬BIV`**)—breaking **Epistemic Closure**!',
          'Because Sensitivity states *"If p WERE true, S wouldn’t believe p."*',
        ],
        optionsHi: [
          'क्योंकि Nozick मानते हैं कि बैठे हुए शरीर आँखों को कभी दिखते ही नहीं।',
          'क्योंकि दर्शन पढ़ने से इंसान की तार्किक क्षमता अपने आप खत्म हो जाती है।',
          'क्योंकि पास की उन दुनियाओं में जहाँ `H` गलत है (`जैसे बाहर टहलना`), आप **`H` को नहीं मानेंगे** (**Sensitive ⇒ `H` का ज्ञान**), जबकि सबसे पास की उस दुनिया में जहाँ `¬BIV` गलत है (`आप सचमुच BIV हैं`), नकली सिग्नल की वजह से **आप फिर भी `¬BIV` मानते रहेंगे** (**Insensitive ⇒ `¬BIV` का अज्ञान**)—जिससे **Epistemic Closure** टूटती है।',
          'क्योंकि Sensitivity कहती है *"अगर p सच होता, तो S इसे नहीं मानता"*।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Razor-sharp **Nozick (`2008`)** logic! Nearest `¬H` worlds sit calmly next door (`standing up in your room`), where you notice immediately (`Sensitivity ✅`); nearest `BIV` worlds jump to vat-neuroscience simulations feeding identical illusion signals, where you remain deceived (`Sensitivity ❌`)! Accepting *both* requires boldly rejecting **Epistemic Closure**!',
        teachingTakeaway:
          '**Nozick’s Subjunctive Split:** **Hands/Reading** tracks nearest falsity sensitively ✅; **`¬BIV`** tracks nearest falsity (`actually being BIV`) *insensitively* ❌ ⇒ **No Closure**!',
        explanationHi:
          'Nozick के मुताबिक `H` के गलत होने की सबसे नजदीकी स्थिति बस कमरे से बाहर जाना है, जहाँ आप तुरंत समझ जाएँगे (`Sensitive`)। लेकिन `¬BIV` के गलत होने (यानी सचमुच BIV होने) पर भी आपको सब कुछ वैसा ही लगेगा (`Insensitive`), इसलिए Closure टूटती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Physical Absurdity',
            whyTempting:
              'Silly.',
            refutation:
              'Normal sight passes Sensitivity cleanly.',
          },
          1: {
            trapName: 'Irrational Joke',
            whyTempting:
              'Irrelevant.',
            refutation:
              'Deduction isn’t broken psychologically—*Knowledge* simply fails Closure!',
          },
          3: {
            trapName: 'Flipped Formula',
            whyTempting:
              'Scrambled Sensitivity vs. Adherence.',
            refutation:
              '**Sensitivity** tests **`¬p □→ ¬B(p)`** (`negative falsity tracking`); **Adherence** tests **`p □→ B(p)`**!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Jonardon Ganeri (2017): Śrīharṣa’s Pre-Gettier Cases & "Assurance"',
        sourceAnchor: 'Jonardon Ganeri (2017), Oxford Handbook of Indian Philosophy',
        stem: 'How does 12th-century Indian philosopher **Śrīharṣa** (`analyzed by Jonardon Ganeri 2017`) anticipate **Edmund Gettier** against *Nyāya* definitions of knowledge (*pramā*), and what alternative orientation does he propose?',
        stemHi: '12वीं सदी के भारतीय दार्शनिक **Śrīharṣa** (`Jonardon Ganeri 2017 द्वारा विश्लेषित`) ने *Nyāya* की ज्ञान परिभाषा (*pramā*) के खिलाफ **Edmund Gettier** से पहले ही कैसी मिसालें दीं, और वे क्या विकल्प सुझाते हैं?',
        options: [
          'Śrīharṣa praises *Nyāya*’s verbal definition of *pramā* as 100% immune to all accidental luck.',
          'Śrīharṣa declares Indian philosophy contains zero discussions of inference (*anumāna*) or perception (*pratyakṣa*).',
          'Śrīharṣa asserts blind gamblers always achieve infallible Vedic omniscience automatically.',
          'Śrīharṣa crafts Gettier-type counterexamples (`inferring hidden real fire mistakenly via white **mountain fog mistaken for smoke**, & a gambler guessing **5 hidden shells** accurately`) proving invariant definitions (`lakṣaṇa`) of knowledge collapse—leaving human inquiry purely with fallible practical **Assurance**!',
        ],
        optionsHi: [
          'Śrīharṣa ने *Nyāya* की *pramā* परिभाषा की तारीफ की कि वह हर संयोग से 100% सुरक्षित है।',
          'Śrīharṣa ने कहा कि भारतीय दर्शन में अनुमान (*anumāna*) या प्रत्यक्ष (*pratyakṣa*) की कोई चर्चा नहीं है।',
          'Śrīharṣa ने दावा किया कि अंधे जुआरियों को अपने आप वेद का अचूक ज्ञान मिल जाता है।',
          'Śrīharṣa ने Gettier जैसी मिसालें दीं (`पहाड़ पर सफेद **कोहरे को धुआँ समझकर** नीचे छिपी असली आग का अनुमान लगाना, और एक जुआरी का **छिपी 5 कौड़ियों** का सही तुक्का`)—यह साबित करते हुए कि ज्ञान की अचूक परिभाषा (`lakṣaṇa`) टूट जाती है और कामकाज केवल सुधार-योग्य व्यावहारिक **Assurance** पर चलता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Text-book comparative epistemology (`Ganeri 2017`)! Centring **Śrīharṣa’s *Khaṇḍanakhaṇḍakhādya*** (`800 years before Analysis 1963!`), Ganeri shows both **Fog-for-Smoke accidental fire** and **Gambler’s 5-Shells guess** dismantle every attempted *Nyāya* boundary (`lakṣaṇa`), replacing rigid definitional infallibility with pragmatic working **Assurance (*vyavahāra* confidence pending defeat)**!',
        teachingTakeaway:
          '**Śrīharṣa (`Ganeri 2017`):** **Fog-mistaken-for-Smoke + Gambler’s 5 Shells** anticipated Gettier cleanly ⇒ abandon rigid `lakṣaṇa` for revisable **Assurance**!',
        explanationHi:
          '**Ganeri (2017)** दिखाते हैं कि Śrīharṣa ने अपने ग्रंथ *Khaṇḍanakhaṇḍakhādya* में `Analysis 1963` से 800 साल पहले ही कोहरे-आग और जुआरी की 5 कौड़ियों वाले Gettier मामले रखकर *Nyāya* के कठोर `lakṣaṇa` को तोड़ा और व्यावहारिक भरोसे (**Assurance**) की बात की।',
        distractorAnalysis: {
          0: {
            trapName: 'Nyāya Victory Flip',
            whyTempting:
              'Reverses Śrīharṣa’s attack.',
            refutation:
              'Śrīharṣa’s entire treatise **demolishes (*khaṇḍana*)** *Nyāya* definitions!',
          },
          1: {
            trapName: 'Historical Erasure',
            whyTempting:
              'Eurocentric myth.',
            refutation:
              '*Nyāya–Advaita–Buddhist pramāṇa* debates represent humanity’s richest technical epistemology!',
          },
          2: {
            trapName: 'Inversion of Gambler Case',
            whyTempting:
              'Forgot point of 5 shells.',
            refutation:
              'Gambler’s lucky guess *proves* true belief isn’t genuine knowledge (`refuting flat truth-matching`)!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Why "No False Lemmas" Fails Environmental Luck (`Fake Barn County`)',
        sourceAnchor: 'Gettier aftermath (`Nozick 2008` / `Goldman`)',
        stem: 'Suppose Henry drives smoothly past **99 identical papier-mâché barn facades** in Fake Barn County (`without knowing about fakes!`), stops straight in front of **the ONE single real wooden barn**, sees it clearly, and thinks *"That’s a barn!"* Why does this case (`Goldman` / discussed alongside `Nozick`) defeat the **"No False Lemmas"** rescue of `JTB`?',
        stemHi: 'मान लीजिए Henry Fake Barn County में **99 नकली गत्ते के बाड़ों** के आगे से अनजान गुजरकर **एकमात्र असली लकड़ी के बाड़े** के सामने रुकता है, उसे साफ देखता है और सोचता है *"यह एक बाड़ा (barn) है!"* यह केस (`Goldman`) `JTB` को बचाने वाले **"No False Lemmas"** समाधान को क्यों हराता है?',
        options: [
          'Because Henry forms *"That’s a barn"* **directly via clean perception containing ZERO false intermediate reasoning steps (`no false lemma!`)**, yet his true belief remains lucky enough to fail **Safety/Sensitivity** (`had he glanced slightly earlier, he’d have called cardboard real!`).',
          'Because Henry deliberately lied to his son about cardboard walls.',
          'Because papier-mâché facades literally transform into oak timber barns inside real forests.',
          'Because Henry holds zero visual eyes or belief about barns.',
        ],
        optionsHi: [
          'क्योंकि Henry ने *"यह बाड़ा है"* **सीधे साफ आँखों से देखकर माना और इसमें कोई गलत बीच का तर्क नहीं था (`zero false lemma`)**, फिर भी माहौल के संयोग से उसका विश्वास किस्मत पर टिका था जो **Safety/Sensitivity** में फेल हो जाता है।',
          'क्योंकि Henry ने अपने बेटे से गत्ते की दीवारों के बारे में जानबूझकर झूठ बोला।',
          'क्योंकि जंगलों में नकली गत्ते अपने आप असली लकड़ी के बाड़े बन जाते हैं।',
          'क्योंकि Henry की आँखें ही नहीं थीं और न उसे बाड़े पर कोई विश्वास था।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Crucial post-Gettier evolution (`explaining why we need Nozick Sensitivity / Goldman Safety rather than simple "No False Lemmas"`!): In **Smith’s 10 Coins**, Smith relied on a **false premise (`Jones gets job`)**; in **Fake Barn County**, Henry performs **ZERO false inference steps**—his luck is **environmental** (`one inch left = cardboard deception!`), caught cleanly by modal Sensitivity/Safety (`"would easily have believed falsely!"`)!',
        teachingTakeaway:
          '**Fake Barn Knockout:** **Zero false premises (`passes No-False-Lemmas`!)**, yet **Environmental Luck** defeats Knowledge (`needs Sensitivity/Safety`)!',
        explanationHi:
          'Gettier के `10 Coins` केस में Smith एक गलत premise पर टिका था (`No False Lemmas` उसे रोक सकता था), लेकिन **Fake Barn** केस में Henry सीधे असली बाड़े को देखकर मानता है और बीच में कोई गलत बात नहीं होती—फिर भी नकली बाड़ों से घिरे होने की किस्मत ज्ञान नहीं बनने देती।',
        distractorAnalysis: {
          1: {
            trapName: 'Dishonesty Invention',
            whyTempting:
              'Missed earnest mistake.',
            refutation:
              'Henry genuinely and honestly perceives the one real barn.',
          },
          2: {
            trapName: 'Physical Absurdity',
            whyTempting:
              'Silly.',
            refutation:
              'Obviously false.',
          },
          3: {
            trapName: 'Belief Erasure',
            whyTempting:
              'Denies setup.',
            refutation:
              'Henry possesses full justified true visual belief.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 2 Critical Check: Nozick’s Method M, Kripke’s Red Barn & Śrīharṣa',
        sourceAnchor: 'Robert Nozick (2008); Jonardon Ganeri (2017)',
        stem: 'Inspect three nuanced details from **Unit 2 (*The Definition of Knowledge*)**:\n(I) **Nozick’s Grandmother Case** forces indexing **Sensitivity** specifically to the **belief-forming Method *M*** (`using eyes directly vs. trusting family gossip`), preventing absurd denial of normal sight.\n(II) **Saul Kripke** noted a tricky anomaly inside Nozick’s framework: if Fake Barn County holds exclusively **green cardboard facades** while real barns are **red**, seeing a real **red barn** lets you know `"That is a red barn"` (`no fake red barns exist!`) yet supposedly **FAIL to know `"That is a barn"` (`Abominable Red-Barn puzzle`)**!\n(III) **Nozick’s Tracking Theory** cleanly preserves **Epistemic Closure** without any concessions to skeptics.\nWhich claims hold accurately?',
        stemHi: '**Unit 2 (*The Definition of Knowledge*)** से जुड़ी इन तीन बारीकियों को परखिए:\n(I) **Nozick का Grandmother Case** बताता है कि **Sensitivity** को विश्वास बनाने वाले खास तरीके **Method *M*** (`खुद आँखों से देखना` बनाम `परिवार की बात मानना`) से जोड़ना क्यों जरूरी है।\n(II) **Saul Kripke** ने Nozick के मॉडल में एक अजीब गड़बड़ निकाली: अगर Fake Barn County में सिर्फ **हरे नकली बाड़े** हों और असली बाड़े **लाल** हों, तो एक **लाल बाड़े** को देखकर आप `"यह लाल बाड़ा है"` तो जान लेंगे पर `"यह बाड़ा है"` **नहीं जान पाएँगे** (`Red-Barn puzzle`)।\n(III) **Nozick की Tracking Theory** संदेहवादियों को कोई छूट दिए बिना **Epistemic Closure** को पूरी तरह बचाए रखती है।\nइनमें से कौन-से दावे सही हैं?',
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
          'Elite technical mastery of **Nozick (2008)**: **(I)** explains *why* Method *M* appears inside his formula (`Grandmother eyes vs. phone`), and **(II)** captures **Kripke’s ingenious Red-Barn counterexample** against bare Sensitivity! Statement (III) reverses Nozick completely: **Nozick famously *REJECTS* Epistemic Closure** specifically over `BIV` scenarios!',
        teachingTakeaway:
          '**Nozick Frontier Nuances:** Method `M` (`Grandmother`) + **Kripke Red-Barn anomaly** + explicit **Rejection of Closure** (`refuting III`).',
        explanationHi:
          '(I) और (II) बिल्कुल सटीक हैं: दादी का उदाहरण Method `M` की जरूरत दिखाता है और Kripke का लाल बाड़ा (`Red Barn`) Sensitivity की एक मशहूर समस्या उजागर करता है। लेकिन (III) गलत है क्योंकि Nozick खुलेआम **Epistemic Closure** को छोड़ देते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Kripke Critique',
            whyTempting:
              'Remembered Grandmother cleanly, skipped Kripke Red-Barn.',
            refutation:
              '(II) states Saul Kripke’s famous published counter-puzzle against Nozick’s tracking sensitivity!',
          },
          2: {
            trapName: 'Closure Inversion in (III)',
            whyTempting:
              'Forgot Nozick rejects Closure.',
            refutation:
              'Nozick explicitly denies Closure across `Hands → ¬BIV` (`pp. 262–268`)!',
          },
          3: {
            trapName: 'Included Inverted (III)',
            whyTempting:
              'Missed closure reversal.',
            refutation:
              'Statement (III) directly opposes Nozick’s signature philosophical move.',
          },
        },
      },

      // --- UNIT 3 (Targets: 2, 3, 0, 1, 2) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Wilfrid Sellars (2008): The Myth of the Given & Space of Reasons',
        sourceAnchor: 'Wilfrid Sellars (2008), Epistemology: An Anthology, pp. 94–98',
        stem: 'What foundational epistemological error does **Wilfrid Sellars (2008)** unmask under the label **"The Myth of the Given"**?',
        stemHi: '**Wilfrid Sellars (2008)** **"The Myth of the Given"** के नाम से ज्ञानशास्त्र की किस बुनियादी गलती का पर्दाफाश करते हैं?',
        options: [
          'Assuming empirical scientists should collect real experimental telescope measurements.',
          'Rejecting formal logical reasoning in favor of silent sensory intuition.',
          'Conflating **non-conceptual causal sensory hits (`neurons/raw sensations`)** with **epistemic justification**, forgetting that placing any state as knowledge locates it inside the conceptual **Logical Space of Reasons**.',
          'Denying physical objects ever interact causally with human retinas or eardrums.',
        ],
        optionsHi: [
          'यह मान लेना कि वैज्ञानिकों को दूरबीन से असली प्रयोग और नाप-जोख करनी चाहिए।',
          'खामोश इंद्रिय-अनुभव के पक्ष में तार्किक सोच को खारिज कर देना।',
          '**बिना किसी concept वाली इंद्रियों की भौतिक चोट (`neurons/कच्चा एहसास`)** को **epistemic justification** के बराबर मान लेना—यह भूलते हुए कि किसी भी चीज़ को ज्ञान का आधार बनने के लिए conceptual **Logical Space of Reasons** के अंदर आना पड़ता है।',
          'यह इनकार करना कि बाहरी चीज़ें कभी हमारी आँखों या कानों पर असर डालती हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Verbatim **Sellars (2008, pp. 94–98)**: classical empiricism wants **pre-conceptual raw sensory impressions** (`outside conceptual norms!`) to act simultaneously like **justificatory premises** (`inside the Logical Space of Reasons`). Sellars proves raw causal stimulation cannot justify propositions without learned conceptual mastery (`making pure non-conceptual foundations mythical`)!',
        teachingTakeaway:
          '**Myth of the Given (`Sellars`):** **Causal Physics ≠ Epistemic Reasons**; pure unconceptualized sensations can’t justify inside the **Space of Reasons**!',
        explanationHi:
          '**Sellars (2008, pp. 94–98)** साफ करते हैं कि पुराने empiricists एक असंभव बात चाहते थे: एक तरफ कच्चा अनुभव बिना किसी सीखे हुए concept के हो, और दूसरी तरफ वह तार्किक कारण की तरह हमारे विश्वास को सही भी ठहराए। भौतिक कारण **Space of Reasons** की जगह नहीं ले सकते।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Science Caricature',
            whyTempting:
              'Misreads critique of foundationalism as hating empirical observation.',
            refutation:
              'Sellars celebrates science explicitly as a **"self-correcting enterprise"** (`p. 97`)!',
          },
          1: {
            trapName: 'Opposite View',
            whyTempting:
              'Describes raw sense-data foundationalism itself!',
            refutation:
              'Sellars defends conceptual logical articulation precisely against brute non-conceptual intuition.',
          },
          3: {
            trapName: 'Idealist Distortion',
            whyTempting:
              'Confuses epistemology with causal denial.',
            refutation:
              'Sellars is a robust scientific realist affirming physical causal contact—simply separating *causation* from *epistemic justification*!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Sellars (2008): Why Empirical Science Doesn’t Need Static Foundations',
        sourceAnchor: 'Wilfrid Sellars (2008), pp. 96–98',
        stem: 'At the famous climax of **"Does Empirical Knowledge Have a Foundation?" (`2008, pp. 97–98`)**, if there is NO infallible static "Given" base beneath observation reports, how does **Wilfrid Sellars** insist empirical science stays rational rather than arbitrary?',
        stemHi: '**"Does Empirical Knowledge Have a Foundation?" (`2008, pp. 97–98`)** के मशहूर अंत में, अगर अवलोकन के नीचे कोई अचूक स्थिर "Given" नींव नहीं है, तो **Wilfrid Sellars** के अनुसार अनुभवजन्य विज्ञान मनमाना होने के बजाय तार्किक कैसे बना रहता है?',
        options: [
          'By relying strictly on pure unverified dogmatic faith decrees issued by ancient academies.',
          'By asserting every observation report is 100% logically infallible anyway regardless of theory.',
          'By abandoning all testing and treating comic novels identically to chemistry.',
          'Because **empirical knowledge is a *self-correcting enterprise*** capable of putting **ANY single belief in jeopardy (`scrutinizing and revising even basic observation reports when global conflict demands`)—though NOT all beliefs at once!**',
        ],
        optionsHi: [
          'प्राचीन अकादमियों के बिना जाँचे अंधे आदेशों पर निर्भर रहकर।',
          'यह मानकर कि सिद्धांत चाहे कुछ भी कहें, हर अवलोकन रिपोर्ट 100% अचूक ही होती है।',
          'सारी जाँच बंद करके कॉमिक किताबों और केमिस्ट्री को एक जैसा मानकर।',
          'क्योंकि **अनुभवजन्य ज्ञान एक *self-correcting enterprise* (खुद को सुधारने वाला सिलसिला) है** जो जरूरत पड़ने पर **किसी भी एक दावे को सवालों के घेरे में रखकर बदल सकता है (`यहाँ तक कि बुनियादी अवलोकन को भी`)—बस सबको एक साथ नहीं!**',
        ],
        correctIndex: 3,
        correctExplanation:
          'Immortal **Sellars quote (`pp. 97–98`)**: replacing static pyramid foundations cleanly with dynamic Neurath-like revision—*"Science is rational **not** because it has a foundation, **but** because it is a **self-correcting enterprise which can put any claim in jeopardy, though not all at once**"* (`echoing holistic coherence + empirical constraint`!).',
        teachingTakeaway:
          '**Sellars’s Verdict:** Rationality = **Self-Correcting Enterprise** (`put any single claim in jeopardy, never all at once`), NOT frozen infallible floors!',
        explanationHi:
          '**Sellars (`pp. 97–98`)** का यह प्रसिद्ध वाक्य स्थिर नींव की जगह गतिशील सुधार को रखता है: विज्ञान इसलिए तार्किक नहीं कि उसके नीचे कोई पक्की जमीन है, बल्कि इसलिए कि वह एक *self-correcting enterprise* है जो किसी भी बात को जाँचकर सुधार सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Dogmatism Trap',
            whyTempting:
              'One horn of Agrippan Trilemma.',
            refutation:
              'Self-correction explicitly *forbids* permanent dogmas.',
          },
          1: {
            trapName: 'Infallibilism Relapse',
            whyTempting:
              'Restates the classical foundation view Sellars destroyed!',
            refutation:
              'Observation reports remain fundamentally *fallible and revisable* (`e.g. realizing "Wait—yellow neon lamps fooled my red sighting!"`).',
          },
          2: {
            trapName: 'Relativism Caricature',
            whyTempting:
              'Treats anti-foundationalism as anything-goes chaos.',
            refutation:
              'Sellars holds empirical confrontation tightly inside scientific self-correction.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Laurence BonJour (2017): Agrippan Trilemma & Pure Coherentism Cracks',
        sourceAnchor: 'Laurence BonJour (2017), Blackwell Guide to Epistemology, pp. 117–142',
        stem: 'According to **Laurence BonJour (2017)**, what fatal vulnerability undermines **Pure Coherentism** (`holding solely internal relations among beliefs justify empirical knowledge without direct sensory input`)?',
        stemHi: '**Laurence BonJour (2017)** के अनुसार, **Pure Coherentism** (`कि बिना सीधे इंद्रिय-इनपुट के सिर्फ विश्वासों का आपसी तालमेल ही अनुभवजन्य ज्ञान को सही ठहराता है`) में कौन-सी जानलेवा कमजोरी है?',
        options: [
          'The **Isolation & Alternative-System Objections**: an intricate fictional novel or completely coherent paranoid delusion disconnected from external reality would achieve full "justification" without touching the real physical world!',
          'That Pure Coherentists forbid beliefs from contradicting one another inside logic.',
          'That Pure Coherentism establishes absolute Cartesian indubitable foundations instantly.',
          'That no two beliefs can ever share any explanatory connection inside human minds.',
        ],
        optionsHi: [
          '**Isolation & Alternative-System Objections**: कोई बेहद पेचीदा मनगढ़ंत कहानी या पूरी तरह सुसंगत पागलपन का भ्रम भी जो असल बाहरी दुनिया से बिल्कुल कटा हो, बिना दुनिया को छुए पूरा "justified" मान लिया जाएगा।',
          'कि Pure Coherentists तर्क में विश्वासों को आपस में टकराने से मना करते हैं।',
          'कि Pure Coherentism तुरंत Cartesian अचूक नींव खड़ी कर देता है।',
          'कि इंसानी मन में कोई भी दो विश्वास आपस में कभी जुड़ ही नहीं सकते।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Text-book **BonJour (`2017, pp. 128–138`)** critique that eventually pushed BonJour himself back toward moderate foundationalism: pure internal belief-harmony lacks empirical friction (`**Isolation Objection**`) and leaves equally self-consistent alternate storybooks (`**Alternative Fairytales Objection**`) indistinguishable from genuine science!',
        teachingTakeaway:
          '**Coherentism’s Fatal Crack (`BonJour 2017`):** Internal consistency without **external sensory anchoring** allows **Isolated Coherent Fairytales**!',
        explanationHi:
          '**BonJour (`2017, pp. 128–138`)** खुद दिखाते हैं कि केवल अंदरूनी तालमेल (`coherence`) से बाहरी दुनिया से जुड़ाव पक्का नहीं होता (**Isolation Objection**), और एक जैसी सुसंगत पर झूठी कहानियों (**Fairytales**) के बीच चुनने का कोई आधार नहीं बचता।',
        distractorAnalysis: {
          1: {
            trapName: 'Opposite Trait',
            whyTempting:
              'Contradiction is what Coherentism *forbids*!',
            refutation:
              'Logical consistency sits at Coherentism’s core.',
          },
          2: {
            trapName: 'Foundationalist Swap',
            whyTempting:
              'Confuses Coherentism with Descartes.',
            refutation:
              'Coherentism explicitly *denies* linear Cartesian bedrock.',
          },
          3: {
            trapName: 'Absurd Denial',
            whyTempting:
              'Denies explanatory inference.',
            refutation:
              'Mutual explanatory inference is Coherentism’s primary tool.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'BonJour’s Meta-Justification Dilemma Against Naive Foundationalism',
        sourceAnchor: 'Laurence BonJour (2017), pp. 119–128',
        stem: '**Assertion (A):** In **BonJour’s (2017)** dialectical audit, even **Moderate Foundationalism** (`claiming non-inferential "basic beliefs" hold defeasible justification`) faces a sharp dilemma regarding **why** basic beliefs are likely true.\n**Reason (R):** If a subject possesses *zero conscious reason* linking basic belief B to truth, trusting B looks **epistemically arbitrary** (`dogmatic leap`); yet if the subject *does* hold a justifying premise `"Sensory beliefs of kind K reliably track truth"`, then B’s justification immediately turns **inferential (`re-igniting the Regress`!)**.',
        stemHi: '**Assertion (A):** **BonJour (2017)** के विश्लेषण में **Moderate Foundationalism** (`कि बिना तर्क के "basic beliefs" में बदलाव-योग्य आधार होता है`) के सामने भी एक तीखी दुविधा आती है कि ये basic beliefs सच के करीब *क्यों* हैं।\n**Reason (R):** अगर व्यक्ति के पास basic belief `B` को सच से जोड़ने का *कोई सचेत कारण न हो*, तो `B` पर भरोसा **मनमाना (arbitrary)** लगता है; और अगर वह `"इस तरह के इंद्रिय-विश्वास ज्यादातर सच होते हैं"` जैसा कोई कारण रखे, तो `B` का आधार तुरंत **inferential हो जाता है (`जिससे Regress फिर शुरू हो जाता है`)**।',
        options: [
          'Both (A) and (R) are true, yet (R) solves regress via Pure Coherentism effortlessly.',
          'Both (A) and (R) are true, and (R) states **BonJour’s classic Meta-Justification Dilemma** accurately (`motivating BonJour’s later turn to direct conscious acquaintance`).',
          '(A) is false because basic empirical beliefs never face any internalist challenge.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, पर (R) Pure Coherentism से regress को आसानी से हल कर देता है।',
          '(A) और (R) दोनों सही हैं, और (R) **BonJour के क्लासिक Meta-Justification Dilemma** को सटीक बताता है (`जिसने BonJour को बाद में direct conscious acquaintance की ओर मोड़ा`)।',
          '(A) गलत है क्योंकि बुनियादी अनुभवजन्य विश्वासों पर कभी कोई अंदरूनी सवाल नहीं उठता।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Exact **BonJour (`2017 / 1978`)** razor trap! That **Meta-Justificatory Ascent Argument** (`arbitrary if lacking meta-truth insight; inferential if possessing meta-truth premise`) forced BonJour eventually to argue **direct conscious non-doxastic acquaintance** (`holding truth-conducive phenomenal content directly in consciousness without forming an extra propositional meta-premise!`).',
        teachingTakeaway:
          '**BonJour’s Foundationalism Fork:** `No truth-link awareness = Arbitrary`; `Meta-premise link = Inferential Regress` → Cure: **Direct Conscious Acquaintance** (`or Unit 4 Reliabilism!`).',
        explanationHi:
          'BonJour का यह **Meta-Justificatory Ascent Argument** बुनियादी विश्वासों को दो पाटों में फँसाता है: बिना कारण मानो तो अंधा भरोसा, और कारण बताओ तो वह फिर से किसी और बात पर निर्भर होकर **regress** खड़ा कर देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Coherentism Blindness',
            whyTempting:
              'Thought (R) endorsed Coherentism without flaws.',
            refutation:
              'BonJour (`2017`) exposes deep cracks inside *both* naive foundationalism and pure coherentism!',
          },
          2: {
            trapName: 'Ignorance of Trilemma',
            whyTempting:
              'Assumes foundationalism sits unchallenged.',
            refutation:
              'This exact dilemma drove fifty years of analytic epistemology.',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Unfamiliar with Blackwell essay.',
            refutation:
              'Verbatim core of BonJour (`2017`).',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Sellars vs. BonJour on Conscious Acquaintance & Crossword Foundherentism',
        sourceAnchor: 'Sellars (2008); BonJour (2017), pp. 117–142',
        stem: 'How does **Laurence BonJour’s later (`2017`) defense of Moderate Foundationalism via *Direct Conscious Acquaintance*** try answering **Wilfrid Sellars’s (2008) Myth of the Given** without reverting to naive Cartesian sense-data?',
        stemHi: '**Laurence BonJour (2017)** का बाद वाला *Direct Conscious Acquaintance* आधारित **Moderate Foundationalism** **Wilfrid Sellars (2008) के Myth of the Given** का जवाब बिना पुराने Cartesian sense-data में लौटे कैसे देने की कोशिश करता है?',
        options: [
          'By asserting non-conscious unconscious stomach enzymes logically infer physics theorems.',
          'By throwing out sensory experience totally and embracing pure Coherentism.',
          'By distinguishing **brute blind physical causation** (`which can’t justify`) from **direct first-person conscious awareness (`acquaintance` with built-in phenomenal character — e.g., actually feeling sharp pain or redness)**, proposing non-doxastic experiential awareness grounds fallible empirical beliefs directly (`debated fiercely by Sellarsians!`).',
          'By affirming every perceptual hallucination holds 100% infallible mathematical certainty.',
        ],
        optionsHi: [
          'यह दावा करके कि पेट के अचेत एंजाइम तार्किक ढंग से भौतिकी के नियम निकालते हैं।',
          'इंद्रिय-अनुभव को पूरी तरह फेंककर शुद्ध Coherentism अपनाकर।',
          '**अंधे भौतिक कारण** (`जो सही नहीं ठहरा सकते`) और **सीधे सचेत अनुभव (`acquaintance`, जिसमें खुद का एहसास शामिल है—जैसे तेज दर्द या लालिमा महसूस करना)** के बीच फर्क करके, ताकि बिना पूरे शब्द-वाक्य बनाए ही सचेत अनुभव शुरुआती विश्वासों को आधार दे सके (`जिस पर Sellarsians से तीखी बहस जारी है`)।',
          'यह मानकर कि हर इंद्रिय-भ्रम में 100% गणित जैसी अचूकता होती है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Subtle **BonJour (`2017`) ↔ Sellars (`2008`)** frontier! BonJour argues Sellars’s dichotomy (`"either blind meaningless physics OR full propositional conceptual belief"`) skips **conscious phenomenal acquaintance** (`feeling pain or seeing red expanse directly`—neither blind clockwork nor full articulated sentence!), offering fallible yet non-arbitrary empirical footing (`while Neo-Sellarsians counter even acquaintance demands conceptual uptake inside the Space of Reasons`!).',
        teachingTakeaway:
          '**Frontier Dispute:** Does **Direct Conscious Acquaintance (`BonJour 2017`)** sit cleanly *between* brute physics and articulated beliefs—or collapse right back into **Sellars’s Myth of the Given**?',
        explanationHi:
          '**BonJour (2017)** कहते हैं कि Sellars ने केवल दो ही रास्ते माने—या तो अंधा भौतिक शरीर या फिर पूरे वाक्यों वाले विचार—और बीच के **direct conscious acquaintance** को छोड़ दिया। दर्द या लाल रंग को सीधे महसूस करना अपने आप में सचेत और सच दिखाने वाला अनुभव है, हालांकि Sellarsians अभी भी इस पर बहस करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Physics Confusion',
            whyTempting:
              'Confuses conscious acquaintance with digestion.',
            refutation:
              'BonJour stresses **first-person conscious awareness**, utterly unlike unconscious digestion!',
          },
          1: {
            trapName: 'Coherentist Flip',
            whyTempting:
              'Remembered BonJour’s 1978 position rather than 2017!',
            refutation:
              'Crucial historical update: **2017 BonJour** abandons Pure Coherentism for Moderate Acquaintance Foundationalism!',
          },
          3: {
            trapName: 'Infallibility Overstatement',
            whyTempting:
              'Confuses Moderate with Classical Cartesian Foundationalism.',
            refutation:
              'BonJour stresses perceptual beliefs about external chairs remain **fallible**!',
          },
        },
      },

      // --- UNIT 4 (Targets: 3, 0, 1, 2, 3) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'W. V. O. Quine (2008): Epistemology Naturalized',
        sourceAnchor: 'W. V. O. Quine (2008), Epistemology: An Anthology, pp. 528–537',
        stem: 'What radical transformation of the entire discipline does **W. V. O. Quine (2008)** propose in *"Epistemology Naturalized"* after documenting the collapse of **Carnapian sense-datum reductions**?',
        stemHi: '**Carnap के sense-datum रूपांतरण** के फेल होने के बाद **W. V. O. Quine (2008)** *"Epistemology Naturalized"* में पूरे विषय में कौन-सा क्रांतिकारी बदलाव करने का प्रस्ताव रखते हैं?',
        options: [
          'Returning to Platonic timeless Forms completely detached from physical sense organs.',
          'Banning cognitive psychology and experimental science out of all universities forever.',
          'Defending Descartes’s infallible Evil-Demon proof strictly via armchair logic.',
          'Abandoning traditional armchair foundationalist **"First Philosophy"** cleanly so epistemology falls into place simply as a **descriptive empirical chapter of psychology and natural science** (`tracing scientifically how retinal stimulation yields rich world-theory`).',
        ],
        optionsHi: [
          'इंद्रियों से पूरी तरह कटे Plato के शाश्वत Forms की ओर लौट जाना।',
          'सभी विश्वविद्यालयों से मनोविज्ञान और प्रयोग आधारित विज्ञान को हमेशा के लिए बंद करा देना।',
          'सिर्फ armchair तर्क से Descartes के Evil Demon वाले सबूत का बचाव करना।',
          'पारंपरिक **"First Philosophy"** को साफ तौर पर छोड़कर epistemology को **मनोविज्ञान और प्राकृतिक विज्ञान के एक वर्णनात्मक हिस्से** के रूप में रख देना (`ताकि वैज्ञानिक ढंग से देखा जा सके कि इंद्रियों के छोटे इनपुट से दुनिया का पूरा सिद्धांत कैसे बनता है`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Text-book **Quine (`pp. 528–537`)**: *"Epistemology, or something like it, simply falls into place as a chapter of psychology and hence of natural science."* Having shown both **Doctrinal** (`Humean certainty`) and **Conceptual** (`Carnapian Aufbaul translation + holism`) reductions fail, Quine embraces studying human cognition **from inside empirical science itself**!',
        teachingTakeaway:
          '**Quine’s Revolution (`2008`):** First-Philosophy reductions (`Hume/Carnap`) failed ⇒ Study **"meager sensory input → torrential output"** empirically inside **Natural Science**!',
        explanationHi:
          '**Quine (`pp. 528–537`)** का मशहूर ऐलान है कि जब Hume का पक्का निगमन और Carnap का अनुवाद दोनों फेल हो गए, तो epistemology को आकाश में नींव ढूँढने के बजाय मनोविज्ञान और प्राकृतिक विज्ञान के भीतर एक अध्याय बन जाना चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Platonist Inversion',
            whyTempting:
              'Totally non-Quinean.',
            refutation:
              'Quine is an uncompromising naturalist rejecting transcendent armchair metaphysics.',
          },
          1: {
            trapName: 'Anti-Science Flip',
            whyTempting:
              'Inverted Quine upside-down.',
            refutation:
              'Quine elevates **natural science** as the supreme framework!',
          },
          2: {
            trapName: 'Cartesian Reversal',
            whyTempting:
              'Describes Quine’s primary target!',
            refutation:
              'Cartesian armchair foundations are literally what Quine buries!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Jaegwon Kim’s Normativity Objection Against Quine (`Quine 2008`)',
        sourceAnchor: 'Quine (2008) debate / Jaegwon Kim ("What is Naturalized Epistemology?")',
        stem: 'Why does **Jaegwon Kim** object famously that **Quine’s Replacement Naturalism** *"changes the subject"* rather than actually answering traditional epistemological questions?',
        stemHi: '**Jaegwon Kim** यह मशहूर आरोप क्यों लगाते हैं कि **Quine का Replacement Naturalism** असली सवालों का जवाब देने के बजाय *"विषय ही बदल देता है"* (`changes the subject`)?',
        options: [
          'Because traditional epistemology is irreducibly **normative (`evaluating justification, good vs. bad reasons, what we OUGHT to believe`)**, whereas purely descriptive causal psychology merely catalogs *how* brains factually operate (`including cognitive illusions and superstition!`).',
          'Because Quine refused to read scientific physiology textbooks.',
          'Because human brains lack neurons or sensory retinal nerve receptors.',
          'Because psychology prohibits running controlled scientific experiments.',
        ],
        optionsHi: [
          'क्योंकि पारंपरिक epistemology बुनियादी रूप से **normative (`क्या सही या गलत कारण हैं, हमें क्या मानना चाहिए`)** है, जबकि सिर्फ वर्णन करने वाला मनोविज्ञान केवल यह गिनता है कि दिमाग *असल में कैसे चलता है* (`जिसमें अंधविश्वास और भ्रम भी शामिल हैं`)।',
          'क्योंकि Quine ने शारीरिक विज्ञान की किताबें पढ़ने से मना कर दिया था।',
          'क्योंकि इंसानी दिमाग में न्यूरॉन या आँखों की नसें होती ही नहीं हैं।',
          'क्योंकि मनोविज्ञान में नियंत्रित वैज्ञानिक प्रयोग करने की मनाही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Exact **Kim Normativity Objection**: *"Take **justification/normativity** away from epistemology, and there is no epistemology left!"* Psychology describes equally neutrally *how* paranoid delusions AND Newton’s physics form causally—only **normative criteria** (`answered naturalistically later by Alvin Goldman’s Process Reliabilism!`) explain why Newton counts as **justified** while delusions fail!',
        teachingTakeaway:
          '**Kim vs. Quine:** **Justification is Normative (`OUGHT`)**; descriptive causal psychology (`IS`) abandons normative appraisal—requiring **Goldman’s Reliabilist rescue**!',
        explanationHi:
          'Kim का प्रसिद्ध निचोड़ है कि अगर epistemology से **justification और normativity (`OUGHT`)** निकाल दें, तो वह बचती ही नहीं। मनोविज्ञान केवल विवरण (`IS`) देता है—वह पागलपन और विज्ञान बनने की प्रक्रिया दोनों का समान रूप से वर्णन करता है, पर सही-गलत का फर्क नहीं करता।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-Bio Error',
            whyTempting:
              'Opposite.',
            refutation:
              'Quine explicitly embraced physiological sensory receptors (`"stimulation of sensory receptors"`).',
          },
          2: {
            trapName: 'Biological Nonsense',
            whyTempting:
              'Absurd.',
            refutation:
              'False.',
          },
          3: {
            trapName: 'Method Distractor',
            whyTempting:
              'Irrelevant.',
            refutation:
              'Kim’s objection targets the **Descriptive–Normative (`Is–Ought`)** conceptual gap.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Alvin Goldman (2008): Process Reliabilism & Norman the Clairvoyant',
        sourceAnchor: 'Alvin Goldman (2008), pp. 333–347; BonJour Norman Critique',
        stem: 'How does **Alvin Goldman (2008)** preserve normative **Epistemic Justification** inside Naturalism, and what specific flaw does **BonJour’s "Norman the Clairvoyant"** expose inside bare unrestricted **Process Reliabilism**?',
        stemHi: '**Alvin Goldman (2008)** Naturalism के भीतर **Epistemic Justification** को कैसे बचाते हैं, और **BonJour का "Norman the Clairvoyant"** बेरोक-टोक **Process Reliabilism** में कौन-सी कमी उजागर करता है?',
        options: [
          'Goldman demands total Cartesian internal access to every syllable of logic; Norman proves children never learn perception.',
          'Goldman grounds **Justification** externally in **truth-conducive cognitive Process Reliability (`high truth-output ratio`)**; **Norman (`100% reliable psychic power operating with ZERO supporting evidence and against scientific sanity`)** seems **unjustified** despite high reliability (`showing bare reliability needs No-Defeater safeguards`)!',
          'Goldman declares unreliable random coin-flipping processes 100% justified whenever luck matches truth.',
          'Norman proves Evil Demons always guarantee human beliefs reach 100% objective truth.',
        ],
        optionsHi: [
          'Goldman तर्क के हर अक्षर तक पूरी Cartesian अंदरूनी पहुँच माँगते हैं; Norman साबित करता है कि बच्चे कभी देखना नहीं सीखते।',
          'Goldman **Justification** को बाहर से **सच पैदा करने वाली दिमागी प्रक्रिया के भरोसे (`Process Reliability`)** पर टिकाते हैं; जबकि **Norman (`बिना किसी सबूत के और विज्ञान के खिलाफ काम करने वाली 100% सटीक मानसिक शक्ति`)** ज्यादा सटीक होकर भी **unjustified** लगता है (`जो दिखाता है कि सिर्फ सटीकता के साथ No-Defeater शर्त भी जरूरी है`)।',
          'Goldman कहते हैं कि सिक्का उछालकर तुक्का लगने पर भी वह 100% justified है।',
          'Norman साबित करता है कि Evil Demon हमेशा इंसानी विश्वासों को 100% सच बनाता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Text-book mastery of **Goldman (2008)** & **Norman**! Goldman solves Kim’s normativity puzzle (`evaluating cognitive mechanisms via truth-conducive reliability ratios`), letting young kids know cleanly without philosophical essays. **BonJour’s Norman** reveals why external reliability **by itself (`without Negative Coherence / No-Defeater checks`)** permits epistemically reckless dogmatism!',
        teachingTakeaway:
          '**Goldman + Norman:** `Justification = Reliable Cognitive Process` (`Externalist Naturalism`) → **Norman** exposes why reckless un-evidenced flashes need a **No-Defeater check**!',
        explanationHi:
          '**Goldman (2008)** Process Reliabilism से Kim की normativity समस्या हल करते हैं (`अच्छी प्रक्रिया वह है जो सच दे`)। लेकिन **Norman** का केस दिखाता है कि अगर किसी के पास बिना किसी सबूत या समझ के कोई 100% सही अतींद्रिय शक्ति काम करे, तो हम उसे justified नहीं मानते—यानी **No-Defeater** जैसी शर्त चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Internalist Swap',
            whyTempting:
              'Confuses Goldman with BonJour/Descartes.',
            refutation:
              'Goldman is literally modern epistemology’s premier **Externalist**!',
          },
          2: {
            trapName: 'Reliability Reversal',
            whyTempting:
              'Opposite of Reliabilism.',
            refutation:
              'Goldman explicitly *disqualifies* coin-flipping (`0.50`) and wishful thinking (`~0.10`) as unreliable!',
          },
          3: {
            trapName: 'Demon Confusion',
            whyTempting:
              'Scrambled the two distinct challenges.',
            refutation:
              '**New Evil Demon** tests *necessity* (`0% reliable yet internally justified`); **Norman** tests *sufficiency* (`100% reliable yet unjustified`)!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Wesley Buckwalter (2024): Auditing Epistemic Thought Experiments & X-Phi',
        sourceAnchor: 'Wesley Buckwalter (2024), Guide to Thought Experiments in Epistemology',
        stem: 'What balanced verdict does **Wesley Buckwalter (2024)** offer regarding **Experimental Philosophy (`X-Phi`) audits** of classic epistemic **Thought Experiments (`Gettier, Fake Barns, Stakes`)**?',
        stemHi: 'क्लासिक **Thought Experiments (`Gettier, Fake Barns, Stakes`)** की **Experimental Philosophy (`X-Phi`)** जाँच पर **Wesley Buckwalter (2024)** कौन-सा संतुलित फैसला देते हैं?',
        options: [
          'That empirical surveys show zero humans anywhere across Earth recognize differences between lucky guesses and real knowledge.',
          'That epistemologists must burn every thought experiment book and ban asking hypothetical questions permanently.',
          'While early X-Phi sparked panic over demographic variation, rigorous replications confirm **robust cross-cultural rejection of core Gettier luck**, alongside **genuine contextual/framing sensitivities (`e.g. Fake Barns & Stakes`)** proving empirical cognitive scrutiny strengthens armchair theorizing!',
          'That only university logic professors know what common English words like "know" mean.',
        ],
        optionsHi: [
          'कि सर्वे दिखाते हैं कि धरती पर किसी भी इंसान को तुक्के और असली ज्ञान का फर्क नहीं पता।',
          'कि दार्शनिकों को हर काल्पनिक उदाहरण वाली किताब जलाकर सवाल पूछना बंद कर देना चाहिए।',
          'हालाँकि शुरुआती X-Phi से सांस्कृतिक बदलावों को लेकर घबराहट फैली थी, पक्के दोहराए गए प्रयोग दिखाते हैं कि **हर संस्कृति में लोग Gettier के संयोग को एकमत से खारिज करते हैं**, जबकि **Fake Barns और Stakes में संदर्भ व प्रस्तुति का असली असर दिखता है** (`जो साबित करता है कि अनुभवजन्य जाँच दार्शनिक सोच को मजबूत बनाती है`)।',
          'कि सिर्फ विश्वविद्यालय के तर्कशास्त्र के प्रोफेसर ही जानते हैं कि `"know"` शब्द का मतलब क्या है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Accurate **2024 Buckwalter** synthesis: rejecting *both* hasty 2001 panic (`"Gettier varies totally wildly across cultures!"`) *and* blind armchair arrogance (`"testing folk intuitions is irrelevant"`), **Buckwalter (2024)** documents resilient cross-cultural **Gettier anti-luck intuitions** *alongside* real sensitivity across **Fake Barn environmental luck** and **pragmatic stakes framing**—marrying **Quinean empiricism** fruitfully to conceptual epistemology!',
        teachingTakeaway:
          '**Buckwalter (2024):** Cross-cultural replications validate **core Gettier anti-luck** universally while exposing framing complexity on **Fake Barns / Stakes** (`constructive X-Phi!`).',
        explanationHi:
          '**Buckwalter (2024)** दोनों अतियों को खारिज करते हैं: न तो Gettier के मामले संस्कृति के हिसाब से पूरी तरह बिखरते हैं (बल्कि वे हर जगह मजबूत हैं), और न ही आम लोगों की समझ बेकार है—बल्कि `Fake Barns` और `Stakes` जैसी बारीकियाँ दार्शनिक सिद्धांतों को बेहतर बनाती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Relativist Hyperbole',
            whyTempting:
              'Misreads early 2001 X-Phi headlines.',
            refutation:
              'Massive follow-up replications (`Machery, Kim & Yuan, Turri`) confirmed wide **universal Gettier intuition convergence**!',
          },
          1: {
            trapName: 'Burn-The-Armchair Extremism',
            whyTempting:
              'Exaggerates X-Phi skepticism.',
            refutation:
              'Buckwalter highlights *indispensable constructive value* of thought experiments when audited cleanly.',
          },
          3: {
            trapName: 'Elitist Expertise Fallacy',
            whyTempting:
              'Assumes PhD dogma beats empirical checks.',
            refutation:
              'Buckwalter shows expert intuition isn’t immune to theoretical distortion either.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full DSE 10 Cross-Synthesis (`Skepticism, Śrīharṣa, Sellars & Naturalism`)',
        sourceAnchor: 'Full DSE 10 (Huemer, Moore, Gettier, Nozick, Ganeri, Sellars, BonJour, Quine, Goldman, Buckwalter)',
        stem: 'Audit three integrative theses connecting **all four Units of DSE 10**:\n(I) **Quine’s (`2008`)** appeal to **Otto Neurath’s Boat** (`repairing epistemology from inside empirical science without Cartesian foundational bedrock`) directly echoes **Wilfrid Sellars’s (`2008`)** characterization of science as a **"self-correcting enterprise capable of putting any single claim in jeopardy—never all at once."**\n(II) Both **Robert Nozick (`2008` Method *M* tracking)** and **Alvin Goldman (`2008` Process Reliabilism)** adopt **Epistemic Externalism**, allowing subjects to possess knowledge/justification without consciously reciting meta-justifying theories.\n(III) **Śrīharṣa (`Ganeri 2017`)** champions infallible Cartesian foundationalist definitions (`lakṣaṇa`) proving absolute eternal certainty across human *vyavahāra*.\nWhich statements hold accurately?',
        stemHi: '**DSE 10 की चारों Units** को जोड़ने वाले इन तीन बड़े दावों को जाँचिए:\n(I) **Quine (2008)** का **Otto Neurath’s Boat** वाला उदाहरण (`बिना Cartesian नींव के विज्ञान के अंदर से ही उसकी मरम्मत करना`) सीधे **Wilfrid Sellars (2008)** के विज्ञान को **"self-correcting enterprise"** बताने से जुड़ता है।\n(II) **Robert Nozick (`2008`, Method *M*)** और **Alvin Goldman (`2008`, Process Reliabilism)** दोनों **Epistemic Externalism** अपनाते हैं, जिससे इंसान बिना ऊँचे सिद्धांत रटे भी जान सकता है।\n(III) **Śrīharṣa (`Ganeri 2017`)** इंसानी कामकाज में अचूक Cartesian नींव वाली परिभाषाओं (`lakṣaṇa`) का समर्थन करते हैं।\nइनमें से कौन-से कथन सही हैं?',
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
          '(I) and (II) forge dazzling analytical synthesis connecting **Sellars ↔ Quine** (`holistic non-foundational self-correction`) and **Nozick ↔ Goldman** (`Externalist modal/process tracking overcoming internalist regresses`)! Statement (III) violently inverts **Śrīharṣa (`Ganeri 2017`)**, who **destroys** infallible *lakṣaṇa* definitions to leave fallible pragmatic **Assurance**!',
        teachingTakeaway:
          '**DSE 10 Master Compass:** `Sellars ↔ Quine` (`self-correcting Neurath Ship`) + `Nozick ↔ Goldman` (`Externalism`) + **Śrīharṣa (`Anti-Lakṣaṇa Assurance`)**!',
        explanationHi:
          '(I) (`Sellars ↔ Quine` का बिना नींव वाला सुधार) और (II) (`Nozick ↔ Goldman` का Externalism) पूरे कोर्स की बेहतरीन कड़ियाँ हैं। लेकिन (III) गलत है क्योंकि Śrīharṣa किसी भी अचूक `lakṣaṇa` परिभाषा को पूरी तरह तोड़ते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Externalist Twin',
            whyTempting:
              'Caught Neurath–Sellars nicely.',
            refutation:
              '(II) captures the unified Externalist turn spanning Unit 2 (`Nozick`) and Unit 4 (`Goldman`).',
          },
          1: {
            trapName: 'Omitted Neurath–Sellars Bridge',
            whyTempting:
              'Focused solely on Externalism.',
            refutation:
              '(I) connects Unit 3’s anti-Given holism seamlessly to Unit 4’s Quinean Naturalism.',
          },
          2: {
            trapName: 'Inverted Śrīharṣa in (III)',
            whyTempting:
              'Thought Indian Advaitin meant dogmatic *lakṣaṇa* definitions.',
            refutation:
              'In `Ganeri (2017)`, **Śrīharṣa literally refutes (*khaṇḍana*)** every invariant *pramā* definition!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Skepticism, Veil of Perception & The Moorean Shift',
        instruction: 'Match each Unit 1 problem or rebuttal accurately with its exact philosophical characterization.',
        instructionHi:
          'Unit 1 की हर समस्या या जवाब को उसके सटीक दार्शनिक रूप से मिलाइए।',
        columnAHeader: 'Term / Argument',
        columnBHeader: 'Epistemic Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Veil of Perception (Huemer 2001)',
            right: 'Indirect realism treating awareness as private mental images, blocking direct verification of outer chairs',
            rationale: 'Forces skepticism unless replaced by Direct Realism and Phenomenal Conservatism.',
            rationaleHi:
              '**Veil of Perception (Huemer 2001)** मानता है कि हम सीधे मन की निजी तस्वीरों को देखते हैं, जिससे बाहरी चीज़ों की सीधी जाँच रुक जाती है।',
          },
          {
            id: 'p2',
            left: 'Epistemic Closure Skeptical Trap',
            right: 'Moves via Modus Tollens from failing to rule out BIV scenarios to losing knowledge of ordinary hands',
            rationale: 'Generates the core Triad forcing Mooreans vs. Nozickians apart.',
            rationaleHi:
              '**Epistemic Closure Skeptical Trap** BIV की संभावना को नकार न पाने से *Modus Tollens* चलाकर सामान्य हाथों के ज्ञान को भी छीन लेता है।',
          },
          {
            id: 'p3',
            left: 'Moore’s Three Proof Conditions',
            right: 'Distinct conclusion, known certain premise Here is a hand, and valid deductive entailment',
            rationale: 'Clarifies why knowing a premise directly needs no prior infinite proof.',
            rationaleHi:
              '**Moore’s Three Proof Conditions** दिखाती हैं कि अलग निष्कर्ष, बिना पहले सबूत के जाना गया `Here is a hand`, और सही deduction एक पूरा सबूत बनाते हैं।',
          },
          {
            id: 'p4',
            left: 'The Moorean Shift (Certainty)',
            right: 'Inverts skeptical Modus Tollens by ranking common sense far more certain than abstract skeptical premises',
            rationale: 'Preserves external-world knowledge rationally even without refuting skeptics on their rules.',
            rationaleHi:
              '**The Moorean Shift** आम समझ के पक्केपन को दार्शनिक संदेहवाद से ऊपर रखकर *Modus Tollens* को संदेहवाद पर ही पलट देता है।',
          },
          {
            id: 'p5',
            left: 'Warrant Transmission Failure',
            right: 'Warns trusting hand perception already presupposes no-dreaming reliability against committed skeptics',
            rationale: 'Contemporary Wright/Stroud audit separating valid deduction from circular epistemic persuasiveness.',
            rationaleHi:
              '**Warrant Transmission Failure** चेतावनी देती है कि कट्टर संदेहवादी के सामने हाथ देखकर बाहरी दुनिया साबित करना पहले से इंद्रियों के भरोसे पर टिका है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Post-Gettier Epistemology, Nozick & Śrīharṣa (`Ganeri 2017`)',
        instruction: 'Match each definition test or counterexample cleanly with its exact theoretical lesson.',
        instructionHi:
          'ज्ञान की परिभाषा की हर कसौटी या उदाहरण को उसके सही सबक से मिलाइए।',
        columnAHeader: 'Case / Theory',
        columnBHeader: 'Philosophical Lesson',
        pairs: [
          {
            id: 'p1',
            left: 'Gettier 10 Coins / Barcelona Cases',
            right: 'Combines fallible justified false premise with deductive closure and freak coincidence to defeat JTB',
            rationale: 'Proves Justified True Belief is strictly insufficient for genuine knowledge.',
            rationaleHi:
              '**Gettier 10 Coins / Barcelona** में जायज गलत आधार, सही तर्क और अनजान संयोग मिलकर दिखाते हैं कि `JTB` ज्ञान के लिए काफी नहीं।',
          },
          {
            id: 'p2',
            left: 'Fake Barn County vs. No False Lemmas',
            right: 'Direct sight of sole real barn amid cardboard facades holds zero false inference yet fails knowledge',
            rationale: 'Exposes environmental luck defeating simple anti-false-lemma fixes.',
            rationaleHi:
              '**Fake Barn County** दिखाता है कि बिना किसी गलत बीच के तर्क (`No False Lemmas`) के भी सिर्फ माहौल के संयोग से ज्ञान रुक जाता है।',
          },
          {
            id: 'p3',
            left: 'Nozick Sensitivity (`¬p -> ¬Bp`)',
            right: 'Requires tracking falsehood across nearest worlds via Method M, dropping Epistemic Closure on BIVs',
            rationale: 'Saves K(Hands) while conceding ¬K(¬BIV), risking the Abominable Conjunction.',
            rationaleHi:
              '**Nozick Sensitivity (`¬p → ¬Bp`)** Method `M` से `Hands` का ज्ञान बचाती है पर BIV पर फेल होकर Closure छोड़ने को मजबूर करती है।',
          },
          {
            id: 'p4',
            left: 'Śrīharṣa’s Fog-Mistaken-for-Smoke Case',
            right: '12th-century Indian pre-Gettier trap where mist inferred as smoke luckily hits hidden real fire',
            rationale: 'Refuted rigid Nyāya pramā definitions centuries prior to Gettier (Ganeri 2017).',
            rationaleHi:
              '**Śrīharṣa का कोहरे-धुएँ वाला केस** Gettier से सदियों पहले दिखाता है कि गलत संकेत से संयोग से असली आग पकड़ लेना ज्ञान नहीं बनता।',
          },
          {
            id: 'p5',
            left: 'Knowledge as Assurance (Śrīharṣa)',
            right: 'Abandons guaranteed invariant lakṣaṇa boundaries for revisable practical confidence in action',
            rationale: 'Reflects Advaita dialectical critique dismantling dogmatic realist certainty.',
            rationaleHi:
              '**Knowledge as Assurance (Śrīharṣa)** अचूक `lakṣaṇa` सीमाओं को छोड़कर सुधार-योग्य व्यावहारिक भरोसे से काम चलाने की बात करता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Foundationalism, Myth of the Given & Coherentism',
        instruction: 'Match each Unit 3 argument cleanly to Wilfrid Sellars (2008) or Laurence BonJour (2017).',
        instructionHi:
          'Unit 3 के हर तर्क को Wilfrid Sellars (2008) या Laurence BonJour (2017) से सही मिलाइए।',
        columnAHeader: 'Concept / Dilemma',
        columnBHeader: 'Epistemological Significance',
        pairs: [
          {
            id: 'p1',
            left: 'Myth of the Given (Sellars 2008)',
            right: 'Conflates raw non-conceptual sensory stimulation with normative reasons inside the Space of Reasons',
            rationale: 'Proves brute physical hits cannot justify propositions without learned conceptual capacity.',
            rationaleHi:
              '**Myth of the Given (`Sellars`)** कच्ची भौतिक चोटों को **Space of Reasons** के अंदर तार्किक आधार समझने की गलती उजागर करता है।',
          },
          {
            id: 'p2',
            left: 'Self-Correcting Enterprise',
            right: 'Holds empirical science stays rational by revising any claim piecemeal rather than via infallible floors',
            rationale: 'Reconciles empirical accountability smoothly with anti-foundationalist holism.',
            rationaleHi:
              '**Self-Correcting Enterprise** बताता है कि विज्ञान अचूक नींव के बजाय किसी भी दावे को बारी-बारी जाँचकर सुधारने से तार्किक रहता है।',
          },
          {
            id: 'p3',
            left: 'Agrippan Regress Trilemma',
            right: 'Forces inferential justification toward infinite chain, vicious circle, arbitrary stop, or non-inferential base',
            rationale: 'Central structural dilemma motivating Foundationalism vs. Coherentism.',
            rationaleHi:
              '**Agrippan Regress Trilemma** हर तर्क श्रृंखला को अनंत कड़ियों, गोल चक्कर या मनमानी रोक के सामने लाकर Foundationalism व Coherentism की लड़ाई चलाता है।',
          },
          {
            id: 'p4',
            left: 'Isolation & Fairytale Objections',
            right: 'Proves internal belief consistency without sensory world-input leaves coherent fiction equal to truth',
            rationale: 'Exposes Pure Coherentism’s fatal detachment from external empirical reality.',
            rationaleHi:
              '**Isolation & Fairytale Objections** साबित करते हैं कि बिना बाहरी अनुभव के Pure Coherentism मनगढ़ंत कहानियों को भी सच के बराबर मान लेता है।',
          },
          {
            id: 'p5',
            left: 'BonJour’s 2017 Acquaintance Turn',
            right: 'Abandons earlier coherentism for moderate direct conscious sensory acquaintance grounding fallible beliefs',
            rationale: 'Bridges experience and belief without demanding Cartesian infallibility.',
            rationaleHi:
              '**BonJour का 2017 Acquaintance Turn** पुरानी Coherentism छोड़कर सीधे सचेत इंद्रिय-अनुभव से बिना अचूकता के बुनियादी विश्वासों को आधार देता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Naturalism (`Quine`), Reliabilism (`Goldman`) & X-Phi (`Buckwalter 2024`)',
        instruction: 'Match each Unit 4 naturalist theory or critique cleanly with its precise issue.',
        instructionHi:
          'Unit 4 के हर naturalist सिद्धांत या आलोचना को उसके सही मुद्दे से मिलाइए।',
        columnAHeader: 'Thinker / Objection',
        columnBHeader: 'Analytical Issue',
        pairs: [
          {
            id: 'p1',
            left: 'Quine’s Collapse Diagnosis (`2008`)',
            right: 'Concludes Humean truth-deduction and Carnapian sense-translation both fail, folding into psychology',
            rationale: 'Turns epistemology from First Philosophy into empirical cognitive inquiry inside Neurath’s Boat.',
            rationaleHi:
              '**Quine’s Collapse Diagnosis (`2008`)** Hume और Carnap दोनों के फेल होने पर epistemology को Neurath’s Boat की तरह मनोविज्ञान में ले जाता है।',
          },
          {
            id: 'p2',
            left: 'Jaegwon Kim’s Normativity Objection',
            right: 'Charges descriptive replacement psychology loses evaluative justification and thus changes the subject',
            rationale: 'Clarifies why causal brain descriptions alone fail to sort good from bad evidence.',
            rationaleHi:
              '**Jaegwon Kim’s Normativity Objection** आरोप लगाता है कि सिर्फ दिमाग के काम का वर्णन करने से सही-गलत मूल्यांकन छूट जाता है।',
          },
          {
            id: 'p3',
            left: 'Goldman Process Reliabilism',
            right: 'Preserves normative naturalism by measuring truth-conducive reliability of cognitive belief mechanisms',
            rationale: 'Awards infants and perception non-reflective external justification.',
            rationaleHi:
              '**Goldman Process Reliabilism** सच पैदा करने वाली दिमागी प्रक्रिया के भरोसे से Naturalism के अंदर normativity को वापस लाती है।',
          },
          {
            id: 'p4',
            left: 'Norman Clairvoyant vs. New Evil Demon',
            right: 'Tests sufficiency via reckless 100% ESP versus necessity via faultless 0%-reliable Demon victims',
            rationale: 'Demonstrates bare truth-ratio needs No-Defeater and Normal-World refinements.',
            rationaleHi:
              '**Norman vs. New Evil Demon** दिखाते हैं कि सिर्फ सत्य-दर काफी नहीं (`Norman`) और न ही हमेशा जरूरी (`Demon`), इसलिए **No-Defeater** आदि जोड़ने पड़ते हैं।',
          },
          {
            id: 'p5',
            left: 'Wesley Buckwalter (2024) X-Phi Audit',
            right: 'Documents cross-cultural core Gettier robustness alongside pragmatic stakes sensitivity in thought experiments',
            rationale: 'Applies naturalistic empirical rigor straight back onto armchair philosophical methodology.',
            rationaleHi:
              '**Wesley Buckwalter (2024) X-Phi Audit** प्रयोगों से दिखाता है कि Gettier हर संस्कृति में मजबूत है, पर Fake Barns और Stakes में संदर्भ का असर पड़ता है।',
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
          'Explain the **Cartesian–Closure Skeptical Argument** (`Michael Huemer 2001`) and analyze how **G. E. Moore (2008)** deploys **"Proof of an External World"** and **The Moorean Shift** in reply (`noting the Transmission Failure concern`).',
        questionHi:
          '**Cartesian–Closure Skeptical Argument** (`Michael Huemer 2001`) समझाइए और विश्लेषण कीजिए कि **G. E. Moore (2008)** इसके जवाब में **"Proof of an External World"** और **The Moorean Shift** कैसे इस्तेमाल करते हैं (`Transmission Failure` की चिंता का जिक्र करते हुए)।',
        keyTermsToInclude: [
          'BIV / Dream Indistinguishability',
          'Epistemic Closure Principle',
          'Veil of Perception (Huemer)',
          'Moore’s 3 Proof Rules & "Here is one hand"',
          'Moorean Shift vs. Transmission Failure',
        ],
        answerOutline: [
          'Reconstruct the **Skeptical Triad**: `K(Hands)` + `Closure [K(Hands) → K(¬BIV)]` + `¬K(¬BIV)` (`Veil of Perception / BIV sensory indistinguishability`).',
          'Summarize **Moore’s Hand Proof**: meets all 3 proof requirements (`distinct premise/conclusion, known premise without needing infinite proof, deductive validity`).',
          'Explain **The Moorean Shift (`Certainty`)**: ordinary `"Here is one hand"` beats abstract skeptical doubts in certainty—reversing *Modus Tollens*—while noting the **Transmission Failure** critique (`relying on hand perception already assumes external world trustworthiness`).',
        ],
        modelAnswer:
          'In Chapter II of *Skepticism and the Veil of Perception* (`2001`), **Michael Huemer** traces skepticism’s magnetic pull to combining **indistinguishable Brain-in-a-Vat (`BIV`) illusions**, the **Epistemic Closure Principle** (`[K(P) ∧ K(P → Q)] → K(Q)`), and **Indirect Realism’s "Veil of Perception"** (`confining minds behind private inner sense-ideas`): if I don’t know I’m not a handless BIV (`¬K(¬BIV)`), Closure strips away ordinary knowledge of my hands (`¬K(Hands)`).\n\nIn *"Proof of an External World"* (`pp. 26–28`) and *"Certainty"* (`pp. 31–34`), **G. E. Moore (2008)** meets this head-on by raising both hands: *"Here is one hand... therefore external things exist."* Satisfying all three proof conditions (`distinct conclusion, known premise, deductive entailment`), Moore stresses we can **know** immediate perceptual premises cleanly *without* requiring infinite prior proof! Most boldly, **The Moorean Shift** turns skeptical logic upside-down: since `"I know I have hands"` holds radically **higher epistemic certainty** than dubious philosophical dream arguments, we reject the skeptic’s premise via reverse *Modus Tollens* (`concluding K(¬BIV)`). Although critics (**Crispin Wright**) argue perceptual warrant fails **Transmission** across `Hands → ¬BIV` to unconvinced skeptics (`presupposing external reliability upfront`), Moore—reinforced by Huemer’s Direct Realism—vindicates everyday rational confidence.',
        simpleAnswerHi:
          'Huemer (2001) दिखाते हैं कि संदेहवाद **BIV** के एक जैसे लगने वाले अनुभव, **Epistemic Closure** और Indirect Realism के **Veil of Perception** को जोड़कर हमें यह मानने पर मजबूर करता है कि हमें हाथों का भी ज्ञान नहीं (`¬K(¬BIV) ⊢ ¬K(Hands)`)। जवाब में **G. E. Moore** पहले अपने हाथ दिखाकर कहते हैं कि किसी बात को सीधे जानने के लिए पहले उसका तर्क देना जरूरी नहीं, और इस तरह उनका हाथ वाला तर्क Proof की तीनों शर्तें पूरी करता है। दूसरे, `Certainty` में **Moorean Shift** लगाकर वे तर्क को पलट देते हैं—क्योंकि आम समझ (`"यहाँ हाथ है"`) किसी भी दार्शनिक शक से कहीं ज़्यादा पक्की है। अंत में **Crispin Wright** की **Transmission Failure** आलोचना का ध्यान रखना जरूरी है कि इंद्रियों पर पहले से शक करने वाले के सामने यह तर्क नया स्वतंत्र भरोसा नहीं दे पाता।',
        examinerNote:
          'Credit clean contrast uniting **Closure Skepticism**, **Unproven Known Premise (`not infinite regress`)**, **Relative-Certainty Shift**, and **Transmission Failure**.',
        sourceAnchor: 'Michael Huemer (2001), Ch. II; G. E. Moore (2008), pp. 26–34',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the **Cartesian–Closure Skeptical Challenge** as formulated by **Michael Huemer (2001)** alongside **G. E. Moore’s (2008)** *"Proof of an External World"* and *"Certainty"*, assessing whether the **Moorean Shift** and **Direct Realism** defeat skeptical arguments without circular **Transmission Failure**.',
        questionHi:
          '**Michael Huemer (2001)** के **Cartesian–Closure Skeptical Challenge** और **G. E. Moore (2008)** के *"Proof of an External World"* व *"Certainty"* का गहराई से मूल्यांकन कीजिए—जाँचते हुए कि क्या **Moorean Shift** और **Direct Realism** बिना circular **Transmission Failure** में फँसे संदेहवाद को हराते हैं।',
        keyTermsToInclude: [
          'Cartesian Brain-in-a-Vat (BIV) Indistinguishability',
          'Epistemic Closure Principle [K(P) ∧ K(P→Q)] → K(Q)',
          'Veil of Perception (Indirect Realism) vs. Direct Realism',
          'Moore’s 3 Rules for Proof & Unproven Known Premises',
          'The Moorean Shift vs. Transmission Failure (Wright)',
        ],
        answerOutline: [
          '**Introduction**: State the epistemological crisis launching **DSE 10 Unit 1**: why vivid Brain-in-a-Vat scenarios paired with **Epistemic Closure** threaten all ordinary empirical knowledge.',
          '**Part 1 — Michael Huemer (2001) on Skepticism’s Two Traps**: Reconstruct the **Veil of Perception (`Indirect Realism`: trapping minds behind private mental sense-data)** and **Phenomenal Indistinguishability (`BIV`)**; explain why Huemer argues Direct Realism removes the artificial inference gap (`Phenomenal Conservatism / Phenomenal Seemings`).',
          '**Part 2 — G. E. Moore (2008) on Proof & Certainty**: Trace Moore’s distinction between *proving* and *knowing* (`three strict proof criteria met without needing infinite proof of `"I am not dreaming"`!`); demonstrate **The Moorean Shift** flipping skeptical *Modus Tollens* into *Modus Ponens* via superior comparative certainty.',
          '**Part 3 — Critical Objections (`Wright’s Transmission Failure` & `Dogmatism`)**: Diagnose **Crispin Wright’s** charge that perceptual warrant (`seeing hands`) presupposes `¬BIV` upfront (`failing to transmit epistemic conviction rationally to skeptics`), comparing **Pryor/Huemer Liberalism** and **Nozick’s anti-Closure retreat (`Unit 2 bridge`)**.',
          '**Conclusion**: Weigh Moore’s robust common-sense epistemic asymmetry against structural skeptical challenges.',
        ],
        modelAnswer:
          '**1. The Architecture of Modern Skepticism:** Radical external-world skepticism acquires explosive force not from wild paranoia, but from a razor-sharp deductive paradox reconstructed systematically by **Michael Huemer (`2001, Ch. II`)**:\n- **Premise 1 (`Skeptical Ignorance`):** I do not know that I am not a bodiless **Brain in a Vat (`¬K(¬BIV)`)**, because any vat-electrode signal duplicates ordinary sensory appearances (`Indistinguishability`).\n- **Premise 2 (`Epistemic Closure`):** If I know I have two hands (`K(Hands)`), and I know having hands entails I am not a handless brain in a vat (`K(Hands → ¬BIV)`), then I must know I am not a BIV (`K(¬BIV)`).\n- **Conclusion:** Since I lack knowledge of `¬BIV`, **I do not know I have two hands (`¬K(Hands)`)**!\n\n**2. Huemer’s Diagnosis: Breaking the "Veil of Perception":** In *Skepticism and the Veil of Perception*, **Michael Huemer** exposes the hidden engine rendering Premise 1 overwhelmingly intuitive: classical **Indirect / Representative Realism (`Locke, Descartes`)** interposes private mental *"sense-data / appearances"* between our minds and external tables like an opaque **Veil of Perception**. Once minds remain confined solely to inner impressions, bridging safely from *inside the curtain* out to real material trees becomes virtually impossible! Huemer counters via **Direct Realism** and **Phenomenal Conservatism**: perceptual awareness puts us in direct cognitive contact with physical objects (`appearing as it does provides prima facie defeasible justification unless positive grounds defeat it`), erasing the skeptic’s gratuitous *"prove your senses aren’t hallucinating first!"* burden.\n\n**3. G. E. Moore’s Double Defense (`Proof` and `Certainty`, 2008):** Stepping onto the stage decades earlier in *"Proof of an External World"* (`pp. 26–28`) and *"Certainty"* (`pp. 31–34`), **G. E. Moore** executes two audacious moves:\n- **First, Distinguishing Proof from Knowledge:** Holding up his hands cleanly (*"Here is one hand, and here is another..."*), Moore demonstrates his argument satisfies every strict logical condition of genuine proof: *(i)* distinct conclusion (`External objects exist`) from premise (`Two hands exist`), *(ii)* deductive validity, and *(iii)* genuinely **known** premises! When critics protest *"Wait—you never proved you aren’t dreaming!"*, Moore catches the fatal confusion smoothly: **I can KNOW a concrete perceptual truth without having first built a deductive proof for every remote background presupposition (`blocking infinite regress`)!**\n- **Second, The Moorean Shift (`Certainty`):** Notice Moore and the skeptic share the *exact same conditional premise* (`If I don’t know I’m awake / not a BIV, then I don’t know I’m standing here`). Logic alone cannot tell which end breaks! So Moore asks rationally: **Which belief possesses greater epistemic certainty—that abstract philosophical skepticism rests on flawless assumptions, OR that right now I am standing with two hands?** Because concrete perceptual clarity crushes speculative philosophy in rational credibility, **The Moorean Shift** reverses skeptical *Modus Tollens* into affirming *I know I’m not a BIV!*\n\n**4. The Critical Verdict (`Transmission Failure` vs. `Closure Denial`):** **Crispin Wright** challenges Moore sharply via **Transmission Failure**: even if `"Hands"` entails `"¬BIV"` deductively, perceptual evidence (`hands appearing visually`) can ONLY give warrant for `"Hands"` **if one is ALREADY entitled to dismiss `BIV` hallucinations** (`making Moore’s hand-proof rationally question-begging to convert a skeptic!`). Compare **Robert Nozick’s (`Unit 2`)** rival surgery (`sacrificing Epistemic Closure altogether via Sensitivity`) alongside **Huemer & James Pryor’s Epistemic Liberalism** (`arguing immediate perceptual seemings genuinely defeat skepticism without prior anti-BIV certificates`). Ultimately, **Moore (2008)** and **Huemer (2001)** prove that **philosophical skepticism cannot hide behind "neutral common sense"**: rejecting everyday perceptual knowledge always costs vastly more epistemic plausibility than questioning abstract skeptical heuristics.',
        simpleAnswerHi:
          'यह 20 अंकों का जवाब तीन हिस्सों में सधेगा: पहले **Huemer (2001)** के हिसाब से संदेहवाद का ढाँचा (`BIV + Epistemic Closure`) और **Veil of Perception** से पैदा होने वाली कैद (`सिर्फ अंदरूनी sense-data दिखने से बाहरी दुनिया तक पहुँच न रहना`) समझाइए, जिसे Huemer **Direct Realism** और **Phenomenal Conservatism** से तोड़ते हैं। दूसरे हिस्से में **Moore (2008)** के दोनों कदम स्पष्ट कीजिए—एक तरफ **knowing vs. proving** का फर्क (अनंत सबूत की जरूरत न होना) और दूसरी तरफ **Moorean Shift** (आम समझ की तुलनात्मक मजबूती से *Modus Tollens* को संदेहवाद पर पलटना)। तीसरे हिस्से में **Wright और Stroud** की **Transmission Failure** और dogmatism वाली आलोचना दिखाइए, और निष्कर्ष निकालिए कि संदेहवादी की शर्तों पर न सही, लेकिन आम तार्किक जिम्मेदारी के लिहाज से Moore और Direct Realism संदेहवाद को संतुलित रूप से कमजोर करते हैं।',
        examinerNote:
          'Top-band 20-mark scripts systematically synthesize **BIV Closure Triad**, **Huemer’s Veil Critique**, **Moore’s `Proof ≠ Infinite Prior Proof` + `Moorean Shift`**, and **Crispin Wright’s Transmission Failure** (`plus clean preview of Nozick/Liberalism`).',
        sourceAnchor: 'Michael Huemer (2001), Ch. II; G. E. Moore (2008), pp. 26–34',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Compare **Edmund Gettier’s (1963)** **10 Coins / Barcelona** counterexamples against `JTB` with **12th-century Indian philosopher Śrīharṣa’s (`Jonardon Ganeri 2017`)** pre-Gettier refutations of *Nyāya* (`pramā`).',
        questionHi:
          '`JTB` के खिलाफ **Edmund Gettier (1963)** की **10 Coins / Barcelona** मिसालों की तुलना 12वीं सदी के भारतीय दार्शनिक **Śrīharṣa (`Jonardon Ganeri 2017`)** द्वारा *Nyāya* (`pramā`) के खंडन से कीजिए।',
        keyTermsToInclude: [
          'JTB (Fallibilism + Deductive Closure)',
          'Smith, Jones & 10 Coins / Barcelona',
          'Śrīharṣa (Khaṇḍanakhaṇḍakhādya)',
          'Mist/Fog Mistaken for Smoke over Hidden Fire',
          'Gambler’s 5 Cowrie Shells & Knowledge as Assurance',
        ],
        answerOutline: [
          'Explain how **Gettier (`1963`)** uses **Fallibilist Justification + Deductive Closure** (`"10 Coins"` / `"Jones owns a Ford ∨ Brown in Barcelona"`) to produce **Justified True Belief without Knowledge** (`Double Luck`).',
          'Summarize **Śrīharṣa’s (`Ganeri 2017`) 12th-century Benares precedents**: **mistaking billowing fog for smoke** yet inferring real fire hidden accidentally behind the hill, plus the **Gambler’s lucky guess of 5 cowrie shells**.',
          'Contrast Śrīharṣa’s radical conclusion (`abandoning invariant *lakṣaṇa* definitions entirely for provisional practical **Assurance**`) against Western post-Gettier 4th-condition patching (`plus Gaṅgeśa’s Navya-Nyāya reply`).',
        ],
        modelAnswer:
          'In 1963 (*Analysis*, pp. 121–123), **Edmund Gettier** dismantled the tripartite consensus (`Knowledge = Justified True Belief`) using two **Double-Luck** thought experiments grounded on **Fallibilism** (`rational justification for a false belief`) plus **Deductive Closure**: Smith rightly deduces *"Whoever gets the job has 10 coins"* from false premise `"Jones gets the job"`—coming out **accidentally true** solely because Smith himself unknowingly wins with 10 coins in his own pocket (`similarly deducing "Ford ∨ Barcelona" safely when Brown happens randomly into Barcelona!`).\n\nRemarkably, **Jonardon Ganeri (2017)** documents that Indian Advaitin dialectician **Śrīharṣa (*Khaṇḍanakhaṇḍakhādya*)** shattered *Nyāya*’s formal definitions of knowledge (**pramā**) nearly **eight centuries earlier** using the identical logical trap! In Śrīharṣa’s mountain case, an observer mistakes **white morning fog** for smoke (`false inferential indicator!`), applies *Nyāya*’s valid invariable concomitance (*vyāpti*), and concludes *"Fire burns on that mountain"*—which turns out **purely accidentally true** thanks to concealed fire burning behind the mist! Pairing this with a **Gambler blindly guessing five cowrie shells** correctly, Śrīharṣa rejects rigid invariant definitions (**lakṣaṇa-khaṇḍana**) altogether (`even motivating *Navya-Nyāya* Gaṅgeśa’s causal revisions`), re-grounding everyday inquiry cleanly in fallible, revisable **Assurance (`vyavahāra`)**.',
        simpleAnswerHi:
          '**Gettier (1963)** ने **Fallibilism** और **Deductive Closure** से **Double-Luck** के दो प्रसिद्ध उदाहरण दिए: `10 Coins` में Smith जायज पर गलत बात (`Jones को नौकरी मिलेगी`) से सही तर्क निकालता है और अनजान संयोग से खुद के जेब में 10 सिक्के होने से वह बात सच निकल जाती है। **Ganeri (2017)** दिखाते हैं कि इससे 800 साल पहले ही काशी के **Śrīharṣa** ने *Nyāya* के ज्ञान लक्षणों (`pramā`) के खिलाफ ठीक ऐसे ही उदाहरण रखे थे—जैसे पहाड़ पर सफेद कोहरे को धुआँ समझकर आग का अनुमान लगाना (जहाँ संयोग से सचमुच आग हो), या जुआरी का छिपी 5 कौड़ियों का सही तुक्का। फर्क उनके नतीजे में है: Gettier के बाद पश्चिम में बेहतर परिभाषा ढूँढी गई, जबकि Śrīharṣa ने हर अचूक `lakṣaṇa` परिभाषा को बेकार बताकर केवल सुधार-योग्य व्यावहारिक **Assurance** को स्वीकार किया।',
        examinerNote:
          'Award full credit for accurately tracing **Double Luck** across **Gettier (10 Coins/Barcelona)** AND **Śrīharṣa (Fog–Fire + 5 Shells)** plus **Assurance vs. Lakṣaṇa**.',
        sourceAnchor: 'Edmund Gettier (1963), pp. 121–123; Jonardon Ganeri (2017)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Edmund Gettier’s (1963)** demolition of **Justified True Belief (`JTB`)** alongside **Jonardon Ganeri’s (2017)** exposition of **12th-century Indian philosopher Śrīharṣa**, explaining why **Robert Nozick’s (2008) Tracking Theory** rejects **Closure** yet runs into **Kripke/DeRose** objections.',
        questionHi:
          '**Edmund Gettier (1963)** द्वारा **Justified True Belief (`JTB`)** के खंडन और **Jonardon Ganeri (2017)** द्वारा **Śrīharṣa** की व्याख्या का विश्लेषण कीजिए—और बताइए कि **Robert Nozick (2008) की Tracking Theory** **Closure** को क्यों छोड़ती है तथा किन **Kripke/DeRose** आपत्तियों में फँसती है।',
        keyTermsToInclude: [
          'Fallibilism + Deductive Closure (Gettier 10 Coins / Barcelona)',
          'Śrīharṣa’s Fog-over-Fire & Gambler’s 5 Shells (Ganeri 2017)',
          'Knowledge as revisable Assurance (Anti-Lakṣaṇa)',
          'Nozick’s Sensitivity (¬p □→ ¬Bp) & Method M',
          'Closure Denial / Abominable Conjunction / Fake Barns',
        ],
        answerOutline: [
          'Unpack **Gettier (1963)** (`Fallibilism + Deductive Closure` producing accidental truth via **10 Coins / Barcelona**) alongside **Fake Barn County** defeating naive `"No False Lemmas"` repairs.',
          'Spotlight **Śrīharṣa (`Ganeri 2017`)**: prove how 12th-century Benares already birthed exact Gettier diagnostics (**Fog mistaken for Smoke over real Fire**; **Gambler’s 5 Shells**), driving Śrīharṣa away from rigid invariant definitions (**lakṣaṇa**) toward revisable practical **Assurance**.',
          'Evaluate **Nozick’s (2008) Subjunctive Sensitivity (`Method M`)**: smoothly excludes Gettier/Fake Barns while rescuing ordinary `K(Hands)` by **rejecting Closure on `¬BIV`**—highlighting the **"Abominable Conjunction"** (`DeRose`) & **Kripke’s Red-Barn** anomaly.',
        ],
        modelAnswer:
          'Unit 2 (`The Definition of Knowledge`) weaves Western post-1963 analysis seamlessly together with medieval Indian dialectics—showing why accidental true belief haunts every crisp definition of knowledge.\n\n**1. Gettier (1963) & Environmental Luck:** Under classical tripartite `JTB`, **Edmund Gettier (`Analysis 1963`)** applied two realistic premises—**Fallibilism** (`strong justification for a false lemma q`) plus **Justification Closure** (`deducing r from q`)—constructing double-luck anomalies (`Smith winning the job while unknowingly carrying 10 coins`; `Brown happening into random Barcelona`). Worse still, Henry spotting the single real barn amid 99 **Fake Barn facades** uses *zero false reasoning steps*, dismantling naive *"No False Lemmas"* fixes!\n\n**2. Śrīharṣa’s Indian Priority (`Jonardon Ganeri 2017`):** Centuries before 1963, Advaitin dialectician **Śrīharṣa (*Khaṇḍanakhaṇḍakhādya*)** shattered *Nyāya*’s formal *pramā* definitions (`lakṣaṇa`) identically: mistaking billowing **mountain fog for fire-smoke** accurately concludes `"Fire on the hill!"` purely when accidental concealed fire burns beneath fog (`plus a gambler’s lucky guess of **five cowrie shells**`)! Despairing of airtight necessary-and-sufficient definitions, Śrīharṣa reinterprets human knowing pragmatically as **revisable working "Assurance"** (`vyavahāra`), sparking centuries of *Navya-Nyāya* causal rebuttals (*Gaṅgeśa*).\n\n**3. Nozick’s Tracking Solution & Costs (`2008, pp. 255–279`):** Replacing justification with **Truth-Tracking** (`Truth, Belief, Sensitivity ¬p □→ ¬B(p), Adherence p □→ B(p)` indexed to **Method *M*** solving Grandmother eyes-vs.-phone cases), **Robert Nozick** rules out Gettier and Fake Barns cleanly! Astonishingly, **Sensitivity** saves `K(Hands)` while failing `K(¬BIV)` (`vat sensations hold in nearest BIV worlds!`)—forcing Nozick to **abandon Epistemic Closure**, provoking both **DeRose’s "Abominable Conjunction"** indictment (`"I know Hands yet don’t know I’m not a handless BIV"`) and **Kripke’s Red-Barn paradox**.',
        simpleAnswerHi:
          'पहले **Gettier (1963)** की Fallibilism + Closure वाली दोहरी किस्मत (`10 Coins / Barcelona`) और फिर **Fake Barn County** दिखाइए कि कैसे पर्यावरण का संयोग "No False Lemmas" को भी फेल कर देता है। इसके बाद **Śrīharṣa (`Ganeri 2017`)** के कोहरे-आग और 5 कौड़ियों वाले उदाहरणों से जोड़कर दिखाइए कि कैसे भारतीय और पश्चिमी विश्लेषण दोनों `JTB` से आगे जाते हैं। इसके जवाब में **Robert Nozick (2008)** Method `M` के साथ **Sensitivity (`¬p □→ ¬B(p)`)** और Adherence लाते हैं, जो Gettier और Fake Barns को आसानी से बाहर कर देती है। लेकिन इसकी बड़ी कीमत यह है कि पास की दुनिया में हम हाथों को लेकर संवेदनशील हैं पर BIV होने पर भी वही भ्रम देखेंगे—इसलिए Nozick **Epistemic Closure** छोड़ देते हैं, जिससे **Abominable Conjunction** (`DeRose`) और **Red Barn Puzzle** (`Kripke`) जैसी गंभीर आपत्तियाँ खड़ी होती हैं।',
        examinerNote:
          'Compare **Gettier’s false-lemma double luck** cleanly alongside **Śrīharṣa’s Fog–Fire & 5 Shells (`Ganeri 2017`)** and **Nozick’s non-closure trade-offs**.',
        sourceAnchor: 'Gettier (1963); Nozick (2008), pp. 255–279; Ganeri (2017)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **Wilfrid Sellars’s (2008)** critique of **"The Myth of the Given"** (`Space of Reasons vs. Causation`) and explain how **Laurence BonJour’s (2017)** dialectic contrasts **Foundationalism** and **Pure Coherentism**.',
        questionHi:
          '**Wilfrid Sellars (2008)** की **"The Myth of the Given"** की आलोचना (`Space of Reasons vs. Causation`) लिखिए और बताइए कि **Laurence BonJour (2017)** का तर्कशास्त्र **Foundationalism** और **Pure Coherentism** की तुलना कैसे करता है।',
        keyTermsToInclude: [
          'Myth of the Given dilemma',
          'Logical Space of Reasons vs. physical causation',
          'Science as self-correcting enterprise (not infallible floor)',
          'Agrippan Trilemma (Foundationalism vs. Coherentism)',
          'Isolation / Fairytale Objections & BonJour’s 2017 Acquaintance shift',
        ],
        answerOutline: [
          'Present **Sellars’s Fork**: pure raw sensory hits sit solely in **causal physics** (`incapable of justifying propositions inside the **Logical Space of Reasons**`); already-conceptualized observation reports are **fallible/learned, NOT un-derived "Given"!**',
          'State Sellars’s constructive fix: **empirical knowledge = self-correcting enterprise** (`revising any single claim piecemeal`).',
          'Map **BonJour (2017)**: shows how the **Agrippan Trilemma** traps naive foundationalism (`arbitrary or meta-regress`) against **Coherentism** (`wrecked by **Isolation & Alternative Fairytale Objections**`), motivating BonJour’s shift back toward **moderate direct conscious acquaintance**.',
        ],
        modelAnswer:
          'In *"Does Empirical Knowledge Have a Foundation?"* (`2008, pp. 94–98`), **Wilfrid Sellars** refutes classical empiricist sense-data (`"The Myth of the Given"`) by separating **causal biology** sharply from the normative **Logical Space of Reasons**. Either an immediate "Given" sensation lacks all learned concepts (`a bare physical impulse incapable of justifying beliefs`) OR it already deploys conceptual competence (`making it fallible and socially grounded, NOT pre-conceptual bedrock!`). Rather than abandoning empirical truth, Sellars crowns **empirical science as a rational self-correcting enterprise** (`capable of challenging any single report piecemeal, never all simultaneously`).\n\nIn *"The dialectic of foundationalism and coherentism"* (`2017`), **Laurence BonJour** extends this tension through the **Agrippan Trilemma** (`regress, circularity, arbitrary stop`): naive Foundationalism struggles against Sellars’s dilemma (`if basic beliefs lack conscious truth-grounds, they appear arbitrary; if supported by meta-beliefs, regress resumes!`), while **Pure Coherentism** (`Neurath’s floating belief-web`) collapses against the **Isolation & Alternative-Fairytale Objections** (`pure fiction achieves high consistency without tracking external facts!`)—ultimately prompting BonJour’s celebrated shift back toward **direct non-doxastic conscious sensory acquaintance**.',
        simpleAnswerHi:
          '**Sellars (2008)** के अनुसार ज्ञान हमेशा **Logical Space of Reasons** के अंदर आता है जहाँ कारण और भाषा के concepts चलते हैं; इसलिए इंद्रियों की कोई बिना-concept वाली कच्ची चोट या तो सिर्फ भौतिक कारण है (जो तर्क नहीं दे सकती) या उसमें पहले से अवधारणाएँ शामिल हैं (जिससे वह "Given" नहीं बचती)। इसके बजाय वे विज्ञान को एक **self-correcting enterprise** मानते हैं जो बारी-बारी किसी भी दावे को सुधार सकता है। दूसरी तरफ **BonJour (2017)** **Agrippan Trilemma** से दिखाते हैं कि Foundationalism या तो मनमाना बनता है या meta-regress में फँसता है, जबकि **Pure Coherentism** बाहरी अनुभव से कट जाने के कारण **Isolation और Fairytale Objections** के आगे ढह जाती है—जो बाद में उन्हें सुधार के लिए सचेत acquaintance की ओर ले जाता है।',
        examinerNote:
          'Ensure crystal separation of **Causal Physics (`outside Space of Reasons`)** from **Normative Justification**, plus **Isolation Objection** against Coherentism.',
        sourceAnchor: 'Wilfrid Sellars (2008), pp. 94–98; Laurence BonJour (2017), pp. 117–142',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Laurence BonJour’s (2017)** **Agrippan Dialectic between Foundationalism and Coherentism** (`comparing Sellars’s 2008 self-correcting enterprise`), explaining why BonJour ultimately left pure **Coherentism** for **Conscious Sensory Acquaintance** (`and noting Susan Haack’s Foundherentism`).',
        questionHi:
          '**Laurence BonJour (2017)** की **Foundationalism और Coherentism के बीच Agrippan बहस** का विश्लेषण कीजिए (`Sellars के 2008 self-correcting enterprise से तुलना करते हुए`), और बताइए कि BonJour ने अंततः **Pure Coherentism** छोड़कर **Conscious Sensory Acquaintance** क्यों अपनाया (`Susan Haack के Foundherentism का जिक्र करते हुए`)।',
        keyTermsToInclude: [
          'Agrippan Trilemma (Regress, Circularity, Dogmatic Stop)',
          'Sellarsian Meta-Justification Dilemma',
          'Neurath’s Ship & Holistic Coherentism',
          'Isolation & Alternative-Fairytale Objections',
          'Non-doxastic Conscious Acquaintance & Foundherentism',
        ],
        answerOutline: [
          'State the **Epistemic Regress Argument (`Agrippan Trilemma`)** forcing choice among infinite regress, vicious small-loop circularity, arbitrary foundational stopping, or holistic **Coherentism** (`BonJour 2017`).',
          'Diagnose Foundationalism’s twin peril (`Sellars 2008`: raw Givenness cannot justify; meta-justified basic beliefs re-open regress) alongside Coherentism’s fatal flaws (**Isolation Objection** & **Alternative Coherent Fairytales**).',
          'Synthesize **BonJour’s (`2017`) dramatic self-revision** (`direct conscious acquaintance`) with **Sellars’s self-correcting science** and **Susan Haack’s Crossword Foundherentism**.',
        ],
        modelAnswer:
          'In *"The dialectic of foundationalism and coherentism"* (`2017, pp. 117–142`), **Laurence BonJour** demonstrates why the **Agrippan Epistemic Regress Problem** repeatedly forces epistemologists to oscillate between two deeply flawed extremes.\n\n**1. The Foundationalist Impasse:** Inferential chains (`B₁` justified by `B₂` by `B₃`...) cannot stretch infinitely inside finite minds, travel in tiny circular loops, or halt dogmatically at arbitrary hunches. **Foundationalism** stops regress via non-inferentially basic beliefs (`classical Cartesian sense-data`). Yet **Wilfrid Sellars (2008)** springs his famous dilemma: *either* raw sensory impressions lack concepts completely (`so causal physics stays silent inside the Logical Space of Reasons`), *or* basic beliefs depend on **meta-beliefs** certifying their reliability (`immediately reviving inferential regress!`).\n\n**2. Pure Coherentism & Its Fatal Isolation (`Neurath’s Ship`):** Rejecting foundations altogether, **Coherentism** models justification holistically as mutual consistency and explanatory fit inside a floating web (`Neurath’s Boat`). Crucially, however, **BonJour** exposes three decisive breaks tearing **Pure Coherentism** apart: first, the **Isolation Objection** (`a sealed coherent paranoid dream or brilliant sci-fi novel displays textbook internal consistency without touching physical reality!`); second, **Alternative Equally Coherent Systems** (`innumerable incompatible coherent webs compete equally!`); third, absent perceptual input, sensory observation collapses into blind arbitrary belief.\n\n**3. The Synthesis (`Acquaintance` & `Foundherentism`):** Stunningly, BonJour abandoned his own earlier Coherentism (`1985`) by **`1999/2017`**, embracing **Moderate Foundationalism** built on **direct non-doxastic conscious sensory acquaintance** (`not raw dead physical photons, yet real experiential awareness`). Paired cleanly with **Sellars’s self-correcting enterprise** and **Susan Haack’s Crossword Foundherentism** (`experiential clues mutually cross-checked by coherent intersecting words`), Unit 3 bridges the armchair impasse cleanly before **Quine’s Unit 4 Naturalism**.',
        simpleAnswerHi:
          '**Agrippan Regress Problem** कारणों की श्रृंखला को अनंत, गोल चक्कर या बिना आधार वाली रोक की ओर धकेलता है। **BonJour (2017)** पहले दिखाते हैं कि Foundationalism कैसे Sellars के **Myth of the Given** और खुद उनके **Meta-Justification Dilemma** (अगर कोई कारण न हो तो अंधा, और हो तो फिर regress) में फँसता है। लेकिन फिर वे दिखाते हैं कि खुद उनकी पुरानी पसंद **Pure Coherentism** भी **Isolation** और **Alternative Fairytales** की वजह से असल दुनिया से जुड़ने में नाकाम रहती है। इसलिए BonJour नाटकीय बदलाव करते हुए **Direct Conscious Acquaintance** (सीधे सचेत अनुभव, जैसे दर्द या रंग का एहसास) को अपनाते हैं ताकि बिना अचूकता का दावा किए अनुभव से शुरुआती आधार मिल सके—जिसकी तुलना **Sellars** के self-correction और **Susan Haack** के **Foundherentism** (जहाँ अनुभव और विचारों का तालमेल एक क्रॉसवर्ड पहेली की तरह साथ काम करते हैं) से की जा सकती है।',
        examinerNote:
          'Highlight **BonJour’s genuine philosophical shift** (`Coherentism → Conscious Acquaintance`) and clean exposition of the **Isolation / Alternative-Fairytale** objections.',
        sourceAnchor: 'Laurence BonJour (2017), pp. 117–142; Wilfrid Sellars (2008), pp. 94–98',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Alvin Goldman’s (2008)** **Process Reliabilism** as a naturalistic bridge past **Quine**, and show how **Norman the Clairvoyant** (`BonJour`) and **The New Evil Demon** test its limits.',
        questionHi:
          '**Alvin Goldman (2008)** की **Process Reliabilism** को Quine से आगे जाने वाले एक naturalistic पुल के रूप में समझाइए, और दिखाइए कि **Norman the Clairvoyant** (`BonJour`) तथा **The New Evil Demon** इसकी सीमाओं की कैसी परीक्षा लेते हैं।',
        keyTermsToInclude: [
          'Process Reliabilism (High Truth-Ratio)',
          'Belief-Dependent vs. Belief-Independent Processes',
          'Externalism vs. Internalism',
          'Norman the Clairvoyant (Sufficiency Failure)',
          'New Evil Demon (Necessity Failure) & No-Defeater Clause',
        ],
        answerOutline: [
          'Define **Goldman’s (2008)** core thesis: `B` is justified iff produced/sustained by a **reliable cognitive process (`high objective truth-ratio`)** (`distinguishing raw vs. conditional reliability`).',
          'Present **Norman the Clairvoyant (`BonJour 1980`)**: 100% reliable psychic power lacking any supporting evidence or defeating scientific background checks looks **unjustified** (`refuting naive sufficiency`).',
          'Present **The New Evil Demon (`Cohen/Lehrer`)**: victim twins using meticulous perception look **justified** despite 0% demon truth-ratios (`motivating Goldman’s **No-Undefeated-Defeater** & **Normal-World Reliability** fixes`).',
        ],
        modelAnswer:
          'Unlike **Quine’s (`2008`)** radical replacement deleting epistemic `"oughts"`, **Alvin Goldman’s (2008)** *"What is Justified Belief?"* (`pp. 333–347`) preserves normative evaluation inside **Naturalism** via **Externalist Process Reliabilism**: a belief is justified iff formed/sustained by cognitive processes possessing a **high objective truth-ratio** (`raw reliability for perception; conditional truth-preservation for reasoning`). Toddlers and animals can hold justified visual beliefs effortlessly without articulating meta-arguments.\n\nHowever, **Internalists (`BonJour, Cohen, Lehrer`)** launch two classic counterexamples:\n1. **Norman the Clairvoyant (`Sufficiency Fail`):** Possessing 100% reliable ESP without *any* awareness of psychic ability (`while holding strong cultural evidence against ESP`), Norman’s blind psychic hunches seem **epistemically irresponsible (`unjustified`)** despite statistical reliability.\n2. **The New Evil Demon (`Necessity Fail`):** Sensory twins inside Cartesian demon simulations use meticulous rational care yet suffer 0% truth-ratios—intuitively looking **justified yet unlucky**.\n\n**Goldman’s Refinements:** Adding a **Negative No-Undefeated-Defeater constraint** disqualifies Norman cleanly (`violating internal coherence against ESP`), while indexing truth-ratios to **Normal Worlds (`ours`)** rehabilitates deceived demon twins (`leaving only the **Generality Problem** of carving natural process types!`).',
        simpleAnswerHi:
          '**Quine (2008)** ने normativity छोड़कर epistemology को मनोविज्ञान बना दिया था, जिस पर **Jaegwon Kim** ने विषय बदलने का आरोप लगाया। **Alvin Goldman (2008)** **Process Reliabilism** लाकर Naturalism के भीतर ही normativity वापस लाते हैं: विश्वास तभी justified है जब उसे बनाने वाली दिमागी प्रक्रिया का सच देने का औसत ऊँचा हो (जिससे बच्चे भी बिना दार्शनिक तर्क दिए ज्ञान रख सकते हैं)। लेकिन इसकी परीक्षा दो तीखे उदाहरणों से होती है: **Norman the Clairvoyant** (100% सटीक अतींद्रिय शक्ति, पर कोई सबूत न होने से unjustified—**sufficiency failure**) और **New Evil Demon** (ईमानदार इंद्रिय-प्रयोग के बावजूद 0% सफलता, पर फिर भी justified लगता है—**necessity failure**)। इनके हल के लिए Goldman को **No-Defeater** और **Normal-World** जैसे सुधार जोड़ने पड़ते हैं।',
        examinerNote:
          'Verify sharp contrast between **Norman (`sufficiency failure`)** and **New Evil Demon (`necessity failure`)** plus Goldman’s dual fixes.',
        sourceAnchor: 'Alvin Goldman (2008), pp. 333–347',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Unit 4 (`Quine 2008`, `Goldman 2008`, `Buckwalter 2024`)** across the complete **DSE 10** arc (`Skepticism, Gettier/Śrīharṣa, Foundations`)—evaluating whether **Naturalism and Externalist Reliabilism** cure armchair foundationalism without surrendering **Normative Epistemic Accountability** (`Kim, Norman, Evil Demon, X-Phi`).',
        questionHi:
          'पूरे **DSE 10** पाठ्यक्रम (`Skepticism, Gettier/Śrīharṣa, Foundations`) के आर-पार **Unit 4 (`Quine 2008`, `Goldman 2008`, `Buckwalter 2024`)** का आलोचनात्मक निचोड़ लिखिए—मूल्यांकन करते हुए कि क्या **Naturalism और Externalist Reliabilism** बिना **Normative Epistemic Accountability** (`Kim, Norman, Evil Demon, X-Phi`) खोए armchair नींव की मुश्किलों को हल करते हैं।',
        keyTermsToInclude: [
          'Quine’s Doctrinal & Conceptual Collapse (Hume / Carnap–Holism)',
          'Replacement Naturalism & Neurath’s Boat (Sellars bridge)',
          'Jaegwon Kim’s Normativity Knockout ("Changing the Subject")',
          'Goldman’s Process Reliabilism (Truth-ratio vs. Internalism)',
          'Norman Clairvoyant, New Evil Demon & Generality Problem',
          'Buckwalter (2024) Experimental Philosophy Audit on Thought Experiments',
        ],
        answerOutline: [
          '**Introduction**: Tracing why the stalemate across Units 1–3 (`BIV Closure puzzles`, `Gettier/Śrīharṣa definition failures`, `Sellars/BonJour Foundations deadlock`) sparked **Epistemology’s Naturalistic Turn (`Unit 4`)**.',
          '**Part 1 — Quine’s Radical Replacement (`2008`) & Kim’s Counter-Strike**: Explain why Hume’s induction (*Doctrinal*) and Carnap’s Aufbaul translation (*Conceptual/Holism*) fell short, prompting Quine to relocate cognition inside empirical psychology (`harmonizing Neurath’s Boat with Sellars’s self-correction`)—and diagnose why **Jaegwon Kim** indicts pure replacement for erasing **Epistemic Normativity**.',
          '**Part 2 — Goldman’s Normative Naturalism (`2008`) Under Fire**: Show how **Process Reliabilism** restores evaluative standards (`truth-conducive cognitive processes` letting infants know externally), then stress-test it strictly against **Norman the Clairvoyant (`sufficiency`)**, **New Evil Demon (`necessity`)**, and **Generality (`Conee & Feldman`)**, noting Goldman’s **No-Defeater & Normal-World** refinements.',
          '**Part 3 — Meta-Epistemology Meets X-Phi (`Buckwalter 2024`)**: Turn **Naturalism directly onto epistemology’s own method (`Thought Experiments`)**, distinguishing early X-Phi relativist panic from Buckwalter’s empirical validation of **core Gettier anti-luck intuitions** alongside **stakes/Fake-Barn framing sensitivity**.',
          '**Capstone Verdict**: Synthesize a durable **Normative Naturalist–Crossword Pluralism** uniting **empirical self-correction (`Sellars/Quine/Buckwalter`)**, **process reliability & No-Defeater agency (`Goldman`)**, and **humble revisable Assurance (`Śrīharṣa`)**.',
        ],
        modelAnswer:
          '**1. From Armchair Exhaustion to Naturalized Inquiry:** Across Units 1–3 of **DU DSE 10**, traditional armchair epistemology encountered three profound barriers: Cartesian skepticism locked minds behind a **Veil of Perception (`Huemer 2001`)** only partly resisted by **Moorean Shifts**; **Gettier (`1963`)** and **Śrīharṣa (`Ganeri 2017`)** exposed deep fragility inside tidy `JTB` definitions; and **Sellars (`2008`)** plus **BonJour (`2017`)** demonstrated *neither* infallible pre-conceptual `"Given"` floors *nor* sealed Pure Coherentism stabilizes empirical truth cleanly. **Unit 4** turns dramatically toward **Naturalism**: bringing cognitive science, reliabilist engineering, and empirical surveys directly inside epistemology.\n\n**2. Quine’s Radical Replacement (`2008`) & The Normativity Crisis (`Kim`):** In *"Epistemology Naturalized,"* **W. V. O. Quine** declares Cartesian–Carnapian First Philosophy bankrupt on two fronts: **Doctrinal reduction** failed Hume (`finite observations never logically prove universal laws`), while **Conceptual reduction** failed Carnap (`because theoretical webs meet sensory evidence holistically` — **Duhem–Quine**!). Rather than inventing fantasy foundations, Quine urges studying **inside empirical psychology** how physical stimuli generate rich science—mirroring **Wilfrid Sellars’s self-correcting enterprise** cleanly aboard **Neurath’s Ship** (`repairing planks while afloat!`).\n\nYet **Jaegwon Kim** delivers a lethal rejoinder exposing the Achilles’ heel of *pure Replacement Naturalism*: epistemology essentially asks **normative** questions (*"What counts as **good/justified** evidence rather than foolish superstition?"*). A purely descriptive neuroscience charting causal firings explains hallucinations identically to Nobel breakthroughs—**abandoning normativity changes the subject instead of solving epistemology!**\n\n**3. Alvin Goldman’s Normative Rescue (`2008`): Process Reliabilism Under Siege:** **Alvin Goldman** brilliantly bridges Kim’s gap (`keeping normativity strictly within scientific naturalism`): **Justified Belief** equals belief formed/sustained via **cognitively reliable processes (`possessing high statistical truth-ratios`)** (`conditional reliability for inference; raw reliability for observation`). Externalism naturally credits toddlers, vision, and animal cognition without impossible Cartesian introspection!\n\nStill, **Internalists (`BonJour, Lehrer, Cohen`)** launch three ferocious counter-assaults:\n- **Norman the Clairvoyant (`Sufficiency Fail`):** Possessing covert 100% reliable psychic waves while ignoring zero supporting reasons (and counter-evidence against ESP!) makes Norman look **epistemically irresponsible**, proving bare reliability insufficient without a **Negative Coherence / No-Defeater check**.\n- **New Evil Demon (`Necessity Fail`):** Deceived demon-twins reasoning carefully with impeccable visual evidence intuitively hold **justified belief** even when world truth-ratios hit zero (`nudging Goldman toward Normal-World reliability indexing`).\n- **Generality Problem (`Conee & Feldman`):** How broadly (`"human vision"`) vs. narrowly (`"dusk-fog elm glance"`) do we carve causal process types?\n\n**4. Turning Naturalism Onto Philosophy’s Own Mirror (`Wesley Buckwalter 2024`):** Notice the dazzling reflexive climax closing Unit 4: virtually every paper from Unit 1 onward relied upon intuitive verdicts over **Thought Experiments** (`Gettier coins, Fake Barns, Norman, Nozick’s Grandmother`)! **Wesley Buckwalter (2024)** synthesizes **Experimental Philosophy (`X-Phi`)** auditing philosophical intuitions scientifically: rescuing epistemology *both* from 2001 panic (`cross-cultural replications confirm wide robust human sensitivity to core **Gettier accidental luck**!`) *and* from complacent armchair dogma (`demonstrating Fake-Barn safety and stakes intuitions respond dynamically to contextual framing and pragmatic action!`).\n\n**5. Final Verdict:** Integrating DSE 10’s four arcs yields an authentic twenty-first-century epistemology: discard Cartesian infallibility (`Huemer/Sellars/Quine`), integrate **Goldman’s external process reliability** cleanly with **internalist No-Defeater responsibility** and **BonJour/Haack experiential–coherent cross-checking**, remember **Śrīharṣa’s pre-Gettier warning (`Assurance over brittle lakṣaṇa hubris`)**, and continuously keep armchair thought experiments honest under **Buckwalter’s empirical X-Phi scrutiny**.',
        simpleAnswerHi:
          'Units 1–3 के अंत तक पारंपरिक armchair epistemology तीन मोर्चों पर अटकती दिखती है: **Veil of Perception (`Huemer`)** और BIV संदेहवाद, **Gettier (`1963`) / Śrīharṣa (`Ganeri 2017`)** द्वारा `JTB` और `lakṣaṇa` का टूटना, और **Sellars–BonJour** का Foundationalism बनाम Coherentism गतिरोध। **Unit 4** में **Quine (`2008`)** Hume व Carnap के फेल होने पर Neurath’s Boat की तरह विज्ञान के भीतर उतरते हैं (जो Sellars के self-correction से मिलता है), पर **Kim** की Normativity चुनौती खड़ी होती है। **Goldman (`2008`)** Process Reliabilism से normativity को बचाते हैं, हालांकि **Norman**, **New Evil Demon** और **Generality Problem** दिखाते हैं कि शुद्ध बाहरी सत्य-दर के साथ आंतरिक **No-Defeater** और **Virtue** शर्तें भी जरूरी हैं। अंत में **Wesley Buckwalter (`2024`)** का **X-Phi** दिखाता है कि खुद दार्शनिक उदाहरणों की वैज्ञानिक जाँच से Core Gettier की सार्वभौमिकता और `Fake Barns / Stakes` की बारीकियाँ साफ होती हैं—जिससे एक संतुलित **Normative Naturalist** दृष्टिकोण सामने आता है।',
        examinerNote:
          'Distinction-level mastery weaves **Quine’s Doctrinal/Conceptual split**, **Kim’s Normativity critique**, **Goldman’s 3 specific challenges (`Norman, Evil Demon, Generality`)**, **Buckwalter’s nuanced X-Phi findings**, AND direct cross-links to **Huemer/Moore/Gettier/Nozick/Śrīharṣa/Sellars/BonJour**.',
        sourceAnchor: 'Full DSE 10 Synthesis: Huemer, Moore, Gettier, Nozick, Ganeri (Śrīharṣa), Sellars, BonJour, Quine, Goldman, Buckwalter (2024)',
      },
    ],
  },
};

export default suite;
