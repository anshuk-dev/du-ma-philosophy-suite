import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_9',
  code: 'DSE 9',
  semester: 2,
  title: "Aristotle's Metaphysics",
  guideWords: 'ARCHAI — PROS HEN — OUSIA',
  orientation: {
    simpleOverview:
      'Why does anything exist at all, and what makes a tree, a dog, or a bronze statue a single real thing rather than a loose heap of parts? Aristotle’s Metaphysics is the foundational investigation into reality at its deepest level—what he calls wisdom or first philosophy. Unit 1 traces how humans climb from raw sensory memories to understanding why things happen, surveying Aristotle’s four causes and his critique of earlier Greek thinkers. Unit 2 asks whether chains of causes could stretch backward forever and introduces Aristotle’s method of starting from tough puzzles—untying mental knots before declaring answers. Unit 3 reveals why the study of being itself requires defending basic logical laws like non-contradiction. Finally, Unit 4 dives into Books Zeta and Eta to ask the centerpiece question: what is primary substance (ousia)—matter, form, or their living union?',
    simpleOverviewHi:
      'आखिर कोई चीज़ मौजूद ही क्यों है, और कोई पेड़, कुत्ता या कांसे की मूर्ति अलग-अलग टुकड़ों के ढेर के बजाय एक *असली चीज़* कैसे बनती है? Aristotle की **Metaphysics** वास्तविकता की सबसे गहरी जांच है—जिसे वे ’ज्ञान’ (*Sophía*) या ’प्रथम दर्शन’ (*First Philosophy*) कहते हैं। Unit 1 दिखाता है कि इंसान कच्ची इंद्रिय-यादों से उठकर ’क्यों’ के ज्ञान तक कैसे पहुँचता है, और इसमें **Four Causes** की क्या भूमिका है। Unit 2 बताता है कि कारणों की कड़ी अनंत पीछे नहीं जा सकती और कोई भी जवाब देने से पहले **Aporiai** (पेचीदा गांठों) को समझना ज़रूरी है। Unit 3 में हम देखते हैं कि ’होने’ (*Being*) का अध्ययन तर्क के सबसे बुनियादी नियम—**Law of Non-Contradiction**—के बिना नहीं चल सकता। और Unit 4 (Books Zeta व Eta) उस केंद्रिय सवाल पर पहुँचता है: असली सत्ता (**Ousia / Substance**) क्या है?',
    whatIsIt:
      "**Aristotle's Metaphysics (`DU DSE 9 / CBCS PHIL 211`, 4 Credits)** walks step by step through the foundational architectural books of Western first philosophy—**Books Alpha (`A`), Alpha the Little (`α`), Beta (`B`), Gamma (`Γ`), Zeta (`Z`), and Eta (`H`)** (`W. D. Ross 1934` & `David Bostock Clarendon Press`). Beginning from human wonder (`thauma`) and the quest for **Four Causes (`A`)**, solving the **impossibility of infinite causal regresses (`α`)** and untying the **15 foundational *Aporiai* (`B`)**, Aristotle defends a unified **Science of Being *qua* Being** via ***pros hen* focal unity** alongside the elenctic defense of the **Law of Non-Contradiction (`Γ`)**, culminating in his master-inquiry into **Primary Substance (*Ousia* — Form, Matter & Hylomorphic Actuality in `Z` & `H`)**.",
    whyItMatters:
      'Every foundational mystery in Western ontology springs straight out of these six Aristotelian books: *(1)* Why does genuine **Wisdom (*Sophía*)** seek **first causes (`Know-Why`)** rather than scattered trial-and-error recipes (**Book `A`**), and why did Pre-Socratics and Plato’s separate Forms stumble? *(2)* Why is philosophy impossible unless you **"untie the mental knot (*aporia*) first"** (`Book B`), and how does **Book `α.2`** prove infinite causal chains cannot ground explanation? *(3)* If `"Being"` isn’t one tidy biological genus (`covering horses, green color, and kilograms identically`), how can **Metaphysics exist as ONE unified science (`Book Γ`)**, and how can you prove the **Law of Non-Contradiction (`LNC`)** without circular begging?! *(4)* Finally, inside **`Books Z & H`**, is **Substance (*ousia*)** bare featureless substratum matter, a Platonic universal (`Z.13`), or **Form-as-Actuality (*energeia* unifying structured Matter)** (`Z.17 / H.6`)?!',
    unitArc:
      '**Unit 1 (*Beginning Metaphysics*)** reads **Book Alpha (`A`), Chs. 1–3 & 10** (`Ross 1934`): cognitive ascent from perception (*aisthēsis*) to Wisdom (*sophia*), wonder (*thauma*), the **Four Causes** (`Material, Formal, Efficient, Final`), and Aristotle’s audit of Pre-Socratic and Platonic gaps. **Unit 2 (*Four Causes*)** covers **Book Alpha the Little (`α`), Chs. 1–3** (`shared collaborative truth, proof barring infinite causal regresses in α.2, precision suited to subject-matter α.3`) and **Book Beta (`B`), All Chapters** (`systematic *aporiai* knots testing single science, axioms, universals, and imperishable things`). **Unit 3 (*Metaphysics and Logic*)** studies **Book Gamma (`Γ`), All Chapters** (`Being qua Being via pros hen focal relation, elenctic defense of LNC against Protagoras/Heraclitus, & Law of Excluded Middle`). **Unit 4 (*Substance*)** dissects **Books Zeta (`Z`) & Eta (`H`), All Chapters** (`Bostock Clarendon Press`: *ousia* across categories, `Z.3` substrate vs. bare matter, `Z.4–6` essence, `Z.13` critique of universals as substance, `Z.17` formal cause of unity, and `H` uniting *dynamis* Matter with *energeia* Form).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Cognitive Ascent, Four Causes & Focal Being',
        competency:
          'Trace **Book `A.1–2`** ladder (*aisthēsis → mnēmē → empeiria → technē → sophia*), define all **Four Causes (`Material, Formal, Efficient, Final`)**, explain why **Book `B`** opens with *aporiai*, state ***pros hen* focal meaning (`Book Γ.2`)**, and identify the four **`Z.3` candidates for Substance (`ousia`)**.',
        diagnosticCheck:
          'How does **"experienced artisan knowing THAT willow tea reduces fever (`empeiria`)"** differ fundamentally from **"physician knowing WHY (`technē / epistēmē`)"** in **Metaphysics `A.1`**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Regress Proofs (`α.2`), 15 Aporiai (`B`) & LNC Defence (`Γ`)',
        competency:
          'Reconstruct **Book `α.2`**’s three-term finite-cause proof rejecting infinite intermediate chains across all four causes, trace **Gamma’s (`Γ.4`) Elenctic Defense of LNC** (`forcing deniers to signify one definite meaning`), and explain **Z.3’s elimination of bare prime matter** as primary substance.',
        diagnosticCheck:
          'Why can’t **Aristotle** prove the **Law of Non-Contradiction (`LNC`)** directly via standard deductive syllogism without committing *petitio principii*—and how does **elenctic signification (`Γ.4`)** sidestep that trap cleanly?',
      },
      {
        tier: 'Advanced',
        focus: 'Essence vs. Universal (`Z.4–17`) & Hylomorphic Unity (`H.6`)',
        competency:
          'Evaluate **Zeta 13’s** decisive argument proving **"no universal (`katholou`) can be substance (`ousia`)"** against Plato’s Forms, analyze **Z.17’s syllable example (`"BA"` ≠ bare heap `"B + A"`)** transforming *ousia* into **explanatory Formal Cause**, and trace how **Book `H.6`** solves the unity of Matter and Form via **Potentiality (*dynamis*) and Actuality (*energeia*)**!',
        diagnosticCheck:
          'How does **Metaphysics `H.6`** show asking *"What glues bronze (Matter) and sphere-shape (Form) together?"* dissolves once bronze = potentiality and shape = actuality?!',
      },
      {
        tier: 'Expert',
        focus: 'Subtle Textual Traps & Cross-Book Paradoxes',
        competency:
          'Navigate subtle debates cleanly: **Does Aristotle’s `Z.13` (`no universal is substance`) contradict his `Z.11/17` (`primary substance = Form/Essence`)?!** (`"Individual *This-Form* (`tode ti`) vs. shared predicate universal"` — Bostock/Frede–Patzig debate!); **Focal *pros hen* meaning (`Γ.2`) ≠ mere Ambiguous Equivocation NOR strict Single Genus!**; **Book `α.3` warns *mathematical* exactness (`akribologia`) shouldn’t be demanded blindly across material natural philosophy!**',
        diagnosticCheck:
          'Why does **Book `Γ.2`** insist **"Being is spoken of in many ways" (`pollachōs legetai`)** *without* destroying Metaphysics into scattered homonyms like `"bank"` (`riverbank vs. financial bank`)?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: BEGINNING METAPHYSICS (BOOK ALPHA A, CHS. 1, 2, 3, 10)
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Beginning Metaphysics',
      whatThisUnitCovers:
        'Traces the cognitive origin of philosophy in **wonder (*thauma*)**, the ladder from sensory experience to **Wisdom (*Sophía*)**, and the historical discovery of the **Four Causes** in **Aristotle’s *Metaphysics* Book Alpha (`A`), Chs. 1, 2, 3, and 10** (`W. D. Ross trans. 1934`).',
      simpleIntro:
        'All human beings by nature desire to know, Aristotle famously begins—pointing out how much we delight just in looking at the world around us. Yet spotting facts is not yet wisdom. A skilled nurse knows that a specific herb often lowers a fever, while a doctor understands why it works inside the body. In Book Alpha, Aristotle traces this ladder from sensory experience up to wisdom, the knowledge of first causes and principles. To explain anything fully, he introduces four basic questions—what it is made of, its shape or structure, what brought it about, and its purpose—and tests how earlier philosophers and Plato tried and partially missed this complete picture.',
      simpleIntroHi:
        '’सभी इंसान स्वभाव से जानना चाहते हैं’—Aristotle की *Metaphysics* इसी मशहूर वाक्य से शुरू होती है। लेकिन कुछ तथ्य जान लेना ही ज्ञान नहीं है: एक अनुभवी वैद्य जानता है कि कोई जड़ी-बूटी बुखार उतारती है (*कि* ऐसा होता है), जबकि एक चिकित्सक जानता है कि वह शरीर के भीतर काम *क्यों* करती है। Book Alpha में Aristotle अनुभव से **Sophía** (प्रथम कारणों के ज्ञान) तक की इस सीढ़ी को समझाते हैं, किसी भी चीज़ को पूरी तरह समझने के लिए अपने मशहूर **Four Causes** रखते हैं, और दिखाते हैं कि पुराने ग्रीक विचारकों तथा Plato ने इस पूरी तस्वीर के सिर्फ आधे-अधूरे हिस्से ही पकड़े थे।',
      readingGuides: [
        {
          citation: 'Aristotle, Metaphysics Book Alpha (Chapters 1, 2, 3, and 10, trans. W. D. Ross)',
          simpleTakeaway:
            'Aristotle explains how we climb from everyday observation to genuine understanding. Experience tells us that something happens, while wisdom grasps the deeper why. To capture the full story of any object or event, we need four causes—its material stuff, its defining form, what sparked it, and its goal—something earlier thinkers only glimpsed piece by piece.',
          deepInsight:
            'In Book A.1–3 and A.10, Aristotle maps an epistemic ascent from aisthēsis (perception) and empeiria (experience) to technē (craft) and sophía (wisdom of first principles). His fourfold causal framework—material, formal, efficient, and final—serves simultaneously as a systematic taxonomy and a historical critique showing how Presocratic monism and Platonic separation of Forms faltered by neglecting causal integration.',
          simpleTakeawayHi:
            'Aristotle समझाते हैं कि हम रोज़मर्रा के अवलोकन से गहरी समझ तक कैसे पहुँचते हैं। अनुभव हमें बताता है *कि* कुछ होता है, जबकि सच्चा ज्ञान गहरा *क्यों* पकड़ता है। किसी भी वस्तु या घटना की पूरी कहानी जानने के लिए हमें चार कारणों—पदार्थ, रूप, बनाने वाला स्रोत, और अंतिम उद्देश्य—की ज़रूरत होती है, जिसे पिछले दार्शनिकों ने केवल टुकड़ों में समझा।',
          deepInsightHi:
            'Book A.1–3 और A.10 में Aristotle **aisthēsis** (संवेदन) और **empeiria** (अनुभव) से **technē** (कला/विज्ञान) और **sophía** (प्रथम सिद्धांतों के ज्ञान) तक की **epistemology** रचते हैं। उनका चार-स्तरीय कारण सिद्धांत (*material, formal, efficient, final*) एक साथ व्यवस्थित वर्गीकरण और पहले के विचारकों तथा Plato के अलग *Forms* की आलोचना का माध्यम बनता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Book A.1–2: From Perception & Experience (Empeiria) to Wisdom (Sophía)',
          tier: 'Basic',
          simpleBasicsHi:
            'Book Alpha की शुरुआत में Aristotle ज्ञान की पाँच सीढ़ियाँ दिखाते हैं: जानवरों से साझा इंद्रिय-अनुभव (**Aisthēsis**), उससे बनी याद (**Mnēmē**), कई अनुभवों को जोड़कर बनी व्यावहारिक समझ (**Empeiria**—जो जानती है *कि* यह दवा बुखार उतारती है), नियम और कारण जानने वाली कला/विज्ञान (**Technē / Epistēmē**—जो जानती है *क्यों* और दूसरों को सिखा सकती है), और सबसे ऊपर प्रथम कारणों का स्वतंत्र ज्ञान (**Sophía**)।',
          simpleDeepHi:
            '*Sophía* किसी रोटी-कपड़े के फायदे के लिए नहीं, बल्कि आश्चर्य (**Thauma**) से जन्म लेती है और खुद अपने आप के लिए (आज़ाद इंसान की तरह) खोजी जाती है। अनुभवी वैद्य केवल अलग-अलग मामलों में सफल हो सकता है, पर कारण जानने वाला ही असली शिक्षक होता है—और सबसे ऊँचे सार्वभौम कारणों को जानने वाला ही सच्चा दार्शनिक है।',
          layer1_whatIsIt:
            'Opening **Metaphysics Book Alpha (`A.1, 980a21`)** with his famous axiom *"All men by nature desire to know,"* **Aristotle** traces a five-tier epistemic ladder rising out of animal sensation (**aisthēsis**) through **memory (*mnēmē*)**, empirical **experience (*empeiria* — knowing *THAT* cures work across individuals)**, systematic **craft/science (*technē / epistēmē* — knowing *WHY* universally)**, up to supreme **Wisdom (*sophía*)**: disinterested contemplative knowledge of the **most universal first principles and highest causes**, sparked by philosophical **wonder (*thauma*)**!',
          layer2_whyItMattersAndAnalogy:
            'Compare two healers (`Aristotle’s own example in A.1`!): Herb-seller A (`Empeiria`) remembers from experience: *"Last month this root cooled Callias’s fever and Socrates’s fever (`particular cases`)"*—frequently curing individual patients better than a green rookie reading lectures! Yet Master Physician B (`Technē / Epistēmē`) understands **universal causes (*WHY* phlegmatic humors react to bitter bark across *all* fevers)**—and therefore can **teach** others, adapt to strange symptoms, and rank higher in **Wisdom**! Even higher, pure **First Philosophy (`Sophía`)** doesn’t chase lunch or paycheck (`useless pragmatically only because it seeks truth **strictly for its own free sake** — *"the only free science"*`!).',
          layer3_deepMechanism:
            'Unpack **Book `A.1–2` structural characteristics of *Sophía* (`981a–983a`)**:\n**(1) Ascending Cognitive Ladder:** *Sensation (`shared across animals`)* → *Memory* → *Experience (`empeiria`: unified particulars without universal cause)* → *Art/Knowledge (`technē/epistēmē`: universal causal `"because"` capable of being taught!)* → *Wisdom (`sophía`: highest causes & first principles)*.\n**(2) Six Popular Marks of the Wise Person (`A.2, 982a`):** Knows all things universally (`not every tiny factoid!`); grasps hardest subtle abstractions; attains supreme **exactness (`first principles have fewest additions`)**; teaches causes effectively; seeks knowledge **for its own sake**; commands rather than obeys subordinate arts.\n**(3) Genesis in *Thauma* (`Wonder`):** Free from brute physical scarcity once basic leisure arrives (`pointing to Egyptian priests inventing math!`), curiosity wonders over shadows, eclipses, and cosmos origins (`moving from myth-lover *philomythos* to truth-lover *philosophos*!`).',
          layer4_dialecticalObjections:
            'Ancient skeptics and pragmatists ask mockingly (`noted right inside A.2`!): *"Wait—isn’t seeking supreme non-material First Causes arrogant hubris (`calling divine jealousy down on mortals, as poets warn`), or economically worthless ivory-tower idling?!"* **Aristotle (`A.2, 982b–983a`)** answers triumphantly: **the divine knows zero jealous pettiness (`"poets tell many lies!"`)**, and precisely **because `Sophía` serves no master utility, it is the noblest, freest, most godlike human pursuit!**',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Book A.1`):** NEVER say Aristotle claims *"technē/theory always cures patients better practically than raw experience (`empeiria`)"*! Look at `981a13–24`: **regarding concrete isolated practice, experienced healers (`knowing concrete particulars`) often outperform book-bound doctors who lack individual familiarity**—yet **theoretically and pedagogically, *Technē/Wisdom* still outranks *Empeiria* precisely by grasping *universal causes ("Why")*!**',
          primarySource: 'Aristotle, Metaphysics Book Alpha (A), Chs. 1–2 (W. D. Ross 1934)',
          recallAnchor: '**Metaphysics `A.1–2`:** `Aisthēsis → Mnēmē → Empeiria` (*knows THAT*) → `Technē` (*knows WHY, teaches*) → `Sophía` (*highest First Causes, born of **thauma**, pursued freely for its own sake!*).',
        },
        {
          id: 'u1_c2',
          name: 'Book A.3 & A.10: Aristotle’s Four Causes & Historical Critique of Pre-Socratics and Plato',
          tier: 'Intermediate',
          simpleBasicsHi:
            'अगर आप पूछें कि ’एथेना की यह कांसे की मूर्ति *क्यों* मौजूद है?’, तो Aristotle कहते हैं कि इसके चार जवाब (**Four Causes / Aitiai**) बनते हैं: (1) **Material Cause** (यह किस चीज़ की बनी है—कांसा), (2) **Formal Cause** (इसका रूप और ढाँचा—एथेना का आकार), (3) **Efficient Cause** (किसने इसे ढाला—मूर्तिकार), और (4) **Final Cause** (यह किस उद्देश्य से बनी—शहर या मंदिर के सम्मान के लिए)।',
          simpleDeepHi:
            'ग्रीक शब्द *aitia* का मतलब आज के ’धक्का देने वाले कारण’ से ज़्यादा बड़ा है—यानी ’व्याख्या करने वाला हर जिम्मेदार तत्व’। Book A.3 और A.10 में Aristotle पुराने ग्रीक दार्शनिकों को ’तुतलाते हुए अग्रदूत’ बताते हैं: Thales जैसे भौतिकवादियों ने केवल *Material* देखा, Plato ने *Formal* पकड़ा पर उसे दुनिया से अलग कर दिया, पर किसी ने भी इन चारों से बाहर कोई पाँचवाँ कारण कभी नहीं पाया।',
          layer1_whatIsIt:
            'In **Book Alpha Chapters 3 and 10** (`983a24–984b` & `993a11–27`), **Aristotle** presents his master taxonomy of **Four Causes (*aitiai* — "explanatory factors answering WHY")**: **(1) Material Cause** (*that out of which*, e.g. bronze), **(2) Formal Cause** (*essence / logos / blueprint*), **(3) Efficient Cause** (*primary source of change/motion*, e.g. sculptor), and **(4) Final Cause** (*"that for the sake of which"* / *telos*)—auditing every earlier Greek thinker (`Milesians, Anaxagoras, Empedocles, Pythagoreans, Plato`) as *"lisping pioneers"* stumbling toward his complete four-cause framework!',
          layer2_whyItMattersAndAnalogy:
            'Ask completely plainly **"WHY does this bronze statue of Athena exist?"** If you answer *only* *"Because there’s bronze metal (`Thales/Materialists`)"*, you leave out *who hammered it (`Efficient`)*, *why it formed Athena rather than a pot (`Formal`)*, and *for what festival dedication it serves (`Final`)*! **Aristotle’s (`A.3 & A.10`)** revolutionary history-of-philosophy audit shows how **Thales/Anaximenes/Heraclitus** saw solely **Material** elements (`water, air, fire`), **Empedocles/Anaxagoras** glimpsed **Efficient** forces (`Love/Strife, Nous`) vaguely `"like untrained boxers landing lucky blind blows"`, and **Plato** jumped strictly to **Formal Forms** + **Material Great-and-Small**, missing active **Efficient & Final** motion inside nature!',
          layer3_deepMechanism:
            'Trace **Book `A.3` and `A.10`** exact causal audit:\n**(1) Four Explanatory Questions (`Aitiai`):** Always remember Greek *aitia* means **"explanatory reason / responsible factor"** (`broader than modern billiard-ball push`!): *Material* (`hylē`), *Formal* (`eidos / to ti ēn einai`), *Efficient* (`archē tēs kinēseōs`), *Final* (`telos / hou heneka`).\n**(2) Evolutionary Self-Criticism (`A.3–10`):** Early Ionian **Material Monists** couldn’t explain *why* water turns into earth/fire (`needing an **Efficient Cause**!`); **Anaxagoras’s `Nous`** and **Empedocles’ `Love & Strife`** introduced moving principles crudely yet failed systematically (`using Nous purely as theatrical deus ex machina`); **Plato (`A.6 & A.9`)** posited timeless separated **Forms** (`Formal Cause`), yet left untouched **how static Forms ever cause concrete physical generation (`missing Efficient & Final dynamism`!)**.\n**(3) `A.10` Closing Verdict:** *"All earlier thinkers sought dimly, like lisping children (`psellizomenoi`), these exact four causes—never discovering a fifth distinct kind of cause!"*',
          layer4_dialecticalObjections:
            'Modern historians of Pre-Socratic thought (`Friedrich Solmsen, Jonathan Barnes`) critique **Aristotle’s historical method**: *didn’t Aristotle engage in "Whig teleological history"—forcing radically different thinkers (`Heraclitus, Pythagoreans, Plato`) strictly onto Aristotle’s own private Four-Cause blueprint rather than reading them on their own non-Aristotelian terms?!* DSE 9 notes **Aristotle treats predecessors as live philosophical dialectic partners (`finding *aporiai* inside their gaps to build first philosophy`), even while occasionally retrofitting Aristotelian terminology!**',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`A.3 & A.10`):** Know precisely **which cause Plato missed cleanly (`Efficient & Final causal mechanics inside physical becoming`)** and note Aristotle’s famous closing verdict in **`A.10` (`993a15`)**: predecessors **"spoke lispingly (*psellizomenē*)"** about these exact four causes—**never inventing a fifth causal type!**',
          primarySource: 'Aristotle, Metaphysics Book Alpha (A), Chs. 3 & 10 (W. D. Ross 1934)',
          recallAnchor: '**Metaphysics `A.3 & A.10`:** Four explanatory **Aitiai** (`Material, Formal, Efficient, Final`); earlier Greeks (`"lisping pioneers"`) spotted bits blindly—never finding a 5th cause!',
        },
        {
          id: 'u1_c3',
          name: 'Is Metaphysics Theology or Universal Ontology? Introducing the Book Alpha Tension',
          tier: 'Advanced',
          simpleBasicsHi:
            'Book A.2 में ही एक बड़ी गुत्थी जन्म लेती है जो पूरी *Metaphysics* में चलती है: Aristotle कहते हैं कि यह सबसे ऊँचा ज्ञान सब कुछ के सबसे सामान्य कारणों को जानता है (यानी **Universal Ontology**), और साथ ही वे इसे ’सबसे दिव्य विज्ञान’ (**Theology**) कहते हैं क्योंकि ईश्वर सब कारणों में पहला है और यह ज्ञान खुद ईश्वर के पास भी होता है। एक ही विषय सबसे आम और सबसे खास दोनों कैसे हो सकता है?',
          simpleDeepHi:
            'उदाहरण के लिए, क्या एक ही विभाग पूरी पृथ्वी के सभी जीवों का भी अध्ययन करे और खास तौर पर केवल अंटार्कटिका के पेंगुइन का भी? यही तनाव आगे चलकर Book Beta और फिर Book Gamma में हल होता है—जहाँ Aristotle दिखाते हैं कि सभी प्रकार के ’होने’ (*Being*) अपने केंद्र यानी **Ousia** (और अंततः सबसे श्रेष्ठ, अचल दिव्य सत्ता) से जुड़े होते हैं।',
          layer1_whatIsIt:
            'Right inside **Book Alpha Ch. 2 (`982b–983a`)**, Aristotle drops a provocative double-description setting centuries of commentary ablaze: Wisdom (*First Philosophy*) studies **(1) the most universal first principles of ALL being (`Ontology`)**, *AND* **(2) the highest, most divine unchanging cause (`Theology` — "God is among the causes of all things, and this science belongs pre-eminently to God!")**—launching the classic tension later sharpened across **Book Beta** and **Book Gamma**!',
          layer2_whyItMattersAndAnalogy:
            'Wait a minute! Suppose someone opens a university department claiming *"Our discipline studies BOTH **every living organism on Earth generally** AND **exclusively rare Antarctic Emperor Penguins**"*—how can ONE science be simultaneously the **most broad universal study (`all Being generally`)** AND the **most narrow specialized study (`divine Unmoved Substance strictly`)**?! Keep this tension razor-sharp across Units 1–4: Aristotle refuses two separate disconnected fields, foreshadowing why studying **Substance (`Ousia` — Book Z/H)** and especially **Primary Divine/Formal Actuality** holds the focal key explaining **all lesser modes of Being**!',
          layer3_deepMechanism:
            'Spot the **two facets planted in `A.2` (`982b28–983a11`)**:\n**(1) Ontological Generality:** Wise knowledge knows *"all things insofar as possible"* through highest **universal causes** rather than particular hobbies.\n**(2) Theological Eminence:** Notice **"Most Divine (`theiotatē`) Science"** holds a two-way meaning in `A.2`: *(i)* the science *fitting for God to possess*, AND *(ii)* the science *whose subject-matter IS Divine (`God as supreme First Principle/Cause`)*! Resolving how *Universal Being qua Being (`Book Γ`)* unites cleanly with *Primary Substance (`Books Z–H` & later `Book Λ`)* powers Aristotle’s entire *Metaphysics*!',
          layer4_dialecticalObjections:
            'Werner Jaeger and modern developmental scholars wondered whether Aristotle shifted clumsily across youth (`Platonic Theological metaphysics`) vs. maturity (`empirical Ontological metaphysics`)! Unit 3 (`Book Γ.1–2`) will show how **Aristotle’s *pros hen* focal framework (`& Book E.1` later) cleanly bridges primary substance to *all* Being ("universal because it is first!")**.',
          layer5_expertFrontierAndTrap:
            '**Reading Nuance (`Book A.2`):** Do NOT claim Book `A.2` resolves `"Ontology vs. Theology"` completely yet—note accurately that **`A.2` introduces *both* universal first causes AND divine pre-eminence (`"belonging to God / concerning divine things"`), setting up the profound *Aporiai* investigated in `Book B` and `Book Γ`!**',
          primarySource: 'Aristotle, Metaphysics Book Alpha (A), Ch. 2 (982b28–983a11)',
          recallAnchor: '**`A.2` Double-Sense:** *Sophía* is `"most divine"` both because **God possesses it** and **it investigates First Causes/God** (`universal Ontology ↔ eminent Theology` tension!).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Aristotle’s Cognitive-Ladder Argument Elevating Wisdom (Sophía) Over Experience',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Alpha (A), Chs. 1–2 (980a21–983a23)',
          premises: [
            'P1 (Empirical vs. Causal Gap): Mere accumulated **Experience (*empeiria*)** knows *THAT* particular remedies succeed without grasping **universal causal laws (*WHY*)** (`unable to systematize or teach`).',
            'P2 (Explanatory Superiority of *Technē / Epistēmē*): Knowing universal causes enables both teaching others and flexibly diagnosing novel conditions beyond rote habit.',
            'P3 (Hierarchy of Ends): Productive arts (`carpentry, medicine`) remain subordinate to higher guiding ends, whereas contemplative **Wisdom (*sophía*)** investigates the **most universal first causes (`fewest additions, highest exactness`)** strictly for truth’s own free sake.',
          ],
          bridgeRule:
            'A form of knowledge is more authoritative and truly wise to the extent that it grasps universal primary causes (`WHY`) unconditionally rather than serving narrow practical ends.',
          conclusion:
            'Therefore, contemplative **First Philosophy (*Sophía*)** stands as the supreme, freest intellectual science above raw sensation, empirical habit, and subordinate crafts.',
          classicObjection:
            'Pragmatists note raw experience (`A.1` itself admits!) often cures individual sick patients *more reliably* than young theoretical scholars lacking empirical acquaintance.',
          counterReply:
            'Aristotle agrees explicitly (`A.1, 981a15`) regarding isolated singular actions (`because action touches *particulars*!`), yet proves overall mastery combines practical familiarity with **universal causal insight**—which *Sophía* crowns at the highest universal tier.',
          simpleSummaryHi:
            'Aristotle कहते हैं कि सिर्फ अनुभव (**Empeiria**) से हमें यह तो पता चलता है कि कोई दवा काम करती है, लेकिन **Technē / Epistēmē** हमें *क्यों* (universal causes) का कारण बताती है और इसे दूसरों को सिखाया भी जा सकता है। सबसे ऊपर **Sophía (First Philosophy)** है, जो किसी कामचलाऊ फायदे के लिए नहीं बल्कि अपने आप में सबसे ऊँचे पहले कारणों को जानने के लिए पढ़ी जाती है। हालांकि Pragmatists याद दिलाते हैं कि अकेले बीमार के इलाज में अनुभवी वैद्य किताब पढ़ने वाले नौसिखिए से बेहतर निकलता है (`A.1`), Aristotle इस बात को मानते हुए भी साबित करते हैं कि असली और पूरी महारत universal causes जानने में ही है।',
        },
        {
          id: 'u1_a2',
          title: 'Aristotle’s Incomplete-Causes Critique of Pre-Socratics & Platonic Forms',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Alpha (A), Chs. 3 & 10',
          premises: [
            'P1 (Full Causal Adequacy): Explaining concrete natural generation and stability completely requires **four explanatory factors (`aitiai`)**: Material, Formal, Efficient, and Final.',
            'P2 (Historical Deficit): Ionian monists (`Thales, Anaximenes`) addressed solely passive Material substrates (`unable to explain why change initiates`), Anaxagoras/Empedocles gestured vaguely at Efficient powers (`"lisping"`), and Plato’s separate Forms addressed Formal exemplars while failing to account for concrete Efficient motion.',
            'P3 (Exhaustiveness Check — `A.10`): No predecessor ever demonstrated a coherent *fifth* fundamental explanatory cause outside Aristotle’s tetrad.',
          ],
          bridgeRule:
            'An explanatory system leaving physical change or intelligible form unaccounted for requires unification under a complete multi-causal ontology.',
          conclusion:
            'Therefore, first philosophy must integrate all **Four Causes** systematically to redeem the half-glimpsed insights of earlier philosophers.',
          classicObjection:
            'Modern historians caution Aristotle reads earlier thinkers (`Heraclitus, Pythagoreans, Plato`) anachronistically through his own preferred causal vocabulary.',
          counterReply:
            'Aristotle explicitly uses predecessors **dialectically (`as preliminary hypothesis testers` leading into Book `B`’s *aporiai*)**, preserving their genuine discoveries while exposing real explanatory gaps (`how static Forms move things`).',
          simpleSummaryHi:
            'इस argument में Aristotle दिखाते हैं कि किसी भी चीज़ की पैदाइश और टिकाऊपन को पूरी तरह समझने के लिए **Four Causes (`aitiai`)**—Material, Formal, Efficient और Final—सबकी जरूरत होती है। पहले के Ionian विचारकों (`Thales, Anaximenes`) ने सिर्फ Material substrate देखा और Plato के Forms में भी Efficient कारण गायब रहा, जबकि `A.10` में दिखता है कि किसी ने कोई पाँचवाँ cause कभी खोजा ही नहीं। आधुनिक इतिहासकार कहते हैं कि Aristotle ने पुराने दार्शनिकों को अपने ढाँचे में ढालकर देखा, जिस पर जवाब यही है कि वे उनका इस्तेमाल **dialectical** तरीके से (`Book B` के *aporiai* की तैयारी के लिए) करते हैं ताकि उनकी असली झलक को एक पूरे सिस्टम में जोड़ा जा सके।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Empeiria vs. Technē / Epistēmē',
          transliteration: 'Empeiria / Technē',
          tradition: 'Aristotelian Epistemology (Metaphysics A.1)',
          literalMeaning: 'Accumulated practical familiarity versus causal rational science/craft.',
          technicalMeaning: '*Empeiria* tracks remembered particulars (`knowing THAT fire burns or herb cured Socrates`), useful clinically yet unteachable; *Technē* grasps universal causes (`knowing WHY`), enabling systematic instruction.',
          simpleMeaningHi:
            '**Empeiria** अनुभव से याद की हुई खास बातों का हुनर है (`यह पता होना कि यह दवा Socrates को ठीक करती है`), जो इलाज में तो काम आता है पर सिखाया नहीं जा सकता; जबकि **Technē / Epistēmē** universal कारण (`WHY`) जानती है और सबसे ऊँचे सिद्धांतों की **Sophía** से अलग है।',
          contrastTerm: 'Sophía (Highest First Principles)',
          sourceAnchor: 'Metaphysics Book A, Ch. 1 (981a1–b15)',
        },
        {
          term: 'Thauma (`Philosophical Wonder`)',
          transliteration: 'Thauma',
          tradition: 'Origin of Metaphysics (Metaphysics A.2)',
          literalMeaning: 'Perplexed awe at puzzling reality.',
          technicalMeaning: 'Disinterested intellectual impulse sparking philosophy once practical survival leisure arrives—rising from simple geometric/eclipse puzzles up to first principles of the universe.',
          simpleMeaningHi:
            '**Thauma (`Philosophical Wonder`)** दुनिया की अजीबोगरीब बातों को देखकर होने वाली वह हैरानी है जो रोज़मर्रा की जरूरतों से ऊपर उठकर बिना किसी स्वार्थ के दर्शन की शुरुआत करती है, न कि सिर्फ कामचलाऊ कारीगरी की जरूरत।',
          contrastTerm: 'Mere Utilitarian Craft Need',
          sourceAnchor: 'Metaphysics Book A, Ch. 2 (982b12–21)',
        },
        {
          term: 'Four Causes (`Aitiai`)',
          transliteration: 'Aitiai (Hylē, Eidos, Archē Kinēseōs, Telos)',
          tradition: 'Aristotelian Metaphysics (Book A.3 & A.10)',
          literalMeaning: 'Four fundamental modes of answering "Why?"',
          technicalMeaning: 'Explanatory tetrad covering **Material** (`out of which`), **Formal** (`essence/pattern`), **Efficient** (`originator of motion`), and **Final** (`purpose / for the sake of which`).',
          simpleMeaningHi:
            '**Four Causes (`Aitiai`)** किसी चीज़ के `"क्यों?"` का जवाब देने के चार बुनियादी तरीके हैं—**Material**, **Formal**, **Efficient**, और **Final**—जो पुराने Ionian दार्शनिकों के एकतरफा Materialism से कहीं ज़्यादा पूरे हैं।',
          contrastTerm: 'Single-Factor Ionian Materialism',
          sourceAnchor: 'Metaphysics Book A, Ch. 3 & Ch. 10',
        },
        {
          term: 'Sophía (`Wisdom / First Philosophy`)',
          transliteration: 'Sophía',
          tradition: 'Aristotle (Metaphysics A.2)',
          literalMeaning: 'Supreme disinterested contemplation of first causes.',
          technicalMeaning: 'Universal, exact, teachable science pursued purely for its own free sake (`"the only free science"`), studying the highest principles and divine primary causes.',
          simpleMeaningHi:
            '**Sophía (`Wisdom / First Philosophy`)** सबसे ऊँचे कारणों और ईश्वर-समान पहले सिद्धांतों का ऐसा निस्वार्थ, सटीक और सिखाने योग्य ज्ञान है जिसे किसी कामधंधे के बजाय सिर्फ अपने लिए (`"the only free science"`) चाहा जाता है।',
          contrastTerm: 'Instrumental Productive Arts',
          sourceAnchor: 'Metaphysics Book A, Ch. 2 (982a–983a)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: FOUR CAUSES (BOOK ALPHA THE LITTLE α & BOOK BETA B)
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Four Causes',
      whatThisUnitCovers:
        'Examines **Aristotle’s** proof blocking infinite causal regresses (`First Principles`), methodological exactness, and his fifteen structural metaphysical knots (**Aporiai**) via **Book Alpha the Little (`α`), Chs. 1–3** and **Book Beta (`B`), All Chapters** (`W. D. Ross trans. 1934`).',
      simpleIntro:
        'Imagine trying to push a freight train that stretches backward infinitely with no locomotive up front—if there is no first mover, nothing could ever start moving. In Book Alpha the Little, Aristotle turns to method and causal order: truth is built collectively across generations, and infinite chains of causes without a first principle make real explanation impossible. Then Book Beta gives us Aristotle’s signature intellectual toolkit: before building a philosophical house, you have to inspect all the tricky puzzles blocking the road. Untying these knots—about whether one science studies all principles or whether universals are real—sets the entire agenda for the rest of the Metaphysics.',
      simpleIntroHi:
        'सोचिए कि कोई मालगाड़ी पीछे की तरफ अनंत दूर तक फैली है और आगे कोई इंजन ही नहीं है—अगर कोई पहला चलाने वाला न हो, तो कोई डिब्बा कभी हिल ही नहीं सकता। *Metaphysics* की Book Alpha the Little (**α**) में Aristotle यही दिखाते हैं कि सच को इंसान पीढ़ी-दर-पीढ़ी मिलकर खोजते हैं, और किसी भी कारण की कड़ी में अनंत पीछे जाना असंभव है। फिर Book Beta (**B**) हमें Aristotle की खास दार्शनिक कार्यशैली सिखाती है: घर बनाने से पहले रास्ते के सारे कठिन पेंच (**Aporiai**) और विरोधाभास खोलकर रख दो, क्योंकि उलझन समझे बिना कोई भी अपनी आज़ादी का रास्ता नहीं देख सकता।',
      readingGuides: [
        {
          citation: 'Aristotle, Metaphysics Book Alpha the Little (Chapters 1, 2, and 3, trans. W. D. Ross)',
          simpleTakeaway:
            'Aristotle reminds us that philosophy is a team effort across time—even thinkers who got things wrong helped sharpen our questions. He also argues that explanations cannot stretch backward into an endless chain with no beginning, and warns us not to demand mathematical precision when studying messy, living subjects.',
          deepInsight:
            'Book α combines a collaborative epistemology of truth with a rigorous proof in α.2 against infinite causal regresses across all four causal lines: without a first originative source, intermediate links lose explanatory power. Chapter 3 sets methodological boundaries around akribeia (exactness), insisting that standards of rigor must match the immateriality or variability of the subject matter.',
          simpleTakeawayHi:
            'Aristotle याद दिलाते हैं कि दर्शन समय के पार चलने वाली एक टीम की मेहनत है—गलत रास्ते पर जाने वाले पुराने विचारकों ने भी हमारी समझ को तेज़ किया। वे यह भी साबित करते हैं कि कारणों की श्रृंखला बिना किसी शुरुआती बिंदु के अनंत नहीं हो सकती, और चेतावनी देते हैं कि हर विषय से गणित जैसी सटीकता (**akribeia**) की उम्मीद न करें।',
          deepInsightHi:
            'Book α एक तरफ सच की सामूहिक खोज का सिद्धांत देती है, तो दूसरी तरफ α.2 में चारों कारणों की रेखा में **infinite causal regress** का सख्त खंडन करती है: यदि कोई पहला स्रोत न हो, तो बीच की सारी कड़ियाँ अपनी कारण-शक्ति खो देती हैं। अध्याय 3 में वे **akribeia** (सटीकता) को विषय की प्रकृति के अनुसार तय करने का नियम देते हैं।',
        },
        {
          citation: 'Aristotle, Metaphysics Book Beta (All chapters, trans. W. D. Ross)',
          simpleTakeaway:
            'Instead of jumping straight to tidy answers, Aristotle devotes an entire book to listing fifteen tough dilemmas—like whether invisible universals are more real than individual things, or whether perishable and eternal things share the same building blocks. Unless you wrestle with the knots first, you will never know if you are actually free of confusion.',
          deepInsight:
            'Book B deploys the dialectical method of aporiai (perplexities): systematically arguing both sides of foundational metaphysical puzzles before resolving them. These dilemmas expose the core tension running through the treatise—whether first philosophy is a universal ontology of being qua being or a specialized theology of separate, eternal substances—and prefigure the substance inquiries of Books Z and H.',
          simpleTakeawayHi:
            'सीधे साफ़-सुथरे जवाब देने के बजाय Aristotle पूरी Book Beta में पंद्रह कठिन दुविधाएँ खड़ी करते हैं—जैसे क्या अनदेखे सामान्य वर्ग (*universals*) अकेली चीज़ों से ज़्यादा असली हैं, या क्या नाशवान और अमर चीज़ों के मूल तत्व एक ही हैं। जब तक आप इन गांठों से खुद नहीं जूझते, तब तक आप पक्के तौर पर नहीं जान सकते कि आपका भ्रम टूटा है या नहीं।',
          deepInsightHi:
            'Book B में **aporiai** (दार्शनिक उलझनों) की **dialectical** पद्धति अपनाई गई है: हर मूल सवाल के दोनों पक्षों को बराबर ताकत से रखा जाता है। ये उलझनें इस पूरे ग्रंथ के केंद्रीय तनाव—*being qua being* के सार्वभौम विज्ञान बनाम अलग, शाश्वत सत्ता के धर्मशास्त्र—को खोलती हैं और Books Z व H की जांच की भूमिका बनाती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Book α.1 & α.3: Collective Truth Discovery & Methodological Exactness (Akribeia)',
          tier: 'Basic',
          simpleBasicsHi:
            'Book α.1 की शुरुआत में Aristotle कहते हैं कि सच की खोज एक तरफ मुश्किल है और दूसरी तरफ आसान: कोई अकेला इंसान पूरा सच नहीं पाता, लेकिन कोई चौड़े दरवाज़े से चूकता भी नहीं—सब मिलकर थोड़ा-थोड़ा जोड़ते जाते हैं। वे एक प्यारी उपमा देते हैं: जैसे **चमगादड़ की आँखें** दिन के तेज़ सूरज की रोशनी से चौंधिया जाती हैं, वैसे ही हमारी बुद्धि प्रकृति की सबसे स्पष्ट सच्चाइयों के सामने कमजोर पड़ जाती है—दोष सच का नहीं, हमारी आँखों का है!',
          simpleDeepHi:
            'इसके साथ α.3 में Aristotle पद्धति की एक ज़रूरी शर्त (**Akribeia / Exactness**) रखते हैं: हर विषय में गणित जैसी सटीकता मत मांगो! गणित अमूर्त और बिना पदार्थ (*matter*) के होता है इसलिए वहाँ 100% सटीक नियम चलते हैं; पर भौतिक विज्ञान और जीवित दुनिया में पदार्थ और बदलाव होता है, इसलिए वहाँ सटीकता विषय के स्वभाव के हिसाब से ही होनी चाहिए।',
          layer1_whatIsIt:
            'Opening **Book Alpha the Little (`α.1, 993a30`)**, Aristotle balances epistemic modesty with collaborative optimism: *"The investigation of the truth is in one way hard, in another easy"*—nobody gets everything right alone, **yet nobody misses the barn door completely (`"who misses a broad doorway?!"`)**, because **cumulative generations add tiny insights into collective philosophy** (*like daylight blinding night-bats’ eyes!*)! Closing in **`α.3` (`995a14`)**, he establishes an enduring rule of philosophical method: **never demand pure mathematical exactness (*akribologia*) where physical matter intervenes—adapt method strictly to each science’s subject matter!**',
          layer2_whyItMattersAndAnalogy:
            'Look at **Aristotle’s unforgettable `α.1` metaphor (`the Eyes of Bats`)**: Why do supreme timeless truths feel murky or dazzlingly elusive? **Not** because reality itself is foggy dark chaos! Quite the reverse: just as blazing midday sunlight overwhelms sensitive **bat-eyes (`made for twilight caves`)**, the brightest, most intelligible first realities dazzle mortal human intellects (`blinded by excess light rather than darkness!`). Equally in **`α.3`**, demanding Euclid’s sterile triangle proofs from living biology or human ethics is like demanding hammer blows from a violin string—**custom habits (*ethē*) skew what rigor looks like unless students master *distinct subject-matter precision first*!**',
          layer3_deepMechanism:
            'Master **three gems in Book `α.1 & α.3`**:\n**(1) Collaborative Epistemology (`α.1, 993a–b`):** Gratitude to earlier thinkers—even flawed pioneers sharpen current minds (`Timotheus’s brilliant music needed Phrynis earlier!`)\n**(2) The *Bats’ Eyes* Truth Principle (`993b9–11`):** *"As the eyes of bats are to the blaze of day, so is the reason in our soul to things most obvious by nature"*—distinguishing **what is more knowable *to us* (`concrete sensible dogs/pots`)** from **what is more knowable *by nature* (`eternal intelligible first causes`)**!\n**(3) `α.3` Anti-Reductionist Method:** Mathematical precision (**akribologia**) applies strictly where entities lack physical **matter (`math`)**; natural philosophy studies **matter-in-motion** (`demanding probabilistic/hylomorphic rigor rather than abstract bare numbers!`), and **one must grasp *method* (`logic/Organon`) *before* studying any science (`cannot learn science + method at the exact same instant!`)**.',
          layer4_dialecticalObjections:
            'Cartesian rationalists (`Descartes, Spinoza`) later flipped Aristotle’s `α.3` rule upside-down (`arguing *geometry’s* mathematical certainty must rule metaphysics, physics, and ethics equally!`). Aristotle’s insight shines sharply against modern scientism: forcing *every* discipline into identical quantitative molds blinds researchers to biological teleology and qualitative moral nuance!',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`Book α.1 & α.3`):** Remember **"Truth like hitting a doorway (`α.1`)"** affirms shared human basic grasp (`refuting total skepticism`), while **"Bats’ eyes (`α.1`)"** flips Plato’s cave (`pointing to limits of human habit facing intrinsically luminous principles`), and **`α.3`** explicitly distinguishes mathematical **exactness (`akribologia`)** from material physics!',
          primarySource: 'Aristotle, Metaphysics Book Alpha the Little (α), Chs. 1 & 3 (W. D. Ross 1934)',
          recallAnchor: '**Book `α.1 & α.3`:** Collective truth (*"hitting doorway"* + *"Bats’ eyes facing blazing sun"*); **`α.3`**: match **method precision (`akribologia`)** to subject-matter (`math ≠ material physics`)!',
        },
        {
          id: 'u2_c2',
          name: 'Book α.2: Proof Rejecting Infinite Causal Regresses Across All Four Causes',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Book α.2 में Aristotle सिद्ध करते हैं कि चारों में से किसी भी कारण की श्रृंखला **अनंत (Infinite)** नहीं हो सकती। मान लीजिए तीन चीज़ें जुड़ी हैं: `हाथ (पहला) → छड़ी (बीच का) → पत्थर (आखिरी)`। छड़ी पत्थर को केवल इसलिए हिलाती है क्योंकि हाथ छड़ी को हिला रहा है। अगर कोई ’पहला’ धक्का देने वाला न हो और सिर्फ बीच की कड़ियाँ अनंत तक हों, तो कोई भी काम शुरू ही नहीं होगा!',
          simpleDeepHi:
            'यही तर्क चारों कारणों पर लागू होता है: (1) *Efficient Cause* बिना पहले प्रेरक के रुक जाएगा; (2) *Final Cause* में अगर अंतिम लक्ष्य न हो तो कोई काम क्यों करेगा (अनंत लक्ष्य इच्छा को बेकार कर देंगे); (3) *Material* परिवर्तन के पीछे कोई अचल आधार चाहिए; और (4) *Formal* परिभाषा के शब्दों का भी कोई अंतिम आधार होना चाहिए वरना कुछ भी समझा नहीं जा सकेगा।',
          layer1_whatIsIt:
            'In the intellectual centerpiece of **Book Alpha the Little (`α.2, 994a1–b31`)**, Aristotle delivers a rigorous metaphysical proof demonstrating that **chains of causes CANNOT stretch infinitely backward (`or infinitely forward in species`) across *any* of the Four Causes** (`Material, Efficient, Final, or Formal definition`)—forcing the existence of genuine **First Principles / Un-caused Primary Grounds (*archai*)** so reality and rational knowledge (`epistēmē`) remain possible at all!',
          layer2_whyItMattersAndAnalogy:
            'Imagine three subway cars linked together (`Last → Middle → First`): wait—why does the **Middle** car move (`say you push a stone WITH a stick WITH your hand`)? Because **the Hand (`First`) transfers push through the Stick (`Intermediate`) to hit the Stone (`Last`)**! Now suppose someone insists: *"Wait—what if there is NO First Mover (`no hand anywhere!`), just an INFINITE backward string of intermediate sticks pushing sticks pushing sticks forever (`... → Stick₄ → Stick₃ → Stick₂ → Stick₁ → Stone`)?!"* **Aristotle (`α.2`) strikes clinically**: **if EVERY link is purely an *intermediate instrument (`receiving motion solely from prior link`)* with ZERO genuine First Origin, ZERO motion ever enters the chain (`just like infinitely many intermediate messengers never writing an original letter`)!** And notice the exact kill-shot on infinite **Formal definitions**: if defining `"human"` requires infinitely many nested parts without resting on basic indivisible terms, **zero knowledge (`epistēmē`) can ever complete!**',
          layer3_deepMechanism:
            'Trace **Aristotle’s (`α.2, 994a1–b31`) four proofs shutting down infinite series**:\n**(1) Efficient Cause (`Moving Chains`):** In any triad `First → Intermediate → Last`, **if there is NO First, there is NO cause whatsoever** (`all intermediate items remain purely instrumental`; applies especially vertically/simultaneously, distinguishing serial accidents from essential causal grounding!).\n**(2) Final Cause (`Telos`):** If every goal aimed purely at another endless goal forever (`A for B for C ad infinitum`), there would be **no supreme Good**, emptying rational human action/deliberation of all sense (`impossible to desire endlessly into nothingness!`).\n**(3) Material Cause (`Transformation`):** Matter cycles conditionally (`water → air → water`) or proceeds from finite simple elemental bases rather than creating infinite new stuff out of nowhere.\n**(4) Formal Cause (`Definitional Essence`):** True scientific knowledge (`knowing a thing’s definite essence`) demands finite **indivisible species-limits**; traversing **infinite** intermediate formal parts inside finite thought is impossible (`hence infinite regress kills knowledge itself!`).',
          layer4_dialecticalObjections:
            'Modern cosmological critics (`Bertrand Russell, David Hume`) push hard on **Efficient regress**: *"Wait—why couldn’t an eternal universe contain an infinite temporal chain of physical chickens hatching eggs `(C₁ ← C₂ ← C₃...)` where EVERY single egg has an earlier parent chicken (`needing NO uncaused First Chicken outside the line!`)?"* Sophisticated Aristotelians reply carefully (**Thomas Aquinas / Ross**): **Aristotle *actually AGREED* eternal time allows *per accidens* horizontal biological sequences (`fathers begetting sons eternally`)!** What **`α.2`** demolishes is **infinite vertical/hierarchical causal dependence *per se* (`where simultaneous ontological sustenance lacks any ultimate non-derivative source`)**!',
          layer5_expertFrontierAndTrap:
            '**Critical Regress Precision (`α.2`):** Keep straight **the exact four regressions banned in `α.2` (`Material, Efficient, Final, Formal`)** AND note **vertical/essential dependence (`hand → stick → stone`)** versus horizontal past sequences (`fathers → sons`)—AND how **infinite Formal definitions (`#4`) make rational knowledge (`epistēmē`) literally impossible**!',
          primarySource: 'Aristotle, Metaphysics Book Alpha the Little (α), Ch. 2 (994a1–994b31)',
          recallAnchor: '**`α.2` Proof:** **First → Intermediate → Last**! Remove the **First** (`Efficient, Final, Material, Formal`), and *intermediates vanish too*—banning infinite regresses so **Knowledge & Purpose** hold!',
        },
        {
          id: 'u2_c3',
          name: 'Book Beta (B): Method of Aporiai ("Untying the Knot First") & The Great Metaphysical Dilemmas',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Books Gamma और Zeta के उत्तर देने से पहले Aristotle पूरी Book Beta में लगभग **15 Aporiai** (तर्क की गांठें) बाँधते हैं। जैसे कोई जासूस किसी अंधेरी भूलभुलैया से निकलने के लिए पहले सभी बंद दरवाज़ों और दोनों पक्षों के गवाहों की सुनता है, वैसे ही Aristotle कहते हैं कि ’गांठ को देखे बिना उसे खोला नहीं जा सकता’ (*untying the knot first*)।',
          simpleDeepHi:
            'इन *Aporiai* के दो बड़े हिस्से हैं: पहले चार सवाल (क्या एक ही विज्ञान चारों कारणों और तर्क के नियमों को पढ़ता है?) का जवाब सीधे **Book Gamma (`Γ`)** देता है। बाकी 5 से 15 तक के सवाल (क्या Plato के *Forms* अलग मौजूद हैं? क्या मूल तत्व *universals* हैं या *particulars*? क्या नाशवान और अमर चीज़ों के सिद्धांत एक हैं?) आगे **Books Zeta और Eta (`Z–H`)** के केंद्र में आते हैं।',
          layer1_whatIsIt:
            'Before presenting positive answers in Books Gamma–Eta, **Aristotle devotes the entire Book Beta (`B`, Chapters 1–6)** solely to staging roughly **fifteen razor-sharp dialectical *Aporiai* ("impasses / tied knots")** arguing *both pro and con* symmetrically across every foundational riddle of metaphysics—declaring upfront (`B.1, 995a27`): **"To progress cleanly, one MUST confront the difficulties first: those who investigate without inspecting the *aporiai* act like walkers who don’t know which direction to step (`never noticing when they find truth anyway!`), whereas untying a knot requires inspecting how the cord lies tangled!"**',
          layer2_whyItMattersAndAnalogy:
            'Picture a detective trying to locate a hidden jewel inside a darkened maze without first checking locked exits or hearing *both* opposing witnesses! Worse still: if you stumble straight across the jewel by luck **without ever understanding why previous traps blocked others**, you won’t even recognize `"Aha, THAT solves the puzzle!"` **Book Beta (`B`)** is philosophy’s master exercise in **balanced dialectical honesty** (*disputatio in utramque partem*): before betting on Platonism OR Ionian materialism, Aristotle forces both theories straight into painful head-on collisions!',
          layer3_deepMechanism:
            'Master **the landmark *Aporiai* of Book Beta (`B.1–6, 995a–1003a`)** (`highlighting those directly solved in Gamma & Zeta!`):\n- **Methodological Aporiai (`1–4`, answered directly in Book `Γ`!):**\n  1. Does **ONE single science** study *all four* causes (`or multiple separate sciences`)?\n  2. Does that science study **both Substances *AND* Primary Logical Axioms (`like Law of Non-Contradiction`)**?\n  3. Does **one single science** examine **all Substances equally** (`or split earthly vs. divine`)?\n  4. Does it examine **Substances *only*, OR also essential attributes (`Same, Other, Contrary`)**?\n- **Ontological & Substance Aporiai (`5–15`, driving Book `Z` & `H` & `Λ`!):**\n  - *(5)* Do *non-sensible* Substances (`Forms / Mathematical intermediates`) exist beyond sensible solids?\n  - *(6–7)* Are primary principles **Material Elements** or **Highest Genera (`Being, One`)**?\n  - *(8)* **Platonic Crisis:** If **nothing exists apart from concrete individual sensible particulars (`infinite uncountable flux`)**, how can **universal scientific knowledge** exist—yet if universals exist separately, infinite **Third-Man** contradictions explode!\n  - *(9–15)* Are principles *individually one* or *specifically one*? Same principles for **perishable vs. imperishable** beings? Are **"One" and "Being"** substances (`Pythagoreans/Plato`) or attributes? **Actuality vs. Potentiality (`H`!)**? Universals vs. particulars (`Z.13`!)?',
          layer4_dialecticalObjections:
            'Modern students sometimes ask impatiently: *"If Book Beta concludes zero answers cleanly and spends 20 pages proving *every* side creates paradoxes, isn’t `B` wasteful negative skepticism?"* Far from skepticism! Remember SBC 3’s **Socratic *Aporeia***: Book Beta **designs the exact structural blueprint driving Aristotle’s entire constructive Metaphysics**—every single master doctrine in **Book `Γ`** (`Aporiai 1–4`), **Book `Z/H`** (`Aporiai 5–15`), and **Book `Λ`** resolves a knot knotted deliberately here in **`B`**!',
          layer5_expertFrontierAndTrap:
            '**Structural Map Trap (`Book B` Link to `Γ` and `Z`):** Always connect **Book Beta’s first 4 *Aporiai*** (`one science of all causes, substances, axioms, and contraries?`) explicitly to **Book Gamma (`Γ.1–3`)** (`which solves Aporiai 1–4 via Being *qua* Being and *pros hen* focal unity!`), and **Aporia 8 / 15 (`Universals vs. Particulars`)** explicitly to **Book Zeta (`Z.13`)**!',
          primarySource: 'Aristotle, Metaphysics Book Beta (B), Chs. 1–6 (W. D. Ross 1934)',
          recallAnchor: '**Book Beta (`B`):** *"Untie the knot first!"* — stages **~15 balanced *Aporiai*** (`1–4` = Science unity/Axioms → solved in **`Γ`**; `5–15` = Forms/Universals/Actuality → solved in **`Z–H`**!).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Book α.2 Causal-Regress Argument Establishing Un-Derived First Principles',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Alpha the Little (α), Ch. 2 (994a1–b31)',
          premises: [
            'P1 (Triadic Instrumental Dependence): In every series of causes linking **First → Intermediate → Last**, any intermediate member acts strictly conditionally (`receiving causal power or teleological value entirely from what stands prior`).',
            'P2 (Consequence of Infinite Intermediate Regress): If a causal chain possessed *no First Term* (`extending infinitely in intermediate members`), *every* single member would remain strictly intermediate—meaning no originating efficient source, no supreme Final Good (`telos`), and no bounded elemental foundation would exist.',
            'P3 (Epistemic Finitude for Formal Essence): Scientific knowledge (`epistēmē`) grasps a thing’s finite complete definition (`Form/Essence`); infinitely nested definitional parts would forbid any mind from completing a single coherent concept.',
          ],
          bridgeRule:
            'Reality (`motion, purposeful desire`) and finite intelligible science (`completed definitions`) would both be rendered impossible if causal or definitional chains regressed infinitely without anchored boundaries.',
          conclusion:
            'Therefore, across Material, Formal, Efficient, and Final explanations alike, finite chains must terminate at primary un-derived First Principles (*archai*).',
          classicObjection:
            'Modern Humean critics distinguish *simultaneous sustaining regresses* from endless past *temporal sequences* (`an eternal cosmos of chicken–egg cycles needing no first cosmic egg!`), arguing infinite temporal succession creates zero logical paradox.',
          counterReply:
            'Aristotelian commentators (`Ross, Aquinas`) clarify **α.2** accepts endless *horizontal* temporal generation (`eternal cosmic motion`) while decisively proving **vertical simultaneous ontological dependence (`instrument → mover`)** cannot dispense with a Primary Unmoved Ground.',
          simpleSummaryHi:
            'Book `α.2` में Aristotle `First → Intermediate → Last` की कड़ी से दिखाते हैं कि बीच वाली हर चीज़ अपनी ताकत के लिए First से जुड़ी होती है, इसलिए अगर कोई First Term न हो और बीच की कड़ियाँ अनंत तक चलती रहें तो कहीं से कोई असर शुरू ही नहीं होगा। इसी तरह अनंत **Final** लक्ष्य मकसद को खत्म कर देते हैं और अनंत **Formal** हिस्से परिभाषा को नामुमकिन बनाकर वैज्ञानिक ज्ञान (**epistēmē**) को रोक देते हैं। Humean आलोचक समय के अनंत सिलसिले (`मुर्गी-अंडा`) की बात उठाते हैं, लेकिन Ross और Aquinas साफ करते हैं कि `α.2` समय में चलने वाले *horizontal* अनंत चक्रों को मानता है और सिर्फ एक साथ टिकाए रखने वाले *vertical* अनंत regress को रोकता है।',
        },
        {
          id: 'u2_a2',
          title: 'Book Beta’s Central Knowledge-vs.-Particulars Aporia (#8)',
          proponent: 'Aristotle (Dialectical Staging)',
          sourceWork: 'Metaphysics Book Beta (B), Ch. 4 (999a24–b24)',
          premises: [
            'P1 (Aristotelian Anti-Platonist Pull): Only concrete individual particulars (`this bronze sphere, Socrates`) appear genuinely self-subsistent (`if nothing existed apart from particulars, nothing timeless/abstract sits outside sensible flux`).',
            'P2 (Epistemic Universal Requirement): Yet genuine scientific understanding (**epistēmē**) strictly grasps *universals* (`"triangle", "human"`) rather than infinitely fleeting perishable individuals (`"if nothing stands apart from sensible particulars, nothing is intelligible — only raw sensation!"`).',
            'P3 (Platonic Paradox): Conversely, positing separated timeless Platonic Universals alongside particulars doubles reality incoherently (`triggering Third Man regresses` in Book A.9 / Z.13).',
          ],
          bridgeRule:
            'Untying the foundational knot of ontology requires a third ontology honoring individual substance solidity *without* destroying universal intelligibility.',
          conclusion:
            'Therefore, first philosophy must discover how **Form (*eidos*)** unifies real individual substances *from within* rather than floating separately outside them (preparing Books `Z` and `H`).',
          classicObjection:
            'Nominalists escape the dilemma by denying genuine universal essences altogether (`reducing science purely to linguistic mental tags`).',
          counterReply:
            'Aristotle argues bare mental convention leaves scientific necessity unexplained—resolving the aporia constructively inside **Book `Z` & `H`** via **immanent Hylomorphic Form and Actuality**.',
          simpleSummaryHi:
            'Book Beta का यह मशहूर **Aporia #8** दो उल्टी ताकतों के बीच फँसता है: एक तरफ केवल ठोस व्यक्ति या चीज़ें (`this bronze sphere, Socrates`) ही असली स्वतंत्र सत्ता लगती हैं, लेकिन दूसरी तरफ पक्का ज्ञान (**epistēmē**) हमेशा **universals** (`"human", "triangle"`) का होता है। उधर Plato की तरह अलग से timeless Universals मान लेने पर दुनिया बेवजह दोगुनी हो जाती है (`Third Man` जैसा संकट)। इस गाँठ को सुलझाने के लिए Aristotle `Book Z` और `H` में दिखाते हैं कि **Form (*eidos*)** बाहर तैरने के बजाय ठोस चीज़ों के *अंदर* रहकर उन्हें एकजुट और समझने लायक बनाता है (जिसे सिर्फ दिमागी नाम मानने वाला Nominalism नहीं समझा सकता)।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Aporia (`Dialectical Knot`)',
          transliteration: 'Aporia',
          tradition: 'Aristotelian Dialectics (Metaphysics Book Beta)',
          literalMeaning: 'Impasse / equal balance of opposing plausible arguments.',
          technicalMeaning: 'Deliberately constructed deadlock presenting strong arguments pro and con (`15 structural knots in Book B`) so philosophy diagnoses exact constraints before solving First Philosophy.',
          simpleMeaningHi:
            '**Aporia (`Dialectical Knot`)** दो मजबूत पर उल्टी दलीलों के बीच फँसी वह बराबरी की उलझन है जिसे Aristotle जानबूझकर (`Book B` में 15 गाँठें) पहले सामने रखते हैं ताकि बिना जाँचे अंधे दावे करने के बजाय सही शर्तें साफ हो जाएँ।',
          contrastTerm: 'Dogmatic Assertion Un-Audited',
          sourceAnchor: 'Metaphysics Book B, Ch. 1 (995a24–b4)',
        },
        {
          term: 'Akribologia (`Domain-Matched Exactness`)',
          transliteration: 'Akribologia / Akribeia',
          tradition: 'Aristotelian Methodology (Metaphysics α.3)',
          literalMeaning: 'Exactness / mathematical precision adapted cleanly to subject.',
          technicalMeaning: 'Methodological rule forbidding demanding disembodied geometric rigor inside material physical/ethical studies—requiring each discipline’s method strictly match its material/immaterial nature.',
          simpleMeaningHi:
            '**Akribologia (`Domain-Matched Exactness`)** वह नियम है कि हर विषय से उसकी प्रकृति के हिसाब से ही सटीकता माँगनी चाहिए—यानी बदलते भौतिक पदार्थों या ethics में शुद्ध geometry जैसी कठोरता नहीं थोपनी चाहिए।',
          contrastTerm: 'Blanket Cartesian Geometric Uniformity',
          sourceAnchor: 'Metaphysics Book α, Ch. 3 (995a14–20)',
        },
        {
          term: 'Priority *By Nature* vs. *To Us* (`Bats’ Eyes`)',
          transliteration: 'Gnōrimōteron hēmin vs. physei',
          tradition: 'Aristotle (Metaphysics α.1 & A.2)',
          literalMeaning: 'Sensible immediacy to humans vs. intrinsic intelligibility of principles.',
          technicalMeaning: 'Concrete physical objects are easiest for *us* to grasp initially, whereas luminous universal First Causes are intrinsically clearest *by nature*—dazzling mortals like midday light dazzles bats’ eyes.',
          simpleMeaningHi:
            'हम इंसान पहले इंद्रियों से दिखने वाली ठोस चीज़ों (`priority to us`) को आसानी से पकड़ते हैं, जबकि असल में सबसे साफ **First Causes (`priority by nature`)** हमारी आँखों को वैसे ही चौंधिया देते हैं जैसे दिन की तेज धूप चमगादड़ (`Bats’ Eyes`) को।',
          contrastTerm: 'Equating Sensory Familiarity With Ontological Priority',
          sourceAnchor: 'Metaphysics Book α, Ch. 1 (993b7–11)',
        },
        {
          term: 'Impossibility of Infinite Causal Regress',
          transliteration: 'Ouk estin eis apeiron ienai',
          tradition: 'Metaphysics of First Principles (Book α.2)',
          literalMeaning: 'Vertical chains cannot run back without a primary non-derivative source.',
          technicalMeaning: 'Proves intermediate causes (`stick pushed by hand`) lose all efficacy if no Primary First exists across Material, Efficient, Final, and Formal definition lines.',
          simpleMeaningHi:
            '**Impossibility of Infinite Causal Regress** साबित करता है कि कारणों की खड़ी कड़ी (`vertical chain`, जैसे हाथ से चलती छड़ी) बिना एक बुनियादी **Primary First** के काम नहीं कर सकती—चाहे Material, Efficient, Final या Formal परिभाषा की बात हो।',
          contrastTerm: 'Unfounded Infinite Vertical Chain',
          sourceAnchor: 'Metaphysics Book α, Ch. 2 (994a1–b31)',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: METAPHYSICS AND LOGIC (BOOK GAMMA Γ)
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Metaphysics and Logic',
      whatThisUnitCovers:
        'Unpacks the founding charter of Ontology—**Science of Being *qua* Being** (*pros hen* focal unity) alongside the elenctic defense of the **Law of Non-Contradiction (`LNC`)** and **Excluded Middle (`LEM`)**—across **Aristotle’s *Metaphysics* Book Gamma (`Γ`), All Chapters** (`W. D. Ross trans. 1934`).',
      simpleIntro:
        'Biology studies living things and geometry studies shapes, so is there a master inquiry that studies simply what it means to be at all? In Book Gamma, Aristotle answers yes: first philosophy examines being as being. Even though healthy describes food, exercise, and complexion in different ways, all of them point back to one central notion of health; likewise, qualities and relations all depend on primary substances. Because this universal science covers everything that exists, it must also defend the most rock-bottom rule of thought and reality: the Law of Non-Contradiction—that the same thing cannot both belong and not belong to the same subject at once. Even anyone who tries to deny it ends up relying on it just to speak meaningfully.',
      simpleIntroHi:
        'जीवविज्ञान जीवित प्राणियों को पढ़ता है और ज्यामिति आकारों को—तो क्या ऐसा कोई एक विज्ञान है जो केवल ’होने’ (*Being*—किसी भी चीज़ के अस्तित्व में होने) को पढ़ता हो? Book Gamma में Aristotle कहते हैं: हाँ! इसे ही वे **Being qua Being** का विज्ञान कहते हैं। जैसे ’स्वस्थ’ शब्द खाने, कसरत और चेहरे तीनों के लिए इस्तेमाल होकर भी एक केंद्रीय स्वास्थ्य की ओर इशारा करता है, वैसे ही सभी गुण और रिश्ते एक केंद्र—**Ousia (Substance)**—से जुड़ते हैं। और चूँकि यह विज्ञान हर अस्तित्व को देखता है, इसलिए इसे सोच और हकीकत के सबसे पक्के नियम—**Law of Non-Contradiction**—की रक्षा भी करनी पड़ती है।',
      readingGuides: [
        {
          citation: 'Aristotle, Metaphysics Book Gamma (All chapters, trans. W. D. Ross)',
          simpleTakeaway:
            'Aristotle introduces the study of being itself, showing how different kinds of existence hang together around central, concrete things like people and trees. He then defends logic’s anchor—nothing can both be and not be the same way at the same time—not by proving it from something deeper, but by showing that anyone denying it cannot even mean a single definite word.',
          deepInsight:
            'Book Γ resolves the unity of ontology via pros hen (focal) homonymy: all categories of being refer back to ousia (substance). Because first principles hold across all being, metaphysics investigates logical axioms. Aristotle’s elenctic defense of the Law of Non-Contradiction (LNC) and the Law of Excluded Middle (LEM) corners relativists like Protagoras and Heraclitus through performative self-refutation.',
          simpleTakeawayHi:
            'Aristotle ’होने मात्र’ (*being itself*) के अध्ययन की शुरुआत करते हैं, दिखाते हुए कि अलग-अलग तरह की चीज़ें पेड़ और इंसान जैसी ठोस सत्ताओं के चारों ओर कैसे जुड़ी हैं। फिर वे तर्क के सबसे पक्के आधार—एक ही चीज़ एक ही समय और एक ही तरीके से दोनों (है और नहीं है) नहीं हो सकती—का बचाव करते हैं, पर इसे किसी और गहरे नियम से साबित नहीं करते, बल्कि दिखाते हैं कि इसे नकारने वाला कोई एक पक्का शब्द भी नहीं बोल सकता।',
          deepInsightHi:
            'Book Γ **pros hen** (focal) homonymy के ज़रिए ontology की एकता स्थापित करती है: सत्ता की सभी श्रेणियाँ **ousia** (substance) की ओर लौटती हैं। चूँकि प्रथम सिद्धांत हर अस्तित्व पर लागू होते हैं, इसलिए **Metaphysics** तर्क के स्वयंसिद्धों (**axioms**) की जांच करती है। Aristotle **LNC** और **LEM** का बचाव **elenctic** (प्रदर्शनकारी आत्म-खंडन) विधि से करके Protagoras और Heraclitus को घेरते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Book Γ.1–2: Science of Being qua Being & Pros Hen ("Focal") Unity',
          tier: 'Basic',
          simpleBasicsHi:
            'Book Γ.1 में Aristotle घोषणा करते हैं कि एक विज्ञान है जो **Being as Being** (*To on hē on*) का अध्ययन करता है—जबकि बाकी विज्ञान वास्तविकता का बस एक छोटा टुकड़ा (जैसे सिर्फ संख्या या जीवन) काटते हैं। लेकिन सवाल उठता है कि ’Being’ कोई एक सामान्य वर्ग (*Genus*, जैसे ’पशु’) तो है नहीं, फिर इस पर एक विज्ञान कैसे बने? Γ.2 में वे **’Healthy’ (स्वस्थ)** शब्द की उपमा देते हैं: कसरत, सेब और स्वस्थ शरीर—तीनों अलग अर्थ में ’स्वस्थ’ हैं, पर सबका केंद्र ’शरीर का स्वास्थ्य’ है!',
          simpleDeepHi:
            'इसी को **Pros Hen (Focal Meaning)** एकता कहते हैं: गुण, मात्रा, स्थान और समय सब किसी न किसी तरह एक ही केंद्र—**Substance (*Ousia*)**—से जुड़े होने के कारण ’हैं’ कहलाते हैं। इसलिए Being कोई भ्रामक एक-जैसे नाम की चीज़ नहीं, बल्कि *Ousia* पर केंद्रित एक व्यवस्थित नेटवर्क है, और इस तरह Book Beta की पहली चार *Aporiai* में से विज्ञान की एकता का सवाल हल हो जाता है।',
          layer1_whatIsIt:
            'Opening **Metaphysics Book Gamma (`Γ.1, 1003a21`)** boldly: *"There is a science which investigates **Being as Being (*to on hē on*)** and the attributes which belong to this in virtue of its own nature"*—solving **Book Beta’s Aporiai 1–4** in one stroke! Facing a glaring logical hurdle (`Being is NOT one single genus like "Animal", otherwise species differences like "rational" would absurdly fail to be beings!`), **Aristotle (`Γ.2`)** invents **Focal Meaning (`pros hen` homonymy)**: **"Being is spoken of in many ways (`pollachōs legetai`), yet always with reference to ONE central principle — *Substance (Ousia)*!"**',
          layer2_whyItMattersAndAnalogy:
            'Look at **Aristotle’s crystal-clear `Γ.2` analogy (`"Healthy"`):** We say a **jog** is `"healthy"`, broccoli **diet** is `"healthy"`, rosy **complexion** is `"healthy"`, and a **person** is `"healthy"`. Wait—does `"healthy"` share one identical boring dictionary definition across a carrot and a complexion (*pure synonymy*)? **No (`carrots don’t have a pulse!`)!** Nor is `"healthy"` sheer accidental noise (*like "bank" of a river vs. "bank" for cash*)! Every use points **focally back toward ONE central core (`pros hen`: bodily health)**—jogging *produces* health, complexion *signals* health, humans *possess* health! Exactly identically, **qualities (`"green"`), quantities (`"five meters"`), and relations** are all called *"Beings"* strictly because they qualify, measure, or inhere inside ONE focal primary core: **Substance (`Ousia`)**!',
          layer3_deepMechanism:
            'Trace **Book `Γ.1–2` architectural breakthroughs**:\n**(1) Special Sciences vs. First Philosophy (`Γ.1`):** Biology, Geometry, and Physics slice off one narrow **portion (`meros`)** of reality (`living things, spatial extension, moving bodies`); **First Philosophy** refuses cutting slices—examining **everything simply insofar as it *IS* (`Being qua Being`)**.\n**(2) Why Being Is NOT a Genus (`cf. Aporia 7 in Book B`):** Because any differentiating property (`"rational"`, `"feathered"`) *itself already IS*, a hypothetical super-genus `"Being"` gets absurdly predicated of its own differences (`impossible under Aristotelian logic!`).\n**(3) Solution via *Pros Hen* Focal Equivalence (`Γ.2, 1003a33–b19`):** Unites **Substance (`Primary Being`)**, **Attributes (`Qualities/Quantities of Substance`)**, **Generations/Destructions**, **One (`To Hen` — wholly convertible with Being!)**, AND **Contraries (`Same, Other, Similar, Equal — solving Aporia 4!`)** inside ONE unified science (`since every science studies opposites together, e.g., health + disease`)!',
          layer4_dialecticalObjections:
            'Later scholastic **Duns Scotus** argued against Aristotle’s *pros hen* analogy—insisting **"Being" must hold one minimal *univocal* thin meaning** (`at least "not-nothing"`!) or valid metaphysical syllogisms (`e.g. from creatures up to God`) commit **Equivocation**! Aristotelians reply carefully: ***pros hen* focal connection avoids *both* flat univocity (`which collapses Substance and Quality to identical metaphysical weight`) *and* loose pure equivocation**, guaranteeing unified valid demonstration (`apodeixis`) anchored securely in **Ousia**!',
          layer5_expertFrontierAndTrap:
            '**#1 Book Gamma Distinction (`Univocal vs. Pros Hen vs. Chance Equivocal`):** NEVER summarize **`"Being is spoken of in many ways"` (`Γ.2`)** as saying `"Being has zero unity (`pure ambiguous equivocation`)"` NOR `"Being is a single univocal genus"`! Always articulate **`pros hen` ("focal meaning toward one primary Substance `Ousia`")**, anchored via the **"Healthy (`iatrikon/hygieinon`)"** example!',
          primarySource: 'Aristotle, Metaphysics Book Gamma (Γ), Chs. 1–2 (W. D. Ross 1934)',
          recallAnchor: '**Book `Γ.1–2`:** **Being *qua* Being** studies all reality (`vs. specialized slices`); **NOT a Genus**, yet unified via **`pros hen` Focal Meaning** (`like "Healthy"`) pointing directly to **Substance (`Ousia`)**!',
        },
        {
          id: 'u3_c2',
          name: 'Book Γ.3–4: Why Metaphysics Studies Axioms & The Elenctic Defence of LNC',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Book Γ.3–4 में Aristotle दिखाते हैं कि सबसे निश्चित नियम—**Law of Non-Contradiction (LNC)**: ’एक ही गुण एक ही समय और एक ही संदर्भ में एक ही चीज़ में मौजूद और गैर-मौजूद दोनों नहीं हो सकता’—इसी प्रथम दर्शन का विषय है। लेकिन आप इसे किसी और चीज़ से *सीधे साबित* (*demonstrate*) नहीं कर सकते, वरना अंतहीन सिलसिला चल पड़ेगा (हर चीज़ का सबूत मांगना नासमझी या *lack of paideia* है)। फिर भी आप विरोधी को **Elenchus** (उल्टा फँसाकर) से चुप करा सकते हैं!',
          simpleDeepHi:
            'Aristotle की **Elenctic Defence** कमाल की है: वे विरोधी से कहते हैं कि बस *कोई एक निश्चित अर्थ वाला शब्द* बोलो (जैसे ’इंसान’)। जिस पल विरोधी ’इंसान’ शब्द का एक पक्का अर्थ (’दो पैरों वाला प्राणी’) स्वीकार करता है, वह मान लेता है कि उसका मतलब ’इंसान नहीं होना’ या ’जहाज़/सब्ज़ी होना’ नहीं है! अगर हर शब्द का अर्थ उसका उल्टा भी हो, तो सारी बातचीत और सोच ही खत्म हो जाएगी—और ऐसा विरोधी बोलता भी नहीं, बस एक पौधे की तरह चुप खड़ा रह जाता है।',
          layer1_whatIsIt:
            'Answering **Book Beta’s Second *Aporia*** right in **`Γ.3` (`1005a19`)**, Aristotle establishes that **universal logical axioms—especially the "most certain of all principles," the *Law of Non-Contradiction (`LNC`)* (`"The same attribute cannot at the same time belong and not belong to the same subject in the same respect"`)**—belong strictly to **First Philosophy (`because they govern ALL Being *qua* Being, not solely geometry!`)**. Crucially in **`Γ.4`**, seeing that demanding direct deductive `"proof"` of LNC commits circular *petitio principii* (or infinite regress), Aristotle executes an unforgettable **Elenctic (`Refutative`) Proof**: **merely uttering ONE definite meaningful word forces the denier to obey LNC immediately!**',
          layer2_whyItMattersAndAnalogy:
            'Suppose a rebellious philosopher steps onstage shouting **"I deny the Law of Non-Contradiction! Every proposition can be simultaneously TRUE AND FALSE!"** Notice why you **can’t** prove him wrong using a standard deductive proof (`"Premise 1, Premise 2 ∴ LNC holds"`): **any valid proof already assumes its conclusion doesn’t simultaneously hold False!** Look instead at Aristotle’s genius trap (**`Γ.4` Negative Demonstration / *Elenchus***): *"Okay, friend—don’t even try proving anything! Just say ONE meaningful word out loud—say **‘HUMAN’** (`or even just say something definite rather than silent grunts`). Wait: by choosing to mean **`‘HUMAN’` (`= two-footed rational animal`)**, didn’t you immediately distinguish **signifying HUMAN** from **NOT-signifying HUMAN (`banana, sky, nothingness`)**?! If `"human"` meant simultaneously `"human AND not-human (`infinite chaos`)"`, speech collapses into silence (**"such a person is no better than a vegetable!"**, `1006a14`)!"*',
          layer3_deepMechanism:
            'Master **every structural detail of `Γ.3–4` (`1005a19–1009a5`)**:\n**(1) Exact Formulation of LNC (`Γ.3, 1005b19–20`):** Ontological & Logical (`strongest principle`): *"Impossible for the same thing at the same time (`hama`) to belong and not to belong to the same thing and in the same respect (`kata to auto`)."* (`Note careful temporal & respect qualifiers guarding real change over time!`)\n**(2) Ignorance of *Paideia* (`Education`, `Γ.4, 1006a6`):** Demanding *direct deductive proof* of LNC shows **"lack of education"** (`knowing what requires demonstration vs. what stands self-evident as foundation of all proof!`).\n**(3) The Elenctic Signification Proof (`Γ.4, 1006a18–1007b`):** Only ask the skeptic to **signify something definite** (`to himself or another`). Signifying **one definite essence (`"being-human"`)** forbids simultaneously signifying `"not-being-human"`; destroying definite essence reduces **all things to ONE mush (`"trireme = wall = human"`!)**, destroying **Substance (`Ousia`)** (`leaving zero real essences, purely endless accidents!`) and collapsing practical action (`if home = deep well, why doesn’t the denier walk casually off a cliff?!` — `1008b14`!).',
          layer4_dialecticalObjections:
            'Contemporary paraconsistent logicians (`Graham Priest`, dialetheism) push back shrewdly against `Γ.4`: *"Wait Aristotle—a dialetheist doesn’t say **ALL** statements are true (`Explosive Trivialism`: "human = trireme = cliff"!)! Just because one semantic paradox (`The Liar: ‘This sentence is false’`) proves both true and false doesn’t reduce humans to silent vegetables!"* Aristotelian defenders note sharply that **`Γ.4` explicitly protects *Aristotelian Substance / Essential Predication*** (`preventing contradictory identity collapse inside reality`), showing how **semantic speech requires asymmetric determinate exclusion**!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Direct Proof vs. Elenchus`):** NEVER write *"Aristotle proves LNC directly from higher prior premises in Book Gamma"*! State verbatim: **`Γ.4` strictly denies LNC admits *direct demonstration* (`apodeixis`, avoiding infinite regress/lack of *paideia*), executing instead *Refutative Proof by Elenchus* (`apodeixai elenktikōs`) demanding the opponent merely signify ONE definite thing!**',
          primarySource: 'Aristotle, Metaphysics Book Gamma (Γ), Chs. 3–4 (1005a19–1009a5)',
          recallAnchor: '**Book `Γ.3–4`:** **LNC** = most certain axiom (`belongs to Being qua Being`); cannot be *directly demonstrated* (lacks *paideia*), yet proven **Elenctically (`Γ.4`)** the moment anyone **signifies ONE definite word** (`else "human = trireme = vegetable"`!).',
        },
        {
          id: 'u3_c3',
          name: 'Book Γ.5–8: Refuting Protagoras & Heraclitus + Defending Law of Excluded Middle (LEM)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Book Γ.5–8 में Aristotle समझाते हैं कि Protagoras (’इंसान हर चीज़ का पैमाना है—बीमार को शहद कड़वा और स्वस्थ को मीठा है, तो दोनों सच हैं’) और Heraclitus जैसे विचारक LNC के जाल में क्यों फँसे? क्योंकि उन्होंने **Potentiality (*Dynamis*)** और **Actuality (*Energeia*)** को आपस में मिला दिया! एक चीज़ में एक समय पर दो विपरीत बातें *संभावना* के रूप में तो हो सकती हैं (जैसे पानी ठंडा और गर्म दोनों बन सकता है), पर *हकीकत* में एक साथ दोनों नहीं हो सकतीं।',
          simpleDeepHi:
            'Aristotle दिखाते हैं कि Protagoras का सापेक्षवाद खुद को काटता है (अगर हर राय सच है, तो यह राय भी सच होगी कि Protagoras गलत हैं!) और इंद्रिय-अनुभव हमेशा सच नहीं होता। आखिर में Γ.7 **Law of Excluded Middle (LEM)** (’P या not-P के बीच कोई तीसरी स्थिति नहीं’) और सच की मशहूर परिभाषा स्थापित करता है: ’जो है उसे है कहना, और जो नहीं है उसे नहीं कहना ही सच है।’',
          layer1_whatIsIt:
            'Having destroyed denial of LNC, Aristotle uses **Chapters 5–8 of Book Gamma (`Γ.5–8`)** to expose *why* honest thinkers (`Protagoras, Heraclitus, Democritus, Anaxagoras`) stumbled into denying LNC—attributing it to confusing **mere Potentiality (`dynamis`) with Actuality (`energeia`)**, conflating **perception (*aisthēsis*) with truth**, and fearing perpetual **sensory flux**! Turning to **`Γ.7–8`**, he anchors the companion axiom: **Law of Excluded Middle (`LEM`: no intermediate sits between affirming and denying one predicate of one subject)**, condemning both `"Everything is true"` AND `"Everything is false"` as self-refuting!',
          layer2_whyItMattersAndAnalogy:
            'Look at how smartly Aristotle diagnoses **Protagoras’s Relativism (`"Man is the measure of all things — whatever seems bitter to a sick tongue IS bitter, and simultaneously sweet to a healthy tongue!"`)** inside **`Γ.5–6`**: *(1)* **First error**: Notice your **sick tongue** vs. **healthy tongue** perceive *different aspects (`respects`)*, OR wait—doesn’t **each tongue agree** `"To a feverish mouth, honey *is* bitter"`; even Protagoras admits `"the sweet taste doesn’t change arbitrarily without cause!"` *(2)* **Sensible Flux Error (`Γ.5`)**: Seeing seeds **become** trees (`neither wholly "tree" nor wholly "not-tree"?`), Heracliteans yelled `"Things BOTH are and are not!"` Aristotle cuts cleanly right between both: **In *Potentiality (`dynamis`)*, a seed can harbor contrary possibilities (`capable of growing or rotting`), yet NEVER in full simultaneous *Actuality (`energeia`)*!**',
          layer3_deepMechanism:
            'Master **Aristotle’s four diagnostic takedowns (`Γ.5–8`)**:\n**(1) Confusing *Potentiality* and *Actuality* (`Γ.5, 1009a32`):** Real change never proves `P ∧ ¬P` actually holds at once—one subject holds *A actually* while holding *not-A potentially* (`resolving Parmenides & Anaxagoras cleanly!`).\n**(2) Relativism Self-Refutes & Collapses Sensation (`Γ.5–6`):** Notice *"All appearances are true"* makes **every perception identical to infallible perception**—yet **the same eye never says honey is sweet AND not-sweet simultaneously at the exact same instant**, AND wait: if **every belief is true (`including MY belief that Protagoras is FALSE!`)**, Protagoras refutes himself instantaneously!\n**(3) Law of Excluded Middle (`Γ.7, 1011b23`):** **"There cannot be an intermediate between contradictories (`metaxy antiphaseōs`)":** of one subject we must either *affirm* or *deny* one predicate (`defined truth simply: "To say of what IS that it IS NOT, or of what IS NOT that it IS, is false; while to say of what IS that it IS, and of what IS NOT that it IS NOT, is true"` — **Aristotle’s classic Correspondence Truth definition!**).\n**(4) `Γ.8` Closing Balance:** Defeating extreme Heraclitus (`"All changes"`) AND extreme Parmenides (`"Nothing moves"`) via **Unmoved Primary Mover foreshadowed (`"something exists eternally unmoved!"`, `1012b31`)**!',
          layer4_dialecticalObjections:
            'Notice Aristotle’s famous **Sea-Battle Paradox (`De Interpretatione Ch. 9`)** regarding **future contingents (`"Either there will be a sea-battle tomorrow or there won’t"`)**! Critics wonder whether strict **`LEM` (`Γ.7`)** threatens fatalist determinism (`"if true ALREADY today that battle happens tomorrow, freedom dies!"`). Later interpreters distinguish cleanly: holding **`(P ∨ ¬P)` necessarily true today** (`Either battle happens OR doesn’t`) does **not** force *individual future disjuncts (`P`)* to be fixed irrevocably before free choice unfolds!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Check (`Γ.7 Correspondence Truth`):** Memorize Aristotle’s immortal clean definition of **Truth** sitting right inside **`Book Γ.7 (1011b25)`** alongside **LEM**: **"To say of what IS that it IS, and of what IS NOT that it IS NOT, is TRUE"** (`grounding correspondence semantics inside ontology!`)—plus **Potentiality (`dynamis`) vs. Actuality (`energeia`)** curing Heraclitean flux!',
          primarySource: 'Aristotle, Metaphysics Book Gamma (Γ), Chs. 5–8 (1009a6–1012b31)',
          recallAnchor: '**Book `Γ.5–8`:** Contraries coexist strictly in **Potentiality (`dynamis`)**, never **Actuality (`energeia`)**; Protagoras self-refutes; **`Γ.7` LEM + Truth Definition** (`"Say of what is that it is"`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Book Γ.2 Pros Hen ("Focal Meaning") Solution Rescuing Unified First Philosophy',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Gamma (Γ), Chs. 1–2 (1003a21–1005a18)',
          premises: [
            'P1 (Failure of Single Genus): "Being" (*to on*) cannot form a unified Aristotelian genus (`like Animal`), because every specific difference (`"rational"`) already IS—forcing absurd repetition of the genus onto its own differentiator.',
            'P2 (Risk of Scattered Ambiguity): If "Being" shattered into sheer accidental homonymy (`like financial bank vs. riverbank`), no single Science of Being *qua* Being could exist.',
            'P3 (Pros Hen Focal Unity — "Healthy" Analogy): Just as healthy exercise, healthy salads, and healthy complexions all bear diverse relations **pointing focally toward ONE core bodily health**, qualities, quantities, and relations are called "beings" strictly as modifications, relations, or processes centered on **Substance (*Ousia*)**.',
          ],
          bridgeRule:
            'Entities unified by focal reference toward one primary originating principle (*pros hen*) legitimately constitute the proper object of a single foundational science.',
          conclusion:
            'Therefore, First Philosophy exists coherently as ONE unified science investigating **Being *qua* Being**—centered primarily upon **Substance (*Ousia*)**, universal axioms (`LNC`), and opposites (`One/Many`, `Same/Other`).',
          classicObjection:
            'Scotist/Univocalist logicians maintain deductive syllogisms bridging sensible bodies and divine reality require one flat univocal common concept of Being rather than focal analogy.',
          counterReply:
            'Aristotelians maintain **pros hen** ordering avoids flattening Substance and fleeting Qualities into fake parity while remaining strictly determinate enough for causal scientific grounding.',
          simpleSummaryHi:
            'Book `Γ.2` में Aristotle मानते हैं कि **"Being" (*to on*)** कोई एक सीधा biological genus (`जैसे Animal`) नहीं हो सकता, वरना हर फर्क खुद Being से अलग कुछ नहीं रह पाएगा; लेकिन अगर Being के अलग-अलग मतलब सिर्फ संयोग (`riverbank vs. cash bank`) हों तो Metaphysics नाम का एक विज्ञान भी नहीं बन पाएगा। इसका रास्ता वे **Pros Hen ("Focal Meaning")** से निकालते हैं: जैसे `"healthy"` दवा, खाने और चेहरे पर अलग-अलग तरीके से लगते हुए भी सब **एक मुख्य Health** की तरफ इशारा करते हैं, वैसे ही सारे qualities और quantities मुख्य **Substance (*Ousia*)** से जुड़कर Being कहलाते हैं। Scotist आलोचकों के एकसमान univocal concept की माँग के जवाब में Aristotelians कहते हैं कि *pros hen* फर्क को मिटाए बिना एक सटीक और पक्का वैज्ञानिक ढाँचा देता है।',
        },
        {
          id: 'u3_a2',
          title: 'Book Γ.4 Elenctic Proof of the Law of Non-Contradiction (`Signification Trap`)',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Gamma (Γ), Ch. 4 (1006a11–1008b31)',
          premises: [
            'P1 (Impossible Direct Demonstration): Proving the foundational axiom (`LNC`: `~(P ∧ ¬P)`) directly via deductive premises begs the question or launches an infinite regress; requiring direct demonstration displays lack of intellectual training (*paideia*).',
            'P2 (Minimal Speech Challenge — Elenchus): An opponent denying LNC need not assert anything positive—merely utter **one definite meaningful word** (`e.g., "Human"` signifying *"two-footed animal"*).',
            'P3 (Determinate Exclusion): Signifying *"two-footed animal"* inherently separates that definite essence from *"not-two-footed-animal"*; if every term signified both itself and infinite negations simultaneously, language collapses (`"human = trireme = wall"`, turning the speaker "no better than a vegetable").',
          ],
          bridgeRule:
            'Even denying LNC requires uttering words with bounded determinate sense (`refuting absolute contradiction pragmatically and semantically inside the denier’s own utterance`).',
          conclusion:
            'Therefore, the **Law of Non-Contradiction** stands unshakeably verified **by elenchus** as the most certain foundational principle of all Being and coherent speech.',
          classicObjection:
            'Modern **dialetheists** (`Graham Priest`) argue rejecting *Explosion* keeps `"human"` determinate even while permitting isolated semantic contradictions (`The Liar Paradox`) cleanly.',
          counterReply:
            'Aristotelians emphasize **`Γ.4` specifically locks down determinate *Substance / Essential predicates*** inside ontology (`preventing contradictory identity collapse of concrete things and practical choices`) rather than artificial pure semantic strings.',
          simpleSummaryHi:
            'Book `Γ.4` में Aristotle बताते हैं कि **Law of Non-Contradiction (`LNC`: `¬(P ∧ ¬P)`)** को किसी ऊँचे premise से सीधे prove करना circular होगा, इसलिए वे **Elenchus** (सामने वाले की बात से उसी को घेरना) अपनाते हैं। इसमें LNC को न मानने वाले को बस **एक पक्का अर्थ वाला शब्द** (`जैसे "human"`) बोलने को कहा जाता है—जिसका मतलब `"two-footed animal"` अपने आप `"not-two-footed-animal"` को बाहर कर देता है, वरना बात का कोई मतलब ही नहीं बचेगा। आधुनिक **dialetheists** (`Graham Priest`) कहते हैं कि Explosion नियम हटा देने पर कुछ विरोधाभासों में भी शब्द अर्थपूर्ण रह सकते हैं, जिस पर Aristotelians का जवाब है कि `Γ.4` खास तौर पर ontology में **Substance / Essential predicates** को पक्का लॉक करता है ताकि चीज़ों की पहचान न घुले।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Being *qua* Being (`To On hē On`)',
          transliteration: 'To on hē on',
          tradition: 'Aristotelian First Philosophy (Metaphysics Γ.1)',
          literalMeaning: 'Investigating entities simply insofar as they ARE.',
          technicalMeaning: 'Universal ontological standpoint distinguishing Metaphysics from specialized sciences (`physics, math`): abstracts from particular motion/quantity to ask what belongs to all existence fundamentally (`centering on Ousia`).',
          simpleMeaningHi:
            '**Being *qua* Being (`To On hē On`)** वह सबसे बड़ा नजरिया है जो physics या geometry जैसे खास विषयों से अलग हटकर हर चीज़ को सिर्फ इस बात पर देखता है कि वह *अस्तित्व में है*—जिसका केंद्र **Ousia** है।',
          contrastTerm: 'Special Sciences (`Physics, Biology, Geometry`)',
          sourceAnchor: 'Metaphysics Book Γ, Ch. 1 (1003a21–32)',
        },
        {
          term: 'Pros Hen Homonymy (`Focal Meaning`)',
          transliteration: 'Pros hen legomenon',
          tradition: 'Aristotelian Semantics & Ontology (Γ.2)',
          literalMeaning: 'Called by one term in diverse ways pointing toward ONE focal core.',
          technicalMeaning: 'Semantic bridge between flat univocity and sheer chance ambiguity (`illustrated by "Healthy"`): qualities and relations count as "Beings" strictly in reference to primary **Substance (`Ousia`)**.',
          simpleMeaningHi:
            '**Pros Hen Homonymy (`Focal Meaning`)** एक जैसा शब्द कई तरीकों से बोलते हुए भी उन सबको एक केंद्र से जोड़ने का तरीका है (`जैसे "Healthy"`), जिससे हर quality और relation बिना एकसमान genus बने सीधे **Substance (`Ousia`)** से जुड़ता है।',
          contrastTerm: 'Univocal Genus / Pure Chance Equivocation',
          sourceAnchor: 'Metaphysics Book Γ, Ch. 2 (1003a33–b19)',
        },
        {
          term: 'Elenctic Demonstration (`LNC Defence`)',
          transliteration: 'Apodeixai elenktikōs',
          tradition: 'Aristotelian Logic & Metaphysics (Γ.4)',
          literalMeaning: 'Refutative proof turning opponent’s own meaningful word against denial.',
          technicalMeaning: 'Because foundational axioms (`LNC`) cannot be deduced from higher premises without circularity, Aristotle proves LNC negatively: demanding the skeptic signify ONE definite word instantly presupposes non-contradictory essence.',
          simpleMeaningHi:
            '**Elenctic Demonstration (`LNC Defence`)** बुनियादी नियम **LNC** को सीधे किसी ऊँचे तर्क से सिद्ध करने के बजाय विरोधी को सिर्फ एक पक्का अर्थ वाला शब्द बोलने के लिए कहकर उसी की बात से उसे खारिज करने का तरीका है।',
          contrastTerm: 'Direct Deductive Apodeixis',
          sourceAnchor: 'Metaphysics Book Γ, Ch. 4 (1006a11–b34)',
        },
        {
          term: 'Correspondence Truth & LEM (`Γ.7`)',
          transliteration: 'Antiphasis / Alēthes',
          tradition: 'Aristotelian Semantics & Logic (Metaphysics Γ.7)',
          literalMeaning: 'No middle between affirmation and denial; truth matches reality.',
          technicalMeaning: 'Law of Excluded Middle forbids intermediate truth-values between affirming and denying `P` of `S`, grounded in Aristotle’s truth formula (`"To say of what IS that it IS"`).',
          simpleMeaningHi:
            '**Correspondence Truth & LEM (`Γ.7`)** कहता है कि जो *है* उसे *है* कहना सच है, और किसी बात के मानने और न मानने के बीच कोई तीसरा रास्ता (**Law of Excluded Middle**) नहीं होता—जो Protagoras के हर बात को सच मानने वाले relativism के उलट है।',
          contrastTerm: 'Protagorean Relativist Truth-Pluralism',
          sourceAnchor: 'Metaphysics Book Γ, Ch. 7 (1011b23–28)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: SUBSTANCE (BOOKS ZETA Z & ETA H — BOSTOCK CLARENDON PRESS)
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Substance',
      whatThisUnitCovers:
        'Dissects **Aristotle’s** deep ontological masterpiece on primary reality—**Substance (*Ousia*)**, **Essence**, the **Rejection of Platonic Universals (`Z.13`)**, **Form as Cause of Unity (`Z.17`)**, and **Hylomorphic Actuality (*Dynamis–Energeia* in `Eta`)**—via **Books Zeta (`Z`) and Eta (`H`)** (`David Bostock 1994 trans. & comm., Clarendon Press`).',
      simpleIntro:
        'Point to a wooden chair, a living cat, or a golden ring, and ask what makes it fundamentally real—an ousia, or primary substance. Is it the raw stuff (wood, flesh, gold), the organizing structure, or some Platonic blueprint floating in heaven? In Book Zeta, Aristotle strips away raw matter in a famous thought experiment, showing that bare stuff with no shape cannot stand on its own as a definite this. Instead, form—the dynamic structure organizing parts into a unified whole, like how arranging B and A makes the syllable BA—takes center stage. Book Eta then ties everything together: matter is potentiality waiting to be shaped, and form is the living actuality that makes them seamlessly one.',
      simpleIntroHi:
        'किसी लकड़ी की कुर्सी, एक ज़िंदा बिल्ली या सोने की अंगूठी की ओर इशारा करके पूछिए कि इसे असली चीज़—यानी **Ousia** (Primary Substance)—क्या बनाता है? क्या यह सिर्फ कच्चा माल (लकड़ी, मांस, सोना) है, इसकी बनावट (*Form*), या स्वर्ग में तैरता Plato का कोई अदृश्य मॉडल? Book Zeta में Aristotle एक प्रसिद्ध प्रयोग से कच्चे माल की परतें छीलकर दिखाते हैं कि बिना किसी रूप वाला कोरा पदार्थ खुद खड़ा नहीं हो सकता। इसके बजाय **Form**—जैसे ’B’ और ’A’ अक्षरों को जोड़कर **’BA’** शब्दांश बनाने वाला ढाँचा—असली केंद्र बनकर उभरता है। अंत में Book Eta पदार्थ को **Potentiality** और रूप को **Actuality** बताकर दोनों को एक कर देती है।',
      readingGuides: [
        {
          citation: 'Aristotle, Metaphysics Books Zeta and Eta (All chapters, trans. David Bostock)',
          simpleTakeaway:
            'Aristotle tackles the hardest puzzle in metaphysics: what makes an individual thing fundamentally real? If you mentally peel away every property of a bronze statue until only featureless stuff remains, nothing recognizable is left. Nor can general labels floating apart from individuals do the job. Instead, a thing’s living structure (form) unites its raw material into one coherent, active whole.',
          deepInsight:
            'In Books Z and H, Aristotle evaluates four candidates for ousia—essence, universal, genus, and substratum—rejecting bare matter (Z.3) and separated Platonic universals (Z.13). In Z.17, form emerges as the unifying structural cause (exemplified by the syllable BA over letters B and A). Book H resolves the unity of matter and form by equating them with dynamis (potentiality) and energeia (actuality).',
          simpleTakeawayHi:
            'Aristotle **Metaphysics** की सबसे कठिन पहेली पर आते हैं: किसी अकेली चीज़ को सचमुच वास्तविक क्या बनाता है? अगर आप मन ही मन किसी कांसे की मूर्ति के सारे गुण—आकार, रंग, वज़न—हटा दें, तो बचा हुआ कोरा पदार्थ कोई पहचानने लायक चीज़ नहीं रहता। न ही चीज़ों से अलग तैरते हुए सामान्य शब्द यह काम कर सकते हैं। बल्कि किसी वस्तु की जीवंत संरचना (**Form**) ही उसके कच्चे माल को एक सक्रिय इकाई में बाँधती है।',
          deepInsightHi:
            'Books Z और H में Aristotle **ousia** के चार दावेदारों—*essence*, *universal*, *genus*, और *substratum*—को परखते हैं, और कोरे पदार्थ (Z.3) तथा अलग Platonic universals (Z.13) को खारिज करते हैं। Z.17 में **Form** एक जोड़ने वाले ढाँचागत कारण के रूप में उभरता है (जैसे B और A से बना शब्दांश ’BA’), और Book H पदार्थ-रूप को **dynamis** (संभाव्यता) व **energeia** (वास्तविकता) मानकर उनकी एकता सुलझाता है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Book Zeta (Z.1–Z.6): Priority of Ousia, Four Candidates & Stripping Bare Matter (`Z.3`)',
          tier: 'Basic',
          simpleBasicsHi:
            'Book Zeta की शुरुआत ही इस महा-सवाल से होती है: ’सत्ता (*Being*) क्या है?’—यानी **Ousia (Substance)** क्या है? Aristotle पहले इसकी तीन प्रधानताएँ दिखाते हैं: परिभाषा, ज्ञान और समय/अस्तित्व में *Ousia* सबसे पहले आती है। फिर `Z.3` में वे **Stripping Test** करते हैं: अगर किसी मूर्ति की लंबाई, रंग, वज़न और आकार सब कुछ छील दिया जाए, तो जो कोरा पदार्थ (**Bare Matter**) बचेगा वह कोई निश्चित ’यह’ (**Tode ti**) नहीं रह जाएगा—इसलिए वह मुख्य *Ousia* नहीं हो सकता।',
          simpleDeepHi:
            'Aristotle *Ousia* के चार उम्मीदवारों (*Essence, Universal, Genus, Substratum*) में से कोरे आधार को हटाकर **Essence (*To ti ēn einai*)** की ओर मुड़ते हैं। और `Z.6` में वे साबित करते हैं कि कम से कम प्राथमिक सत्ताओं के मामले में कोई चीज़ और उसका *Essence* दो अलग वस्तुएँ नहीं हो सकतीं—वरना Plato के विचारों की तरह अनंत दूरी पैदा हो जाएगी।',
          layer1_whatIsIt:
            'Opening **Book Zeta (`Z.1, 1028b2`)** with his monumental declaration—*"Indeed, the question asked of old and now and always—What is Being?—is simply the question: **What is Substance (*Ousia*)?**"*—Aristotle narrows down the focus of **`Γ.2` (*pros hen*)** sharply! Testing the **four classic candidates for Ousia (`Z.3`)**—**(1) Essence (*to ti ēn einai*)**, **(2) Universal (*katholou*)**, **(3) Genus**, and **(4) Substratum (*hypokeimenon*)**—Aristotle runs a ruthless thought-experiment in **`Z.3` ("Stripping Away")** proving why raw featureless **Matter (*Prime Matter*) CANNOT be primary Substance** (`failing Separability chōriston and Thisness tode ti!`)!',
          layer2_whyItMattersAndAnalogy:
            'Imagine peeling an onion or stripping every descriptive feature off a bronze sphere (`Z.3, 1029a10–27`): First strip length, height, depth (`quantities`); then strip color, weight, hardness (`qualities`); then strip its very sphere-shape (`Form`)! What sits left at the bottom once EVERY attribute and boundary disappears?! **Featureless indeterminate mush (`"Prime Matter"` — neither this kind nor that shape, unidentifiable without Form!)**! In *Categories*, Aristotle praised concrete particulars like Socrates as primary "subjects" (`hypokeimena`); here in **`Metaphysics Z.3`**, probing *inside* composites (`Form + Matter`) reveals that **Matter by itself isn’t a determinate “This Something” (*tode ti*)**, eliminating bare substratum in favor of **Essence & Form (`Z.4–6, 17`)**!',
          layer3_deepMechanism:
            'Trace **Zeta Chapters 1–6 (`Bostock 1994 Clarendon`)**:\n**(1) Triple Priority of Substance (`Z.1, 1028a31`):** Substance stands primary in **Definition (`logos` — defining `"snub"` or `"green"` mentions nose/body!)**, **Knowledge** (`knowing *what* a thing IS beats merely knowing size`), and **Time / Independent Existence** (`no walking exists without a walker!`).\n**(2) Four `Z.3` Candidates:** Substratum (*hypokeimenon* = splits into Matter, Form, Composite!), Essence (*to ti ēn einai*), Universal (*katholou*), Genus.\n**(3) `Z.3` Matter Elimination:** Bare substratum holds *neither* **Separability (`chōriston` independent boundary)** *nor* **Thisness (`tode ti`)** ⇒ Form & Composite outrank raw Matter!\n**(4) `Z.4–6` Essence (*To Ti Ēn Einai* — "What it was to be"):** True Essence belongs strictly to **Substances (`species-forms`)**—not accidental combos like `"pale man"` (`Z.4`); in **`Z.6`**, Aristotle proves **every primary substance IS identical with its own Essence** (`preventing infinite Platonic separation regresses where Socrates floats apart from Humanity!`).',
          layer4_dialecticalObjections:
            'Scholar **David Bostock (1994)** probes **`Z.3`’s famous Stripping Test**: *Wait—does stripping ALL features off bronze really prove Aristotle literally believed in ghostly **featureless "Prime Matter"** hiding underneath copper, OR is it purely a *reductio ad absurdum* showing naive substratum thinking fails (`making ordinary stuff like earth/water/fire fundamental`)?* Both readings clarify **why Aristotle emphatically rejects passive featureless Matter as primary *ousia***!',
          layer5_expertFrontierAndTrap:
            '**Categories vs. Metaphysics Trap (`Hypokeimenon`):** Notice the dramatic deepening between **`Categories Ch. 5`** (`where composite "Socrates" was unanalyzed basic primary substance because "Socrates" isn’t said-of/in anything`) and **`Metaphysics Z.3–Z.17`** (`where peeling Socrates apart into Matter + Form exposes **Form/Essence** as the *true inner primary cause of Socrates’s being*!`).',
          primarySource: 'Aristotle, Metaphysics Book Zeta (Z), Chs. 1–6 (David Bostock trans. & comm., Clarendon Press 1994)',
          recallAnchor: '**Book `Z.1–6`:** **Ousia** = primary in *Definition, Knowledge, Existence*; **`Z.3` Stripping Test** eliminates **bare Matter** (lacks *tode ti* & separability); **`Z.6`** unites **Primary Substance = Essence**.',
        },
        {
          id: 'u4_c2',
          name: 'Book Z.13 & Z.17: Refuting Platonic Universals & Unveiling Form as Cause (`"BA"` Syllable)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '`Z.13` में Aristotle Plato पर सबसे बड़ा वार करते हैं: ’कोई भी **Universal (*Katholou*)** कभी Substance नहीं हो सकता!’ क्योंकि *Ousia* किसी एक खास चीज़ की अपनी निजी पहचान (*idion*) होती है—एक ही चीज़ दस अलग-अलग इंसानों का मुख्य सार एक साथ नहीं बन सकती। फिर `Z.17` में वे पूछते हैं कि जब **’B’** और **’A’** अक्षर मिलकर शब्दांश **’BA’** बनाते हैं, तो ’BA’ सिर्फ ’B’ और ’A’ का ढेर नहीं है—इसमें एक जोड़ने वाली व्यवस्था यानी **Form** है!',
          simpleDeepHi:
            'ध्यान रहे कि वह जोड़ने वाला *Form* कोई तीसरा अक्षर या टुकड़ा नहीं है (वरना उसे जोड़ने के लिए एक और चीज़ चाहिए होगी!), बल्कि वह पदार्थ को एक संगठित इकाई बनाने वाला **Cause of Being** है। यहाँ से विद्वानों के बीच यह मशहूर बहस भी जन्म लेती है कि *Z.13* और *Z.17* के बाद Aristotle का *Form* हर व्यक्ति का अलग (*individual form*) है या प्रजाति-स्तर पर साझा (*universal form*)।',
          layer1_whatIsIt:
            'In **Zeta 13 (`1038b8`)**, Aristotle drops a seismic philosophical bombshell against Plato: **"No universal (*katholou*) can be Substance (*Ousia*)!"**—because a substance is **peculiar (`idion`) to its own thing** (`your *ousia* can’t belong identically across ten people simultaneously!`) and designates a definite **"this" (*tode ti*)** rather than a mere shared qualification (**"such"** / *poionde*)! Then pivoting constructively in **Zeta 17 (`1041a–b`)**, Aristotle transforms the entire quest cleanly: ask **"WHY is this pile of bricks a HOUSE, or why are letters B + A the syllable `BA`?"**—proving **Substance is the unifying Formal Cause (`Eidos`) organizing raw material parts into one structured whole!**',
          layer2_whyItMattersAndAnalogy:
            'Look at **Aristotle’s brilliant `Z.17` syllable puzzle (`1041b11–33`)**: Take the syllable **`"BA"`**. Wait—if you burn `"BA"` down into scattered separate pieces, you get strictly the letter **`"B"`** and the letter **`"A"`** (`just like shattering a wooden table leaves pile-of-planks`). So clearly **`"BA"` IS NOT just `{B, A}` piled loose in a bucket!** Now wait: suppose you add `"Order/Structure"` (`Plato-style`) as a **third brick** sitting next to B and A (`{B, A, Order}`)! **Oops (`Aristotle laughs!`)**: wouldn’t you instantly need a *fourth* glue sticking `B, A, and Order` together into infinite regress?! Therefore, **Form (`Eidos / Primary Substance`) IS NOT an extra material part sitting alongside flesh or letters—it is the organizing functional Principle (`"Cause of Being"`) configuring elements into unified living wholes (`human, house, syllable`)!**',
          layer3_deepMechanism:
            'Master **both giant arguments in `Z.13` and `Z.17` (`Bostock 1994`)**:\n**(1) Four Arguments Against Universals as Substance (`Z.13, 1038b–1039a`):**\n  - *(a) Peculiarity (`Idion`):* What is *essentially mine (`ousia`)* cannot simultaneously sit identically as essence inside ten distinct animals (`else Socrates = Plato`!).\n  - *(b) Subject Condition:* Substance isn’t said of an underlying subject, whereas Universals *by definition* (`"that which naturally belongs to many"`) predicate of subjects.\n  - *(c) `"This"` vs. `"Such"`:* Substance is a concrete determinate **`tode ti` ("this")**, whereas universals designate **`poionde` ("such-a-kind")**.\n  - *(d) Actual Substances Can’t Consist of Actual Substances:* Infinite regress if `"Animal"` + `"Two-footed"` were each separate actual substances nested inside Socrates!\n**(2) `Z.17` Reframing Substance as *Cause (`Archē`)*:** Asking `"Why is a man a man?"` is empty; true inquiry asks **"WHY do these flesh-and-bones (`Matter`) constitute a living human (`Form`)?"** Answer: **The Soul/Form (`Formal + Final Essence`)!**',
          layer4_dialecticalObjections:
            'Wait—look at the **FAMOUS ARISTOTELIAN PARADOX (`David Bostock 1994 commentary`!)** pitting **`Z.13` (`No Universal is Substance!`)** directly against **`Z.4–11` (`Knowledge/Definition grasps Universal Species-Form!`)**: *If **Form** (`"Human Soul"`) makes Socrates a human and **Form** is **Substance (`Z.17`)**, yet **Knowledge (`Book B Aporia 8`) only grasps Universals**, isn’t Aristotle trapped in sheer contradiction?!* Scholars split classically between **(i) *Frede & Patzig* (`Individual Forms`: Socrates holds *his own* numerically distinct individual soul-form `tode ti`, NOT one shared universal!)** versus **(ii) *Woods / Bostock* (`Species-Form as "non-universally shared across separate things" or Aristotle confronting an unresolved aporia over individual vs. general form!`)**.',
          layer5_expertFrontierAndTrap:
            '**M.A. Scholarship Centerpiece (`Z.13 ↔ Z.17` Tension):** Always analyze **David Bostock’s (1994)** exact spotlight on the **`Z.13` vs. `Z.17` tension** (`"If primary Ousia = Form (`Z.17`) yet no Universal = Ousia (`Z.13`), is Aristotelian Form itself Individual or Universal?"`)—demonstrating elite command of `Metaphysics`!',
          primarySource: 'Aristotle, Metaphysics Book Z, Chs. 13 & 17 (Bostock 1994 Clarendon Press)',
          recallAnchor: '**`Z.13 & Z.17`:** **`Z.13`** refutes Plato (`No universal is Ousia — must be *idion* & *tode ti*`); **`Z.17`** defines Form via syllable **`"BA"`** (`organizing Cause of Being`, NOT extra heap part!) → triggers the *Individual vs. Universal Form* crux.',
        },
        {
          id: 'u4_c3',
          name: 'Book Eta (H.1–H.6): Hylomorphic Synthesis & Resolving Matter–Form Unity (Dynamis–Energeia)',
          tier: 'Expert',
          simpleBasicsHi:
            'Book Eta (`H.1–6`) में Aristotle **Matter (*Hylē*)**, **Form (*Eidos*)** और उनके जोड़ (**Composite / Synolon**) को स्पष्ट करते हैं। वे बताते हैं कि दरवाज़े की चौखट के ऊपर लगने वाली लकड़ी और नीचे की देहली (*threshold*) में लकड़ी तो एक जैसी है, पर उनका स्थान और कार्य (*Form*) उन्हें अलग चीज़ बनाता है। लेकिन सबसे बड़ा सवाल यह था कि शरीर और आत्मा, या पदार्थ और रूप को आपस में चिपकाने वाला गोंद क्या है?',
          simpleDeepHi:
            'Book `H.6` इस पूरी उलझन को एक ही झटके में खत्म कर देता है: पदार्थ और रूप दो अलग चीज़ें हैं ही नहीं जिन्हें किसी बाहर के गोंद से चिपकाया जाए! **Proximate Matter** वही चीज़ **Potentiality (*Dynamis*)** में है, और **Form** वही चीज़ **Actuality (*Energeia*)** में है—जैसे अनगढ़ा कांसा और बना हुआ गोला असल में एक ही वास्तविकता के संभावित और पूर्ण रूप हैं। यही Aristotle का **Hylomorphism** है।',
          layer1_whatIsIt:
            'Rounding out the physical-substance inquiry in **Book Eta (`H`, Chs. 1–6)** (`Bostock 1994`), Aristotle tackles concrete **sensible substances** directly—classifying **Matter (*hylē*), Form (*eidos*), and Composite (*synolon*)** (`H.1`), explaining how distinct qualities (`threshold position, bound ice, evening hour`) emerge when **Form acts as organizing Actualization upon Matter (`H.2`)**, before delivering his dazzling resolution to the unity of composite things AND definitions in **`H.6` (`1045a–b`)**: **Matter is simply *Potentiality (`dynamis`)* and Form is the *Actuality (`energeia`)* of that exact same thing—so asking "what glues Matter to Form?" vanishes cleanly (`"they are ONE thing potentially and actually!"`)**!',
          layer2_whyItMattersAndAnalogy:
            'Look at why Plato and modern dualists get hopelessly tangled asking *"What mystical supernatural glue binds Socrates’s physical Body (`Matter`) onto his rational Soul (`Form`), OR binds `"Animal"` onto `"Two-Footed"` inside a definition?!"* As **Aristotle (`H.6, 1045b17–21`)** smiles, **two separate static bricks need cement (`or infinite glue!`), whereas *a lump of raw bronze* (`Potential Sphere` = *Dynamis*) and *the actual spherical statue* (`Actualized Bronze` = *Energeia*) are NOT two alien objects needing third-party cement!** The bronze **is potentially the sphere**, and the round shape **is the actualized state of that exact bronze**! **Ultimate Matter and Form are ONE and the SAME reality viewed sequentially as Possibility (`Dynamis`) and Realization (`Energeia`)!**',
          layer3_deepMechanism:
            'Master **Book Eta’s (`H.1–6`) crucial upgrades (`Bostock 1994`)**:\n**(1) Rehabilitating Matter Respectfully (`H.1–2, 4`):** While `Z.3` proved bare Prime Matter isn’t *primary ousia*, `H.1` recognizes sensible Matter as genuine **Substance *in potentiality*** (`capable of becoming "this"`), distinguishing **Proximate Matter (`bronze` / living bodily tissues for human)** from remote Prime Elements (`H.4`).\n**(2) Differentiae as Diverse *Actualities* (`H.2`):** Just as Democritus spotted physical shapes/arrangements, real household realities differ by functional **Actuality (*energeia*)** (`a wooden beam acts as a **Threshold** *strictly by sitting at the door base* vs. a **Lintel** sitting overhead!` — notice **Function/Final position** replaces dead static geometry!).\n**(3) `H.6` Unity Triumph (`1045a7–b23`):** Solves *simultaneously* the **Unity of Definition (`Genus + Differentia`)** AND **Unity of Hylomorphic Composites (`Body + Soul / Bronze + Shape`)**: Genus (`Animal`) functions as **determinable Matter (*dynamis*)**, while final Differentia (`Rational / Bipedal`) functions as determining **Form (*energeia*)**—**requiring zero Platonic participation or third glue!**',
          layer4_dialecticalObjections:
            'Even **David Bostock (`1994, Commentary on H.6`)** asks critically: *"Wait—is identifying bronze *potentially* as sphere really enough to solve **living human** unity (`when dead human corpses still hold identical flesh-matter while losing living Soul-form completely`!)?"* Because **Aristotle’s *De Anima* / `Z.10–11`** confirms dead hand-flesh is only **"homonymously" flesh (`losing living functional capacity`)**, critics debate whether living biological Matter strictly maintains continuous identity independently of Form (`making H.6’s neat bronze analogy slightly smoother on static artifacts than dynamic organisms`)!',
          layer5_expertFrontierAndTrap:
            '**Capstone Distinction Trap (`Book Eta H.6`):** Always preserve the **exact asymmetry** inside `H.6`: Aristotle solves **hylomorphic unity** by mapping **Proximate Matter ↔ Potentiality (*Dynamis*)** and **Form ↔ Actuality (*Energeia*)** (`NOT treating Form and Matter as equal flat horizontal blocks requiring external glue`!)—while noting **Bostock’s subtle organism-vs.-artifact caution**!',
          primarySource: 'Aristotle, Metaphysics Book Eta (H), Chs. 1–6 (David Bostock 1994 Clarendon Press)',
          recallAnchor: '**Book `H.1–6`:** **Proximate Matter** = **Potentiality (`Dynamis`)**; **Form** = **Actuality (`Energeia`)** (`Threshold vs. Lintel`); **`H.6`** dissolves Matter–Form glue paradox cleanly (`one reality potentially & actually`!).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Book Z.13 Argument Proving No Universal Can Be Primary Substance',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Zeta (Z), Ch. 13 (1038b8–1039a23, Bostock 1994)',
          premises: [
            'P1 (Uniqueness of Essence — *Idion*): The primary substance (*ousia*) of a thing is peculiar to that thing alone (`not belonging identically inside numerically separate individuals`).',
            'P2 (Definition of Universal — *Katholou*): By definition, a **Universal** is what naturally belongs equally across many concrete particulars (`e.g. Animal shared by horse and human`).',
            'P3 (`Tode Ti` vs. `Poionde`): Primary substance designates a concrete, determinate individual **"this" (*tode ti*)** (`not said of another underlying subject`), whereas universals signify common qualitative kinds (**"such" / *poionde***) predicated of underlying subjects.',
          ],
          bridgeRule:
            'No entity whose essential nature consists in shared multi-subject predication (*"such"*) can satisfy the non-shared individuality (*idion* & *tode ti*) constitutive of primary *ousia*.',
          conclusion:
            'Therefore, **no Universal (`neither Platonic separate Forms nor shared common predicates`) can be Primary Substance (*Ousia*)**.',
          classicObjection:
            'As **David Bostock (1994)** highlights, **Z.13** appears to clash with **Z.4–11 & Book B (`Aporia 8`)**: if knowledge strictly requires **universals** while `Z.17` crowns **Form** as *ousia*, isn’t Form forced to be either unknowable particular OR banned universal?',
          counterReply:
            'Leading Aristotelians resolve via **Individual Forms (`Frede–Patzig`: Socrates’s own numerically distinct *tode ti* form-instance)** OR distinguishing **substance *of* a thing (`causal form shared specifically, not numerically as one Platonic thing`)** from separated Platonic Universals.',
          simpleSummaryHi:
            'Book `Z.13` में Aristotle साबित करते हैं कि कोई भी **Universal (*katholou*)** असली **Primary Substance (*Ousia*)** नहीं बन सकता, क्योंकि किसी चीज़ का *ousia* सिर्फ उसी का अपना खास (**idion**) होता है जबकि Universal स्वभाव से कई चीज़ों में एक साथ रहता है। इसके अलावा Primary Substance एक तयशुदा ठोस **"this" (*tode ti*)** होता है, न कि आम तरह का **"such" (*poionde*)**। **David Bostock (1994)** दिखाते हैं कि यह बात `Z.4–11` और `Book B` के *Aporia 8* (`जहाँ ज्ञान universals माँगता है`) से टकराती दिखती है, जिसे विद्वान **Individual Forms (`Frede–Patzig`: हर व्यक्ति का अपना *tode ti* form-instance)** या दोनों पहलुओं के फर्क से सुलझाते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Book Eta Ch. 6 Hylomorphic Solution to Matter–Form & Definitional Unity',
          proponent: 'Aristotle',
          sourceWork: 'Metaphysics Book Eta (H), Ch. 6 (1045a7–b23, Bostock 1994)',
          premises: [
            'P1 (Infinite Glue Regress): Treating **Matter (`bronze / Genus`)** and **Form (`sphere-shape / Differentia`)** as two distinct self-standing things demands an arbitrary third linking relation ("Participation / Bond"), triggering infinite regress.',
            'P2 (Modal Identity Across State): Proximate Matter (`shaped malleable bronze`) exists strictly as **Potentiality (*dynamis*)** relative to the completed composite, whereas **Form** constitutes the realized **Actuality (*energeia*)** of that exact same material capacity.',
            'P3 (No External Bond Needed): Potentiality and its corresponding Actuality are one single reality viewed across two phases rather than separate side-by-side objects.',
          ],
          bridgeRule:
            'Whatever relates as proximate potential determinable (*dynamis*) to its proper actualizing determination (*energeia*) forms an intrinsic unity needing zero external third-party bond.',
          conclusion:
            'Therefore, **Book `H.6`** dissolves *both* the unity of concrete composites (`bronze sphere`) and the unity of definitions (`Genus + Differentia`) without Platonic Forms.',
          classicObjection:
            'David Bostock notes the bronze analogy glides smoothly over artifacts, whereas living **biological proximate matter (`flesh/bones`)** ceases functioning (`turning merely homonymous`) once Form (`Soul`) departs at death.',
          counterReply:
            'Aristotle still treats **living functional bodily tissues (`organic potentiality`)** as unified directly by **Soul-Actuality (`De Anima`)**—preserving non-reductive biological holism while replacing static Platonic glue.',
          simpleSummaryHi:
            'Book `Eta Ch. 6 (H.6)` में Aristotle इस पुरानी पहेली को सुलझाते हैं कि **Matter (`bronze / Genus`)** और **Form (`sphere-shape / Differentia`)** आपस में कैसे चिपकते हैं—क्योंकि अगर उन्हें दो अलग टुकड़े मानें तो उन्हें जोड़ने के लिए एक और अनंत गोंद चाहिए होगी। वे बताते हैं कि तैयार **Proximate Matter** अपने पूरे रूप के लिए **Potentiality (*dynamis*)** है और **Form** उसी की **Actuality (*energeia*)** है; ये दोनों एक ही चीज़ की दो अवस्थाएँ हैं, इसलिए बाहर से किसी बंधन की जरूरत नहीं। Bostock पूछते हैं कि निर्जीव काँसे की तुलना में जीवित शरीर (`माँस-हड्डी`) तो जान जाने पर बेकार हो जाता है, जिस पर जवाब यह है कि जीवित ऊतकों की functional क्षमता को भी **Soul-Actuality (`De Anima`)** सीधे अंदर से एक रखती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ousia (`Primary Substance`)',
          transliteration: 'Ousia',
          tradition: 'Aristotelian Ontology (Metaphysics Z.1–Z.17)',
          literalMeaning: 'Primary reality / fundamental "beingness" underpinning all other categories.',
          technicalMeaning: 'Focal anchor (*pros hen*) possessing triple priority in **Definition, Knowledge, and Separable Existence**; investigated via Z.3 candidates (`Essence, Universal, Genus, Substratum`), culminating in Form-Cause (`Z.17`).',
          simpleMeaningHi:
            '**Ousia (`Primary Substance`)** वह बुनियादी सत्ता है जो परिभाषा, ज्ञान और स्वतंत्र अस्तित्व में सबसे पहले आती है और बाकी सभी accidental categories (`Quality, Quantity`) को सहारा देती है—जिसकी खोज `Z.3` से आगे बढ़कर **Form** पर रुकती है।',
          contrastTerm: 'Accidental Categories (`Quality, Quantity, Relation`)',
          sourceAnchor: 'Metaphysics Book Z, Ch. 1–3 (Bostock 1994)',
        },
        {
          term: 'Tode Ti vs. Poionde (`"This"` vs. `"Such"`)',
          transliteration: 'Tode ti / Poionde',
          tradition: 'Critique of Platonic Universals (Z.13)',
          literalMeaning: 'Concrete determinate individual versus shared general qualification.',
          technicalMeaning: 'Diagnostic boundary blocking universals (`"such-a-kind"` / *poionde*) from counting as genuine primary Substance (`"this definite individual"` / *tode ti*), defeating Plato’s Third Man.',
          simpleMeaningHi:
            '**Tode Ti (`"This"`) vs. Poionde (`"Such"`)** वह कसौटी है जो ठोस खास व्यक्ति (`tode ti`) को कई चीज़ों में पाए जाने वाले आम गुण (`poionde`) से अलग करती है, और Plato के अलग Universal Forms को primary substance मानने से रोकती है।',
          contrastTerm: 'Platonic Separate Universal Form',
          sourceAnchor: 'Metaphysics Book Z, Ch. 13 (1038b–1039a)',
        },
        {
          term: 'To Ti Ēn Einai (`Essence`)',
          transliteration: 'To ti ēn einai',
          tradition: 'Aristotelian Metaphysics (Z.4–Z.6)',
          literalMeaning: '"What it was [is consistently] to be" for a thing.',
          technicalMeaning: 'The intrinsic intelligible formula defining a substance per se (`strictly true of species-forms rather than accidental compounds like "musical pale man"`, identical with primary substances in Z.6).',
          simpleMeaningHi:
            '**To Ti Ēn Einai (`Essence`)** किसी चीज़ का वह अंदरूनी ढाँचा या परिभाषा है जो बताती है कि वह असल में *क्या है*—जो किसी संयोगी मेल (`"musical pale man"`) के बजाय species-form और primary substance (`Z.6`) से एक होती है।',
          contrastTerm: 'Accidental Coincidental Property',
          sourceAnchor: 'Metaphysics Book Z, Chs. 4–6 (Bostock 1994)',
        },
        {
          term: 'Dynamis & Energeia (`H.6 Hylomorphic Unity`)',
          transliteration: 'Dynamis / Energeia',
          tradition: 'Aristotle (Metaphysics Book Eta Ch. 6)',
          literalMeaning: 'Potential capacity versus realized active functioning.',
          technicalMeaning: 'Solves Matter–Form & Genus–Differentia unity without Platonic bonding glue: **Proximate Matter IS the potentiality (`dynamis`)** for the **Form which IS its actuality (`energeia`)**.',
          simpleMeaningHi:
            '**Dynamis & Energeia (`H.6 Hylomorphic Unity`)** का मतलब है क्षमता और उसका पूरा होकर काम करना: **Proximate Matter** खुद **Form** की *dynamis* है और Form उसकी *energeia*, जिससे Plato के अलग हिस्से चिपकाने वाले `"Participation"` की जरूरत खत्म हो जाती है।',
          contrastTerm: 'Platonic "Participation" (`Methexis`) Regress',
          sourceAnchor: 'Metaphysics Book H, Ch. 6 (1045a–b)',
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
        questionType: 'Primary-Text',
        topic: 'Book A.1: Empeiria vs. Technē (`Experience vs. Scientific Craft`)',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Ch. 1 (981a1–24)',
        stem: 'How does **Aristotle (`Metaphysics Book A.1`)** compare an experienced practitioner possessing purely **Empeiria (`knowing THIS herb cured Socrates`)** against a master scientist possessing **Technē / Epistēmē**?',
        stemHi: '**Aristotle (`Metaphysics Book A.1`)** के अनुसार, सिर्फ **Empeiria** (`यह जानना कि इस जड़ी-बूटी से Socrates ठीक हुआ`) रखने वाले अनुभवी व्यक्ति और **Technē / Epistēmē** जानने वाले मास्टर के बीच क्या तुलना की गई है?',
        options: [
          'Practically, **Empeiria** often heals isolated individuals cleanly (`since actions touch concrete particulars`), yet **Technē/Epistēmē** ranks wiser and higher because it grasps **universal causes (`WHY` cures work)** and can **teach**.',
          'Empeiria always knows deep universal natural causes *better* than Technē without needing perception.',
          'Technē cannot ever be taught to students whereas Empeiria writes formal manuals.',
          'Aristotle asserts animals like bees possess higher abstract *Technē* than human master builders.',
        ],
        optionsHi: [
          'कामकाज में **Empeiria** अक्सर अकेले मरीजों को बेहतर ठीक करती है (`क्योंकि काम ठोस व्यक्तियों पर होता है`), लेकिन **Technē/Epistēmē** ज़्यादा समझदार और ऊँची है क्योंकि वह **universal causes (`WHY`)** जानती है और **सिखा सकती** है।',
          'Empeiria बिना इंद्रियों की मदद के ही प्रकृति के गहरे universal कारणों को Technē से बेहतर जानती है।',
          'Technē को छात्रों को कभी सिखाया नहीं जा सकता जबकि Empeiria से पक्की किताबें लिखी जाती हैं।',
          'Aristotle कहते हैं कि मधुमक्खियों जैसे जानवरों में इंसानी मिस्त्रियों से ऊँचा abstract *Technē* होता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Verbatim **Book `A.1` (`981a12–b10`)** exactness! Aristotle honors concrete empirical familiarity honestly (`a veteran nurse often outperforms a book-bound theorist who forgets particulars!`), yet establishes why **Technē** (`knowing universal **WHY**`) ranks wiser (`capable of teaching and explaining causes`).',
        teachingTakeaway:
          '**`A.1` Exact Balance:** **Empeiria** = *Knows THAT* (`skilled in isolated particulars`); **Technē** = *Knows WHY* (`universal causes + teachability` ⇒ higher Wisdom).',
        explanationHi:
          'Book `A.1` (`981a12–b10`) में Aristotle साफ मानते हैं कि अकेले मरीज को ठीक करने में अनुभवी व्यक्ति उस किताबी ज्ञानी से आगे निकल जाता है जिसे व्यवहार का पता नहीं। फिर भी **Technē** ऊँची है क्योंकि वह सिर्फ `THAT` नहीं बल्कि `WHY` (universal cause) जानती है और सिखाने लायक होती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Reversed Hierarchy',
            whyTempting:
              'Missed *WHY* vs. *THAT*.',
            refutation:
              '*Empeiria* precisely lacks universal causal *WHY* (`981a28`)!',
          },
          2: {
            trapName: 'Teachability Reversal',
            whyTempting:
              'Swapped sign of *epistēmē*.',
            refutation:
              '*"The mark of the man who knows is ability to teach"* (`981b7`) belongs strictly to **Technē**, NOT bare habit!',
          },
          3: {
            trapName: 'Animal Error',
            whyTempting:
              'Wrong biological claim.',
            refutation:
              'Aristotle opens `A.1` noting animals live largely by images and memory with tiny experience—lacking universal *Technē*!',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Book A.2: Why Sophía Is Called "The Most Free Science"',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Ch. 2 (982b12–983a10)',
        stem: 'Why does **Aristotle (`Metaphysics Book A.2`)** call First Philosophy (**Sophía / Wisdom**) *"the only free science"* despite its producing zero economic cash or houses directly?',
        stemHi: '**Aristotle (`Metaphysics Book A.2`)** First Philosophy (**Sophía / Wisdom**) को *"the only free science"* क्यों कहते हैं, जबकि इससे सीधे कोई पैसा या घर नहीं बनता?',
        options: [
          'Because philosophy students receive completely free silver coins in Egyptian temples.',
          'Just as a free citizen exists **for their own sake rather than serving another master’s utility**, **Sophía** pursues pure understanding of primary causes **purely for its own intrinsic sake** (`born of wonder *thauma*, transcending slavish biological necessity`).',
          'Because First Philosophy bans using logical deduction (`leaving scholars free to guess whimsically`).',
          'Because Aristotle considers carpentry and medicine morally evil endeavors.',
        ],
        optionsHi: [
          'क्योंकि दर्शन के छात्रों को मिस्र के मंदिरों में बिल्कुल मुफ्त चाँदी के सिक्के मिलते हैं।',
          'जैसे एक आजाद इंसान **किसी मालिक के काम के लिए नहीं बल्कि अपने लिए** जीता है, वैसे ही **Sophía** पहले कारणों की समझ **सिर्फ अपने खुद के लिए** हासिल करती है (`जो हैरानी *thauma* से पैदा होती है और रोज़मर्रा की गुलामी से ऊपर है`)।',
          'क्योंकि First Philosophy तर्क का इस्तेमाल बंद कर देती है जिससे विद्वान मनमर्जी के अंदाजे लगा सकें।',
          'क्योंकि Aristotle बढ़ईगिरी और डॉक्टरी को नैतिक रूप से बुरा काम मानते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Famous `A.2` passage (`982b24–28`)! Useful crafts (`shoemaking, engineering`) serve external masters (`feet, shelter`); **First Philosophy (`Sophía`) exists strictly for its own contemplative excellence** (`like a free human citizen`), making its "uselessness" its supreme dignity (`echoed by Egyptian leisure founding mathematics`!).',
        teachingTakeaway:
          '**`A.2` Free Science:** Pursued strictly for truth’s **own sake** (`outside pragmatic necessity`, sparked by **thauma** wonder) = **Free & Godlike**!',
        explanationHi:
          '`A.2` (`982b24–28`) में उपयोगी कलाएँ किसी बाहरी जरूरत या मालिक की सेवा करती हैं, लेकिन **Sophía** किसी और फायदे के बजाय सिर्फ सच जानने के लिए पढ़ी जाती है। इसी वजह से यह एक आजाद नागरिक की तरह `"the only free science"` कहलाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Literal Coin Nonsense',
            whyTempting:
              'Absurd.',
            refutation:
              'Aristotle mentions Egyptian priests having **leisure** (`scholē`), not free silver stipends.',
          },
          2: {
            trapName: 'Anti-Logic Fantasy',
            whyTempting:
              'Misreads "free."',
            refutation:
              'Wisdom displays the **highest exactness (`akribeia`)** of all sciences!',
          },
          3: {
            trapName: 'Craft Hatred Strawman',
            whyTempting:
              'Assumes hierarchy equals hostility.',
            refutation:
              'Aristotle deeply honors medicine and carpentry (`necessary *before* leisure arrives`) while ranking contemplation higher.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Book A.3 & A.10: Auditing Pre-Socratics & Plato on the Four Causes',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Chs. 3 & 10',
        stem: 'When **Aristotle (`Metaphysics A.3 & A.10`)** surveys Pre-Socratic physicists and Plato, what crucial verdict does he deliver regarding his **Four Causes** (`Material, Formal, Efficient, Final`)?',
        stemHi: 'जब **Aristotle (`Metaphysics A.3 & A.10`)** पुराने Pre-Socratic दार्शनिकों और Plato की पड़ताल करते हैं, तो अपने **Four Causes** (`Material, Formal, Efficient, Final`) के बारे में वे क्या फैसला सुनाते हैं?',
        options: [
          'That Ionians focused strictly on *Final* purpose while completely neglecting physical water or air.',
          'That Plato’s separate Forms successfully explained physical Efficient motion without any gaps.',
          'That earlier thinkers stumbled **"lispingly"** across isolated aspects (`Ionians = Material; Anaxagoras/Empedocles = crude Efficient; Plato = Formal + Material while missing Efficient generation`), **confirming NO thinker ever discovered a distinct fifth cause beyond these four!**',
          'That Pre-Socratic cosmology discovered seven wholly extra types of causes ignored by Aristotle.',
        ],
        optionsHi: [
          'कि Ionians ने सिर्फ *Final* मकसद पर ध्यान दिया और पानी या हवा को पूरी तरह छोड़ दिया।',
          'कि Plato के अलग Forms ने बिना किसी कमी के भौतिक Efficient गति को समझा दिया।',
          'कि पुराने विचारक इन कारणों के बारे में बच्चों की तरह **"तुतलाते हुए" ("lispingly")** कुछ हिस्सों तक ही पहुँचे (`Ionians = Material; Anaxagoras/Empedocles = अधूरा Efficient; Plato = Formal + Material पर Efficient गायब`), और **किसी ने इनके बाहर कोई पाँचवाँ cause नहीं खोजा**।',
          'कि Pre-Socratic विचारकों ने सात बिल्कुल अलग नए कारण खोजे जिन्हें Aristotle ने नजरअंदाज किया।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book **Book Alpha `A.10` (`993a11–24`)** conclusion! Every predecessor spoke dimly like children just learning grammar (`"lispingly"`): Milesians gave passive stuff (**Material**); Empedocles/Anaxagoras tossed moving principles awkwardly (**Efficient**); Plato elevated blueprints (**Formal**, omitting dynamic agency); **zero fifth cause ever appeared**!',
        teachingTakeaway:
          '**`A.10` Verdict:** Predecessors **"spoke lispingly"** across these **Four Causes**—validating the tetrad exhaustively without a fifth cause!',
        explanationHi:
          '`A.10` (`993a11–24`) का साफ निष्कर्ष यही है कि पिछले सभी दार्शनिक बच्चों की तरह धुंधले ढंग से इन्हीं चार कारणों में से किसी न किसी की ओर इशारा कर रहे थे। किसी भी विचारक ने इन **Four Causes** के अलावा कोई पाँचवाँ बुनियादी कारण नहीं दिखाया।',
        distractorAnalysis: {
          0: {
            trapName: 'Exact Reversal',
            whyTempting:
              'Swapped Ionian Materialists cleanly.',
            refutation:
              'Ionians (`Thales, Anaximenes`) famously sought **Material** principles (`water/air`), missing *why* matter moves!',
          },
          1: {
            trapName: 'Platonic Error',
            whyTempting:
              'Ignores Aristotle’s chief complaint against Forms.',
            refutation:
              'Aristotle charges static Platonic Forms fail completely as **Efficient/Final generators** of changing bodies!',
          },
          3: {
            trapName: 'Count Invention',
            whyTempting:
              'Reversed `A.10` quote.',
            refutation:
              'Literally contradicts `993a15` (`no fifth cause exists`).',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Book A.2: Divine Jealousy Myth & Dual Sense of "Divine Science"',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Ch. 2 (982b28–983a11)',
        stem: 'Why does **Aristotle (`Metaphysics A.2`)** dismiss poets’ fears that pursuing supreme Metaphysics invites **"divine jealousy,"** and what **two senses** make Wisdom **"most divine (*theiotatē*)"**?',
        stemHi: '**Aristotle (`Metaphysics A.2`)** कवियों के इस डर को क्यों खारिज करते हैं कि सबसे ऊँची Metaphysics पढ़ने से **"ईश्वर की ईर्ष्या" (divine jealousy)** भड़केगी, और किन **दो अर्थों** में Wisdom **"सबसे दिव्य (*theiotatē*)"** है?',
        options: [
          'By noting **"poets tell many lies"** (`divinity holds zero petty envy`); Wisdom is divine both because **(1) God pre-eminently possesses it**, AND **(2) God ranks among first causes as its supreme subject-matter**.',
          'Because Aristotle argues the Divine lacks any intellectual capacity or awareness.',
          'Because only human stone sculptors produce genuine knowledge.',
          'Because Metaphysics solely studies tiny ocean clams rather than primary principles.',
        ],
        optionsHi: [
          'यह कहकर कि **"कवि बहुत झूठ बोलते हैं"** (`ईश्वर में छोटी जलन नहीं होती`); Wisdom दिव्य है क्योंकि **(1) ईश्वर के पास यह सबसे बेहतर रूप में है**, और **(2) ईश्वर पहले कारणों में इसके सबसे ऊँचे विषय के रूप में शामिल है**।',
          'क्योंकि Aristotle मानते हैं कि ईश्वर में किसी भी तरह की बुद्धि या समझ नहीं होती।',
          'क्योंकि सिर्फ पत्थर तराशने वाले मूर्तिकार ही असली ज्ञान पैदा करते हैं।',
          'क्योंकि Metaphysics पहले सिद्धांतों के बजाय सिर्फ समुद्र के छोटे जीवों का अध्ययन करती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Verbatim `982b32–983a10`! Rejecting superstitious envy (`"poets tell many lies"`), Aristotle plants the famous dual hinge between **Theology (`concerned with God`)** and **Godlike Wisdom (`possessed fittingly by God`)**, triggering later `Book B/Γ/Λ` harmony!',
        teachingTakeaway:
          '**Dual Divine Sense (`A.2`):** **1.** Science *God possesses*; **2.** Science *about God / First Causes* (`"poets tell many lies!"`).',
        explanationHi:
          '`982b32–983a10` में Aristotle अंधविश्वासी डर को `"poets tell many lies"` कहकर हटाते हैं। वे बताते हैं कि यह विज्ञान दो वजहों से सबसे दिव्य है: एक, इसे ईश्वर खुद रखता है, और दो, इसका विषय भी ईश्वर और पहले कारण ही हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-Theological Inversion',
            whyTempting:
              'Misreads Aristotle’s *Nous*.',
            refutation:
              'In `Metaphysics Λ`, God IS literally pure self-contemplating *Nous*!',
          },
          2: {
            trapName: 'Artisan Trap',
            whyTempting:
              'Distractor.',
            refutation:
              'Unrelated to `A.2`.',
          },
          3: {
            trapName: 'Absurd Narrowing',
            whyTempting:
              'Biologist parody.',
            refutation:
              'Biological animals belong to secondary *Physics*, whereas First Philosophy investigates universal First Principles.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Book A.1–3 Synthesis: Knowledge Ladder, Wonder & Four Causes',
        sourceAnchor: 'Aristotle, Metaphysics Book Alpha (A), Chs. 1–3, 10',
        stem: 'Assess three precise claims from **Unit 1 (`Metaphysics Book Alpha`)**:\n(I) Aristotle traces philosophy’s origin to **Thauma (`wonder/perplexity`)**, advancing historically from simple practical survival needs to pure theoretical astronomy and ontology.\n(II) For **Aristotle (`A.1`)**, *Empeiria* (`clinical experience`) holds zero usefulness in curing real patients compared to pure geometric axioms.\n(III) Notice **Aristotle’s *Four Causes*** function as *four answers to "Why?"*—meaning one bronze statue simultaneously involves Material, Formal, Efficient, and Final explanation.\nWhich statements hold accurately?',
        stemHi: '**Unit 1 (`Metaphysics Book Alpha`)** के इन तीन दावों को जाँचिए:\n(I) Aristotle दर्शन की शुरुआत **Thauma (`wonder/perplexity`)** से मानते हैं, जो रोज़मर्रा की जरूरतों के पूरे होने के बाद शुद्ध खगोल और अस्तित्व के सवालों तक बढ़ा।\n(II) **Aristotle (`A.1`)** के लिए, *Empeiria* (`व्यावहारिक अनुभव`) असली मरीजों को ठीक करने में शुद्ध geometry से बिल्कुल बेकार है।\n(III) **Aristotle के *Four Causes*** `"क्यों?"` के चार जवाब हैं—यानी एक काँसे की मूर्ति में Material, Formal, Efficient और Final चारों एक साथ काम करते हैं।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(I), (II), and (III)',
          '(II) and (III) only',
          '(I) and (III) only',
        ],
        optionsHi: [
          'केवल (I)',
          '(I), (II), और (III)',
          'केवल (II) और (III)',
          'केवल (I) और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (III) represent spotless **Book Alpha** understanding (`Thauma origin + holistic non-exclusive Four-Cause integration`). Statement (II) fails **`A.1, 981a13–24`** flatly—where Aristotle explicitly emphasizes **experienced practitioners often succeed better in concrete singular healing** than pure theorists detached from particulars!',
        teachingTakeaway:
          '**`A.1–3` Mastery:** `Thauma` starts philosophy (`I`) + `4 Causes overlap holistically` (`III`), yet **Empeiria excels practically in concrete cases** (`refuting II`).',
        explanationHi:
          'कथन (I) (`Thauma` से शुरुआत) और (III) (चारों कारणों का एक साथ लागू होना) Book Alpha के हिसाब से बिल्कुल सही हैं। लेकिन कथन (II) गलत है क्योंकि `A.1` (`981a13–24`) में Aristotle खुद कहते हैं कि अकेले मरीजों को ठीक करने में **Empeiria** बहुत कारगर होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Causal Co-presence',
            whyTempting:
              'Thought 4 causes applied strictly to 4 separate objects.',
            refutation:
              'Any complete substance/artifact (`statue, oak tree`) exhibits *all four* causes concurrently!',
          },
          1: {
            trapName: 'Included Inverted (II)',
            whyTempting:
              'Didn’t spot `"zero usefulness"` hyperbole.',
            refutation:
              '(II) directly contradicts `Book A.1`!',
          },
          2: {
            trapName: 'Ignored `A.1` Practice Caveat in (II)',
            whyTempting:
              'Over-dismissed experience.',
            refutation:
              'Always remember Aristotle’s candid praise of *Empeiria* on isolated clinical particulars (`981a15`)!',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Book α.1 & α.3: "Bats’ Eyes" & Subject-Matter Precision',
        sourceAnchor: 'Aristotle, Metaphysics Book α, Chs. 1 & 3 (993a30–995a20)',
        stem: 'What dual lesson do **Book `α.1`’s "Eyes of Bats" analogy** and **Book `α.3`’s rule on exactness (*akribologia*)** establish for metaphysical inquiry?',
        stemHi: '**Book `α.1` की "Eyes of Bats" (चमगादड़ की आँखें)** वाली मिसाल और **Book `α.3` का exactness (*akribologia*)** का नियम metaphysical जाँच के लिए कौन-से दो सबक देते हैं?',
        options: [
          'That reality’s first principles are wholly unintelligible gibberish (`impossible for human study`).',
          'That **(1) human intellect feels dazzled by highest principles not because truth lacks clarity, but like bats’ eyes facing blazing sun (`things clearest *by nature* appear dim *to us*`)**; and **(2) one must NOT demand mathematical exactness inside matter-involving sciences (`learning method BEFORE content`)**.',
          'That philosophers must strictly apply pure Euclidean plane geometry to living frogs and human emotions.',
          'That bats possess superior philosophical intelligence compared to human mathematicians.',
        ],
        optionsHi: [
          'कि असली सिद्धांत बिल्कुल बकवास और इंसानों के समझने से बाहर हैं।',
          'कि **(1) सबसे ऊँचे सिद्धांत अंधेरे के बजाय ज़्यादा रोशनी की वजह से हमारी बुद्धि को चौंधियाते हैं, जैसे दिन की धूप चमगादड़ की आँखों को (`जो *by nature* सबसे साफ हैं वे *to us* धुंधले लगते हैं`)**; और **(2) पदार्थ से जुड़े विज्ञानों में गणित जैसी सटीकता नहीं माँगनी चाहिए (`विषय से पहले तरीका सीखें`)**।',
          'कि दार्शनिकों को मेंढकों और इंसानी भावनाओं पर भी शुद्ध Euclidean geometry लागू करनी चाहिए।',
          'कि चमगादड़ों में इंसानी गणितज्ञों से ज़्यादा दार्शनिक समझ होती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Double precision check on **Book `α.1 & α.3`**: **`α.1`** flips skepticism cleanly (`our weakness faces excess light, NOT darkness`, aided by collaborative generations hitting the broad doorway of truth!), while **`α.3`** bans confusing physical material contingency with pure immaterial math exactness (**akribologia**)!',
        teachingTakeaway:
          '**`α.1` + `α.3`:** Excess intrinsic clarity dazzles human *bats’ eyes*; match **exactness (`akribologia`)** cleanly to material vs. mathematical domains!',
        explanationHi:
          '`α.1` में Aristotle संदेहवाद का जवाब देते हैं कि सच खुद अस्पष्ट नहीं है बल्कि हमारी बुद्धि ही तेज रोशनी के सामने चमगादड़ जैसी कमजोर है। वहीं `α.3` सिखाता है कि हर विषय में एक जैसी सटीकता (`akribologia`) माँगना गलत है क्योंकि भौतिक पदार्थ में बदलाव रहता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Skeptical Inversion',
            whyTempting:
              'Confuses human difficulty with metaphysical absurdity.',
            refutation:
              'Principles are *"most evident of all by nature"* (`993b11`), just dazzling initially *to us*!',
          },
          2: {
            trapName: 'Cartesian Over-Application',
            whyTempting:
              'What `α.3` explicitly opposes!',
            refutation:
              'Aristotle expressly rejects demanding *akribologia* across material nature!',
          },
          3: {
            trapName: 'Animal Absurdity',
            whyTempting:
              'Literal misreading.',
            refutation:
              'Pure simile illustrating cognitive proportion.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Book α.2: Why Infinite Regresses Destroy Knowledge (`Formal` & `Final`)',
        sourceAnchor: 'Aristotle, Metaphysics Book α, Ch. 2 (994a1–b31)',
        stem: 'How does **Aristotle (`Metaphysics Book α.2`)** specifically prove infinite regresses are impossible along the **Final (`Goal/Telos`)** AND **Formal (`Definitional Essence`)** causal dimensions?',
        stemHi: '**Aristotle (`Metaphysics Book α.2`)** खास तौर पर **Final (`Goal/Telos`)** और **Formal (`Definitional Essence`)** कारणों में अनंत सिलसिले (infinite regress) को असंभव कैसे साबित करते हैं?',
        options: [
          'By asserting human mathematicians enjoy counting infinitely large definitions inside sleep.',
          'By admitting there is never any supreme Good or intelligible definition in science.',
          'If goals aimed endlessly (`A strictly for B, B strictly for C ad infinitum`), **no supreme Good (`telos`) exists (`emptying purposeful rational desire`)**; and if **Formal essences contained infinitely divisible parts**, finite human intellect could **never finish knowing anything (`destroying epistēmē`)**!',
          'By limiting *epistēmē* exclusively to physical infinite chains of material mud.',
        ],
        optionsHi: [
          'यह कहकर कि गणितज्ञों को नींद में अनंत बड़ी परिभाषाएँ गिनने में मजा आता है।',
          'यह मानकर कि विज्ञान में कभी कोई आखिरी लक्ष्य या पूरी परिभाषा होती ही नहीं।',
          'अगर लक्ष्य अनंत तक टलते रहें (`A सिर्फ B के लिए, B सिर्फ C के लिए...`) तो **कोई असली अच्छा लक्ष्य (`telos`) नहीं बचेगा (`समझदारी भरा काम बेकार हो जाएगा`)**; और अगर **Formal essence के अनंत हिस्से हों**, तो सीमित बुद्धि **कभी किसी चीज़ को पूरा जान ही नहीं पाएगी (`epistēmē` खत्म हो जाएगी)**।',
          'यह कहकर कि *epistēmē* सिर्फ मिट्टी के अनंत भौतिक ढेर तक सीमित है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book **`α.2` (`994b9–27`)**: Notice how tightly Aristotle ties **Rational Action** (`no ultimate final end destroys purpose: "no man of sense would act aiming at infinity"`) AND **Knowledge (`epistēmē`)** (`knowing requires grasping finite definite formal species limits—impossible across actual infinite definitional regresses!`) directly to halting infinite regresses!',
        teachingTakeaway:
          '**`α.2` Fourfold Proof:** Infinite **Final** regress kills *purposeful action*; Infinite **Formal** regress kills *scientific knowledge (`epistēmē`)*!',
        explanationHi:
          '`α.2` (`994b9–27`) में Aristotle दिखाते हैं कि अगर कोई आखिरी **Final** लक्ष्य न हो तो कोई भी समझदार इंसान कुछ करेगा ही नहीं। इसी तरह अगर किसी चीज़ की परिभाषा (**Formal essence**) के अनंत हिस्से हों तो हमारी बुद्धि कभी उसका पूरा ज्ञान (**epistēmē**) हासिल नहीं कर सकेगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Infinite Counting Fantasy',
            whyTempting:
              'Contradicts human finitude.',
            refutation:
              'Infinite traversals cannot be executed inside finite comprehension (`994b20`).',
          },
          1: {
            trapName: 'Nihilistic Reversal',
            whyTempting:
              'States the *reductio* premise as Aristotle’s conclusion!',
            refutation:
              'Aristotle uses that destructive consequence to prove **finite First Causes MUST exist**!',
          },
          3: {
            trapName: 'Material Drift',
            whyTempting:
              'Ignores Formal/Final lines.',
            refutation:
              'Notice **`α.2`** carefully examines *all four* distinct causal pathways.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Book Beta (B.1): Methodological Purpose of Aporiai',
        sourceAnchor: 'Aristotle, Metaphysics Book B, Ch. 1 (995a24–b4)',
        stem: 'According to **Aristotle’s famous metaphor in `Metaphysics Book Beta 1`**, why must philosophy stage opposing **Aporiai (`"knots / difficulties"`)** systematically *before* announcing confident theories?',
        stemHi: '**`Metaphysics Book Beta 1` में Aristotle के मशहूर मुहावरे** के अनुसार, पक्के सिद्धांत बताने से पहले दर्शन को उल्टे **Aporiai (`"गाँठें / मुश्किलें"`)** क्यों सामने रखनी चाहिए?',
        options: [
          'Because Aristotle hopes readers quit studying metaphysics altogether out of frustration.',
          'Because Book Beta belongs chronologically strictly *after* Book Eta as an unimportant footnote.',
          'Because all philosophical propositions carry equal truth regardless of self-contradiction.',
          'Because **"one cannot untie a knot without inspecting how it lies tangled"** (`and walkers who miss the difficulty don’t know which direction to travel or even recognize when they stumble upon truth!`).',
        ],
        optionsHi: [
          'क्योंकि Aristotle चाहते हैं कि पाठक परेशान होकर metaphysics पढ़ना छोड़ दें।',
          'क्योंकि Book Beta समय के हिसाब से Book Eta के बाद लिखी एक बेकार टिप्पणी है।',
          'क्योंकि विरोधाभास होने के बावजूद हर दार्शनिक बात बराबर सच होती है।',
          'क्योंकि **"बिना यह देखे कि गाँठ कैसे उलझी है, उसे खोला नहीं जा सकता"** (`और जो रास्ता या मुश्किल नहीं जानता, उसे यह भी पता नहीं चलता कि सही जगह पहुँचने पर वह रुक जाए या नहीं`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Iconic **Book Beta opening (`995a27–36`)**: Aristotle explicitly defends **`aporia` as methodological radar and judge-auditor**: just as hearing *both* rival courtroom attorneys lets a jury adjudicate fairly, inspecting all 15 metaphysical impasses ensures subsequent solutions (**Books `Γ, Z, H, Λ`**) actually resolve deep paradoxes rather than dodging them!',
        teachingTakeaway:
          '**Book `B.1` Metaphors:** **1.** *Untying a tangled knot*; **2.** *Knowing direction before walking*; **3.** *Judge hearing both opposing litigants*!',
        explanationHi:
          '`Book B.1` (`995a27–36`) में Aristotle **aporia** को एक दिशा दिखाने वाले रडार और दोनों पक्षों की सुनवाई करने वाले जज की तरह बताते हैं। बिना उलझन समझे यह पहचानना भी नामुमकिन है कि बाद में मिला जवाब सही है या नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Skeptical Confusion',
            whyTempting:
              'Assumes aporia = quitting.',
            refutation:
              'Constructive *aporia* prepares **exact solutions in Gamma and Zeta**!',
          },
          1: {
            trapName: 'Structural Misplacement',
            whyTempting:
              'Gets order backward.',
            refutation:
              'Book `B` systematically *precedes and sets the agenda* for `Γ–Λ`!',
          },
          2: {
            trapName: 'Relativism Error',
            whyTempting:
              'Confuses balanced opposing arguments with equal truth.',
            refutation:
              'Aristotle rejects contradiction (`Γ.4`) precisely to adjudicate between conflicting claims!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Book Beta Aporiai: Linking Questions Directly to Gamma & Zeta Solutions',
        sourceAnchor: 'Aristotle, Metaphysics Book B (All Chapters) vs. Books Γ & Z',
        stem: 'Which pairing cleanly matches **Book Beta’s central *Aporiai*** with the exact later Books where Aristotle resolves them?',
        stemHi: 'कौन-सा जोड़ा **Book Beta के मुख्य *Aporiai*** को उन बाद की किताबों से सही मिलाता है जहाँ Aristotle उन्हें सुलझाते हैं?',
        options: [
          '**Aporiai 1–4** (`one science of all causes, substances, axioms like LNC, & contraries?`) are resolved in **Book Gamma (`Γ.1–4`)**, whereas **Aporiai on Forms, One/Being as substances & Universals vs. Particulars (`Aporia 8/15`)** drive **Book Zeta (`Z.13–17`) & Eta (`H`)**.',
          'Book Beta’s aporiai remain strictly untouched anywhere across Gamma, Zeta, or Eta.',
          'Book Gamma resolves only bronze carpentry crafts while Book Zeta focuses purely on ocean currents.',
          'Book Beta endorses Plato’s separate Forms uncritically without raising any objection.',
        ],
        optionsHi: [
          '**Aporiai 1–4** (`क्या सभी कारणों, पदार्थों, LNC जैसे नियमों और उल्टी बातों का एक ही विज्ञान है?`) का हल **Book Gamma (`Γ.1–4`)** में होता है, जबकि **Forms, One/Being और Universals vs. Particulars (`Aporia 8/15`)** वाले सवाल **Book Zeta (`Z.13–17`) और Eta (`H`)** को आगे बढ़ाते हैं।',
          'Book Beta के aporiai को Gamma, Zeta या Eta में कहीं भी छुआ नहीं गया है।',
          'Book Gamma सिर्फ काँसे के काम को सुलझाती है जबकि Book Zeta सिर्फ समुद्री लहरों पर बात करती है।',
          'Book Beta बिना किसी सवाल के Plato के अलग Forms को मान लेती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Seeing `Book B` as the **master structural table-of-contents** for `Γ` and `Z–H` transforms `Aristotle’s Metaphysics` into one crystal-clear logical architecture: **`B` poses Aporiai 1–4 → `Γ` answers via *pros hen* focal science & elenctic LNC**; **`B` poses Aporia 8 (`particulars vs. universals`) → `Z` answers via Form-cause & Z.13 rejection of Platonic universals**!',
        teachingTakeaway:
          '**Architectural Map:** `Book B` = **Question Blueprint** (`Aporiai 1–4` ⇒ **`Γ`**; `Aporiai 5–15` ⇒ **`Z / H / Λ`**)!',
        explanationHi:
          '`Book B` पूरी *Metaphysics* का सवालनामा या blueprint है। इसके शुरुआती 1–4 सवाल `Book Γ` में *pros hen* और `LNC` से सुलझते हैं, जबकि `Ousia` और Universals से जुड़े गहरे सवाल `Books Z` और `H` में हल होते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Books Myth',
            whyTempting:
              'Treats Metaphysics as stray disconnected lecture scraps.',
            refutation:
              '`Γ` literally opens solving the exact first four aporiai of `B` point by point!',
          },
          2: {
            trapName: 'Science Swap',
            whyTempting:
              'Random nonsense.',
            refutation:
              'Both books remain pure First Philosophy (`Being qua Being & Substance`).',
          },
          3: {
            trapName: 'Platonist Distortion',
            whyTempting:
              'Forgets Book B relentlessly critiques separated Forms and Intermediates.',
            refutation:
              'Book B hammers Platonic separated Forms and Intermediates (`Aporiai 5, 8, 12`) fiercely!',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Vertical vs. Horizontal Infinite Regress in Book α.2',
        sourceAnchor: 'Aristotle, Metaphysics Book α, Ch. 2 (994a1–b31); Ross Commentary',
        stem: '**Assertion (A):** Aristotle’s finite-cause proof in **`α.2` (`First → Intermediate → Last`)** remains fully consistent with his own **Physics/Cosmology thesis that the physical cosmos has existed eternally across infinite past cycles (`fathers begetting sons forever`)**.\n**Reason (R):** Because `α.2` specifically bans **infinite vertical/essential causal grounding (`where simultaneous or species-dependent series lack any ultimate un-derived sustaining principle`)**, whereas mere accidental temporal cycles (`water → cloud → water`) depend upon eternal celestial circularity rather than infinite hierarchical causes.',
        stemHi: '**Assertion (A):** **`α.2` (`First → Intermediate → Last`)** में अनंत कारणों को रोकने वाला Aristotle का सबूत उनकी इस **Physics/Cosmology** वाली बात से पूरी तरह मेल खाता है कि भौतिक ब्रह्मांड हमेशा से अनंत समय तक चलता आया है (`बाप से बेटा अनंत पीढ़ियों तक`)।\n**Reason (R):** क्योंकि `α.2` खास तौर पर **एक साथ टिकाने वाली अनंत vertical/essential कड़ी** पर रोक लगाता है (`जहाँ बिना किसी मूल आधार के कुछ टिका नहीं रह सकता`), जबकि समय में चलने वाले संयोगी चक्र (`पानी → बादल → पानी`) अनंत ऊर्ध्वाधर कारणों के बजाय आकाशीय गोलाकार गति पर टिके होते हैं।',
        options: [
          'Both (A) and (R) are true, yet (R) rejects First Causes.',
          'Both (A) and (R) are true, and (R) resolves the classic temporal-eternity paradox (`preserving α.2 cleanly alongside eternal physical motion`).',
          '(A) is false because Aristotle asserts the universe popped into existence six days ago out of zero.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, पर (R) पहले कारणों को खारिज करता है।',
          '(A) और (R) दोनों सही हैं, और (R) समय की अनंतता वाले इस विरोधाभास को साफ सुलझाता है (`α.2 को शाश्वत भौतिक गति के साथ बचाए रखते हुए`)।',
          '(A) गलत है क्योंकि Aristotle मानते हैं कि ब्रह्मांड छह दिन पहले शून्य से बना।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Elite scholarly nuance (**Ross / Aquinas / Bostock**)! Notice how **`α.2` (`994a22–b6`)** itself notes circular **cyclical exchange (`water ↔ air ↔ earth` or *boy becoming man*)** differs from **essential vertical *First → Intermediate → Last***! Aristotle *never* believed in a finite temporal "Big Bang Day 1" (`ex nihilo`)—his `α.2` regress argument targets **infinite *per se* ontological/species hierarchies** so an eternal Prime Mover & definite *Essences* ground reality!',
        teachingTakeaway:
          '**Advanced `α.2` Guard:** Aristotle affirms **eternal cosmos** (`Physics VIII`) *while* banning **infinite *per se* essential causal ladders** (`requiring First Mover/Essences`)!',
        explanationHi:
          'Ross और Aquinas जैसे बड़े भाष्यकार यही बारीक फर्क समझाते हैं: `α.2` (`994a22–b6`) समय में आगे-पीछे घूमने वाले *horizontal* चक्रों को नहीं रोकता। यह सिर्फ एक ही वक्त में या बुनियादी तौर पर टिकाए रखने वाली *vertical per se* अनंत कड़ी पर रोक लगाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Inverted Conclusion',
            whyTempting:
              'Misread (R).',
            refutation:
              '(R) directly explains *how* First Causes govern vertical grounding within eternal time!',
          },
          2: {
            trapName: 'Creationist Anachronism',
            whyTempting:
              'Confuses Aristotle with later medieval *Kalām* creation-in-time proofs.',
            refutation:
              'Aristotle explicitly **rejected temporal cosmic beginning (`ex nihilo`)**, defending an eternal universe grounded by eternal Unmoved First Cause!',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Overlooked `per se` vs. `per accidens` regress contrast.',
            refutation:
              'Classic verified distinction across Aristotle and Thomas Aquinas (`Summa` First Way)!',
          },
        },
      },

      // --- UNIT 3 (Targets: 2, 3, 0, 1, 2) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Book Γ.1–2: Being qua Being & Pros Hen ("Healthy") Analogy',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Chs. 1–2 (1003a21–1005a18)',
        stem: 'How does **Aristotle (`Metaphysics Book Γ.2`)** unify **"Being *qua* Being"** into ONE single foundational science *without* making `"Being"` a single rigid genus like `"Animal"`?',
        stemHi: '**Aristotle (`Metaphysics Book Γ.2`)** `"Being"` को `"Animal"` जैसा एक कड़ा genus बनाए बिना **"Being *qua* Being"** को एक अकेले बुनियादी विज्ञान में कैसे जोड़ते हैं?',
        options: [
          'By asserting `"Being"` is pure arbitrary verbal punning like `"riverbank"` vs. `"cash bank"` (`Homonymy by chance`).',
          'By asserting every accidental color (`greenness, length`) holds equal independent existence without needing Substances.',
          'Through ***Pros Hen* ("Focal Meaning")**: like diverse things called `"healthy"` (`medicine, diet, complexion`) referencing **ONE core health**, all qualities, quantities, and relations are called Beings **focally in relation to primary Substance (*Ousia*)**.',
          'By narrowing Metaphysics strictly to counting physical triangle sizes only.',
        ],
        optionsHi: [
          'यह कहकर कि `"Being"` सिर्फ संयोग से बोला जाने वाला एक ही शब्द है जैसे `"नदी का किनारा"` और `"पैसों का बैंक"`।',
          'यह कहकर कि हरा रंग या लंबाई जैसी हर quality बिना Substance के स्वतंत्र रूप से मौजूद है।',
          '***Pros Hen* ("Focal Meaning")** के जरिए: जैसे `"healthy"` कही जाने वाली अलग चीज़ें (`दवा, खाना, चेहरा`) **एक मुख्य स्वास्थ्य** से जुड़ती हैं, वैसे ही सभी गुण और संबंध **मुख्य Substance (*Ousia*)** से जुड़कर Being कहलाते हैं।',
          'Metaphysics को सिर्फ भौतिक त्रिभुजों की गिनती तक सीमित करके।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book **Book Gamma (`Γ.2, 1003a33–b19`)**: `"Being is spoken of in many ways (*pollachōs legetai*), yet always *pros hen* (`with focal reference to ONE nature` — **Ousia**)"`! This steers cleanly right between rigid single-genus univocity and chaotic punning equivocation!',
        teachingTakeaway:
          '**`Γ.2` Middle Way:** Not a **single Genus**, not **accidental Equivocation** ⇒ **`Pros Hen` Focal Unity pointing to `Ousia`** (`like "Healthy"`!).',
        explanationHi:
          '`Γ.2` (`1003a33–b19`) का प्रसिद्ध वाक्य है: `"Being कई तरीकों से कहा जाता है, पर हमेशा एक केंद्र (pros hen — Ousia) के संदर्भ में"`। इससे न तो `Being` को एक अकेला genus मानना पड़ता है और न ही यह महज संयोगी शब्दों में बिखरता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Chance Homonymy Trap',
            whyTempting:
              'Forgets *pros hen* systematic connection.',
            refutation:
              'Chance homonymy (`bank/bank`) would shatter Metaphysics into zero unified science!',
          },
          1: {
            trapName: 'Attribute Parity Inversion',
            whyTempting:
              'Erases ontological priority of Substance.',
            refutation:
              'Green exists *strictly* as an attribute *of* some primary Substance (`tree, apple`), never self-standing!',
          },
          3: {
            trapName: 'Special Science Conflation',
            whyTempting:
              'Confuses Geometry with Being *qua* Being.',
            refutation:
              '`Γ.1` strictly separates narrow **portion sciences** (`Math, Physics`) from universal **Being *qua* Being**!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Book Γ.4: Elenctic Defence of the Law of Non-Contradiction',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Ch. 4 (1006a11–b34)',
        stem: 'Why does **Aristotle (`Metaphysics Book Γ.4`)** refuse to give a direct deductive syllogism proving the **Law of Non-Contradiction (`LNC`)**, defending it **elenctically (*apodeixai elenktikōs*)** instead?',
        stemHi: '**Aristotle (`Metaphysics Book Γ.4`)** **Law of Non-Contradiction (`LNC`)** को सीधे deductive syllogism से सिद्ध करने से क्यों मना करते हैं और इसके बजाय **elenctic (*apodeixai elenktikōs*)** बचाव क्यों चुनते हैं?',
        options: [
          'Because Aristotle secretly believes contradictory propositions (`"Socrates is a man AND not a man simultaneously"`) are often true together.',
          'Because proving LNC requires quoting ancient Homer poets blindly without logical analysis.',
          'Because Aristotle restricts LNC exclusively to wooden triangles in geometry.',
          'Because demanding higher deductive proof for LNC commits **circularity (`assuming LNC in its own deduction`)** and shows lack of *paideia*; forcing the denier simply to **signify ONE definite word** (`"human"`) instantaneously forces them to respect LNC (`else speech collapses into silent vegetable chaos`)!',
        ],
        optionsHi: [
          'क्योंकि Aristotle चुपके से मानते हैं कि उल्टी बातें (`"Socrates इंसान है और इंसान नहीं भी है"`) एक साथ सच हो सकती हैं।',
          'क्योंकि LNC सिद्ध करने के लिए बिना सोचे-समझे Homer की कविताएँ दोहरानी पड़ती हैं।',
          'क्योंकि Aristotle LNC को सिर्फ geometry के लकड़ी के त्रिभुजों तक सीमित रखते हैं।',
          'क्योंकि LNC का सीधा सबूत माँगने में **circularity (`सबूत में खुद LNC को पहले से मानना पड़ता है`)** होती है और यह *paideia* (तर्क की बुनियादी समझ) की कमी दिखाता है; विरोधी को बस **एक पक्का शब्द (`"human"`)** बोलने को कहने पर वह खुद LNC से बँध जाता है (`वरना भाषा पौधे जैसी खामोशी में बिखर जाएगी`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Text-book **Book Gamma (`Γ.4, 1006a6–b34`)** brilliance! Direct syllogistic proof (`apodeixis`) fails because every sound deduction *already presupposes* LNC. Instead, **Elenctic Proof** challenges the skeptic solely to **utter ONE meaningful word (`"human"`)**—meaning `"two-footed animal"` immediately excludes `"not-human"`, trapping contradiction-deniers inside their own meaningful utterance (`"otherwise a man is a trireme and a wall — no better than a vegetable!"`).',
        teachingTakeaway:
          '**`Γ.4` Negative Demonstration:** Direct proof = begs the question (`lacks paideia`); **Elenctic proof** = utter ONE meaningful word ⇒ already bound to **LNC**!',
        explanationHi:
          '`Γ.4` (`1006a6–b34`) में सीधा सबूत इसलिए नहीं चल सकता क्योंकि हर सही तर्क पहले ही LNC को मानकर चलता है। इसलिए **Elenctic Proof** विरोधी से सिर्फ एक सार्थक शब्द बोलने को कहता है—उसी से तय हो जाता है कि वह हर उल्टी बात को एक नहीं मान सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Paraconsistent Reversal',
            whyTempting:
              'Totally inverts Aristotle.',
            refutation:
              'Aristotle crowns LNC as the **most certain of all principles** (`1005b18`)!',
          },
          1: {
            trapName: 'Poetic Irrationalism',
            whyTempting:
              'Invented nonsense.',
            refutation:
              'Book Γ relies purely on analytical ontology and semantics.',
          },
          2: {
            trapName: 'Geometry Narrowing',
            whyTempting:
              'Missed universal scope.',
            refutation:
              'Because LNC governs **ALL Being *qua* Being** (`not merely math triangles`), First Philosophy guards it universally (`Γ.3`).',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Book Γ.5: Solving Flux & Contraries via Potentiality vs. Actuality',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Ch. 5 (1009a22–38)',
        stem: 'How does **Aristotle (`Metaphysics Book Γ.5`)** resolve Heraclitean/Anaxagorean anxieties (`"Look, cold water becomes warm and living seeds become trees—doesn’t change prove P and ¬P hold simultaneously?!"`) without violating LNC?',
        stemHi: '**Aristotle (`Metaphysics Book Γ.5`)** Heraclitus और Anaxagoras की इस उलझन को बिना LNC तोड़े कैसे सुलझाते हैं कि *"देखो, ठंडा पानी गर्म हो जाता है और बीज पेड़ बन जाता है—तो क्या बदलाव से P और ¬P एक साथ सच साबित नहीं होते?"*',
        options: [
          'By distinguishing **Potentiality (*dynamis*)** from **Actuality (*energeia*)**: the exact same subject can hold contrary determinations **potentially (`capable of turning cold OR hot`)**, yet NEVER both simultaneously in full realized **actuality**!',
          'By denying change or growth ever takes place inside real nature (`adopting Parmenides completely`).',
          'By declaring Protagoras right that every contradictory hallucination is true simultaneously.',
          'By asserting water never cools or warms anywhere in physics.',
        ],
        optionsHi: [
          '**Potentiality (*dynamis*)** और **Actuality (*energeia*)** का फर्क करके: एक ही चीज़ में दो उल्टे गुण **संभावना (potentiality)** में तो हो सकते हैं, पर पूरे **वास्तव (actuality)** में एक ही समय पर दोनों कभी नहीं हो सकते।',
          'प्रकृति में किसी भी बदलाव या विकास को पूरी तरह नकार कर (`Parmenides को मानकर`)।',
          'Protagoras को सही मानकर कि हर विरोधाभासी भ्रम एक साथ सच है।',
          'यह दावा करके कि पानी कभी ठंडा या गर्म होता ही नहीं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Classic Aristotelian modal cure (`Γ.5, 1009a32–36`)! Pre-Socratics (`seeing one thing come out of opposites`) wrongly concluded everything ALREADY held both opposites simultaneously in act (`violation of LNC`). Splitting **Dynamis (`potential contrariety`)** from **Energeia (`determinate actual state`)** rescues real physical change *while* protecting LNC cleanly!',
        teachingTakeaway:
          '**Modal Safeguard (`Γ.5`):** **Dynamis (`Potentiality`)** explains becoming; **Energeia (`Actuality`)** preserves **LNC** (`cannot BE hot and cold in act at identical instant & respect`)!',
        explanationHi:
          '`Γ.5` (`1009a32–36`) का यह बहुत साफ हल है: पुराने विचारकों ने बदलाव देखकर मान लिया कि चीज़ों में दोनों उल्टे गुण पहले से *actually* मौजूद हैं। Aristotle बताते हैं कि वे केवल *potentially (`dynamis`)* होते हैं, *actually (`energeia`)* एक साथ कभी नहीं।',
        distractorAnalysis: {
          1: {
            trapName: 'Eleatic Freeze Error',
            whyTempting:
              'Confuses Aristotle with Parmenides.',
            refutation:
              'Aristotle *refutes* Parmenidean changelessness right in `Γ.8` alongside Heraclitean pure flux!',
          },
          2: {
            trapName: 'Protagorean Capitulation',
            whyTempting:
              'Flips `Γ.5–6` upside-down.',
            refutation:
              'Aristotle destroys Protagorean *"all appearances true"* relativism cleanly via self-refutation!',
          },
          3: {
            trapName: 'Empirical Absurdity',
            whyTempting:
              'Silly claim.',
            refutation:
              'Physics studies real thermal change cleanly via potentiality/actuality.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Book Γ.6–7: Self-Refutation of Extreme Relativism & Correspondence Truth',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Chs. 6–7 (1011a–1012a)',
        stem: 'Which classic **Correspondence Definition of Truth** appears directly inside **Book Gamma Chapter 7 (`1011b25`)** while Aristotle defends the **Law of Excluded Middle (`LEM`)**?',
        stemHi: '**Book Gamma Chapter 7 (`1011b25`)** में **Law of Excluded Middle (`LEM`)** का बचाव करते हुए Aristotle सच (**Correspondence Definition of Truth**) की कौन-सी मशहूर परिभाषा देते हैं?',
        options: [
          '"Truth is simply whatever seems most emotionally soothing to ruling politicians."',
          '**"To say of what IS that it IS NOT, or of what IS NOT that it IS, is FALSE; while to say of what IS that it IS, and of what IS NOT that it IS NOT, is TRUE."**',
          '"Every proposition possesses a third neutral truth-value halfway between Yes and No."',
          '"All claims made by every speaker in history are simultaneously equally true (`Heraclitus`) AND equally false (`Anaxagoras`)."',
        ],
        optionsHi: [
          '"सच बस वही है जो राज करने वाले नेताओं को सुनने में अच्छा लगे।"',
          '**"जो है उसे कहना कि वह नहीं है, या जो नहीं है उसे कहना कि वह है—झूठ है; जबकि जो है उसे कहना कि वह है, और जो नहीं है उसे कहना कि वह नहीं है—सच है।"**',
          '"हर वाक्य में हाँ और ना के बीच एक तीसरा बीच का सच हमेशा होता है।"',
          '"इतिहास में हर बोलने वाले के सारे दावे एक साथ बराबर सच और बराबर झूठ हैं।"',
        ],
        correctIndex: 1,
        correctExplanation:
          'Immortal textbook sentence (`Metaphysics Γ.7, 1011b25–27`!) grounding **Correspondence Theory of Truth** inside **LEM** (`"There cannot be an intermediate between contradictories"`): truth tracks objective being (`saying of what IS that it IS`), destroying *both* `"everything is true"` and `"everything is false"` (`which trivially refutes itself unless its own thesis is false!`).',
        teachingTakeaway:
          '**`Γ.7` Correspondence Anchor:** Saying of what **IS** that it **IS** = **True**; **no third middle** between contradictory affirmation and denial (`LEM`)!',
        explanationHi:
          '`Γ.7` (`1011b25–27`) का यह क्लासिक वाक्य Correspondence Theory of Truth की नींव रखता है। इसी आधार पर Aristotle दिखाते हैं कि हाँ और ना के बीच कोई तीसरा मध्यवर्ती सच (`LEM` के खिलाफ) नहीं हो सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Protagorean Sophistry',
            whyTempting:
              'Reflects Thrasymachus/Protagoras.',
            refutation:
              'Aristotle explicitly refutes `"appearances alone define truth"` in `Γ.5–6`!',
          },
          2: {
            trapName: 'Anti-LEM Claim',
            whyTempting:
              'Directly negates `Γ.7`!',
            refutation:
              '`Γ.7` literally opens *"There cannot be an intermediate between contradictories (`metaxy antiphaseōs`)"*!',
          },
          3: {
            trapName: 'Self-Refuting Extremes',
            whyTempting:
              'Cites the exact two absurdities `Γ.8` refutes.',
            refutation:
              'Both `"All true"` and `"All false"` self-refute cleanly (`if ALL false, then that very thesis is false!`).',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Book Γ.4 Pragmatic Argument (`Why Skeptic Walks Straight vs. Cliff`)',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Ch. 4 (1008b12–27)',
        stem: '**Assertion (A):** Right beside his semantic signification proof in **`Γ.4`**, Aristotle advances an unforgettable **pragmatic–action proof** demonstrating that no human denier of LNC genuinely lives by their proclaimed skepticism.\n**Reason (R):** Because if walking straight to the city of Megara held zero distinction from staying home or falling straight down a rocky well/precipice, the LNC-denier would stroll indifferently off cliffs—yet in practice even radical skeptics carefully dodge pits and seek doctors for illness (`revealing underlying belief in determinate essences`).',
        stemHi: '**Assertion (A):** `Γ.4` में शब्दों के अर्थ वाले सबूत के ठीक साथ Aristotle एक **व्यावहारिक काम (pragmatic-action)** वाला सबूत भी देते हैं कि कोई भी इंसान असल जिंदगी में LNC का इनकार करके जी नहीं सकता।\n**Reason (R):** क्योंकि अगर Megara शहर पैदल जाने में और घर बैठने या सीधे किसी गहरे कुएँ/खाई में गिर जाने में कोई फर्क न होता, तो LNC न मानने वाला बेपरवाही से गड्ढे में गिर पड़ता—लेकिन असल में कट्टर संदेहवादी भी गड्ढों से बचकर चलते हैं और बीमार होने पर डॉक्टर के पास जाते हैं (`जो दिखाता है कि वे अंदर से पक्की पहचान मानते हैं`)।',
        options: [
          'Both (A) and (R) are true, yet (R) argues everyone jumps cheerfully down rocky wells.',
          '(A) is false because Aristotle never mentions Megara or jumping down wells anywhere in Metaphysics.',
          'Both (A) and (R) are true, and (R) captures `1008b14`’s famous pragmatic refutation accurately.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, पर (R) कहता है कि हर कोई खुशी से कुएँ में कूद जाता है।',
          '(A) गलत है क्योंकि Aristotle ने Metaphysics में कभी Megara या कुएँ का जिक्र नहीं किया।',
          '(A) और (R) दोनों सही हैं, और (R) `1008b14` के इस मशहूर व्यावहारिक खंडन को बिल्कुल सही बताता है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Textual delight from **`Γ.4, 1008b12–27`**! Before Hume wrote *"nature breaks excessive Pyrrhonism at backgammon tables,"* Aristotle proved the identical insight in Megara: *"Why does a man walk to Megara rather than staying home thinking he walked—and why does he step carefully around a well or precipice instead of walking cleanly straight in?!"* Action exposes the skeptic’s **living involuntary commitment to LNC**!',
        teachingTakeaway:
          '**Megara Well Proof (`1008b14`):** Skeptics dodge pits & take medicine—proving **practical action obeys LNC** even while mouths shout denial!',
        explanationHi:
          '`Γ.4` (`1008b12–27`) में Aristotle पूछते हैं कि अगर हर बात बराबर है तो कोई इंसान घर पर बैठे रहने के बजाय सचमुच पैदल चलकर Megara क्यों जाता है और रास्ते के कुएँ से बचकर क्यों निकलता है? इंसान के रोज़मर्रा के काम खुद LNC के प्रति उसकी पक्की आस्था साबित करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Inverted Action',
            whyTempting:
              'Didn’t read (R).',
            refutation:
              '(R) explicitly notes skeptics *carefully dodge* wells!',
          },
          1: {
            trapName: 'Textual Ignorance',
            whyTempting:
              'Assumes `Γ.4` stayed purely abstract.',
            refutation:
              'Megara and dodging wells (`phrear`) literally appear verbatim at `1008b14–16`!',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Missed pragmatic argument.',
            refutation:
              'Both claims match `Γ.4` directly.',
          },
        },
      },

      // --- UNIT 4 (Targets: 3, 0, 1, 2, 3) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Book Z.3: The "Stripping Away" Refutation of Bare Matter as Primary Substance',
        sourceAnchor: 'Aristotle, Metaphysics Book Z, Ch. 3 (1029a10–30, Bostock 1994)',
        stem: 'Why does **Aristotle (`Metaphysics Book Zeta Ch. 3`)** eliminate bare **Matter (`hypokeimenon` left after stripping length, breadth, color, and shape)** as the primary winner for **Substance (*Ousia*)**?',
        stemHi: '**Aristotle (`Metaphysics Book Zeta Ch. 3`)** लंबाई, चौड़ाई, रंग और आकार हटा देने के बाद बचने वाले कोरे **Matter (`hypokeimenon`)** को **Primary Substance (*Ousia*)** की दौड़ से क्यों बाहर कर देते हैं?',
        options: [
          'Because solid physical bronze cannot ever exist inside human sculpture workshops.',
          'Because Aristotle considers Formless Prime Matter completely identical to Platonic eternal divine Reason.',
          'Because Aristotle abandons all interest in physical bronze, flesh, or bones permanently in Book Eta.',
          'Because once all determinate limits and forms get stripped off mentally, bare Matter remains indeterminate (`possessing neither **Separability (*chōriston*)** nor determinate **Thisness (*tode ti*)**`), whereas Form and Composite better fulfill both hallmarks of *Ousia*!',
        ],
        optionsHi: [
          'क्योंकि ठोस भौतिक काँसा मूर्तिकारों की दुकान में कभी मिल ही नहीं सकता।',
          'क्योंकि Aristotle आकारहीन Prime Matter को Plato के शाश्वत दिव्य विवेक के बराबर मानते हैं।',
          'क्योंकि Book Eta में Aristotle भौतिक काँसे, माँस और हड्डियों से हमेशा के लिए मुँह मोड़ लेते हैं।',
          'क्योंकि सारी सीमाएँ और आकार दिमागी तौर पर हटा लेने पर कोरा Matter अनिश्चित रह जाता है (`जिसमें न **Separability (*chōriston*)** बचती है न तयशुदा **Thisness (*tode ti*)**`), जबकि Form और Composite *Ousia* की दोनों शर्तों को बेहतर पूरा करते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Exact **`Z.3` (`1029a26–30`)** elimination logic! Following the **"being the ultimate underlying subject (`hypokeimenon`)"** candidate strictly too far strips away length, quality, and shape—reducing Matter to sheer unintelligible nothing-determinate! Because genuine primary **Ousia** MUST be **Separable (`chōriston`)** and a **Determinate Individual This (`tode ti`)**, **`Z.3`** pivots Aristotle’s quest decisively toward **Essence & Form (`Z.4–17`)**!',
        teachingTakeaway:
          '**`Z.3` Stripping Verdict:** Pure featureless substratum fails **Separability (`chōriston`) & Thisness (`tode ti`)** ⇒ Bare Matter ≠ Primary *Ousia*!',
        explanationHi:
          '`Z.3` (`1029a26–30`) दिखाता है कि अगर हर गुण और आकार उतार दें तो नीचे बचा कोरा *hypokeimenon* (Prime Matter) बिल्कुल बे-पहचान हो जाता है। चूँकि Primary *Ousia* को स्वतंत्र (`chōriston`) और खास `this` (`tode ti`) होना चाहिए, कोरा Matter यह दर्जा नहीं पा सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Physical Denial',
            whyTempting:
              'Misreads Z.3 as anti-matter skepticism.',
            refutation:
              'Bronze remains real proximate matter (`H.1` calls matter *"substance potentially"*), just NOT *primary* substance!',
          },
          1: {
            trapName: 'Total Reversal',
            whyTempting:
              'Confuses lowest indeterminacy with highest Form.',
            refutation:
              'Bare matter is pure *unformed indeterminacy*—exact opposite of divine *Nous*!',
          },
          2: {
            trapName: 'Eta Erasure Error',
            whyTempting:
              'Forgets Book H restores proximate matter respectfully.',
            refutation:
              'Book `H.1–6` centers sensible hylomorphic composites (`Matter + Form`) thoughtfully!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Book Z.13: Why "No Universal Can Be Substance"',
        sourceAnchor: 'Aristotle, Metaphysics Book Z, Ch. 13 (1038b8–1039a23, Bostock 1994)',
        stem: 'Which central thesis of **Plato’s Theory of Forms** does **Aristotle (`Metaphysics Z.13`)** directly shatter by arguing **"No Universal (*katholou*) can be Substance (*Ousia*)"**?',
        stemHi: '**"कोई भी Universal (*katholou*) Substance (*Ousia*) नहीं हो सकता"**—यह तर्क देकर **Aristotle (`Metaphysics Z.13`)** **Plato के Theory of Forms** की किस मुख्य बात को सीधे तोड़ते हैं?',
        options: [
          'He refutes Platonism’s claim that **shared separate Universals (`"Humanity-Itself"`) count as true Substances**, proving a thing’s *ousia* must be **peculiar (*idion*) to it and a definite "This" (*tode ti*)**, whereas universals predicate across many individuals as common kinds (**"Such" / *poionde***).',
          'He proves mathematical concepts like triangle or circle hold zero rational meaning anywhere.',
          'He argues concrete individual animals (`Socrates, horses`) actually vanish cleanly outside human speech.',
          'He endorses Platonic *Third-Man* regresses as coherent metaphysical foundations.',
        ],
        optionsHi: [
          'वे Plato के इस दावे को खारिज करते हैं कि **साझा अलग Universals (`"Humanity-Itself"`) असली Substances हैं**, और साबित करते हैं कि किसी चीज़ का *ousia* सिर्फ **उसी का खास (*idion*) और एक पक्का "This" (*tode ti*)** होना चाहिए, जबकि universals कई चीज़ों में आम किस्म (**"Such" / *poionde***) बताते हैं।',
          'वे साबित करते हैं कि त्रिभुज या वृत्त जैसे गणितीय विचारों का कहीं कोई तार्किक अर्थ नहीं होता।',
          'वे तर्क देते हैं कि Socrates या घोड़े जैसे ठोस जानवर इंसानी बोलचाल से बाहर गायब हो जाते हैं।',
          'वे Plato के *Third-Man* अनंत सिलसिले को एक मजबूत दार्शनिक आधार मान लेते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Text-book **Zeta 13 (`1038b8–35`)** takedown of Platonic separate Universals! Because **Substance (`ousia`)** of X is *uniquely proper to X* (`else Socrates & Plato merge numerically into one shared substance!`) and designates a definite **`tode ti` ("this individual")** rather than **`poionde` ("such-a-kind")**, universal shared kinds **cannot be substances**!',
        teachingTakeaway:
          '**`Z.13` Knock-Out:** **Universal (*katholou*)** = shared by many (`"Such"` / *poionde*); **Substance (*Ousia*)** = peculiar (*idion*) & `"This"` (*tode ti*) ⇒ **Zero Universal = Ousia**!',
        explanationHi:
          '`Zeta 13` (`1038b8–35`) में Aristotle Plato के अलग Universals पर सीधा हमला करते हैं। अगर दो लोगों का *Ousia* एक ही साझा Universal हो जाए, तो वे दोनों एक ही बन जाएँगे; इसलिए *Ousia* को हमेशा खास (`idion`) और तयशुदा व्यक्ति (`tode ti`) होना जरूरी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-Math Misreading',
            whyTempting:
              'Thinks rejecting Form-Substances destroys math.',
            refutation:
              'Aristotle treats geometry cleanly via mental abstraction (`Metaphysics M–N`), not separate Platonic Forms.',
          },
          2: {
            trapName: 'Individual Erasure',
            whyTempting:
              'Opposite result!',
            refutation:
              'Z.13 defends concrete determinate `"This"` individuals against detached abstract universals!',
          },
          3: {
            trapName: 'Third-Man Reversal',
            whyTempting:
              'Flipped critique into endorsement.',
            refutation:
              'Aristotle explicitly uses the **Third Man** (`1039a2`) as *reductio* proving universals aren’t substances!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Book Z.17: The Syllable "BA" & Form as Causal Principle of Unity',
        sourceAnchor: 'Aristotle, Metaphysics Book Z, Ch. 17 (1041b11–33, Bostock 1994)',
        stem: 'What philosophical breakthrough does **Aristotle’s famous syllable example (`"BA"` vs. `"B + A"`)** in **`Metaphysics Zeta 17`** prove about **Primary Substance (`Ousia`)**?',
        stemHi: '**`Metaphysics Zeta 17`** में **Aristotle के मशहूर अक्षर-समूह उदाहरण (`"BA"` बनाम `"B + A"`)** से **Primary Substance (`Ousia`)** के बारे में कौन-सी बड़ी बात साबित होती है?',
        options: [
          'That physical ink letters literally weigh more when written consecutively without spaces.',
          'That **Form (`Eidos / Primary Substance`) IS NOT just another loose material piece piled beside flesh or bricks**, because adding `"structure"` as another element would demand infinite extra glue; rather Form acts as the **unifying functional Formal Cause explaining WHY parts form a unified living whole!**',
          'That human beings are literally mere disorganized piles of loose skin and carbon atoms without unity.',
          'That syllables possess eternal disembodied Platonic existence apart from speech.',
        ],
        optionsHi: [
          'कि स्याही से लिखे अक्षर जब बिना जगह छोड़े साथ लिखे जाते हैं तो उनका वजन बढ़ जाता है।',
          'कि **Form (`Eidos / Primary Substance`) ईंटों या अक्षरों के बगल में रखा कोई एक और अलग भौतिक टुकड़ा नहीं है**, क्योंकि `"structure"` को एक और टुकड़ा मानने पर उसे जोड़ने के लिए अनंत गोंद चाहिए होगी; बल्कि Form वह **एकजुट करने वाला Formal Cause है जो बताता है कि हिस्से मिलकर एक जीवित पूरी चीज़ *क्यों* बनाते हैं**।',
          'कि इंसान सचमुच बिना किसी एकता के ढीली चमड़ी और कार्बन के कणों के महज ढेर हैं।',
          'कि अक्षर बोलचाल से अलग होकर शाश्वत रूप से Plato की दुनिया में रहते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Magnificent **`Z.17` (`1041b11–33`)**! Destroying reductionist atomism cleanly: if `"BA"` were solely `{B, A}` (`pure elements`), knocking `"BA"` apart couldn’t leave `"B"` and `"A"` intact while `"BA"` vanished! Yet treating `"Order/Form"` as a *third element brick* `{B, A, Order}` repeats the exact regress (`what binds B, A, and Order?!`). Hence **Primary Ousia = the non-elemental Formal/Explanatory Cause organizing Matter into an active structured whole!**',
        teachingTakeaway:
          '**`"BA"` ≠ `{B + A}` (`Z.17`):** Adding `"Order"` as a 3rd material piece triggers **infinite regress** ⇒ **Form = Organizing Cause of Being**!',
        explanationHi:
          '`Z.17` (`1041b11–33`) दिखाता है कि `"BA"` केवल `B` और `A` का ढेर नहीं है। लेकिन अगर इनके बीच की व्यवस्था (`Order/Form`) को तीसरा भौतिक टुकड़ा मान लें, तो फिर तीनों को जोड़ने वाला चौथा टुकड़ा ढूँढना पड़ेगा—इसलिए **Form** टुकड़ा नहीं, बल्कि जोड़ने वाला कारण है।',
        distractorAnalysis: {
          0: {
            trapName: 'Weight Literalism',
            whyTempting:
              'Silly.',
            refutation:
              'Structural unity, not ink mass.',
          },
          2: {
            trapName: 'Heap Atomism',
            whyTempting:
              'Exactly what `Z.17` destroys!',
            refutation:
              'Aristotle explicitly contrasts true unified substances (`syllables, flesh, humans`) against mere dead heaps (`soros`, `1041b12`)!',
          },
          3: {
            trapName: 'Platonist Flip',
            whyTempting:
              'Detaches `eidos` outside things again.',
            refutation:
              'Z.17 defines Form specifically as **immanent causal structure** of the unified thing!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Book Eta (H.6): Dissolving the Matter–Form Glue Problem via Dynamis & Energeia',
        sourceAnchor: 'Aristotle, Metaphysics Book Eta (H), Ch. 6 (1045a7–b23, Bostock 1994)',
        stem: 'In **Metaphysics Book Eta Chapter 6 (`1045b`)**, how does **Aristotle** eliminate the chronic puzzle asking *"What glues Matter (`e.g. bronze` / `Genus`) onto Form (`sphere-shape` / `Differentia`)?"*',
        stemHi: '**Metaphysics Book Eta Chapter 6 (`1045b`)** में, **Aristotle** इस पुरानी पहेली को कैसे खत्म करते हैं कि *"Matter (`जैसे काँसा / Genus`) को Form (`गोले का आकार / Differentia`) से क्या चिपकाता है?"*',
        options: [
          'By discovering an invisible celestial Platonic Form called "Cosmic Adhesive" holding every brick together.',
          'By admitting concrete composite statues and living animals hold zero genuine unity (`pure illusions`).',
          'By proving **Proximate Matter (`bronze`) IS Potentiality (*dynamis*) and Form (`sphere`) IS Actuality (*energeia*) of the exact same reality**—requiring **zero third-party glue** because potential capacity and realized fulfillment are intrinsically ONE!',
          'By claiming dead corpses and living humans share identical active functional unity.',
        ],
        optionsHi: [
          '"Cosmic Adhesive" नाम का एक अदृश्य आकाशीय Platonic Form खोजकर जो हर ईंट को जोड़े रखता है।',
          'यह मानकर कि काँसे की मूर्तियों और जीवित जानवरों में कोई असली एकता नहीं होती (`वे सिर्फ भ्रम हैं`)।',
          'यह साबित करके कि **Proximate Matter (`काँसा`) Potentiality (*dynamis*) है और Form (`गोला`) ठीक उसी चीज़ की Actuality (*energeia*) है**—इसलिए किसी **तीसरे गोंद की जरूरत ही नहीं** क्योंकि क्षमता और उसका पूरा होना अपने आप में एक ही हैं।',
          'यह दावा करके कि मुर्दा शरीर और जिंदा इंसान में एक ही जैसी सक्रिय कार्य-एकता होती है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Text-book crowning achievement of **Book Eta `H.6` (`1045b17–21`)**: asking `"Why is the bronze sphere ONE?"` resembles asking *"Why are potentiality-for-roundness and actual-roundness of this bronze ONE?"* They aren’t two separate static toys waiting for external supernatural cement (**Platonic participation `methexis`** fails cleanly!)—they represent **one substance considered across *Dynamis* (Matter/Genus) and *Energeia* (Form/Differentia)**!',
        teachingTakeaway:
          '**`H.6` Hylomorphic Triumph:** **Matter (`Dynamis`) + Form (`Energeia`)** = **Two phases of ONE reality**, vanishing Plato’s eternal participation puzzle!',
        explanationHi:
          '`H.6` (`1045b17–21`) का यह निचोड़ है कि यह पूछना कि काँसा और गोलापन एक क्यों हैं, वैसा ही है जैसे पूछना कि गोल होने की क्षमता (`dynamis`) और असली गोलापन (`energeia`) एक क्यों हैं। ये दो अलग चीज़ें नहीं बल्कि एक ही हकीकत के दो पहलू हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Third-Glue Regress Trap',
            whyTempting:
              'Mocks Plato’s participation.',
            refutation:
              'H.6 explicitly mocks invent-a-word fixes (`"participation"`, `"communion"`, `"bond"`) as futile verbiage (`1045b8`)!',
          },
          1: {
            trapName: 'Aggregate Skepticism',
            whyTempting:
              'Denied composite unity.',
            refutation:
              '`H.6` positively *vindicates* unity of both composite things and definitions!',
          },
          3: {
            trapName: 'Biological Homonymy Confusion',
            whyTempting:
              'Forgot `De Anima / Z.10` caveat (`Bostock`).',
            refutation:
              'Dead corpses lose Soul-actuality (`only homonymously human!`)—which is **Bostock’s famous refinement** testing living vs. bronze matter.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Scholarly Crux & Full DSE 9 Synthesis (`Bostock 1994`: Z.13 vs. Z.17 / Books A–H)',
        sourceAnchor: 'Metaphysics Books A–H; David Bostock (1994), Clarendon Press',
        stem: 'Audit three landmark philosophical points unifying **DSE 9 (*Aristotle’s Metaphysics*)**:\n(I) As **David Bostock (1994)** underlines, **`Z.13` (`No Universal is Substance`)** creates a famous interpretive crux against **`Z.17` (`Primary Substance = Form`)** and **Book `B` (`Knowledge grasps Universals`)**—leading scholars to debate **Individual Forms (*tode ti*, Frede–Patzig)** vs. non-Platonic **Species-Forms**.\n(II) **Book `Z.4–6`** identifies each primary substance directly with its own **Essence (*to ti ēn einai*)**, eliminating Platonic dualistic separation.\n(III) Notice **Book Eta Ch. 2** distinguishes substances purely via dead random matter without considering active function (`like Threshold vs. Lintel position`).\nWhich propositions hold accurately?',
        stemHi: '**DSE 9 (*Aristotle’s Metaphysics*)** को जोड़ने वाले इन तीन अहम बिंदुओं को परखिए:\n(I) **David Bostock (1994)** दिखाते हैं कि **`Z.13` (`No Universal is Substance`)**, **`Z.17` (`Primary Substance = Form`)** और **Book `B` (`ज्ञान Universals का होता है`)** के बीच एक मशहूर तनाव पैदा करता है—जिससे विद्वान **Individual Forms (*tode ti*, Frede–Patzig)** बनाम गैर-Platonic **Species-Forms** पर बहस करते हैं।\n(II) **Book `Z.4–6`** हर primary substance को सीधे उसके अपने **Essence (*to ti ēn einai*)** के बराबर मानता है, जिससे Plato का दोहरापन खत्म होता है।\n(III) **Book Eta Ch. 2** पदार्थों को बिना उनके काम या सक्रिय रूप (`जैसे देहली और चौखट की स्थिति`) को देखे सिर्फ बेजान Matter से अलग करता है।\nकौन-से कथन सही हैं?',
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
          '(I) and (II) highlight the finest **Book Z** scholarship (`Bostock 1994; Frede–Patzig`): **`Z.6`** prevents infinite self-alienation by equating primary substances with their Essences, while **`Z.13 ↔ Z.17`** triggers the legendary Individual-vs.-Universal Form puzzle! Statement (III) reverses **`Book H.2`** directly—where **Threshold vs. Lintel** literally teaches **functional/positional Form-actuality (`not bare dead timber`) distinguishes household realities**!',
        teachingTakeaway:
          '**DSE 9 Apex (`Bostock Z–H`):** **`Z.6`** (`Ousia = Essence`) + **`Z.13/17`** (`Individual vs. Universal Form` crux) + **`H.2`** (`Threshold vs. Lintel = Functional Actuality`)!',
        explanationHi:
          'कथन (I) `Book Z` के सबसे गहरे विद्वत्तापूर्ण विवाद (`Bostock 1994; Frede–Patzig`) को सही पकड़ता है, और (II) `Z.6` के substance-essence एकता सिद्धांत को। लेकिन (III) गलत है क्योंकि `H.2` में देहली (`threshold`) और चौखट (`lintel`) का फर्क उनकी स्थिति और काम (`actuality`) से ही किया गया है, न कि सिर्फ बेजान Matter से।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed `Z.6` Identity',
            whyTempting:
              'Focused solely on `Z.13` crux.',
            refutation:
              '(II) captures **`Z.6`’s key anti-Platonic theorem** (`1031a–1032a`).',
          },
          1: {
            trapName: 'Missed `Z.13` Scholarly Crux',
            whyTempting:
              'Skipped Bostock commentary dilemma.',
            refutation:
              '(I) summarizes the central modern commentary debate on Book Zeta!',
          },
          2: {
            trapName: 'Inverted `H.2` Threshold Example in (III)',
            whyTempting:
              'Didn’t verify polarity on `H.2`.',
            refutation:
              '`H.2` explicitly uses **Threshold vs. Lintel** to prove **structural arrangement/actuality**, NOT dead wood alone, defines substance!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Epistemic Ascent & Four Causes (Metaphysics Book Alpha)',
        instruction: 'Match each Book Alpha concept cleanly with its exact philosophical characterization.',
        instructionHi:
          'Book Alpha की हर अवधारणा को उसके सही दार्शनिक विवरण से मिलाइए।',
        columnAHeader: 'Term / Predecessor',
        columnBHeader: 'Aristotelian Role (Book A)',
        pairs: [
          {
            id: 'p1',
            left: 'Empeiria (`A.1`)',
            right: 'Practical memory of particulars knowing THAT treatments cure without grasping universal causal WHY',
            rationale: 'Frequently heals specific individuals well yet cannot systematically teach universal theory.',
            rationaleHi:
              '`A.1` में **Empeiria** सिर्फ खास उदाहरणों की याद पर चलती है जो इलाज तो कर सकती है पर `WHY` न जानने से सिखाई नहीं जा सकती।',
          },
          {
            id: 'p2',
            left: 'Sophía / First Philosophy (`A.2`)',
            right: 'Most universal, teachable, disinterested science of highest first causes born of thauma wonder',
            rationale: 'Called the only free science because it pursues knowledge strictly for its own sake.',
            rationaleHi:
              '`A.2` की **Sophía / First Philosophy** हैरानी (*thauma*) से पैदा होकर किसी कामचलाऊ स्वार्थ के बजाय अपने लिए सबसे ऊँचे कारण खोजती है।',
          },
          {
            id: 'p3',
            left: 'Ionians (`Thales, Anaximenes`)',
            right: 'Detected passive Material Causes like water and air while omitting Efficient source of change',
            rationale: 'Praised as early pioneers yet unable to explain dynamic generation.',
            rationaleHi:
              '**Ionians (`Thales, Anaximenes`)** ने पानी या हवा जैसा निष्क्रिय Material Cause तो पहचाना, पर बदलाव शुरू करने वाला Efficient Cause छोड़ दिया।',
          },
          {
            id: 'p4',
            left: 'Plato’s Forms Critique (`A.6 & A.9`)',
            right: 'Posited Formal patterns yet failed to explain dynamic Efficient generation inside physical becoming',
            rationale: 'Also generated fatal duplication regresses (Third Man) according to Book A.9.',
            rationaleHi:
              '`A.6 & A.9` में **Plato के Forms** पर यही आलोचना है कि वे गति पैदा करने वाले Efficient Cause को नहीं समझाते और *Third Man* regress खड़ा करते हैं।',
          },
          {
            id: 'p5',
            left: 'Book A.10 Exhaustiveness Verdict',
            right: 'Concludes all predecessors spoke lispingly across these exact Four Causes without a fifth',
            rationale: 'Establishes Aristotle’s Material–Formal–Efficient–Final framework as complete.',
            rationaleHi:
              '`A.10` का निष्कर्ष यही है कि सभी पुराने विचारकों ने इन्हीं चार कारणों पर तुतलाते हुए बात की, और कोई पाँचवाँ cause नहीं है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Regresses (`α.1–3`) & Dialectical Knots (`Book Beta`)',
        instruction: 'Match each Book Alpha the Little or Book Beta concept precisely with its function.',
        instructionHi:
          'Book Alpha the Little और Book Beta की हर अवधारणा को उसके सही काम से मिलाइए।',
        columnAHeader: 'Principle / Textual Element',
        columnBHeader: 'Philosophical Function',
        pairs: [
          {
            id: 'p1',
            left: 'Bats’ Eyes Facing Sunlight (`α.1`)',
            right: 'Illustrates that things clearest intrinsically by nature initially dazzle mortal human intellects',
            rationale: 'Explains why metaphysics seems hard without collapsing into skepticism.',
            rationaleHi:
              '`α.1` में **चमगादड़ की आँखें** दिखाती हैं कि सबसे साफ बुनियादी सच भी हमारी कमजोरी के कारण शुरू में चकाचौंध पैदा करते हैं।',
          },
          {
            id: 'p2',
            left: 'Akribologia Rule (`α.3`)',
            right: 'Forbids demanding pure mathematical exactness inside sciences involving shifting physical matter',
            rationale: 'Matches philosophical rigor appropriately to immaterial vs. physical objects.',
            rationaleHi:
              '`α.3` का **Akribologia** नियम भौतिक और बदलते विषयों में शुद्ध गणित जैसी कठोर सटीकता माँगने से रोकता है।',
          },
          {
            id: 'p3',
            left: 'Formal & Final Regress Bans (`α.2`)',
            right: 'Proves infinite goal chains empty purpose and infinite definitions destroy rational epistēmē',
            rationale: 'Establishes definite un-derived archai across all four explanatory lines.',
            rationaleHi:
              '`α.2` के **Formal & Final Regress Bans** साबित करते हैं कि अनंत लक्ष्य और अनंत परिभाषाएँ काम और *epistēmē* दोनों को खत्म कर देते हैं।',
          },
          {
            id: 'p4',
            left: 'Method of Aporiai (`Book B.1`)',
            right: 'Stages balanced opposing dilemmas like untying tangled knots before rushing to solutions',
            rationale: 'Gives philosophy an objective radar showing whether later answers genuinely solve puzzles.',
            rationaleHi:
              '`Book B.1` का **Method of Aporiai** पहले दोनों तरफ के मजबूत तर्क रखकर उलझनों को साफ दिखाता है, जैसे गाँठ खोलने से पहले उसे देखना।',
          },
          {
            id: 'p5',
            left: 'Beta Aporia #8 (`Knowledge vs. Particulars`)',
            right: 'Collides individual sensible reality against universal knowledge requirements, guiding Book Z',
            rationale: 'Leads directly to Aristotle’s Form-cause solution replacing separate Platonic Forms.',
            rationaleHi:
              '**Beta Aporia #8** ठोस व्यक्तियों और universal ज्ञान के बीच टकराव खड़ा करके सीधे `Book Z` के समाधान की राह तैयार करता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Being qua Being, Pros Hen & LNC Defence (`Book Gamma`)',
        instruction: 'Match each Book Gamma concept cleanly with its precise ontological or logical teaching.',
        instructionHi:
          'Book Gamma की हर अवधारणा को उसकी सही तार्किक या ontological शिक्षा से मिलाइए।',
        columnAHeader: 'Gamma Concept / Argument',
        columnBHeader: 'Exact Teaching (Book Γ)',
        pairs: [
          {
            id: 'p1',
            left: 'Pros Hen Focal Meaning (`Γ.2`)',
            right: 'Unifies diverse senses of Being by pointing focally to primary Substance like Healthy points to health',
            rationale: 'Rescues unified Ontology without making Being an impossible single biological genus.',
            rationaleHi:
              '`Γ.2` का **Pros Hen** बिना Being को एक biological genus बनाए सभी गुणों को **Ousia** की ओर मोड़कर एक विज्ञान बनाता है।',
          },
          {
            id: 'p2',
            left: 'Rejection of Direct LNC Proof (`Γ.4`)',
            right: 'Warns requesting syllogistic demonstration of the first axiom exhibits circularity and lack of paideia',
            rationale: 'Every valid deduction must already assume non-contradiction to operate.',
            rationaleHi:
              '`Γ.4` में **LNC के सीधे सबूत से इनकार** इसलिए है क्योंकि बुनियादी नियम को सिद्ध करने के लिए उसी का सहारा लेना पड़ता है।',
          },
          {
            id: 'p3',
            left: 'Elenctic Signification Trap (`Γ.4`)',
            right: 'Forces denier to signify ONE definite word like Human, immediately presupposing non-contradiction',
            rationale: 'Preventing language collapse where human equals trireme, wall, and silent vegetable.',
            rationaleHi:
              '**Elenctic Signification Trap** विरोधी से बस एक पक्का शब्द (`Human`) बोलवाकर साबित करता है कि वह पहले से LNC मान रहा है।',
          },
          {
            id: 'p4',
            left: 'Megara Well Pragmatic Test (`1008b`)',
            right: 'Notes even vocal LNC deniers carefully walk around pits rather than jumping indifferently off cliffs',
            rationale: 'Demonstrates involuntary practical commitment to determinate natures.',
            rationaleHi:
              '`1008b` का **Megara Well Test** दिखाता है कि LNC को न मानने का दावा करने वाले भी असल जीवन में कुएँ से बचकर ही चलते हैं।',
          },
          {
            id: 'p5',
            left: 'Dynamis vs. Energeia Fix (`Γ.5`)',
            right: 'Explains change cleanly as contrary potentiality without allowing simultaneous actual contradictions',
            rationale: 'Disarms Heraclitean flux and Protagorean relativism while upholding LEM and Correspondence Truth.',
            rationaleHi:
              '`Γ.5` में **Dynamis vs. Energeia** का फर्क बदलाव को बिना एक साथ विरोधाभास माने समझाकर Heraclitus और Protagoras को रोकता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Primary Ousia, Forms & Hylomorphic Unity (`Books Zeta & Eta`)',
        instruction: 'Match each Book Z or H argument accurately with Bostock’s Clarendon text analysis.',
        instructionHi:
          'Book Z और H के हर तर्क को Bostock के विश्लेषण से सही मिलाइए।',
        columnAHeader: 'Zeta / Eta Concept',
        columnBHeader: 'Metaphysical Contribution',
        pairs: [
          {
            id: 'p1',
            left: 'Z.3 Stripping Test (`Bare Matter`)',
            right: 'Eliminates indeterminate Prime Matter as primary ousia for lacking Separability and Thisness',
            rationale: 'Redirects search decisively toward Essence and Form in Books Z.4–17.',
            rationaleHi:
              '`Z.3` का **Stripping Test** कोरे Prime Matter को Separability और Thisness न होने की वजह से primary *ousia* की दौड़ से बाहर करता है।',
          },
          {
            id: 'p2',
            left: 'Z.6 Identity of Substance & Essence',
            right: 'Equates primary substances directly with their essences to prevent Platonic separation regresses',
            rationale: 'Ensures Socrates’s own defining nature isn’t an external duplicate floating elsewhere.',
            rationaleHi:
              '`Z.6` हर primary substance को उसके **Essence** के बराबर मानता है ताकि Plato की तरह वह खुद से अलग होकर regress में न फँसे।',
          },
          {
            id: 'p3',
            left: 'Z.13 Critique of Universals (`Idion / Tode Ti`)',
            right: 'Proves shared predicates cannot be primary substance because ousia is unique and determinate',
            rationale: 'Shatters Platonic Forms while igniting the scholarly Individual-vs.-Species Form debate.',
            rationaleHi:
              '`Z.13` साबित करता है कि साझा **Universals** किसी चीज़ के खास और पक्के *tode ti* न होने के कारण primary substance नहीं हो सकते।',
          },
          {
            id: 'p4',
            left: 'Z.17 Syllable BA Argument',
            right: 'Demonstrates Form is the non-elemental causal principle unifying parts rather than an extra material brick',
            rationale: 'Stops infinite structural-glue regresses while distinguishing living things from loose heaps.',
            rationaleHi:
              '`Z.17` का **Syllable BA** तर्क दिखाता है कि **Form** ईंटों के बीच रखा कोई अतिरिक्त टुकड़ा नहीं बल्कि उन्हें एक करने वाला कारण है।',
          },
          {
            id: 'p5',
            left: 'H.6 Potentiality–Actuality Unity',
            right: 'Dissolves the Matter–Form bond problem by treating proximate Matter as Dynamis and Form as Energeia',
            rationale: 'Unifies both concrete bronze spheres and Genus–Differentia definitions without Platonic glue.',
            rationaleHi:
              '`H.6` में **Proximate Matter = Dynamis** और **Form = Energeia** मान लेने से बिना बाहरी गोंद के मूर्ति और परिभाषा दोनों एक हो जाते हैं।',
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
          'Trace Aristotle’s cognitive ascent from perception to **Wisdom (*Sophía*)** in **`Metaphysics A.1–2`**, clarifying why he awards **`Empeiria`** practical effectiveness yet crowns **`Sophía`** as `"the only free science"` (`including his reply to divine jealousy`).',
        questionHi:
          '**`Metaphysics A.1–2`** में इंद्रिय-अनुभव से **Wisdom (*Sophía*)** तक Aristotle की ज्ञान-सीढ़ी समझाइए, और साफ कीजिए कि वे **`Empeiria`** को व्यावहारिक असर देते हुए भी **`Sophía`** को `"the only free science"` क्यों कहते हैं (ईश्वर की ईर्ष्या पर उनके जवाब सहित)।',
        keyTermsToInclude: [
          'Aisthēsis → Mnēmē → Empeiria → Technē → Sophía',
          'Knowing THAT vs. Knowing WHY (teachability)',
          'Thauma (Wonder) & Egyptian leisure',
          '"The only free science" (own sake)',
          '"Poets tell many lies" (no divine envy)',
        ],
        answerOutline: [
          'Map the 5-step climb (`A.1`): sensation → memory → empirical experience (`knowing THAT`) → universal craft/knowledge (`knowing WHY, teachable`) → disinterested **Wisdom (`Sophía`)**.',
          'Note Aristotle’s crucial practical caveat (`981a13`): *regarding isolated concrete treatments*, seasoned experience beats un-practiced book knowledge—yet theoretical Wisdom surpasses habit by knowing **universal first causes**.',
          'Explain why `Sophía`, rooted in wonder (*thauma*), stands as **"the only free science"** (`exists purely for its own sake, dismisses poetic fear of jealous gods`).',
        ],
        modelAnswer:
          'Opening **Metaphysics Book Alpha (`A.1–2`)** with *"All men by nature desire to know,"* **Aristotle** orders human cognition dynamically upward: animal **sensation (*aisthēsis*)** feeds **memory (*mnēmē*)**, which condenses across repeated encounters into practical **experience (*empeiria*)** (`knowing THAT this bitter bark cooled Socrates and Callias`). Interestingly, Aristotle notes honestly (`981a13`) that in isolated clinical practice, experienced practitioners often outperform abstract theorists who ignore concrete particulars! Nevertheless, **craft/science (*technē / epistēmē*)** ranks higher in wisdom because grasping **universal causes (*WHY* remedies work)** enables flexible innovation and **teaching**.\n\nCrowning the summit, **Wisdom (*Sophía*)** investigates the **most universal first principles and highest causes** (*born of **thauma**, philosophical wonder once material leisure like Egyptian astronomy opens*!). Rejecting poets’ superstitious warnings about `"divine jealousy"` (*"poets tell many lies"*, `983a2`), Aristotle honors `Sophía` as **"the only free science"**: unlike utilitarian arts serving external necessities (`food, clothing`), First Philosophy pursues contemplation strictly **for its own intrinsic worth**—at once the science **fitting for God to possess** and studying divine First Causes.',
        simpleAnswerHi:
          'Aristotle `A.1` में दिखाते हैं कि जानवरों की इंद्रियाँ (`aisthēsis`) और याददाश्त (`mnēmē`) मिलकर इंसान में अनुभव (**Empeiria**) बनाती हैं, जिससे पता चलता है *कि* कोई दवा काम करती है। हालांकि अकेले मरीज को ठीक करने में अनुभवी वैद्य किताबी नौसिखिए से बेहतर काम कर सकता है (`981a13`), फिर भी **Technē / Epistēmē** ज़्यादा ऊँची है क्योंकि वह कारण (`WHY`) जानती है और सिखाई जा सकती है। इससे ऊपर **Sophía** है जो हैरानी (`thauma`) से शुरू होती है और किसी कामचलाऊ फायदे के बजाय सिर्फ जानने के लिए पढ़ी जाती है—इसलिए इसे `"the only free science"` कहा जाता है। `A.2` में Aristotle कवियों के इस डर को `"poets tell many lies"` कहकर हटाते हैं कि ईश्वर ज्ञान से जलन रखते हैं, और बताते हैं कि यह विज्ञान ईश्वर के पास होने और ईश्वर से जुड़े होने के कारण सबसे दिव्य है।',
        examinerNote:
          'Check accurate mention of **practitioners outperforming dry novices on isolated singulars (`981a13`)** plus both **`thauma`** and **"only free science."**',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Chs. 1–2 (W. D. Ross 1934)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Explain Aristotle’s **Four Causes (*aitiai*)** in **Book Alpha (`A.3 & A.10`)** and evaluate his diagnostic claim that Ionians, Anaxagoras/Empedocles, and Plato merely spoke `"lispingly"` (`psellizomenoi`) toward his complete causal framework.',
        questionHi:
          '**Book Alpha (`A.3 & A.10`)** में Aristotle के **Four Causes (*aitiai*)** समझाइए और उनके इस दावे की जाँच कीजिए कि Ionians, Anaxagoras/Empedocles और Plato उनके पूरे ढाँचे की ओर बस `"तुतलाते हुए"` (`psellizomenoi`) इशारा कर रहे थे।',
        keyTermsToInclude: [
          'Aitiai (explanatory reasons answering "Why?")',
          'Material, Formal, Efficient, Final Causes',
          'Ionians (Material monism limitation)',
          'Empedocles/Anaxagoras (crude Efficient deus ex machina)',
          'Plato’s Forms (Formal without Efficient motion)',
        ],
        answerOutline: [
          'Define **Four Causes (*aitiai*)**: **Material** (`substrate`), **Formal** (`essence/pattern`), **Efficient** (`originator of motion`), **Final** (`telos / good aimed at`).',
          'Trace Aristotle’s audit (`A.3–10`): *(i)* Milesians explained solely *material* substrates without showing why transformation occurs; *(ii)* Empedocles (`Love/Strife`) & Anaxagoras (`Nous`) stumbled vaguely upon *Efficient* movers like `"untrained boxers"`; *(iii)* Plato seized *Formal* exemplars (`plus Great-and-Small matter`) yet left separate static Forms incapable of producing Efficient physical becoming (`missing Final teleology too`).',
          'State **`A.10` conclusion** (`"spoke lispingly"`, no 5th cause) balanced carefully with modern historians’ warning against reading Pre-Socratics strictly backward through Aristotelian categories.',
        ],
        modelAnswer:
          'Across Chapters 3 through 10 of **Metaphysics Book Alpha**, **Aristotle** turns historical philosophy directly into dialectical preparation for ontology, arguing full scientific understanding (**epistēmē**) of any composite entity requires **Four Causes (*aitiai* — modes of answering "Why?")**: **(1) Material** (*that out of which*, bronze), **(2) Formal** (*definitional essence/pattern*, statue form), **(3) Efficient** (*primary source initiating change*, sculptor), and **(4) Final** (*end/telos for whose sake*, civic honor or natural biological maturity).\n\nAuditing earlier Greek traditions through this lens (`A.3 & A.10`), Aristotle praises pioneers while exposing systematic gaps:\n- **Ionians (`Thales, Anaximenes`):** Recognized solely **Material** principles (`water, air`), failing to explain *why* passive water shifts into fire or flesh (*lacking Efficient agency*).\n- **Empedocles & Anaxagoras (`Love/Strife, Nous`):** Glanced blindly toward **Efficient** power, yet deployed *Nous* awkwardly *"like untrained boxers landing lucky accidental blows"* (`falling back purely onto mechanical collisions whenever convenient`).\n- **Plato (`A.6 & A.9`):** Elevated intelligible **Formal** causes (*Forms*) cleanly above sensory flux, yet by **separating static Forms outside concrete particulars**, left Plato powerless to explain **Efficient generation** (`what puts Form into changing physical matter?`) or dynamic **Final purpose**.\n\nConcluding **`A.10` (`993a15`)**, Aristotle argues predecessors merely **"spoke lispingly (*psellizomenē*)"** about these four causes—never discovering a fifth distinct factor. While contemporary scholars rightly caution Aristotle occasionally reframes Pre-Socratic cosmology into his own idiom, his four-cause synthesis forged Western metaphysics’ most durable analytical baseline.',
        simpleAnswerHi:
          'Aristotle कहते हैं कि किसी चीज़ का पूरा वैज्ञानिक ज्ञान (**epistēmē**) पाने के लिए चार कारण (`aitiai`) जानने जरूरी हैं: **Material** (`किस चीज़ से बना`), **Formal** (`क्या रूप/परिभाषा है`), **Efficient** (`बदलाव किसने शुरू किया`), और **Final** (`किस मकसद से बना`)। `A.3–10` में वे दिखाते हैं कि Milesians ने सिर्फ Material substrate देखा, Empedocles और Anaxagoras ने बिना ठीक इस्तेमाल किए अधूरा Efficient कारण छुआ (`untrained boxers`), और Plato के Forms में Formal व Material तो आए पर दुनिया में बदलाव लाने वाला Efficient कारण गायब रहा। `A.10` में वे दावा करते हैं कि सभी पुराने विचारकों ने इन चार कारणों के बाहर कोई पाँचवाँ कारण नहीं खोजा और वे मानो बच्चों की तरह तुतलाकर बोल रहे थे। परीक्षक की नजर से यह भी जोड़ना जरूरी है कि आधुनिक इतिहासकारों की आलोचना के बावजूद Aristotle यह इतिहास सिर्फ अपनी `Book B` की बहस तैयार करने के लिए dialectically इस्तेमाल करते हैं।',
        examinerNote:
          'Make sure *all four causes* are contrasted explicitly against **Milesians (`Material`)**, **Anaxagoras/Empedocles (`untrained boxers / Efficient`)**, and **Plato (`separate Forms lacking Efficient generation`)**.',
        sourceAnchor: 'Aristotle, Metaphysics Book A, Chs. 3 & 10 (Ross 1934)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **Aristotle’s (`α.2`) causal-regress argument** banning infinite intermediate chains across the Four Causes, clarifying the crucial distinction between **vertical simultaneous dependence** and **eternal cosmic cycles**.',
        questionHi:
          'चारों कारणों में अनंत कड़ियों को रोकने वाला **Aristotle का (`α.2`) causal-regress argument** लिखिए, और एक ही समय टिकाने वाली **vertical dependence** तथा **शाश्वत ब्रह्मांड के चक्रों (eternal cosmic cycles)** के बीच का जरूरी फर्क साफ कीजिए।',
        keyTermsToInclude: [
          'First → Intermediate → Last triadic rule',
          'Material, Efficient, Final & Formal regresses',
          'Destruction of Purpose (Final) & Epistēmē (Formal)',
          'Vertical per se vs. Horizontal eternal time cycles',
          'Archai (Un-derived First Principles)',
        ],
        answerOutline: [
          'Present **`α.2` triadic engine**: inside *First → Intermediate → Last*, intermediate instruments possess zero causal force without a genuine *First*; removing First leaves infinitely many intermediates = zero cause.',
          'Show specific collapses: infinite **Final** regresses erase *any good/telos* (`killing rational action`); infinite **Formal** regresses forbid completing finite definitions (`killing epistēmē`).',
          'Add subtle scholarly check: `α.2` forbids infinite **vertical *per se* sustaining chains**, remaining consistent with Aristotle’s belief in an **eternal past cosmos** (`accidental cyclical transformations`).',
        ],
        modelAnswer:
          'In **Book Alpha the Little Chapter 2 (`α.2, 994a1–b31`)**, **Aristotle** demonstrates that explaining reality rationally requires terminating causes in primary un-derived **First Principles (*archai*)**—banning infinite regresses across all four causes.\n\nAnalytically, in any dependent triad **First → Intermediate → Last**, **First** causes Intermediate, and Intermediate carries force purely instrumentally. If a series possessed *no First Term* (`extending back infinitely`), **every member becomes purely intermediate** (`receiving power solely from an un-supplied prior link`), yielding **zero active Efficient causation** (`no motion ever initiates`), **zero Final *Telos*** (`acting infinitely without a good destroys rational deliberation`), **exhausted Material origination**, and **zero Formal definition (`epistēmē`)** (`because finite human minds cannot traverse infinitely many sub-definitions to understand an essence!`).\n\nCrucially, as **W. D. Ross** and **Aquinas** note alongside `α.2`’s distinction of cyclical boy-to-man transformations, banning infinite ***per se* hierarchical dependence (`First → Intermediate`)** contradicts neither circular atmospheric change nor Aristotle’s eternal physical universe—proving eternal cosmos requires timeless vertical **Unmoved First Causes**.',
        simpleAnswerHi:
          '`α.2` (`994a1–b31`) में Aristotle `First → Intermediate → Last` की कड़ी से दिखाते हैं कि बीच वाली हर चीज़ सिर्फ First के सहारे काम करती है—इसलिए अगर कोई First Term न हो तो बीच की अनंत कड़ियाँ भी बेअसर हो जाएँगी और कुछ पैदा ही नहीं होगा। इसी तरह **Material** और **Efficient** के अलावा अनंत **Final** लक्ष्य समझदारी भरे काम (`telos`) को खत्म कर देते हैं, और अनंत **Formal** हिस्से परिभाषा को रोककर **epistēmē** को असंभव बनाते हैं। इसका मतलब यह नहीं कि Aristotle ब्रह्मांड की शुरुआत मानते हैं—वे `Physics VIII` में शाश्वत समय और `बाप-बेटे` या `पानी-हवा` जैसे *horizontal* चक्रों को स्वीकार करते हैं। `α.2` केवल एक साथ ऊपर-नीचे टिकाने वाली *vertical per se* अनंत कड़ियों को रोकता है ताकि हर कारण की श्रृंखला एक पक्के **archē** पर टिक सके।',
        examinerNote:
          'Include **all four causal domains (`Material, Efficient, Final, Formal`)** and preserve the **vertical hierarchical vs. horizontal temporal cycles** nuance.',
        sourceAnchor: 'Aristotle, Metaphysics Book α, Ch. 2 (994a1–b31)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Analyze the architectural continuity uniting **Book Beta’s (`B`) Method of *Aporiai*** with **Book Gamma’s (`Γ`) Unified Science of *Being qua Being* (`Pros Hen`), Defence of LNC (`Γ.4`), and Critique of Relativism (`Γ.5–8`)**—demonstrating exactly how Aristotle unties the opening methodological knots of First Philosophy.',
        questionHi:
          '**Book Beta (`B`) के Method of *Aporiai*** और **Book Gamma (`Γ`) के *Being qua Being* (`Pros Hen`), LNC के बचाव (`Γ.4`) व Relativism की आलोचना (`Γ.5–8`)** के बीच के गहरे जुड़ाव का विश्लेषण कीजिए—और दिखाइए कि Aristotle First Philosophy की शुरुआती गाँठें कैसे खोलते हैं।',
        keyTermsToInclude: [
          'Method of Aporiai (Book B.1 "untying the knot")',
          'Aporiai 1–4 (Causes, Axioms, Substances, Contraries)',
          'Being qua Being & Non-Genus Problem (Γ.1–2)',
          'Pros Hen Focal Unity ("Healthy" -> Ousia)',
          'Elenctic Signification Proof of LNC (Γ.4 / Megara pit)',
          'Potentiality–Actuality Cure for Flux & Γ.7 LEM / Truth',
        ],
        answerOutline: [
          '**Introduction**: Rejecting disconnected readings of *Metaphysics*—proving **Book Beta’s 15 *Aporiai*** form the explicit dialectical agenda systematically unlocked in **Book Gamma** (`Aporiai 1–4`) and **Books Z–H** (`Aporiai 5–15`).',
          '**Part 1 — Staging the Knots (`Book Beta`)**: Explain *why* Aristotle balances opposing arguments (`B.1`: knot, direction, judge metaphors), spotlighting **Aporiai 1–4** (`can ONE science study all 4 causes, all substances, logical axioms like LNC, AND contraries like One/Same/Other?`) alongside **Aporia 7 (`Being as Genus`)**.',
          '**Part 2 — Unlocking Unity via *Pros Hen* (`Γ.1–2`)**: Show why `"Being"` cannot be a univocal genus (`predicated of its own differences`), yet avoids scattered puns (`chance homonymy`) via **Focal Meaning (`pros hen`, `"Healthy"` → Substance `Ousia`)**—capturing Substances, Attributes, One/Many, and Contraries within ONE science of **Being *qua* Being**!',
          '**Part 3 — Unlocking Axioms & Refuting Skeptics (`Γ.3–8`)**: Unpack `Γ.4` **Elenctic Defence of LNC** (`cannot directly prove without paideia-lack/circularity; forcing skeptic to signify ONE definite word -> prevents trireme=man=vegetable chaos + Megara well pragmatic check`) plus `Γ.5–8` **Potentiality vs. Actuality (`dynamis/energeia`)** answering Heraclitus/Protagoras and establishing **LEM + Correspondence Truth (`Γ.7`)**.',
          '**Critical Synthesis**: Address **Duns Scotus’s univocity challenge** and modern **paraconsistent/dialetheist (`Priest`) objections** cleanly without surrendering Aristotle’s core ontological determinacy.',
        ],
        modelAnswer:
          '**1. From Tangled *Aporiai* to Unified First Philosophy:** Casual readers sometimes encounter *Metaphysics* Books Beta (`B`) and Gamma (`Γ`) as disconnected treatises (`one negative list of puzzles, one dry logic manual`). On closer inspection (`W. D. Ross 1934`), **Book Gamma systematically resolves the exact opening *Aporiai* knotted inside Book Beta**—transforming dialectical perplexity directly into the foundational charter of Western Ontology.\n\n**2. Book Beta’s Methodological Imperative (`B.1–6`):** Opening **Book Beta**, Aristotle states a cardinal rule of philosophical method: **you cannot untie a tangled rope blindly (`"nor recognize the treasure even if stumbled upon by luck"`)** without first hearing *both* competing attorneys across **~15 foundational *Aporiai***. Crucially, **the opening four *Aporiai*** threaten the very possibility of Metaphysics itself: *(1)* Can ONE science study all four heterogeneous causes? *(2)* Does that science study **both Substances AND logical axioms (`Law of Non-Contradiction`)**, or do axioms float elsewhere? *(3)* Can ONE science cover perishable stars and physical plants together? *(4)* Does it examine **attributes/contraries (`Same, Other, Equal`)** too? Worse still (`Aporia 7`), `"Being"` fails to work as an ordinary single Genus!\n\n**3. *Being qua Being* & The *Pros Hen* Solution (`Book Γ.1–2`):** Right at **`Γ.1` (`1003a21`)**, Aristotle announces a unified science studying **Being *qua* Being** (*to on hē on*)—cutting *all* reality universally rather than slicing narrow portions (`physics/math`). How does it escape `Aporia 7` (`Being isn’t a Genus` because differentiating properties like `"rational"` already *are* beings!)? In a stroke of semantic genius (**`Γ.2`**), Aristotle introduces ***Pros Hen* Focal Meaning**: just as `"healthy"` describes exercise, urine, diet, and humans *neither univocally identically nor by sheer accidental pun (`bank/bank`)*, **every category (`Quality, Quantity, Relation`) counts as Being strictly by pointing focally toward ONE central primary core—Substance (*Ousia*)!** Because studying any domain encompasses both its core and opposing privations (`health + disease`), **ONE science seamlessly studies Causes, Substances, Being/One (`convertible`), AND Contraries (`Same/Other`)**—solving `Aporiai 1, 3, and 4` cleanly (`and bridging universal Ontology toward `A.2`’s Theology of primary *Ousia*`!).\n\n**4. Axioms, LNC Elenchus & Refuting Relativism (`Γ.3–8`):** Solving **Aporia 2**, **`Γ.3`** proves universal logical axioms (`above all **LNC**: impossible for the same thing to belong and not belong simultaneously in the same respect`) belong squarely to Metaphysics *precisely because they hold across ALL Being qua Being*. Crucially in **`Γ.4`**, seeing that demanding direct syllogistic proof of LNC reveals poor training (*paideia*) and commits circularity, Aristotle mounts two devastating arguments:\n- **The Elenctic Signification Proof:** Simply demand the denier **signify ONE definite word** (`"Human"` = *"two-footed animal"*). Signifying *one determinate essence* instantly rules out `"not-human"` (`else every noun dissolves into infinite soup where human = trireme = wall, turning speech vegetable-mute!` — proving **LNC guards determinate Substance *Ousia***!).\n- **The Megara Practical Argument (`1008b14`):** No living skeptic jumps casually down dangerous wells (`treating pit = flat road`)—exposing involuntary practical adherence to non-contradiction!\nTurning in **`Γ.5–8`** against Heraclitus and Protagoras, Aristotle cures confusion over physical change by invoking **Potentiality (*dynamis*) vs. Actuality (*energeia*)** (`seeds harbor opposites *potentially*, never in simultaneous full *actuality*`), convicts global relativism of immediate self-refutation, and crowns **`Γ.7`** with the **Law of Excluded Middle (`LEM`)** grounded directly in his famous **Correspondence Definition of Truth** (`"saying of what IS that it IS"`).\n\n**5. Critical Evaluation Across Centuries:** Later scholastics (`Duns Scotus`) worried **pros hen** analogy still risks equivocation across divine–human syllogisms (`preferring thin univocal Being`), while contemporary **dialetheists (`Graham Priest`)** reject Aristotle’s leap from isolated Liar paradoxes straight to total Explosion (`"everything becomes true"`). Yet within Aristotelian substance realism, **Book Gamma’s linkage of *pros hen* Ontology with *elenctic* LNC** remains one of history’s mightiest justifications uniting logic, language, and metaphysics.',
        simpleAnswerHi:
          'Book Beta और Book Gamma अलग-अलग हिस्से नहीं हैं, बल्कि `Book B` वे 15 उलझी गाँठें (`aporiai`) बुनता है जिन्हें `Book Γ` (और बाद में `Z–H`) सिस्टम से खोलता है। `B.1` में Aristotle बताते हैं कि बिना गाँठ की उलझन देखे कोई नहीं जान सकता कि वह सही हल तक पहुँचा या नहीं, इसलिए `B` के पहले चार सवाल सीधे `Γ` का एजेंडा तय करते हैं। `Γ.1–2` में **Pros Hen ("Focal Meaning")** से `Being` को बिना एकसमान biological genus बनाए मुख्य **Ousia** के इर्द-गिर्द एक विज्ञान के रूप में जोड़ा जाता है (`जैसे "Healthy"`)। इसके बाद `Γ.3–8` में **LNC** का सीधा सबूत देने के बजाय **Elenctic Signification Trap (`"Human"`)** और **Megara के कुएँ** के व्यावहारिक उदाहरण से संदेहवाद तोड़ा जाता है, और **Dynamis–Energeia** तथा **Correspondence Truth** से Heraclitus व Protagoras का जवाब दिया जाता है। अंत में Duns Scotus (univocity) और Graham Priest (dialetheism) जैसी आधुनिक बहसों से इस मॉडल की ताकत दिखाई जा सकती है।',
        examinerNote:
          'This 20-mark architecture scores top band when **explicit links connect specific `Book B` Aporiai (`1–4, 7`) directly onto `Book Γ` (`Γ.2 pros hen, Γ.3 axioms, Γ.4 LNC elenchus/Megara, Γ.5 dynamis/energeia, Γ.7 LEM/Truth`)** plus **Scotus/Dialetheist** critical counters.',
        sourceAnchor: 'Aristotle, Metaphysics Books B & Γ (W. D. Ross 1934)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Aristotle’s (`Metaphysics Book Γ.4`) Elenctic Defence of the Law of Non-Contradiction (`LNC`)**, clarifying why direct demonstration fails and how the **Signification Challenge (`"Human"`)** + **Megara Pragmatic Check** defeat denial.',
        questionHi:
          '**Aristotle के (`Metaphysics Book Γ.4`) Elenctic Defence of the Law of Non-Contradiction (`LNC`)** को समझाइए—और साफ कीजिए कि सीधा सबूत क्यों फेल होता है तथा **Signification Challenge (`"Human"`)** और **Megara Pragmatic Check** विरोधी को कैसे हराते हैं।',
        keyTermsToInclude: [
          'LNC temporal & respect qualifiers (Γ.3)',
          'Direct apodeixis vs. Lack of Paideia (circularity)',
          'Apodeixai elenktikōs (Signification of one definite meaning)',
          'Collapse of Essence / Ousia ("human = trireme = vegetable")',
          'Megara well pragmatic check (1008b)',
        ],
        answerOutline: [
          'State **`Γ.3` LNC** cleanly (`cannot belong & not belong at same time & respect`) and explain why demanding direct syllogistic proof (`apodeixis`) lacks *paideia* (`assumes LNC already or triggers infinite regress`).',
          'Present **`Γ.4` Elenchus**: simply ask the opponent to **signify ONE definite term (`"Human"`)**—meaning X excludes not-X automatically (`destroying indefinite contradiction prevents collapsing into silent vegetables`).',
          'Add **Megara Well check (`1008b14`)**: practical action (`dodging wells, seeking doctors`) proves involuntary commitment to determinate truth.',
        ],
        modelAnswer:
          'In **Metaphysics Book Gamma (`Γ.3–4`)**, **Aristotle** establishes the **Law of Non-Contradiction (`LNC`)**—*"the same attribute cannot at the same time belong and not belong to the same subject and in the same respect"*—as the most certain principle grounding all **Being *qua* Being**.\n\nCrucially, Aristotle warns **`Γ.4, 1006a6`** that demanding direct deductive demonstration (**apodeixis**) of this ultimate axiom shows lack of education (*apaideusia*): every valid deduction presupposes LNC already, making direct proof circular! Instead, he executes an **Elenctic Defence (*apodeixai elenktikōs*)**: **merely ask the skeptic to utter ONE meaningful word (`"Human"`)** rather than assert complex theorems. Because signifying `"Human"` means something definite (`two-footed animal`), it inherently excludes `"not-human"`. Refusing determinate meaning turns every substance indiscriminately into every other (`"human = trireme = wall"`), collapsing coherent language into vegetation (`"no better than a plant!"`). Furthermore, in his famous **Megara pragmatic test (`1008b14`)**, Aristotle notes even fierce LNC deniers walk to Megara rather than staying home and step safely around deep wells instead of dropping off cliffs—exposing inescapable practical commitment to **LNC**!',
        simpleAnswerHi:
          '`Γ.3–4` में Aristotle LNC (`एक ही चीज़ पर एक ही समय और एक ही पहलू से कोई गुण हो और न भी हो, ऐसा नहीं हो सकता`) को सभी नियमों की सबसे पक्की नींव बताते हैं। वे कहते हैं कि इसका सीधा deductive सबूत माँगना *apaideusia* (तर्क की समझ न होना) है क्योंकि हर तर्क पहले ही LNC को मानकर चलता है, वरना बात circular हो जाएगी। इसलिए वे **Elenchus** चुनते हैं: विरोधी से बस **एक निश्चित शब्द** (`जैसे "Human"`) बोलने को कहा जाता है, जिसका पक्का अर्थ (`two-footed animal`) अपने आप उल्टे अर्थ से अलग रहेगा वरना बातचीत खत्म होकर इंसान पौधे जैसा मूक हो जाएगा। इसके साथ `1008b14` का **Megara Well Check** दिखाता है कि बोलने में LNC नकारने वाला भी कामकाज में कुएँ में गिरने के बजाय बचकर चलता है, जो साबित करता है कि वह अंदर से पक्की पहचान मानता है।',
        examinerNote:
          'Reward precise distinction between **Direct Demonstration (`rejected`)** and **Elenctic Signification Proof (`executed`)** plus mentioning *apaideusia* and *Megara wells*.',
        sourceAnchor: 'Aristotle, Metaphysics Book Γ, Chs. 3–4 (1005b–1008b)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Book Zeta’s (`Z.13` & `Z.17`, Bostock 1994)** twin milestones—the refutation of **Universals as Substance** and the positive characterization of **Form (`Eidos`) as Causal Principle (`"BA"` syllable)**—evaluating **David Bostock’s** highlight of the resulting **Individual-vs.-Universal Form paradox**.',
        questionHi:
          '**Book Zeta (`Z.13` और `Z.17`, Bostock 1994)** के दो बड़े पड़ावों—**Universals के Substance न होने** के तर्क और **Form (`Eidos`) के Causal Principle (`"BA"` syllable)** वाले रूप—का विश्लेषण कीजिए, और **David Bostock** द्वारा उठाए गए **Individual-vs.-Universal Form paradox** को परखिए।',
        keyTermsToInclude: [
          'Z.13 arguments (Idion, Subject condition, Tode Ti vs. Poionde)',
          'Critique of Platonic Third-Man',
          'Z.17 Syllable "BA" vs. heap (Cause of Being)',
          'Individual vs. Universal Form Crux (Frede–Patzig vs. Bostock)',
          'B.8 Epistemic Aporia connection',
        ],
        answerOutline: [
          'Present **`Z.13` (`No Universal is Ousia`)**: unfold why shared predicates (`katholou / poionde` "such") fail uniqueness (*idion*) and determinate *"thisness"* (*tode ti*), dismantling Platonic separate Forms.',
          'Present **`Z.17` (`Ousia as Formal Cause`)**: unpack the **"BA" syllable proof** showing **Form** organizes parts into living unified wholes rather than sitting as a physical extra brick (`stopping infinite-glue regress`).',
          'Confront the **Zeta Paradox (`Bostock 1994`)**: reconcile **`Z.13` (`anti-universal`)**, **`Z.17` (`Form = Ousia`)**, and **`Book B` (`epistēmē grasps Universals`)** via **Individual Forms (`Frede–Patzig`)** vs. **Specific Formal Roles (`without separate Platonic existence`)**.',
        ],
        modelAnswer:
          'The culminating chapters of **Metaphysics Book Zeta (`David Bostock 1994`)** forge Aristotle’s sharpest break with Platonism while exposing one of ancient philosophy’s subtlest interpretive tensions.\n\n**1. `Z.13` — Destroying Platonic Universals as Substance:** Attacking Plato’s claim that transcendent shared Kinds (`Humanity-Itself`) constitute primary reality, **`Z.13`** declares flatly **"no universal (*katholou*) can be substance (*ousia*)"**: *(a)* genuine *ousia* is **peculiar (*idion*)** to its bearer (`else Socrates and Plato become numerically identical!`), whereas universals belong commonly to many; *(b)* *ousia* stands as primary underlying **this (*tode ti*)** rather than a shared qualitative predicate (**"such" / *poionde***); and *(c)* building actual substances out of actual sub-substances unleashes endless **Third-Man** contradictions.\n\n**2. `Z.17` — Rebuilding *Ousia* as Explanatory Formal Cause:** Re-orienting the entire inquiry (`1041a6`), Aristotle asks *"WHY is this heap of flesh and bones (`or letters B + A`) a living human (`or the syllable **BA**`)?"* Clearly **`"BA"` isn’t bare `{B, A}` piled loose**! Nor can `"Form/Order"` act as an extra physical brick (`else you’d need a 4th brick sticking Order to B and A infinitely!` — `1041b19`). Thus **Form (*eidos*) IS NOT a thing-part—it is the non-elemental organizing Cause of Being (`archē`)** uniting material elements into integrated composites.\n\n**3. Bostock’s Zeta Paradox (`Individual vs. Universal Form`):** Wait—if **Primary Substance = Form (`Z.17`)**, yet **no Universal is Substance (`Z.13`)**, AND **`Book B Aporia 8` holds knowledge grasps *Universals***, isn’t Aristotelian Form both non-universal *and* universal?! **David Bostock (1994)** highlights the two rival rescues: **Frede & Patzig** argue Aristotelian Form *itself* is **numerically individual (`tode ti` — Socrates’s distinct soul-instance)**, whereas rivals view Form as **causal species-essence (`non-Platonic functional kind shared in formula without floating as a separate universal substance`)**. Either way, `Z.13–17` transfers ontological primacy decisively from dead separate Forms into **immanent functional Form**!',
        simpleAnswerHi:
          '`Book Z` के आखिरी हिस्सों में Aristotle पहले `Z.13` में Plato के अलग Universals पर सीधा वार करते हैं: कोई भी **Universal (`katholou`)** primary substance (`ousia`) नहीं हो सकता क्योंकि किसी चीज़ का *ousia* सिर्फ उसी का खास (**idion**) और एक तयशुदा `"this"` (**tode ti**) होता है, जबकि Universal कई चीज़ों में साझा `"such"` (**poionde**) रहता है। इसके बाद `Z.17` में वे `"BA"` अक्षर-समूह से दिखाते हैं कि **Form (`eidos`)** सामग्री के बगल में रखा कोई अतिरिक्त टुकड़ा नहीं है (वरना अनंत गोंद लगेगी), बल्कि वही असली **Formal Cause** है जो हिस्सों को जोड़कर एक पूरी चीज़ बनाता है। लेकिन जैसा **David Bostock (1994)** बताते हैं, यहाँ एक बड़ा तनाव पैदा होता है: अगर `Z.13` के हिसाब से कोई Universal substance नहीं है और `Z.17` के हिसाब से Form ही primary substance है, तो `Book B` का यह नियम कैसे बचेगा कि ज्ञान Universals का होता है? इसी गुत्थी को सुलझाने के लिए विद्वानों में **Individual Forms (`Frede–Patzig`)** बनाम साझा **Species-Forms** की बहस चलती है।',
        examinerNote:
          'Verify accurate presentation of **both `Z.13` (*tode ti / poionde*)** and **`Z.17` (`"BA"` non-elemental cause)** alongside **Bostock’s Form-Individuality debate**.',
        sourceAnchor: 'Aristotle, Metaphysics Book Z, Chs. 13 & 17 (David Bostock 1994 Clarendon Press)',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain how **Book Zeta Ch. 3 (`Stripping Test`)** eliminates bare Matter as primary substance, and how **Book Eta Ch. 6 (`H.6`)** nevertheless restores **Proximate Matter** constructively via **Potentiality (*dynamis*) and Actuality (*energeia*)**.',
        questionHi:
          'समझाइए कि कैसे **Book Zeta Ch. 3 (`Stripping Test`)** कोरे Matter को primary substance से हटाता है, और फिर **Book Eta Ch. 6 (`H.6`)** **Potentiality (*dynamis*) और Actuality (*energeia*)** के जरिए **Proximate Matter** को रचनात्मक तरीके से वापस जोड़ता है।',
        keyTermsToInclude: [
          'Z.3 Substratum stripping (Prime Matter)',
          'Separability (chōriston) & Thisness (tode ti)',
          'H.1–2 Proximate Matter & Threshold/Lintel actuality',
          'H.6 Dynamis (Potentiality) vs. Energeia (Actuality)',
          'Dissolving Platonic glue / Participation',
        ],
        answerOutline: [
          'Present **`Z.3` Stripping Away**: peeling lengths, qualities, and geometric forms off bronze leaves featureless indefinite substratum (`Prime Matter`) lacking both **Separability** and **Thisness (`tode ti`)** ⇒ fails as primary *ousia*.',
          'Present **`H.1–6` Hylomorphic Rehabilitation**: Matter holds status as **substance *in potentiality***; **`H.2`** shows structural functional arrangement (`Threshold vs. Lintel`) supplies unifying actuality.',
          'Conclude with **`H.6`**: because **Proximate Matter = *Dynamis*** and **Form = *Energeia*** of the exact same reality, asking `"what binds Matter and Form?"` vanishes without Platonic cement!',
        ],
        modelAnswer:
          'Across **Books Zeta and Eta (`Bostock 1994`)**, Aristotle executes a dazzling two-step reassessment of **Matter (*hylē*)**: rejecting naive reductive materialism in **`Z.3`**, yet integrating concrete proximate matter into seamless hylomorphic unity in **`H.6`**.\n\n**1. `Z.3` Elimination of Bare Matter:** Testing whether `"ultimate underlying subject"` (*hypokeimenon*) defines primary substance, Aristotle strips away quantity, sensible qualities, and form mentally—exposing mere featureless indeterminacy (`Prime Matter`). Because genuine **Ousia** requires **Separability (*chōriston*)** and determinate **Thisness (*tode ti*)**, stripped matter fails decisively (`privileging Form and Composite above raw stuff`).\n\n**2. `H.1–6` Hylomorphic Resolution:** Crucially, **Book Eta** avoids anti-material disdain: **`H.1`** honors physical stuff as **"substance potentially,"** while **`H.2`** shows functional actuality (`e.g. Threshold vs. Lintel position`) differentiates artifacts and living systems. Finally **`H.6` (`1045b17`)** shatters Plato’s unsolved dilemma (*"What glues bronze/body onto sphere-shape/soul?"*): **Proximate Matter (`bronze`) IS strictly *Potentiality (dynamis)*** for the **Form which IS its *Actuality (energeia)***—they are **one reality across possibility and fulfillment**, needing zero third-party glue!',
        simpleAnswerHi:
          '`Z.3` में Aristotle जाँचते हैं कि क्या सबसे नीचे का आधार (`hypokeimenon`) ही primary *ousia* है, लेकिन जब काँसे से लंबाई, रंग और आकार सब दिमागी तौर पर हटा दिए जाते हैं तो नीचे कोरा अनिश्चित Matter बचता है—जिसमें न स्वतंत्र अस्तित्व (`chōriston`) है और न खास पहचान (`tode ti`), इसलिए वह primary substance नहीं बन सकता। लेकिन `Books H.1–6` में Aristotle दिखाते हैं कि साधारण और तैयार **Proximate Matter** बेकार नहीं है, बल्कि क्षमता (`potentiality`) के रूप में substance का हिस्सा है (`H.2` में देहली और चौखट का फर्क भी सक्रिय काम से तय होता है)। आखिर में `H.6` इस पहेली को खत्म कर देता है कि काँसा और गोलापन जुड़ते कैसे हैं: चूँकि तैयार Matter खुद **Dynamis** है और Form उसकी **Energeia** है, दोनों एक ही चीज़ की दो अवस्थाएँ हैं और उन्हें जोड़ने के लिए किसी बाहरी Platonic गोंद की जरूरत नहीं पड़ती।',
        examinerNote:
          'Preserve strict contrast between **Z.3 (`bare stripped substratum ≠ primary ousia`)** and **H.6 (`proximate matter = dynamis united seamlessly to form-energeia`)**.',
        sourceAnchor: 'Aristotle, Metaphysics Books Z.3 & H.1–6 (David Bostock 1994)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Construct an overarching philosophical synthesis of **DSE 9 (*Aristotle’s Metaphysics*, Books `A, α, B, Γ, Z, H`)**, tracing how Aristotle moves from **human wonder (`thauma`) and the Four Causes (`A, α`)** through **Book Beta’s *Aporiai*** and **Book Gamma’s *Pros Hen* / Elenctic Logic (`Γ`)** to crown **Form-as-Actuality (*Ousia* in `Z` & `H`)**—critically evaluating **David Bostock’s (1994)** key commentaries on Books Z–H.',
        questionHi:
          '**DSE 9 (*Aristotle’s Metaphysics*, Books `A, α, B, Γ, Z, H`)** का एक पूरा दार्शनिक निचोड़ लिखिए—दिखाते हुए कि कैसे Aristotle **हैरानी (`thauma`) और Four Causes (`A, α`)** से शुरू होकर **Book Beta के *Aporiai*** और **Book Gamma के *Pros Hen* / Elenctic Logic (`Γ`)** से गुजरते हुए **`Z` और `H` में Form-as-Actuality (*Ousia*)** तक पहुँचते हैं—और **David Bostock (1994)** की मुख्य टिप्पणियों का मूल्यांकन कीजिए।',
        keyTermsToInclude: [
          'Wonder (Thauma) → Four Causes (A.1–10) & Finite Archai (α.2)',
          'Method of Aporiai (B.1) & Akribologia (α.3)',
          'Pros Hen Focal Being qua Being & Elenctic LNC (Γ.1–7)',
          'Z.3 Stripping Test & Z.6 Essence Identity',
          'Z.13 Anti-Universal vs. Z.17 "BA" Formal Cause Crux',
          'H.6 Dynamis–Energeia Unity & Bostock’s Artifact-vs.-Organism Caveat',
        ],
        answerOutline: [
          '**Introduction**: Unveiling the architectural coherence uniting Books `A–H` of *Metaphysics* into one progressive search answering *"What is Being?"*',
          '**Act I — From Wonder & Pre-Socratic Lisping to Regress Limits (`Books A & α`)**: Trace `A.1–2` ascent (`empeiria → sophía`), `A.3/10` Four-Cause audit (`diagnosing Ionian materialism and Plato’s motionless Forms`), `α.1–3` collaborative optimism (`"Bats’ eyes"` + domain-matched *akribologia*), and `α.2` vertical finite-regress proof establishing **First Principles (*archai*)**.',
          '**Act II — Staging Knots & Securing First Philosophy (`Books B & Γ`)**: Connect `Book B`’s balanced **~15 *Aporiai*** straight into **Book `Γ` (`Being qua Being`)**: *Pros Hen* focal meaning (`"Healthy"` → **Substance *Ousia***), **Elenctic Signification Proof of LNC (`Γ.4` + Megara well)**, and **Potentiality/Actuality** defending **LEM & Correspondence Truth (`Γ.5–7`)**.',
          '**Act III — Penetrating Primary *Ousia* (`Books Z & H`, Bostock 1994)**: Audit **`Z.3`**’s Stripping elimination of bare Prime Matter, **`Z.6`** uniting substance cleanly with **Essence (*to ti ēn einai*)**, **`Z.13`** refuting separate Platonic Universals (`idion / tode ti`), **`Z.17`** uncovering **Form as non-elemental Cause (`"BA"` syllable)**, and **`H.6`** sealing composite/definitional unity via **`Dynamis` (Matter/Genus) = `Energeia` (Form/Differentia)**.',
          '**Critical Evaluation (`Bostock 1994` & Contemporary Metaphysics)**: Weigh the **`Z.13 ↔ Z.17` Individual-vs.-Universal Form crux**, plus **Bostock’s caveat (`H.6` smooth bronze vs. dead-corpse biological homonymy)** and **Scotus/Dialetheism** dialogues.',
        ],
        modelAnswer:
          '**1. One Progressive Architectural Quest:** Rather than disjointed notes, **Aristotle’s *Metaphysics* (`Books A, α, B, Γ, Z, H`)** executes one tight philosophical ascent: beginning from everyday sense-experience and historical predecessors (**Unit 1**), proving finite foundations and knotting structural puzzles (**Unit 2**), securing unified ontology and logic (**Unit 3**), and excavating the innermost nature of **Substance (*Ousia*)** (**Unit 4**).\n\n**2. Act I — Wonder, Four Causes & Finite Grounds (`Books A & α`):** Rooted in natural curiosity and **wonder (*thauma*)**, Aristotle climbs in **`A.1–2`** past sensory habit (**empeiria** — useful on isolated particulars yet unable to explain *WHY*) and subordinate crafts up to **Wisdom (*Sophía*)**: `"the only free science"`, investigating highest causes purely for their own sake (`dismissing poetic fears of divine envy`). Surveying Pre-Socratics and Plato (`A.3 & A.10`), Aristotle proves earlier thinkers glimpsed dimly (`"lispingly"`) what only his **Four Causes (`Material, Formal, Efficient, Final`)** unify—while **`α.2`** demonstrates infinite *per se* intermediate causal/definitional regresses would abolish motion, rational purpose, and finite **epistēmē**, complemented in **`α.1 & α.3`** by epistemic humility (*"bats’ eyes"* before luminous nature) and **methodological exactness (*akribologia*)** forbidding mathematical reductionism inside material physics.\n\n**3. Act II — Dialectical Knots Unlocked by Focal Being & Logic (`Books B & Γ`):** Before proposing answers, **Book Beta (`B.1–6`)** insists philosophy **"untie the knot first"** via ~15 balanced *Aporiai* (`most poignantly: can ONE science cover all causes, substances, axioms, and universals vs. particulars?`). **Book Gamma (`Γ`)** unlocks the opening methodological knots cleanly:\n- **Pros Hen Focal Unity (`Γ.1–2`):** Though `"Being"` fails to work as one rigid biological Genus, it escapes scattered punning via **focal relation (`pros hen`)**: like `"healthy"` foods and complexions referencing bodily health, attributes exist *strictly in reference to one primary core*—**Substance (*Ousia*)**, uniting Ontology across Being, One, and Contraries.\n- **Elenctic Defence of LNC & LEM (`Γ.3–8`):** Showing direct syllogistic proof of LNC betrays lack of *paideia*, **`Γ.4`** corners skeptics cleanly: signifying **even ONE definite word (`"human"`)** automatically rules out `"not-human"` (`else language collapses into vegetable nonsense and Megara travelers would fall casually down wells!`). Paired with **`Γ.5–7`** splitting **Potentiality (*dynamis*) from Actuality (*energeia*)** to rescue physical change against Heraclitus/Protagoras, **Gamma** cements **Correspondence Truth** and logical foundations.\n\n**4. Act III — Dissecting *Ousia*: Matter, Essence, Form & Actuality (`Books Z & H`, Bostock 1994):** Following Gamma’s arrow straight onto **`Ousia`**, **Books Zeta and Eta** navigate the deepest strata of reality:\n- **Beyond Substratum Matter (`Z.3`):** Stripping quantities, qualities, and shapes exposes indeterminate bare Matter lacking **Separability (*chōriston*)** and **Thisness (*tode ti*)** (`eliminating crude materialism`).\n- **Essence & Anti-Platonism (`Z.4–6, 13`):** Equating primary substances identically with their **Essence (*to ti ēn einai*)** (`Z.6`), Aristotle delivers **`Z.13`’s knockout against Platonic Universals**: no shared general predicate (`"such"` / *poionde*) can be unique peculiar substance (*idion / tode ti*).\n- **Form as Causal Unity (`Z.17`) & Hylomorphic Resolution (`H.2–6`):** Using the syllable **`"BA"`** (`more than loose {B, A}`, yet requiring zero infinite third glue), **`Z.17`** crowns **immanent Formal Cause (`Eidos`)** organizing matter into unified wholes. Finally, **`H.6` (`1045b`)** unites **Zeta** seamlessly by mapping **Proximate Matter (`bronze` / `Genus`)** to **Potentiality (*dynamis*)** and **Form (`sphere` / `Differentia`)** to **Actuality (*energeia*)**—proving composite substances and definitions form intrinsic **unmediated unities**!\n\n**5. Critical Evaluation (`David Bostock 1994` Highlights):** Even after these masterpieces, **Bostock’s** lucid Oxford commentary underscores **two enduring philosophical cruxes** keeping Aristotle alive today: **(i) The `Z.13 ↔ Z.17` Form Paradox** (`how Form as primary Ousia satisfies both **tode ti** individuality [Frede–Patzig] and universal intelligibility [Aporia 8]`); and **(ii) Organism vs. Bronze in `H.6`** (`unlike dead bronze enduring neatly across sphere-shapes, living bodily flesh loses organic identity immediately upon Soul-departure, demanding De Anima’s dynamic teleology`). Coupled with modern engagements from **Duns Scotus** to **paraconsistent logic**, Aristotle’s six books stand unmatched as the structural bedrock of First Philosophy.',
        simpleAnswerHi:
          'Aristotle की *Metaphysics* (`A, α, B, Γ, Z, H`) बिखरे हुए नोट्स नहीं बल्कि एक के बाद एक चढ़ती हुई तार्किक इमारत है। पहले पड़ाव (`A & α`) में वे `empeiria` से `sophía` तक ज्ञान को ऊपर उठाते हैं, चार कारणों (`Four Causes`) से पुराने दार्शनिकों के अधूरेपन को जोड़ते हैं, और `α.1–3` में चमगादड़ की आँखों, `akribologia` तथा अनंत `vertical` कारणों की रोक से पक्के `archai` तय करते हैं। दूसरे पड़ाव (`B & Γ`) में `Book B` के 15 *aporiai* रास्ता तय करते हैं, जिन्हें `Γ.2` का **Pros Hen** (सब कुछ **Ousia** की तरफ) और `Γ.4–7` का **Elenctic LNC**, **Megara Well Test**, व **Dynamis–Energeia** संदेहवाद से बचाकर एक बुनियादी विज्ञान बनाते हैं। तीसरे पड़ाव (`Z & H`, Bostock 1994) में `Z.3` कोरे Matter को हटाता है, `Z.6` Substance और Essence को एक करता है, `Z.13` Plato के Universals को तोड़ता है, `Z.17` `"BA"` से Form को संगठन का कारण बताता है, और `H.6` `Dynamis–Energeia` से Matter-Form की एकता पूरी कर देता है। अंत में Bostock के उठाए `Z.13 ↔ Z.17` (Individual vs. Species Form) और जीवित ऊतकों (`flesh/bones`) वाले सवालों पर विचार करके इस पूरे पाठ्यक्रम को एक मजबूत समकालीन मूल्यांकन के साथ समेटना चाहिए।',
        examinerNote:
          'Top 20-mark responses seamlessly stitch **`A.1–10` (`empeiria/sophía/4 causes`) → `α.1–3` (`bats/regress/akribeia`) → `B` (`aporiai`) → `Γ` (`pros hen, elenctic LNC, Megara, Γ.7 truth`) → `Z–H` (`Z.3 stripping, Z.6, Z.13, Z.17 "BA", H.6 dynamis/energeia`)**, explicitly engaging **Bostock’s (1994)** dual cruxes.',
        sourceAnchor: 'Full DSE 9 Synthesis: Aristotle Metaphysics Books A, α, B, Γ, Z, H (Ross 1934; Bostock 1994)',
      },
    ],
  },
};

export default suite;

