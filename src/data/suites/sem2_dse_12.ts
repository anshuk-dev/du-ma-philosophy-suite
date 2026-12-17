import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_12',
  code: 'DSE 12',
  semester: 2,
  title: 'Philosophy of Perception',
  guideWords: 'OPENNESS — CONTENT — MULTIMODALITY',
  orientation: {
    simpleOverview:
      'Look at a shiny red apple on your desk: it feels as if your eyes open straight onto the apple itself, sitting out there in the room. Yet optical illusions, tilted coins looking oval, and vivid dreams force a dizzying question: if fake experiences can feel completely indistinguishable from real seeing, do we ever actually make direct contact with the world—or are we locked inside a mental theater of private impressions? Philosophy of Perception explores the central battleground between four competing answers. Unit 1 frames the core dilemma between openness to reality and the threat of illusion. Unit 2 weighs classical sense-datum theories against modern views that treat perception as carrying representational content like a sentence or map. Unit 3 champions naïve realism—the bold claim that real seeing literally includes external objects—alongside adverbialism and qualia. Finally, Unit 4 examines where raw perception ends, thinking begins, and how sight, hearing, and touch weave one unified world.',
    simpleOverviewHi:
      'अपनी मेज़ पर रखे चमकदार लाल सेब को देखिए: ऐसा लगता है मानो आपकी आँखें सीधे कमरे में रखे उस असली सेब से जुड़ गई हों। लेकिन optical illusions, तिरछे देखने पर अंडाकार दिखता गोल सिक्का और असली लगने वाले सपने एक चकराने वाला सवाल खड़ा करते हैं: अगर नकली अनुभव बिल्कुल असली देखने जैसा लग सकता है, तो क्या हम कभी सचमुच बाहरी दुनिया को सीधे छू पाते हैं — या हम अपने ही दिमाग के किसी बंद सिनेमा हॉल में निजी तस्वीरें देख रहे हैं? Philosophy of Perception में इसी के चार बड़े जवाबों की टक्कर होती है। Unit 1 सीधे जुड़ाव (openness) और भ्रम (illusion) के टकराव को समझाता है। Unit 2 पुराने Sense-Datum सिद्धांत की तुलना आधुनिक Content View (जहाँ अनुभव किसी नक्शे या वाक्य की तरह दुनिया को represent करता है) से करता है। Unit 3 Naïve Realism (असली देखना खुद बाहर की चीज़ों को शामिल करता है) के साथ Adverbialism और Qualia की जांच करता है, और Unit 4 देखता है कि कहाँ देखना खत्म होकर सोचना शुरू होता है और हमारी पांचों इंद्रियाँ कैसे मिलकर एक दुनिया बनाती हैं।',
    whatIsIt:
      '**Philosophy of Perception (`DU DSE 12`, New in NEP 2025–26, 4 Credits)** investigates the central puzzle of conscious sensory contact with reality: **how can perceptual experience deliver immediate direct access to mind-independent tables and apples (`Openness / Transparency`) when vivid illusions and hallucinations appear phenomenologically identical from the inside?** Guiding learners cleanly from **Tim Crane & Craig French (2021)** and **William Fish (2021)** on the Problem of Perception, through **Sense-Data (`Paul Snowdon 2015`)**, **Intentionalist Content (`Susanna Siegel 2010`, `Alex Byrne 2009`)**, **Naïve Realism & Relationalism (`John Campbell 2002`, `Harold Langsam 2017`)**, and **Adverbialism (`William Fish 2021`)**, the course concludes at the cognitive-neuroscience frontier with **Nes, Sundberg & Watzl (2021)** on the **Perception/Cognition border** and **Casey O’Callaghan (2017)** on **Multimodal Integration**.',
    whyItMatters:
      'Trace four sharp debates shaping **DSE 12**: *(1)* If dreaming or hallucinating a pink elephant can feel subjectively indistinguishable from really seeing one (`The Problem of Perception`, **Crane & French 2021**), does perceptual experience cease putting us in touch with physical apples (`falling back behind private Sense-Data`)? *(2)* When **Susanna Siegel (2010)** and **Alex Byrne (2009)** construe perception as bearing **accuracy-evaluable representational Content** (`"like mental propositions or maps"`), why does **John Campbell (2002)** retort that only a primitive **Acquaintance Relation** (`Naïve Realism`) explains how seeing *"that cup"* equips you for demonstrative thought? *(3)* Can **Adverbialism (`"sensing redly"`, Fish 2021 Ch. 4)** eliminate weird ghostly sense-datum objects without stumbling over **Frank Jackson’s Many-Property Problem** (`sensing a red square and a blue circle simultaneously`)? *(4)* Does expecting anger or race unconsciously change **what you literally *see* (`Cognitive Penetrability` — Nes, Sundberg & Watzl 2021)**, and how does hearing *and* seeing voices together (`McGurk effect`, **O’Callaghan 2017**) enhance perceptual precision?',
    unitArc:
      '**Unit 1 (*Introduction to the Philosophy of Perception*)** formulates the triadic puzzle of **Veridical, Illusory, and Hallucinatory experience** via **Crane & French (2021)** (`Phenomenal Principle`, `Common Kind` vs. `Disjunctivism`) and **William Fish (2021, Intro & Ch. 1)** (`Transparency, Phenomenal/Epistemological/Metaphysical constraints`). **Unit 2 (*Theories of Perception I*)** contrasts **Sense-Datum Theory** (**Paul Snowdon 2015**) against **Representationalism / Content View** (**Susanna Siegel 2010 Ch. 2** & **Alex Byrne 2009**). **Unit 3 (*Theories of Perception II*)** examines anti-representationalist **Naïve Realism / Relationalism** (**John Campbell 2002**, **Harold Langsam 2017**) alongside object-free **Adverbialism** (**William Fish 2021 Ch. 4**). **Unit 4 (*Perception, Cognition and More*)** interrogates the **Perception/Cognition border** (**Nes, Sundberg & Watzl 2021**) and **Multimodal Enhancement** (**Casey O’Callaghan 2017**).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'The Problem of Perception & Four Classic Theories',
        competency:
          'Distinguish **Veridical Perception, Illusion (`mis-perceiving an existing thing`), and Hallucination (`no real external target`)**, reconstruct the **Argument from Illusion/Hallucination (`Crane & French 2021`)**, and outline **Sense-Datum, Intentionalism, Naïve Realism, and Adverbialism**.',
        diagnosticCheck:
          'Why does a bent stick submerged halfway in water illustrate **Illusion** rather than pure **Hallucination**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Phenomenal Contrast (`Siegel`), Content (`Byrne`) & Acquaintance (`Campbell`)',
        competency:
          'Apply **Susanna Siegel’s (2010) Method of Phenomenal Contrast** (`pine-tree expert recognition`) for rich perceptual Content, trace **Alex Byrne’s (2009)** case linking accuracy conditions cleanly with consciousness, and show why **John Campbell (2002)** anchors **demonstrative reference (`"that table"`)** inside Naïve Realism.',
        diagnosticCheck:
          'In **Campbell (2002)**, why does knowing *how* a conscious image represents `"red"` fail to explain *"that particular cup"* unless **conscious attention touches the object itself**?',
      },
      {
        tier: 'Advanced',
        focus: 'Adverbialism vs. Sense-Data & Cognitive Penetrability',
        competency:
          'Test **Adverbialism (`"I sense redly"`, Fish 2021 Ch. 4)** against **Frank Jackson’s Many-Property Problem**, reconstruct **Harold Langsam’s (2017) Intuitive Defense of Naïve Realism**, and evaluate **Nes, Sundberg & Watzl’s (2021)** candidate hallmarks separating **Perception from Cognition** (`Encapsulation, Format, Stimulus-dependence`).',
        diagnosticCheck:
          'Why does `"I sense redly AND squarely AND bluely AND roundly"` struggle to tell a **red square + blue circle** apart from a **blue square + red circle** (`Jackson’s Many-Property Problem`)?',
      },
      {
        tier: 'Expert',
        focus: 'Disjunctivism, Multimodal Integration & Exam Nuances',
        competency:
          'Guard exact boundaries cleanly: **Naïve Realism does NOT deny brain mediation (`it rejects treating internal neural events as constitutive substitutes for world-involving consciousness!`)**; **Illusion (`F perceived as G`) differs structurally from Hallucination (`no object`)**; **O’Callaghan’s (2017) Multimodality** proves senses *cooperate causally* (`McGurk effect`) rather than operating as sealed silos.',
        diagnosticCheck:
          'Can a **Naïve Realist Disjunctivist** concede identical neural firing in veridical seeing and hallucination *without* admitting they share the same fundamental mental nature?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION TO THE PHILOSOPHY OF PERCEPTION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction to the Philosophy of Perception',
      whatThisUnitCovers:
        'Sets up the foundational triadic puzzle confronting perceptual realism via **Tim Crane & Craig French (2021)** (*"The Problem of Perception"*, *SEP*) and **William Fish (2021)** (*Philosophy of Perception: A Contemporary Introduction*, Intro & Ch. 1).',
      simpleIntro:
        'Whenever you look out a window, your experience seems transparent—you notice trees and sky, not weird floating patches inside your skull. Yet if you press gently on one eyeball, you suddenly see two lamps instead of one, even though only one lamp sits on the table! That simple mismatch launches the Problem of Perception. Tim Crane and Craig French explain how cases of illusion and hallucination collide with our natural assumption that perception opens directly onto physical objects. William Fish then gives us a clear roadmap for comparing every major theory of perception across three lenses: what experience feels like, how it justifies beliefs, and what exists inside it.',
      simpleIntroHi:
        'जब आप खिड़की से बाहर देखते हैं, तो आपका अनुभव बिल्कुल पारदर्शी (transparent) लगता है — आपको पेड़ और आसमान दिखते हैं, न कि दिमाग के अंदर तैरते कोई अजीब रंगीन धब्बे। लेकिन अपनी एक आँख को हल्के से दबाकर देखिए: मेज़ पर एक ही लैंप होते हुए भी आपको अचानक दो लैंप दिखने लगेंगे! यही छोटा सा फर्क Problem of Perception को जन्म देता है। Tim Crane और Craig French दिखाते हैं कि illusion और hallucination के केस हमारे इस सहज भरोसे से कैसे टकराते हैं कि हम सीधे भौतिक चीज़ों को देखते हैं, और William Fish हमें हर सिद्धांत को परखने का एक साफ पैमाना देते हैं।',
      readingGuides: [
        {
          citation: 'Tim Crane and Craig French, The Problem of Perception (SEP 2021)',
          simpleTakeaway:
            'Why is perception a philosophical puzzle? In everyday life, seeing feels like direct openness to tables and trees. Yet illusions (a straight stick looking bent in water) and hallucinations (seeing a pink elephant that is not there) feel just as vivid. If fake experiences do not contain real objects, maybe ordinary seeing never directly reaches them either.',
          deepInsight:
            'Crane and French formulate the Problem of Perception as an inconsistent triad between our intuitive openness to mind-independent objects and the Arguments from Illusion and Hallucination. Assuming the Common Kind Principle—that indistinguishable veridical and hallucinatory experiences share the same fundamental mental nature—forces philosophers either to abandon direct perceptual contact or to adopt disjunctivism.',
          simpleTakeawayHi:
            'आखिर देखना-सुनना एक दार्शनिक पहेली क्यों है? रोज़ की ज़िंदगी में हमें लगता है कि हम सीधे मेज़ और पेड़ों को देख रहे हैं। लेकिन भ्रम (पानी में सीधी छड़ी का मुड़ा दिखना) और मतिभ्रम (वहाँ न होने पर भी गुलाबी हाथी दिखना) उतने ही असली महसूस होते हैं — तो अगर नकली अनुभव में कोई असली चीज़ नहीं होती, शायद आम देखने में भी हम सीधे असली चीज़ों तक नहीं पहुँचते।',
          deepInsightHi:
            'Crane और French Problem of Perception को एक inconsistent triad के रूप में रखते हैं, जो हमारी सहज Openness और Arguments from Illusion तथा Hallucination के बीच बनता है। अगर हम Common Kind Principle मान लें — यानी एक जैसे लगने वाले सच्चे अनुभव और hallucination की बुनियादी मानसिक प्रकृति एक ही है — तो दार्शनिकों को या तो direct perceptual contact छोड़ना पड़ता है या फिर Disjunctivism अपनाना पड़ता है।',
        },
        {
          citation: 'William Fish, Philosophy of Perception: A Contemporary Introduction (Introduction & Ch. 1, 2021)',
          simpleTakeaway:
            'Fish gives newcomers a tidy compass before diving into competing theories of perception. Every theory must answer three practical tests: does it match what seeing actually feels like from the inside, explain how seeing gives us knowledge about the world, and clarify what ingredients make up an experience?',
          deepInsight:
            'Fish structures the contemporary debate around three evaluative frameworks—phenomenological adequacy (transparency and sensory presence), epistemological power (non-inferential warrant against skepticism), and metaphysical coherence (how mind-independent particulars enter or fail to enter conscious states). This taxonomy lets students test Sense-Datum, Intentional, and Naïve Realist accounts consistently.',
          simpleTakeawayHi:
            'अलग-अलग perception theories में कूदने से पहले William Fish नए विद्यार्थियों को एक आसान compass देते हैं। हर सिद्धांत को तीन कसौटियों पर खरा उतरना होता है: क्या वह अंदर से महसूस होने वाले देखने के अनुभव से मेल खाता है, क्या वह बताता है कि देखने से हमें दुनिया का ज्ञान कैसे मिलता है, और अनुभव के अंदर असल में क्या-क्या शामिल है?',
          deepInsightHi:
            'Fish आज की बहस को तीन मूल्यांकन ढाँचों में बाँटते हैं — phenomenological adequacy (transparency और sensory vividness), epistemological power (skepticism के खिलाफ सीधा प्रमाण), और metaphysical coherence (दिमाग से बाहर की भौतिक चीज़ें चेतना में कैसे शामिल होती हैं या नहीं हो पातीं)। इस खाँचे से छात्र Sense-Datum, Intentional और Naïve Realist विचारों की एक समान तुलना कर सकते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Crane & French (2021): The Problem of Perception (`Openness vs. Illusion & Hallucination`)',
          tier: 'Basic',
          simpleBasicsHi:
            'Tim Crane & Craig French (2021) समझाते हैं कि आम तौर पर हमें लगता है हमारी चेतना सीधे बाहर की चीज़ों के लिए खुली है (Openness / Naïve Realism)। लेकिन तीन केस में फर्क समझना जरूरी है: Veridical (सच्चा दिखना), Illusion (असली छड़ी का पानी में मुड़ा दिखना — गुण गलत दिखना) और Hallucination (सामने कुछ न होते हुए भी बिल्कुल वैसा ही दिखना)। अगर hallucination में कोई बाहरी चीज़ नहीं है, पर अनुभव अंदर से हूबहू वैसा ही है, तो असली देखने में भी हम शायद सीधे बाहर की चीज़ नहीं देख रहे!',
          simpleDeepHi:
            'इस argument की असली जड़ दो सिद्धांतों में छिपी है: पहला Phenomenal Principle (अगर कुछ लाल दिखता है, तो कोई न कोई लाल चीज़ मेरे सामने मौजूद होनी चाहिए) और दूसरा Common Kind Principle (एक जैसे दिखने वाले सच्चे अनुभव और hallucination एक ही मानसिक श्रेणी के होते हैं)। ये दोनों सिद्धांत सीधे Openness से टकराते हैं, जिससे हर दार्शनिक को इनमें से कोई एक बात छोड़नी पड़ती है।',
          layer1_whatIsIt:
            'In *"The Problem of Perception"* (`SEP Fall 2021`), **Tim Crane & Craig French** diagnose the engine driving the entire philosophy of perception: ordinary human awareness feels transparently **Open to mind-independent physical things** (`Naive Realism`), yet vivid **Illusions** (`misperceiving real traits, e.g. straight stick looking bent`) and **Hallucinations** (`Macbeth seeing an unreal dagger`) seem **subjectively indistinguishable from veridical sight**, threatening to trap consciousness behind private inner appearances!',
          layer2_whyItMattersAndAnalogy:
            'Suppose two scenes play inside a laboratory: in **Scene A**, you look directly at a ripe red tomato on a white plate (`veridical perception`). In **Scene B**, a neurosurgeon stimulates your visual cortex identically in complete darkness so you hallucinate an indistinguishable red tomato (`hallucination`). Now pause! Look at the two rival intuitions clashing inside your mind: **(1) Direct Openness:** When looking normally at Scene A, it feels as if the real tomato itself constitutes your conscious experience (`like stepping outdoors directly`). **(2) The Common Kind Assumption (`Brain Identical → Mental Identical`):** Because Scene B mimics Scene A neurally and subjectively from inside, what occurs inside Scene A must ALSO just be an *inner mental kind* capable of existing even when zero real tomatoes sit anywhere near you! Resolving that head-on crash splits all of Units 2 and 3!',
          layer3_deepMechanism:
            'Master **Crane & French’s (`2021`) exact structural taxonomy**:\n**(1) Three Perceptual Cases:**\n- **Veridical:** Object `o` exists and appears faithfully (`looks F and is F`).\n- **Illusion:** Real physical object `o` exists (`white wall`), yet appears to have a trait `F` (`yellow under sodium light`) it genuinely lacks.\n- **Hallucination:** No suitable external physical object exists at all (`Macbeth’s dagger`).\n**(2) Two-Stage Argument from Illusion / Hallucination:**\n  - *Phenomenal Principle (`Robinson` / Base):* If something looks `F` (`"yellow"` in illusion; `"dagger-shaped"` in hallucination), *something* `F` is immediately presented to awareness (`non-physical Sense-Datum!`).\n  - *Generalizing Step (`Common Kind Assumption`):* Since veridical perception and perfect hallucination are **subjectively indistinguishable** (`triggered by identical local brain states`), all perception fundamentally shares that inner **Sense-Datum / Representational** nature (`destroying Naïve Directness!`).',
          layer4_dialecticalObjections:
            'Two rival exits challenge the Argument from Hallucination right at its base (**Crane & French 2021**): **Intentionalists (`Unit 2`)** deny the *Phenomenal Principle* (`you can visually represent "yellow"` without an actual yellow mental paint-chip existing inside your skull!); **Disjunctivist Naïve Realists (`Unit 3`)** deny the *Common Kind Assumption* (`veridical seeing and indistinguishable hallucination differ fundamentally in metaphysical nature, despite feeling indistinguishable from within!`).',
          layer5_expertFrontierAndTrap:
            '**#1 Classification Trap (`Illusion vs. Hallucination`):** NEVER lump *Illusion* and *Hallucination* together lazily! **Illusion** preserves contact with a **real external object** (`merely misattributing a property, e.g. stick appearing bent`), whereas **Hallucination** lacks the relevant object altogether—making the **Argument from Hallucination** far more radical than Illusion!',
          primarySource: 'Tim Crane & Craig French (2021), "The Problem of Perception," SEP',
          recallAnchor: '**Crane & French (2021):** **Veridical / Illusion (`misattributed property`) / Hallucination (`no object`)** ⇒ **Phenomenal Principle + Common Kind** clash straight into **Openness**!',
        },
        {
          id: 'u1_c2',
          name: 'William Fish (2021): Phenomenal, Epistemological & Metaphysical Frameworks',
          tier: 'Intermediate',
          simpleBasicsHi:
            'William Fish (2021) कहते हैं कि किसी भी अच्छी perception theory को तीन सवालों के जवाब देने चाहिए: पहला Phenomenology — यानी देखने का अंदरूनी एहसास (जैसे किसी लाल फूल को देखना उसके बारे में सिर्फ सोचने से कितना अलग और vivid होता है, और G. E. Moore की ’Transparency’ यानी हम अनुभव को नहीं बल्कि चीज़ को देखते हैं)। दूसरा Epistemology (देखने से हमें बिना किसी अनुमान के दुनिया का पक्का ज्ञान कैसे मिलता है) और तीसरा Metaphysics (दिमाग की हलचल और hallucination कैसे बनते हैं)।',
          simpleDeepHi:
            'Fish के इन तीन मानदंडों से हर सिद्धांत की कमज़ोरी पकड़ में आती है: जैसे Sense-Datum theory phenomenology को तो अच्छे से पकड़ती है पर epistemology में skepticism का खतरा बढ़ाती है, जबकि Intentionalism और Naïve Realism अलग-अलग तरीकों से Transparency और direct world-knowledge को बचाने की कोशिश करते हैं।',
          layer1_whatIsIt:
            'In *"Introduction" and Chapter 1* of *Philosophy of Perception* (`Routledge, 2021`), **William Fish** maps the **two core philosophical jobs (`Phenomenological Adequacy` + `Epistemological Directness`)** any theory of perception must satisfy alongside **Phenomenal Transparency (`G. E. Moore / Harman`)**—showing how **Sense-Data, Intentionalism, Adverbialism, and Naïve Realism** make conflicting metaphysical bargains!',
          layer2_whyItMattersAndAnalogy:
            'Imagine trying to notice your *visual experience itself* rather than the blue coffee mug you’re gazing at! As **G. E. Moore (`diaphanousness`)** and **Gilbert Harman** pointed out (**Fish 2021, Ch. 1**), when you introspect carefully trying to isolate `"your experience"`, your attention slides right through like looking out crystal-clear glass onto the **blue mug’s curves and glaze** (**Transparency of Experience**)! **William Fish** shows how every rival camp interprets *that* crystal window differently: **Sense-Data** treats the window as a movie screen (`risking Skepticism`); **Intentionalism** treats it as transparent symbolic text/content; **Naïve Realism** insists there is *no screen at all*—your conscious episode literally reaches out and includes the mug!',
          layer3_deepMechanism:
            'Master **William Fish’s (`2021, Ch. 1`) three interlocking yardsticks**:\n**(1) The Phenomenological Requirement:** Capture **what it is like** to perceive—including **sensory vividness** (`why seeing a crimson poppy hits qualitatively differently from merely thinking `"red poppy"`!`) and **Transparency**.\n**(2) The Epistemological Requirement:** Explain how perception delivers **empirical knowledge and justified beliefs about the external physical world** (`without sealing observers inside an impossible Veil of Perception!`).\n**(3) The Metaphysical Constraint (`Naturalism / Causal Matching`):** Reconcile conscious perceptual qualities (`color, timbre, warmth`) with physical neuroscience (`wavelengths, neural spike trains`) and **Same-Brain-Same-Experience (`Supervenience`)** assumptions that fuel hallucination arguments.',
          layer4_dialecticalObjections:
            'Notice the brutal tension **Fish (2021)** spotlights between **Epistemological Directness** (`favoring Naïve Realism`) and **Neuro-Causal Same-Cause-Same-Effect (`favoring Common-Factor Content / Sense-Data`)**: virtually NO theory scores 10/10 on Phenomenology, Epistemology, AND Causal Hallucination invariance effortlessly—forcing dramatic conceptual trade-offs across Units 2 & 3!',
          layer5_expertFrontierAndTrap:
            '**#1 Introspection Trap (`Transparency`):** NEVER confuse **Phenomenal Transparency (`introspecting experience reveals worldly properties like blueness, NOT mental paint!`)** with **Infallibility**! Even hallucinations appear *transparently external* while utterly deceiving the subject—making Transparency friendliest to **Intentionalism** AND **Naïve Realism**, NOT Sense-Data!',
          primarySource: 'William Fish (2021), Philosophy of Perception: A Contemporary Introduction, Intro & Ch. 1',
          recallAnchor: '**William Fish (2021):** Audits every perception theory across **Phenomenology (`Transparency & vividness`)**, **Epistemology (`world-knowledge`)**, and **Metaphysics (`brain/causal hallucination`)**.',
        },
        {
          id: 'u1_c3',
          name: 'Common Kind vs. Disjunctivism: Mapping the Conceptual Architecture of Units 1–3',
          tier: 'Advanced',
          simpleBasicsHi:
            'Crane & French और Fish को साथ पढ़ने से पूरे कोर्स का नक्शा साफ हो जाता है: दो मुख्य खेमे हैं। पहले खेमे — Common Factor / Common Kind Theories (Sense-Datum, Adverbialism, Intentionalism) — का मानना है कि जब आप असली ₹500 का नोट देखते हैं और जब बिल्कुल वैसा ही नकली नोट या hallucination देखते हैं, तो दोनों में दिमाग के अंदर बुनियादी रूप से एक ही तरह की मानसिक अवस्था होती है। दूसरे खेमे — Disjunctivism (Naïve Realism) — का कहना है कि दोनों देखने में भले एक से लगें, पर वे बुनियाद से ही बिल्कुल अलग किस्म की घटनाएँ हैं।',
          simpleDeepHi:
            'इस grid में चार मुख्य सिद्धांत बसते हैं: Common Kind के साथ Act-Object जोड़ें तो Sense-Datum बनता है; Common Kind में objectless मानसिक ढंग जोड़ें तो Adverbialism; Common Kind में representational content जोड़ें तो Intentionalism; और जब आप Common Kind को ही खारिज करके कहते हैं कि सच्चे देखने में असली बाहरी वस्तु खुद अनुभव का हिस्सा है, तो वह Naïve Realist Disjunctivism बन जाता है।',
          layer1_whatIsIt:
            'Synthesizing **Crane & French (2021)** and **Fish (2021)** yields the master strategic split organizing contemporary philosophy of perception: **Common Factor / Common Kind Theories (`Sense-Datum Theory, Adverbialism, Intentionalism` — agreeing veridical sight and matched hallucination share the *exact same fundamental mental state type*)** versus **Disjunctivist Theories (`Naïve Realism` — denying any shared fundamental mental essence across veridical seeing and hallucination)**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two bank notes sit side by side: a genuine crisp ₹500 Reserve Bank note and an ultra-high-tech counterfeit indistinguishable under naked candlelight. A **Common Factor Theorist** declares: *"Look—both pieces are essentially ‘paper-feeling visual impressions’, only one happens accidentally to come from a real mint!"* A **Disjunctivist** replies indignantly: *"Absurd! A **genuine bank note** and a **mere counterfeit** do NOT share a single fundamental legal essence even if amateur tellers confuse them—one IS legal tender, the other IS a mere fake!"* Likewise, **Disjunctivism** reads `"It looks to S as if there is a red tomato"` strictly as a **disjunction**: ***EITHER* `S` actually perceives a real red tomato (`genuine world-involving state`), *OR* `S` suffers a deceptive inner misfire (`mere hallucination`)**—zero shared inner tomato-image core!',
          layer3_deepMechanism:
            'Trace **all four perceptual theories** inside this unified **Crane/Fish grid**:\n**(1) Common Kind + Act-Object (`Sense-Datum Theory`):** Mind perceives private non-physical objects even in veridical sight (`worst skepticism hazard`).\n**(2) Common Kind + Objectless Mental Mode (`Adverbialism`):** Removes private sense-data objects (`"sensing redly"`), yet drops relational openness.\n**(3) Common Kind + Accuracy Content (`Intentionalism / Representationalism`):** Restores intentional external reference (`"representing red physical surfaces"`) inside a common neural-internal vehicle (`best compromise for brain-supervenience`).\n**(4) Anti-Common-Kind Relationalism (`Naïve Realism + Disjunctivism`):** Makes real physical objects literal **constituents of veridical consciousness** (`best match for Common-Sense Openness & Campbell’s Reference`)!',
          layer4_dialecticalObjections:
            'Wait—**Common Kind defenders (`Burge, Byrne`)** target Disjunctivism’s toughest spot (**"Screening Off" / Same-Brain-Same-Mind**): *Why on earth would identical firing inside visual area V1/V4 instantaneously create a totally different mental species just because someone slipped a cardboard screen in front of the real tomato?!* Unit 3 (**Langsam, Campbell**) confronts that exact causal challenge head-on!',
          layer5_expertFrontierAndTrap:
            '**Structural Mastery Tip (`Memorize the Split`):** Classify **`Sense-Data`**, **`Adverbialism`**, and **standard `Intentionalism`** cleanly as **Common-Kind / Conjunctive Theories**, leaving **Naïve Realism** famously allied with **Disjunctivism** (`though Intentionalism CAN take rare "Singular Content Disjunctivist" shapes too`)!',
          primarySource: 'Crane & French (2021), SEP; William Fish (2021), Ch. 1',
          recallAnchor: '**Common Kind (`Sense-Data / Adverbialism / Intentionalism`):** same fundamental core in seeing & hallucinating. **Disjunctivism (`Naïve Realism`):** genuine seeing ≠ hallucination in kind!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'The Argument from Hallucination Against Direct Realism',
          proponent: 'Classical Empiricists / H. H. Price (analyzed by Crane & French 2021)',
          sourceWork: 'The Problem of Perception (2021), SEP',
          premises: [
            '**P1 (`Hallucination Phenomenon`):** A subject can undergo a vivid hallucination (`e.g. seeing a pink sphere`) when no real physical sphere exists.',
            '**P2 (`Phenomenal Principle`):** Whenever a subject perceptually experiences something looking `F` (`pink and spherical`), there exists *something* that genuinely possesses `F` directly before the mind (`if not physical, then a non-physical mental Sense-Datum`).',
            '**P3 (`Common Kind / Indistinguishability`):** Because veridical sight and perfect neural hallucination feel subjectively indistinguishable (`and share identical local cortical causes`), veridical perception must belong to the **same fundamental mental kind**.',
          ],
          bridgeRule:
            'If hallucination directly presents non-physical `Sense-Data` (**P2**) and veridical sight shares the exact same fundamental mental nature (**P3**), veridical sight ALSO touches private sense-data first rather than physical objects.',
          conclusion:
            '**Naïve Direct Realism fails**: human perception never makes unmediated direct contact with external physical objects.',
          classicObjection:
            '**Intentionalists (`Siegel, Byrne`)** reject **P2 (`Phenomenal Principle`)**: experiencing `"pinkly/representing pink"` no more requires an actual pink object inside your mind than thinking of a unicorn requires a little ghost unicorn in your skull!',
          counterReply:
            '**Sense-Datum theorists (`Snowdon 2015` analysis)** counter that vivid sensory acquaintance (`seeing red vs. merely imagining red`) demands real qualitative color presence—while **Naïve Realists (`Langsam 2017`)** cut cleanly by rejecting **P3 (`Common Kind`)** via **Disjunctivism** instead!',
          simpleSummaryHi:
            'Crane और French (2021) के अनुसार **Argument from Hallucination** यह दिखाता है कि अगर किसी को बिना किसी असली वस्तु के भी बिल्कुल असली जैसा भ्रम (`e.g. pink sphere`) हो सकता है, तो **Phenomenal Principle** के तहत मन के सामने कोई नकली *Sense-Datum* मौजूद होना चाहिए। फिर **Common Kind Assumption** से मान लिया जाता है कि सही देखने और बिल्कुल एक जैसे भ्रम में एक ही तरह की मानसिक अवस्था होती है, जिससे सीधे बाहरी चीज़ देखने वाला **Naïve Direct Realism** हार जाता है। इसका जवाब **Intentionalists** Phenomenal Principle को नकार कर (`भ्रम में भी सिर्फ गलत representation होता है, कोई गुलाबी चीज़ अंदर नहीं बनती`) देते हैं, जबकि Sense-Datum वाले सचेत अनुभव की जीवंतता के लिए असली वस्तु-संपर्क पर अड़े रहते हैं।',
        },
        {
          id: 'u1_a2',
          title: 'The Transparency Argument Against Mental Paint & Sense-Data',
          proponent: 'G. E. Moore / Gilbert Harman (reviewed by Fish 2021)',
          sourceWork: 'Philosophy of Perception: A Contemporary Introduction (2021), Ch. 1',
          premises: [
            '**P1 (`Introspective Transparency`):** When attempting carefully to focus inward on *features of your perceptual experience itself* (`ignoring external objects`), you discover ONLY **features presented as belonging to the external scene (`surface colors, shapes, spatial depth`)**.',
            '**P2 (`Absence of Mental Screens`):** Introspection reveals zero inner `"mental paint"` or translucent private sense-data hovering in between you and physical objects.',
            '**P3 (`Phenomenological Constraint`):** An adequate theory of perception must match introspective phenomenology accurately.',
          ],
          bridgeRule:
            'Introspective invisibility of non-physical mental screens undercuts Sense-Datum Act-Object theories (`which claim sense-data are the *most directly aware* items!`).',
          conclusion:
            'Perceptual experience is **diaphanous / transparent** (`pointing outward directly to worldly qualities — favoring **Intentionalism** or **Naïve Realism** over **Sense-Data**`).',
          classicObjection:
            '**Block / Peacocke (`Mental Paint`)** point to **blurry vision** (`seeing blurred without glasses`) or **afterimages**, claiming we directly notice *intrinsic subjective features of visual experience itself* rather than blurry physical edges!',
          counterReply:
            '**Intentionalists (`Tye / Byrne`)** decode blurriness cleanly as **imprecise representational Content (`poor spatial resolution`)**, while **Naïve Realists** analyze it as **graded degraded perceptual acquaintance**—neither needing ghostly mental screens!',
          simpleSummaryHi:
            'William Fish (2021, Ch. 1) Moore और Harman की **Phenomenal Transparency** का तर्क देते हैं कि जब हम अपनी आँखों के अनुभव के *अंदर* झाँकने की कोशिश करते हैं, तो हमें बीच में कोई निजी `"mental paint"` या पर्दा नहीं दिखता बल्कि ध्यान सीधे मेज़ के रंग और आकार जैसी **बाहरी दुनिया की खूबियों** पर चला जाता है। चूँकि अनुभव पारदर्शी है और हर सिद्धांत को हमारे असल अनुभव से मेल खाना चाहिए, इसलिए बीच में बैठे हुए **Sense-Data** संदिग्ध हो जाते हैं। जब Block या Peacocke धुंधले दिखने (`blurry vision`) और afterimages को अंदरूनी paint बताते हैं, तो Intentionalists इसे कम विवरण वाले धुंधले Content से और Naïve Realists खराब देखने की हालत में बाहर की चीज़ के धुंधलेपन से समझाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'The Problem of Perception',
          tradition: 'Analytic Philosophy of Perception (Crane & French 2021)',
          literalMeaning: 'Apparent conflict between Openness and Deception',
          technicalMeaning:
            'How perceptual experience can appear **directly open to mind-independent physical things** (`Naïve Realism`) if **illusions** and **hallucinations** produce subjectively indistinguishable inner states without physical backing.',
          simpleMeaningHi:
            '**The Problem of Perception** यह पहेली है कि अगर भ्रम (**illusion**) और मतिभ्रम (**hallucination**) भी मन के भीतर असली देखने जैसे ही लग सकते हैं, तो हम कैसे मानें कि हमारी सामान्य दृष्टि सीधे बाहरी वास्तविक दुनिया (**Naïve Direct Realism**) से खुली जुड़ी है।',
          contrastTerm: 'Naïve Direct Realism',
          sourceAnchor: 'Crane & French (2021), SEP',
        },
        {
          term: 'Illusion vs. Hallucination',
          tradition: 'Perceptual Epistemology (Crane & French 2021)',
          literalMeaning: 'Misattributed property vs. wholly absent object',
          technicalMeaning:
            '**Illusion** perceives an actual external object (`stick, wall`) as bearing a property `F` it lacks; **Hallucination** involves an apparently perceptual episode where **no corresponding physical target object exists**.',
          simpleMeaningHi:
            '**Illusion vs. Hallucination** में बड़ा फर्क यह है कि **Illusion** में सामने असली भौतिक चीज़ (`पानी में मुड़ी दिखती छड़ी`) मौजूद होती है जो गलत गुण दिखाती है, जबकि **Hallucination** (`Macbeth का खंजर`) में बाहर वैसी कोई चीज़ होती ही नहीं।',
          contrastTerm: 'Veridical Perception',
          sourceAnchor: 'Crane & French (2021), SEP',
        },
        {
          term: 'Phenomenal Principle',
          tradition: 'Sense-Datum Philosophy (H. H. Price / Robinson)',
          literalMeaning: 'Sensory appearance guarantees an inner bearer',
          technicalMeaning:
            'The premise asserting that whenever a subject sensibly experiences something appearing `F` (`e.g. red/bent`), there genuinely exists an actual entity before consciousness possessing `F` (`forcing Sense-Data in hallucinations`).',
          simpleMeaningHi:
            '**Phenomenal Principle** वह धारणा है कि अगर आपको कोई चीज़ `F` (लाल या गोल) दिख रही है, तो चेतना के सामने सचमुच कोई ऐसी चीज़ मौजूद होनी चाहिए जिसमें वह `F` गुण हो—जो सीधे **Sense-Data** को बुलावा देती है, जबकि **Intentionalism** इसे नकारता है।',
          contrastTerm: 'Intentional Inexistence / Content',
          sourceAnchor: 'Crane & French (2021), SEP',
        },
        {
          term: 'Transparency (Diaphanousness)',
          tradition: 'Phenomenology of Perception (Moore / Fish 2021)',
          literalMeaning: 'Looking through experience directly onto world traits',
          technicalMeaning:
            'The introspective finding that attending to visual experience reveals **only properties presented as physical features (`colors, shapes`)**, never intrinsic inner `"mental paint"` (`supporting Intentionalism & Naïve Realism`).',
          simpleMeaningHi:
            '**Transparency (Diaphanousness)** अनुभव को भीतर से देखने पर मिलने वाला वह नतीजा है कि हमें बीच में कोई अंदरूनी `"mental paint"` या पर्दा नहीं दिखता, बल्कि नजर सीधे बाहरी वस्तुओं के रंग और आकार पर टिकती है।',
          contrastTerm: 'Mental Paint / Qualia Block',
          sourceAnchor: 'William Fish (2021), Ch. 1',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: THEORIES OF PERCEPTION I
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Theories of Perception I',
      whatThisUnitCovers:
        'Dissects **Sense-Data Theory** via **Paul Snowdon (2015)** (*"Sense-Data"*, *Oxford Handbook of Philosophy of Perception*, pp. 118–135) alongside **Representational / Intentionalist Content Theories** via **Susanna Siegel (2010)** (*The Contents of Visual Experience*, Ch. 2) and **Alex Byrne (2009)** (*"Experience and Content"*, *Philosophical Quarterly* 59(236): 429–451).',
      simpleIntro:
        'If a round coin viewed from the side looks elliptical, what exactly is elliptical? Since the metal coin itself stays round, early twentieth-century philosophers concluded your mind must be directly inspecting a flat, elliptical mental patch—a sense-datum. Paul Snowdon traces the rise and painful cracks of this classical view, which struggles to explain how private mental screens ever connect back to physical reality. A major modern rival—the Content View—replaces inner pictures with representation: just as a sentence or weather map can represent rain accurately or falsely, your visual experience represents a round coin as facing you, whether it is truly there or not.',
      simpleIntroHi:
        'अगर एक गोल सिक्का तिरछे से अंडाकार दिखता है, तो आखिर अंडाकार क्या है? धातु का असली सिक्का तो गोल ही रहता है, इसलिए 20वीं सदी के शुरुआती philosophers ने सोचा कि आपका मन ज़रूर किसी चपटे, अंडाकार मानसिक पैच — यानी एक Sense-Datum — को देख रहा होगा। Paul Snowdon इस पुराने सिद्धांत के उभार और उसकी गंभीर कमियों को दिखाते हैं, क्योंकि यह हमें निजी मानसिक पर्दे के पीछे कैद कर देता है। इसका एक बड़ा आधुनिक प्रतिद्वंद्वी — Content View — अंदरूनी तस्वीरों की जगह Representation को लाता है: जैसे मौसम का नक्शा या कोई वाक्य सही या गलत जानकारी दे सकता है, वैसे ही आपकी नज़र भी दुनिया के बारे में कुछ सही या गलत बताती (represent करती) है।',
      readingGuides: [
        {
          citation: 'Paul Snowdon, Sense-Data (2015)',
          simpleTakeaway:
            'Snowdon reviews the once-popular Sense-Datum Theory, which claims we never directly see physical tomatoes—we directly sense private red, round mental patches caused by light bouncing off tomatoes. Though this neatly explains illusions and double vision, it traps us behind a mental curtain, leaving us unsure where sense-data live or whether physical objects exist.',
          deepInsight:
            'Snowdon reconstructs the phenomenal principle behind classical sense-datum theories (Broad, Price, Russell, Ayer): whenever something appears F to a subject, there exists an F-bearing inner object of direct acquaintance. He exposes fatal metaphysical and epistemic cracks—including indeterminacy (the speckled hen problem) and the veil-of-perception invitation to external-world skepticism.',
          simpleTakeawayHi:
            'Snowdon उस मशहूर Sense-Datum Theory की समीक्षा करते हैं जो कहती है कि हम कभी सीधे असली टमाटर नहीं देखते — हम तो सिर्फ अपने दिमाग में बने निजी लाल, गोल मानसिक पैच देखते हैं। हालांकि इससे भ्रम और double vision तो आराम से समझ आ जाते हैं, पर यह हमें एक मानसिक पर्दे के पीछे बंद कर देती है और हम पक्के से नहीं जान पाते कि बाहर की असली दुनिया है भी या नहीं।',
          deepInsightHi:
            'Snowdon क्लासिकल sense-datum सिद्धांतकारों (Broad, Price, Russell, Ayer) के पीछे काम करने वाले phenomenal principle को सामने रखते हैं: जब भी कोई चीज़ किसी को F दिखती है, तो प्रत्यक्ष परिचय (direct acquaintance) के लिए एक F गुण वाली भीतरी वस्तु मौजूद होती है। वे इसकी गहरी metaphysical और epistemic दरारें उजागर करते हैं — जिनमें indeterminacy (जैसे चितकबरी मुर्गी या speckled hen की समस्या) और बाहरी दुनिया के प्रति skepticism बढ़ाने वाला veil of perception शामिल है।',
        },
        {
          citation: 'Susanna Siegel, The Content View (2010)',
          simpleTakeaway:
            'Siegel defends the intuitive idea that visual experiences say something about the world—they carry accuracy conditions, much like a photograph or claim that can turn out right or wrong. Using her method of phenomenal contrast, she compares seeing meaningless squiggles before and after learning to read a language to show how rich our visual content is.',
          deepInsight:
            'Siegel defines the Content View via experiences possessing accuracy conditions and develops the method of phenomenal contrast to isolate high-level representational contents (such as natural kinds or causation). By contrasting two experiences that differ in overall phenomenology while holding low-level color and shape fixed, she argues perception represents richer properties than classical views allow.',
          simpleTakeawayHi:
            'Siegel इस सहज विचार का पक्ष लेती हैं कि हमारी नज़र दुनिया के बारे में कुछ कहती है — उसमें Accuracy Conditions होती हैं, बिल्कुल एक फोटो या दावे की तरह जो सही या गलत हो सकता है। वे अपना मशहूर Method of Phenomenal Contrast इस्तेमाल करती हैं: जैसे किसी भाषा को सीखने से पहले और बाद में उन्हीं अक्षरों को देखने के अनुभव में फर्क आता है, जिससे पता चलता है कि हमारी नज़र कितनी समृद्ध जानकारी लेती है।',
          deepInsightHi:
            'Siegel Content View को ऐसे अनुभवों के रूप में परिभाषित करती हैं जिनमें accuracy conditions होती हैं, और high-level representational contents (जैसे natural kinds या causation) को अलग पहचानने के लिए Method of Phenomenal Contrast विकसित करती हैं। दो ऐसे अनुभवों की तुलना करके जिनमें बुनियादी रंग और आकार एक जैसे हों फिर भी समग्र अनुभव अलग महसूस हो, वे तर्क देती हैं कि perception पुराने सिद्धांतों की तुलना में कहीं ज़्यादा गहरे गुणों को represent करता है।',
        },
        {
          citation: 'Alex Byrne, Experience and Content (2009)',
          simpleTakeaway:
            'Does visual experience literally assert facts like a sentence, or does it just present silent objects to us like an open window? Against critics like Charles Travis who insist bare sight never makes claims—only our judgments do—Byrne defends representationalism, arguing that even simple optical illusions prove our eyes themselves deliver right or wrong verdicts.',
          deepInsight:
            'Byrne defends intentionalism (representationalism) against Charles Travis’s austere naïve realism, which denies perceptual content altogether because a look underdetermines truth. Distinguishing the epistemic and semantic content of experience, Byrne uses perceptual illusions and sub-doxastic accuracy conditions to show that sensory states inherently possess representational content prior to judgment.',
          simpleTakeawayHi:
            'क्या आँखों से देखना किसी वाक्य की तरह सच-झूठ बताता है, या वह एक खुली खिड़की की तरह बस चुपचाप सामने की चीज़ें दिखाता है? Charles Travis जैसे आलोचकों के खिलाफ — जो कहते हैं कि हमारी इंद्रियाँ चुप रहती हैं और सिर्फ हमारे फैसले (judgments) ही सही-गलत होते हैं — Byrne Representationalism का बचाव करते हैं और दिखाते हैं कि साधारण optical illusions साबित करते हैं कि आँखें खुद सही या गलत संदेश देती हैं।',
          deepInsightHi:
            'Byrne intentionalism (representationalism) का बचाव Charles Travis के कठोर naïve realism के खिलाफ करते हैं, जो कहता है कि केवल ’दिखने’ (look) से कोई एक निश्चित सत्य तय नहीं होता। अनुभव की epistemic और semantic सामग्री में फर्क करते हुए, Byrne perceptual illusions और sub-doxastic accuracy conditions के सहारे दिखाते हैं कि हमारे सोच-विचार और फैसले से पहले ही संवेदी अनुभव में representational content मौजूद होता है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Paul Snowdon (2015): Classical Sense-Datum Theory, Arguments & Fatal Cracks',
          tier: 'Basic',
          simpleBasicsHi:
            'Paul Snowdon (2015) समझाते हैं कि Moore, Russell, Price और Ayer जैसे thinkers ने Sense-Datum Theory क्यों बनाई: Bertrand Russell की मेज़ को अलग-अलग कोण से देखें तो कभी वह चमकदार सफ़ेद, कभी भूरे, तो कभी आयताकार के बजाय तिरछी दिखती है — लेकिन असली मेज़ नहीं बदलती। तो जो लगातार बदलता दिख रहा है वह दिमाग का एक निजी, गैर-भौतिक पैच (Sense-Datum) है जिससे मन सीधा जुड़ा (Act-Object structure) रहता है।',
          simpleDeepHi:
            'लेकिन इस सिद्धांत की चार बड़ी कमजोरियाँ सामने आईं: (1) Speckled Hen Problem — आप एक चितकबरी मुर्गी देखते हैं तो क्या आपके मानसिक sense-datum पर ठीक 47 या 48 बिंदु हैं? (2) Veil of Perception — अगर हम सिर्फ अपने भीतरी पर्दे देखते हैं, तो असली बाहरी दुनिया के होने का सबूत क्या है? (3) Location Paradox — यह sense-datum न तो दिमाग के भौतिक हिस्से में है और न ही बाहर कमरे में, तो आखिर रहता कहाँ है?',
          layer1_whatIsIt:
            'In *"Sense-Data"* (`2015, pp. 118–135`), **Paul Snowdon** offers a rigorous historical and critical reconstruction of **Sense-Datum Theory (`G. E. Moore, Bertrand Russell, H. H. Price, A. J. Ayer`)**: the **Act-Object** doctrine claiming that the **immediate direct objects of conscious sensory awareness** are private, mind-dependent non-physical entities (**Sense-Data**: color-patches, sound-qualia) generated causally inside perceptual organs, from which external physical objects can at best be **inferred or constructed**!',
          layer2_whyItMattersAndAnalogy:
            'Look at **Bertrand Russell’s famous brown shiny desk (`Problems of Philosophy`, Ch. 1 — *Suggested Reading*!)**: walk smoothly around the table! Under bright lamp light, one corner flashes pure white (`reflection`), the far edge looks gray, and the rectangular wooden top shrinks optically into an odd **trapezoid**! Wait: the solid wooden carpenter’s desk stayed flatly brown and rectangular the whole time—so **WHAT actual white trapezoid just shifted inside your awareness?!** **Russell & Price (`Sense-Data`)** answer: **"Sense-Data!"** Look also at distant **stars**: thanks to finite light-speed (**Time-Lag Argument**), a supernova dead 1,000 years ago still glitters tonight (`if that star doesn’t exist NOW, what luminous gold speck are you immediately sensing right here in 2026?!`). Yet **Snowdon (2015)** shows why Sense-Data drowned quickly under fierce mid-century scrutiny!',
          layer3_deepMechanism:
            'Master **Snowdon’s (`2015, pp. 118–135`) four key pillars & objections**:\n**(1) Three Defining Theses of Sense-Data:** *(a)* **Mind-Dependent Ontology** (`non-physical particulars existing solely while sensed`); *(b)* **Act-Object Structure** (`awareness + immediate sensory item`); *(c)* **Epistemic Priority / Indirect Realism** (`we immediately know sense-data with zero doubt; material tables require inductive inference`).\n**(2) Four Classic Arguments Driving Sense-Data:** **Perceptual Relativity** (`coin looking elliptical from an angle`), **Time-Lag** (`extinct stars`), **Illusion (`Mirage`)**, and **Causal Brain-Dependence** (`Hallucination`).\n**(3) Fatal Cracks Exposed by Austin & Snowdon:**\n- **The Problem of the Speckled Hen (`Chisholm / Ayer`):** Look quickly at a hen with ~48 speckles—you see `"many speckles"`, NOT an exact determinable integer (`"48"`). Wait: if a **sense-datum** is an actual object *completely as it seems*, every concrete patch must have an *exact* number (`48` or `47`!), breaking **"Being = Being Perceived" (`esse est percipi`)**!\n- **Where Do Sense-Data Live?** Neither inside skull neurons (`no purple paint sits on cortical cortex!`) nor out in public air (`ghostly double-reality!`).\n- **J. L. Austin’s Everyday Rebuke (`Sense and Sensibilia`):** A coin looking `"elliptical"` sideways doesn’t prove *private elliptical objects exist*—it literally shows **a round coin looks tilted in perspective!**',
          layer4_dialecticalObjections:
            'Die-hard Sense-Datum defenders (**Howard Robinson**, **Frank Jackson** early) argue **Phenomenal Colors & Afterimages** (`shutting eyes after staring at neon sun`) STILL baffle physicalism—forcing modern representationalists to explain qualitative vividness cleanly without inventing weird non-physical little color-cards inside minds!',
          layer5_expertFrontierAndTrap:
            '**#1 History-of-Perception Trap (`Phenomenalism vs. Indirect Realism`):** Notice **Sense-Datum theorists split into TWO opposed camps on physical tables**: **Representational / Causal Realists (`Russell, Locke-style`)** treat tables as hidden *causes* behind sense-data (`Veil of Perception` skepticism!), whereas **Phenomenalists (`Ayer, Mill`)** try defining tables *reductively* as stable **families of actual & possible sense-data** (`collapsing under failed linguistic translation`)!',
          primarySource: 'Paul Snowdon (2015), "Sense-Data," Oxford Handbook of Philosophy of Perception, pp. 118–135',
          recallAnchor: '**Snowdon (2015):** **Sense-Data (`Act-Object`)** motivated by Relativity/Time-Lag/Illusion ⇒ crippled by **Speckled Hen (`indeterminate properties`)**, **Veil Skepticism**, & **Location Paradox**!',
        },
        {
          id: 'u2_c2',
          name: 'Susanna Siegel (2010): The Content View & Method of Phenomenal Contrast',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Susanna Siegel (2010) Content View का बचाव करती हैं: हर visual experience किसी फोटो या वाक्य की तरह दुनिया के बारे में एक दावा करता है — यानी उसमें Accuracy Conditions होती हैं कि दुनिया कैसी दिख रही है, जो सच भी हो सकती हैं और गलत भी। उनका प्रसिद्ध Pine-Tree उदाहरण देखिए: पहले दिन जंगल में देवदार (pine) के पेड़ सिर्फ हरे धब्बे लगते हैं, पर 30 दिन बाद विशेषज्ञ बनने पर वही रंग-आकार देखते हुए भी अनुभव बिल्कुल बदल जाता है।',
          simpleDeepHi:
            'Siegel के इस Method of Phenomenal Contrast से पता चलता है कि जब निचले स्तर के रंग और आकार (low-level properties) वही रहते हैं, फिर भी समग्र अनुभव (phenomenology) बदल जाता है, तो उसका कारण यह है कि हमारी नज़र अब ’यह एक देवदार का पेड़ है’ जैसे High-Level Properties को भी represent करने लगी है। इस तरह Content View बिना sense-data गढ़े अनुभव की समृद्धि को समझाता है।',
          layer1_whatIsIt:
            'In *Chapter 2 ("The Content View")* of *The Contents of Visual Experience* (`2010`), **Susanna Siegel** defends the foundational pillar of **Representationalism (`Intentionalism`)**: **Every visual experience has *Accuracy-Evaluable Representational Content***—meaning your experience represents the physical world as being a certain way (`e.g. "there is a blue sphere ahead"`) and therefore can be **accurate (`veridical`)** OR **inaccurate (`illusory / hallucinatory`)**, just like a map or sentence without needing inner physical sense-data!',
          layer2_whyItMattersAndAnalogy:
            'Compare walking through an ancient **Maine forest** on Day 1 versus Day 30 after becoming a trained botanist who spots **pine trees effortlessly (`Siegel’s celebrated Pine-Tree Phenomenal Contrast example!`)**: Physically, your eyes still receive identical green-needle light arrays before and after training—*yet visually, **looking at a forest full of pine trees now FEELS unmistakably different** once "being a pine tree" pops directly inside visual sight!* **Susanna Siegel** asks: What captures that felt visual difference without inventing non-physical "pine-tree sense-data"? **Rich Representational Content (`High-Level Natural-Kind Content`)**—meaning visual experience doesn’t merely carry low-level color/shape pixels (`red, round`), **it literally represents *pine trees, causation, and facial emotions* directly inside visual Content!**',
          layer3_deepMechanism:
            'Master **Siegel’s (`2010, Ch. 2`) two signature contributions**:\n**(1) Defending the Basic "Content View" (`Visual Experience Has Accuracy Conditions`):** Even if **Intentionalism (`strong`: phenomenology = *nothing over and above* content)** meets controversy (`qualia/attention debates`), **Weak Content View** (`simply holding that experiences *have* representational accuracy conditions`) avoids Sense-Data ghosts cleanly: Macbeth’s illusory dagger merely **misrepresents** empty air (`false content`), requiring zero fake ghostly dagger inside his brain!\n**(2) The Method of Phenomenal Contrast (`Four-Step Diagnostic Test`):**\n  - *Step 1:* Contrast Experience `E₁` (`novice gazing at forest`) vs. `E₂` (`expert recognizing pine trees`) — clearly differing in **overall felt phenomenology (`what it’s like`)**.\n  - *Step 2:* Show the phenomenological difference doesn’t sit inside non-sensory thoughts (`mere post-visual judgment`), nor inside pure low-level shapes/colors (`identical eye fixation & color map!`).\n  - *Conclusion:* Therefore, high-level properties (`"being a pine tree"`, `"X colliding causing Y to move"`) enter **perceptual Representational Content itself (`Rich Content View`)**!',
          layer4_dialecticalObjections:
            'Three sharp counter-pushes hit **Siegel (2010)**: *(1)* **Sparse Content Conservatives (`Tye, Briscoe`)** argue expert botanists simply *shift visual attention* (`low-level pattern salience`) plus unconscious fast *cognitive judgment*, NEVER perceiving literal `"pine-treehood"` visually! *(2)* **Naïve Realists (`Travis, Campbell`)** reject **The Content View altogether (`even Weak Content!`)**—arguing sensory experience *itself* lacks truth/accuracy values (`comparing `"Looks"` strictly to dumb un-asserted photographs that never lie until *you* judge mistakenly!`).',
          layer5_expertFrontierAndTrap:
            '**#1 Content-View Precision (`Weak Content vs. Strong Intentionalism`):** In **Siegel (2010)**, **"The Content View"** asserts *experiences have representational accuracy conditions* (`weakest non-reductive version`), which is **distinct from Strong Representationalism (`claiming phenomenal feel IS literally just representational content` — Tye/Dretske)**! Check carefully which claim a question targets!',
          primarySource: 'Susanna Siegel (2010), The Contents of Visual Experience, Ch. 2',
          recallAnchor: '**Susanna Siegel (2010):** **Content View** (`visual experiences bear **accuracy conditions** — true or false`) + **Method of Phenomenal Contrast (`pine-tree expert`)** defending **Rich High-Level Content**!',
        },
        {
          id: 'u2_c3',
          name: 'Alex Byrne (2009): "Experience and Content" — Defending Representationalism Against Travis & Naïve Realism',
          tier: 'Advanced',
          simpleBasicsHi:
            'Alex Byrne (2009) Charles Travis की इस मशहूर चुनौती का जवाब देते हैं कि ’इंद्रियाँ चुप रहती हैं (Silence of the Senses)’। Travis कहते हैं कि एक नकली मोम का नींबू (wax lemon) और असली नींबू बिल्कुल एक जैसे दिखते हैं, तो आपकी आँखें भला यह कैसे कह सकती हैं कि ’सामने असली नींबू है’? लेकिन Byrne Müller-Lyer illusion जैसे उदाहरणों से दिखाते हैं कि चाहे हम पैमाने से नापकर जान लें कि दोनों रेखाएँ बराबर हैं, फिर भी हमारी आँखें एक को लंबा ’बताती’ रहती हैं — मतलब आँखों में अपना representational content होता है।',
          simpleDeepHi:
            'Byrne दिखाते हैं कि Travis अनुभव के ’साधन’ और उसकी ’सामग्री’ को मिला देते हैं। अगर अनुभव केवल बिना दावे वाली खुली खिड़की होता, तो illusion नाम की कोई चीज़ संवेदी स्तर पर हो ही नहीं सकती थी, सब कुछ सिर्फ गलत judgment होता। मोम के नींबू के केस में भी हमारी नज़र के पास पीले रंग और गोल आकार जैसा low-level chromatic और spatial content बिल्कुल साफ होता है, जो झूठे या सच्चे होने की शर्त रखता है।',
          layer1_whatIsIt:
            'In *"Experience and Content"* (`Philosophical Quarterly 2009, pp. 429–451`), **Alex Byrne** mounts analytic philosophy’s sharpest counter-offensive defending **The Content View (`Representationalism`)** directly against **Charles Travis’s** *"Silence of the Senses"* and **Naïve Realist Relationalism (`John Campbell`)**—arguing that **perceptual illusions, partial correctness, and rational belief-formation force us to grant visual experience truth-evaluable propositional/pictorial Content**!',
          layer2_whyItMattersAndAnalogy:
            'Listen carefully to **Charles Travis’s playful anti-Content trap (`addressed right inside Byrne 2009`)**: *"Look at a fake wax lemon that looks identically glossy yellow to a real lemon! What single `‘representational content’` could your visual image possibly assert—`‘real lemon’` OR `‘wax fake’`? Neither! Your eyesight simply presents bare ambiguous shapes cleanly like a silent photograph; ONLY your thinking mind makes mistakes!"* Wait—fires back **Alex Byrne (`2009`)**—if eyesight says literally **ZERO** (`100% neutral silence!`), why on earth did glancing at an optical **Müller-Lyer illusion (`equal lines looking mismatched`)** give you a **direct visual reason** (`overridden solely by ruler knowledge`) to misjudge line lengths, AND how could anyone ever declare **"My eyes fooled me!"**?! An experience can ONLY **deceive or look illusory** if it already conveys an **inaccurate `Content` (`representing A as longer than B`)**!',
          layer3_deepMechanism:
            'Reconstruct **Byrne’s (`2009, pp. 429–451`) three rigorous arguments for Content**:\n**(1) The Epistemic / Accuracy Argument (`Why Illusion Needs Content`):** Saying an experience is *"illusory"* (`distinct from innocent ambiguity!`) presupposes it **represents the world inaccurately** (`P` is represented as `F` when `P` is `¬F`). Pure `"silent relation"` to a stick in water can’t get anything *wrong* without Content!\n**(2) Separating "Ex-Perceptual" `Looks` (`Phenomenal Appearance`) from Post-Perceptual Judgment:** Even when you *know* Müller-Lyer lines match (`rejecting falsehood cognitively`), the lines **still visually *look* unequal**—proving sensory **Content (`persisting stubbornly against belief`)** belongs right inside perception, NOT mere judgment!\n**(3) Disarming Travis’s "Wax Lemon" Objection (`Sparse / Look-Similar Content`):** Sight need NOT represent abstract `"biological botanical citrus"` (`which Travis rightly doubts!`); visual Content reliably represents **low-level spatial, chromatic, and textural appearance properties** (`"yellow, ellipsoid, dimpled surface"` — matching both real & wax lemons accurately while leaving *"natural lemon"* to judgment)!',
          layer4_dialecticalObjections:
            '**Tim Crane (2009, *Suggested Reading!* “Is Perception a Propositional Attitude?”)** pushes a subtle halfway wedge between Byrne and Naïve Realists: *Granting that perception represents (`has Intentionality`), must perceptual Content copy linguistic **propositional beliefs (`p`)—or is perceptual content **non-propositional, iconic, and non-conceptual (`more like a vivid map than a sentence`)?! **Byrne (2009)** argues propositional accuracy conditions capture perception–belief rational inference most cleanly.',
          layer5_expertFrontierAndTrap:
            '**#1 Debate Edge (`Byrne 2009 vs. Travis / Campbell`):** Remember **Alex Byrne’s sharpest rebuttal to Naïve Realism**: while **Naïve Realists** boast `"No veil between us and world"`, **Illusions (`straight stick appearing bent`)** show veridical perception shares **Contentful Representation** smoothly alongside error (`giving Byrne a neat Common-Factor explanation of rational visual deception`)!',
          primarySource: 'Alex Byrne (2009), "Experience and Content," The Philosophical Quarterly 59(236): 429–451',
          recallAnchor: '**Alex Byrne (2009):** Defends **Content View** against **Travis’s "Silent Senses"** via **illusory misrepresentation** (`Müller-Lyer persists against belief`) + **low-level chromatic Content** (`refuting wax-lemon trick`)!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Snowdon’s Critical Critique of Sense-Datum Theory via the Speckled Hen & Location Puzzles',
          proponent: 'Paul Snowdon (synthesizing Chisholm, Ayer & Austin)',
          sourceWork: '"Sense-Data," Oxford Handbook of Philosophy of Perception (2015), pp. 118–135',
          premises: [
            '**P1 (`Sense-Datum Determinacy`):** Classical Sense-Datum Theory treats sense-data as genuine **concrete Act-Object particulars** possessing every sensed property literally (`"Being = Being Perceived"` — nothing hidden beyond consciousness).',
            '**P2 (`The Speckled Hen Case`):** Glancing briefly at a hen speckled with 48 spots yields clear visual awareness of *"having many speckles"* **without presenting any determinate exact integer (`neither 47 nor 48 nor 49`)**.',
            '**P3 (`Ontological & Epistemic Embarrassments`):** No real individual speckled object (`mental or physical`) can simply have `"many speckles"` without some exact natural-number count (`N`); meanwhile sense-data resist spatial location inside brain or room and breed Cartesian **Veil Skepticism**.',
          ],
          bridgeRule:
            'Any concrete particular object directly apprehended in full transparency cannot possess indeterminate numeric traits (`nor disappear effortlessly between skull and physical space`).',
          conclusion:
            'Visual perception does **NOT** operate as awareness of private concrete **Sense-Datum objects** (`clearing space for Content or Adverbial theories`).',
          classicObjection:
            'Patch Sense-Datum Theory (`Ayer`): allow **"sense-data to exceed conscious notice"** (`actually having 48 speckles even though you only noticed "many"`).',
          counterReply:
            'Admitting unperceived sense-datum properties **collapses Sense-Data’s foundational purpose** (`infallible epistemic immediacy`)—turning private mental sense-data as mysterious and fallible as external physical hens!',
          simpleSummaryHi:
            'Paul Snowdon (2015) बताते हैं कि **Sense-Datum Theory** इन निजी तत्वों को ठोस Act-Object वस्तुएँ मानती है जिनका होना ही उनके दिखने पर टिका है; लेकिन **The Speckled Hen** (`48 धब्बों वाली मुर्गी`) को एक झलक देखने पर हमें केवल *"बहुत सारे धब्बे"* दिखते हैं, न कि कोई पक्की संख्या `48`। कोई भी असली ठोस वस्तु—भले वह मन के भीतर ही क्यों न हो—बिना किसी तय संख्या के महज `"कई धब्बे"` नहीं हो सकती। जब Ayer ने बचाव में कहा कि Sense-Data में बिना दिखे भी 48 धब्बे हो सकते हैं, तो इससे Sense-Datum का सबसे बड़ा आधार (पूरी और अचूक सचेत जानकारी) ही ढह गया, जिससे **Content View** या **Adverbialism** के लिए रास्ता साफ हुआ।',
        },
        {
          id: 'u2_a2',
          title: 'Susanna Siegel’s Method of Phenomenal Contrast for High-Level Visual Content',
          proponent: 'Susanna Siegel (2010)',
          sourceWork: 'The Contents of Visual Experience (2010), Ch. 2',
          premises: [
            '**P1 (`Target Contrast Pair`):** Compare novice `E₁` (`seeing a dense conifer cluster before botany training`) and expert `E₂` (`seeing the identical scene after mastering pine recognition instantaneously`).',
            '**P2 (`Phenomenal Difference`):** Intuitively, overall conscious **what-it-is-like** shifts dramatically between `E₁` and `E₂` (`a visual "pop-out" familiarity`).',
            '**P3 (`Exclusion of Alternatives`):** Careful controls show this shift cannot lie purely inside *un-visual abstract thoughts* (`cognitive post-judgment`), nor solely inside *low-level colors/edges/eye-fixations* (`held identical`).',
          ],
          bridgeRule:
            'If overall visual phenomenology changes across `E₁/E₂` while low-level sensory geometry and pure post-visual thought stay controlled, the shift lives inside **sensory Representational Content**.',
          conclusion:
            'Visual experience itself represents **high-level properties (`such as natural kind "being a pine tree"`)**, validating **The Rich Content View**.',
          classicObjection:
            '**Minimal Content Critics (`Block / Briscoe`):** Training subtly shifts **spatial visual attention and chunking (`low-level figure-ground grouping`)**—requiring zero high-level semantic `"pine-tree"` concepts inside visual content itself!',
          counterReply:
            '**Siegel (`2010`)** concedes careful attention controls remain hard empirically, yet maintains **Gestalt kind-recognition (`like instantly seeing a familiar human face or causal impact`)** transforms holistic visual presentation beyond bare pixel attention!',
          simpleSummaryHi:
            'Susanna Siegel (2010) अपने **Method of Phenomenal Contrast** में एक नौसिखिए (`E₁`) और देवदार के पेड़ों को पहचानने वाले विशेषज्ञ (`E₂`) की तुलना करती हैं: दोनों की आँखों के सामने वही पेड़ होते हुए भी प्रशिक्षित व्यक्ति के देखने का कुल अनुभव (`what-it-is-like`) बदल जाता है। अगर इस बदलाव को केवल देखने के बाद के विचारों या बुनियादी रंग-आकार के बदलाव से अलग कर दिया जाए, तो साबित होता है कि ऊँचे स्तर के गुण (`"being a pine tree"`) सीधे **visual Representational Content** के अंदर प्रवेश करते हैं (**Rich Content View**)। Block और Briscoe कहते हैं कि प्रशिक्षण से केवल देखने का ध्यान और समूह बनाने का तरीका (`attention & chunking`) बदलता है, जिस पर Siegel मानती हैं कि नियंत्रण कठिन होने पर भी चेहरे या पेड़ को एक झटके में पहचानना सीधा perceptual अनुभव ही है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Sense-Datum (Act-Object Model)',
          tradition: 'Early Analytic Epistemology (Russell, Price, Snowdon 2015)',
          literalMeaning: 'Private mind-dependent object of immediate sensing',
          technicalMeaning:
            'A non-physical, mind-dependent entity immediately perceived (`Act` of sensing directed onto private `Object`) during veridical, illusory, or hallucinatory experience, mediating external tables.',
          simpleMeaningHi:
            '**Sense-Datum (`Act-Object Model`)** मन पर निर्भर एक ऐसा गैर-भौतिक निजी पदार्थ है जिसे हम मेज़ या कुर्सी से पहले सीधे देखते हैं—जिसे **Adverbialism** और **Representational Content** दोनों सिरे से खारिज करते हैं।',
          contrastTerm: 'Adverbial Modification / Representational Content',
          sourceAnchor: 'Paul Snowdon (2015), pp. 118–135',
        },
        {
          term: 'The Problem of the Speckled Hen',
          tradition: 'Critique of Sense-Data (Chisholm / Snowdon 2015)',
          literalMeaning: 'Indeterminate speckle count refuting mental objects',
          technicalMeaning:
            'Seeing a hen with *"many speckles"* without any definite count contradicts treating sense-data as complete, determinately propertied inner objects whose being equals being perceived.',
          simpleMeaningHi:
            '**The Problem of the Speckled Hen** दिखाता है कि बिना सही गिनती (`जैसे 48`) के केवल `"बहुत सारे धब्बे"` दिखना इस बात को तोड़ता है कि Sense-Data पूरी तरह निश्चित गुणों वाली ठोस मानसिक वस्तुएँ हैं।',
          contrastTerm: 'Intentional Indeterminacy (`Content View`)',
          sourceAnchor: 'Paul Snowdon (2015), pp. 125–130',
        },
        {
          term: 'The Content View (Representationalism)',
          tradition: 'Contemporary Philosophy of Mind (Siegel 2010; Byrne 2009)',
          literalMeaning: 'Perception bears accuracy-evaluable world-content',
          technicalMeaning:
            'The theory that perceptual experiences possess **Representational Content** (`accurate in veridical perception, inaccurate in illusion/hallucination`), capturing intentionality and phenomenal properties without private sense-data.',
          simpleMeaningHi:
            '**The Content View (Representationalism)** मानता है कि अनुभव दुनिया के बारे में सटीक या गलत जानकारी (**Representational Content**) रखता है, जिससे बिना खोपड़ी के अंदर नकली चित्र रखे ही भ्रम और सच दोनों समझ आ जाते हैं।',
          contrastTerm: 'Relationalism / Naïve Realism',
          sourceAnchor: 'Susanna Siegel (2010), Ch. 2; Alex Byrne (2009)',
        },
        {
          term: 'Method of Phenomenal Contrast',
          tradition: 'Experimental / Phenomenal Methodology (Siegel 2010)',
          literalMeaning: 'Comparing matched conscious pairs to test Rich Content',
          technicalMeaning:
            'Siegel’s four-step argument contrasting pre-expertise (`E₁`) and post-expertise (`E₂`) experiences (`pine trees`) to argue high-level natural kinds and causation enter visual Content directly.',
          simpleMeaningHi:
            '**Method of Phenomenal Contrast** **Susanna Siegel** का वह चार-चरणीय तर्क है जो नौसिखिए (`E₁`) और विशेषज्ञ (`E₂`) के अनुभव की तुलना करके दिखाता है कि पेड़ों की किस्म जैसे ऊँचे गुण भी सीधे दृश्य Content में आते हैं।',
          contrastTerm: 'Sparse Low-Level Conservatism',
          sourceAnchor: 'Susanna Siegel (2010), Ch. 2',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: THEORIES OF PERCEPTION II
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Theories of Perception II',
      whatThisUnitCovers:
        'Examines anti-representationalist **Naïve Realism / Relationalism** via **John Campbell (2002)** (*"The Relational View of Experience"*, *Reference and Consciousness*) and **Harold Langsam (2017)** (*"The Intuitive Case for Naïve Realism"*, *Philosophical Explorations* 20(1): 106–122), alongside **Adverbial Theory** via **William Fish (2021)** (*Philosophy of Perception*, Ch. 4: *"Adverbialism and Qualia Theories"*).',
      simpleIntro:
        'Imagine looking at a bright yellow lemon and being told that the yellowness is merely coded words inside your brain or an inner painted screen. Many philosophers protest that this misses the obvious: the lemon’s own bright skin is literally part of your conscious visual experience! Unit 3 turns to Relational Views (Naïve Realism) and their quirky rivals. John Campbell argues that direct acquaintance with real objects around us makes it possible even to think and talk about them (that cup!). Harold Langsam builds a three-part defense of naïve realism, while William Fish examines two non-relational shortcuts—adverbialism (sensing redly) and qualia—and why they struggle with complex scenes.',
      simpleIntroHi:
        'सोचिए आप एक चमकदार पीला नींबू देख रहे हैं और कोई कहे कि वह पीलापन दरअसल आपके दिमाग के अंदर लिखा हुआ कोई कोड या भीतरी पेंटिंग है। कई दार्शनिक इस बात पर भड़क उठते हैं कि यह तो सीधी-सीधी बात को घुमाना हुआ: असली नींबू का वह पीला रंग खुद आपके देखने के अनुभव का सीधा हिस्सा है! Unit 3 में हम Relational Views (Naïve Realism) और उनके अजीब प्रतिद्वंद्वियों को देखते हैं। John Campbell तर्क देते हैं कि बाहर की असली चीज़ों से सीधा जुड़ाव न हो तो हम ’वह कप!’ कहकर उनके बारे में सोच भी नहीं पाएंगे। Harold Langsam naïve realism के पक्ष में तीन मज़बूत स्तंभ खड़े करते हैं, जबकि William Fish Adverbialism और Qualia जैसे विकल्पों की सीमाएँ जांचते हैं।',
      readingGuides: [
        {
          citation: 'John Campbell, The Relational View of Experience (2002)',
          simpleTakeaway:
            'Campbell champions a radical return to common sense: when you look at a coffee mug, the mug itself—not an inner copy or description—is literally a building block of your conscious experience. Without that direct, open connection to real objects, we could never even point mentally at things to think about them.',
          deepInsight:
            'Campbell advances the Relational View (Naïve Realism) through an explanatory link between conscious experience and demonstrative reference (knowing which object is meant by that F). Unlike representationalism, which treats conscious experience as sharing a common core with hallucination, Campbell argues only genuine object-involving acquaintance grounds our grasp of truth-evaluable reference.',
          simpleTakeawayHi:
            'Campbell आम समझ की तरफ एक दमदार वापसी करते हैं: जब आप किसी कॉफी मग को देखते हैं, तो वह असली मग खुद — न कि उसकी कोई भीतरी कॉपी या विवरण — आपके सचेत अनुभव की एक ईंट होता है। बाहरी चीज़ों से इस सीधे, खुले रिश्ते के बिना हम मानसिक रूप से उनकी तरफ इशारा करके उनके बारे में सोच भी नहीं सकते थे।',
          deepInsightHi:
            'Campbell Relational View (Naïve Realism) को conscious experience और demonstrative reference (’वह F’ का मतलब जानना) के बीच एक व्याख्यात्मक कड़ी बनाकर आगे बढ़ाते हैं। Representationalism जहाँ मानता है कि देखने और hallucination के बीच एक common core है, वहीं Campbell तर्क देते हैं कि केवल वास्तविक वस्तु से जुड़ा सीधा परिचय (acquaintance) ही हमारी सच-झूठ बताने वाली सोच और reference को आधार दे सकता है।',
        },
        {
          citation: 'Harold Langsam, The Intuitive Case for Naïve Realism (2017)',
          simpleTakeaway:
            'Langsam spells out why naïve realism feels so true to everyday life. When you notice the blue of the ocean, you find the color out in the water—not inside your head—and seeing directly justifies your beliefs without guessing. Accepting that hallucinations are totally different states lets us keep this direct bond during real seeing.',
          deepInsight:
            'Langsam systematizes the positive case for naïve realism across three pillars: phenomenal transparency (introspection reveals external qualities, not inner vehicles), immediate epistemological warrant, and metaphysical disjunctivism. Rejecting the Common Kind assumption allows veridical perception to be constitutively world-involving while leaving hallucinations as mere subjective counterfeits.',
          simpleTakeawayHi:
            'Langsam साफ बताते हैं कि naïve realism रोज़मर्रा के जीवन में इतना सच्चा क्यों महसूस होता है। जब आप समंदर का नीला रंग देखते हैं, तो आप उस नीलेपन को बाहर पानी में पाते हैं — अपने सिर के अंदर नहीं — और यह देखना बिना किसी अंदाज़े के आपके विश्वास को सही ठहराता है। Hallucinations को बिल्कुल अलग किस्म की घटना मानकर हम असली देखने का यह सीधा रिश्ता बचा सकते हैं।',
          deepInsightHi:
            'Langsam naïve realism के सकारात्मक पक्ष को तीन स्तंभों में व्यवस्थित करते हैं: phenomenal transparency (आत्मनिरीक्षण करने पर भीतरी माध्यम नहीं, बल्कि बाहरी गुण दिखते हैं), सीधा epistemological warrant, और metaphysical disjunctivism। Common Kind धारणा को अस्वीकार करने से सच्चा देखना दुनिया को शामिल करने वाला (world-involving) बना रहता है, जबकि hallucinations केवल व्यक्तिपरक नकल बनकर रह जाते हैं।',
        },
        {
          citation: 'William Fish, Adverbialism and Qualia Theories (Ch. 4, 2021)',
          simpleTakeaway:
            'To dodge inventing spooky inner objects like sense-data, adverbialism treats seeing a red circle not as staring at a red mental dot, but as sensing redly and circularly—like dancing gracefully. Yet Fish shows how this clever grammar trick breaks down fast when you try to describe seeing a red square beside a green circle simultaneously.',
          deepInsight:
            'Fish evaluates adverbialism and non-intentional qualia theories as internalist alternatives to sense-data. While adverbial modification dissolves reified mental particulars, it collapses on Frank Jackson’s Many-Property Problem: sensing redly-and-squarely-and-greenly-and-circularly cannot distinguish a red square plus green circle from a green square plus red circle without smuggling structural relations back in.',
          simpleTakeawayHi:
            'Sense-data जैसी अजीब भीतरी चीज़ें न माननी पड़ें, इसके लिए Adverbialism कहता है कि लाल गोला देखने का मतलब किसी लाल मानसिक बिंदु को घूरना नहीं, बल्कि ’लाल-ढंग से और गोल-ढंग से अनुभव करना (sensing redly and circularly)’ है — जैसे कोई खूबसूरती से नाचता है। लेकिन Fish दिखाते हैं कि यह चतुर व्याकरण वाली तरकीब तब फेल हो जाती है जब आप एक साथ हरे गोले के बगल में लाल चौकोर को देखते हैं।',
          deepInsightHi:
            'Fish adverbialism और non-intentional qualia सिद्धांतों को sense-data के भीतरी (internalist) विकल्पों के रूप में परखते हैं। जहाँ क्रियाविशेषण (adverbial modification) अलग से गढ़ी गई मानसिक वस्तुओं को तो हटा देता है, वहीं यह Frank Jackson की Many-Property Problem पर ढह जाता है: ’redly-and-squarely-and-greenly-and-circularly’ अनुभव करना यह अंतर नहीं बता सकता कि लाल चौकोर के साथ हरा गोला है या हरे चौकोर के साथ लाल गोला।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'John Campbell (2002): The Relational View (`Naïve Realism`) & Conscious Demonstrative Reference',
          tier: 'Basic',
          simpleBasicsHi:
            'John Campbell (2002) भाषा और सोच के दर्शन से Representationalism पर बड़ा हमला करते हैं। वे पूछते हैं: आप किसी मेज़ की तरफ देखकर कैसे सोच पाते हैं कि ’वह मेज़ चौकोर है’ (conscious demonstrative reference)? Content View में तो आपके दिमाग में एक फिल्म जैसी तस्वीर घूम रही होती है, भले बाहर कुछ न हो। Campbell कहते हैं कि अगर असली बाहरी मेज़ खुद आपकी चेतना का सीधा हिस्सा (three-place relation) न हो, तो आपको कभी पक्का पता ही नहीं चल पाएगा कि आपका ’वह’ शब्द आखिर दुनिया की किस चीज़ की ओर इशारा कर रहा है।',
          simpleDeepHi:
            'Campbell के Relationalism (Naïve Realism) में सच्चे अनुभव और hallucination के बीच कोई एक जैसा भीतरी ढाँचा नहीं होता। जब आप एक असली कॉफी मग देखते हैं, तो वह मग खुद अनुभव के संविधान (constitution) में शामिल होकर हमें demonstrative thought और knowledge of reference देता है — जो किसी भी अंदरूनी representation से मुमकिन नहीं है क्योंकि भीतरी तस्वीर यह तय नहीं कर सकती कि असली संदर्भ बाहर किस वस्तु से जुड़ा है।',
          layer1_whatIsIt:
            'In *"The Relational View of Experience"* (`2002, Ch. 6` of *Reference and Consciousness*), **John Campbell** attacks Representationalism (`Siegel/Byrne`) from an unexpected **Philosophy of Language & Thought** angle: arguing that **you could never even think `"THAT physical cup is chipped"` (`conscious demonstrative reference`) unless conscious experience literally consists in a primitive three-place Acquaintance *Relation* holding directly between you and the physical cup itself (`Naïve Realism`)!**',
          layer2_whyItMattersAndAnalogy:
            'Consider **two ways of grounding `"THAT table"`**:\n- **Representational View (`Content View`):** Inside your brain floats a mental *representation / descriptive filmstrip* of a square oak table (`even if an Evil Demon triggered it in darkness!`). Now ask **John Campbell**: *"Wait—how on earth do you FIRST learn what the word/concept `‘square’` or `‘that individual oak table’` hooks onto in physical reality, if all consciousness ever inspects directly is an internal representational map?!"* Thinking about a world via *representations alone* begs the very question—**how do inner mental representations acquire external reference (`grounding Knowledge of Reference`)?!**\n- **Campbell’s Relational Breakthrough:** Conscious visual attention acts like an **unmediated spotlight touching the real external table directly (`Relational View`)**—so physical objects and their genuine surface properties literally enter as **constituents of phenomenal character**, giving you direct **"Knowledge of Reference"** enabling demonstrative thought `"THAT object"`!',
          layer3_deepMechanism:
            'Unpack **Campbell’s (`2002`) relational critique of Representationalism cleanly**:\n**(1) Three-Place Relation vs. Internal Representation:** On **Relationalism**, veridical experience isn’t *internal mental photo (`Representation`)* plus accidental cause; **the real external cup IS part of the conscious experience itself (`Subject — Acquaintance — Object`)**!\n**(2) The Explanatory Role of Phenomenal Attention (`Object-Seeing Precedes Conceptual Categorization`):** In **Blindsight** cases (`damaged V1 patients accurately guessing shapes without conscious visual awareness!`), patients lack *spontaneous knowledge of what `"that"` object refers to* to act rationally! Conscious visual experience grounds **knowing which real physical thing `"that"` designates** BEFORE you even attach descriptive concepts.\n**(3) Why Representationalism Fails Campbell’s Test:** Even **singular Fregean / Russellian Content** only *describes* properties (`leaving you blind as to why consciousness spotlights THAT particular physical apple unless external acquaintance precedes representation!`).',
          layer4_dialecticalObjections:
            '**Alex Byrne (`2009`)** and **Tyler Burge** push back acutely against Campbell: *(1)* **Casual Matching / Hallucination Challenge:** If your brain produces identical V1–V4 electrical patterns during a flawless hallucination (`zero real cup anywhere!`), how can **real cups** be literal *constituents* of conscious seeing when identical brain patterns lack them?! (**Campbell** accepts **Disjunctivism** cleanly: identical proximate brain activity enables acquaintance **solely when unimpeded world-contact completes the relation**!).',
          layer5_expertFrontierAndTrap:
            '**#1 Relationalist Trap (`Role of the Brain`):** NEVER write *"John Campbell thinks eyesight skips photons and retinas completely (`telepathy!`)"*! **Naïve Realists fully accept causal retinal/cortical physics (`enabling conditions`)**—insisting simply that neural computation *enables* the mind to enter a **world-involving Acquaintance Relation** rather than painting private inner surrogates!',
          primarySource: 'John Campbell (2002), "The Relational View of Experience," Reference and Consciousness',
          recallAnchor: '**John Campbell (2002):** **Relationalism (`Naïve Realism`)** treats real objects as **literal constituents of consciousness**, explaining **Knowledge of Reference (`"THAT cup"`)** impossible on Representationalism!',
        },
        {
          id: 'u3_c2',
          name: 'Harold Langsam (2017): The Intuitive Case for Naïve Realism (`Transparency + Epistemology + Disjunctivism`)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Harold Langsam (2017) तीन आसान और मजबूत कारणों से Naïve Realism को सबसे सहज सिद्धांत बताते हैं: पहला Transparency — जब आप टमाटर का लाल रंग देखते हैं, तो वह लालिमा बाहर टमाटर पर महसूस होती है, दिमाग के अंदर नहीं। दूसरा Epistemology — देखना हमें बाहर की चीज़ों का सीधा प्रमाण देता है। तीसरा Disjunctivism — अगर दो चीज़ें एक जैसी दिखती हैं, तब भी असली देखना और नकली hallucination अंदर से दो अलग घटनाएँ हैं।',
          simpleDeepHi:
            'Langsam की खास चाल Unit 2 के Intentionalists (Siegel और Byrne) के खिलाफ है: वे कहते हैं कि सिर्फ ’content’ की बात करके Intentionalists भी Common Kind फंदे में फँस जाते हैं — क्योंकि उनके अनुसार भी दिमाग को एक vat (जार) में रखकर बिल्कुल वही अनुभव पैदा किया जा सकता है! जबकि Naïve Realism कहता है कि दिमाग केवल अनुभव का कारण (causal condition) है, पर असली अनुभव के बनने (constitutive nature) में बाहर की दुनिया खुद शामिल होती है।',
          layer1_whatIsIt:
            'In *"The Intuitive Case for Naïve Realism"* (`Philosophical Explorations 2017, pp. 106–122`), **Harold Langsam** rebuilds Naïve Realism cleanly from everyday pre-theoretical intuition—arguing that **Common-Factor theories (`Sense-Data AND Intentionalism!`) secretly alienate us from genuine external truth**, whereas **Naïve Realism + Epistemic Disjunctivism** honors both **Phenomenal Transparency** (`revealing physical surfaces directly`) and **Unmediated Empirical Justification**!',
          layer2_whyItMattersAndAnalogy:
            'Notice **Langsam’s subtle twist aimed directly at Unit 2 Representationalists (`Siegel & Byrne`)**: Intentionalists love bragging `"Hey! We fixed Sense-Data skepticism by keeping experience directly about external tables (`Content`) without inner paint!"` **Wait (`Langsam 2017`)!** Think closely: under **Common-Factor Intentionalism**, the exact mental state you enjoy looking at a ripe lemon **could equally occur completely hallucinating inside an empty dark vat (`same Content + same Phenomenology!`)**! Look what happens epistemically: *by itself, your conscious experience NEVER guarantees a real lemon exists (`forcing skeptical inference from internal appearances to real world`—just like Descartes’s Veil!)*. Only **Naïve Realism (`where real lemon-surfaces literally constitute veridical consciousness!`)** preserves common sense: *"I know THAT lemon is yellow **simply by seeing it (`no detached inner screen needed`)!**"*',
          layer3_deepMechanism:
            'Master **Langsam’s (`2017, pp. 106–122`) three reinforcing pillars**:\n**(1) Transparency Taken Seriously:** Common-sense phenomenology insists conscious qualities (`bright matte redness`) belong **literally to physical tomatoes**, NOT internal brain-states or uninstantiated *"intentional redness"*.\n**(2) Direct Epistemic Grounding (`vs. Veil Skepticism`):** Because veridical sight incorporates the **real external object**, seeing `o is F` provides **conclusive, non-inferential epistemic contact (`factive seeing`)**, defeating skeptical inference traps.\n**(3) Disjunctivist Shield Against Hallucination (`Why "Same Brain ≠ Same Mind"`):** Against the **Same-Proximate-Cause Objection (`identical brain firing -> must share common mental kind`)**, **Langsam** distinguishes **Constitutive Metaphysical Explanation** (`veridical seeing requires an external physical anchor!`) from **Local Neural Cause** (`brain states merely produce *Subjective Indistinguishability*, NEVER duplicating genuine perceptual relation!`).',
          layer4_dialecticalObjections:
            'Critics (**Matthew Nudds**, **Byrne**) press **Langsam** hard on **Phenomenal Indistinguishability (`"Negative Epistemic"` Disjunctivism)**: *Wait—if hallucinating Macbeth literally has ZERO positive mental quality in common with real dagger-seeing, why does Macbeth feel 100% visually vivid pinkness/sharpness right before blinking?!* Calling hallucination *"merely indistinguishable from real seeing"* (`Martin’s Negative Disjunctivism`) sounds suspiciously empty unless Disjunctivists offer a positive account of hallucination’s vividness!',
          layer5_expertFrontierAndTrap:
            '**#1 Distinction Guard (`Langsam vs. Intentionalism`):** Always clearly articulate **why Langsam (`2017`) rejects *BOTH* Sense-Data AND Intentionalism**: both are **Common-Kind / Internalist** theories treating veridical experience as something achievable **even if the external world vanished (`brain in a vat`)**, breaking genuine relational Openness!',
          primarySource: 'Harold Langsam (2017), "The Intuitive Case for Naïve Realism," Philosophical Explorations 20(1): 106–122',
          recallAnchor: '**Harold Langsam (2017):** Defends **Naïve Realism + Disjunctivism**—proving *even Intentionalism* breaks direct Openness via vat-replicable Common Factors (`while defending Causal Brain ≠ Constitutive Mind`).',
        },
        {
          id: 'u3_c3',
          name: 'William Fish (2021): Adverbialism, Qualia & Frank Jackson’s Many-Property Problem',
          tier: 'Advanced',
          simpleBasicsHi:
            'William Fish (2021, Ch. 4) दिखाते हैं कि Chisholm और Ducasse जैसे thinkers ने Sense-Data से बचने के लिए Adverbialism कैसे बनाया: जैसे ’दर्द महसूस करना’ का मतलब यह नहीं कि हवा में ’दर्द’ नाम की कोई मूर्ति तैर रही है — बल्कि बस आपके महसूस करने का तरीका ’दर्दभरा’ है। वैसे ही ’लाल चौकोर देखना’ असल में कोई लाल चीज़ देखना नहीं, बल्कि ’लाल-और-चौकोर ढंग से देखना’ (sensing redly and squarely) है।',
          simpleDeepHi:
            'लेकिन Frank Jackson की Many-Property Problem ने Adverbialism को धराशायी कर दिया: मान लीजिए आप एक ही समय में एक ’लाल चौकोर और हरा गोला’ देखते हैं, और दूसरी बार ’हरा चौकोर और लाल गोला’ देखते हैं। Adverbialism में दोनों का विवरण एक ही निकलेगा (’redly, squarely, greenly, circularly’)! इसके अलावा यह Transparency के भी खिलाफ जाता है, क्योंकि लाल रंग हमें बाहर किसी चीज़ का गुण दिखता है, न कि हमारे खुद के देखने का कोई तरीका।',
          layer1_whatIsIt:
            'In *Chapter 4 ("Adverbialism and Qualia Theories")* of *Philosophy of Perception* (`2021`), **William Fish** examines **Adverbial Theory (`Roderick Chisholm, Curt Ducasse, Wilfrid Sellars`)**—an ingenious **anti-object strategy** avoiding non-physical Sense-Data cleanly by converting **Nouns (`"I sense a red sense-datum"`)** into **Adverbs modifying the verb of sensing (`"I sense redly"`)**, just as `"waltzing a waltz"` means `"dancing in a waltzing manner"` with NO separate spooky object `"a waltz"`!',
          layer2_whyItMattersAndAnalogy:
            'Watch **Chisholm’s grammatical rescue (`Fish 2021, Ch. 4`)**: Suppose you get kicked hard in the shin and groan **"I have a sharp pain!"** Nobody thinks a mystical ghostly little statue called *"The Pain"* floats in thin air beside your leg (`you simply feel pain-fully / hurt in a sharp way!`). Likewise, when Macbeth hallucinates a **"pink rat" (`NO physical rat anywhere!`)**, **Sense-Datum theory** foolishly invents a fake pink ghost-object sitting inside Macbeth’s mind! **Adverbialism** snaps: *"Delete the fake ghost noun! Macbeth simply **experiences pink-rat-ly** (`modifying how he senses, requiring ONLY Macbeth himself + mental modification`)!"* Wait—immediately **Frank Jackson (`1975`)** destroys simple adverbial grammar with **two plain geometric shapes**: how does adverbialism distinguish **"Seeing a RED square AND a BLUE triangle"** from **"Seeing a BLUE square AND a RED triangle"**?!',
          layer3_deepMechanism:
            'Trace **Adverbialism’s (`Fish 2021, Ch. 4`) mechanism AND twin decisive defeats**:\n**(1) Ontological Parsimony (`Eliminating Sense-Datum Nouns`):** Replaces `S senses [x: Red(x) ∧ Square(x)]` with monadic mental event predicate `Senses_redly_and_squarely(S)`—requiring zero weird immaterial objects (`Act-Object → Act-Adverb`)!\n**(2) Jackson’s Lethal "Many-Property Problem" (`1975`):**\n  - Consider **Scene 1:** **Red Square** on left + **Blue Triangle** on right.\n  - **Scene 2:** **Blue Square** on left + **Red Triangle** on right.\n  - Under plain logical conjunction of adverbs: `"I sense redly ∧ squarely ∧ bluely ∧ triangularly"` is **100% LOGICALLY IDENTICAL across BOTH scenes**—failing catastrophically to capture **which color binds to which shape (`the Binding Problem`!)**!\n**(3) Loss of Phenomenal Transparency (`#2 Flaw`):** Saying `"I feel redly"` turns visual color from an **external worldly surface trait** (`apples`) into an **inward mood-like bodily way of feeling**—clashing wildly against Moore’s **Transparency**!',
          layer4_dialecticalObjections:
            '**Advanced Adverbialists (`Tye 1984`, `Michael Tye’s Coin-Operator Logic`)** tried inventing special hyphenated unbreakable compound operators (`e.g. "sensing red-and-square-ly ∧ blue-and-triangular-ly"`) **OR** spatial-region adverbs (`"sensing red-left-ly"`). Wait: **Frank Jackson & Fish (2021)** show those rigid fused predicates either **cannot explain logical entailment (`why sensing red-and-square-ly entails sensing redly!`)** OR secretly smuggle **spatial representational Content** back in!',
          layer5_expertFrontierAndTrap:
            '**#1 Adverbialism Mastery (`Both Flaws Needed!`):** On Unit 3 essays, pair **Frank Jackson’s Many-Property Problem (`structural failure of adverb-binding across red-square/blue-triangle swaps`)** right alongside **Phenomenal Transparency Violation (`turning worldly surfaces into inward adverbial ways of feeling`)**!',
          primarySource: 'William Fish (2021), Philosophy of Perception, Ch. 4: "Adverbialism and Qualia Theories"',
          recallAnchor: '**Adverbialism (`Fish 2021 Ch. 4`):** Drops private sense-data (`"senses redly"`) ⇒ smashed by **Jackson’s Many-Property Problem (`Red Square + Blue Triangle` ambiguity)** & **Transparency failure**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'John Campbell’s Knowledge-of-Reference Argument for Relationalism',
          proponent: 'John Campbell (2002)',
          sourceWork: '"The Relational View of Experience," Reference and Consciousness (2002)',
          premises: [
            '**P1 (`Demonstrative Thought Grounding`):** To grasp a singular empirical demonstrative thought (`"THAT glass is empty"`), a subject must know *which physical object* `"that"` singles out (`Knowledge of Reference`), rather than grasping blind descriptions.',
            '**P2 (`Representationalist Gap`):** On Internalist Representationalism (`Common Factor`), conscious experience presents merely *mental Content/Accuracy Conditions* separable entirely from the real glass (`as shown by matched hallucinations`).',
            '**P3 (`Acquaintance Prerequisite`):** Only a conscious **three-place Acquaintance Relation** directly involving the physical glass itself (`Relationalism`) explains how visual attention pins down real singular objects prior to propositional judgment (`contrasting blindsight patients`).',
          ],
          bridgeRule:
            'Explanatory necessity for singular perceptual reference rules out pure internalist surrogates as primary consciousness.',
          conclusion:
            'Veridical visual experience is **fundamentally Relational (`Naïve Realism`)** rather than internal Representational Content.',
          classicObjection:
            '**Alex Byrne (2009) & Singular Content Defenders (`Burge`):** Representational Content can contain **object-dependent / de re singular slots** (`referencing the real glass *via* causal sight without abandoning accuracy conditions!`).',
          counterReply:
            '**Campbell (`2002`)** replies that calling a mental slot *"causally anchored"* (`de re representation`) still treats *consciousness* as an internal filmstrip—leaving unexplained how **experiencing consciously** (`not unconscious retinal tracking like Blindsight!`) puts the physical object directly in view!',
          simpleSummaryHi:
            'John Campbell (2002) पूछते हैं कि हम **"वह लाल कप टूट गया" (`THAT red cup`)** जैसा सीधा इशारा करने वाला विचार कैसे बना पाते हैं, और जवाब देते हैं कि इसके लिए पहले हमें पता होना चाहिए कि हम किस चीज़ की बात कर रहे हैं (**Knowledge of Reference**)। अंदरूनी **Representationalism** सिर्फ मन के अंदर का Content देता है, जबकि केवल **तीन-पक्षीय सचेत Acquaintance** (`Subject — Consciousness — Real Cup`, जिसकी कमी **Blindsight** में दिखती है) ही असली कप को विचार के लिए सामने रखती है। Alex Byrne और Burge जवाब में *de re* या वस्तु-आधारित Content का प्रस्ताव रखते हैं, पर Campbell कहते हैं कि सिर्फ कारण से जुड़ा होना भी चेतना को अंदरूनी मान लेता है बजाय खुद उस चीज़ से जुड़ने के।',
        },
        {
          id: 'u3_a2',
          title: 'Frank Jackson’s Many-Property Argument Refuting Simple Adverbialism',
          proponent: 'Frank Jackson (1975, via William Fish 2021 Ch. 4)',
          sourceWork: 'Philosophy of Perception: A Contemporary Introduction (2021), Ch. 4',
          premises: [
            '**P1 (`Adverbial Translation Rule`):** To eliminate mental sense-data objects, Adverbialism converts adjective-noun reports (`"senses a red square"`) into verb-modifying adverbs (`"senses redly and squarely"`).',
            '**P2 (`Matched Permutation Contrast`):** Experience `E_A` sees a **Red Square + Blue Triangle**; visibly distinct Experience `E_B` sees a **Blue Square + Red Triangle**.',
            '**P3 (`Symmetry Collapse`):** Translating `E_A` and `E_B` via conjoined adverbs produces the **EXACT same unordered conjunction** (`Senses_redly ∧ Senses_squarely ∧ Senses_bluely ∧ Senses_triangularly`), destroying color–shape binding!',
          ],
          bridgeRule:
            'Any formal perceptual semantics failing to distinguish fundamentally distinct visual arrays (`E_A ≠ E_B`) is structurally inadequate.',
          conclusion:
            '**Simple Adverbialism fails (`losing feature-binding across simultaneous objects`)**, motivating either **Relationalism** or **Structured Representational Content**.',
          classicObjection:
            '**Tye’s Hyphenated Co-Adverbs (`"red-square-ly"`):** Bind traits tightly into non-separable compound adverbs (`"sensing red-square-ly AND blue-triangular-ly"`).',
          counterReply:
            'Compound unbreakable operators fail elementary logical inferences (`why sensing red-square-ly entails sensing redly!`) OR secretly smuggle spatial **object/region placeholders (`Content View` / `Sense-Data`)** back inside grammar!',
          simpleSummaryHi:
            'William Fish (2021, Ch. 4) **Frank Jackson की Many-Property Problem** से दिखाते हैं कि साधारण **Adverbialism** (`"मैं लाल और चौकोर ढंग से महसूस करता हूँ"`) क्यों फेल हो जाती है। अगर एक अनुभव `E_A` में **लाल वर्ग + नीला त्रिभुज** हो और दूसरे अलग अनुभव `E_B` में **नीला वर्ग + लाल त्रिभुज**, तो इन्हें केवल क्रिया-विशेषणों से जोड़ने पर दोनों का बिल्कुल एक ही बिना क्रम वाला वाक्य (`redly ∧ squarely ∧ bluely ∧ triangularly`) बन जाता है। Tye ने इन्हें जोड़कर `"red-square-ly"` बनाने का सुझाव दिया, लेकिन इससे यह आसान तार्किक नियम टूटता है कि `"red-square-ly"` से `"redly"` कैसे निकलता है, और चुपके से फिर वही अंदरूनी स्थानिक ढाँचा लाना पड़ता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Naïve Realism (Relationalism)',
          tradition: 'Contemporary Philosophy of Perception (Campbell 2002; Langsam 2017)',
          literalMeaning: 'Consciousness directly includes physical objects themselves',
          technicalMeaning:
            'The view that veridical sensory experience is **fundamentally an unmediated relational Acquaintance** with external physical objects and their properties (`which literally constitute phenomenal character`), rather than inner representations.',
          simpleMeaningHi:
            '**Naïve Realism (Relationalism)** मानता है कि सही देखने में कोई अंदरूनी चित्र नहीं होता बल्कि खुद असली भौतिक वस्तुएँ और उनके गुण सीधे हमारी चेतना का हिस्सा (**Acquaintance**) बनते हैं।',
          contrastTerm: 'Representationalism / Sense-Datum Theory',
          sourceAnchor: 'Campbell (2002); Langsam (2017)',
        },
        {
          term: 'Disjunctivism',
          tradition: 'Oxford Realism (Hinton, Martin, Langsam 2017)',
          literalMeaning: 'Splitting veridical sight cleanly away from hallucination',
          technicalMeaning:
            'Rejection of the **Common Kind Assumption**: insisting `"S looks to see F"` designates either a genuine **world-involving relational seeing** OR a completely distinct **deceptive hallucination**, sharing zero fundamental mental essence.',
          simpleMeaningHi:
            '**Disjunctivism** **Common Kind Assumption** को खारिज करके कहता है कि असली देखना और पूरा मतिभ्रम ऊपर से एक जैसे लगने पर भी अंदर से दो बिल्कुल अलग किस्म की घटनाएँ हैं जिनका कोई साझा मानसिक रूप नहीं।',
          contrastTerm: 'Common Factor / Common Kind Assumption',
          sourceAnchor: 'Harold Langsam (2017), pp. 106–122',
        },
        {
          term: 'Adverbialism',
          tradition: 'Analytic Anti-Object Perception Theory (Chisholm / Fish 2021 Ch. 4)',
          literalMeaning: 'Qualities are modes of sensing rather than inner things',
          technicalMeaning:
            'Eliminates private sense-data particulars by translating `"sensing a red cube"` into monadic **adverbial ways of experiencing (`"sensing redly and cubically"`)**.',
          simpleMeaningHi:
            '**Adverbialism** निजी मानसिक चीज़ों (`sense-data`) को हटाने के लिए `"लाल घन देखना"` को देखने के एक तरीके या क्रिया-विशेषण (`"सेंसिंग रेडली और क्यूबिकली"`) में बदल देता है।',
          contrastTerm: 'Act-Object Sense-Datum Model',
          sourceAnchor: 'William Fish (2021), Ch. 4',
        },
        {
          term: 'The Many-Property Problem',
          tradition: 'Critique of Adverbialism (Frank Jackson / Fish 2021)',
          literalMeaning: 'Feature-binding ambiguity in simultaneous sensations',
          technicalMeaning:
            'Objection proving unordered adverb conjunctions cannot distinguish seeing a **red square + blue circle** from seeing a **blue square + red circle**, exposing failure to bind properties across locations.',
          simpleMeaningHi:
            '**The Many-Property Problem** दिखाता है कि अलग-अलग क्रिया-विशेषणों को जोड़ने से `"लाल वर्ग + नीला वृत्त"` और `"नीला वर्ग + लाल वृत्त"` में फर्क नहीं हो पाता, क्योंकि यह गुणों को सही जगहों से जोड़ने में नाकाम रहता है।',
          contrastTerm: 'Structured Representational Content',
          sourceAnchor: 'William Fish (2021), Ch. 4',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: PERCEPTION, COGNITION AND MORE
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Perception, Cognition and More',
      whatThisUnitCovers:
        'Explores contemporary empirical–philosophical frontiers via **Anders Nes, Kristoffer Sundberg & Sebastian Watzl (2021)** (*"The Perception/Cognition Distinction"*, *Inquiry* 66(2): 165–195) and **Casey O’Callaghan (2017)** (*"Enhancement Through Coordination"*, *Current Controversies in Philosophy of Perception*, pp. 109–120).',
      simpleIntro:
        'Walk past a bakery, smell warm bread, hear a kettle whistle, and see golden loaves through the glass—everything fuses seamlessly into one rich moment, and you immediately think, fresh sourdough! This closing unit asks two cutting-edge questions at the edge of philosophy and cognitive science. First, where does automatic sensory perception stop and conscious thinking (cognition) begin—for instance, why do two lines in an optical illusion still look unequal even after a ruler proves they match? Second, Casey O’Callaghan challenges textbooks that treat sight, hearing, and touch as five separate tunnels, showing how our senses constantly team up to reveal things—like flavor or speech—that no single sense could grasp alone.',
      simpleIntroHi:
        'किसी बेकरी के पास से गुज़रते हुए ताज़ी ब्रेड की खुशबू, केतली की सीटी और कांच के पीछे सुनहरे पाव का दिखना — सब कुछ एक ही पल में घुलमिल जाता है और आप तुरंत सोचते हैं, ’ताज़ा sourdough!’ इस आखिरी unit में दर्शन और cognitive science के दो सबसे ताज़ा सवाल आते हैं। पहला: अपने आप होने वाला संवेदी देखना (Perception) कहाँ खत्म होता है और सचेत सोचना (Cognition) कहाँ शुरू होता है — जैसे नाप लेने के बाद भी भ्रम में दोनों रेखाएँ बराबर क्यों नहीं दिखतीं? दूसरा: Casey O’Callaghan उन पुरानी किताबों को चुनौती देते हैं जो पाँचों इंद्रियों को अलग-अलग सुरंगें मानती हैं, और दिखाते हैं कि हमारी इंद्रियाँ मिलकर स्वाद या बातचीत जैसी चीज़ें पकड़ती हैं जो कोई एक इंद्री अकेले नहीं समझ सकती।',
      readingGuides: [
        {
          citation: 'Anders Nes and Kristoffer Sundberg (Part 1: Nes, Sundberg & Watzl 2021)',
          simpleTakeaway:
            'Every day we switch effortlessly from seeing shapes to judging what they mean, yet scientists still argue fiercely over whether there is a sharp border between perception and thought. This opening author line introduces the core challenge: how do we separate raw sensory intake from beliefs and reasoning without drawing an arbitrary line?',
          deepInsight:
            'Opening the collaborative inquiry by Nes, Sundberg, and Watzl (2021), this part sets up the architectural problem in philosophy of mind and cognitive science: whether perception and cognition constitute distinct natural kinds with sharp functional boundaries or lie along a continuous predictive spectrum.',
          simpleTakeawayHi:
            'हर रोज़ हम बिना सोचे चीज़ें देखने से लेकर उनका मतलब निकालने तक फिसलते रहते हैं, फिर भी वैज्ञानिक इस बात पर बहस करते हैं कि क्या Perception और Thought के बीच कोई पक्की दीवार है। यह शुरुआती हिस्सा मुख्य चुनौती रखता है: बिना मनमानी लकीर खींचे हम कच्चे संवेदी अनुभव को अपने विश्वासों और तर्क से कैसे अलग करें?',
          deepInsightHi:
            'Nes, Sundberg और Watzl (2021) के साझा शोध की शुरुआत करते हुए, यह भाग philosophy of mind और cognitive science की बुनियादी architectural समस्या को रखता है: क्या perception और cognition अलग-अलग प्राकृतिक श्रेणियाँ (distinct natural kinds) हैं जिनकी फंक्शनल सीमाएँ पक्की हैं, या फिर दोनों एक निरंतर predictive spectrum पर फैले हुए हैं।',
        },
        {
          citation: 'Kristoffer Sundberg and Sebastian Watzl (Part 2: Encapsulation & Cognitive Penetration)',
          simpleTakeaway:
            'Even when you measure two lines in an illusion and know with 100% certainty they are equal, your eyes stubbornly keep seeing one as longer. That stubbornness suggests perception runs largely on autopilot—encapsulated away from what you consciously believe or wish.',
          deepInsight:
            'Continuing Nes, Sundberg, and Watzl’s framework, this strand examines informational encapsulation and cognitive penetration (Fodorian modularity): testing whether beliefs, expectations, or desires can directly reshape early sensory processing, or whether top-down influences operate only via pre-perceptual attention and post-perceptual judgment.',
          simpleTakeawayHi:
            'भले ही आप किसी भ्रम की दो रेखाओं को नाप लें और 100% पक्के हों कि वे बराबर हैं, आपकी आँखें ज़िद से एक को लंबा ही देखती रहती हैं। यह ज़िद बताती है कि देखना काफी हद तक autopilot (encapsulated) पर चलता है — और आप जो जानते या चाहते हैं, उससे आसानी से बदलता नहीं है।',
          deepInsightHi:
            'Nes, Sundberg और Watzl के ढाँचे को आगे बढ़ाते हुए यह हिस्सा informational encapsulation और cognitive penetration (Fodorian modularity) को परखता है: यानी क्या हमारे विश्वास, उम्मीदें या इच्छाएँ शुरुआती संवेदी प्रोसेसिंग को सीधे बदल सकती हैं, या फिर top-down असर सिर्फ देखने से पहले के ध्यान (attention) और देखने के बाद के फैसले (judgment) तक सीमित रहते हैं।',
        },
        {
          citation: 'Sebastian Watzl (Part 3: Iconic Format & Stimulus Dependence)',
          simpleTakeaway:
            'Another big clue separating seeing from thinking is how they store information. Thought works like a sentence—combining separate words like cat and mat—whereas perception works more like a continuous photograph tied closely to whatever object is right in front of you right now.',
          deepInsight:
            'This component of Nes, Sundberg, and Watzl’s taxonomy contrasts representational format (analog, iconic, non-conceptual perceptual maps versus discrete, propositional conceptual structure) alongside stimulus-dependence, showing why sensory experiences normally track ongoing environmental stimulation while thoughts roam freely across memories, hypotheses, and abstract possibilities.',
          simpleTakeawayHi:
            'देखने और सोचने को अलग करने वाला एक और बड़ा सुराग है कि वे जानकारी को किस रूप में रखते हैं। सोचना एक वाक्य की तरह काम करता है — ’बिल्ली’ और ’चटाई’ जैसे अलग शब्दों को जोड़कर — जबकि देखना एक लगातार चलती हुई तस्वीर (photograph) की तरह होता है जो ठीक इस वक्त आपके सामने मौजूद चीज़ से बँधा रहता है।',
          deepInsightHi:
            'इस वर्ग में representational format (यानी analog, iconic, non-conceptual perceptual नक्शों बनाम discrete, propositional conceptual संरचना) के साथ-साथ stimulus-dependence की तुलना की जाती है। इससे पता चलता है कि संवेदी अनुभव सामान्यतः सामने हो रही उत्तेजनाओं से बँधे रहते हैं, जबकि विचार यादों, अनुमानों और अमूर्त संभावनाओं में आज़ाद घूम सकते हैं।',
        },
        {
          citation: 'Nes, Sundberg & Watzl, The Perception/Cognition Distinction (Inquiry 66(2), 2021)',
          simpleTakeaway:
            'Pulling all those clues together, Nes, Sundberg, and Watzl argue that no single magic test cleanly divides seeing from thinking. Instead, perception and cognition differ across a cluster of features—stubborn autopilot habits, picture-like formats, and direct ties to sensory organs—that usually travel together.',
          deepInsight:
            'In their full 2021 synthesis, Nes, Sundberg, and Watzl reject both simplistic single-criterion dividers and radical skepticism about the border. They defend a multi-dimensional cluster account uniting encapsulation, iconic format, phenomenology, and stimulus-control, reframing cognitive-penetration disputes as empirical inquiries into how these dimensions dissociate.',
          simpleTakeawayHi:
            'इन सभी सुरागों को जोड़ते हुए Nes, Sundberg और Watzl कहते हैं कि कोई एक जादुई कसौटी देखने और सोचने को साफ-साफ नहीं बाँटती। इसके बजाय Perception और Cognition कई लक्षणों के एक समूह (cluster) से अलग होते हैं — जैसे ज़िद्दी autopilot आदतें, तस्वीर जैसा रूप और इंद्रियों से सीधा जुड़ाव — जो अक्सर साथ चलते हैं।',
          deepInsightHi:
            'अपने पूरे 2021 संश्लेषण में Nes, Sundberg और Watzl किसी एक कसौटी वाले आसान विभाजन और इस भेद को पूरी तरह खारिज करने वाले संदेहवाद — दोनों को नकारते हैं। वे encapsulation, iconic format, phenomenology और stimulus-control को जोड़ने वाला एक multi-dimensional cluster account देते हैं, जो cognitive penetration के विवादों को empirical जांच का विषय बना देता है।',
        },
        {
          citation: 'Casey O’Callaghan, Enhancement Through Coordination (2017)',
          simpleTakeaway:
            'Traditional philosophy studied vision almost exclusively, treating hearing, touch, smell, and taste as isolated islands. O’Callaghan shows this misses how our senses actually work: watching a speaker’s lips sharpens what you hear in a noisy café, and tasting chocolate combines smell, texture, and temperature into richer awareness.',
          deepInsight:
            'O’Callaghan champions multimodalism against unimodal atomism, demonstrating how cross-modal interactions (such as the McGurk effect, ventriloquism, and flavor perception) yield genuine epistemic and phenomenological enhancement through coordination. By binding shared spatial-temporal features across modalities, integrated perception unlocks properties and reliability inaccessible to any solitary sense.',
          simpleTakeawayHi:
            'पारंपरिक दर्शन ने लगभग सिर्फ देखने पर ही ध्यान दिया और सुनने, छूने, सूँघने व चखने को अलग-अलग द्वीप मान लिया। O’Callaghan दिखाते हैं कि यह बात हमारी इंद्रियों के असली कामकाज से चूक जाती है: शोरगुल वाले कैफे में किसी के होंठ हिलते देखने से सुनना भी तेज़ हो जाता है, और चॉकलेट का स्वाद खुशबू, बनावट और तापमान सब के जुड़ने से बनता है।',
          deepInsightHi:
            'O’Callaghan एकांगी unimodal atomism के खिलाफ multimodalism की वकालत करते हैं और दिखाते हैं कि cross-modal तालमेल (जैसे McGurk effect, ventriloquism और flavor perception) समन्वय के ज़रिए वास्तविक epistemic और phenomenological बढ़त (enhancement) देते हैं। समय और स्थान के साझा गुणों को जोड़कर मिली-जुली इंद्रियाँ उन पहलुओं को पकड़ लेती हैं जो किसी एक इंद्री की पहुँच से बाहर हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Nes, Sundberg & Watzl (2021): The Perception / Cognition Distinction (`Encapsulation, Format & Stimulus`)',
          tier: 'Basic',
          simpleBasicsHi:
            'Nes, Sundberg & Watzl (2021) समझाते हैं कि Perception (देखना) और Cognition (सोचना) के बीच कोई एक अकेली दीवार नहीं है, बल्कि तीन बड़े फर्क साथ चलते हैं। पहला है Encapsulation: पैमाने से नापने के बाद भी Müller-Lyer की रेखाएँ अलग दिखती रहती हैं, यानी हमारा ज्ञान आँखों को आसानी से नहीं बदल पाता। दूसरा है Format: सोचना शब्दों/वाक्यों की तरह चलता है, जबकि देखना एक तस्वीर (Iconic) जैसा है। तीसरा है Stimulus-dependence: देखना सामने की चीज़ से बँधा है, जबकि सोचना कहीं भी जा सकता है।',
          simpleDeepHi:
            'Cognitive Penetration पर बहस में Firestone और Scholl चेतावनी देते हैं कि जिसे लोग अक्सर ’ज्ञान से देखने का बदलना’ समझ लेते हैं, वह कई बार सिर्फ पहले से ध्यान (attention) भटकने या बाद के judgment की गलती होती है। इसलिए Nes और साथी इन तीनों आयामों का एक multi-dimensional cluster model देते हैं, जिससे समझा जा सके कि कुछ मामलों में ये लक्षण आपस में अलग (dissociate) कैसे हो सकते हैं।',
          layer1_whatIsIt:
            'In *"The Perception/Cognition Distinction"* (`Inquiry 2021, pp. 165–195`), **Anders Nes, Kristoffer Sundberg & Sebastian Watzl** systematically map philosophy and cognitive science’s fierce boundary dispute: **Is there a sharp architectural wall dividing early `Perception` (`seeing shapes/colors`) from higher `Cognition` (`believing, expecting, reasoning`)—and if so, WHICH exact hallmark separates them cleanly (`Informational Encapsulation / Penetrability`, `Iconic vs. Propositional Format`, or `Stimulus Dependence`)?**',
          layer2_whyItMattersAndAnalogy:
            'Stare closely at the classic **Müller-Lyer Illusion (`two lines with reversed arrowheads`)** even *after* holding a transparent plastic ruler right onto your page proving **both lines measure literally 6.0 cm (`high-level Cognitive Belief: "Equal!"`)**! Astonishingly, **no matter how fiercely you believe they match, your eyes STILL see Line B as visually longer!** Why didn’t rational Knowledge override what you *see*? **Jerry Fodor (`Encapsulation`)** cheered: *"Because visual perception runs inside a fast **cognitively impenetrable module** isolated from your beliefs!"* Now watch **Cognitive Penetrability challengers (`Macpherson, Siegel`)** fire back: *"Hold on! Look at an angry banana (`banana cut out from gray sheet under white illumination looking subtly yellower because you KNOW bananas are yellow`!)—expectations DO bleed downward inside sight!"*',
          layer3_deepMechanism:
            'Master **Nes, Sundberg & Watzl’s (`2021, pp. 165–195`) systematic map of candidate dividing criteria**:\n**(1) Functional-Architecture Mark (`Informational Encapsulation / Impenetrability`):** Perception resists top-down belief/desire revision (`Müller-Lyer persistence`), whereas Cognition integrates global background beliefs freely (**Fodorian Modularity** — *challenged heavily by Top-Down Bayesian Predictive Processing and Cognitive Penetrability claims!*) \n**(2) Representational Format Mark (`Iconic / Analog vs. Propositional / Conceptual`):** Perception carries dense **picture-like spatial/analog signals** (`Carey/Fodor`: every part represents spatial parts cleanly without logical words like `"if"`, `"all"`, `"not"`), whereas Cognition manipulates abstract symbolic concepts.\n**(3) Etiological / Stimulus-Dependence Mark (`Beck`):** Perception tracks **present immediate causal transducer stimulation** (`turning off the moment stimuli vanish`), whereas Cognition roams across distant past, future, and counterfactual worlds.\n**(4) Multi-Dimensional / Deflationary Possibility (`Clark / Shea`):** What if Predictive Coding (`top-down priors updating bottom-up prediction errors continuously`) reveals a **messy gradient** rather than one binary Berlin Wall?!',
          layer4_dialecticalObjections:
            '**Chaz Firestone & Brian Scholl (`2016`, empirical defense of Encapsulation)** execute devastating experimental controls debunking famous `"Cognitive Penetrability"` claims (`proving hungry people only **report/judge** blurry words faster—not literally seeing brighter food; removing **attention shifts, memory biases, and demand artifacts** restores crisp modular walls!`). **Nes, Sundberg & Watzl (2021)** urge distinguishing *what* kind of boundary matters (`epistemic warrant` vs. `computational modularity`).',
          layer5_expertFrontierAndTrap:
            '**#1 Boundary Trap (`Attention ≠ Cognitive Penetration!`):** Watch carefully! Looking left because someone shouted `"Bear!"` changes retinal input via **Spatial Attention (`changing *what* you point eyeballs at`)**—that is **NOT genuine Cognitive Penetrability** (`where identical fixed retinal stimulation produces altered phenomenology strictly via beliefs/desires!`)!',
          primarySource: 'Anders Nes, Kristoffer Sundberg & Sebastian Watzl (2021), Inquiry 66(2): 165–195',
          recallAnchor: '**Nes, Sundberg & Watzl (2021):** Maps **Perception vs. Cognition** across **Encapsulation (`Penetrability` vs. `Firestone–Scholl attention guards`)**, **Iconic vs. Symbolic Format**, & **Stimulus-Dependence**.',
        },
        {
          id: 'u4_c2',
          name: 'Casey O’Callaghan (2017): Multimodal Perception & "Enhancement Through Coordination"',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Casey O’Callaghan (2017) Aristotle और Locke की इस पुरानी सोच को तोड़ते हैं कि हमारी पाँच इंद्रियाँ पाँच अलग-अलग बंद डिब्बों में काम करती हैं। शोर भरे कैफे में जब आप दोस्त के हिलते होंठ देखते हैं, तो उसकी आवाज़ अचानक साफ सुनाई देने लगती है; इसी तरह McGurk effect में आँखें और कान मिलकर एक नई आवाज़ बनाते हैं, और भोजन का स्वाद जीभ, नाक की खुशबू और स्पर्श सबके मेल से बनता है।',
          simpleDeepHi:
            'पारंपरिक सिद्धांत McGurk या Ventriloquist (पुतले के मुँह से आवाज़ आती लगना) जैसे प्रभावों को सिर्फ एक इंद्री की दूसरी में दखलअंदाज़ी या गलती मानते थे। इसके उलट O’Callaghan साबित करते हैं कि अलग-अलग इंद्रियों के बीच यह तालमेल — जिसे वे Enhancement Through Coordination कहते हैं — असल में हमारी समझ की सटीकता बढ़ाता है और हमें ’multimodal events’ (जैसे बोलना या स्वाद) को बेहतर पहचानने की ताकत देता है।',
          layer1_whatIsIt:
            'In *"Enhancement Through Coordination"* (`2017, pp. 109–120`), **Casey O’Callaghan** overthrows philosophy’s ancient **Five-Senses Silo Dogma (`Aristotle/Locke treating sight, hearing, touch as isolated independent channels`)**: proving instead that real human and animal perception is **fundamentally Multimodal**—where continuous **cross-modal coordination (`binding vision, audition, touch, proprioception`) systematically *enhances* perceptual accuracy, sensitivity, and object-tracking far beyond any single sense working alone**!',
          layer2_whyItMattersAndAnalogy:
            'Go to a noisy crowded café where your friend talks quickly amid clinking coffee cups: notice how **simply watching your friend’s moving lips** instantly makes mumbled consonants snap into razor-sharp crisp syllables (**Audiovisual Speech Integration**)! Look even closer at **two famous multimodal illusions proving cross-sense wiring**: *(1)* **The Ventriloquist Effect:** seeing moving wooden puppet lips captures heard voice direction across space; *(2)* **The McGurk Effect:** watching silent video lips pronouncing **`/ga/`** while synced audio plays **`/ba/`** forces your ears irresistibly to hear **`/da/`** (`not choosing one channel—inventing a brand-new merged sound!`). **O’Callaghan (2017)** asks brilliantly: Why did evolution wire our senses to let eyes bend what ears hear?! **Because *across normal non-trick ecology*, cross-modal Bayesian coordination suppresses noise and delivers super-accurate reality perception!**',
          layer3_deepMechanism:
            'Master **O’Callaghan’s (`2017, pp. 109–120`) philosophical argument for Multimodal Enhancement**:\n**(1) Rejecting "Zero-Sum Interference" Views:** Classical skeptics viewed **McGurk** and **Ventriloquist illusions** solely as sloppy mistakes where eyesight corrupts pure hearing (`"error leakage"`).\n**(2) Four Ways Coordination Enhances Accuracy (`Beyond Sum of Single Channels`):**\n- **Reliability & Noise Reduction (`Bayes Optimal Cue Combination`):** Combining independent noisy vision + touch estimates lowers variance below either eye or finger alone (`Ernst & Banks` size-discrimination!).\n- **Cross-Modal Calibration:** Hearing or sight catches drift when one organ shifts slightly (`prism glasses recalibration`).\n- **Revealing Genuine Multimodal Properties & Events (`Cross-Modal Feature Binding`):** Detecting **causation (`crash` = simultaneous sight + boom!)**, **flavor (`taste + retronasal smell + crunch texture`)**, and **speech articulation** (`impossible via any single isolated modality!`).',
          layer4_dialecticalObjections:
            'Unimodal purists ask carefully: *Wait—couldn’t **McGurk** sound illusions (`hearing /da/ when audio truly uttered /ba/!`) prove cross-modal integration actually **creates false illusory misrepresentations** rather than upgrading epistemic reliability?* **O’Callaghan (`2017`)** responds cleanly: **isolated laboratory mismatches exploit statistical coherence heuristics evolved precisely for real three-dimensional mouths—just as optical illusions exploit real depth perspective cues!** Statistically across real life, coordination dramatically lowers perceptual error!',
          layer5_expertFrontierAndTrap:
            '**#1 Multimodality Trap (`More Than Just "Adding Outputs Post-Hoc"`):** **O’Callaghan (`2017`)** emphasizes **genuine *perceptual* integration (`changing sensory phenomenology itself` — hearing `/da/` in McGurk!)**, NOT merely conscious logical reasoning after independent eyes and ears finish separately (`post-perceptual belief fusion`)!',
          primarySource: 'Casey O’Callaghan (2017), "Enhancement Through Coordination," pp. 109–120',
          recallAnchor: '**O’Callaghan (2017):** **Multimodal Perception** breaks 5-sense silos—using **McGurk, Ventriloquist, & Flavor/Speech** to show cross-modal coordination **enhances sensory accuracy & detects multimodal events**!',
        },
        {
          id: 'u4_c3',
          name: 'From Siloed Sense-Data to Embedded Multimodal & Cognitive Boundaries (DSE 12 Synthesis)',
          tier: 'Expert',
          simpleBasicsHi:
            'पूरे DSE 12 कोर्स को साथ रखकर देखें तो Unit 4 की वैज्ञानिक खोजें Unit 2 और 3 के पुराने सिद्धांतों की बड़ी परीक्षा लेती हैं। उदाहरण के लिए, जब देखना, सुनना और छूना मिलकर एक ही ’स्वाद’ या ’बातचीत’ का अनुभव रचते हैं (O’Callaghan), तो पुराने Sense-Datum और साधारण Adverbialism की टुकड़ों वाली तस्वीर — जहाँ हर इंद्री का अपना अलग पैच होता है — काम नहीं करती।',
          simpleDeepHi:
            'इस तरह अंत में तीन बड़े निष्कर्ष निकलते हैं: (1) अनुभव की दुनियादारी (Openness और Reference) को Naïve Realism अच्छे से बचाता है, जबकि Rich Content और illusions को Representationalism साफ समझाता है; (2) O’Callaghan की Multimodality इंद्रियों के पुराने अलगाव को खत्म करती है; और (3) Nes व साथियों का Perception/Cognition का भेद यह दिखाता है कि कैसे इंद्रियों की Iconic और Stimulus-बँधी पकड़ बाहरी दुनिया से हमारे भरोसेमंद जुड़ाव को बनाए रखती है।',
          layer1_whatIsIt:
            'Closing **DSE 12** across Units 1–4 reveals how contemporary empirical discoveries (**Nes, Sundberg & Watzl 2021; O’Callaghan 2017**) force dramatic revisions right inside classic Unit 1–3 theories (**Sense-Data, Intentionalism, Adverbialism, Naïve Realism**): showing perception is neither passive isolated private **Sense-Datum snapshots (`Snowdon`)** nor hermetically sealed single-channel pixel screens—yet forcing **Naïve Realists (`Campbell/Langsam`)** and **Intentionalists (`Siegel/Byrne`)** alike to accommodate **top-down predictive expectations** and **cross-modal illusions**!',
          layer2_whyItMattersAndAnalogy:
            'Look at how **Unit 4 tests Unit 2 and Unit 3 unexpectedly**:\n1. **Why O’Callaghan’s `McGurk Effect` hurts Atomistic Sense-Data & Simple Adverbialism:** Feeling a unified audiovisual **`/da/` speech event** (`or tasting complex crisp-minty flavor blending tongue + nose + ear-crunch`) cannot shatter easily into isolated `"eye-qualia"` + `"ear-qualia"` stacked side by side—fitting **Structured Multimodal Representational Content (`Byrne/Siegel`)** or **Embodied Multimodal Relationalism (`O’Callaghan`)** much better!\n2. **Why `Cognitive Penetrability` (`Nes et al. 2021`) threatens Naïve Epistemic Innocence (`Langsam 2017`):** If unconscious emotional fears or racial stereotypes directly tint *what* visual experience presents (`before deliberate judgment even fires!`), then **Naïve Realism’s** promise of pure, pre-theoretical unmediated visual authority (`"just trust what your open eyes present!"`) requires serious **epistemic vigilance** (`echoing Siegel’s later Epistemology of Hijacked Experience`)!',
          layer3_deepMechanism:
            'Synthesize **all three grand questions concluding DSE 12**:\n**(1) Metaphysics of Experience (`Unit 2 vs. Unit 3`):** **Relationalism (`Campbell, Langsam`)** captures intuitive **Openness & Demonstrative Reference** cleanly via **Disjunctivism**; **Representationalism (`Siegel, Byrne`)** excels across **Brain-Supervenience, Systematic Illusions (`Müller-Lyer / McGurk`), and Sparse-vs-Rich Accuracy**.\n**(2) Border Between Seeing & Thinking (`Nes et al. 2021`):** Even if **Encapsulation** bends slightly under **Predictive Processing**, keeping **Perception** anchored in **Stimulus-Dependent Iconic Formats** preserves meaningful epistemic traction against circular wishful-seeing!\n**(3) Active Multimodal Agency (`O’Callaghan 2017`):** Replacing static armchair cameras with coordinated **seeing–hearing–touching animals** reconciles **Phenomenological Openness (`Unit 1`)** with empirical cognitive science!',
          layer4_dialecticalObjections:
            'Wait—if **Predictive Coding** (`saying ALL vision equals top-down brain predictions meeting sparse sensory error signals`) sweeps cognitive neuroscience completely, doesn’t perception collapse into **controlled hallucination (`Andy Clark` / `Indirect Representationalism`)**, spelling doom for **Naïve Realism (`Unit 3`)**?! Defenders of **Naïve Realism (`Langsam / Campbell`)** reply crisply: **neural predictive loops are merely sub-personal *computational machinery* enabling our conscious whole animal to lock accurately onto external reality**—never converting conscious seeing into an internal VR headset!',
          layer5_expertFrontierAndTrap:
            '**Capstone Essay Edge (`Linking Predictive Brain vs. Naïve Realism`):** When connecting **Unit 4 (`Nes et al.; O’Callaghan`)** back to **Units 1–3**, highlight *both*: **(a)** how **O’Callaghan’s McGurk** favors unified multimodal content/objects over fragmented Sense-Data, and **(b)** why **Sub-personal Predictive Processing** still leaves room for **Naïve Realist Enabling** vs. **Representationalism**!',
          primarySource: 'Nes, Sundberg & Watzl (2021); Casey O’Callaghan (2017); Units 1–3 Texts',
          recallAnchor: '**DSE 12 Synthesis:** **Multimodality (`O’Callaghan`)** breaks fragmented Sense-Data silos; **Perception/Cognition border (`Nes et al.`)** stresses *Iconic/Stimulus* discipline so **Openness (`Langsam`) & Rich Content (`Siegel`)** preserve real-world accuracy!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Firestone & Scholl’s Encapsulation Defense Against Cognitive Penetrability',
          proponent: 'Modularists (Firestone & Scholl, reviewed by Nes, Sundberg & Watzl 2021)',
          sourceWork: '"The Perception/Cognition Distinction," Inquiry 66(2) (2021), pp. 165–195',
          premises: [
            '**P1 (`Strict Criterion of Cognitive Penetration`):** Genuine Cognitive Penetrability occurs solely if **beliefs, desires, or expectations alter visual phenomenology/computation directly** *with retinal input and spatial eye-attention held completely constant*.',
            '**P2 (`Empirical Failure Across Confounds`):** Famous alleged cases (`"bananas looking yellower"`, `"hill steeper wearing heavy backpacks"`, `"guns recognized faster by bias"`) collapse experimentally once **post-perceptual judgment bias, semantic priming, memory reconstruction, and shifting eye-fixations/attention** are strictly controlled.',
            '**P3 (`Stubborn Illusion Persistence`):** Classic perceptual illusions (`Müller-Lyer, Adelson checker-shadow`) stubbornly ignore explicit contradictory beliefs.',
          ],
          bridgeRule:
            'Confound elimination removes apparent counterexamples, preserving informational encapsulation as a durable empirical boundary.',
          conclusion:
            'Perception remains fundamentally **cognitively impenetrable / modular** relative to background Cognition (`at least along early perceptual stages`).',
          classicObjection:
            '**Susanna Siegel & Fiona Macpherson (`New Look / Penetrability`):** Notice **even *after* ruling out crude judgment errors**, top-down learned concepts (`expertise / banana color-memory`) measurably shift early V1/V4 chromatic neural responses and conscious lightness!',
          counterReply:
            '**Nes, Sundberg & Watzl (`2021`)** show that resolving this stalemate requires clarifying **whether the Perception/Cognition border turns strictly on Encapsulation (`Fodor`), Iconic Format (`Beck`), or Immediate Stimulus-Dependence**—avoiding all-or-nothing definitions!',
          simpleSummaryHi:
            'Nes, Sundberg & Watzl (2021) में **Firestone & Scholl** तर्क देते हैं कि **Cognitive Penetrability** तभी मानी जाएगी जब **आँखों की रोशनी (retinal input) और ध्यान (spatial attention) को बिल्कुल स्थिर** रखते हुए भी हमारे विश्वास सीधे दिखने के अनुभव को बदल दें। वे दिखाते हैं कि `"केले ज्यादा पीले दिखना"` या `"भारी बैग पहनने पर पहाड़ी ज्यादा खड़ी दिखना"` जैसे ज्यादातर उदाहरण दरअसल ध्यान खिसकने, फैसले में पक्षपात या याददाश्त की गलतियों की वजह से होते हैं—जबकि **Müller-Lyer** जैसे भ्रम सच जानने के बाद भी नहीं बदलते (**Encapsulation**)। Siegel और Macpherson फिर भी कुछ ऊँचे-से-नीचे असर दिखाती हैं, जिस पर लेखक साफ करते हैं कि यह विवाद इस बात पर भी निर्भर है कि हम Perception और Cognition की सीमा किस नियम से तय करते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Casey O’Callaghan’s Argument That Cross-Modal Integration Enhances Accuracy',
          proponent: 'Casey O’Callaghan (2017)',
          sourceWork: '"Enhancement Through Coordination," Current Controversies in Philosophy of Perception, pp. 109–120',
          premises: [
            '**P1 (`Channel Noise Problem`):** Each individual sensory channel (`vision alone in dim light; audition alone in loud noise`) operates with inescapable biological variance and spatial/spectral ambiguity.',
            '**P2 (`Bayesian Cue Combination & Cross-Calibration`):** Real perceptual systems dynamically integrate synchronous inputs across senses (`sight + hearing in lip-reading; vision + touch in size discrimination`) weighted by relative reliability.',
            '**P3 (`Ecological Regularity`):** In natural environments (`unlike artificial lab trick tapes like McGurk`), light and sound originating from common three-dimensional events correlate systematically.',
          ],
          bridgeRule:
            'Statistical precision gain from weighted cross-modal integration lowers error probability strictly below any isolated modality alone (`while enabling perception of genuinely multimodal properties like flavor and causal collisions`).',
          conclusion:
            'Multimodal coordination isn’t mere illusory contamination (`McGurk/Ventriloquist`); it fundamentally **enhances perceptual accuracy and informational richness**.',
          classicObjection:
            'Doesn’t the **McGurk Effect** prove cross-modal wiring creates flat **hallucinatory misrepresentations (`hearing /da/ when speakers uttered /ba/`)** that unimodal ears alone would have gotten right?!',
          counterReply:
            '**O’Callaghan (`2017`)** responds that every optimal adaptive estimator breaks on **artificial rigged lab conflicts**: an audio tape spliced onto mismatched video deliberately mimics noisy acoustics where lip shapes normally disambiguate speech accurately!',
          simpleSummaryHi:
            'Casey O’Callaghan (2017) इस डर को गलत साबित करते हैं कि अलग-अलग इंद्रियों का आपस में मिलना (`जैसे McGurk Effect`) हमारी समझ को भ्रष्ट करता है; वे दिखाते हैं कि हर अकेली इंद्रिय में शोर या कमजोरी होती है, जिसे दिमाग **Bayesian Cue Combination** के जरिए आँख और कान की जानकारी मिलाकर कम कर देता है और भाषा व स्वाद जैसे बहु-इंद्रिय गुणों को पकड़ पाता है। जब पूछा जाता है कि तो फिर **McGurk Effect** में हमें गलत `/da/` क्यों सुनाई देता है, तो O’Callaghan जवाब देते हैं कि यह तो प्रयोगशाला में जानबूझकर गलत जोड़कर बनाया गया नकली मामला है—प्राकृतिक दुनिया में इंद्रियों का यह तालमेल हमारी सटीकता को काफी बढ़ाता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Cognitive Penetrability & Encapsulation',
          tradition: 'Philosophy of Cognitive Science (Nes, Sundberg & Watzl 2021)',
          literalMeaning: 'Top-down influence of beliefs on sensory appearances',
          technicalMeaning:
            'Perception is **cognitively penetrable** if beliefs, desires, or concepts directly alter conscious sensory appearances with **stimuli and spatial attention fixed**; **Encapsulation (`Fodor`)** denies such top-down permeability (`e.g. Müller-Lyer`).',
          simpleMeaningHi:
            '**Cognitive Penetrability** तब होती है जब **आँख की रोशनी और ध्यान को स्थिर रखकर** भी हमारे विश्वास दिखने के अनुभव को बदल दें; जबकि **Encapsulation (`Fodor`)** कहता है कि शुरुआती इंद्रिय-तंत्र हमारे विचारों से बंद रहता है।',
          contrastTerm: 'Post-Perceptual Judgment / Attention Shift',
          sourceAnchor: 'Nes, Sundberg & Watzl (2021), pp. 165–195',
        },
        {
          term: 'Iconic Format vs. Propositional Format',
          tradition: 'Cognitive Architecture (Nes, Sundberg & Watzl 2021)',
          literalMeaning: 'Analog picture-like representation vs. conceptual language',
          technicalMeaning:
            'Candidate boundary marking **Perception** as **analog/iconic (`every spatial part represents corresponding parts without logical syntax`)** versus **Cognition** as **discursive/propositional (`conceptual predicates & quantifiers`)**.',
          simpleMeaningHi:
            '**Iconic Format vs. Propositional Format** **Perception** और **Cognition** के बीच की संभावित सीमा है: देखना तस्वीर की तरह लगातार स्थानिक भागों से जुड़ा (**analog/iconic**) होता है, जबकि सोचना शब्दों और तार्किक वाक्यों (**propositional**) में चलता है।',
          contrastTerm: 'Conceptualism',
          sourceAnchor: 'Nes, Sundberg & Watzl (2021), pp. 176–184',
        },
        {
          term: 'Multimodal Perception (Coordination)',
          tradition: 'Empirical Philosophy of Perception (O’Callaghan 2017)',
          literalMeaning: 'Cross-sensory integration across sight, sound, touch',
          technicalMeaning:
            'Perceptual processing that dynamically integrates inputs across multiple traditional senses (`McGurk speech, flavor, ventriloquism`), enhancing reliability and detecting multimodal objects beyond single channels.',
          simpleMeaningHi:
            '**Multimodal Perception** बताता है कि हमारी आँख, कान, नाक और जीभ अलग-अलग कमरों में काम करने के बजाय आपस में जुड़कर (`McGurk भाषण, स्वाद`) अनुभव की सटीकता और गहराई बढ़ाती हैं।',
          contrastTerm: 'Unimodal Five-Senses Isolationism',
          sourceAnchor: 'Casey O’Callaghan (2017), pp. 109–120',
        },
        {
          term: 'McGurk & Ventriloquist Effects',
          tradition: 'Multisensory Cognitive Science (O’Callaghan 2017)',
          literalMeaning: 'Visual lip motion altering heard phoneme or spatial location',
          technicalMeaning:
            'Landmark illusions (`visual /ga/ + audio /ba/ perceived as unified heard /da/`; `puppet lips capturing sound location`) demonstrating genuine **cross-modal perceptual binding** rather than post-hoc reasoning.',
          simpleMeaningHi:
            '**McGurk & Ventriloquist Effects** दिखाते हैं कि होठों की हरकत सीधे सुने जाने वाले अक्षर (`/ga/` + `/ba/` → `/da/`) या आवाज की दिशा को बदल देती है—जो बाद की सोच के बजाय सीधा **cross-modal perceptual binding** है।',
          contrastTerm: 'Channel Independence / Pure Audition',
          sourceAnchor: 'Casey O’Callaghan (2017), pp. 111–116',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // UNIT 1 (0, 1, 2, 3, 0 -> A:2, B:1, C:1, D:1)
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Crane & French (2021): Illusion vs. Hallucination',
        sourceAnchor: 'Tim Crane & Craig French (2021), SEP',
        stem: 'According to **Crane & French (2021)**, what marks the exact structural distinction between a **Perceptual Illusion** and a **Perceptual Hallucination**?',
        stemHi: '**Crane & French (2021)** के अनुसार, **Perceptual Illusion** और **Perceptual Hallucination** के बीच सटीक संरचनात्मक फर्क क्या है?',
        options: [
          'In an **Illusion**, the perceiver maintains contact with an **existing physical object (`e.g. stick in water`) appearing to hold a property it lacks**; in a **Hallucination**, **no relevant external object exists at all**.',
          'Illusions happen solely during daytime waking vision, whereas hallucinations happen exclusively during sleep dreams.',
          'Illusions involve **Disjunctivism**, whereas hallucinations confirm **Naïve Realism** cleanly.',
          'Hallucinations always involve false linguistic beliefs, whereas illusions involve purely sound waves.',
        ],
        optionsHi: [
          '**Illusion** में देखने वाले का संपर्क एक **असली मौजूद भौतिक वस्तु (`जैसे पानी में छड़ी`) से होता है जो कोई गलत गुण दिखाती है**; जबकि **Hallucination** में **बाहर कोई संबंधित वस्तु होती ही नहीं है**।',
          'Illusions केवल दिन के जागते समय होते हैं, जबकि hallucinations केवल रात के सपनों में होते हैं।',
          'Illusions में Disjunctivism शामिल होता है, जबकि hallucinations साफ तौर पर Naïve Realism साबित करते हैं।',
          'Hallucinations में हमेशा गलत भाषाई विश्वास होते हैं, जबकि illusions केवल ध्वनि तरंगों से जुड़े होते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Crane & French (`2021, SEP`)** contrast **Veridical** (`real object + accurate traits`), **Illusion** (`real object `o` exists yet appears `F` falsely`), and **Hallucination** (`no external object `o` exists at all`, e.g. Macbeth’s dagger).',
        teachingTakeaway: '**Illusion = real object, mis-shown property**; **Hallucination = zero target object**.',
        explanationHi:
          '**Crane & French (`2021, SEP`)** साफ बाँटते हैं: Illusion में एक असली बाहरी वस्तु `o` मौजूद होती है जो हमें गलत `F` दिखती है (`मुड़ी हुई छड़ी`), जबकि Hallucination (`Macbeth का खंजर`) में कोई बाहरी वस्तु ही नहीं होती।',
        distractorAnalysis: {
          1: {
            trapName: 'Dream Conflation Error',
            whyTempting: 'Associates hallucinations closely with vivid dreaming.',
            refutation: 'Waking neuro-stimulation or fever causes waking hallucinations; daytime/sleep isn’t the defining criterion.',
          },
          2: {
            trapName: 'Theory vs. Phenomenon Confusion',
            whyTempting: 'Mixes descriptive phenomena with explanatory theories.',
            refutation: 'Illusion and hallucination are *data/puzzles* any theory must explain—not theories themselves (`and hallucinations specifically threaten Naïve Realism!`).',
          },
          3: {
            trapName: 'Doxastic Collapse Slip',
            whyTempting: 'Over-focuses on cognitive error.',
            refutation: 'Both illusions (`Müller-Lyer`) and lucid hallucinations persist visually even when subjects disbelieve them!',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Phenomenal Principle vs. Common Kind Assumption',
        sourceAnchor: 'Crane & French (2021), SEP',
        stem: 'In the **Argument from Hallucination** (**Crane & French 2021**), what exact role does **The Common Kind Assumption** perform?',
        stemHi: '**Argument from Hallucination** (**Crane & French 2021**) में, **The Common Kind Assumption** ठीक क्या काम करता है?',
        options: [
          'It asserts physical atoms carry secondary color properties literally in complete darkness.',
          'It generalizes the inner non-physical nature inferred in **hallucination** cleanly across **veridical perception**, claiming both share the **exact same fundamental mental state type** (`because they feel subjectively indistinguishable`).',
          'It guarantees that every human perception connects transparently to external tables without error.',
          'It rejects brain activity inside visual neuroscience altogether.',
        ],
        optionsHi: [
          'यह दावा करता है कि पूरे अंधेरे में भी भौतिक परमाणु अपने आप में रंग रखते हैं।',
          'यह **hallucination** में मानी गई अंदरूनी गैर-भौतिक मानसिक अवस्था को **veridical perception (असली देखने)** पर भी लागू कर देता है, यह कहकर कि दोनों में **ठीक एक ही बुनियादी मानसिक अवस्था** होती है (`क्योंकि दोनों भीतर से एक जैसे लगते हैं`)।',
          'यह गारंटी देता है कि हर इंसानी अनुभव बिना किसी गलती के सीधे बाहरी मेजों से जुड़ता है।',
          'यह विजुअल न्यूरोसाइंस के अंदर दिमाग की गतिविधि को पूरी तरह नकार देता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**The Phenomenal Principle** secures sense-data inside *hallucination*; **The Common Kind Assumption** extends that exact inner mental category universally onto *veridical seeing* (`attacking Direct Openness directly`).',
        teachingTakeaway: '**Phenomenal Principle (`in hallucination`) + Common Kind (`generalized to veridical`)** = Direct Realism defeated!',
        explanationHi:
          '**Phenomenal Principle** मतिभ्रम में sense-data लाता है, और फिर **Common Kind Assumption** उस नतीजे को असली देखने तक फैलाकर **Direct Realism** को हर जगह से बाहर कर देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Secondary-Quality Misread',
            whyTempting: 'Links philosophy of perception back to Locke’s colors.',
            refutation: 'Lockean secondary-quality metaphysics is distinct from the Common Kind bridge across matched hallucinations.',
          },
          2: {
            trapName: 'Naïve Realist Reversal',
            whyTempting: 'Confuses the target under attack with the attacking premise.',
            refutation: 'Guaranteed unmediated openness belongs to **Naïve Realism**—the exact doctrine Common Kind attacks!',
          },
          3: {
            trapName: 'Anti-Neuroscience Caricature',
            whyTempting: 'Assumes philosophical theories reject neural mechanisms.',
            refutation: 'In fact, Common Kind theorists *use* identical cortical brain activation to argue veridical seeing and hallucination match in mental kind!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'William Fish (2021): Transparency & Three Requirements',
        sourceAnchor: 'William Fish (2021), Intro & Ch. 1',
        stem: 'What does **Phenomenal Transparency (`diaphanousness`)** described in **William Fish (`2021, Ch. 1`)** reveal during careful perceptual introspection?',
        stemHi: '**William Fish (`2021, Ch. 1`)** में वर्णित **Phenomenal Transparency (`diaphanousness`)** ध्यान से अंदर झाँकने पर क्या दिखाती है?',
        options: [
          'Looking inward uncovers private translucent mental screens hovering an inch in front of real chairs.',
          'Experience provides infallible deductive certainty blocking all optical illusions.',
          'Trying to attend to *"experience itself"* slides cleanly right onto **worldly qualities (`surface color, contour, texture`)**—casting doubt on visible inner `"mental paint"` or sense-data.',
          'Visual consciousness carries strictly zero phenomenological character unless accompanied by spoken language.',
        ],
        optionsHi: [
          'अंदर झाँकने पर असली कुर्सियों से एक इंच आगे तैरती हुई निजी पारदर्शी स्क्रीन दिखती है।',
          'अनुभव हमें अचूक तार्किक निश्चितता देता है जिससे सारे भ्रम खत्म हो जाते हैं।',
          '*"खुद अनुभव"* पर ध्यान लगाने की कोशिश सीधे **दुनिया की खूबियों (`सतह का रंग, आकार, बनावट`)** पर फिसल जाती है—जिससे किसी अंदरूनी `"mental paint"` या sense-data पर संदेह पैदा होता है।',
          'जब तक भाषा न बोली जाए, देखने की चेतना में कोई भी अनुभवजन्य चरित्र नहीं होता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Following **Moore** and **Harman**, **Fish (`2021, Ch. 1`)** highlights **Transparency**: introspecting visual consciousness detects *only qualities presented as outer object properties*, never private painted inner curtains!',
        teachingTakeaway: '**Transparency** = introspection sees *through* experience directly to presented outer qualities.',
        explanationHi:
          '**Moore** और **Harman** के हवाले से **Fish (`2021, Ch. 1`)** दिखाते हैं कि जब हम अपने देखने के अनुभव को देखने की कोशिश करते हैं, तो हमें भीतर कोई पेंट किया पर्दा नहीं बल्कि केवल वे गुण दिखते हैं जो बाहरी वस्तुओं के लगते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Mental Screen Reification',
            whyTempting: 'Fits Sense-Datum imagery literally.',
            refutation: 'Transparency explicitly refutes encountering private translucent screens between viewer and objects!',
          },
          1: {
            trapName: 'Cartesian Infallibility Slip',
            whyTempting: 'Confuses phenomenal directness with epistemic invincibility.',
            refutation: 'Even hallucinations feel transparent (`pointing outward falsely`) without conferring infallible certainty!',
          },
          3: {
            trapName: 'Linguistic Over-Intellectualism',
            whyTempting: 'Overstates conceptual language role.',
            refutation: 'Pre-linguistic perceptual vividness hits animals and infants directly without speech.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Fish (2021) Constraints & Disjunctivist Map',
        sourceAnchor: 'Crane & French (2021); William Fish (2021), Ch. 1',
        stem: 'Assess the following propositions from **Unit 1**:\n1. **William Fish (2021)** stresses every theory of perception navigates simultaneous **Phenomenological**, **Epistemological**, and **Metaphysical** demands.\n2. **Intentionalism (`Content View`)**, **Adverbialism**, and **Sense-Datum Theory** all routinely accept **Common Kind** (`shared mental core across veridical sight & matched hallucination`).\n3. **Disjunctivism** rescues **Naïve Realism** cleanly by **affirming** the Common Kind Assumption.\n\nWhich are **CORRECT**?',
        stemHi: '**Unit 1** के इन तीन कथनों की जाँच कीजिए:\n1. **William Fish (2021)** जोर देते हैं कि perception के हर सिद्धांत को एक साथ **Phenomenological**, **Epistemological** और **Metaphysical** माँगों को पूरा करना होता है।\n2. **Intentionalism (`Content View`)**, **Adverbialism** और **Sense-Datum Theory**—तीनों आमतौर पर **Common Kind** (`सही देखने और मिलते-जुलते मतिभ्रम में एक ही मानसिक बुनियाद`) को मानते हैं।\n3. **Disjunctivism** **Common Kind Assumption** को **स्वीकार करके** **Naïve Realism** को बचाता है।\nइनमें से कौन-से **सही** हैं?',
        options: [
          'Only 1',
          'Only 2',
          'Only 2 and 3',
          '1 and 2 only',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 2',
          'केवल 2 और 3',
          'केवल 1 और 2',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements **1** (`Fish’s 3-demand grid`) and **2** (`all three non-relational models count as Common-Kind theories`) are spotless! Statement **3** is inverted: **Disjunctivism** rescues Naïve Realism specifically by **DENYING** the Common Kind Assumption!',
        teachingTakeaway: '**Common Kind Accepted (`1, 2`)** vs. **Disjunctivism DENIES Common Kind (`NOT 3`)**!',
        explanationHi:
          'कथन 1 (`Fish` की तीन कसौटियाँ) और 2 (तीनों गैर-संबंधात्मक सिद्धांत Common Kind मानते हैं) बिल्कुल सही हैं। कथन 3 उल्टा है क्योंकि **Disjunctivism** **Common Kind Assumption** को **इनकार** करके ही Naïve Realism को बचाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Shared Common-Kind Group',
            whyTempting: 'Treats Sense-Data and Intentionalism as opposites across all dimensions.',
            refutation: 'Though opposed on inner objects, standard Intentionalism, Adverbialism, and Sense-Data all share Common-Kind mental typing `(2)`.',
          },
          1: {
            trapName: 'Skipped Fish’s Triad',
            whyTempting: 'Focuses strictly on the Common-Factor clash.',
            refutation: 'Statement `(1)` summarizes the organizing framework of Fish `2021, Ch. 1`.',
          },
          2: {
            trapName: 'Inverted Disjunctivism Rule',
            whyTempting: 'Assumes *"affirming common sense"* implies affirming Common Kind.',
            refutation: 'Statement `(3)` reverses Disjunctivism’s signature move: **rejecting Common Kind (`veridical ≠ hallucination in kind`)**!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Why Hallucination Threatens Naïve Realism More Than Illusion',
        sourceAnchor: 'Crane & French (2021), SEP',
        stem: '**Assertion (`A`):** Historically, **The Argument from Hallucination** poses a deeper metaphysical threat to **Naïve Realism** than **The Argument from Illusion**.\n**Reason (`R`):** During **Illusion** (`e.g. straight stick appearing bent`), a physical stick remains physically present to serve as a **constitutive relational relatum** (`merely looking distorted from optics`), whereas **Hallucination** removes external objects entirely.',
        stemHi: '**Assertion (`A`):** ऐतिहासिक रूप से, **Argument from Hallucination** **Naïve Realism** के लिए **Argument from Illusion** की तुलना में ज़्यादा गहरा खतरा पैदा करता है।\n**Reason (`R`):** **Illusion** (`जैसे सीधी छड़ी का मुड़ा दिखना`) के दौरान एक भौतिक छड़ी अभी भी मौजूद रहती है जो **संबंध का असली हिस्सा** बन सकती है (`बस प्रकाश के मुड़ने से टेढ़ी दिखती हुई`), जबकि **Hallucination** बाहरी वस्तु को पूरी तरह हटा देता है।',
        options: [
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Both `A` and `R` hold (`Crane & French 2021`)**: a Naïve Realist can explain **Illusion** fairly smoothly as perceiving a real stick *from a refracted perspective* (`object still present!`), whereas **Hallucination (`zero object`)** strips away relational acquaintance completely—forcing Disjunctivism!',
        teachingTakeaway: '**Illusion** keeps the physical relatum (`refracted perspective`); **Hallucination** deletes it entirely.',
        explanationHi:
          '**Crane & French (2021)** के हिसाब से दोनों सही हैं: Naïve Realist किसी भ्रम को आसानी से असली वस्तु के बदले हुए नजरिए (`perspective`) के तौर पर समझा सकता है, लेकिन मतिभ्रम में कोई बाहरी वस्तु ही नहीं होती जिससे सीधा संबंध जोड़ा जा सके।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Reasoning Slip',
            whyTempting: 'Understands both facts without noticing explanatory dependency.',
            refutation: 'Presence vs. absence of a physical object relatum (`R`) explains precisely *why* Hallucination forces sharper metaphysics (`A`).',
          },
          2: {
            trapName: 'Over-Assumed Illusion Erasure',
            whyTempting: 'Thinks illusions wipe out physical objects just like hallucinations.',
            refutation: 'By strict definition (`Crane & French`), Illusion always involves a *real external object mis-appearing*.',
          },
          3: {
            trapName: 'Underestimated Hallucination Threat',
            whyTempting: 'Assumes bent-stick optics caused Sense-Datum philosophy alone.',
            refutation: 'Full object-less Hallucination (`matched neurally`) constitutes the hardest anti-relationalist challenge.',
          },
        },
      },

      // UNIT 2 (1, 2, 3, 0, 1 -> A:1, B:2, C:1, D:1)
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Paul Snowdon (2015): Core Sense-Datum Commitments',
        sourceAnchor: 'Paul Snowdon (2015), pp. 118–135',
        stem: 'Which combination accurately defines classical **Sense-Datum Theory (`Paul Snowdon 2015`)**?',
        stemHi: 'कौन-सा विकल्प क्लासिकल **Sense-Datum Theory (`Paul Snowdon 2015`)** की सही परिभाषा देता है?',
        options: [
          'Perception occurs entirely without mental intermediaries; physical apples literally enter visual awareness.',
          'Consciousness directly apprehends **mind-dependent non-physical particulars (`Act-Object`)**, using relativity, time-lag (`extinct stars`), and illusions as motivation—leaving physical objects indirectly inferred or phenomenally constructed.',
          'Visual properties are purely **adverbial modifications (`"sensing redly"`)** eliminating all objects of awareness.',
          'Visual consciousness represents external objects solely via propositional truth-conditions without inner objects.',
        ],
        optionsHi: [
          'अनुभव बिना किसी मानसिक बिचौलिए के होता है; भौतिक सेब सचमुच आँखों की चेतना के अंदर घुस आते हैं।',
          'चेतना सीधे **मन पर निर्भर गैर-भौतिक खास वस्तुओं (`Act-Object`)** को पकड़ती है, जिसके लिए सापेक्षता, time-lag (`बुझे हुए तारे`) और भ्रमों को आधार बनाया जाता है—और बाहरी चीज़ें केवल अनुमान या निर्माण बचती हैं।',
          'दृश्य गुण केवल **क्रिया-विशेषण बदलाव (`"sensing redly"`)** हैं जो जागरूकता के सभी विषयों को हटा देते हैं।',
          'चेतना बिना किसी अंदरूनी वस्तु के केवल वाक्यों की सच-शर्तों के जरिए बाहरी चीज़ों को दिखाती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Snowdon (`2015, pp. 118–135`)** characterizes classical **Sense-Datum Theory** via **Act-Object acquaintance with private mind-dependent entities** motivated by Relativity, Time-Lag (`extinct stars`), and Hallucinations.',
        teachingTakeaway: '**Sense-Data = Mind-Dependent Act-Object Particulars** (`Russell, Price, Ayer`).',
        explanationHi:
          '**Snowdon (`2015, pp. 118–135`)** क्लासिकल Sense-Datum Theory को निजी मन-आधारित वस्तुओं के **Act-Object** संपर्क के रूप में समझाते हैं, जिसे सापेक्षता, तारों के time-lag और भ्रमों से प्रेरित माना गया था।',
        distractorAnalysis: {
          0: {
            trapName: 'Naïve Realism Confusion',
            whyTempting: 'Describes direct everyday experience cleanly.',
            refutation: 'Unmediated physical apples describe **Naïve Realism**, the direct enemy of Sense-Datum theories!',
          },
          2: {
            trapName: 'Adverbialist Reversal',
            whyTempting: 'Recalls object-free perceptual responses.',
            refutation: '**Adverbialism** (`Unit 3, Fish Ch. 4`) emerged specifically to abolish Sense-Data nouns!',
          },
          3: {
            trapName: 'Intentionalist Substitution',
            whyTempting: 'Mixes Unit 2 rivals (`Content` vs. `Sense-Data`).',
            refutation: 'Representational truth-conditions without private inner objects characterize **Intentionalism (`Siegel/Byrne`)**.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Snowdon (2015): The Speckled Hen Objection',
        sourceAnchor: 'Paul Snowdon (2015), pp. 125–130',
        stem: 'How does **The Problem of the Speckled Hen (`Chisholm / Ayer`, reviewed in Snowdon 2015)** undermine **Sense-Datum Theory**?',
        stemHi: '**The Problem of the Speckled Hen (`Chisholm / Ayer`, Snowdon 2015 में चर्चित)** **Sense-Datum Theory** को कैसे कमजोर करती है?',
        options: [
          'Hens cannot reflect ultraviolet light frequencies onto human retinas.',
          'Animals lack sufficient propositional language to report speckle color.',
          'Glancing quickly yields clear consciousness of *"many speckles"* **without presenting any determinate exact integer (`e.g. 48`)**—contradicting treating sense-data as transparent actual objects whose `"Being = Being Perceived"`.',
          'Speckled visual patterns cannot undergo illusory distortion underwater.',
        ],
        optionsHi: [
          'मुर्गियाँ इंसानी रेटिना पर अल्ट्रावायलेट किरणें नहीं भेज सकतीं।',
          'जानवरों के पास धब्बों का रंग बताने के लिए पर्याप्त भाषा नहीं होती।',
          'एक नजर डालने पर हमें *"बहुत सारे धब्बों"* का साफ अनुभव होता है **बिना कोई पक्की गिनती (`जैसे 48`) दिखे**—जो sense-data को ऐसी पारदर्शी ठोस वस्तु मानने के खिलाफ जाता है जिनका *होना ही दिखना* (`Being = Being Perceived`) हो।',
          'धब्बेदार पैटर्न पानी के अंदर कभी भ्रम पैदा नहीं कर सकते।',
        ],
        correctIndex: 2,
        correctExplanation:
          'A concrete object (`even an inner mental sense-datum!`) cannot have indeterminate *"many"` speckles lacking an exact integer count (`N`); yet visually *"48"` never appears! Allowing unperceived sense-datum speckles destroys infallible sensory immediacy (**Snowdon 2015**).',
        teachingTakeaway: '**Speckled Hen** exposes fatal conflict between **Concrete Mental Objects** and **Visual Indeterminacy**!',
        explanationHi:
          'किसी भी वास्तविक वस्तु—चाहे वह मानसिक sense-datum ही क्यों न हो—के धब्बों की कोई न कोई पक्की गिनती होनी चाहिए; लेकिन देखने में `"48"` नहीं दिखता। और अगर अनदेखे धब्बे मान लें, तो sense-datum का सबसे बड़ा अचूक प्रत्यक्ष ज्ञान वाला दावा टूट जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Physics Distractor',
            whyTempting: 'Invokes optics irrelevant to mental phenomenology.',
            refutation: 'The puzzle involves normal daylight vision of hens, not avian ultraviolet cones.',
          },
          1: {
            trapName: 'Animal-Language Slip',
            whyTempting: 'Confuses the viewer (`philosopher inspecting his own sense-datum`) with the hen!',
            refutation: 'The puzzle tests *the human perceiver’s* visual sense-datum count, not the hen’s speech!',
          },
          3: {
            trapName: 'Underwater Distraction',
            whyTempting: 'Imports Unit 1 bent-stick trivia mistakenly.',
            refutation: 'Water refraction has zero connection to Chisholm’s speckled-hen indeterminacy argument.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Susanna Siegel (2010): Phenomenal Contrast & Rich Content',
        sourceAnchor: 'Susanna Siegel (2010), The Contents of Visual Experience, Ch. 2',
        stem: 'In **Susanna Siegel’s (2010)** *The Contents of Visual Experience*, what does the **Pine-Tree Phenomenal Contrast** experiment seek to establish?',
        stemHi: '**Susanna Siegel (2010)** की किताब *The Contents of Visual Experience* में **Pine-Tree Phenomenal Contrast** प्रयोग क्या साबित करना चाहता है?',
        options: [
          'That trained botanists hallucinate fictional pinecones across empty skies.',
          'That visual experience carries zero representational accuracy conditions.',
          'That all perceptual experiences collapse cleanly into private non-physical sense-data.',
          'That after ruling out post-visual judgment and low-level shape/color shifts, the felt phenomenological change proves **high-level properties (`"being a pine tree"`) enter visual Representational Content directly**.',
        ],
        optionsHi: [
          'कि प्रशिक्षित वनस्पतिशास्त्री खाली आसमान में भी काल्पनिक चीड़ के फल देखते रहते हैं।',
          'कि दृश्य अनुभव में सटीकता की कोई शर्त नहीं होती।',
          'कि सभी दृश्य अनुभव अंत में निजी गैर-भौतिक sense-data में सिमट जाते हैं।',
          'कि देखने के बाद के विचारों और बुनियादी रंग-आकार के बदलाव को अलग रखने पर भी, महसूस होने वाला अंतर साबित करता है कि **ऊँचे स्तर के गुण (`"being a pine tree"`) सीधे दृश्य Representational Content में शामिल होते हैं**।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Siegel (`2010, Ch. 2`)** deploys **Phenomenal Contrast (`E₁ novice vs. E₂ trained botanist`)** to defend the **Rich Content View**: high-level natural-kind properties (`"pine tree"`) transform visual phenomenology directly inside perceptual Content!',
        teachingTakeaway: '**Phenomenal Contrast (`Pine Trees`)** = defense of **Rich High-Level Visual Content (`Siegel 2010`)**.',
        explanationHi:
          '**Siegel (`2010, Ch. 2`)** नौसिखिए (`E₁`) और विशेषज्ञ (`E₂`) के बीच **Phenomenal Contrast** से **Rich Content View** साबित करती हैं कि प्राकृतिक किस्म जैसे ऊँचे गुण सीधे दृश्य अनुभव की बनावट बदलते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Hallucination Misread',
            whyTempting: 'Assumes top-down familiarity creates false sightings.',
            refutation: 'The botanist genuinely perceives *real* pine forests more richly—not hallucinations!',
          },
          1: {
            trapName: 'Anti-Content Reversal',
            whyTempting: 'Confuses Siegel (`Content View`) with Travis/Campbell (`Anti-Content`).',
            refutation: 'Siegel literally titles Ch. 2 *"The Content View"* to *champion* accuracy-evaluable content!',
          },
          2: {
            trapName: 'Sense-Datum Confusion',
            whyTempting: 'Treats `"experiential richness"` as extra mental objects.',
            refutation: 'Siegel explains felt difference cleanly via **Representational Content** without sense-data!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Alex Byrne (2009): Answering Charles Travis’s "Silent Senses"',
        sourceAnchor: 'Alex Byrne (2009), "Experience and Content," PQ 59: 429–451',
        stem: 'How does **Alex Byrne (2009)** refute **Charles Travis’s** objection (`"the senses are silent like photos—neither wax lemons nor real lemons dictate unique visual Content"`)?',
        stemHi: '**Alex Byrne (2009)** **Charles Travis** की इस आपत्ति का खंडन कैसे करते हैं कि *"इंद्रियाँ तस्वीरों की तरह खामोश हैं—न मोम का नींबू और न ही असली नींबू कोई एक पक्का दृश्य Content तय करता है"*?',
        options: [
          'By arguing **visual Content specifies low-level chromatic, geometric, and spatial appearance traits** (`shared accurately across real & wax lemons!`), while insisting **illusions like Müller-Lyer** require experience itself to carry **inaccurate Content**.',
          'By surrendering visual Content altogether and returning to Russellian private sense-data.',
          'By claiming visual perception automatically represents hidden genetic botanical DNA inside lemons.',
          'By asserting optical illusions persist solely because humans hold false beliefs even after measuring with rulers.',
        ],
        optionsHi: [
          'यह तर्क देकर कि **दृश्य Content निचले स्तर के रंग, ज्यामिति और स्थानिक रूप बताता है** (`जो असली और मोम दोनों नींबुओं में एक जैसे सच हैं`), और **Müller-Lyer जैसे भ्रमों** के लिए खुद अनुभव में **गलत Content** होना जरूरी है।',
          'दृश्य Content को पूरी तरह छोड़कर वापस Russell के निजी sense-data में लौटकर।',
          'यह दावा करके कि हमारी आँखें अपने आप नींबू के अंदर का छिपा हुआ बॉटैनिकल DNA देख लेती हैं।',
          'यह कहकर कि स्केल से नापने के बाद भी भ्रम केवल हमारे गलत विश्वासों की वजह से टिके रहते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Byrne (`2009, pp. 429–451`)** beats Travis neatly on *both* flanks: *(1)* eyesight need NOT represent botanical `"citrus DNA"` (`Content represents low-level yellow-dimpled-ellipsoid traits cleanly`); *(2)* illusions (`Müller-Lyer` persisting against true beliefs!) prove experience *itself* misrepresents inaccurately!',
        teachingTakeaway: '**Illusions persist against true belief + low-level visual Content** defeats *"Silent Senses"* (`Byrne 2009`).',
        explanationHi:
          '**Byrne (`2009, pp. 429–451`)** Travis को दो तरफ से घेरते हैं: आँखों को नींबू का `"असली citrus DNA"` दिखाने की जरूरत नहीं (`पीला-खुरदुरा रूप काफी है`), और Müller-Lyer भ्रम सच जानने के बाद भी दिखता रहता है—जो साबित करता है कि अनुभव खुद गलत Content रखता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Retreat Error',
            whyTempting: 'Thinks refuting Travis requires older Act-Object sense-data.',
            refutation: 'Byrne staunchly defends modern **Intentionalism (`Content View`)**, never reverting to Sense-Data!',
          },
          2: {
            trapName: 'Over-Rich DNA Distortion',
            whyTempting: 'Forces Travis’s extreme high-level strawman onto Byrne.',
            refutation: 'Byrne clarifies visual Content operates cleanly at **chromatic/spatial look-levels**, leaving `"real lemon vs. wax"` to judgment!',
          },
          3: {
            trapName: 'Doxastic Collapse Mistake',
            whyTempting: 'Misstates what persists during Müller-Lyer illusions.',
            refutation: 'After measuring with a ruler, you **believe accurately** lines are equal—yet the lines *still look unequal* (`isolating specifically **visual** Content!`).',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Intentionalism Solving Hallucination Without Mental Paint',
        sourceAnchor: 'Susanna Siegel (2010); Alex Byrne (2009)',
        stem: '**Assertion (`A`):** **Representationalism (`Intentionalism`)** blocks the Argument from Hallucination (`rejecting Sense-Data`) without needing **Disjunctivism**.\n**Reason (`R`):** Under Intentionalism, Macbeth’s hallucinated dagger works **intentionally (`representing "sharp dagger ahead" falsely`)**, just as thinking `"golden mountain"` requires zero tiny golden mountain inside one’s skull (`defeating the Phenomenal Principle`).',
        stemHi: '**Assertion (`A`):** **Representationalism (`Intentionalism`)** बिना **Disjunctivism** की मदद लिए ही Argument from Hallucination (`Sense-Data को खारिज करते हुए`) को रोक लेता है।\n**Reason (`R`):** Intentionalism के तहत Macbeth का मतिभ्रम वाला खंजर **intentional (`"आगे तेज खंजर"` को गलत ढंग से दिखाते हुए)** तरीके से काम करता है, ठीक वैसे ही जैसे `"सोने का पहाड़"` सोचने के लिए खोपड़ी के अंदर छोटा-सा सोने का पहाड़ होना जरूरी नहीं (`Phenomenal Principle को तोड़ते हुए`)।',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Both `A` and `R` capture Unit 2 accurately**: Intentionalism accepts **Common Kind** (`zero Disjunctivism needed!`) yet dissolves **Phenomenal Principle sense-data** cleanly because **misrepresenting `F`** requires no internal **`F` object** (`comparing false thought/representation`)!',
        teachingTakeaway: '**Misrepresenting `F` ≠ Hosting an `F` object (`R`)** ⇒ Kills Sense-Data within **Common Kind** (`A`).',
        explanationHi:
          'Intentionalism **Common Kind** को मानता है (उसे Disjunctivism नहीं चाहिए), फिर भी वह Sense-Data से बच जाता है क्योंकि किसी चीज़ का गलत प्रतिनिधित्व करने (`misrepresenting F`) के लिए अंदर कोई असली `F` वस्तु होना जरूरी नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Refutation Bridge',
            whyTempting: 'Understands intentionality without connecting it to the Phenomenal Principle.',
            refutation: 'Replacing `"existing F mental object"` with `"false representation of F"` (`R`) IS precisely how Intentionalism beats Sense-Data (`A`)!',
          },
          2: {
            trapName: 'Incorrect Reality Requirement',
            whyTempting: 'Assumes representations require concrete inner duplicates.',
            refutation: 'False representations (`unicorns, Macbeth daggers`) exist routinely without real inner counterparts.',
          },
          3: {
            trapName: 'Disjunctivist Misclassification',
            whyTempting: 'Thinks every opponent of Sense-Data uses Disjunctivism.',
            refutation: 'Standard Intentionalism (`Byrne/Siegel`) explicitly uses **Common Kind** (`NOT Disjunctivism`) against Sense-Data!',
          },
        },
      },

      // UNIT 3 (2, 3, 0, 1, 2 -> A:1, B:1, C:2, D:1)
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'John Campbell (2002): Relationalism & Demonstrative Reference',
        sourceAnchor: 'John Campbell (2002), Reference and Consciousness',
        stem: 'Why does **John Campbell (`2002`)** argue **Representationalism** cannot match **The Relational View (`Naïve Realism`)** in explaining **conscious demonstrative thought (`"THAT red cup is chipped"`)**?',
        stemHi: '**John Campbell (`2002`)** यह तर्क क्यों देते हैं कि **सचेत संकेतात्मक विचार (`"THAT red cup is chipped"`)** को समझाने में **Representationalism** **Relational View (`Naïve Realism`)** की बराबरी नहीं कर सकता?',
        options: [
          'Because humans possess zero capacity to form demonstrative pronouns about inanimate ceramic cups.',
          'Because Representationalists deny that eyeballs reflect wavelengths off red cups.',
          'Because internal mental representations presuppose prior **Knowledge of Reference**; only **an unmediated Conscious Acquaintance Relation touching the actual cup itself** (`like contrast with Blindsight`) puts the individual object into view for reference!',
          'Because `John Campbell` proves sense-data objects alone carry genuine referential power.',
        ],
        optionsHi: [
          'क्योंकि इंसानों में बेजान चीनी-मिट्टी के कपों के बारे में सर्वनाम बनाने की क्षमता नहीं होती।',
          'क्योंकि Representationalists मना करते हैं कि आँखें लाल कप से आने वाली रोशनी को पकड़ती हैं।',
          'क्योंकि अंदरूनी मानसिक प्रतिनिधित्व पहले से ही **Knowledge of Reference** मानकर चलते हैं; केवल **असली कप को छूता हुआ एक सीधा Conscious Acquaintance Relation** (`जो Blindsight से अलग है`) ही उस खास वस्तु को विचार के सामने लाता है।',
          'क्योंकि John Campbell साबित करते हैं कि केवल sense-data वस्तुओं में ही संदर्भ देने की ताकत होती है।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Campbell (`2002`)** grounds **Demonstrative Reference (`"THAT cup"`)** in **Acquaintance (`Subject — Consciousness — Real Object`)**: contrasting normal conscious sight against **Blindsight** shows *internal brain accuracy* alone can’t yield rational demonstrative grasp without **relational openness**!',
        teachingTakeaway: '**Campbell (2002):** **Relational Consciousness** grounds **Knowledge of Reference (`"THAT cup"`)** prior to Content!',
        explanationHi:
          '**Campbell (`2002`)** दिखाते हैं कि अंदरूनी दिमागी सटीकता (**Blindsight** में भी जो बिना चेतना के होती है) हमें `"वह कप"` सोचने की समझ नहीं देती; इसके लिए चेतना का खुद उस बाहरी कप से **Relational Acquaintance** जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Skeptical Absurdity',
            whyTempting: 'Misreads premise as denial.',
            refutation: 'Campbell explicitly begins *from* the undeniable reality of demonstrative thought (`"that cup"`)!',
          },
          1: {
            trapName: 'Retinal Physics Strawman',
            whyTempting: 'Confuses representational content with anti-optics.',
            refutation: 'Representationalists (`Byrne, Siegel`) wholly accept retinal physics and object causal chains.',
          },
          3: {
            trapName: 'Sense-Data Reversal',
            whyTempting: 'Confuses Campbell’s `"Acquaintance"` (`Russellian word!`) with Russell’s `"Sense-Data"`!',
            refutation: '**Vital Caution:** Russell anchored Acquaintance on private *Sense-Data*; **Campbell** anchors Acquaintance directly onto **public physical objects** (`Naïve Realism`)!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Harold Langsam (2017): Why Intentionalism Still Alienates Us',
        sourceAnchor: 'Harold Langsam (2017), Phil. Explorations 20(1): 106–122',
        stem: 'Why does **Harold Langsam (`2017`)** insist **Common-Factor Intentionalism (`Content View`)** still fails **The Intuitive Case for Naïve Realism** almost as badly as Sense-Data?',
        stemHi: '**Harold Langsam (`2017`)** इस बात पर जोर क्यों देते हैं कि **Common-Factor Intentionalism (`Content View`)** भी Sense-Data की तरह ही **Naïve Realism के सहज आधार** को पूरा नहीं कर पाता?',
        options: [
          'Because Intentionalists reject the existence of brains completely.',
          'Because Intentionalists treat visual properties strictly as grammatically unanalyzable adverbs.',
          'Because **Siegel (`2010`)** denies humans perceive colors (`claiming we only perceive pine trees`).',
          'Because Intentionalism keeps veridical consciousness **wholly internal/brain-replicable (`same state possible inside an empty vat!`)**, stripping away direct **external object constitution (`Openness & epistemic contact`)**!',
        ],
        optionsHi: [
          'क्योंकि Intentionalists दिमाग के अस्तित्व को पूरी तरह नकारते हैं।',
          'क्योंकि Intentionalists दृश्य गुणों को सिर्फ क्रिया-विशेषण मानते हैं।',
          'क्योंकि **Siegel (`2010`)** कहती हैं कि इंसान रंग नहीं सिर्फ चीड़ के पेड़ देखते हैं।',
          'क्योंकि Intentionalism सही देखने की चेतना को भी **पूरी तरह अंदरूनी/दिमाग-आधारित (`खाली टब में रखे दिमाग में भी हूबहू वैसी ही संभव`)** बनाए रखता है, जिससे चेतना में **बाहरी वस्तु की सीधी हिस्सेदारी (`Openness`)** खत्म हो जाती है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Langsam (`2017, pp. 106–122`)** targets the **Common-Factor core** shared across *both* Sense-Data and standard Intentionalism: if an empty-vat brain reproduces the exact same conscious state, real external things play **zero constitutive role in phenomenal consciousness**!',
        teachingTakeaway: '**Langsam (2017):** Vat-replicable **Common Factors** (`even Content`) alienate mind from world (`need Disjunctivism`)!',
        explanationHi:
          '**Langsam (`2017, pp. 106–122`)** Sense-Data और Intentionalism दोनों के साझा **Common-Factor** पर हमला करते हैं: अगर एक खाली टब (`vat`) में रखा दिमाग भी ठीक वैसी ही चेतना पैदा कर सकता है, तो बाहरी दुनिया का हमारी चेतना में कोई बुनियादी हिस्सा नहीं बचता।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Neuroscience Strawman',
            whyTempting: 'Exaggerates debate stakes.',
            refutation: 'Common-factor theorists actually lean heavily *on* identical brain firing (`neuroscience`)!',
          },
          1: {
            trapName: 'Adverbialism Swap',
            whyTempting: 'Confuses two non-relational theories.',
            refutation: 'Adverbs belong strictly to **Adverbialism (`Fish Ch. 4`)**, NOT Byrne/Siegel Intentionalism.',
          },
          2: {
            trapName: 'Rich-Content Caricature',
            whyTempting: 'Misstates Siegel’s Pine-Tree argument.',
            refutation: 'Siegel explicitly says high-level pine-tree content supplements—never replaces—colors and shapes!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'William Fish (2021, Ch. 4): Adverbialism’s Strategy & Many-Property Refutation',
        sourceAnchor: 'William Fish (2021), Ch. 4',
        stem: 'What logical flaw does **Frank Jackson’s Many-Property Problem** (`William Fish 2021, Ch. 4`) expose inside **Simple Adverbialism (`"I sense redly and squarely"`)**?',
        stemHi: '**Frank Jackson की Many-Property Problem** (`William Fish 2021, Ch. 4`) **Simple Adverbialism (`"मैं लाल और चौकोर ढंग से महसूस करता हूँ"`)** में कौन-सी तार्किक खामी उजागर करती है?',
        options: [
          'Simple conjoined adverbs fail to distinguish seeing a **Red Square + Blue Triangle** from seeing a **Blue Square + Red Triangle** (`identical unordered adverb conjunction!`) and undermine outward **Transparency**.',
          'Adverbs violate English grammar whenever describing musical pitches rather than colors.',
          'Adverbialism forces philosophers to posit infinitely many concrete parallel universes (`Lewisian worlds`).',
          'Adverbialism asserts that **Blindsight** patients feel vivid qualitative red flashes in conscious vision.',
        ],
        optionsHi: [
          'सीधे जोड़े गए क्रिया-विशेषण **लाल वर्ग + नीला त्रिभुज** देखने और **नीला वर्ग + लाल त्रिभुज** देखने में फर्क नहीं कर पाते (`दोनों का बिना क्रम वाला एक ही जोड़ बनता है`) और बाहरी **Transparency** को भी कमजोर करते हैं।',
          'रंगों के बजाय संगीत के सुरों पर क्रिया-विशेषण लगाने से अंग्रेजी व्याकरण टूट जाता है।',
          'Adverbialism दार्शनिकों को अनंत समानांतर ब्रह्मांड मानने पर मजबूर करता है।',
          'Adverbialism दावा करता है कि **Blindsight** मरीजों को चेतना में तेज लाल चमक दिखती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Conjoining `"sensing redly ∧ squarely ∧ bluely ∧ triangularly"` makes `[Red Square + Blue Triangle]` **logically indistinguishable** from `[Blue Square + Red Triangle]` (`Many-Property Problem`, **Fish 2021 Ch. 4**), while converting worldly surfaces into subjective feelings breaks **Transparency**.',
        teachingTakeaway: '**Many-Property Problem** = failure of adverbial syntax to **bind colors cleanly to specific shapes**.',
        explanationHi:
          '**Fish (`2021 Ch. 4`)** दिखाते हैं कि अलग-अलग क्रिया-विशेषणों को `∧` से जोड़ने पर दोनों अलग चित्रों का बिल्कुल एक ही वाक्य बन जाता है, यानी **Adverbialism** गुणों को सही आकार से बाँधने (**feature-binding**) में नाकाम रहती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Grammar Over-Limitation',
            whyTempting: 'Thinks color-adverbs sound unnatural (`"loudly"` sounds fine, `"redly"` awkward!).',
            refutation: 'Philosophers grant technical `"redly"` neologisms freely; the crushing defect is **structural logical ambiguity across multiple objects**!',
          },
          2: {
            trapName: 'Modality Cross-Contamination',
            whyTempting: 'Confuses Adverbialism with DSE 11 Lewisian Modal Realism.',
            refutation: 'Adverbialism aims for *maximum ontological parsimony*, opposite to parallel universes.',
          },
          3: {
            trapName: 'Blindsight Confusion',
            whyTempting: 'Crosses Unit 3 Campbell example mistakenly.',
            refutation: 'Blindsight patients lack conscious phenomenology (`helping Campbell`), totally unrelated to Jackson’s adverb permutation!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Naïve Realism vs. Neurobiology ("Same Brain = Same Mind?")',
        sourceAnchor: 'John Campbell (2002); Harold Langsam (2017)',
        stem: 'When neuroscientists stimulate visual cortex `V1/V4` identically during a controlled lab hallucination, how do **Naïve Realist Disjunctivists (`Campbell / Langsam`)** escape the charge of denying modern neuroscience?',
        stemHi: 'जब न्यूरोवैज्ञानिक प्रयोगशाला में मतिभ्रम के दौरान विजुअल कॉर्टेक्स `V1/V4` को बिल्कुल वैसे ही उत्तेजित करते हैं, तो **Naïve Realist Disjunctivists (`Campbell / Langsam`)** आधुनिक न्यूरोसाइंस को नकारने के आरोप से कैसे बचते हैं?',
        options: [
          'By asserting visual awareness occurs mystically without retinal neurons firing.',
          'By distinguishing **Causal Enabling Brain Activity (`local neural conditions`)** from **Constitutive Experience Architecture**: identical proximate neural activity enables genuine **world-acquaintance** solely when unimpeded physical objects complete the relation (`generating mere *Subjective Indistinguishability* in vat hallucinations`).',
          'By admitting that veridical sight and hallucination share identical internal mental **Sense-Data** (`giving up Naïve Realism`).',
          'By concluding all conscious colors exist strictly as disembodied thoughts inside the hippocampus.',
        ],
        optionsHi: [
          'यह दावा करके कि आँखों की नसों के काम किए बिना ही रहस्यमय ढंग से दृष्टि आती है।',
          '**Causal Enabling Brain Activity (`दिमाग की स्थानीय कारण-स्थिति`)** और **Constitutive Experience Architecture** में फर्क करके: एक जैसी दिमागी गतिविधि तभी असली **world-acquaintance** पैदा करती है जब सामने भौतिक वस्तु इस संबंध को पूरा करे (`वरना vat मतिभ्रम में सिर्फ बाहर से एक जैसा लगना बचता है`)।',
          'यह मानकर कि असली देखने और मतिभ्रम में एक ही जैसे अंदरूनी **Sense-Data** होते हैं।',
          'यह नतीजा निकालकर कि सभी सचेत रंग केवल हिप्पोकैम्पस में अमूर्त विचारों के रूप में रहते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Langsam (`2017`)** & **Campbell (`2002`)** separate **proximate causal enabling conditions** (`which neuroscience maps cleanly!`) from **constitutive mental essence** (`which is wide/world-involving in genuine seeing`): identical internal triggers yield distinct relational outcomes (`just like winning a real race vs. tripping over identical leg twitches in sleep`!).',
        teachingTakeaway: '**Local Brain Activity = Enabling Mechanism** (`never forcing Common-Kind mental surrogates`)!',
        explanationHi:
          '**Langsam (`2017`)** और **Campbell (`2002`)** दिमाग की गतिविधि को एक **enabling condition** मानते हैं, न कि पूरी चेतना का अंदरूनी रूप। जैसे अच्छी मशीनरी के बावजूद सामने वस्तु न होने पर असली देखना पूरा नहीं होता, वैसे ही दिमाग का एक जैसा चलना Common Kind को मजबूर नहीं करता।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Science Caricature',
            whyTempting: 'Assumes `"Direct"` means `"Zero Biological Processing"`.',
            refutation: 'Both Campbell and Langsam explicitly rely on visual neuroscience (`e.g. Campbell’s Blindsight V1 evidence!`).',
          },
          2: {
            trapName: 'Surrender Error',
            whyTempting: 'Thinks Common Kind cannot be denied.',
            refutation: 'Admitting identical Sense-Data abandons Disjunctivism and Naïve Realism completely!',
          },
          3: {
            trapName: 'Internalist Hippocampus Error',
            whyTempting: 'Relocates perception purely inside the skull.',
            refutation: 'Confining color to the hippocampus directly contradicts Naïve Realism’s external relationalism.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Comparing Unit 2 & Unit 3 Perception Theories',
        sourceAnchor: 'Snowdon (2015); Siegel (2010); Byrne (2009); Campbell (2002); Langsam (2017); Fish (2021 Ch. 4)',
        stem: 'Assess the following theoretical pairings across **Units 2–3**:\n1. Both **Sense-Datum Theory** and **Adverbialism** agree veridical sight and hallucination share a fundamental inner mental type (`Common Kind`), yet **Adverbialism** deletes concrete non-physical **Act-Object particulars**.\n2. **John Campbell (2002)** invokes **Blindsight** cases to prove **phenomenal conscious visual attention** (`beyond unconscious neural discrimination`) enables rational demonstrative thought `"that cup"`.\n3. **Harold Langsam (2017)** rejects **both** Sense-Data and Intentionalism because neither grants physical external objects a **constitutive role** inside veridical consciousness.\n\nWhich are **CORRECT**?',
        stemHi: '**Units 2–3** को जोड़ने वाली इन सैद्धांतिक बातों को जाँचिए:\n1. **Sense-Datum Theory** और **Adverbialism** दोनों मानते हैं कि असली देखने और मतिभ्रम में एक ही बुनियादी मानसिक प्रकार (`Common Kind`) होता है, पर **Adverbialism** गैर-भौतिक **Act-Object वस्तुओं** को हटा देता है।\n2. **John Campbell (2002)** **Blindsight** के मामलों से साबित करते हैं कि अचेत दिमागी पहचान से आगे **सचेत दृश्य ध्यान** ही `"वह कप"` जैसे विचार की ताकत देता है।\n3. **Harold Langsam (2017)** Sense-Data और Intentionalism **दोनों** को खारिज करते हैं क्योंकि दोनों ही सही चेतना में बाहरी भौतिक वस्तुओं को **बुनियादी हिस्सा (constitutive role)** नहीं देते।\nइनमें से कौन-से **सही** हैं?',
        options: [
          'Only 1',
          'Only 2 and 3',
          '1, 2, and 3',
          'Only 1 and 3',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 2 और 3',
          '1, 2, और 3',
          'केवल 1 और 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Every single statement (`1, 2, 3`) captures Units 2–3 cleanly: Adverbialism eliminates objects while retaining Common Kind (**1**), Campbell uses Blindsight to ground conscious demonstrative Knowledge of Reference (**2**), and Langsam targets Common-Factor internalization across both Sense-Data and Intentionalism (**3**)!',
        teachingTakeaway: '**Complete Unit 2–3 Map:** Act-Object (`Sense-Data`) → Mode (`Adverbialism`) → Accuracy (`Content`) → Relational (`Disjunctivism`).',
        explanationHi:
          'तीनों कथन Units 2–3 की पूरी यात्रा को बिल्कुल सटीक जोड़ते हैं: Adverbialism वस्तु हटाता है पर Common Kind रखता है (1), Campbell Blindsight से सचेत जुड़ाव दिखाते हैं (2), और Langsam बाहरी हिस्सेदारी न होने से दोनों अंदरूनी मॉडलों को खारिज करते हैं (3)।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Relational Proofs',
            whyTempting: 'Picks safe historical comparison `(1)` cleanly.',
            refutation: 'Statements `(2)` and `(3)` accurately summarize Campbell (`2002`) and Langsam (`2017`).',
          },
          1: {
            trapName: 'Missed Adverbial Common Kind',
            whyTempting: 'Thinks Adverbialism belongs strictly alongside Disjunctivism.',
            refutation: 'Standard Adverbialism (`Chisholm/Ducasse`) clearly treats veridical and illusory `"sensing redly"` as identical Common Kind modes `(1)`!',
          },
          3: {
            trapName: 'Skipped Campbell’s Blindsight Contrast',
            whyTempting: 'Forgets Campbell’s empirical pointer distinguishing conscious sight.',
            refutation: 'Statement `(2)` accurately describes Campbell’s key `Blindsight vs. Conscious Reference` contrast.',
          },
        },
      },

      // UNIT 4 (3, 0, 1, 2, 3 -> A:1, B:1, C:1, D:2 -> Total across 20: A=5, B=5, C=5, D=5!)
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Nes, Sundberg & Watzl (2021): Three Perception/Cognition Criteria',
        sourceAnchor: 'Nes, Sundberg & Watzl (2021), pp. 165–195',
        stem: 'Which set accurately lists the **three prominent candidate boundaries** reviewed by **Nes, Sundberg & Watzl (`2021`)** for separating **Perception** from **Cognition**?',
        stemHi: 'कौन-सा समूह **Perception** को **Cognition** से अलग करने के लिए **Nes, Sundberg & Watzl (`2021`)** द्वारा जाँचे गए **तीन मुख्य संभावित मापदंडों** को सही दिखाता है?',
        options: [
          'Pure Sense-Data vs. Pure Platonic Forms vs. Afterimages.',
          'Auditory Cochlea vs. Pine-Tree Botany vs. McGurk Phonemes.',
          'Cartesian Doubt vs. Linguistic Grammar vs. Speckled Hens.',
          '**Informational Encapsulation (`Cognitive Impenetrability`)**, **Representational Format (`Iconic/Analog vs. Propositional/Symbolic`)**, and **Stimulus-Dependence (`present causal transducer tracking`)**.',
        ],
        optionsHi: [
          'शुद्ध Sense-Data बनाम शुद्ध Platonic Forms बनाम Afterimages।',
          'कान का कोक्लिया बनाम चीड़ के पेड़ की वनस्पति बनाम McGurk ध्वनियाँ।',
          'Cartesian संदेह बनाम भाषाई व्याकरण बनाम Speckled Hens।',
          '**Informational Encapsulation (`Cognitive Impenetrability`)**, **Representational Format (`Iconic/Analog बनाम Propositional/Symbolic`)**, और **Stimulus-Dependence (`मौजूदा भौतिक उत्तेजना से सीधा जुड़ाव`)**।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Nes, Sundberg & Watzl (`2021, Inquiry 66(2): 165–195`)** organize the entire literature cleanly around **(1) Encapsulation/Penetrability**, **(2) Iconic vs. Propositional Format**, and **(3) Stimulus-Dependence / Etiology**!',
        teachingTakeaway: '**3 Perception/Cognition Hallmarks (`Nes et al. 2021`):** `Encapsulation`, `Iconic Format`, `Stimulus-Dependence`.',
        explanationHi:
          '**Nes, Sundberg & Watzl (`2021, Inquiry 66(2): 165–195`)** पूरे साहित्य को इन्हीं तीन मुख्य कसौटियों में व्यवस्थित करते हैं: **Encapsulation**, **Iconic vs. Propositional Format**, और **Stimulus-Dependence**।',
        distractorAnalysis: {
          0: {
            trapName: 'Metaphysics Swap',
            whyTempting: 'Pulls random historical perception vocabulary.',
            refutation: 'Sense-Data and Platonic Forms do not demarcate empirical perception from belief/cognition.',
          },
          1: {
            trapName: 'Isolated Case-Name Mix',
            whyTempting: 'Recalls isolated Unit 2/4 examples (`pine-tree`, `McGurk`).',
            refutation: 'Specific empirical examples aren’t the systematic architectural boundary criteria reviewed in Nes et al.',
          },
          2: {
            trapName: 'Random Topic Confusion',
            whyTempting: 'Lists unrelated DSE 12/10 terms.',
            refutation: 'Completely misses the computational/format distinctions at stake in Unit 4.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Cognitive Penetrability vs. Spatial Attention Shift',
        sourceAnchor: 'Nes, Sundberg & Watzl (2021), pp. 169–175',
        stem: 'Why do defenders of perceptual modularity (**Firestone & Scholl**, surveyed in **Nes, Sundberg & Watzl 2021**) disqualify ordinary examples where **hearing a warning shout changes *where* you point your eyes and thus alters what you see** from counting as genuine **Cognitive Penetrability**?',
        stemHi: 'Modularity के समर्थक (**Firestone & Scholl**, **Nes, Sundberg & Watzl 2021** में चर्चित) ऐसे आम उदाहरणों को असली **Cognitive Penetrability** मानने से क्यों मना करते हैं जहाँ **किसी चेतावनी की आवाज सुनकर आप आँखें घुमाते हैं और इससे आपका देखना बदल जाता है**?',
        options: [
          'Because genuine **Cognitive Penetrability** requires beliefs/desires to alter early visual experience **internally even with retinal input and spatial attention fixed**, whereas shifting eyeballs/attention merely selects a **new external sensory input**!',
          'Because human eyes cannot physically rotate in response to spoken language.',
          'Because visual perception occurs completely offline with eyelids sealed.',
          'Because spatial attention happens strictly inside liver neurons rather than visual cortex.',
        ],
        optionsHi: [
          'क्योंकि असली **Cognitive Penetrability** के लिए जरूरी है कि **आँखों पर पड़ने वाली रोशनी और ध्यान को स्थिर रखते हुए** भी विश्वास हमारे शुरुआती अनुभव को भीतर से बदल दें, जबकि आँखें घुमाने से बस **बाहर से आने वाला नया दृश्य इनपुट** चुना जाता है।',
          'क्योंकि इंसानी आँखें बोली गई भाषा के जवाब में शारीरिक रूप से घूम ही नहीं सकतीं।',
          'क्योंकि दृश्य अनुभव पलकें बंद रहने पर ही पूरी तरह काम करता है।',
          'क्योंकि स्थानिक ध्यान विजुअल कॉर्टेक्स के बजाय लिवर की कोशिकाओं में होता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Shifting **spatial attention** (`pointing eyes left instead of right`) simply feeds **different external light** onto the retina—zero evidence of top-down belief rewriting internal perceptual processing (`Firestone & Scholl / Nes et al. 2021`)!',
        teachingTakeaway: '**Changing Attention/Input ≠ Cognitive Penetration** (`must keep retinal stimulus fixed`)!',
        explanationHi:
          'अगर आप सुनकर दाएँ से बाएँ देखते हैं, तो रेटिना पर बिल्कुल नई रोशनी पड़ती है—यह अंदरूनी बदलाव नहीं बल्कि सिर्फ **नया इनपुट चुनना (`attention shift`)** है (`Firestone & Scholl / Nes et al. 2021`)।',
        distractorAnalysis: {
          1: {
            trapName: 'Biological Absurdity',
            whyTempting: 'Focuses on physiological mechanics mistakenly.',
            refutation: 'Saccadic eye turns obviously follow spoken warnings constantly.',
          },
          2: {
            trapName: 'Closed-Eye Error',
            whyTempting: 'Confuses imagination/hallucination with perceptual attention.',
            refutation: 'Ordinary active vision shifts eye fixation continuously while open.',
          },
          3: {
            trapName: 'Anatomical Nonsense',
            whyTempting: 'Distractor.',
            refutation: 'Visual attention regulates cortical sensory processing (`V1–V4/parietal`) cleanly.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Casey O’Callaghan (2017): Multimodality & Enhancement Thesis',
        sourceAnchor: 'Casey O’Callaghan (2017), pp. 109–120',
        stem: 'What central philosophical claim does **Casey O’Callaghan (`2017`)** defend in *"Enhancement Through Coordination"* regarding illusions like **The McGurk Effect** (`visual /ga/ + audio /ba/ heard as /da/`)?',
        stemHi: '**The McGurk Effect** (`दिखने वाला /ga/ + सुनाई देने वाला /ba/` का एक साथ `/da/` सुनाई देना) जैसे भ्रमों के बारे में **Casey O’Callaghan (`2017`)** *"Enhancement Through Coordination"* में कौन-सा मुख्य दावा करते हैं?',
        options: [
          'Cross-modal sensory interactions prove human hearing is fundamentally broken and inferior to sight.',
          'Rather than representing chaotic contamination, **cross-modal coordination (`Bayesian cue combination`) systematically *enhances* real-world perceptual reliability, noise reduction, and detection of multimodal properties** (`like speech & flavor`)—only misfiring on rare artificial trick mismatches!',
          'Individual sensory organs operate completely separately inside isolated silos until after conscious thought ends.',
          'Smell and taste play zero role in conscious eating experiences (`only tongue chemo-receptors count`).',
        ],
        optionsHi: [
          'अलग-अलग इंद्रियों का मिलना साबित करता है कि इंसानी सुनना देखने से बुनियादी तौर पर घटिया है।',
          'किसी गड़बड़ या मिलावट के बजाय, **इंद्रियों का आपसी तालमेल (`Bayesian cue combination`) असली दुनिया में अनुभव की विश्वसनीयता बढ़ाता है, शोर घटाता है, और `भाषण व स्वाद` जैसे बहु-इंद्रिय गुणों को पकड़ने में मदद करता है**—सिर्फ दुर्लभ नकली प्रयोगों में चूकता है।',
          'सचेत सोच खत्म होने तक सभी इंद्रियाँ पूरी तरह अलग-अलग बंद कमरों में काम करती हैं।',
          'खाने के सचेत स्वाद में गंध और बनावट की कोई भूमिका नहीं होती (`केवल जीभ की कोशिकाएँ काम करती हैं`)।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**O’Callaghan (`2017, pp. 109–120`)** defends **Multimodal Enhancement**: cross-sense coordination boosts signal precision beyond any lone sense (`lip-reading in noisy cafés, Ernst–Banks size estimation`), while uniquely accessing genuinely **multimodal features (`flavor, causal crash, speech`)**.',
        teachingTakeaway: '**O’Callaghan (2017):** **Multimodal Coordination** boosts real-world accuracy + reveals **Speech/Flavor** (`McGurk = artificial lab edge`).',
        explanationHi:
          '**O’Callaghan (`2017, pp. 109–120`)** दिखाते हैं कि शोर वाले कैफे में होंठ पढ़कर सुनना या स्वाद में गंध का मिलना हमारी सटीकता को किसी अकेली इंद्रिय से कहीं बेहतर बनाता है; McGurk तो बस प्रयोगशाला के उल्टे तालमेल का अपवाद है।',
        distractorAnalysis: {
          0: {
            trapName: 'Pessimistic Contamination Fallacy',
            whyTempting: 'Over-interprets McGurk error as proof cross-modal wiring fails.',
            refutation: 'O’Callaghan explicitly overturns `"zero-sum corruption"` views, showing noisy ecosystems *gain* accuracy from cue integration!',
          },
          2: {
            trapName: 'Five-Senses Silo Dogma',
            whyTempting: 'Repeats traditional Aristotelian/Lockean sense compartmentalization.',
            refutation: 'O’Callaghan attacks silo compartmentalization cleanly by proving McGurk alters conscious audition itself!',
          },
          3: {
            trapName: 'Flavor Reduction Error',
            whyTempting: 'Assumes `"taste"` equals `"flavor"` strictly.',
            refutation: 'O’Callaghan highlights **Flavor** as the textbook *multimodal* synthesis of tongue taste + retronasal smell + crunch texture!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Implications of Multimodality & Penetrability Across Units 1–4',
        sourceAnchor: 'Nes, Sundberg & Watzl (2021); Casey O’Callaghan (2017)',
        stem: 'Evaluate the theoretical connections bridging **Unit 4** back to **Units 1–3**:\n1. Experiencing unified audiovisual phonemes (`/da/` in **McGurk**) and rich **Flavor** challenges fragmented unimodal **Sense-Datum** silos (`pushing toward Multimodal Content or Embodied Relationalism`).\n2. If top-down implicit biases (`Cognitive Penetrability`) subtly color what a subject literally *sees* before deliberation, uncritical reliance on **"just trust immediate Naïve Realism"** faces serious **epistemic risk**.\n3. Both **O’Callaghan (2017)** and **Byrne (2009)** argue conscious visual awareness carries zero accuracy conditions whatsoever.\n\nWhich are **CORRECT**?',
        stemHi: '**Unit 4** को **Units 1–3** से जोड़ने वाले इन सैद्धांतिक संबंधों को परखिए:\n1. **McGurk** में एक साथ जुड़े हुए ऑडियो-विजुअल ध्वनि (`/da/`) और **Flavor** का अनुभव अलग-अलग इंद्रियों वाले **Sense-Datum** बक्सों को चुनौती देता है (`और Multimodal Content या Embodied Relationalism की ओर ले जाता है`)।\n2. अगर मन के भीतर छिपे पूर्वाग्रह (`Cognitive Penetrability`) सोचने से पहले ही हमारे *देखने* के तरीके को रंग दें, तो **"आँखों से दिखने वाले Naïve Realism पर आँख मूंदकर भरोसा करने"** में गंभीर **ज्ञानमीमांसीय जोखिम** आ जाता है।\n3. **O’Callaghan (2017)** और **Byrne (2009)** दोनों तर्क देते हैं कि सचेत दृश्य अनुभव में सटीकता की कोई शर्त नहीं होती।\nइनमें से कौन-से **सही** हैं?',
        options: [
          'Only 1',
          'Only 2',
          '1 and 2 only',
          '1, 2, and 3',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 2',
          'केवल 1 और 2',
          '1, 2, और 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **1** (`Multimodality breaks isolated Sense-Datum silos`) and **2** (`Cognitive Penetrability complicates pure innocent Naïve Realist trust`) cleanly synthesize Units 1–4! Statement **3** is starkly false: **Byrne (`2009`)** literally champions **accuracy-evaluable Content**, and **O’Callaghan (`2017`)** champions **accuracy enhancement**!',
        teachingTakeaway: '**Multimodality + Penetrability** enrich Content/Relationalism (`1, 2`) while affirming **Accuracy (`NOT 3`)**!',
        explanationHi:
          'कथन 1 (`Multimodality` अकेले sense-data को तोड़ती है) और 2 (`Penetrability` भोले Naïve Realism पर सवाल उठाती है) बेहतरीन जोड़ हैं। कथन 3 पूरी तरह गलत है क्योंकि **Byrne (2009)** खास तौर पर दृश्य Content की सटीकता-शर्तों का बचाव करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Epistemic Risk',
            whyTempting: 'Notices multimodal unity while neglecting normative bias.',
            refutation: 'Statement `(2)` accurately captures the normative epistemology problem raised by Cognitive Penetrability (`Siegel`).',
          },
          1: {
            trapName: 'Missed Silo Critique',
            whyTempting: 'Skips how Unit 4 affects Unit 2/3 unimodal models.',
            refutation: 'Statement `(1)` directly expresses O’Callaghan’s core challenge to traditional five-sense atomism.',
          },
          3: {
            trapName: 'Inverted Accuracy Position',
            whyTempting: 'Blends Travis’s anti-Content stance onto Byrne & O’Callaghan.',
            refutation: 'Statement `(3)` reverses **Alex Byrne’s (`2009`)** entire paper (`defending truth-evaluable Content`) and **O’Callaghan’s** accuracy-enhancement thesis!',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Iconic Format & Predictive Processing (`Unit 4 Capstone`)',
        sourceAnchor: 'Nes, Sundberg & Watzl (2021), Inquiry 66(2): 165–195',
        stem: '**Assertion (`A`):** Even if **Bayesian Predictive Processing** (`top-down priors updating bottom-up prediction error`) complicates rigid **Fodorian Encapsulation**, philosophers need **NOT** conclude there is zero meaningful distinction between **Perception** and **Cognition**.\n**Reason (`R`):** Multiple distinct boundary dimensions (**Nes, Sundberg & Watzl 2021**) remain intact—notably **Iconic / Analog Representational Format** (`spatial continuous tracking`) and **Immediate Causal Stimulus-Dependence** (`contrasting unconstrained abstract belief reasoning`).',
        stemHi: '**Assertion (`A`):** भले ही **Bayesian Predictive Processing** (`ऊपर की उम्मीदों का नीचे के संकेतों को लगातार सुधारना`) सख्त **Fodorian Encapsulation** को पेचीदा बना दे, दार्शनिकों को यह मानने की जरूरत **नहीं** है कि **Perception** और **Cognition** में कोई फर्क नहीं बचा।\n**Reason (`R`):** **Nes, Sundberg & Watzl (2021)** के बताए कई दूसरे पैमाने फिर भी कायम रहते हैं—खास तौर पर **Iconic / Analog Representational Format** (`निरंतर स्थानिक नक्शा`) और **Immediate Causal Stimulus-Dependence** (`जो बेरोक-टोक अमूर्त विचारों से बिल्कुल अलग है`)।',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Both `A` and `R` state Nes, Sundberg & Watzl’s (`2021`) sharpest methodological lesson**: the Perception/Cognition distinction isn’t single-point fragile! Even if strict encapsulation bends (`A`), **Iconic Format** and **Stimulus-Dependence** (`R`) still carve a real functional border!',
        teachingTakeaway: 'When **Encapsulation** bends, **Iconic Format + Stimulus-Dependence (`R`)** still distinguish **Perception** from **Cognition (`A`)**!',
        explanationHi:
          '**Nes, Sundberg & Watzl (`2021`)** का सबसे अहम सबक यही है कि Perception और Cognition की सीमा किसी एक अकेली शर्त पर नहीं टिकी: अगर Encapsulation थोड़ा ढीला पड़ भी जाए, तो **Iconic Format** और **Stimulus-Dependence** फिर भी दोनों को अलग रखते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected Reasoning Slip',
            whyTempting: 'Misses how alternate marks rescue the boundary.',
            refutation: 'Alternative format & stimulus criteria (`R`) directly explain *why* softening Encapsulation leaves the boundary intact (`A`)!',
          },
          1: {
            trapName: 'One-Criterion Tunnel Vision',
            whyTempting: 'Assumes Encapsulation is the sole criterion ever proposed.',
            refutation: 'Nes et al. (`2021`) devote extensive sections detailing **Format** and **Stimulus-Dependence** alongside Encapsulation.',
          },
          2: {
            trapName: 'Extreme Erasure Fallacy',
            whyTempting: 'Claims Predictive Coding turns seeing into believing literally.',
            refutation: 'Saying seeing equaled believing (`zero perception/cognition difference`) ignores sharp Format & Stimulus splits.',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: The Problem of Perception & Key Frameworks',
        instruction: 'Match each **Unit 1 concept or distinction** (`Column A`) to its exact **philosophical characterization** (`Column B`).',
        instructionHi:
          'Unit 1 की हर अवधारणा या फर्क को उसकी सटीक दार्शनिक पहचान से मिलाइए।',
        columnAHeader: 'Unit 1 Concept',
        columnBHeader: 'Exact Philosophical Characterization',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Illusion vs. Hallucination',
            right: 'Misattributed property on an existing physical object versus an apparent perception lacking any physical object at all',
            rationale: '**Crane & French (2021)** separate bent sticks (`real stick`) from Macbeth daggers (`zero object`).',
            rationaleHi:
              '**Illusion vs. Hallucination** (`Crane & French 2021`) असली वस्तु पर गलत गुण दिखने बनाम बिना किसी बाहरी वस्तु के अनुभव में फर्क करता है।',
          },
          {
            id: 'u1_m1_p2',
            left: 'Phenomenal Principle',
            right: 'Principle inferring that whenever something looks F to consciousness there really exists an immediate mental bearer of F',
            rationale: 'Pivotal premise in the **Argument from Hallucination** attacked cleanly by **Intentionalists**.',
            rationaleHi:
              '**Phenomenal Principle** कहता है कि `F` दिखने पर चेतना के सामने सचमुच `F` गुण वाली कोई चीज़ होती है, जिसे **Intentionalists** नकारते हैं।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Common Kind Assumption',
            right: 'Claim that veridical sight and matched brain-identical hallucination share the exact same fundamental mental state type',
            rationale: 'Generalizes inner-screen conclusions across normal sight unless blocked by **Disjunctivism**.',
            rationaleHi:
              '**Common Kind Assumption** असली देखने और मतिभ्रम में एक ही मानसिक अवस्था मानकर **Direct Realism** को घेरती है।',
          },
          {
            id: 'u1_m1_p4',
            left: 'Phenomenal Transparency',
            right: 'Introspective observation that attending to experience reveals external surface qualities rather than inner mental paint',
            rationale: '**William Fish (2021, Ch. 1)** cites Moore/Harman’s diaphanousness test.',
            rationaleHi:
              '**Phenomenal Transparency (`Fish Ch. 1`)** बताती है कि अंदर झाँकने पर मन के पेंट के बजाय बाहरी सतहों के गुण दिखते हैं।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Epistemological Constraint',
            right: 'Requirement that a theory of perception explain how sight yields non-skeptical justification about external physical objects',
            rationale: '**William Fish (`2021, Ch. 1`)** balances Phenomenological, Epistemological, and Metaphysical demands.',
            rationaleHi:
              '**Epistemological Constraint** माँग करती है कि perception का सिद्धांत बताए कि देखना हमें बाहरी दुनिया का जायज ज्ञान कैसे देता है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Sense-Data (`Snowdon`) & Content View (`Siegel / Byrne`)',
        instruction: 'Match each **Unit 2 theory, example, or defense** (`Column A`) to its exact **source role** (`Column B`).',
        instructionHi:
          'Unit 2 के हर सिद्धांत, उदाहरण या बचाव को उसके सही स्रोत से मिलाइए।',
        columnAHeader: 'Unit 2 Concept / Argument',
        columnBHeader: 'Philosophical Role',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Time-Lag Argument (Snowdon)',
            right: 'Inferring immediate non-physical sense-data from seeing stars whose physical bodies burnt out centuries ago',
            rationale: '**Paul Snowdon (2015)** analyzes Russell/Price’s classical temporal-gap puzzle.',
            rationaleHi:
              '**Time-Lag Argument (`Snowdon 2015`)** सदियों पहले बुझे तारों को देखने से तुरंत गैर-भौतिक sense-data होने का नतीजा निकालता है।',
          },
          {
            id: 'u2_m1_p2',
            left: 'The Speckled Hen Problem',
            right: 'Counterexample showing visual awareness of many spots without exact integer count undermines concrete mental objects',
            rationale: 'Defeats `esse est percipi` determinacy inside **Sense-Datum Theory (`Snowdon 2015`)**.',
            rationaleHi:
              '**The Speckled Hen Problem** बिना पक्की गिनती के अनेक धब्बे दिखने से मन की ठोस sense-data वस्तुओं की निश्चितता को तोड़ता है।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Method of Phenomenal Contrast',
            right: 'Comparing pre-expertise and botanist pine-tree experiences to prove high-level properties enter visual Content directly',
            rationale: '**Susanna Siegel (2010, Ch. 2)** defends **Rich Content** using carefully controlled contrast.',
            rationaleHi:
              '**Method of Phenomenal Contrast (`Siegel 2010`)** नौसिखिए और वनस्पतिशास्त्री के अनुभव की तुलना करके **Rich Content** साबित करती है।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Travis Wax-Lemon Objection',
            right: 'Anti-content claim asserting silent senses merely resemble photos without asserting whether a yellow object is real fruit',
            rationale: '**Alex Byrne (`2009`)** answers via low-level chromatic content plus **Müller-Lyer** illusion persistence.',
            rationaleHi:
              '**Travis Wax-Lemon Objection** इंद्रियों को तस्वीर की तरह खामोश बताता है, जिसका जवाब **Byrne (2009)** निचले स्तर के Content व भ्रम से देते हैं।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Representational Accuracy Conditions',
            right: 'Property allowing perceptual experience to be true or inaccurate without hosting weird physical sense-data cards inside skulls',
            rationale: 'Core thesis of **The Content View** (`Siegel 2010`; `Byrne 2009`).',
            rationaleHi:
              '**Representational Accuracy Conditions** खोपड़ी के अंदर अजीब sense-data रखे बिना ही अनुभव को सही या गलत होने देती हैं।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Naïve Realism (`Campbell / Langsam`) & Adverbialism (`Fish`)',
        instruction: 'Match each **Unit 3 concept or critique** (`Column A`) to its exact **theoretical mechanism** (`Column B`).',
        instructionHi:
          'Unit 3 की हर अवधारणा या आलोचना को उसके सटीक सैद्धांतिक तंत्र से मिलाइए।',
        columnAHeader: 'Unit 3 Construct',
        columnBHeader: 'Exact Philosophical Mechanism',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Knowledge of Reference (Campbell)',
            right: 'Primitive three-place conscious acquaintance with real objects grounding demonstrative thought prior to concepts',
            rationale: '**John Campbell (2002)** explains why conscious sight enables `"THAT object"` thinking unlike Blindsight.',
            rationaleHi:
              '**Knowledge of Reference (`Campbell 2002`)** बताता है कि असली वस्तु के साथ सचेत **Acquaintance** ही `"वह कप"` जैसे विचार की नींव रखता है।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Negative Epistemic Disjunctivism',
            right: 'Analyzing perfect hallucination strictly as subjective indistinguishability from genuine world-involving seeing without shared positive core',
            rationale: 'Explains how **Naïve Realism** resists the Common Kind generalization cleanly (`Langsam 2017`).',
            rationaleHi:
              '**Negative Epistemic Disjunctivism (`Langsam 2017`)** मतिभ्रम को केवल असली देखने से अंतर न कर पाने की स्थिति मानता है, न कि साझा रूप।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Causal vs. Constitutive Distinction',
            right: 'Allowing identical local brain activation to enable direct world-contact solely when physical objects actually participate',
            rationale: 'Reconciles **Harold Langsam’s (2017) Naïve Realism** with modern visual neuroscience.',
            rationaleHi:
              '**Causal vs. Constitutive Distinction** दिमाग की एक जैसी गतिविधि को केवल बाहरी वस्तु होने पर ही असली दृष्टि से जोड़कर न्यूरोसाइंस से मेल बिठाती है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Adverbialism (Fish Ch. 4)',
            right: 'Eliminating sense-data objects by treating sensed redness as a monadic manner or adverbial mode of sensing',
            rationale: 'Trades Act-Object ontology (`"sensing a red thing"`) for Act-Adverb (`"sensing redly"`).',
            rationaleHi:
              '**Adverbialism (`Fish Ch. 4`)** `"लाल चीज़ देखना"` के बजाय `"लाल ढंग से महसूस करना"` मानकर sense-data वस्तुओं को हटाता है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Frank Jackson Many-Property Test',
            right: 'Ambiguity proving unordered adverbs cannot separate seeing a red square plus blue circle from blue square plus red circle',
            rationale: '**William Fish (2021, Ch. 4)** presents Jackson’s lethal binding puzzle refuting simple Adverbialism.',
            rationaleHi:
              '**Frank Jackson Many-Property Test** दिखाता है कि क्रमहीन क्रिया-विशेषण लाल वर्ग + नीले वृत्त और नीले वर्ग + लाल वृत्त में फर्क नहीं कर सकते।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Perception/Cognition Border & Multimodality',
        instruction: 'Match each **Unit 4 finding or boundary criterion** (`Column A`) to its exact **role** (`Column B`).',
        instructionHi:
          'Unit 4 के हर नतीजे या सीमा-नियम को उसकी सटीक भूमिका से मिलाइए।',
        columnAHeader: 'Unit 4 Finding / Criterion',
        columnBHeader: 'Theoretical Function',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Informational Encapsulation',
            right: 'Isolation keeping visual illusions like Müller-Lyer stubbornly intact despite explicit contradictory ruler knowledge',
            rationale: 'Classic Fodorian boundary analyzed critically in **Nes, Sundberg & Watzl (`2021`)**.',
            rationaleHi:
              '**Informational Encapsulation** बताती है कि स्केल से सच जानने के बाद भी **Müller-Lyer** जैसे भ्रम क्यों नहीं मिटते।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Firestone-Scholl Attention Guard',
            right: 'Requirement fixing retinal stimulation and spatial eye focus before attributing visual changes to cognitive beliefs',
            rationale: 'Prevents confounding **eye movement/attention shifts** with genuine Cognitive Penetrability.',
            rationaleHi:
              '**Firestone-Scholl Attention Guard** पक्का करती है कि आँखें घुमाने या ध्यान बदलने को गलती से **Cognitive Penetrability** न मान लिया जाए।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Iconic Analog Format',
            right: 'Continuous picture-like representation mapping spatial parts directly without propositional connectives or quantifiers',
            rationale: 'Candidate format mark separating Perception from propositional Cognition (**Nes et al. 2021**).',
            rationaleHi:
              '**Iconic Analog Format** तस्वीर की तरह लगातार स्थानिक नक्शे से **Perception** को वाक्यों वाले **Cognition** से अलग करता है।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Bayesian Multimodal Enhancement',
            right: 'Combining independent eye, ear, and touch estimates weighted by reliability to slash perceptual error below lone senses',
            rationale: '**Casey O’Callaghan (`2017, pp. 109–120`)** turns cross-modal integration into an epistemic strength.',
            rationaleHi:
              '**Bayesian Multimodal Enhancement (`O’Callaghan 2017`)** आँख, कान और स्पर्श को मिलाकर किसी एक इंद्रिय से ज़्यादा सटीक जानकारी निकालती है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'McGurk Effect & Flavor Perception',
            right: 'Empirical demonstrations proving sight shapes heard phonemes and smell-plus-texture binds taste inside unified perception',
            rationale: 'Dismantles classical **five-senses silo isolation** (**O’Callaghan 2017**).',
            rationaleHi:
              '**McGurk Effect & Flavor Perception** साबित करते हैं कि ध्वनि और स्वाद अलग-अलग कमरों में नहीं बल्कि इंद्रियों के जुड़ाव से बनते हैं।',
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
          'Explain **The Problem of Perception (`Crane & French 2021`)**, carefully distinguishing **Veridical Perception, Illusion, and Hallucination**, and identifying the **two main escape routes (`Content View` vs. `Disjunctivism`)**.',
        questionHi:
          '**The Problem of Perception (`Crane & French 2021`)** समझाइए—**Veridical Perception, Illusion और Hallucination** में साफ फर्क करते हुए, और इससे बचने के **दो मुख्य रास्तों (`Content View` बनाम `Disjunctivism`)** की पहचान कीजिए।',
        keyTermsToInclude: [
          'Openness / Direct Realism',
          'Illusion (real object, mis-shown F) vs. Hallucination (zero object)',
          'Phenomenal Principle',
          'Common Kind Assumption',
          'Intentionalism vs. Disjunctivism',
        ],
        answerOutline: [
          'Define **The Problem (`Crane & French 2021`)**: apparent conflict between intuitive direct **Openness** and subjectively indistinguishable deception.',
          'Contrast **Illusion** (`real physical stick looking bent`) against **Hallucination** (`no physical dagger`), tracing **Phenomenal Principle + Common Kind** to Sense-Data.',
          'Outline the **two escape routes**: **Intentionalists** reject the **Phenomenal Principle** (`false representation needs zero inner F object`); **Disjunctivist Naïve Realists** reject **Common Kind** (`veridical ≠ hallucination in kind`).',
        ],
        modelAnswer:
          'In *"The Problem of Perception"* (`SEP 2021`), **Tim Crane & Craig French** diagnose philosophy of perception’s central paradox: normal visual experience feels transparently **Open** to mind-independent tables (`Naïve Realism`), yet **Illusions** (`real objects appearing distorted—e.g. a straight stick looking bent in water`) and **Hallucinations** (`Macbeth seemingly seeing a dagger with **no physical dagger existing**`) feel subjectively indistinguishable from veridical sight!\n\nThe classical **Argument from Hallucination** combines two hinges to topple Direct Realism: **(1) The Phenomenal Principle** (`if something looks F to awareness, some real item—non-physical Sense-Datum—genuinely bears F`); and **(2) The Common Kind Assumption** (`because matched brain activation renders hallucination and veridical sight subjectively indistinguishable, both share the exact same inner mental kind`), concluding perception always touches private sense-data first (`breeding Veil Skepticism`).\n\nTwo dominant rescue paths divide contemporary philosophy: **Representationalists (`Intentionalists`)** accept Common Kind yet **reject the Phenomenal Principle** (`misrepresenting "bent/dagger" needs zero inner bent object`); conversely, **Naïve Realist Disjunctivists** hold fast to physical Openness by **rejecting the Common Kind Assumption** (`denying matched hallucinations share the world-involving mental essence of true seeing`).',
        simpleAnswerHi:
          '**Crane और French (2021)** के मुताबिक मुख्य उलझन यह है कि सामान्य देखना हमें सीधे बाहरी दुनिया से जुड़ा (**Openness / Naïve Realism**) लगता है, लेकिन **Illusion** (असली भौतिक वस्तु जैसे पानी में छड़ी का मुड़ा दिखना) और **Hallucination** (Macbeth का खंजर, जहाँ बाहर कोई वस्तु ही नहीं होती) बिल्कुल असली जैसे लग सकते हैं। **Phenomenal Principle** (`F` दिखने से अंदर `F` चीज़ मानना) और **Common Kind Assumption** (`सही देखने और भ्रम में एक ही मानसिक अवस्था मानना`) मिलकर Direct Realism को तोड़ते हैं। इससे बचने के दो मुख्य रास्ते हैं: **Content View (Intentionalists)** Phenomenal Principle को नकारकर कहते हैं कि भ्रम में अंदर कोई वस्तु नहीं बल्कि केवल गलत representation होता है; जबकि **Disjunctivists** Common Kind को नकारकर कहते हैं कि असली देखना और मतिभ्रम दो बिल्कुल अलग प्रकार की अवस्थाएँ हैं।',
        examinerNote:
          'Reward sharp precision separating **Illusion vs. Hallucination**, naming **both hinge premises (`Phenomenal Principle` & `Common Kind`)**, and matching each escape route cleanly.',
        sourceAnchor: 'Tim Crane & Craig French (2021), SEP; William Fish (2021), Ch. 1',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Using **William Fish’s (`2021, Intro & Ch. 1`)** three evaluation criteria (**Phenomenological, Epistemological, Metaphysical**) and **Phenomenal Transparency**, explain why no single perceptual theory resolves **Unit 1’s** tensions effortlessly.',
        questionHi:
          '**William Fish (`2021, Intro & Ch. 1`)** की तीन कसौटियों (**Phenomenological, Epistemological, Metaphysical**) और **Phenomenal Transparency** का इस्तेमाल करके समझाइए कि कोई भी एक सिद्धांत **Unit 1** के तनावों को आसानी से क्यों नहीं सुलझा पाता।',
        keyTermsToInclude: [
          'Phenomenological Requirement (Vividness & Transparency)',
          'Epistemological Requirement (Empirical Knowledge / Veil Hazard)',
          'Metaphysical Constraint (Neuro-Causal Brain Matching)',
          'Diaphanousness (Moore / Harman)',
          'Common Factor vs. Relational Trade-Off',
        ],
        answerOutline: [
          'Define **William Fish’s (`2021, Ch. 1`) three yardsticks**: *(1)* Phenomenological (`sensory vividness + Moore/Harman Transparency`); *(2)* Epistemological (`direct knowledge without Cartesian Veil`); *(3)* Metaphysical (`fitting neuro-causal brain matching / physicalism`).',
          'Show how **Transparency** strikes directly against **Sense-Datum "Mental Paint"** (`introspection reveals worldly blueness, zero translucent screen!`) while failing Epistemology under **Veil Skepticism**.',
          'Contrast **Intentionalism (`wins Metaphysical Brain-Matching & Transparency; risks pale linguistic abstraction / vat-alienation`)** against **Naïve Realism (`wins Transparency & Epistemic Contact; battles Causal Same-Brain-Same-Mind via Disjunctivism`)**.',
        ],
        modelAnswer:
          'In *Philosophy of Perception: A Contemporary Introduction* (`2021, Intro & Ch. 1`), **William Fish** proves that rival theories of perception persist precisely because three non-negotiable philosophical demands pull in opposing directions.\n\n**1. The Three Benchmarks:** First, **The Phenomenological Requirement** demands explaining sensory vividness (`why seeing red differs cleanly from thinking "red"`) alongside **Phenomenal Transparency** (`Moore/Harman’s observation that introspecting experience exposes solely external surface properties, zero visible "mental screens"`). Second, **The Epistemological Requirement** demands explaining how eyesight justifies knowledge of real physical tables rather than sealing observers behind an unreachable **Veil of Perception**. Third, **The Metaphysical Constraint** reconciles conscious experience with visual neuroscience—specifically **Proximate Same-Cause-Same-Effect (`matched cortical V1/V4 firing in sight and hallucination`)**.\n\n**2. Why Every Theory Pays an Unavoidable Price:**\n- **Sense-Datum Theory** accommodates illusions easily via concrete inner patches, yet **crashes on Transparency** (`we see no painted inner curtains!`), **Spookiness**, and **Epistemology (`Veil Skepticism`)**.\n- **Representationalism (`Intentionalism`)** honors **Transparency** (`content points outward`) and fits **Neuro-Causal Matching (`Common Kind`)** seamlessly—yet struggles explaining *what separates vivid sensory color from cold dry belief* AND leaves **Epistemological Directness** vulnerable to **Brain-in-a-Vat common-factor skepticism**.\n- **Naïve Realism (`Disjunctivism`)** scores highest on **Transparency** and **Epistemic Contact (`objects constitute seeing`)**, yet must defend against **Neuro-Causal Matching** by separating *local neural triggers* sharply from *world-involving constitutive states*.\n\nFish thus reveals Units 2–3 as a disciplined competition balancing Phenomenology, Epistemology, and Causal Neuroscience.',
        simpleAnswerHi:
          '**William Fish (2021)** दिखाते हैं कि कोई भी सिद्धांत तीन विरोधी माँगों के बीच खिंचता है: **Phenomenological** (अनुभव की जीवंतता और Moore/Harman की **Transparency**—जहाँ अंदर देखने पर कोई `mental paint` नहीं बल्कि बाहरी गुण दिखते हैं), **Epistemological** (देखने से बाहरी दुनिया का जायज ज्ञान मिलना), और **Metaphysical** (न्यूरोसाइंस और भौतिक मतिभ्रम से मेल बैठना)। जहाँ **Sense-Datum Theory** Transparency और ज्ञान के पर्दे (Veil) पर फेल होती है, वहीं **Intentionalism** Transparency और दिमाग-मिलान जीतकर भी अनुभव की जीवंतता को फीका बना देता है और `vat` से कटने का खतरा झेलता है; दूसरी तरफ **Naïve Realism** अनुभव और ज्ञान को सबसे बेहतर संभालकर भी समान दिमागी मतिभ्रम से जूझने के लिए **Disjunctivism** लेने पर मजबूर होता है।',
        examinerNote:
          'Look for systematic mapping across **all three of Fish’s yardsticks** plus accurate **Transparency** application.',
        sourceAnchor: 'William Fish (2021), Intro & Ch. 1; Crane & French (2021)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize the classical motivations (**Relativity, Time-Lag**) for **Sense-Datum Theory (`Paul Snowdon 2015`)** and explain why **The Speckled Hen Objection** and **Location Paradox** crippled it.',
        questionHi:
          '**Sense-Datum Theory (`Paul Snowdon 2015`)** के पारंपरिक कारणों (**Relativity, Time-Lag**) का सारांश लिखिए और बताइए कि **The Speckled Hen Objection** तथा **Location Paradox** ने इसे कैसे अपंग कर दिया।',
        keyTermsToInclude: [
          'Act-Object Structure (Mind-Dependent Sense-Data)',
          'Perceptual Relativity (Tilted Coin) & Time-Lag (Extinct Star)',
          'Indeterminate Speckled Hen (Chisholm/Ayer)',
          'Location / Epistemic Veil Hazards',
          'Austin’s Ordinary-Language Reply',
        ],
        answerOutline: [
          'Outline **Snowdon (`2015, pp. 118–135`)**: defines sense-data (`mind-dependent Act-Object particulars`) using **Perceptual Relativity** (`round coin appearing elliptical`) and **Time-Lag** (`dead supernova shining today`).',
          'Explain **The Speckled Hen**: seeing *"many speckles"* without any definite integer contradicts treating sense-data as concrete transparent objects (`either indeterminate objects—absurd—OR unperceived traits—killing immediacy!`).',
          'Add **Austin’s rebuke (`round coins look tilted without creating oval entities`)** + **Veil Skepticism / Spatial Location paradox**.',
        ],
        modelAnswer:
          'In *"Sense-Data"* (`2015, pp. 118–135`), **Paul Snowdon** explains why early 20th-century analytic giants (**Russell, Price, Ayer**) posited private non-physical **Sense-Data (`Act-Object particulars`)**. Under **Perceptual Relativity**, a round coin viewed obliquely looks *elliptical* while staying round (`so what actually bears elliptical shape?`); under **The Time-Lag Argument**, a star destroyed 1,000 years ago still glitters tonight (`if zero live star exists right now, what immediate golden spot do we perceive?`).\n\nYet **Snowdon** traces three devastating criticisms that toppled Sense-Data: *(1)* **The Problem of the Speckled Hen (`Chisholm/Ayer`):** Glancing quickly at a speckled hen presents *"numerous speckles"* with **no determinate integer (`neither 47 nor 48`)**—impossible for a concrete object whose `"being equals being perceived"` (`conceding unperceived properties ruins infallibility!`). *(2)* **Spatial Homelessness & Veil Skepticism:** Sense-data sit neither on visual cortex neurons nor in public air, isolating observers behind an indirect **Veil**. *(3)* **J. L. Austin’s linguistic check:** Saying a round coin *looks elliptical from sideways angles* reports normal perspective rather than summoning ghostly oval sense-data!',
        simpleAnswerHi:
          '**Paul Snowdon (2015)** समझाते हैं कि **Russell, Price और Ayer** ने **Perceptual Relativity** (तिरछे कोण से गोल सिक्का अंडाकार दिखता है, तो वह अंडाकार गुण किस पर है?) और **Time-Lag** (करोड़ों साल पहले बुझे तारे की रोशनी आज दिखती है, तो आज क्या दिख रहा है?) के चलते **Sense-Data (`Act-Object particulars`)** माने। लेकिन **The Speckled Hen** ने गहरी चोट की: किसी मुर्गी को एक झलक देखने पर केवल `"बहुत सारे धब्बे"` दिखते हैं बिना कोई पक्की गिनती (`48`) दिखे—और अगर बिना दिखे भी 48 धब्बे मान लिए जाएँ, तो अचूक प्रत्यक्ष ज्ञान की पूरी बुनियाद टूट जाती है। इसके साथ **Austin** की आलोचना और **Location Paradox** (ये गैर-भौतिक वस्तुएँ खोपड़ी के बाहर हैं या अंदर?) ने Sense-Datum मॉडल को अस्थिर बना दिया।',
        examinerNote:
          'Ensure accurate exposition of **Time-Lag / Relativity** paired cleanly with **Speckled Hen**.',
        sourceAnchor: 'Paul Snowdon (2015), pp. 118–135',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically assess the shift from **Sense-Datum Theory (`Paul Snowdon 2015`)** to **Representational / Content Theories (`Susanna Siegel 2010`, `Alex Byrne 2009`)**, evaluating whether **The Content View** defeats **Charles Travis’s "Silent Senses"** and **Rich-Content skepticism** cleanly without collapsing back into **Mental Intermediaries**.',
        questionHi:
          '**Sense-Datum Theory (`Paul Snowdon 2015`)** से **Representational / Content Theories (`Susanna Siegel 2010`, `Alex Byrne 2009`)** की तरफ हुए बदलाव की आलोचनात्मक समीक्षा कीजिए—और परखिए कि क्या **The Content View** बिना फिर से **Mental Intermediaries** में गिरे **Charles Travis की "Silent Senses"** और **Rich-Content** संदेहों को हरा पाता है।',
        keyTermsToInclude: [
          'Act-Object Sense-Data vs. Intentional Content View',
          'Phenomenal Principle Rejection & Speckled Hen Solution',
          'Susanna Siegel’s Method of Phenomenal Contrast (Pine Trees)',
          'Alex Byrne vs. Charles Travis (Wax Lemon & Müller-Lyer)',
          'Sparse vs. Rich Content & Crane’s Non-Propositional Critique',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 2’s Copernican Pivot**: replacing spooky inner **Sense-Datum particulars (`Snowdon`)** with **Accuracy-Evaluable Representational Content (`Siegel & Byrne`)**.',
          '**Part 1 — Rise & Collapse of Sense-Data (`Snowdon 2015`)**: Summarize Act-Object ontology, Relativity/Time-Lag motivations, and fatal collapse via **Speckled Hen indeterminacy**, **Transparency loss**, and **Veil Skepticism**.',
          '**Part 2 — Intentionalist Rescue (`Byrne 2009` & `Siegel 2010`)**: Show how **Intentionality** resolves **both** Hallucination (`misrepresenting dagger without needing inner ghost-daggers!`) and **Speckled Hen** (`representing indeterminately: "many speckles"` without picking an integer!); then trace **Byrne’s rebuttal to Travis’s Wax Lemon (`low-level spatial/chromatic Content + stubborn Müller-Lyer illusion proving experience itself asserts inaccurately`)**.',
          '**Part 3 — How Rich Is Visual Content? (`Siegel 2010 Ch. 2`)**: Reconstruct **Pine-Tree Phenomenal Contrast** defending **High-Level Kinds**, and weigh **Sparse Attention Critics** (`Block/Briscoe`).',
          '**Part 4 — Lingering Relational & Non-Propositional Pushback (`Crane 2009`; `Campbell/Langsam` Preview)**: Evaluate **Tim Crane’s** challenge (*is perceptual Content non-propositional map-like?*), **Sensory Vividness (`Mental Paint`)**, and **Naïve Realism’s** charge that Common-Factor Content still blocks direct worldly constitution.',
        ],
        modelAnswer:
          '**1. Unit 2’s Historic Transition (`Act-Object → Accuracy Content`):** Few pivots reshaped 20th–21st century philosophy of mind more cleanly than replacing **Classical Sense-Datum Theory** (**Paul Snowdon 2015**) with **Representationalism / The Content View** (**Susanna Siegel 2010**, **Alex Byrne 2009**). Whereas early empiricists filled human minds with non-physical private paint-patches to handle optical illusions, contemporary Intentionalists analyze perception cleanly on the model of **representation (`mental accuracy conditions`)**—seeking external contact *plus* unified explanation of error.\n\n**2. Why Classical Sense-Datum Theory Collapsed (`Snowdon 2015, pp. 118–135`):** Driven by **Perceptual Relativity** (`angled coins looking oval`), **Time-Lag** (`extinct stars`), and **Hallucination**, theorists (`Russell, Price, Ayer`) treated conscious seeing as an **Act-Object Relation** directly perceiving private, mind-dependent objects (**Sense-Data**). Yet **Snowdon** highlights three mortal wounds: first, **The Speckled Hen Problem (`Chisholm/Ayer`)**—glancing at a hen presents *"many speckles"* without any definite integer count, impossible for concrete particulars obeying *esse est percipi*; second, **Spatial & Phenomenal Transparency Failures**—sense-data sit neither on cortical gray matter nor inside public light beams, contradicting Moore’s diaphanousness; third, **Veil Skepticism**—confining direct acquaintance inside private illusions traps external tables behind risky inductive inferences.\n\n**3. Representationalism’s Double Breakthrough (`Byrne 2009` & `Siegel 2010`):** **The Content View** rejects **The Phenomenal Principle** (`UNIT 1`) completely: visual experiences lack inner sense-data nouns; instead, they possess **Accuracy / Truth Conditions (`Representational Content`)** depicting outer reality as standing thus-and-so. Look at two instant victories: **First (`Hallucination & Speckled Hen solved`):** Macbeth’s visual system simply **misrepresents** `"a dagger before me"` (`false Content`) just as `"there are many speckles"` accurately represents **indeterminate abundance** without committing to `"48"`! **Second (`Alex Byrne 2009 vs. Charles Travis’s "Silent Senses"`):** Charles Travis attacked Content Theory playfully using a fake **wax lemon**, arguing photographs/senses sit *"mute and non-committal"* while only post-perceptual *judgments* err. **Byrne (`2009, pp. 429–451`)** strikes back lethally: *(a)* eyesight needn’t represent botanical `"citrus DNA"`—**low-level visual Content (`yellow, dimpled, ellipsoid`)** applies cleanly to both wax and real lemons while leaving species classification to judgment; *(b)* **Müller-Lyer illusions** stubbornly keep looking mismatched *after* ruler proof compels true cognitive belief, proving **inaccurate Content sits right inside perception itself**!\n\n**4. Extending Content to High-Level Kinds (`Susanna Siegel 2010, Ch. 2`):** While **Byrne** emphasizes foundational accuracy, **Susanna Siegel** expands **The Content View** dramatically upward through **The Method of Phenomenal Contrast**: comparing novice `E₁` against a trained botanist `E₂` looking at identical pine forests reveals a vivid *"pop-out"* phenomenological change *even after controlling low-level color arrays and pure non-sensory thoughts*—arguing natural kinds (**`"being a pine tree"`**), causation, and emotion inhabit **Rich Visual Content** (`contested carefully by **Attention/Gestalt** minimalists claiming training shifts spatial attention rather than adding high-level concepts inside early vision`).\n\n**5. Critical Verdict (`Byrne/Siegel vs. Crane & Unit 3 Naïve Realism`):** Even inside representational victories, three sharp challenges remain: **(i) Vividness (`What separates seeing red from thinking "red"`?)**; **(ii) Propositional vs. Iconic Format (`Tim Crane 2009`, *Suggested*: why force visual maps into linguistic sentences?)**; and **(iii) Unit 3’s Common-Factor Trap (`Campbell 2002; Langsam 2017`)**—warning that *if* vat brains duplicate identical visual Content without external apples, Representationalism *still* slips subtly away from unmediated world-openness. Nevertheless, liberating epistemology from **Speckled Hens and Mental Screens** remains Content Theory’s towering achievement.',
        simpleAnswerHi:
          'यह 20 अंकों का जवाब **Unit 2** के बड़े बदलाव को चार चरणों में रखेगा: पहले **Snowdon (2015)** के हिसाब से Sense-Data के उदय (`Relativity/Time-Lag`) और पतन (`Speckled Hen`, `Location Paradox`) को दिखाइए। दूसरे में बताइए कि **Intentionalism (`Byrne, Siegel`)** कैसे Phenomenal Principle को तोड़कर बिना अंदरूनी चित्र बनाए सटीकता की शर्तों से मतिभ्रम समझाता है और **Byrne (2009)** कैसे निचले स्तर के रंग-आकार के Content और **Müller-Lyer** भ्रम की जिद से **Travis के Wax Lemon (`Silent Senses`)** का जवाब देते हैं। तीसरे में **Siegel (2010)** के **Pine-Tree Phenomenal Contrast** से **Rich Content View** और उस पर `Block/Briscoe` के `attention` वाले एतराज रखिए। अंत में **Unit 3 (`Campbell/Langsam`)** की ओर इशारा करते हुए दिखाइए कि **Common-Factor Content** अभी भी `vat` में एक जैसा अनुभव होने की वजह से बाहरी दुनिया से सीधे संपर्क (`Openness`) को खोने का जोखिम उठाता है।',
        examinerNote:
          'Full 20-mark excellence requires tracking **Snowdon’s Speckled Hen critique**, **Byrne’s two-part reply to Travis’s Wax Lemon (`low-level Content + Müller-Lyer stubbornness`)**, **Siegel’s Pine-Tree Contrast**, and **Crane/Unit-3 Relational challenges**.',
        sourceAnchor: 'Paul Snowdon (2015); Susanna Siegel (2010), Ch. 2; Alex Byrne (2009)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain why **Adverbialism (`William Fish 2021, Ch. 4`)** replaces sense-data nouns with adverbs (`"senses redly"`), and reconstruct **Frank Jackson’s Many-Property Problem** against it.',
        questionHi:
          'समझाइए कि **Adverbialism (`William Fish 2021, Ch. 4`)** sense-data की संज्ञाओं को क्रिया-विशेषण (`"senses redly"`) में क्यों बदलता है, और इसके खिलाफ **Frank Jackson की Many-Property Problem** को समझाइए।',
        keyTermsToInclude: [
          'Act-Object Rejection → Act-Adverb Mode',
          'Chisholm / Ducasse Parsimony',
          'Red Square + Blue Triangle vs. Blue Square + Red Triangle',
          'Logical Conjunction Symmetry Collapse',
          'Loss of Transparency',
        ],
        answerOutline: [
          'State **Adverbialism’s grammatical move (`Fish 2021 Ch. 4`)**: replaces `"S senses a red item"` with `"S senses redly"` (`analogous to "feeling a sharp pain" = feeling painfully`), deleting non-physical objects.',
          'Present **Jackson’s Many-Property Problem**: `"Red Square + Blue Triangle"` vs. `"Blue Square + Red Triangle"` produce the exact same unordered conjunction `Redly ∧ Squarely ∧ Bluely ∧ Triangularly`.',
          'Conclude cleanly noting why compound-hyphen patches (`"red-square-ly"`) fail entailment rules AND why `"feeling redly"` violates **Transparency**.',
        ],
        modelAnswer:
          'In *Chapter 4* of *Philosophy of Perception* (`2021`), **William Fish** presents **Adverbialism (`Chisholm, Ducasse`)** as a parsimonious **Common-Kind alternative** rejecting ghostly Sense-Data objects cleanly. Just as `"smiling a wide smile"` describes **how someone smiles (`an adverbial mode`)** rather than summoning a concrete thing called *"A Smile"*, saying Macbeth `"senses pinkly and rat-ly"` removes private inner rat-cards completely—leaving only a conscious subject experiencing in a particular manner.\n\nHowever, **Frank Jackson’s Many-Property Problem** demolishes simple Adverbialism (`Fish 2021, Ch. 4`): compare **Scene A (`Red Square + Blue Triangle`)** directly against **Scene B (`Blue Square + Red Triangle`)**! Translated into standard conjoined adverbs, BOTH visibly distinct scenes yield the **EXACT same unordered conjunction**: `Senses_redly ∧ Senses_squarely ∧ Senses_bluely ∧ Senses_triangularly`! Attempts to weld hyphenated indivisible adverbs (`"red-square-ly"`) either destroy valid inference (`failing to entail "senses redly"`) or re-import spatial **Content** slots—while turning worldly colors into inner adverbial *"ways of feeling"* simultaneously breaks Moore’s **Transparency**!',
        simpleAnswerHi:
          '**William Fish (`2021, Ch. 4`)** के अनुसार **Adverbialism** (`Chisholm, Ducasse`) बिना Disjunctivism अपनाए ही ghostly sense-data से बचने के लिए गुणों को अंदरूनी चीज़ के बजाय अनुभव करने के **तरीके (`mode`)** में बदल देता है—जैसे `"बड़ी मुस्कान मुस्कुराना"` में मुस्कान कोई अलग वस्तु नहीं है, वैसे ही `"लाल चीज़ देखना"` केवल `"लाल ढंग से महसूस करना"` (`sensing redly`) है। लेकिन **Frank Jackson की Many-Property Problem** इसे तोड़ देती है: **लाल वर्ग + नीला त्रिभुज** देखने और **नीला वर्ग + लाल त्रिभुज** देखने का Adverbial अनुवाद करने पर दोनों का ठीक एक ही बिना क्रम वाला वाक्य (`redly ∧ squarely ∧ bluely ∧ triangularly`) बनता है। इसे जोड़कर `"red-square-ly"` बनाने की कोशिश करने पर तार्किक entailment (`red-square-ly → redly`) टूट जाता है और बाहरी **Transparency** भी नहीं बचती।',
        examinerNote:
          'Ensure crisp presentation of the **exact 2-object 2-color binding permutation** plus **hyphenated-adverb failure**.',
        sourceAnchor: 'William Fish (2021), Ch. 4',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Synthesize **John Campbell’s (`2002`) Relational View** and **Harold Langsam’s (`2017`) Intuitive Defense of Naïve Realism**, explaining how **Disjunctivism** handles matched neural hallucinations (`Causal Enabling vs. Constitutive Mind`).',
        questionHi:
          '**John Campbell (`2002`) के Relational View** और **Harold Langsam (`2017`) के Naïve Realism के सहज बचाव** को मिलाइए, और समझाइए कि **Disjunctivism** एक जैसी दिमागी मतिभ्रम स्थितियों (`Causal Enabling vs. Constitutive Mind`) को कैसे संभालता है।',
        keyTermsToInclude: [
          'Three-Place Acquaintance Relation (Campbell)',
          'Knowledge of Reference ("THAT cup") vs. Blindsight',
          'Common-Factor Internalism Critique (Langsam)',
          'Causal Enabling Brain vs. Constitutive Architecture',
          'Negative Epistemic Disjunctivism',
        ],
        answerOutline: [
          'Present **Campbell (`2002`)**: conscious **Acquaintance** puts real physical objects inside experience itself, explaining **Demonstrative Reference (`"THAT cup"`)** impossible on internal Representations (`contrasting Blindsight`).',
          'Present **Langsam (`2017`)**: demonstrates why *even Intentionalism* leaves veridical consciousness vat-replicable (`breaking direct Openness and direct epistemic grounding`).',
          'Explain **Disjunctivist Reconciliation with Neuroscience**: separating **proximate local brain causes (`enabling machinery`)** from **constitutive wide relational essences (`negative subjective indistinguishability`)**.',
        ],
        modelAnswer:
          'Against every **Common-Kind** approach (`Sense-Data, Adverbialism, and Representationalism`), **John Campbell (`2002`)** and **Harold Langsam (`2017`)** revive **Naïve Realism (`Relationalism`)**: the radical thesis that mind-independent physical objects and their genuine surface features literally **constitute conscious veridical perception (`Subject — Acquaintance — Object`)**.\n\n**1. Campbell’s Reference Proof (`2002`):** Why couldn’t perceptual awareness consist simply of rich internal accuracy representations? **Campbell** attacks via **Knowledge of Reference**: grasping singular demonstrative thoughts (`"THAT ceramic cup is chipped"`) requires *knowing which individual physical object `"that"` selects*! Comparing normal vision against **Blindsight** (`patients discriminating targets unconsciously without rational demonstrative use`) proves conscious visual attention—directly embracing physical objects—grounds demonstrative reference **before** descriptive concepts operate.\n\n**2. Langsam’s Intuitive Epistemic Critique (`2017, pp. 106–122`):** **Harold Langsam** extends this critique directly against **Intentionalism (`Siegel/Byrne`)**: because standard Content theorists affirm the **Common Kind Assumption** (`exact same conscious state achievable via empty-vat brain stimulation!`), real external lemons contribute **zero constitutive reality** inside veridical phenomenology (`re-opening skeptical distance between internal appearance and physical truth`)!\n\n**3. Reconciling Neuroscience via Disjunctivism:** Rather than denying retinal/cortical biology, **Disjunctivists (`Campbell & Langsam`)** cleanly decouple **local neural enabling mechanisms** (`proximate causes`) from **constitutive mental architecture** (`which requires real objects!` ): identical `V1/V4` electrical patterns generate genuine **world-involving seeing** when unimpeded, yet drop to mere **subjectively indistinguishable hallucination (`Negative Disjunctivism`)** inside dark vats.',
        simpleAnswerHi:
          'सभी Common-Kind मॉडलों के खिलाफ **John Campbell (`2002`)** तर्क देते हैं कि `"वह लाल कप"` जैसा सीधा संकेतात्मक विचार बनाने के लिए **Knowledge of Reference** चाहिए, जो **Blindsight** जैसी अचेत सटीकता या अंदरूनी Content से नहीं बल्कि खुद असली कप के साथ तीन-पक्षीय सचेत **Acquaintance** से ही मिलता है। **Harold Langsam (`2017`)** इसे और आगे बढ़ाते हैं कि Sense-Data के साथ-साथ **Intentionalism** भी चेतना को `vat`-में-दोहराए-जाने लायक अंदरूनी चीज़ बनाकर बाहरी दुनिया से हमारा सीधा जुड़ाव (`Openness`) छीन लेता है। न्यूरोसाइंस के टकराव से बचने के लिए दोनों **Causal Enabling** (दिमाग का स्थानीय काम जो दृष्टि को संभव बनाता है) और **Constitutive Mind** (सही देखने में खुद बाहरी वस्तु का शामिल होना) में फर्क करते हैं—जिससे बिना दिमाग की भूमिका नकारे मतिभ्रम से असली दृष्टि को अलग रखा जा सके।',
        examinerNote:
          'Highlight **Campbell’s Blindsight / Reference argument**, **Langsam’s anti-Common-Factor extension**, and clean **Enabling vs. Constitutive** neuroscience guard.',
        sourceAnchor: 'John Campbell (2002); Harold Langsam (2017), pp. 106–122',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish the **three criteria for the Perception/Cognition boundary (`Nes, Sundberg & Watzl 2021`)**, clarifying why **Spatial Attention Shifts** do **not** establish **Cognitive Penetrability** (`Firestone & Scholl`).',
        questionHi:
          '**Perception/Cognition सीमा के तीन मापदंडों (`Nes, Sundberg & Watzl 2021`)** में फर्क कीजिए, और साफ कीजिए कि **Spatial Attention Shifts** **Cognitive Penetrability** (`Firestone & Scholl`) को साबित क्यों **नहीं** करते।',
        keyTermsToInclude: [
          'Informational Encapsulation / Penetrability',
          'Iconic / Analog vs. Propositional Format',
          'Stimulus-Dependence',
          'Müller-Lyer Impenetrability',
          'Fixed-Stimulus Control vs. Spatial Attention Shift',
        ],
        answerOutline: [
          'Summarize the **3 structural dimensions (`Nes, Sundberg & Watzl 2021, pp. 165–195`)**: **(1) Encapsulation**, **(2) Iconic Analog vs. Propositional Format**, **(3) Immediate Causal Stimulus-Dependence**.',
          'Define strict **Cognitive Penetrability** (`top-down beliefs/desires changing perceptual processing directly *with sensory stimulation fixed*`), contrasting stubborn **Müller-Lyer persistence**.',
          'Explain **Firestone & Scholl’s Attention Control**: shifting eye-gaze or spatial attention merely feeds **different retinal input**—failing to penetrate early perceptual encapsulation!',
        ],
        modelAnswer:
          'In *"The Perception/Cognition Distinction"* (`Inquiry 2021, pp. 165–195`), **Anders Nes, Kristoffer Sundberg, and Sebastian Watzl** organize the debate over where *seeing* ends and *thinking* begins around **three core markers**:\n1. **Informational Encapsulation:** Early sensory modules (`Fodor`) run autonomously against global beliefs (`thus **Müller-Lyer** lines still visually look unequal after ruler measurement proves equality!`).\n2. **Representational Format:** Perception uses **Iconic/Analog** spatial representations (`mapping continuous geometry directly without logical quantifiers`) whereas Cognition uses **Propositional** conceptual structures.\n3. **Stimulus-Dependence:** Perception tracks present immediate physical causal transducers continuously, unlike uncoupled thought about yesterday or fiction.\n\nCrucially, modularists (**Firestone & Scholl**) warn researchers against confusing **Spatial Attention Shifts** with **Cognitive Penetrability**: if knowing `"A snake sits left!"` snaps your eyes leftward onto green scales, your belief merely **changed which photons struck your retina (`peripheral input selection`)**! Genuine Cognitive Penetrability requires **top-down expectations directly altering conscious sensory appearances while retinal stimulation and spatial attention remain strictly constant**.',
        simpleAnswerHi:
          '**Nes, Sundberg और Watzl (`2021, pp. 165–195`)** देखने और सोचने की सीमा पर तीन मुख्य कसौटियाँ रखते हैं: **(1) Informational Encapsulation** (`Fodor`: शुरुआती इंद्रिय-तंत्र हमारे विश्वासों से अप्रभावित रहता है, जैसे सच जानकर भी Müller-Lyer रेखाएँ छोटी-बड़ी दिखती हैं), **(2) Iconic vs. Propositional Format** (`तस्वीर की तरह निरंतर स्थानिक नक्शा बनाम वाक्यात्मक विचार`), और **(3) Stimulus-Dependence** (`मौजूदा बाहरी उत्तेजना से सीधे बंधे रहना`)। इस बहस में **Firestone & Scholl** साफ चेतावनी देते हैं कि किसी आवाज पर मुड़कर देखने या **Spatial Attention** बदलने से जो अनुभव बदलता है वह **Cognitive Penetrability** नहीं है—क्योंकि असली Penetrability तभी मानी जाती है जब **आँखों पर पड़ने वाली रोशनी और ध्यान दोनों को स्थिर रखकर** भी विश्वास हमारे देखने को भीतर से बदल दें।',
        examinerNote:
          'Verify accurate naming of **all 3 criteria** and sharp exclusion of **attention/input shifts**.',
        sourceAnchor: 'Nes, Sundberg & Watzl (2021), pp. 165–195',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Unit 4 (`Nes, Sundberg & Watzl 2021`; `Casey O’Callaghan 2017`)** across the complete **DSE 12 (*Philosophy of Perception*)** curriculum—evaluating how **Multimodal Coordination (`McGurk / Flavor`)** and **The Perception/Cognition Border (`Penetrability / Predictive Processing`)** reshape the debate among **Sense-Data (`Snowdon`), Content View (`Siegel / Byrne`), Adverbialism (`Fish`), and Naïve Realism (`Campbell / Langsam`)**.',
        questionHi:
          'पूरे **DSE 12 (*Philosophy of Perception*)** पाठ्यक्रम के आर-पार **Unit 4 (`Nes, Sundberg & Watzl 2021`; `Casey O’Callaghan 2017`)** का आलोचनात्मक समन्वय कीजिए—मूल्यांकन करते हुए कि **Multimodal Coordination (`McGurk / Flavor`)** और **Perception/Cognition सीमा (`Penetrability / Predictive Processing`)** **Sense-Data (`Snowdon`), Content View (`Siegel / Byrne`), Adverbialism (`Fish`) और Naïve Realism (`Campbell / Langsam`)** के बीच की बहस को कैसे बदल देते हैं।',
        keyTermsToInclude: [
          'Multimodal Enhancement & Bayesian Cue Integration (O’Callaghan 2017)',
          'McGurk Effect, Ventriloquist Effect & Flavor Perception',
          'Informational Encapsulation vs. Iconic Format & Stimulus-Dependence',
          'Firestone & Scholl Attention/Judgment Controls',
          'Sub-personal Predictive Machinery vs. Naïve Realist Openness',
          'Unified Synthesis of Units 1–4',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 4’s** empirical-cognitive challenge to classic armchair perception theories (`expanding single-eye static snapshots into embedded cognitive–multisensory interaction`).',
          '**Part 1 — O’Callaghan’s Multimodal Revolution (`2017, pp. 109–120`)**: Present **Enhancement Through Coordination** (`Bayesian noise-reduction, speech comprehension in noisy spaces, flavor binding`); refute `"contamination"` misreadings of **McGurk** and **Ventriloquist** illusions; show why Multimodal unity destroys unimodal **Sense-Data** (`Snowdon`) and **Simple Adverbialism** (`Fish Ch. 4`).',
          '**Part 2 — Border Disputes (`Nes, Sundberg & Watzl 2021`)**: Evaluate **Encapsulation (`Penetrability` vs. `Firestone–Scholl` judgment/attention guards)**, **Iconic vs. Propositional Format**, and **Stimulus-Dependence** alongside **Siegel’s (`2010`) Rich Content (`Pine-Tree` boundary puzzle!)**.',
          '**Part 3 — Impact on Content View (`Byrne/Siegel`) vs. Naïve Realism (`Campbell/Langsam`)**: Assess how **Predictive Processing & Cognitive Penetration** challenge innocent epistemic Naïve Realism (`hijacked perception`) while evaluating **Naïve Realists’ `"Sub-personal Enabling"`** reply vs. **Representationalism’s natural fit**.',
          '**Conclusion**: Formulate a balanced embodied–multimodal architecture honoring **Openness**, **Structured Accuracy**, and **Empirical Cognitive Discipline**.',
        ],
        modelAnswer:
          '**1. Bringing Armchair Perception Into Cognitive Neuroscience (`Units 1–4`):** Classic philosophy of perception (`Units 1–3`) often idealized perception as a passive, solitary eye snapping static RGB images of cups (`allowing easy comparison against private Sense-Data, monochromatic Adverbial modes, or frozen pictorial Content`). **Unit 4** shatters that artificial isolation twice: **Casey O’Callaghan (`2017`)** replaces five sealed sensory silos with dynamic **Multimodal Coordination**, while **Nes, Sundberg, and Watzl (`2021`)** interrogate the fragile boundary dividing **Perception from Cognition**.\n\n**2. O’Callaghan’s Multimodal Enhancement & Impact on Units 2–3 (`2017, pp. 109–120`):** In *"Enhancement Through Coordination,"* **O’Callaghan** proves normal seeing, hearing, and touching operate constitutively interlinked. Watching moving lips inside loud restaurants slashes phonetic ambiguity (**Audiovisual Speech**); eating crisp mint apples merges tongue receptors, retronasal aroma, and ear-crunch into unified **Flavor**; **Bayesian cue weighting (`Ernst & Banks`)** fuses eye and finger variances below either lone organ’s error floor! Skeptics citing **The McGurk Effect** (`visual /ga/ + audio /ba/ perceived as /da/`) or **Ventriloquist Effect** as `"inter-sense interference"` miss ecological design: those rigged studio mismatches expose heuristics evolved specifically to enhance accuracy in real unified physical scenes!\n\nWatch what **Multimodality** does instantly to **Units 2–3**: **Classical Sense-Datum Theory (`Snowdon 2015`)** and **Simple Adverbialism (`Fish 2021, Ch. 4`)** already crumbled internally (`Speckled Hen indeterminacy; Jackson’s Many-Property binding failure`), yet Multimodality strikes a lethal *empirical* blow—how could isolated `"eyeball sense-data"` or `"redly"` adverbs generate a cross-modal audiovisual **`/da/`** phoneme (`demanding unified **Multimodal Representational Content (`Siegel/Byrne`)** OR **Multi-Sensory Worldly Event Acquaintance (`O’Callaghan/Campbell`)**`)?!\n\n**3. Auditing the Perception / Cognition Border (`Nes, Sundberg & Watzl 2021, pp. 165–195`):** Meanwhile, **Nes, Sundberg, and Watzl** connect directly back to **Susanna Siegel’s (`2010`) Rich Pine-Tree Content View**: *does learned cognitive knowledge (`"bananas are yellow"`, `"pine trees"`, `"social threat"`) penetrate inside conscious perception itself?!* **Fodorian Modularists (`Firestone & Scholl`)** defend **Informational Encapsulation**, showing countless `"Penetrability"` studies vanish once **post-perceptual judgment bias and spatial attention/eye-gaze shifts** get controlled—while **Müller-Lyer** stubbornly defies ruler beliefs! Crucially, Nes et al. demonstrate that *even if* **Bayesian Predictive Coding** relaxes strict Encapsulation somewhat, **Iconic / Analog Representational Format** (`continuous spatial mapping lacking logical syntax`) and **Immediate Causal Stimulus-Dependence** continue anchoring **Perception** sharply apart from free-roaming propositional **Cognition**.\n\n**4. The Grand Unit 4 Reckoning: Content View (`Unit 2`) vs. Naïve Realism (`Unit 3`):** Here Unit 4 tilts the **Representationalism (`Byrne/Siegel`) vs. Naïve Realism (`Campbell/Langsam`)** debate intriguingly in both directions:\n- **Challenge to Naïve Realism:** If top-down cognitive expectations or biased emotional priors (`Penetrability`) silently alter phenomenal sight *prior* to conscious reflection (`Siegel’s "Epistemic Hijacking"`), **Harold Langsam’s (`2017`)** promise of pristine, unmediated **Direct Epistemic Openness** loses naive innocence (`requiring empirical critical auditing!`). Likewise, **Predictive Processing** pictures brains computing top-down hypotheses—sounding naturally **Representational (`Common Kind`)**!\n- **Naïve Realism’s Durable Reply:** Following **John Campbell (`2002`)**, **Naïve Realists** counter deftly that cross-modal Bayesian loops and top-down priors remain **sub-personal computational enabling mechanisms** helping the whole conscious organism track and enter genuine **three-place Acquaintance with multimodal real-world events** (`"that noisy bouncing crash"`), preserving **Knowledge of Reference** without inventing internal VR screens!\n\n**5. Unified Verdict:** Synthesizing all four units of **DSE 12** dismantles atomistic **Sense-Data** (`Unit 2`) and pure **Adverbialism** (`Unit 3`), elevating an embodied, empirically informed rivalry between **Structured Multimodal Content (`Siegel / Byrne / O’Callaghan`)** and **Modally-Enabled Relational Disjunctivism (`Campbell / Langsam`)**—both disciplined by **Format and Stimulus boundaries (`Nes et al. 2021`)**.',
        simpleAnswerHi:
          'Units 1–3 अक्सर देखने को किसी एक अकेली आँख द्वारा स्थिर तस्वीर खींचने जैसा मानकर चलते थे, जिसे **Unit 4** पूरी तरह बदल देता है। पहले हिस्से में **Casey O’Callaghan (`2017`)** दिखाते हैं कि अलग इंद्रियाँ (**McGurk**, **Flavor**) आपस में मिलकर (`Bayesian Cue Combination`) अनुभव की सटीकता बढ़ाती हैं और भाषण जैसे बहु-इंद्रिय गुण पकड़ती हैं—जो अलग-अलग निजी **Sense-Data** बक्सों और सरल **Adverbialism** के लिए भारी पड़ता है (जबकि Multimodal **Content** और शारीरिक **Relationalism** इसे बेहतर झेलते हैं)। दूसरे हिस्से में **Nes, Sundberg & Watzl (`2021`)** दिखाते हैं कि अगर **Predictive Processing** या **Cognitive Penetrability** से Encapsulation थोड़ा झुके भी (`Firestone–Scholl` की सख्त जाँच के बाद), तो **Iconic Format** और **Stimulus-Dependence** फिर भी Perception को Cognition से अलग रखते हैं—साथ ही यह **Siegel** के Rich Content को बल देता है और **Naïve Realism** को चेतावनी देता है कि छिपे हुए पूर्वाग्रह सीधे "निष्कलंक दिखने" पर सवाल उठा सकते हैं। अंत में एक संतुलित दृष्टिकोण वही है जो इंद्रियों की **Openness**, **Multimodal सटीकता** और **Iconic-Stimulus सीमा** तीनों का सम्मान करे।',
        examinerNote:
          'First-class 20-mark scripts systematically trace **how Unit 4 (`Multimodality + Penetrability/Formats`) impacts ALL FOUR theories from Units 1–3**, balancing **Siegel/Byrne Representational gains** fairly against **Campbell/Langsam Enabling replies**.',
        sourceAnchor: 'Full DSE 12 Synthesis: Crane & French, Fish, Snowdon, Siegel, Byrne, Campbell, Langsam, Nes et al., O’Callaghan',
      },
    ],
  },
};

export default suite;
