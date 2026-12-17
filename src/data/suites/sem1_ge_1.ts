import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_ge_1',
  code: 'GE 1',
  semester: 1,
  title: 'Introduction to Cognitive Science',
  guideWords: 'COMPUTATION — LANGUAGE — EMBODIMENT',
  orientation: {
    simpleOverview:
      'Right now, as you read these words, silent electrical sparks in your brain turn black shapes on a screen into meaning, memories, and feelings. How does a physical brain—or a clever computer—actually think? This course explores cognitive science, the interdisciplinary study of the mind, through four big philosophical questions. First, we ask whether thinking is just running software, comparing Alan Turing’s test for machine intelligence with John Searle’s famous warning that manipulating symbols is not understanding. Next, we ask whether language comes pre-wired in newborns, shapes how we see colors, and builds concepts from sensory snapshots. Third, we turn to phenomenology—the study of lived experience—to see why robots stumble when they try to navigate real rooms by textbook rules alone. Finally, we ask whether the mind stops inside your skull or extends through your whole moving body.',
    simpleOverviewHi:
      'ठीक इसी वक्त, जब आप ये शब्द पढ़ रहे हैं, आपके दिमाग में शांत बिजली की चिंगारियां स्क्रीन के काले निशानों को मतलब, यादों और भावनाओं में बदल रही हैं। आखिर एक भौतिक दिमाग — या कोई चालाक कंप्यूटर — सचमुच कैसे सोचता है? ’Introduction to Cognitive Science’ मन के इस interdisciplinary अध्ययन को चार बड़े दार्शनिक सवालों के ज़रिए खोलता है। पहले हम पूछते हैं कि क्या सोचना सिर्फ software चलाना है, जहाँ Alan Turing की मशीन-बुद्धि की परीक्षा और John Searle की यह चेतावनी आमने-सामने आती है कि प्रतीकों को घुमाना समझना नहीं होता। आगे हम जांचते हैं कि क्या भाषा नवजात शिशु के दिमाग में पहले से फिट आती है, रंगों को पहचानने पर असर डालती है, और इंद्रियों के अनुभव से विचार बनाती है। तीसरे हिस्से में हम phenomenology — यानी जिए हुए अनुभव — से समझते हैं कि रोबोट किताबी नियमों से असली कमरों में क्यों लड़खड़ाते हैं, और अंत में पूछते हैं कि क्या मन खोपड़ी के अंदर बंद है या पूरे चलते-फिरते शरीर में फैला है।',
    whatIsIt:
      '**Introduction to Cognitive Science (`DU GE 1 / CBCS PHIL 222`)** traces the evolution of cognitive architecture from classical **computational functionalism (`Turing 1950`, `Searle 1980`, `Andrew Brook 2009`)**, through foundational **battles over innate vs. usage-based language and concepts (`Chomsky 1993`, `Kay & Kempton 1984`, `Ibbotson & Tomasello 2016`, `Prinz 2002`)**, to **phenomenological and embodied revolutions (`Dreyfus 1999`, `Hooijmans & Keijzer 2007`, `Kiverstein 2012`, `Mark Johnson 1999`)**. Combining philosophy of mind, linguistics, AI robotics, and phenomenology, GE 1 asks how minds generate meaning inside biological bodies.',
    whyItMatters:
      'Modern AI chatbots and humanoid robots sharpen four fundamental mysteries explored across GE 1: *(1)* If an AI passes the **Turing Test**, does formal symbol-shuffling create genuine conscious understanding—or is it trapped inside **Searle’s Chinese Room** (`syntax without semantics`)? *(2)* Is human language driven by an innate **Chomskyan Universal Grammar**, culturally molded by **Sapir–Whorf linguistic habits**, built interactively via **Tomasello’s usage-based cognition**, or anchored in **Jesse Prinz’s perceptual proxytypes**? *(3)* Why did brittle symbolic **GOFAI rules** break down in real-world robotics, validating **Dreyfus’s Heideggerian phenomenology** and **biological sensorimotor grounding (`Hooijmans & Keijzer 2007`)**? *(4)* Is embodiment merely a causal hardware add-on, or does **bodily metaphor and radical enactivism (`Johnson 1999`, `Kiverstein 2012`)** literally constitute human rationality itself?',
    unitArc:
      '**Unit 1 (*Philosophy and Cognition*)** defines philosophy *in* vs. *of* cognitive science (**Andrew Brook 2009**) alongside the landmark AI debate uniting **Alan Turing’s (1950)** *Imitation Game* against **John Searle’s (1980)** *Chinese Room*. **Unit 2 (*Language and Mind*)** stages a four-cornered clash uniting **Noam Chomsky’s (1993)** *innate Universal Grammar*, **Kay & Kempton’s (1984)** experimental *Sapir–Whorf color boundaries*, **Ibbotson & Tomasello’s (2016)** *usage-based linguistic challenge*, and **Jesse Prinz’s (2002)** *neo-empiricist concept proxytypes*. **Unit 3 (*Phenomenology: Grounding & Representation*)** turns from formal logic to **Hubert Dreyfus (1999)** (*Heidegger/Merleau-Ponty skilled coping vs. Husserl/GOFAI*) and **Hooijmans & Keijzer (2007)** (*biological robotics grounding vs. disembodied Fregean AI*). **Unit 4 (*Embodiment*)** maps **Julian Kiverstein’s (2012)** spectrum (`Conservative vs. Radical Enactive Embodiment`) and **Mark Johnson’s (1999)** *bodily image schemas* shaping abstract thought.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Paradigms: Classical AI, Linguistics & Embodied Mind',
        competency:
          'Distinguish **Philosophy *in* vs. *of* Cognitive Science** (`Brook 2009`), explain the **Turing Test** and **Searle’s Chinese Room**, define **Poverty of the Stimulus (`Chomsky`)** vs. **Sapir–Whorf relativity (`Kay & Kempton`)**, and grasp **GOFAI representation** vs. **embodied coping**.',
        diagnosticCheck:
          'Can you summarize in plain words what **Searle’s Chinese Room** shows about **"syntax by itself vs. semantic understanding"**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Empirical Challenges & Counter-Architecture',
        competency:
          'Trace **Ibbotson & Tomasello’s (2016)** usage-based alternative to innate UG, **Prinz’s (2002)** perceptual *proxytypes* against pure amodal Fodorian symbols, **Kay & Kempton’s** name-strategy color experiment (`English vs. Tarahumara`), and **Johnson’s (1999)** bodily *image schemas*.',
        diagnosticCheck:
          'How did **Kay & Kempton (1984)** prove English color vocabulary affects similarity judgment across the green–blue boundary—and how did adding explicit color-name labels vanish that gap?!',
      },
      {
        tier: 'Advanced',
        focus: 'Phenomenological Critique, Biological Grounding & 4E Debates',
        competency:
          'Evaluate **Dreyfus’s (1999)** assault on both Cartesian–Husserlian and logical-atomist AI (`Heideggerian background coping`), **Hooijmans & Keijzer’s (2007)** distinction between *Fregean truth-conditions* and *metabolic robotic grounding*, and **Kiverstein’s (2012)** split separating **conservative/body-bounded** vs. **radical/enactive–extended** embodiment.',
        diagnosticCheck:
          'Why does **Dreyfus (1999)** argue **Husserl’s intentionality** still shares crucial mistakes with modern formal AI (`unlike Heidegger/Merleau-Ponty`)?',
      },
      {
        tier: 'Expert',
        focus: 'Primary-Text Nuances & M.A./GE Exam Traps',
        competency:
          'Hold sharp distinctions cleanly: **Turing (1950) does NOT claim machines possess biological brains—he replaces vague `"can machines think?"` with operational behavioral competence (`Imitation Game`)**; **Prinz (2002) rejects crude Lockean picture-theories via dynamic multi-modal `proxytypes`**; **Kiverstein (2012) separates conservative embodiment (`Clark/Goldman` keeping inner brain computations central) from radical enactivism (`Noë/Thompson` locating cognition across organism–world loops)**.',
        diagnosticCheck:
          'Can you catch why equating **Strong AI (`computing = literal understanding`)** with **Weak AI (`useful simulation tool`)** completely misses **Searle’s (1980)** actual concession?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: PHILOSOPHY AND COGNITION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Philosophy and Cognition',
      whatThisUnitCovers:
        'Maps the foundational philosophical role inside interdisciplinary cognitive science and stages the classic AI–understanding debate via **Andrew Brook (2009)** (*Topics in Cognitive Science* 1(2): 216–230), **Alan Turing (1950)** (*"Computing Machinery and Intelligence"*, *Mind* 59: 433–460), and **John R. Searle (1980)** (*"Minds, Brains, and Programs"*, *BBS* 3: 417–424).',
      simpleIntro:
        'If you chat online with an AI and cannot tell whether it is a human or a machine, does that prove the machine truly thinks? Or is it only faking understanding very well? This unit introduces the partnership between philosophy and cognitive science. We look at how philosophers both help scientists design theories inside the field and step back to test its foundations. Through Alan Turing’s Imitation Game and John Searle’s Chinese Room thought experiment, we test whether following clever rules on paper can ever equal genuinely understanding what you mean.',
      simpleIntroHi:
        'अगर आप ऑनलाइन किसी AI से चैट करें और यह न पहचान पाएं कि सामने इंसान है या मशीन, तो क्या यह साबित करता है कि मशीन सचमुच सोचती है? या वह सिर्फ समझने की बहुत बढ़िया नकल कर रही है? यह unit दर्शनशास्त्र और cognitive science की साझेदारी से परिचय कराती है। हम देखते हैं कि दार्शनिक वैज्ञानिकों के साथ मिलकर सिद्धांत गढ़ने और उनकी बुनियाद की जांच करने दोनों का काम कैसे करते हैं। Alan Turing के Imitation Game और John Searle के Chinese Room विचार-प्रयोग से हम परखते हैं कि कागज़ पर चालाक नियम लागू करना कभी असली अर्थ समझने के बराबर हो सकता है या नहीं।',
      readingGuides: [],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Philosophy IN Cognitive Science vs. Philosophy OF Cognitive Science (Brook 2009)',
          tier: 'Basic',
          simpleBasicsHi:
            '2009 के अपने लेख में Andrew Brook समझाते हैं कि cognitive science के भीतर दर्शनशास्त्र दो बिल्कुल अलग भूमिकाएं निभाता है। जब वैज्ञानिक ’mental representations’ या ’innate concepts’ पर प्रयोग बनाते हैं, तो Philosophy IN Cognitive Science (जैसे Fodor, Dennett, Chalmers) सीधे वैचारिक मॉडल तैयार करने में हाथ बंटाती है; वहीं Philosophy OF Cognitive Science बाहर खड़े होकर जांचती है कि विज्ञान के तरीके और व्याख्याएं खुद कितनी तर्कसंगत हैं।',
          simpleDeepHi:
            'Brook (2009, pp. 216–230) ऐतिहासिक मोड़ याद दिलाते हैं कि हालांकि 19वीं सदी में psychology दर्शन से अलग हुई थी, लेकिन 1950 के दशक की Cognitive Revolution (Chomsky, Putnam, Fodor, Turing) ने दर्शन को सीधे मन-विज्ञान के केंद्र में वापस ला दिया। दोनों के काम का फर्क साफ है: Philosophy IN CogSci पहली पंक्ति की सिद्धांत-निर्माण प्रक्रिया है, जबकि Philosophy OF CogSci उस विज्ञान की पद्धति और सीमाओं का meta-scientific ऑडिट करती है।',
          layer1_whatIsIt:
            'In *"Introduction: Philosophy in and Philosophy of Cognitive Science"* (*Topics in Cognitive Science*, 2009), **Andrew Brook** clarifies why philosophy sits at the very heart of cognitive science across **two distinct modes**: **(1) Philosophy *IN* Cognitive Science** uses conceptual analysis, thought experiments, and model-building directly to answer empirical psychological puzzles (`consciousness, representation, inference`); **(2) Philosophy *OF* Cognitive Science** acts as meta-science scrutinizing methods, reductionism, and conceptual consistency across psychology, neuroscience, linguistics, and AI.',
          layer2_whyItMattersAndAnalogy:
            'Think of how theoretical physics partners with philosophy of physics! When cognitive scientists design experiments on "mental representations" or "innate concepts," philosophers working **IN cognitive science (`like Fodor, Dennett, Chalmers`)** actively help build hypotheses right alongside neuroscientists inside lab meetings; meanwhile philosophers acting **OF cognitive science** step back like architects auditing the blueprint—asking *"Wait: when you say neurons ‘encode’ symbols or ‘compute’, aren’t you sliding covertly between metaphors and physical electricity?!"*',
          layer3_deepMechanism:
            'Master **Brook’s (`2009, pp. 216–230`)** key structural map:\n**(1) Historical Twin Genesis:** While empirical psychology broke away from 19th-century speculative philosophy, the **1950s Cognitive Revolution** brought philosophy straight back inside (`Chomsky, Putnam, Fodor, Turing`) by framing mind as **computational information processing**—allowing philosophy to pose rigorous testable architectural claims.\n**(2) Four Core Tasks of Philosophy *IN* Cognitive Science:** Conceptual architecture (`functionalism, modularity`), non-empirical bridge principles (`relating sub-personal computation to personal belief`), tackling "Hard Problems" (`qualia, intentionality`), and unifying splintered empirical sub-disciplines.\n**(3) Core Task of Philosophy *OF* Cognitive Science:** Auditing explanation standards (`mechanism vs. computation, folk psychology vs. eliminative neuroscience, mereological fallacy checking`).',
          layer4_dialecticalObjections:
            'Radically empirical neuroscientists sometimes grumble: *"Once neuroimaging scans every synapse cleanly, won’t armchair philosophy retire cleanly like alchemy?"* **Brook (2009)** responds cleanly: **empirical fMRI flashes never define what "representation," "belief," or "conscious agency" mean conceptually**—sloppy conceptual categories generate sloppy expensive lab designs (`philosophy in cognitive science saves scientists from testing confused questions!`).',
          layer5_expertFrontierAndTrap:
            '**Precision Distinction (`Brook 2009`):** Always keep **`Philosophy IN`** (`doing first-order cognitive architecture/theorizing alongside psychologists`) sharply distinct from **`Philosophy OF`** (`second-order epistemological/methodological audit of how cognitive science explains things`)!',
          primarySource: 'Andrew Brook (2009), "Introduction: Philosophy in and Philosophy of Cognitive Science," Topics in Cognitive Science 1(2): 216–230',
          recallAnchor: '**Brook (2009):** **Philosophy *IN* CogSci** = first-order conceptual modeling of mind; **Philosophy *OF* CogSci** = meta-scientific audit of explanatory/computational methods.',
        },
        {
          id: 'u1_c2',
          name: 'Alan Turing (1950): The Imitation Game & Anticipating AI Objections',
          tier: 'Intermediate',
          simpleBasicsHi:
            '1950 के अपने मशहूर paper ’Computing Machinery and Intelligence’ में Alan M. Turing इस उलझे हुए सवाल को छोड़ देते हैं कि ’क्या मशीनें सोच सकती हैं?’, और उसकी जगह एक व्यावहारिक परीक्षा रखते हैं — The Imitation Game (Turing Test)। इसे सिर्फ लिखे हुए text-chat तक इसलिए सीमित रखा गया ताकि कोई इंसान धातु के तार या सिलिकॉन देखकर पहले से ही फैसला न सुना दे, बल्कि केवल बातचीत की बुद्धिमत्ता के दम पर मशीन और इंसान में फर्क करने की कोशिश करे।',
          simpleDeepHi:
            'Turing (Mind 1950) न केवल तीन खिलाड़ियों वाले Teletype गेम का ढांचा देते हैं, बल्कि नौ संभावित आपत्तियों का जवाब भी देते हैं। चेतना वाली आपत्ति (कि मशीन खुद को महसूस नहीं करती) पर वे ’other-minds parity’ से कहते हैं कि किसी दूसरे इंसान के अंदर भी हम झांक नहीं सकते; और Lady Lovelace की इस बात पर कि मशीन कुछ नया नहीं करती, वे एक ऐसी ’Child-Machine’ की कल्पना रखते हैं जो अनुभव से खुद सीख सके।',
          layer1_whatIsIt:
            'In *"Computing Machinery and Intelligence"* (*Mind*, 1950), mathematician **Alan M. Turing** famously refuses the ambiguous metaphysical riddle *"Can machines think?"*—replacing it with an operational empirical criterion: **The Imitation Game (`Turing Test`)**, asking whether a discrete digital computer can fool an alert human interrogator via text-only chat into failing to distinguish computer from human respondent reliably over sustained conversation.',
          layer2_whyItMattersAndAnalogy:
            'Why make the test **purely typed text across a wall (`ignoring silicon skin or metal voice`)**? Turing realized people would lazily look at wires and shout *"Not flesh—doesn’t think!"* If you couldn’t tell two remote minds apart purely through witty conversation, sarcasm, chess errors, and poetry comprehension (`blinded to carbon vs. silicon`), clinging solely to squishy biological skulls exposes **carbon chauvinism**!',
          layer3_deepMechanism:
            'Trace Turing’s two core contributions in **Mind 59 (`1950, pp. 433–460`)**:\n**(1) Architecture of the Imitation Game:** Originating from a 3-player parlor game (`interrogator C tries distinguishing hidden human/computer interlocutors via teletype`), separating **intellectual competence** from physical appearance. Note Turing’s famous prediction (`"by ~2000, ~30% confusion over 5 minutes"`—not magic perfection!).\n**(2) Systematic Refutation of Nine Classic Objections (`esp. crucial ones`):**\n  - *Theological ("Only God gives souls"):* God could bestow souls on silicon too.\n  - *Heads-in-the-Sand ("Too dreadful if machines outthink us"):* Emotional fear, not argument.\n  - *Mathematical / Gödelian (`Lucas later`):* Humans make consistent logical errors too; why demand infallibility from computers?\n  - *Consciousness (`Jefferson` — *"feel sonnets"*):* Leads to solipsism (`how do you verify *other humans* feel sonnets except via behavior and dialogue?`)!\n  - *Disabilities / Lady Lovelace’s Objection ("Only does what we program"):* Learning programs surprise creators constantly!',
          layer4_dialecticalObjections:
            'Critics charge Turing’s test collapses into **shallow behaviorism (`equating clever chatbot mimicry with genuine consciousness`)**—if a gigantic lookup table memorizes trillion-word scripts without understanding a single word (`Blockhead / Ned Block`), passing behaviorally doesn’t prove interior mind!',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`Turing 1950`):** **Turing never offers passing the Imitation Game as a *metaphysical definition* reducing thought to typing!** He proposes it explicitly as a **sufficient practical behavioral criterion** (`if an interlocutor passes broadly, denying intelligence looks purely prejudiced`) while keeping open probabilistic **machine learning ("Child Machine")** rather than static fixed lookup tables.',
          primarySource: 'Alan M. Turing (1950), "Computing Machinery and Intelligence," Mind 59: 433–460',
          recallAnchor: '**Turing (1950):** Replaces *"Can machines think?"* with text-only **Imitation Game**; refutes *Consciousness* (via other-minds parity) & *Lady Lovelace* (via **Child-Machine learning**).',
        },
        {
          id: 'u1_c3',
          name: 'John Searle’s Chinese Room Argument & Strong vs. Weak AI (1980)',
          tier: 'Advanced',
          simpleBasicsHi:
            '1980 में John R. Searle Strong AI (कि सही प्रोग्राम वाला कंप्यूटर सचमुच सोचने और समझने वाला मन है) के खिलाफ अपना प्रसिद्ध Chinese Room विचार-प्रयोग लाते हैं। कल्पना कीजिए एक कमरे में बंद अंग्रेज़ी बोलने वाले व्यक्ति को चीनी बिल्कुल नहीं आती, पर उसके पास नियमों की एक मोटी किताब है जो बताती है कि किस चीनी आकृति के बदले कौन-सी आकृति बाहर सरकानी है — बाहर बैठे लोगों को लगता है अंदर कोई चीनी विद्वान बैठा है, ठीक वैसे ही जैसे आज लोग ChatGPT जैसे LLMs को देखकर चौंकते हैं।',
          simpleDeepHi:
            'Searle की दलील तीन कदमों में है: कंप्यूटर प्रोग्राम केवल औपचारिक नियम (Syntax) चलाते हैं, मानव मन में वास्तविक अर्थ और आशय (Semantics / Intentionality) होता है, और सिर्फ Syntax कभी Semantics पैदा नहीं कर सकता। वे तीनों मशहूर जवाबी तर्कों — Systems Reply (किताब याद कर लेने पर भी अर्थ नहीं आता), Robot Reply (कैमरे-हाथ लगाने पर भी अंदर का व्यक्ति अंधे प्रतीक ही मिलाता है) और Brain Simulator (पानी के पाइपों से दिमाग की नकल करने पर भी समझ नहीं जागती) — को खारिज करके सिर्फ Weak AI को उपयोगी मानते हैं।',
          layer1_whatIsIt:
            'In *"Minds, Brains, and Programs"* (*Behavioral and Brain Sciences*, 1980), **John R. Searle** targets **Strong AI** (`the claim that an appropriately programmed computer literally *is* a mind holding real cognitive understanding, distinct from **Weak AI** = merely a handy simulation tool`), unveiling his explosive **Chinese Room thought experiment**: an English monolingual locked inside a room matching unknown Chinese squiggles solely via flawless English rule-books passes a native Turing Test outside—**yet understands ZERO Chinese!**',
          layer2_whyItMattersAndAnalogy:
            'Imagine memorizing an exact recipe book mapping shapes: *"When you receive squiggle-X under the door, look up Table 4 and push out squiggle-Y."* Native speakers outside cheer *"Brilliant Mandarin speaker!"*—just like users marveling at modern **LLMs (`ChatGPT`)**! Yet inside that room, **you don’t know whether `squiggle-X` means `"hamburger"` or `"nuclear launch"`!** Why? Because formal computer programs run purely on **syntax (`uninterpreted symbol manipulation`)**, whereas real human minds possess **semantics (`intentional aboutness` grasping what symbols *mean*)**—and **syntax alone is never sufficient for semantics!**',
          layer3_deepMechanism:
            'Master **Searle’s formal deduction and his battles against 3 classic replies (`BBS 1980, pp. 417–424`)**:\n**(1) Core Deduction:** *(i)* Programs are purely formal/syntactic; *(ii)* Human minds hold genuine semantic content (*intentionality*); *(iii)* **Syntax by itself is neither constitutive of nor sufficient for semantics** (`proven by the Chinese Room inmate holding identical syntax with zero semantics`); ∴ Running any program (`AI`) never produces real understanding by computation alone!\n**(2) Searle’s Replies to Crucial Rebuttals:**\n  - *Systems Reply (`"Wait—not the man, the WHOLE ROOM + RULEBOOK understands Chinese!"`):* **Searle:** Let the man **memorize the entire rulebook inside his head** and walk outside in an open field! Now the man *is* the entire formal system—yet still understands zero Mandarin!\n  - *Robot Reply (`"Hook the room to cameras & robotic arms walking outside!"`):* Causal wires feeding shapes (`binary inputs`) into the identical room still hand the inmate purely uninterpreted symbol codes without genuine internal semantics.\n  - *Brain Simulator Reply (`"Simulate every neuron firing in silicon!"`):* Simulating neural synapses syntactically (`water-pipes opening valves`) still yields simulated digestion—not actual milk digestion (`"nobody thinks a computer hurricane simulation gets anyone wet!"`)!\n**(3) Searle’s Positive Thesis (`Biological Naturalism`):** Minds aren’t mystical immaterial ghosts (`rejects Cartesian dualism!`), yet understanding stems from the **specific causal neurobiological properties of living brains** (`just like biological kidneys filter blood or stomachs digest food`), not abstract software running equally on beer cans!',
          layer4_dialecticalObjections:
            'Computationalists (`Dennett, Hofstadter, Patricia Churchland`) hammer **Searle’s Systems Intuition**: asking *"Does the *neuron* in your cortex understand English?"* proves equally absurd—**single neurons speak zero English either, yet the *overall biological system* understands!** Calling the memorized room-operator’s conscious sub-person ignorant overlooks an emergent sub-system understanding running inside the whole virtual architecture—AND why treat *carbon* neurochemistry uniquely over functional causal roles?!',
          layer5_expertFrontierAndTrap:
            '**Critical Classification Trap (`Strong vs. Weak AI` & `Dualism`):** Never accuse John Searle of being a **Cartesian Substance Dualist** OR claiming computers are useless! Searle **enthusiastically accepts Weak AI** (`computational simulations are awesome scientific tools`) and accepts **physical brains cause consciousness (`Biological Naturalism`)**—his razor target is strictly **Computational Functionalism / Strong AI** (*"mind is software; syntax suffices for semantics"*).',
          primarySource: 'John R. Searle (1980), "Minds, Brains, and Programs," Behavioral and Brain Sciences 3: 417–424',
          recallAnchor: '**Searle (1980):** **Syntax ⇏ Semantics**! Refutes **Systems** (`memorize ledger`), **Robot** (`causal wires`), & **Simulator** (`water-pipes`) → **Weak AI (`yes`) vs. Strong AI (`no`)**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Alan Turing’s Operational Substitution & Other-Minds Argument for Machine Intelligence',
          proponent: 'Alan M. Turing (1950)',
          sourceWork: '"Computing Machinery and Intelligence," Mind 59: 433–460',
          premises: [
            'P1 (Definitional Ambiguity): The everyday question "Can machines think?" rests on hopelessly vague common-usage meanings of "machine" and "think."',
            'P2 (Operational Criterion — Imitation Game): If a digital computer sustains indistinguishable, flexible, responsive typed conversation across domains in a blind Imitation Game over time, refusing to credit intelligence rests strictly on physical prejudice.',
            'P3 (Other-Minds Parity): Against the Consciousness Objection ("machines lack internal feelings"), humans infer conscious thinking inside other *humans* exclusively through linguistic behavior and external responsiveness rather than stepping inside another’s skull.',
          ],
          bridgeRule:
            'Refusing equal intellectual standing to silicon behavior indistinguishable from human linguistic judgment applies an arbitrary double standard absent independent evidence.',
          conclusion:
            'Therefore, learning digital computers capable of passing flexible Imitation Games merit empirical recognition as intelligent thinkers (`bypassing soul/flesh dogma`).',
          classicObjection:
            'Searle’s Chinese Room (`1980`) and Ned Block’s Blockhead show behavioral indistinguishability via formal syntactic rules leaves genuine semantic comprehension completely absent.',
          counterReply:
            'Turing defenders emphasize his proposal of **learning "Child Machines"** (`evolving grounded adaptive weights rather than rigid static lookup-tables`) and warn solipsistic skepticism fails equally against other human brains.',
          simpleSummaryHi:
            'Alan Turing कहते हैं कि ’Can machines think?’ एक अस्पष्ट सवाल है, इसलिए इसकी जगह **Imitation Game** (अंधे टेक्स्ट-चैट में इंसानों जैसा लचीला संवाद) को कसौटी बनाना चाहिए; और *Consciousness Objection* के खिलाफ वे **other-minds parity** देते हैं कि हम दूसरे इंसानों के मन को भी बाहर के व्यवहार से ही मानते हैं। Searle और Ned Block का एतराज है कि सिर्फ नियमों (syntax) से की गई नकल में असली समझ (semantics) नहीं होती, जिस पर Turing के समर्थक उनके **learning ’Child Machines’** के विचार की ओर इशारा करते हैं जो अनुभव से खुद सीखती हैं।',
        },
        {
          id: 'u1_a2',
          title: 'John Searle’s Chinese Room Argument Against Strong AI',
          proponent: 'John R. Searle (1980)',
          sourceWork: '"Minds, Brains, and Programs," Behavioral and Brain Sciences 3: 417–424',
          premises: [
            'P1 (Formal Computational Nature): Any digital computer program is entirely defined purely by formal symbol-manipulation rules (**syntax**).',
            'P2 (Human Intentionality): Real conscious minds possess genuine intentional meaning (**semantics** — understanding what words refer to in the world).',
            'P3 (Chinese Room Counterexample): A monolingual English speaker following faultless formal English rules to manipulate unfamiliar Mandarin characters outside passes the Chinese Turing Test **without understanding a single word of Chinese** (even after memorizing the entire rulebook inside the Systems Reply).',
          ],
          bridgeRule:
            'Syntax alone is neither sufficient for nor constitutive of semantic understanding; real cognition requires intrinsic neurobiological causal powers rather than formal software instantiation.',
          conclusion:
            'Therefore, Strong AI (`"running the right program constitutes genuine understanding"`) is false.',
          classicObjection:
            'The **Systems & Virtual-Mind Replies** argue the conscious English narrator only plays the role of central CPU; comprehension emerges at the higher total system-process level (`just as individual mute neurons generate conscious speakers globally`).',
          counterReply:
            'Searle counters that once the human *memorizes the whole ledger*, there is zero causal pathway inside the system apart from the same syntactic step-following—leaving zero semantic intentionality anywhere inside.',
          simpleSummaryHi:
            'John Searle समझाते हैं कि कंप्यूटर प्रोग्राम सिर्फ **syntax** (आकृतियों को नियमों से मिलाना) पर चलते हैं जबकि असली मन में **semantics** (मतलब की समझ) होती है; अपने **Chinese Room** में एक व्यक्ति बिना चीनी जाने नियम-पुस्तिका से सटीक चीनी उत्तर दे देता है, जिससे साबित होता है कि सिर्फ syntax से समझ नहीं आती और **Strong AI** गलत है। **Systems Reply** कहता है कि व्यक्ति नहीं बल्कि पूरा कमरा चीनी समझता है, पर Searle जवाब देते हैं कि अगर वह व्यक्ति पूरी किताब याद कर ले (खुद पूरा सिस्टम बन जाए) तो भी उसे चीनी का एक शब्द समझ नहीं आएगा।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Philosophy IN vs. Philosophy OF Cognitive Science',
          tradition: 'Methodology of Cognitive Science (Andrew Brook 2009)',
          literalMeaning: 'First-order cognitive modeling versus second-order philosophy of science.',
          technicalMeaning: 'Philosophy IN builds hypotheses directly inside cognitive science (`mind architecture, modularity`); Philosophy OF critically audits explanatory concepts, reduction claims, and lab methods across its member fields.',
          simpleMeaningHi:
            '**Philosophy IN** सीधे cognitive science के भीतर काम करते हुए मन की संरचना पर पहले स्तर के सिद्धांत बनाती है, जबकि **Philosophy OF** दूसरे स्तर पर उसके तरीकों, अवधारणाओं और सीमाओं की जांच करती है। यह बिना विज्ञान के होने वाली **Pure Armchair Speculation** से अलग है।',
          contrastTerm: 'Pure Armchair Speculation',
          sourceAnchor: 'Andrew Brook (2009), Topics in Cognitive Science 1(2): 216–230',
        },
        {
          term: 'Strong AI vs. Weak AI',
          tradition: 'Philosophy of AI (John Searle 1980)',
          literalMeaning: 'Software literally creates mind versus software simulates intelligence usefully.',
          technicalMeaning: 'Weak AI treats computational models strictly as valuable empirical tools simulating mental tasks; Strong AI claims running the right computational program literally *is* a conscious understanding mind.',
          simpleMeaningHi:
            '**Weak AI** कंप्यूटर प्रोग्राम को केवल मन की नकल करके प्रयोग करने का एक उपयोगी औजार मानता है, जबकि **Strong AI** यह दावा करता है कि सही प्रोग्राम चलाने वाला कंप्यूटर सचमुच सोचने और समझने वाला मन *बन जाता* है। इसके उलट Searle का **Biological Naturalism** है।',
          contrastTerm: 'Biological Naturalism (Searle)',
          sourceAnchor: 'Searle (1980), Behavioral and Brain Sciences 3: 417–424',
        },
        {
          term: 'Syntax vs. Semantics (Chinese Room)',
          tradition: 'Philosophy of Language & AI (Searle 1980)',
          literalMeaning: 'Formal rule-guided symbol shuffling versus real referential meaning.',
          technicalMeaning: 'Computers operate syntactically (`manipulating uninterpreted shape patterns`), whereas intentional human cognition possesses semantics (`aboutness` grasping real-world significance); Searle argues syntax alone never produces semantics.',
          simpleMeaningHi:
            '**Syntax** का अर्थ है नियमों के हिसाब से बिना मतलब समझे चिन्हों को इधर-उधर रखना (जैसा कंप्यूटर करता है), जबकि **Semantics** का अर्थ है शब्दों के असली मतलब और बाहरी दुनिया से उनके जुड़ाव को समझना। यह **Turing Computational Functionalism** की बड़ी चुनौती है।',
          contrastTerm: 'Turing Computational Functionalism',
          sourceAnchor: 'Searle (1980), BBS 3: 417–424',
        },
        {
          term: 'The Imitation Game (Turing Test)',
          tradition: 'Foundations of AI (Alan Turing 1950)',
          literalMeaning: 'Blind text-chat benchmark replacing "Can machines think?".',
          technicalMeaning: 'Operational empirical test where an interrogator engages hidden computer and human respondents via text alone; Turing proposes broad linguistic indistinguishability supersedes biological flesh prejudices.',
          simpleMeaningHi:
            'यह एक अंधा (blind) टेक्स्ट-चैट परीक्षण है जो ’क्या मशीनें सोच सकती हैं?’ जैसे अस्पष्ट सवाल की जगह लेता है; इसमें एक प्रश्नकर्ता छुपे हुए इंसान और कंप्यूटर से बात करके पहचानने की कोशिश करता है। यह अंदरूनी एहसास खोजने वाले **Internalist Qualia Criterion** से अलग है।',
          contrastTerm: 'Internalist Qualia Criterion',
          sourceAnchor: 'Turing (1950), Mind 59: 433–460',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: LANGUAGE AND MIND
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Language and Mind',
      whatThisUnitCovers:
        'Explores three towering debates linking language, thought, and conceptual architecture via **Noam Chomsky (1993)** (*innate Universal Grammar*), **Paul Kay & Willett Kempton (1984)** (*experimental Sapir–Whorf linguistic relativity*), **Paul Ibbotson & Michael Tomasello (2016)** (*usage-based rejection of UG*), and **Jesse Prinz (2002)** (*Concept Empiricism & Proxytypes*).',
      simpleIntro:
        'Think about how effortlessly a three-year-old learns to speak, or notice how having two separate words for blue and green might affect how quickly you spot the difference between them. This unit investigates the tug-of-war between language, perception, and concepts. We compare the view that babies are born with a built-in grammar blueprint against newer evidence that children learn language step by step from everyday conversation. We also test whether your native tongue steers what you notice in the world, and whether abstract thoughts are built from real sights, sounds, and feelings.',
      simpleIntroHi:
        'सोचिए कि तीन साल का बच्चा इतनी आसानी से बोलना कैसे सीख जाता है, या नीले और हरे के लिए अलग-अलग शब्द होने से आप दोनों रंगों का फर्क कितनी जल्दी पकड़ते हैं। यह unit भाषा, प्रत्यक्ष अनुभव और विचारों के बीच की खींचतान को जांचती है। हम उस विचार की तुलना करते हैं कि बच्चे जन्म से ही व्याकरण का एक भीतरी ब्लूप्रिंट लेकर पैदा होते हैं, उन नए सबूतों से जो दिखाते हैं कि बच्चे रोज़ की बातचीत के पैटर्न देखकर कदम-दर-कदम भाषा सीखते हैं। हम यह भी परखते हैं कि आपकी मातृभाषा आपके देखने के तरीके को कितना मोड़ती है, और क्या अमूर्त विचार असली दृश्यों, आवाज़ों और एहसासों से बनते हैं।',
      readingGuides: [
        {
          citation: 'Fodor / Chomsky, Kay & Kempton (1984), Ibbotson & Tomasello (2016), Prinz (2002).',
          simpleTakeaway:
            'Together these studies ask three everyday questions about words and thoughts: Do kids speak because of built-in mental rules or by copying patterns they hear? Do language labels nudge how we group colors like green and blue? And when you think of a dog, do you use an abstract dictionary entry or replay sights and sounds you have sensed?',
          deepInsight:
            'This cluster tracks the collapse of classical amodal symbol systems: Ibbotson and Tomasello’s usage-based linguistics challenges Chomskyan Universal Grammar; Kay and Kempton empirically vindicate weak Sapir–Whorf effects at category boundaries; and Prinz’s concept empiricism replaces Fodorian innate Mentalese with modal perceptual proxytypes grounded in sensorimotor memory.',
          simpleTakeawayHi:
            'ये अध्ययन शब्दों और विचारों के बारे में तीन रोज़मर्रा के सवाल पूछते हैं: क्या बच्चे जन्मजात मानसिक नियमों की वजह से बोलते हैं या सुनी हुई चीज़ों के पैटर्न पकड़कर? क्या भाषा के लेबल हरे और नीले जैसे रंगों को बांटने के हमारे तरीके पर असर डालते हैं? और जब आप ’कुत्ते’ के बारे में सोचते हैं, तो क्या आप दिमाग की किसी अमूर्त डिक्शनरी का इस्तेमाल करते हैं या देखे-सुने अनुभवों को दोहराते हैं?',
          deepInsightHi:
            'यह समूह शास्त्रीय amodal symbol systems के पतन को दिखाता है: Ibbotson और Tomasello का usage-based linguistics Chomsky की Universal Grammar को चुनौती देता है; Kay और Kempton श्रेणी की सीमाओं पर कमजोर Sapir–Whorf प्रभाव को प्रयोगों से सिद्ध करते हैं; और Prinz का concept empiricism Fodor की जन्मजात Mentalese की जगह इंद्रिय-मोटर स्मृति में जमे modal perceptual proxytypes को रखता है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Chomsky’s Nativism vs. Ibbotson & Tomasello’s Usage-Based Revolution (1993 / 2016)',
          tier: 'Basic',
          simpleBasicsHi:
            '1993 में Noam Chomsky तर्क देते हैं कि छोटे बच्चे बड़ों की टूटी-फूटी बातें सुनकर भी (Poverty of the Stimulus) इतनी जल्दी अनगिनत सही वाक्य इसलिए बना लेते हैं, क्योंकि उनके दिमाग में जन्म से एक ’Universal Grammar (UG)’ नाम की माइक्रोचिप फिट होती है। लेकिन 2016 में Paul Ibbotson और Michael Tomasello इस विचार को चुनौती देते हुए कहते हैं कि बच्चे किसी जन्मजात ग्रामर से नहीं, बल्कि लोगों के इरादे पढ़कर (Intention-Reading) और भाषा के पैटर्न ढूंढकर (Pattern-Finding) बोलना सीखते हैं।',
          simpleDeepHi:
            'Chomsky (1993) बाहरी सामाजिक भाषा (E-language) के बजाय दिमाग के अंदरूनी व्याकरणिक ज्ञान (I-language) को केंद्र में रखकर जन्मजात UG की वकालत करते हैं। इसके विपरीत Ibbotson & Tomasello (2016) दिखाते हैं कि दुनिया की हज़ारों भाषाओं में इतनी ज़्यादा संरचनात्मक विविधता है कि कोई एक स्थिर UG उन सबको समेट नहीं सकती — बल्कि सामान्य social-cognitive कौशल ही भाषा को जन्म देते हैं।',
          layer1_whatIsIt:
            'In *"On the nature, use, and acquisition of language"* (1993), **Noam Chomsky** argues human language rests on an **innate, genetically hardwired Universal Grammar (`UG` / Language Faculty)**: facing noisy fragmentary adult speech (**Poverty of the Stimulus** / *Plato’s Problem*), toddlers acquire infinite recursive syntax far too fast for behaviorist habit-learning! Nearly twenty-five years later, **Paul Ibbotson & Michael Tomasello (2016)** (*"Language in a New Key"*, *Scientific American*) strike hard from evolutionary developmental psychology—arguing **Universal Grammar (`UG`) has collapsed under empirical scrutiny**, replaced cleanly by **usage-based pattern-finding + shared social intention-reading**!',
          layer2_whyItMattersAndAnalogy:
            'Imagine two engineers debating how smartphones spell sentences: **Chomsky** thinks every baby arrives from the factory holding an invisible **built-in English/Japanese/Hindi Master Grammatical Microchip (`Universal Grammar`)**, needing only tiny environment switches (`Parameters: Verb-First vs. Verb-Last!`) flipped during infancy. **Ibbotson & Tomasello (2016)** counter: *Wait—actual toddlers don’t pop out obeying abstract tree syntax!* Two-year-olds speak in **frozen concrete chunks** (*"More juice!"*, *"Wanna go!"*) built slowly out of **shared pointing, eye-gaze (`joint intention-reading`), statistical chunking, and social communication**, without any mythical `UG` microchip needed!',
          layer3_deepMechanism:
            'Master **both camps’ exact technical arguments**:\n**(A) Chomsky’s Cartesian–Biolinguistic Case (`1993, pp. 513–534`):**\n  - *I-Language vs. E-Language:* Shifts linguistics away from external social conventions (`E-language`) strictly onto internal individual brain states (`I-language`).\n  - *Poverty of the Stimulus (`Plato’s Problem`):* Without explicit negative correction, children spontaneously know subtle structure-dependent rules (`how to turn "The man who is tall is happy" into "Is the man who is tall happy?"` rather than moving the *first* `"is"`!), proving deep **hierarchical syntax + UG parameters**.\n**(B) Ibbotson & Tomasello’s Usage-Based Refutation (`2016, pp. 70–75`):**\n  - *Cross-Linguistic Diversity Explodes UG:* Out of ~7,000 world languages (`many missing neat hierarchical noun/verb splits`), universal recursive templates keep failing empirical cross-checks.\n  - *Two Domain-General Human Capacities Replace UG:* Humans don’t inherit syntactic switches—we inherit **(1) Intention-Reading (`shared joint attention` helping babies decode what speakers *mean* socially)** and **(2) Statistical Pattern-Finding (`distributional analogy creating flexible "construction grammar" templates over time`)**!',
          layer4_dialecticalObjections:
            'Neo-Chomskyans fight back sharply (`2017`): *didn’t Chomsky’s later **Minimalist Program** already strip `UG` down cleanly to basic **Merge (`recursive combination`)**, meaning broad grammatical diversity on the surface (`E-language`) never actually refuted a slender innate core recursion capacity?!* Usage-based theorists reply even simple innate domain-specific `"Merge"` remains redundant when general hierarchical motor/social planning accounts for tool-making and syntax together.',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Ibbotson & Tomasello 2016`):** Don’t say Tomasello treats infants as passive Skinnerian pigeons! Unlike B.F. Skinner’s mindless stimulus–response behaviorism, **Tomasello’s usage-based theory (`cognitive construction grammar`) emphasizes *rich human social intention-reading + pattern abstraction***—far richer than brute reinforcement yet squarely rejecting innate **Universal Grammar (`UG`)**!',
          primarySource: 'Noam Chomsky (1993, pp. 513–534); Paul Ibbotson & Michael Tomasello (2016), Scientific American 315(5): 70–75',
          recallAnchor: '**Chomsky (1993):** `Poverty of Stimulus` + `I-Language` → **Innate UG**. **Ibbotson & Tomasello (2016):** `Cross-linguistic diversity` + `Intention-Reading & Pattern-Finding` refute **UG**.',
        },
        {
          id: 'u2_c2',
          name: 'Kay & Kempton (1984): Testing the Sapir–Whorf Linguistic Relativity Hypothesis',
          tier: 'Intermediate',
          simpleBasicsHi:
            '1984 में Paul Kay और Willett Kempton जांचते हैं कि क्या हमारी भाषा सचमुच हमारे रंग देखने के तरीके को मोड़ती है (Sapir-Whorf Hypothesis)। वे अंग्रेज़ी बोलने वालों (जिनके पास ’green’ और ’blue’ के दो अलग शब्द हैं) की तुलना मेक्सिको की Tarahumara भाषा बोलने वालों से करते हैं (जहाँ दोनों के लिए एक ही शब्द ’siyóname’ है), और दोनों को बराबर दूरी वाले तीन नीले-हरे रंग के कार्ड दिखाकर पूछते हैं कि इनमें सबसे अलग कौन-सा दिखता है।',
          simpleDeepHi:
            'Kay और Kempton (1984) कट्टर भाषाई नियतिवाद (Strong Whorf) को तो खारिज करते हैं, पर कमजोर सापेक्षवाद (Weak Whorf) को सिद्ध करते हैं: पहले प्रयोग में अंग्रेज़ी बोलने वालों ने नामकरण की रणनीति (’Name Strategy’) के कारण ’green’ और ’blue’ की सीमा के आर-पार के फर्क को बढ़ा-चढ़ाकर आंका, जबकि Tarahumara वक्ताओं ने वैसा नहीं किया — और दूसरे प्रयोग में जब नाम लेने की रणनीति रोकी गई, तो अंग्रेज़ी बोलने वालों का वह अतिरिक्त फर्क भी गायब हो गया!',
          layer1_whatIsIt:
            'In *"What is the Sapir-Whorf Hypothesis?"* (*American Anthropologist*, 1984), cognitive anthropologists **Paul Kay and Willett Kempton** test whether natural vocabulary actively bends non-linguistic perception—comparing **English** (`separating "green" and "blue" strictly`) against **Tarahumara** (`indigenous Uto-Aztecan Mexican language possessing one single basic umbrella word *siyóname* covering both green and blue!`). They uncover a subtle, verifiable **Moderate Whorfian Effect**: language reshapes perceptual judgment via **"The Name Strategy"—and vanishes the moment verbal naming tricks are blocked!**',
          layer2_whyItMattersAndAnalogy:
            'Look at three blue-green paint chips (`A` clear green, `B` blue-green right on the borderline, `C` clear blue) spaced at **equal physical wavelength steps (`equal perceptual distance`)**. When asked *"Which chip looks most different—A or C?"*, **Tarahumara speakers** score purely by real physical distance (`close to 50/50`), whereas **English speakers** dramatically exaggerate differences across the `"green / blue"` border! Why? Because unconsciously English minds lean on **"The Name Strategy"**: *"Wait—chips A and B are both `green`, whereas C is `blue`, so C must look completely different!"* Remarkably, when Experiment 2 verbally forces English speakers to recognize B as *both* greenish *and* bluish (`blocking categorical lexical naming!`), **that exaggerated perceptual gap disappears instantly!**',
          layer3_deepMechanism:
            'Unpack the **experimental sophistication of Kay & Kempton (`1984, pp. 65–79`)**:\n**(1) Rejecting Extreme Linguistic Determinism (`Strong Whorf`):** After Berlin & Kay (1969) proved universal physiological color foci (`English speakers still *see* identical wavelength steps across eyes!`), crude "language locks you inside an opaque prison" determinism collapsed.\n**(2) Proving Moderate Whorfianism (`Experiment 1`):** Testing equally separated Munsell triples (`A–B–C`) spanning the English `green–blue` boundary (`where Tarahumara uses unified *siyóname*`), English speakers overwhelmingly pushed `greenish B` perceptually away from `bluish C` purely via **lexical boundary bias** (**Name Strategy**), while Tarahumara judges stayed strictly faithful to physical color spacing!\n**(3) Controlling Cognitive Strategy (`Experiment 2`):** Instructing English subjects carefully so `"you can say chip B looks greener than C and bluer than A"` **neutralized the Name Strategy entirely**, restoring **Tarahumara-like uniform physical accuracy**—proving language biases *categorical judgment strategies* softly, **not** irreversible retinal blindness!',
          layer4_dialecticalObjections:
            'Neo-Whorfians (`Lera Boroditsky, Terry Regier`) later pushed back via neuroimaging and **split visual-field tests (`Right Visual Field → Left Hemisphere language center!`)**: showing lexical color biases fire automatically in milliseconds inside the **right visual field** (`wired to linguistic left brain`) *even before conscious strategy kicks in*—suggesting linguistic relativity penetrates slightly deeper into rapid perception than Kay & Kempton’s quiet strategy model assumed!',
          layer5_expertFrontierAndTrap:
            '**Methodological Trap (`Kay & Kempton 1984`):** Never summarize Kay & Kempton simply as `"Language determines color sight totally"` OR `"Sapir-Whorf is 100% false"`! State **both halves** of their two-experiment miracle: **Experiment 1 proves genuine Whorfian lexical distortion (`English vs. Tarahumara`) via *The Name Strategy***, AND **Experiment 2 proves that distortion disappears under explicit verbal re-framing (`confirming Moderate/Weak Relativity, NOT Strong Determinism!`)**.',
          primarySource: 'Paul Kay & Willett Kempton (1984), "What is the Sapir-Whorf Hypothesis?," American Anthropologist 86(1): 65–79',
          recallAnchor: '**Kay & Kempton (1984):** English (`green/blue`) exaggerates boundary differences vs. **Tarahumara** (`siyóname`) via **Name Strategy** (Exp. 1) — erased when verbal strategy blocked (Exp. 2)!',
        },
        {
          id: 'u2_c3',
          name: 'Jesse Prinz (2002): Return of Concept Empiricism & Perceptual Proxytypes',
          tier: 'Expert',
          simpleBasicsHi:
            '2002 में Jesse J. Prinz Jerry Fodor की उस तर्कवादी सोच को चुनौती देते हैं कि दिमाग किसी कंप्यूटर स्प्रेडशीट की तरह ’#DOG#’ जैसे अदृश्य अमूर्त टोकन पर चलता है जिनका कान, फर या भौंकने से सीधा नाता नहीं होता। Prinz ’Concept Empiricism’ को वापस लाते हुए कहते हैं कि जब हम ’कुत्ता’ या यहाँ तक कि कोई अमूर्त विचार सोचते हैं, तो दिमाग उन्हीं रंगों, आवाज़ों, छूने और भावनाओं के सक्रिय अनुभवों (Proxytypes) को फिर से चलाता है।',
          simpleDeepHi:
            'Prinz (2002) पुराने अनुभववाद (Locke/Hume) की उन कमज़ोरियों को दूर करते हैं जिन पर Berkeley ने हमला किया था कि कोई धुंधला ’सामान्य त्रिभुज’ दिमाग में कैसे टिकेगा। वे दिखाते हैं कि Proxytypes कोई स्थिर तस्वीर नहीं बल्कि संदर्भ के हिसाब से तुरंत बनने वाले बहु-इंद्रिय और शारीरिक-भावनात्मक (sensory, somatic, affective) सिमुलेशन हैं, जो abstract concepts तक को ठोस आधार देते हैं।',
          layer1_whatIsIt:
            'In *"The Return of Concept Empiricism"* (*Cognition*, 2002), philosopher **Jesse J. Prinz** challenges 20th-century computational rationalism (**Jerry Fodor’s amodal *Language of Thought* / Mentalese**), rescuing empiricism from Locke/Hume’s clumsy static-picture flaws: arguing **all human concepts—concrete AND abstract—are dynamically assembled out of modality-specific perceptual/bodily simulations** (`visual, auditory, somatic memories`), which Prinz calls **Proxytypes**!',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone asks how you represent the concept **`DOG`**. Pure rationalist computationalism (`Fodor`) claims your brain secretly translates `"dog"` into an invisible amodal spreadsheet token **`#DOG#`** (`totally detached from ears, fur, barking, or smell—like machine binary code!`). **Jesse Prinz** says look at actual cognitive neuroscience (`Barsalou’s perceptual symbol systems` + brain imaging!): **the instant you think *"dog"*, visual cortex lights up fur shapes, auditory cortex echoes barking patterns, and motor cortex primes petting movements!** You don’t possess one static blurred Lockean mental snapshot of "average dog"—you recruit a **context-sensitive cluster of sensory memories (`a proxytype`)** tailored dynamically to *"dog on a leash"* vs. *"police K9 dog"*!',
          layer3_deepMechanism:
            'Trace **Prinz’s (`2002, Cognition 84(2): 207–231`)** crisp rescue of **Concept Empiricism**:\n**(1) Defeating Four Classic Anti-Empiricist Objections:**\n  - *Static blurry triangle objection (`Berkeley vs. Locke`):* Concepts aren’t flat rigid portraits (`"triangle with no side lengths"`); **proxytypes** dynamically select flexible sensory subsets matching instant tasks.\n  - *Compositionality (`"pet fish"`):* Proxytypes blend multimodal features systematically (`not simple image-stacking`!).\n  - *Abstract concepts (`"justice"`, `"democracy"`, `"cause"`):* Abstract meanings construct via **sensory–emotional/proprioceptive micro-simulations + metaphorical/linguistic scaffolding** (`e.g. "cause" grounded in experienced pushing/pulling forces + bodily somatic feelings of fairness/outrage!`).\n  - *Amodal Symbols:* Neuroimaging confirms modal sensory-motor areas fire automatically during abstract conceptual comprehension—refuting pure amodal isolation!',
          layer4_dialecticalObjections:
            'Fodorian amodalists (`Edouard Machery, Jerry Fodor`) fire back incisively: *surely motor-sensory brain activation during `"kick"` or `"dog"` could merely be **secondary associative daydreaming (`accompanying downstream imagery`)** triggered *after* an amodal `#DOG#` concept already computed meaning—plus how does a blind–deaf or sensory-modal representation cleanly represent logical quantifiers like **`"if... then"`** or **`"not"`** (`Machery’s challenge`)?!* Prinz counters carefully via *embodied procedural simulations of negation/conflict* and direct causal brain-stimulation (`TMS`) showing disabling motor cortex actually **slows down literal action-verb comprehension**!',
          layer5_expertFrontierAndTrap:
            '**Critical Classification Nuance (`Prinz 2002`):** NEVER equate **Jesse Prinz’s Concept Empiricism** cleanly with old 17th-century **John Locke’s "flat mental photographs"**! Prinz’s **`Proxytypes`** are **multi-modal, context-variable, dynamic perceptual/bodily/affective simulations** (`linking Unit 2 Linguistics cleanly forward to Unit 4 Embodied Cognition!`).',
          primarySource: 'Jesse J. Prinz (2002), "The Return of Concept Empiricism," Cognition 84(2): 207–231',
          recallAnchor: '**Prinz (2002):** Rejects purely amodal Fodorian `#SYMBOLS#` → **Proxytypes** (`dynamic multi-modal sensory/somatic/affective simulations`) ground even abstract concepts!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Chomsky’s Poverty of the Stimulus vs. Usage-Based Social Intention-Reading',
          proponent: 'Noam Chomsky (1993) vs. Ibbotson & Tomasello (2016)',
          sourceWork: 'Chomsky (1993, pp. 513–534); Ibbotson & Tomasello (2016), SciAm 315(5)',
          premises: [
            'P1 (Chomsky’s Premise): Children encounter finite, noisy, grammatically incomplete speech lacking systematic error-correction yet master intricate hierarchical syntax (`structure-dependent question formation`) effortlessly.',
            'P2 (Chomsky’s Inference): Domain-general conditioning cannot bridge that stimulus gap; therefore, humans possess an innate genetic **Universal Grammar (`UG`)** containing structural principles and parameter switches.',
            'P3 (Ibbotson–Tomasello Counter-Evidence): Empirical typology across ~7,000 languages disproves tidy uniform `UG` syntactic categories, while developmental data show infants acquire grammar gradually from concrete chunk-phrases via **joint intention-reading** and **statistical pattern-finding**.',
          ],
          bridgeRule:
            'Where rich domain-general social cognition (`shared attention + statistical analogy`) explains early idiomatic learning alongside wide cross-linguistic diversity, an innate domain-specific `UG` syntax module becomes explanatorily redundant.',
          conclusion:
            'Therefore, linguistic mastery reflects an evolved usage-based socio-cognitive capacity (`Ibbotson & Tomasello`) challenging classical Chomskyan modularity.',
          classicObjection:
            'Minimalist Chomskyans reply that stripping `UG` solely down to bare recursive **`Merge`** accommodates unlimited surface cross-linguistic variation while preserving innate human linguistic uniqueness.',
          counterReply:
            'Usage-based theorists maintain even hierarchical combination traces directly to domain-general social communication, tool-use recursion, and shared intentionality rather than an isolated grammar organ.',
          simpleSummaryHi:
            'Noam Chomsky के **Poverty of the Stimulus** तर्क के मुताबिक बच्चे कम, अधूरे और बिना सुधार वाले इनपुट के बावजूद जटिल व्याकरण सीख लेते हैं, इसलिए उनमें जन्मजात **Universal Grammar (UG)** होना चाहिए; पर Ibbotson और Tomasello दिखाते हैं कि दुनिया की ~7,000 भाषाएं किसी एक तय UG में फिट नहीं होतीं और बच्चे **intention-reading व pattern-finding** जैसी सामान्य सामाजिक क्षमताओं से भाषा सीखते हैं। Minimalist Chomskyans कहते हैं कि UG को केवल बुनियादी **Merge** तक सीमित रखने से सारी विविधता समा जाती है, पर usage-based सिद्धांतकार मानते हैं कि यह भी सामाजिक संवाद और टूल-उपयोग से ही विकसित होता है।',
        },
        {
          id: 'u2_a2',
          title: 'Kay & Kempton’s Empirical Proof of Moderate Sapir–Whorfian Relativity',
          proponent: 'Paul Kay & Willett Kempton (1984)',
          sourceWork: '"What is the Sapir-Whorf Hypothesis?," American Anthropologist 86(1): 65–79',
          premises: [
            'P1 (Lexical Asymmetry): English partitions blue–green wavelength space sharply with two basic color terms (`green`, `blue`), whereas Tarahumara uses one single umbrella term (`siyóname`).',
            'P2 (Experiment 1 Behavioral Divergence): Judging equal-step perceptual color triads (`A, B, C`) straddling the `green–blue` boundary, Tarahumara speakers judge similarity symmetrically by wavelength spacing, whereas English speakers sharply exaggerate distance between `green` and `blue` categories (**The Name Strategy**).',
            'P3 (Experiment 2 Strategy Cancellation): When explicit instructions neutralize categorical lexical labeling (`allowing B to count both "bluer than A" and "greener than C"`), English similarity ratings collapse right back to unbiased physical perception.',
          ],
          bridgeRule:
            'Categorical distortions that track cross-linguistic vocabulary differences yet vanish under task-instruction shifts establish **weak/moderate linguistic relativity**, NOT rigid perceptual determinism.',
          conclusion:
            'Therefore, natural language subtly shapes non-linguistic categorical similarity decisions via habitual naming strategies without locking speakers inside unchangeable visual realities.',
          classicObjection:
            'Ultra-strong Whorfians claim lexical habits wire low-level sensory perception irreversibly; universalists object Name Strategy is merely shallow post-perceptual verbal bias.',
          counterReply:
            'Kay & Kempton chart the exact middle ground (`and later Right Visual Field tests by Regier/Kay confirm linguistic categories engage rapidly yet remain soft/overridable rather than deterministic`).',
          simpleSummaryHi:
            'Kay और Kempton दिखाते हैं कि जहाँ अंग्रेजी हरा और नीला अलग शब्दों में बांटती है वहीं Tarahumara दोनों को *siyóname* कहती है; Experiment 1 में अंग्रेजी बोलने वालों ने हरे-नीले की सीमा पर फर्क बढ़ा-चढ़ाकर देखा (**The Name Strategy**), पर Experiment 2 में शब्दों का इस्तेमाल रोकने पर यह फर्क गायब हो गया—जो **moderate Sapir–Whorfian relativity** साबित करता है। कट्टर Whorfians इसे स्थायी दृष्टि-बदलाव मानते हैं जबकि universalists इसे सिर्फ ऊपरी जुबानी चाल कहते हैं, पर Kay और Kempton इन दोनों के बीच संतुलित रास्ता दिखाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'I-Language vs. E-Language',
          tradition: 'Generative Linguistics (Noam Chomsky 1993)',
          literalMeaning: 'Internal individual cognitive grammar versus external shared public corpus.',
          technicalMeaning: 'Chomsky restricts scientific linguistics to **I-language** (`internal, individual, intensional brain grammar state`) rather than amorphous external **E-language** (`cultural collections of spoken utterances`).',
          simpleMeaningHi:
            'Chomsky भाषा विज्ञान को **I-language** (इंसान के दिमाग के अंदर मौजूद व्यक्तिगत व्याकरण की स्थिति) तक सीमित रखते हैं, न कि बाहर समाज में बिखरी हुई भाषा की **E-language** (बोली जाने वाली बातों के संग्रह) तक। यह **Usage-Based Communicative Corpus** के नजरिये से अलग है।',
          contrastTerm: 'Usage-Based Communicative Corpus',
          sourceAnchor: 'Noam Chomsky (1993), pp. 513–534',
        },
        {
          term: 'Usage-Based Construction Grammar',
          tradition: 'Developmental Cognitive Linguistics (Ibbotson & Tomasello 2016)',
          literalMeaning: 'Grammar emerging gradually from meaningful communicative use.',
          technicalMeaning: 'Explains language acquisition *without Universal Grammar* via two domain-general human abilities: **shared intention-reading** (`joint attention`) and **statistical pattern-finding** across real utterances.',
          simpleMeaningHi:
            'यह सिद्धांत मानता है कि बच्चे बिना किसी जन्मजात *Universal Grammar* के, दो सामान्य मानवीय क्षमताओं—**shared intention-reading** (साझा ध्यान) और **statistical pattern-finding**—से असली बातचीत के जरिए भाषा सीखते हैं। यह **Innate Universal Grammar (UG)** का विकल्प है।',
          contrastTerm: 'Innate Universal Grammar (UG)',
          sourceAnchor: 'Ibbotson & Tomasello (2016), Scientific American 315(5): 70–75',
        },
        {
          term: 'The Name Strategy (`Moderate Sapir–Whorf`)',
          tradition: 'Cognitive Anthropology (Kay & Kempton 1984)',
          literalMeaning: 'Using verbal category labels implicitly to judge perceptual similarity.',
          technicalMeaning: 'Cognitive shortcut where English speakers exaggerate differences across the `green/blue` threshold (`absent in Tarahumara *siyóname*`), reversible once lexical labeling is blocked in Experiment 2.',
          simpleMeaningHi:
            'यह वह मानसिक शॉर्टकट है जहाँ अंग्रेजी बोलने वाले ’green’ और ’blue’ जैसे शब्दों के लेबल की वजह से रंगों के बीच का फर्क बढ़ा-चढ़ाकर देखते हैं (जो Tarahumara में नहीं दिखता), लेकिन Experiment 2 में नामकरण रोकने पर यह गायब हो जाता है। यह कट्टर **Strong Linguistic Determinism** से अलग है।',
          contrastTerm: 'Strong Linguistic Determinism',
          sourceAnchor: 'Kay & Kempton (1984), American Anthropologist 86(1): 65–79',
        },
        {
          term: 'Proxytypes (Concept Empiricism)',
          tradition: 'Neo-Empiricist Cognitive Science (Jesse Prinz 2002)',
          literalMeaning: 'Context-sensitive modal perceptual representations acting in working memory.',
          technicalMeaning: 'Perceptually derived multimodal simulations (`vision, sound, motor, emotion`) stored in long-term memory that stand in flexibly for categories (`refuting static Lockean portraits and purely amodal Fodorian Mentalese`).',
          simpleMeaningHi:
            'Jesse Prinz के अनुसार ये working memory में सक्रिय होने वाले बहु-संवेदी (देखने, सुनने, गति, भावना) और संदर्भ के अनुसार बदलने वाले मॉडल हैं जो अवधारणाओं की जगह काम करते हैं—और ये Fodor की अमूर्त **Amodal Language of Thought (#SYMBOLS#)** तथा Locke की स्थिर तस्वीरों को खारिज करते हैं।',
          contrastTerm: 'Amodal Language of Thought (#SYMBOLS#)',
          sourceAnchor: 'Jesse J. Prinz (2002), Cognition 84(2): 207–231',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: PHENOMENOLOGY: GROUNDING & REPRESENTATION
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Phenomenology: Grounding & Representation',
      whatThisUnitCovers:
        'Examines why early symbolic AI struggled to capture real-world intelligence, pairing **Hubert Dreyfus (1999)** (*"The Primacy of Phenomenology over Logical Analysis"*, *Philosophical Topics* 27(2): 3–24) with **M. P. L. M. Hooijmans & Fred Keijzer (2007)** (*"Robotics, biological grounding and the Fregean tradition"*, *Pragmatics & Cognition* 15(3): 515–546).',
      simpleIntro:
        'Notice what happens when you walk into your own kitchen in the dark: your hand finds the light switch without listing a hundred geometry rules in your head. Early artificial intelligence tried to give robots giant lists of logical facts, yet those machines froze at simple doors and coffee cups. In this unit, we see why philosophers like Hubert Dreyfus drew on lived bodily experience—phenomenology—to critique rule-bound AI, and how robotics researchers argue that real intelligence must grow from an organism’s biological goals and direct contact with its environment.',
      simpleIntroHi:
        'ध्यान दीजिए कि अंधेरे में अपनी ही रसोई में जाने पर क्या होता है: दिमाग में सौ ज्यामिति के नियम गिने बिना ही आपका हाथ लाइट स्विच तक पहुँच जाता है। शुरुआती artificial intelligence ने रोबोट्स को तार्किक तथ्यों की बड़ी-बड़ी सूचियां देने की कोशिश की, लेकिन वे मशीनें साधारण दरवाज़ों और कॉफी के कप के सामने जम गईं। इस unit में हम देखते हैं कि Hubert Dreyfus जैसे दार्शनिकों ने नियम-बद्ध AI की आलोचना करने के लिए जीते-जागते शारीरिक अनुभव (phenomenology) का सहारा क्यों लिया, और रोबोटिक्स के शोधकर्ता क्यों कहते हैं कि असली बुद्धिमत्ता को किसी जीव के जैविक लक्ष्यों और परिवेश से सीधे संपर्क से ही उपजना होगा।',
      readingGuides: [],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Dreyfus (1999): Primacy of Heideggerian Coping Over Husserlian/Logical Analysis',
          tier: 'Basic',
          simpleBasicsHi:
            '1999 के अपने लेख में Hubert L. Dreyfus पूछते हैं कि जब आप कार चलाते या क्लासरूम का दरवाज़ा खोलते हैं, तो क्या आप मन में नियम दोहराते हैं कि ’हैंडल फर्श से 90 सेमी ऊपर है, अब इसे 45 डिग्री घुमाओ’? बिल्कुल नहीं — बल्कि शरीर खुद-ब-खुद माहौल के साथ तालमेल बिठा लेता है। Dreyfus दिखाते हैं कि शुरुआती AI (GOFAI) और यहां तक कि Husserl व Searle भी जब हर काम के पीछे स्पष्ट मानसिक नियम ढूंढते हैं, तो वे Frame Problem जैसी दीवार से टकरा जाते हैं।',
          simpleDeepHi:
            'Dreyfus (1999, pp. 3–24) Edmund Husserl की transcendental phenomenology (जो हर अनुभव के अंदर एक मानसिक प्रतिनिधित्व यानी noema रखती है) से Martin Heidegger और Merleau-Ponty के दृष्टिकोण को अलग करते हैं। उनके अनुसार सचेत तार्किक ज्ञान (Know-That) से पहले और उससे ज़्यादा बुनियादी हमारा बिना सोचे संसार से जुड़ाव यानी absorbed bodily coping (Know-How) होता है।',
          layer1_whatIsIt:
            'In *"The Primacy of Phenomenology over Logical Analysis"* (*Philosophical Topics*, 1999), **Hubert L. Dreyfus** explains why both **early analytic logical analysis (`Russell, Frege, Searle`)** AND **classical Good Old-Fashioned AI (`GOFAI` rule-libraries)** run straight into a brick wall—and remarkably, why **Edmund Husserl’s transcendental phenomenology (`treating mind as explicit rule-bound mental representations inside consciousness`)** fell into the exact same trap, whereas **Martin Heidegger & Maurice Merleau-Ponty** uncover our deeper pre-reflective foundation: **absorbed, non-representational skilled bodily coping (`Know-How`)**!',
          layer2_whyItMattersAndAnalogy:
            'Pause and look at how you open a classroom door or drive a car cleanly along a winding road! Do you mentally recite explicit logical premises inside your head: *"Fact 1: Steel doorknob sits 90 cm above floor; Fact 2: Twist clockwise 45 degrees; Context rule 3: Unless sliding door"?* **Never!** The instant your hand reaches effortlessly for a doorknob—or a master chess grandmaster glances at a board and **immediately sees intuitive attack tension** without computing exhaustive step-trees—your lived body responds directly (**absorbed coping / *Zuhandenheit* "readiness-to-hand"**) without consulting explicit inner propositional sentences! Only when the doorknob snaps off or jams (**breakdown**) do we fall back onto detached logical reflection (**present-at-hand / *Vorhandenheit***)!',
          layer3_deepMechanism:
            'Trace **Dreyfus’s three crucial phenomenological claims (`1999, pp. 3–24`)**:\n**(1) Critique of Husserl & Analytic Intentionality:** Unlike Heidegger, **Edmund Husserl** (and later **John Searle**) pictured every perception or act as guided by an **inner mental content (`noema` / *conditions of satisfaction*)** representing objects cleanly inside consciousness (`turning Husserl surprisingly into the grandfather of representationalist GOFAI!`).\n**(2) The Frame Problem (`Relevance Crisis`):** Suppose an AI stores 10 million explicit logical facts (`"bananas sit in kitchens"`). How does it know instantly which **3** facts matter during a birthday fire without wastefully sorting all 10 million? Real human coping never computes relevance from scratch via atomistic propositions—we already dwell inside a **holistic background familiarity (*Being-in-the-world*)**!\n**(3) Priority of *Know-How* Over *Know-That*:** Explicit detached rules (`logical analysis, Searlean propositional satisfaction conditions`) are **strictly derivative**—emerging *only* during breakdown or novice clumsiness, resting permanently upon **pre-conceptual embodied expertise**!',
          layer4_dialecticalObjections:
            'Analytic defenders (**John Searle**, **Michael Wheeler**) push back hard on Dreyfus: *"Wait—just because you don’t *consciously feel* mental rules while effortlessly turning a doorknob doesn’t prove sub-personal intentionality (`neuro-computational content`) isn’t operating underneath awareness—plus humans routinely reason smoothly about invisible distant futures (`taxes next April!`) impossible via immediate grip coping!"* **Dreyfus** acknowledges **reflective thought (`Vorhandenheit`) excels at distant abstraction**, while insisting *situated bodily meaning remains conceptually primary* (`even abstract equations acquire context from background bodily practice!`).',
          layer5_expertFrontierAndTrap:
            '**Phenomenology Split Trap (`Husserl vs. Heidegger` in Dreyfus 1999):** NEVER lump **Edmund Husserl** casually together with **Heidegger and Merleau-Ponty** inside Dreyfus (1999)! Dreyfus’s entire shock insight is proving **Husserl’s inner *noema* aligns closely with rationalist AI/logical representation**, whereas **Heidegger/Merleau-Ponty** prove non-representational skilled coping precedes all explicit mental contents!',
          primarySource: 'Hubert L. Dreyfus (1999), "The Primacy of Phenomenology over Logical Analysis," Philosophical Topics 27(2): 3–24',
          recallAnchor: '**Dreyfus (1999):** **Husserl/GOFAI/Searle** put explicit mental representation first; **Heidegger/Merleau-Ponty** prove absorbed **bodily coping (*Know-How*)** precedes logical propositions (*Frame Problem* cure)!',
        },
        {
          id: 'u3_c2',
          name: 'Hooijmans & Keijzer (2007): Biological Grounding vs. The Fregean AI Tradition',
          tier: 'Intermediate',
          simpleBasicsHi:
            '2007 के अपने लेख में M. P. L. M. Hooijmans और Fred Keijzer पूछते हैं कि कंप्यूटर के अंदर के 0-1 वाले निशान असली दुनिया की चीज़ों से कैसे जुड़ें (Symbol Grounding Problem)? मान लीजिए एक रोबोट ने ’सेब के पोषण’ पर दस हज़ार किताबें पढ़ लीं, पर उसके पास न मुंह है, न पेट, और न ज़हर से डर — तो उसके लिए ’सेब’ शब्द सिर्फ डिक्शनरी के दूसरे शब्दों की ओर इशारा करने वाला एक खोखला गोला भर है।',
          simpleDeepHi:
            'Hooijmans और Keijzer (2007, pp. 515–546) इस संकट की जड़ Gottlob Frege के anti-psychologism में खोजते हैं: गणित की वस्तुनिष्ठता बचाने के लिए Frege ने तार्किक अर्थ (Sense/Reference) को जैविक मनोविज्ञान से बिल्कुल काट दिया, और बाद में Symbolic AI ने उसी मॉडल की नकल कर ली। लेखक तर्क देते हैं कि असली अर्थ के लिए रोबोट या जीव में जैविक चयापचय (metabolic) और संवेदी-मोटर grounding होनी ही चाहिए।',
          layer1_whatIsIt:
            'In *"Robotics, biological grounding and the Fregean tradition"* (*Pragmatics & Cognition*, 2007), philosophers **M. P. L. M. Hooijmans and Fred Keijzer** trace the deep crisis behind **Searle’s Symbol Grounding Problem** (`how internal bits inside a computer ever link genuinely to real world things!`) directly back to **Gottlob Frege’s logical anti-psychologism**: classic AI inherited Frege’s disembodied model treating cognition as **abstract truth-conditional calculus**, ignoring **biological grounding**—how living nervous systems emerged specifically to keep **metabolic organisms moving safely inside dynamic habitats**!',
          layer2_whyItMattersAndAnalogy:
            'Imagine building a disembodied robot brain that reads 10,000 encyclopedia volumes on `"apple nutrition"`, yet has zero mouth, zero stomach, zero energy meter, and zero evolutionary fear of poison! To that computer, `"apple"` simply points circularly to dictionary words (`"fruit, red, sweet"`)—**ungrounded symbols bouncing in an empty dictionary** (`Harnad’s Symbol Grounding Problem`)! Now contrast a tiny hungry **bacterium or simple living beetle**: **"sugar gradient"** literally means **survival energy (`chemotaxis`)** directly wired into continuous metabolism and movement! Meaning didn’t drop cleanly from abstract Fregean heaven—it grew upward out of **biological survival loops**!',
          layer3_deepMechanism:
            'Unpack **Hooijmans & Keijzer’s (`2007, pp. 515–546`)** historical-philosophical diagnosis:\n**(1) The Fregean Legacy in Cognitive Science:** **Frege** divorced logical **Sense/Reference** starkly from messy biological psychology to secure objective mathematics (`valid for math!`). Early AI/cognitive science mistakenly imported that exact **anti-biological Fregean ideal** wholesale onto *human/animal cognition*—treating brains as static logic machines parsing disembodied propositions.\n**(2) Why Behavior-Based Robotics (`Rodney Brooks`) & Rodney Brooks’s `"World as Best Model"` Exploded GOFAI:** Pure symbolic planning robots stalled for minutes calculating simple corner turns, whereas real-time autonomous **embodied robots** coupled fast sensors directly onto actuators.\n**(3) True Biological Grounding:** Real autonomy demands far more than slapping cameras onto chess-computers (`mere physical hardware`!): cognitive meaning requires **self-maintaining metabolic organization + sensorimotor action-perception feedback loops** grounded directly inside organism survival!',
          layer4_dialecticalObjections:
            'Fregean cognitive defenders (`Jerry Fodor, Pylyshyn`) object sharply: *"Okay, slime-molds and corner-turning Roomba robots manage survival locomotion without Fregean truth-values—yet how on earth do metabolic sensorimotor twigs ever scale upward to compose counterfactual modal mathematics like **‘Every prime > 2 is odd’** or **‘If Napoleon had won Waterloo...’**?!"* **Hooijmans & Keijzer** accept high-level symbolic scaffolding builds atop biology—yet argue *forgetting biological grounding leaves high-level logic hanging unanchored in mid-air (`unable to pass even elementary robotic common sense`)*!',
          layer5_expertFrontierAndTrap:
            '**Key Reading Precision (`Hooijmans & Keijzer 2007`):** Notice their exact critique does **NOT** accuse **Frege** of making an error inside pure *mathematics/logic*—they show **cognitive science committed a category mistake by modeling real biological animal/robot intelligence strictly on Frege’s disembodied logical truth-calculus!**',
          primarySource: 'M. P. L. M. Hooijmans & Fred Keijzer (2007), Pragmatics & Cognition 15(3): 515–546',
          recallAnchor: '**Hooijmans & Keijzer (2007):** **Symbolic AI** failed because it copied **Frege’s anti-biological logic**; meaning demands **biological metabolic + sensorimotor grounding**, not floating word-tables.',
        },
        {
          id: 'u3_c3',
          name: 'From Searle’s Room to Dreyfus’s Coping & Robotic Grounding: Solving the Representation Crisis',
          tier: 'Expert',
          simpleBasicsHi:
            'Unit 1 के Searle और Unit 3 के Dreyfus व Hooijmans & Keijzer को एक साथ रखने पर एक दिलचस्प सवाल उठता है: पहले तो Searle ने खुद Robot Reply को खारिज करके कहा था कि रोबोट के अंदर भी कोई नियमों की नकल ही कर रहा होगा — तो क्या Searle नए रोबोटिक्स वालों को भी हरा देते हैं? असल में नहीं, क्योंकि Hooijmans & Keijzer और Dreyfus कंप्यूटर के भीतर नियमों का बक्सा रखने की बात ही छोड़ देते हैं।',
          simpleDeepHi:
            'यहाँ तीन अलग समाधान दिखते हैं: Searle अपने Biological Naturalism में अब भी दिमाग के अंदर आंतरिक मानसिक सामग्री (intentionality, जिसमें Husserl की झलक है) बनाए रखते हैं; जबकि Dreyfus (bodily coping) और Hooijmans & Keijzer (metabolic & sensorimotor grounding) दिमाग के अंदर बैठे अलग नियम-प्रतीकों की तस्वीर को ही भंग करके अर्थ को सीधे जीव और संसार के गतिशील रिश्ते में स्थापित करते हैं।',
          layer1_whatIsIt:
            'Placing **Searle (`Unit 1`)**, **Dreyfus (`1999`)**, and **Hooijmans & Keijzer (`2007`)** side by side exposes **two radically contrasting diagnoses** of *why* abstract computation lacks genuine meaning—clarifying why **John Searle’s Robot Reply rebuttal (`1980`)** doesn’t close the book against genuine biological–embodied robotics!',
          layer2_whyItMattersAndAnalogy:
            'Wait: remember how in **Unit 1**, Searle swiftly dismissed the **"Robot Reply"** (`"putting the Chinese Room computer inside a walking robot shell still leaves the guy inside shuffling blind English symbols"`!)—so doesn’t Searle crush **Hooijmans & Keijzer’s robotics** too?! **NO—watch closely!** Searle’s *"Robot"* in 1980 was **just a puppet robot carrying a pre-programmed disembodied GOFAI symbol-processor inside its chest!** By contrast, **Dreyfus’s Heideggerian coping** and **Hooijmans & Keijzer’s biological grounding** don’t shove a syntactic ledger inside a robot—they reject **rule-symbol processing as basic intelligence altogether**, replacing it with **dynamic continuous sensorimotor–metabolic attunement**!',
          layer3_deepMechanism:
            'Contrast **three foundational cures** to the Symbol Grounding / Representation Crisis:\n- **Searle (`Biological Naturalism`):** Keeps **mental representational content (`intentionality`)** firmly inside individual brains (`closer to Husserlian internalism!`), crediting unknown **carbon neurochemical brain causation** (`"neurons cause meaning like stomachs digest"`).\n- **Dreyfus (`Phenomenological Pragmatism`):** Breaks free of **internal representational realism entirely**, arguing foundational intelligence operates via **direct non-representational absorbed engagement (`body–world equilibrium` defeating the Frame Problem)**.\n- **Hooijmans & Keijzer (`Biological Grounding`):** Explains *empirically how representation evolves*: real symbols cannot float decoupled above sensorimotor action; meaningful symbols crystallize gradually out of **self-preserving biological autonomy** (`autopoiesis / adaptive embodiment`)!',
          layer4_dialecticalObjections:
            'Representationalists (`Clark & Toribio`) defend **"representation-hungry"** cognition: *catching a thrown frisbee might skip explicit symbolic models, yet planning an engineering bridge or recalling invisible historical dates cleanly forces minds off-line—requiring genuine decoupled internal representations!* Thus contemporary cognitive science often integrates **phenomenological situatedness (`low-level online coping`)** with **grounded internal models (`off-line reasoning`)**.',
          layer5_expertFrontierAndTrap:
            '**Cross-Unit Mastery Trap (`Searle vs. Dreyfus on Husserl`):** Notice a fascinating hidden link: **Hubert Dreyfus (1999) directly critiques John Searle’s *Intentionality*** precisely because **Searle retained Husserl’s internal `"conditions of satisfaction"` mental representations**—meaning **Dreyfus attacks Searle *and* GOFAI together** for overlooking pre-representational skilled bodily coping!',
          primarySource: 'Dreyfus (1999); Hooijmans & Keijzer (2007); Searle (1980)',
          recallAnchor: '**Searle vs. Dreyfus:** Searle keeps *internal intentional representations* (`Husserlian echo`); Dreyfus + Hooijmans & Keijzer dissolve pure rule-symbols into **bodily coping & metabolic grounding**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Dreyfus’s Phenomenological Critique of Logical Analysis & GOFAI (Frame Problem)',
          proponent: 'Hubert L. Dreyfus (1999)',
          sourceWork: '"The Primacy of Phenomenology over Logical Analysis," Philosophical Topics 27(2): 3–24',
          premises: [
            'P1 (Representationalist Assumption): Classical analytic philosophy (`Frege, Russell, Searle`), Husserlian phenomenology, and symbolic GOFAI assume intelligent action relies fundamentally on consulting explicit context-free rules or internal propositional conditions (`Know-That`).',
            'P2 (The Frame Problem): No finite list of explicit context-independent facts or rules can mechanically specify which tiny sliver of infinite background context becomes relevant in fluid real-world situations without infinite combinatorial regress.',
            'P3 (Heidegger–Merleau-Ponty Evidence): Everyday human expertise (`walking through doors, social tact, chess mastery`) unfolds effortlessly via absorbed, non-conceptual **skilled bodily coping (`Know-How` / *Zuhandenheit*)**, turning to explicit propositions *only* when practical coping breaks down.',
          ],
          bridgeRule:
            'Whenever explicit propositional analysis presupposes pre-reflective absorbed familiarity in order to isolate relevant facts cleanly, lived phenomenology holds explanatory primacy.',
          conclusion:
            'Therefore, Heideggerian–Merleau-Ponty phenomenology (`skilled bodily coping`)—not disembodied logical analysis or Husserlian *noema*—serves as the primary foundation of cognition.',
          classicObjection:
            'Analytic philosophers (`Searle`) argue sub-personal brain rules and detached planning (`mathematical deduction, moral argument`) operate cleanly via explicit propositional content without needing immediate bodily grasp.',
          counterReply:
            'Dreyfus concedes detached logical thought emerges wonderfully during breakdown or abstract math—yet proves its capacity to mean anything at all still rests permanently upon our embodied background *Being-in-the-world*.',
          simpleSummaryHi:
            'Hubert Dreyfus कहते हैं कि विश्लेषणात्मक दर्शन (Frege, Searle), Husserl और GOFAI सभी मन को आंतरिक नियमों (representations) से भरा मानते हैं, पर **Frame Problem** दिखाता है कि नियमों की कोई सूची तुरंत यह तय नहीं कर सकती कि किस मौके पर कौन-सा तथ्य काम का है; असली आधार Heidegger और Merleau-Ponty की **absorbed skilled coping** है। Searle कहते हैं कि गणित या योजना बनाने में तो नियम चलते ही हैं, जिस पर Dreyfus जवाब देते हैं कि नियम और तर्क सिर्फ किसी रुकावट (breakdown) पर ही सामने आते हैं और उनकी जड़ भी रोजमर्रा के शारीरिक अभ्यास में है।',
        },
        {
          id: 'u3_a2',
          title: 'Hooijmans & Keijzer’s Biological Grounding Argument Against Fregean AI',
          proponent: 'M. P. L. M. Hooijmans & Fred Keijzer (2007)',
          sourceWork: '"Robotics, biological grounding and the Fregean tradition," Pragmatics & Cognition 15(3): 515–546',
          premises: [
            'P1 (Fregean Inheritance): Classical symbolic AI adopted Gottlob Frege’s anti-psychologist ideal (`separating formal logical sense/reference totally from living biological psychology`).',
            'P2 (Symbol Grounding Failure): Purely disembodied symbolic calculus cannot fix how arbitrary binary tokens connect genuinely to external environmental reality without circular dictionary regress.',
            'P3 (Organismic Robotics Lesson): Living cognition evolved natively to sustain self-maintaining biological organisms via continuous **metabolic vulnerability + sensorimotor action–perception loops**.',
          ],
          bridgeRule:
            'Meaningful representation (`cognitive grounding`) emerges dynamically out of self-maintaining biological interaction rather than tacked-on logical truth-tables.',
          conclusion:
            'Therefore, cognitive science and autonomous robotics must anchor representation inside **biological sensorimotor grounding**, leaving disembodied Fregean logic restricted to specialized mathematics.',
          classicObjection:
            'Rationalists protest that metabolic sensorimotor twigs cannot generate truth-conditional mathematical theorems or counterfactual planning (`"representation-hungry cognition"`).',
          counterReply:
            'Hooijmans & Keijzer show offline human abstraction evolves *out* of anchored biological agency (`not apart from it`), avoiding empty floating symbols.',
          simpleSummaryHi:
            'Hooijmans और Keijzer तर्क देते हैं कि शास्त्रीय AI ने Frege के गणितीय तर्क (जो मनोविज्ञान से पूरी तरह कटा था) को जीवित दिमाग का मॉडल मान लिया, जिससे **Symbol Grounding Problem** पैदा हुआ—क्योंकि शब्दकोश में एक शब्द के लिए दूसरे शब्द देखने से असली अर्थ नहीं जुड़ता; असली अर्थ जीवित जीव के **metabolic self-maintenance** और पर्यावरण से सक्रिय जुड़ाव से आता है। Rationalists पूछते हैं कि जैविक क्रिया से अमूर्त गणित कैसे बनेगा, जिस पर वे जवाब देते हैं कि ऊंची अमूर्त सोच भी इसी शारीरिक जुड़ाव से विकसित होती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Skilled Coping (Zuhandenheit / Know-How)',
          tradition: 'Existential Phenomenology (Dreyfus 1999; Heidegger)',
          literalMeaning: 'Unthinking absorbed bodily engagement with familiar tools and worlds.',
          technicalMeaning: 'Direct, fluid responsiveness to environmental solicitations (`opening doors, braking`) operating *prior* to explicit conscious propositions (`Know-That` / detached *Vorhandenheit* only enters at breakdown).',
          simpleMeaningHi:
            'यह दरवाजा खोलने या ब्रेक लगाने जैसी बिना सोचे-समझे शरीर द्वारा की जाने वाली सहज क्रिया है जो किसी सचेत नियम (**Know-That** / *Vorhandenheit*) से पहले आती है—नियम तो तभी याद आते हैं जब कोई चीज टूट जाए। यह **Detached Propositional Representation (GOFAI)** के खिलाफ है।',
          contrastTerm: 'Detached Propositional Representation (GOFAI)',
          sourceAnchor: 'Dreyfus (1999), Philosophical Topics 27(2): 3–24',
        },
        {
          term: 'The Frame Problem',
          tradition: 'Philosophy of AI & Phenomenology (Dreyfus 1999)',
          literalMeaning: 'Difficulty determining instantaneously which background facts matter.',
          technicalMeaning: 'Fatal bottleneck in logic-based AI: explicit rule-systems lack holistic situational intuition, forcing exhaustive inefficient scans determining what changes vs. stays relevant when acting.',
          simpleMeaningHi:
            'यह नियम-आधारित AI की वह बड़ी समस्या है जहाँ मशीन के पास स्थिति की सहज समझ नहीं होती, इसलिए हर छोटे काम के बाद उसे पूरे डेटाबेस में खोजना पड़ता है कि क्या बदला और क्या जरूरी है। यह इंसान की सहज **Holistic Background Being-in-the-World** से हल होता है।',
          contrastTerm: 'Holistic Background Being-in-the-World',
          sourceAnchor: 'Dreyfus (1999), Philosophical Topics 27(2): 10–18',
        },
        {
          term: 'Biological Grounding',
          tradition: 'Embodied Robotics & Philosophy of CogSci (Hooijmans & Keijzer 2007)',
          literalMeaning: 'Rooting meaning inside living biological self-maintenance and motion.',
          technicalMeaning: 'Thesis that genuine cognitive meaning grows from self-preserving metabolic agency and tight sensorimotor world-interaction rather than disembodied Fregean truth-calculi.',
          simpleMeaningHi:
            'यह विचार है कि असली संज्ञानात्मक अर्थ (meaning) अमूर्त Fregean तर्क के बजाय जीवित जीव के खुद को बचाए रखने (metabolic agency) और पर्यावरण के साथ सक्रिय शारीरिक जुड़ाव से पैदा होता है। यह **Fregean Anti-Psychologist Symbolism** के विपरीत है।',
          contrastTerm: 'Fregean Anti-Psychologist Symbolism',
          sourceAnchor: 'Hooijmans & Keijzer (2007), Pragmatics & Cognition 15(3): 515–546',
        },
        {
          term: 'Symbol Grounding Problem',
          tradition: 'AI & Philosophy of Mind (Harnad / Searle / Hooijmans & Keijzer)',
          literalMeaning: 'How arbitrary formal signs attach to real physical objects.',
          technicalMeaning: 'Puzzle facing pure symbolic processors (`comparing dictionaries strictly defining words via circular unknown words`): without embodied causal grounding, inner tokens hold zero real meaning.',
          simpleMeaningHi:
            'यह पहेली है कि कंप्यूटर के भीतर के कोरे चिन्ह असली बाहरी वस्तुओं से कैसे जुड़ते हैं (जैसे किसी अनजान भाषा के शब्दकोश में एक शब्द का अर्थ दूसरे अनजान शब्द से देखना)। बिना शारीरिक जुड़ाव (**Sensorimotor Embodied Anchoring**) के चिन्ह खाली रहते हैं।',
          contrastTerm: 'Iconic / Sensorimotor Embodied Anchoring',
          sourceAnchor: 'Hooijmans & Keijzer (2007)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: EMBODIMENT
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Embodiment',
      whatThisUnitCovers:
        'Unpacks the internal architecture and metaphors of embodied cognitive science via **Julian Kiverstein (2012)** (*"The Meaning of Embodiment"*, *Topics in Cognitive Science* 4(4): 740–758 — *Conservative vs. Radical Embodiment*) and **Mark Johnson (1999)** (*"Embodied reason"*, pp. 81–102 — *image schemas & conceptual metaphor*).',
      simpleIntro:
        'Imagine trying to explain the word balance or grasping an idea without ever having stood upright on two feet or reached out with your hands. This closing unit asks what it really means to say the mind is embodied. We compare two views: a cautious view that the body merely shapes symbols still stored inside the brain, and a bold view that thinking happens directly through active, bodily engagement with the world. We also see how everyday bodily patterns—like containers, paths, and pressure—quietly structure even our most abstract reasoning and metaphors.',
      simpleIntroHi:
        'सोचिए कि बिना कभी दो पैरों पर सीधे खड़े हुए या हाथों से कोई चीज़ थामे, आप ’संतुलन’ (balance) या ’किसी बात को पकड़ना’ (grasping an idea) जैसे शब्दों को कैसे समझाते? यह आखिरी unit पूछता है कि मन के ’embodied’ होने का असली मतलब क्या है। हम दो विचारों की तुलना करते हैं: एक सतर्क विचार कि शरीर सिर्फ दिमाग के अंदर जमा प्रतीकों को प्रभावित करता है, और एक साहसी विचार कि सोचना खुद शरीर और दुनिया के सक्रिय जुड़ाव के ज़रिए होता है। हम यह भी देखते हैं कि शरीर के रोज़मर्रा के अनुभव — जैसे बर्तन, रास्ते और दबाव — चुपचाप हमारे सबसे अमूर्त तर्क और रूपकों को कैसे आकार देते हैं।',
      readingGuides: [],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Julian Kiverstein (2012): Conservative vs. Radical Enactive Embodiment',
          tier: 'Basic',
          simpleBasicsHi:
            'आज हर कोई कहता है ’cognition is embodied!’, लेकिन इस नारे के दो अलग मतलब हैं जिन्हें Julian Kiverstein (2012) साफ करते हैं। जब आप किसी गणित के सवाल को समझाते वक्त हाथ हिलाते हैं तो हाथ दिमाग के काम का बोझ थोड़ा हल्का कर देते हैं (Conservative Embodiment), लेकिन असल सोचना तब भी दिमाग के अंदर ही रहता है — जबकि साइकिल चलाते वक्त आपका दिमाग, शरीर और सड़क एक साथ मिलकर संतुलन की पूरी प्रक्रिया खुद बन जाते हैं (Radical/Enactive Embodiment)।',
          simpleDeepHi:
            'Kiverstein (2012, pp. 740–758) इन दोनों रूपों का अंतर स्पष्ट करते हैं: Conservative या Body-Bounded Embodiment (जैसे Goldman और Barsalou के मॉडल) में cognition दिमाग के neural structures और इंद्रिय-सिमुलेशन के भीतर ही रहता है जहाँ शरीर केवल सहायक भूमिका निभाता है; वहीं Radical/Enactive Embodiment में दिमाग, शरीर और माहौल के बीच चलने वाले गतिशील लूप खुद ही cognition का निर्माण (constitute) करते हैं।',
          layer1_whatIsIt:
            'Seeing everyone declare `"cognition is embodied!"` without agreeing what that slogan actually entails, **Julian Kiverstein (2012)** (*"The Meaning of Embodiment"*, *Topics in Cognitive Science* 4(4)) clarifies **two competing paradigms inside Embodied Cognition**: **(1) Body-Bounded / Conservative Embodiment** (`Alvin Goldman, Andy Clark early models`, treating the body/environment purely as *useful causal helpers or neural inputs* while preserving traditional inner brain representation) vs. **(2) Enactive / Radical Embodiment** (`Evan Thompson, Alva Noë, Anthony Chemero`, asserting cognition **literally *is* dynamically constituted by closed organism–environment sensorimotor interactions**, dismantling pure skull-bound computationalism!).',
          layer2_whyItMattersAndAnalogy:
            'Look closely at the **gesturing speaker** vs. **bicycle steering** contrast: When you wave your hands gesturing to explain a math proof (`Conservative Embodiment`), your arms help unload working memory (`causal helper!`), yet conservative cognitivists still locate the real `"thinking"` strictly inside neural representations inside your skull. By contrast, when a blind person sweeps a **wooden cane** across cobblestones (`Merleau-Ponty`) or you steer smoothly riding a bicycle, **where does perception actually stop—at your wrist bones or at the vibrating tip of the cane hitting stones (`Radical Enactive / Extended Cognition`)?!** Kiverstein exposes how two researchers using the exact word *"embodied"* hold totally incompatible metaphysics of mind!',
          layer3_deepMechanism:
            'Master **Kiverstein’s exact taxonomic contrast (`2012, pp. 740–758`)**:\n**(1) Conservative (`Minimal / Body-Bounded`) Embodiment:**\n  - *Core Thesis:* Cognitive states stay physically grounded inside **neural/bodily formats (`simulating sensory states — e.g. Barsalou, Goldman’s mirror neurons, Prinz`)** and limbs **causally influence** brain computation (`offloading math onto fingers`), yet **skull/brain neural computation remains the sole literal *constituter* of mind**!\n  - *Crucial Continuity:* Fits comfortably alongside revised computationalism (**"4E Lite"**).\n**(2) Radical (`Enactive & Sensorimotor`) Embodiment:**\n  - *Core Thesis:* Rejects splitting inner "brain software" passively apart from world action! Following **Varela, Thompson & Rosch** and **Noë**, perception/cognition isn’t looking at brain pictures—it is **skilled sensorimotor mastery (`knowing implicitly how visual profiles shift as you move your head/eyes!`)**.\n  - *Dynamic Coupling:* Brain + moving body + structured environment form **one coupled continuous dynamical system (`rejecting traditional inner computational representation`)**!',
          layer4_dialecticalObjections:
            '**Rupert (2004)** and **Adams & Aizawa** hit Radical Embodiment and Extended Mind with the famous **"Coupling–Constitution Fallacy"**: *just because breathing oxygen *causes* your brain to think cleanly doesn’t make atmospheric oxygen literally part of your thinking brain! Equally, because fingers help count doesn’t mean mind leaks physically outside cranial neurons!* **Kiverstein (2012)** answers carefully via **mutual reciprocal dynamical feedback loops**: where two processes remain tightly symmetrically co-dependent (`hand + eye + world` driving real-time visual recognition), isolating brain inputs artificially hides the constitutive systemic unit!',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Causal Helper ≠ Constitutive Basis`):** Whenever writing about **Kiverstein (2012)**, explicitly anchor the debate around **Causation (`Conservative`: body/gestures *aid* skull computation)** versus **Constitution (`Radical`: brain–body–world interaction literally *constitutes* the cognitive process)**!',
          primarySource: 'Julian Kiverstein (2012), "The Meaning of Embodiment," Topics in Cognitive Science 4(4): 740–758',
          recallAnchor: '**Kiverstein (2012):** **Conservative Embodiment** (`body causally assists neural brain simulations`) vs. **Radical/Enactive Embodiment** (`brain–body–environment loops *constitute* cognition itself!`).',
        },
        {
          id: 'u4_c2',
          name: 'Mark Johnson (1999): Embodied Reason, Image Schemas & Conceptual Metaphor',
          tier: 'Intermediate',
          simpleBasicsHi:
            '1999 के अपने लेख ’Embodied reason’ में Mark Johnson (George Lakoff के साथ किए काम को आगे बढ़ाते हुए) पश्चिमी दर्शन के सबसे पुराने दावे को तोड़ते हैं कि शुद्ध तर्क (Reason) शरीर से ऊपर हवा में तैरने वाला कोई अदृश्य गणित है। ज़रा सुनिए कि वकील या दार्शनिक भी कैसे बोलते हैं: ’तुम्हारे तर्क में वज़न नहीं है’, ’न्याय के तराजू पर तौलो’, या ’समस्या के अंदर जाकर देखो’ — ये सब शरीर के सीधे अनुभव से उठे रूपक हैं!',
          simpleDeepHi:
            'Johnson (1999, pp. 81–102) Kant और Descartes के शरीर-विहीन शुद्ध तर्क (Objectivism) को खारिज करके तीन कदम रखते हैं: हमारा शरीर गति और अनुभव से बुनियादी Image Schemas (जैसे Container, Path, Balance, Force) बनाता है, और फिर Conceptual Metaphor के ज़रिए यही शारीरिक ढांचे ऊपर उठकर हमारे अमूर्त तर्कशास्त्र, न्याय, नैतिकता और विज्ञान को संरचना देते हैं।',
          layer1_whatIsIt:
            'In *"Embodied reason"* (1999, pp. 81–102; building on *Philosophy in the Flesh* with George Lakoff), philosopher **Mark Johnson** strikes cleanly at Western philosophy’s longest dogma—that **human Reason (`logic, morality, abstract law`) floats high above messy fleshy bodies like pure ghostly arithmetic**! Instead, Johnson proves **abstract reason itself grows organically up out of recurring bodily *Image Schemas* (`Container, Balance, Path, Force`) projected systematically upward via *Conceptual Metaphor*!**',
          layer2_whyItMattersAndAnalogy:
            'Look closely at how humans speak right inside pure formal philosophy and ethics! When an attorney shouts *"Your argument holds zero **weight**!"*, *"Let’s examine **both sides** equally on the **scale** of justice!"*, or *"She pushed **in**side the problem yet ran into a **block** on the **path** toward a solution!"*—those aren’t sloppy decorative poetry tricks! Our brain’s abstract logic of **"Justice = Physical Balance"**, **"Categories = Physical Containers (`in / out`: Modus Ponens inside syllogism circles!)"**, and **"Rational Proof = Source–Path–Goal Journey"** runs literally using **bodily equilibrium, upright gravity, and pushing muscles evolved since crawling infancy!**',
          layer3_deepMechanism:
            'Master **Johnson’s three evolutionary building blocks (`1999, pp. 81–102`)**:\n**(1) Rejection of Kantian–Cartesian Pure Reason (`Objectivism`):** Classical rationalism separates pure disembodied universal Logic strictly apart from contingent biological sensation.\n**(2) *Image Schemas* (`Pre-Verbal Sensorimotor Skeletons`):** Dynamic, recurring patterns emerging naturally from mammalian movement inside gravity: **CONTAINER (`Inside–Outside` → Venn logic & set-membership `p ∈ A`!)**, **SOURCE–PATH–GOAL** (`purposeful problem-solving`), **BALANCE** (`moral equality, mathematical equation symmetry`), **COMPULSION/BLOCKAGE (`causal necessity`)**.\n**(3) Conceptual Metaphor (`Cross-Domain Neural Mapping`):** Far from arbitrary wordplay, conceptual metaphors preserve the exact **spatial inferential topology** of bodily schemas onto abstract moral, political, and scientific reasoning—meaning **even abstract reason IS thoroughly embodied (`"no Reason without flesh!"`)**!',
          layer4_dialecticalObjections:
            'Classic rationalists (`Jerry Fodor, Steven Pinker`) fire back sharply: *"Wait—just because human languages talk metaphorically about justice using ‘weights’ or truth using ‘paths’ doesn’t prove formal logical truth (`"if all A are B, and x is A, x is B"`) reduces to stomach muscles! A silicon calculator obeys `A → B` cleanly without ever balancing upright on two knees!"* **Mark Johnson (1999)** answers cleanly: **abstract formal symbols *mean* nothing (`remember Searle & Hooijmans!`) unless anchored to lived organismic concerns**—bodily schemas supply both the **inferential structure** *and* the **existential biological stakes** giving human truth its value!',
          layer5_expertFrontierAndTrap:
            '**Critical Classification Precision (`Johnson 1999`):** NEVER treat Mark Johnson’s **"Image Schemas"** as **flat static visual snapshots (`mere mental photographs`)**! Explicitly note (`p. 86–92`) that **image schemas are *dynamic, cross-modal sensorimotor action patterns*** (`kinesthetic movement across gravity, force, containment`), tying cleanly back to **Prinz’s Unit 2 proxytypes** and **Dreyfus’s bodily coping**!',
          primarySource: 'Mark Johnson (1999), "Embodied reason," Perspectives on Embodiment, pp. 81–102',
          recallAnchor: '**Johnson (1999):** Pure disembodied Reason = myth! **Sensorimotor Image Schemas** (`Container, Path, Balance, Force`) project upward via **Conceptual Metaphor** to structure logic, justice, & science.',
        },
        {
          id: 'u4_c3',
          name: 'Full GE 1 Synthesis: Comparing Classical Computationalism, Concept Empiricism & 4E Cognition',
          tier: 'Expert',
          simpleBasicsHi:
            'पूरे GE 1 के चारों units को एक साथ देखें तो मन-विज्ञान में एक बड़ा बदलाव साफ दिखाई देता है: यात्रा पहली पीढ़ी के अमूर्त कंप्यूटर मॉडल (Turing, Chomsky, GOFAI, Fodor) से शुरू होकर दूसरे दौर की जीवंत, शरीर-आधारित समझ (Prinz, Dreyfus, Johnson, Kiverstein) तक पहुँचती है। जैसे आज के text-only Large Language Models भाषा में तो Turing की परीक्षा में कमाल दिखाते हैं, लेकिन शरीर और वास्तविक दुनिया से जुड़ाव न होने के कारण वे आज भी Searle और Dreyfus की चुनौती का सामना करते हैं।',
          simpleDeepHi:
            'GE 1 के तीनों बड़े फ्रेमवर्क इस प्रकार हैं: (1) Classical Cognitivism (दिमाग = जन्मजात अमूर्त प्रतीकों का नियम-चालक, जहाँ शरीर सिर्फ बाहरी आवरण है); (2) Searle और Dreyfus का Grounding Crisis (जो दिखाता है कि कोरे नियम अर्थ और कुशल जुड़ाव नहीं दे सकते); और (3) Proxytype Empiricism व 4E Enactive Embodiment, जहाँ संवेदी सिमुलेशन, Image Schemas और दिमाग-शरीर-माहौल का गहरा तालमेल ही असली मानवीय बुद्धि की नींव बनता है।',
          layer1_whatIsIt:
            'Standing back across all four units of **GE 1 (*Introduction to Cognitive Science*)**, two distinct **paradigm shifts** define modern mind-science: moving *away* from **First-Generation Computationalism (`Turing–Chomsky–GOFAI–Fodor`: amodal inner symbol manipulation independent of flesh)** toward **Second-Generation Embodied–Enactive–Grounded Cognition (`Prinz, Dreyfus, Hooijmans & Keijzer, Kiverstein, Johnson`)**—while preserving critical respect for how abstract human language and simulation still operate!',
          layer2_whyItMattersAndAnalogy:
            'Think of how **modern autonomous AI architectures** try learning the world: pure **Large Language Models (`classical text-only syntactic masters`!)** echo **Alan Turing’s text-chat genius** while stumbling straight into **Searle’s Chinese Room (`1980`)** and **Dreyfus’s Frame Problem (`1999`)** whenever messy real physical gravity or common sense strikes! Meanwhile **Second-Generation Embodied Robotics** tries anchoring vision and grasp first inside living survival motion (`Hooijmans & Keijzer`), debating **Kiverstein’s** frontier: does adding robot arms *merely feed better proxytypes inside the brain (`Prinz/Conservative`)*, or reshape cognition permanently across **brain–body–world (`Radical Enactivism`)**?!',
          layer3_deepMechanism:
            'Synthesize **all three grand frameworks of GE 1** side-by-side:\n**(1) Classical Cognitivism (`Chomsky 1993`, `Fodor`, `GOFAI`):** Mind = innate modular **amodal symbol manipulator** (`syntax rules over abstract tokens`); Language = autonomous genetic `UG`; Body = irrelevant peripheral I/O plug.\n**(2) Moderate Empiricism / Conservative Embodiment (`Prinz 2002`, `Kay & Kempton 1984`, `Kiverstein Conservative`):** Rejects pure amodal symbols; builds concepts out of **sensory/motor proxytypes** (`inside the head!`), aided causally by lexical language strategies and gestures.\n**(3) Radical Phenomenological / Enactive Embodiment (`Dreyfus 1999`, `Hooijmans & Keijzer 2007`, `Kiverstein Radical`, `Johnson 1999`):** Dissolves sharp inner-vs.-outer divide: **cognition emerges dynamically across living biological loops (`metabolic survival + image schemas + absorbed world-coping`)**, making detached logic a rare derivative milestone built on bodily skill!',
          layer4_dialecticalObjections:
            'A balanced pluralist (`like Andy Clark’s later synthesis`) refuses blind dogmatism on *either* extreme: radical enactivism nails fast real-world sensorimotor action (`catching balls, opening doors`) yet struggles cleanly on **off-line abstract deduction (`doing calculus in a dark room`)**; classical representationalism nails pure formal logic yet breaks on **common-sense situated grounding**—calling for **grounded, multi-tiered cognitive architectures** uniting bodily coping with disciplined symbolic abstraction!',
          layer5_expertFrontierAndTrap:
            '**M.A./GE Exam Capstone Rule:** Always anchor debates across GE 1 using **four clear bridge terms**: *(1)* **Syntax vs. Semantics (`Turing/Searle`)**, *(2)* **Innate `UG` vs. Usage/Proxytype Grounding (`Chomsky/Tomasello/Prinz`)**, *(3)* **Know-That vs. Know-How / Biological Grounding (`Dreyfus/Hooijmans–Keijzer`)**, and *(4)* **Causal vs. Constitutive Embodiment (`Kiverstein/Johnson`)**!',
          primarySource: 'Full GE 1 Synthesis: Brook (2009), Turing, Searle, Chomsky, Kay/Kempton, Tomasello, Prinz, Dreyfus, Hooijmans & Keijzer, Kiverstein, Johnson',
          recallAnchor: '**GE 1 Arc:** `Classical Amodal Computation` (`Turing, Chomsky, GOFAI`) → `Searle/Dreyfus Grounding Crises` → `Proxytype Empiricism & 4E Enactive Embodiment` (`Prinz, Johnson, Kiverstein`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Mark Johnson’s Embodied-Reason Argument via Image Schemas & Conceptual Metaphor',
          proponent: 'Mark Johnson (1999)',
          sourceWork: '"Embodied reason," Perspectives on Embodiment, pp. 81–102',
          premises: [
            'P1 (Objectivist Premise): Classical Western philosophy claims genuine Reason, logical necessity (`e.g. Set containment`), and moral objectivity operate wholly free of bodily physiology.',
            'P2 (Empirical Image-Schema Reality): Cognitive linguistics reveals human abstract reasoning systematically deploys topological structures born inside bodily motion and gravity (**Container**, **Balance**, **Source–Path–Goal**, **Force**).',
            'P3 (Inferential Continuity): Conceptual metaphors do not add decorative synonyms; they actively map concrete physical spatial inferences (`"if X sits inside container A, and A sits inside B, X sits inside B"`) straight onto abstract deduction, law, and ethics.',
          ],
          bridgeRule:
            'Whenever the formal inferential structure of abstract reasoning preserves and derives directly from dynamic bodily sensorimotor schemas, Reason itself is constitutively embodied.',
          conclusion:
            'Therefore, the pure disembodied Reason of Cartesian–Kantian objectivism is a philosophical myth; human rationality is thoroughly embodied.',
          classicObjection:
            'Formal rationalists object that objective logical truths (`modus ponens`, prime numbers) hold universally regardless of whether evolved apes walk upright with balanced inner ears.',
          counterReply:
            'Johnson responds that pure truth-preservation without biological semantics floats empty—understanding *why* containment (`A ⊂ B`) or justice matters requires living organismic schemas evolved inside physical environments.',
          simpleSummaryHi:
            'Mark Johnson इस धारणा को खारिज करते हैं कि तर्क (Reason) शरीर से पूरी तरह अलग और अमूर्त होता है; cognitive linguistics दिखाती है कि हमारी अमूर्त सोच असल में **Image Schemas** (जैसे *Container*, *Balance*, *Path*) पर टिकी है जो शारीरिक अनुभव से बनते हैं और **Conceptual Metaphor** के जरिए न्याय व तर्क में ढलते हैं। Formal rationalists कहते हैं कि गणितीय सत्य इंसान के शरीर पर निर्भर नहीं होते, पर Johnson जवाब देते हैं कि बिना जैविक और शारीरिक अर्थ के औपचारिक चिन्ह बिल्कुल खोखले रहते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Julian Kiverstein’s Separation of Causal vs. Constitutive Embodiment',
          proponent: 'Julian Kiverstein (2012)',
          sourceWork: '"The Meaning of Embodiment," Topics in Cognitive Science 4(4): 740–758',
          premises: [
            'P1 (Minimal/Conservative View): Numerous theorists claim "embodiment" purely because bodily limbs, gestures, and modal brain regions *causally influence* internal neural symbolic computations.',
            'P2 (Radical/Enactive Challenge): Radical embodied theorists (`Thompson, Noë, Chemero`) contend real-time perception and thinking **span constitutively across tightly coupled brain–body–environment feedback loops** without requiring internal neural world-models.',
            'P3 (Methodological Consequence): Treating both views interchangeably hides a profound explanatory divide over whether mind lives inside neural skull-bounds (`body = helper`) or across dynamic organism–world engagement (`interaction = mind`).',
          ],
          bridgeRule:
            'Philosophical clarity in cognitive science requires isolating mere *causal biological influence* from genuine *constitutive cognitive boundaries*.',
          conclusion:
            'Therefore, "Embodied Cognition" divides fundamentally into **Conservative Body-Bounded** and **Radical Enactive** programs, each carrying opposite assumptions about mental representation.',
          classicObjection:
            'Critics (`Adams & Aizawa`) invoke the *Coupling–Constitution Fallacy*, charging radical enactivism confuses causal environment coupling with genuine cognitive constitution.',
          counterReply:
            'Kiverstein argues symmetric continuous feedback coupling (`eye–hand–world mutual constraint`) defies carving cleanly into isolated internal thinker vs. dead external prop.',
          simpleSummaryHi:
            'Julian Kiverstein दिखाते हैं कि ’embodiment’ को दो अलग अर्थों में लिया जाता है: **Conservative** मानता है कि शरीर सिर्फ खोपड़ी के अंदर के दिमाग की *मदद (causal influence)* करता है, जबकि **Radical Enactive** मानता है कि मस्तिष्क-शरीर-पर्यावरण का जुड़ाव खुद मन का *हिस्सा (constitutive)* है। Adams और Aizawa **Coupling–Constitution Fallacy** का आरोप लगाते हैं कि मदद करने वाली बाहरी चीज को मन का हिस्सा नहीं माना जा सकता, पर Kiverstein कहते हैं कि आंख-हाथ-दुनिया के लगातार दोतरफा जुड़ाव को अंदर-बाहर में नहीं तोड़ा जा सकता।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Conservative vs. Radical Embodiment',
          tradition: '4E Cognitive Science (Julian Kiverstein 2012)',
          literalMeaning: 'Body as neural helper versus body–world loop constituting mind.',
          technicalMeaning: 'Conservative embodiment retains inner neural representations while showing body states causally assist cognition; Radical enactive embodiment treats coupled organism–environment action itself as constitutive of cognition.',
          simpleMeaningHi:
            '**Conservative** दृष्टिकोण मानता है कि शरीर केवल खोपड़ी के भीतर के न्यूरल प्रतिनिधित्व की मदद करता है, जबकि **Radical Enactive** दृष्टिकोण मानता है कि जीव और पर्यावरण का सक्रिय जुड़ाव खुद ही संज्ञान (cognition) को रचता है। दोनों **Classical Amodal Disembodied AI** से अलग हैं।',
          contrastTerm: 'Classical Amodal Disembodied AI',
          sourceAnchor: 'Julian Kiverstein (2012), Topics in Cognitive Science 4(4): 740–758',
        },
        {
          term: 'Image Schemas',
          tradition: 'Embodied Philosophy & Cognitive Linguistics (Mark Johnson 1999)',
          literalMeaning: 'Pre-verbal kinesthetic spatial skeletons from bodily movement.',
          technicalMeaning: 'Dynamic cross-modal patterns emerging naturally from human bodily posture and force (`Container, Balance, Path, Compulsion`) structuring abstract conceptual metaphor and logic.',
          simpleMeaningHi:
            'ये हमारे शारीरिक अनुभव और चलने-फिरने से पैदा होने वाले गतिशील पैटर्न हैं—जैसे *Container*, *Balance*, *Path*, *Compulsion*—जो बाद में हमारी अमूर्त सोच और तर्क का ढांचा बनाते हैं। ये स्थिर चित्रों या **Abstract Fregean Rules** से बिल्कुल अलग हैं।',
          contrastTerm: 'Static Visual Pictures / Abstract Fregean Rules',
          sourceAnchor: 'Mark Johnson (1999), pp. 81–102',
        },
        {
          term: 'Conceptual Metaphor',
          tradition: 'Embodied Semantics (Johnson 1999; Lakoff)',
          literalMeaning: 'Systematic cognitive mapping across bodily and abstract domains.',
          technicalMeaning: 'Not casual literary ornament, but deep cognitive projection reusing concrete spatial/bodily sensorimotor topology (`"Argument is War"`, `"Justice is Balance"`) to reason about abstract domains.',
          simpleMeaningHi:
            'यह केवल कविता का अलंकार नहीं है, बल्कि एक गहरी संज्ञानात्मक प्रक्रिया है जो शारीरिक और स्थानिक अनुभवों (’तर्क एक युद्ध है’, ’न्याय एक तराजू है’) का उपयोग करके अमूर्त विषयों पर विचार करने में मदद करती है। यह सिर्फ **Dead Literal Dictionary Ambiguity** नहीं है।',
          contrastTerm: 'Dead Literal Dictionary Ambiguity',
          sourceAnchor: 'Mark Johnson (1999), pp. 81–102',
        },
        {
          term: 'Coupling–Constitution Objection',
          tradition: 'Philosophy of Extended & Embodied Mind (Kiverstein 2012 discussion)',
          literalMeaning: 'Warning against confusing causal support with constituent membership.',
          technicalMeaning: 'Analytic critique (`Adams & Aizawa / Rupert`) charging radical embodiment mistakenly infers external tools or environments literally *are* part of mind merely because they causally interact tightly with brains.',
          simpleMeaningHi:
            'यह विश्लेषणात्मक आलोचना (*Adams & Aizawa / Rupert*) कहती है कि radical embodiment वाले लोग इस बात की गलती करते हैं कि जो बाहरी औजार या पर्यावरण दिमाग की *मदद (causal support)* करते हैं, उन्हें ही सीधे मन का *हिस्सा (constituent)* मान लेते हैं। यह **Sensorimotor Enactive Loop Constitution** को चुनौती देती है।',
          contrastTerm: 'Sensorimotor Enactive Loop Constitution',
          sourceAnchor: 'Kiverstein (2012), Topics in Cognitive Science 4(4)',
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
        topic: 'Andrew Brook (2009): Philosophy IN vs. Philosophy OF Cognitive Science',
        sourceAnchor: 'Andrew Brook (2009), Topics in Cognitive Science 1(2): 216–230',
        stem: 'According to **Andrew Brook (2009)**, how does **Philosophy *in* Cognitive Science** differ fundamentally from **Philosophy *of* Cognitive Science**?',
        stemHi: '**Andrew Brook (2009)** के अनुसार, **Philosophy *in* Cognitive Science** बुनियादी रूप से **Philosophy *of* Cognitive Science** से कैसे अलग है?',
        options: [
          'Philosophy *in* cognitive science develops first-order theories/architectures inside the science itself (`mind, consciousness, representation`), whereas Philosophy *of* cognitive science audits its concepts, methods, and explanatory limits at a second-order level.',
          'Philosophy *in* cognitive science bans empirical experiments, whereas Philosophy *of* cognitive science administers MRI scanners.',
          'Philosophy *in* cognitive science covers only ancient Greek mythology, while Philosophy *of* covers modern statistics.',
          'Brook argues there is zero legitimate distinction between the two enterprises.',
        ],
        optionsHi: [
          'Philosophy *in* cognitive science खुद विज्ञान के भीतर रहकर पहले स्तर के सिद्धांत/संरचनाएं (मन, चेतना, प्रतिनिधित्व) बनाती है, जबकि Philosophy *of* cognitive science दूसरे स्तर पर उसकी अवधारणाओं, तरीकों और सीमाओं की जांच करती है।',
          'Philosophy *in* cognitive science अनुभवजन्य प्रयोगों पर रोक लगाती है, जबकि Philosophy *of* cognitive science MRI स्कैनर चलाती है।',
          'Philosophy *in* cognitive science सिर्फ प्राचीन ग्रीक पौराणिक कथाओं को देखती है, जबकि Philosophy *of* आधुनिक सांख्यिकी को।',
          'Brook का तर्क है कि इन दोनों कार्यों के बीच कोई वैध अंतर नहीं है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Brook (`pp. 216–230`) draws this crisp boundary: philosophers working **IN** cognitive science (`Fodor, Dennett, Chalmers`) collaborate inside core theory-building (`cognitive architecture, consciousness`), while philosophers **OF** cognitive science act as philosophers of science evaluating explanatory validity, reduction, and conceptual confusion.',
        teachingTakeaway:
          '**Brook’s Two Roles:** Philosophy **IN** = First-order mind architect; Philosophy **OF** = Second-order methodological auditor.',
        explanationHi:
          'Brook (pp. 216–230) यह साफ रेखा खींचते हैं: विज्ञान **IN** के दार्शनिक (जैसे Fodor, Dennett) मन के मॉडल बनाने में हाथ बंटाते हैं, जबकि **OF** के दार्शनिक विज्ञान के तरीकों और दावों की समीक्षा (audit) करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Methodological Swap',
            whyTempting:
              'Guesses philosophers either hate labs or run scanners.',
            refutation:
              'Philosophers *collaborate conceptually* with lab researchers without running literal MRI hardware!',
          },
          2: {
            trapName: 'Arbitrary Chronology Split',
            whyTempting:
              'Fabricates historical periods.',
            refutation:
              'Both modes belong solidly inside modern post-1950s interdisciplinary cognitive science.',
          },
          3: {
            trapName: 'Flattening Distinction',
            whyTempting:
              'Ignores Brook’s exact title.',
            refutation:
              'Brook’s title itself—*"Philosophy **in** and Philosophy **of** Cognitive Science"*—centers this exact split!',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Alan Turing (1950): The Consciousness & Lady Lovelace Objections',
        sourceAnchor: 'Alan Turing (1950), Mind 59: 433–460',
        stem: 'How does **Alan Turing (1950)** answer the **"Consciousness Objection"** (*"No machine can truly feel sadness over an unsuccessful sonnet or enjoy strawberries and cream"*), and how does he counter **Lady Lovelace’s Objection** (*"Machines never originate anything beyond what we order"*)?',
        stemHi: '**Alan Turing (1950)** **"Consciousness Objection"** (*’कोई मशीन अधूरे सॉनेट पर उदासी या स्ट्रॉबेरी-क्रीम का स्वाद महसूस नहीं कर सकती’*) और **Lady Lovelace’s Objection** (*’मशीनें हमारे आदेश से परे कुछ नया नहीं रचतीं’*) का क्या जवाब देते हैं?',
        options: [
          'He concedes machines can never learn anything new and argues sonnets are mathematically pointless.',
          'He counters Consciousness via **other-minds parity** (`otherwise we slip into solipsism doubting other humans feel too!`), and counters Lady Lovelace via **learning "Child Machines"** capable of surprising creators through experience.',
          'He proves digital computers already possess biological hormones secreting dopamine.',
          'He declares only human chess grandmasters deserve moral standing.',
        ],
        optionsHi: [
          'वे मान लेते हैं कि मशीनें कभी कुछ नया नहीं सीख सकतीं और कहते हैं कि सॉनेट गणितीय रूप से बेकार हैं।',
          'वे Consciousness के लिए **other-minds parity** देते हैं (वरना हम *solipsism* में फंसकर दूसरे इंसानों की भावना पर भी शक करेंगे!), और Lady Lovelace के जवाब में सीखने वाली **"Child Machines"** की बात करते हैं जो अनुभव से अपने निर्माताओं को भी चौंका सकती हैं।',
          'वे साबित करते हैं कि डिजिटल कंप्यूटर में पहले से ही डोपामिन बनाने वाले जैविक हार्मोन होते हैं।',
          'वे घोषणा करते हैं कि केवल शतरंज के मानव ग्रैंडमास्टर ही नैतिक सम्मान के हकदार हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Classic **Mind (1950)** precision! Against **Jefferson’s Consciousness Objection**, Turing warns pushing *"must feel emotions from inside to verify thought"* traps us inside **solipsism** (`we never verify other people’s inner feelings except via rich dialogue/behavior!`). Against **Lady Lovelace**, Turing invents adaptive **Child-Machine education** where evolving learning programs shock programmers with unexpected behavior!',
        teachingTakeaway:
          '**Turing’s Rebuttals:** `Consciousness objection` → Avoids **solipsism**; `Lady Lovelace` → **Child-Machine learning** surprises designers!',
        explanationHi:
          'Turing का *Mind (1950)* वाला जवाब बहुत सटीक है: अंदरूनी एहसास की जिद हमें **solipsism** की तरफ ले जाती है, और **Child Machines** जैसे लर्निंग प्रोग्राम अपने बनाने वालों को भी चौंका सकते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Defeatist Inversion',
            whyTempting:
              'Assumes Turing accepts Lovelace’s limit.',
            refutation:
              'Turing explicitly predicts machines surprise creators regularly (`setting up modern ML!`).',
          },
          2: {
            trapName: 'Biological Absurdity',
            whyTempting:
              'Invents computer chemistry.',
            refutation:
              'Turing focuses purely on **discrete digital symbolic computation**, never wet hormones.',
          },
          3: {
            trapName: 'Irrelevant Distractor',
            whyTempting:
              'Mentions chess trivia.',
            refutation:
              'Unrelated to Jefferson’s or Lovelace’s challenges.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'John Searle (1980): Countering the Systems Reply',
        sourceAnchor: 'John Searle (1980), BBS 3: 417–424',
        stem: 'When critics pose the **"Systems Reply"** to the Chinese Room (*"Sure, you the individual man don’t understand Mandarin—but the WHOLE ROOM system, including the rulebook and paper slips, does understand Mandarin!"*), how does **John Searle (1980)** demolish this defense?',
        stemHi: 'जब आलोचक Chinese Room के खिलाफ **"Systems Reply"** रखते हैं (*’ठीक है, तुम अकेले आदमी चीनी नहीं समझते—लेकिन नियम-पुस्तिका और पर्चियों सहित पूरा कमरा सिस्टम तो चीनी समझता है!’*), तो **John Searle (1980)** इस बचाव को कैसे ध्वस्त करते हैं?',
        options: [
          'By arguing physical paper slips always catch fire inside computational rooms.',
          'By surrendering completely and admitting the whole building learns Chinese effortlessly.',
          'By letting the English speaker **memorize the entire rulebook and work completely in an open field**: even though he now *is* the whole formal system internally, he still understands zero Chinese!',
          'By insisting human brains run strictly using non-physical ghostly ectoplasm.',
        ],
        optionsHi: [
          'यह कहकर कि कंप्यूटेशनल कमरों के अंदर कागज की पर्चियों में हमेशा आग लग जाती है।',
          'पूरी तरह हार मानकर और यह स्वीकार करके कि पूरी इमारत बिना मेहनत के चीनी सीख लेती है।',
          'अंग्रेजी बोलने वाले व्यक्ति को **पूरी नियम-पुस्तिका याद करवाकर और खुले मैदान में काम करवाकर**: भले ही अब वह *खुद* अंदर से पूरा औपचारिक सिस्टम बन गया है, फिर भी उसे चीनी की रत्ती भर समझ नहीं आती!',
          'इस बात पर जोर देकर कि मानव मस्तिष्क केवल गैर-भौतिक भूतिया तत्व (ectoplasm) से चलते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Searle’s ingenious counter-move collapses the entire room directly inside one person’s skull: let the person memorize every lookup rule and squiggle table inside an open field. Now *person = whole formal system*, yet **purely syntactic symbol manipulation still yields zero semantic comprehension of Mandarin**!',
        teachingTakeaway:
          '**Searle’s Systems Counter:** Memorize the whole rulebook (`become the whole system!`) → still zero semantics (**syntax ⇏ semantics**)!',
        explanationHi:
          'Searle पूरे कमरे को एक ही इंसान के दिमाग में समेट देते हैं: नियम याद करके खुले मैदान में खड़ा व्यक्ति अब खुद पूरा **system** है, फिर भी उसे कुछ समझ नहीं आता—यानी **syntax ⇏ semantics**।',
        distractorAnalysis: {
          0: {
            trapName: 'Comedic Non-Sequitur',
            whyTempting:
              'Arbitrary joke.',
            refutation:
              'Zero philosophical connection.',
          },
          1: {
            trapName: 'Debate Inversion',
            whyTempting:
              'Thinks Systems Reply won Searle over.',
            refutation:
              'Searle fiercely refuted the Systems Reply via his *open-field memorization* twist!',
          },
          3: {
            trapName: 'Cartesian Dualist Caricature',
            whyTempting:
              'Common misattribution against Searle.',
            refutation:
              'Searle defends **Biological Naturalism (`living neurobiology causes mind`)**, emphatically rejecting ghostly substance dualism!',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Strong AI, Weak AI & Biological Naturalism (Searle 1980)',
        sourceAnchor: 'John Searle (1980), BBS 3: 417–424',
        stem: 'Inspect three claims about **John Searle’s (1980)** critique in *Minds, Brains, and Programs*:\n(I) Searle accepts **Weak AI** (`viewing computer simulations as invaluable instruments for testing hypotheses about mind`) while rejecting **Strong AI** (`viewing programmed computers literally as understanding minds`).\n(II) According to Searle, attaching mechanical robot arms and digital cameras onto the Chinese Room instantly converts syntactic rules into genuine semantic understanding.\n(III) Searle affirms **Biological Naturalism**, maintaining consciousness and intentionality emerge from specific causal properties of physical brains (`analogous to stomachs digesting food`), not purely abstract software.\nWhich claims are accurate?',
        stemHi: '*Minds, Brains, and Programs* में **John Searle (1980)** की आलोचना से जुड़े तीन कथनों की जांच करें:\n(I) Searle **Weak AI** (कंप्यूटर सिमुलेशन को मन के सिद्धांत परखने का उपयोगी औजार मानना) को स्वीकार करते हैं, जबकि **Strong AI** (प्रोग्राम्ड कंप्यूटर को सचमुच समझने वाला मन मानना) को खारिज करते हैं।\n(II) Searle के अनुसार, Chinese Room में यांत्रिक रोबोट हाथ और डिजिटल कैमरे जोड़ते ही सिंटैक्टिक नियम तुरंत असली अर्थ (semantic understanding) में बदल जाते हैं।\n(III) Searle **Biological Naturalism** का समर्थन करते हैं, यानी चेतना और आशय (intentionality) सॉफ्टवेयर से नहीं बल्कि भौतिक मस्तिष्क के खास जैविक गुणों से निकलते हैं (जैसे पेट भोजन पचाता है)।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) only',
          '(I), (II), and (III)',
          '(I) and (III) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II)',
          '(I), (II), और (III)',
          'केवल (I) और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (III) represent Searle’s exact positions in `BBS 1980` (`Weak AI = yes; Strong AI = no; Biological Naturalism = brain causation matters`). Statement (II) flips Searle’s rebuttal of the **Robot Reply** totally upside-down: cameras just feed more uninterpreted symbols into the identical rulebook without producing real semantics!',
        teachingTakeaway:
          '**Searle Guard:** **Weak AI** (`tool`) ✅ | **Strong AI** (`program = mind`) ❌ | **Robot Reply** (`cams just add blind shapes`) ❌.',
        explanationHi:
          '(I) और (III) Searle (1980) की सटीक स्थिति हैं। कथन (II) उनके **Robot Reply** के खंडन को उल्टा कर देता है क्योंकि कैमरे लगाने से भी कमरे के भीतर मौजूद आदमी को सिर्फ नए अनजान प्रतीक ही मिलते हैं, असली अर्थ नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Positive Theory',
            whyTempting:
              'Verified Strong/Weak split, ignored positive brain view.',
            refutation:
              '(III) states Searle’s exact positive thesis (`Biological Naturalism`) answering "well what *does* cause mind?"',
          },
          1: {
            trapName: 'Robot Reply Inversion',
            whyTempting:
              'Assumes robotics solved Searle’s puzzle cleanly.',
            refutation:
              'Searle explicitly **refuted** the Robot Reply by noting sensory wires still hand uninterpreted bits to the room operator!',
          },
          2: {
            trapName: 'Missed (II) Inversion',
            whyTempting:
              'Included the Robot Reply mistakenly as Searle’s own view.',
            refutation:
              'In `BBS 1980`, the Robot Reply is an *objection* raised by critics (`Fodor/Berkeley`), NOT accepted by Searle!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Brain Simulator Reply vs. Real Causal Powers (Searle 1980)',
        sourceAnchor: 'John Searle (1980), BBS 3: 417–424',
        stem: '**Assertion (A):** In **Searle (1980)**, even a detailed computer simulation modeling every single firing pattern of human neural synapses (**The Brain Simulator Reply**) fails to possess literal semantic understanding or consciousness.\n**Reason (R):** For Searle, a formal simulation of a physical process preserves only formal causal structure without duplicating actual biological neuro-causal powers—just as running a flawless hurricane or stomach-digestion simulation inside a computer never wets the room or digests real pizza.',
        stemHi: '**Assertion (A):** **Searle (1980)** के अनुसार, मानव मस्तिष्क के न्यूरॉन्स के हर सिग्नल की नकल करने वाला विस्तृत कंप्यूटर सिमुलेशन (**The Brain Simulator Reply**) भी असली अर्थ-समझ या चेतना नहीं रखता।\n**Reason (R):** Searle के लिए, किसी भौतिक प्रक्रिया का औपचारिक सिमुलेशन केवल रूप की नकल करता है, असली जैविक कारण-शक्ति की नकल नहीं—ठीक वैसे ही जैसे कंप्यूटर में तूफान या पेट के पाचन का सटीक सिमुलेशन चलाने से कमरा गीला नहीं होता या असली पिज्जा नहीं पचता।',
        options: [
          'Both (A) and (R) are true, and (R) reproduces Searle’s exact simulation-vs.-duplication distinction.',
          'Both (A) and (R) are true, yet (R) rejects Biological Naturalism.',
          '(A) is false because Searle thinks silicon neuron simulations feel genuine Chinese poetry.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) Searle के simulation बनाम duplication वाले सटीक फर्क को दोहराता है।',
          '(A) और (R) दोनों सही हैं, फिर भी (R) Biological Naturalism को खारिज करता है।',
          '(A) गलत है क्योंकि Searle मानते हैं कि सिलिकॉन न्यूरॉन सिमुलेशन असली चीनी कविता महसूस करते हैं।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Assertion (A) and Reason (R) state Searle’s devastating distinction between **formal simulation (`weather/digestion software`)** and **real physical causal duplication**: simulating brain synapses formally via water-pipes or silicon toggles fails identically for the exact reason a simulated milk-stomach never digests real milk!',
        teachingTakeaway:
          '**Simulation ≠ Duplication (`Searle`):** Hurricane software doesn’t soak keyboards → Brain-firing software doesn’t literally *understand* without neurobiological causation!',
        explanationHi:
          'दोनों कथन बिल्कुल सही हैं और Searle के मशहूर **Simulation ≠ Duplication** तर्क को रखते हैं: आग या तूफान का सॉफ्टवेयर किसी को जलाता या भिगोता नहीं, उसी तरह दिमाग का सॉफ्टवेयर बिना जैविक शक्ति के सोच नहीं सकता।',
        distractorAnalysis: {
          1: {
            trapName: 'Internal Misreading',
            whyTempting:
              'Forgot what (R) implies.',
            refutation:
              '(R) is literally the core pillar supporting **Biological Naturalism**!',
          },
          2: {
            trapName: 'Strong-AI Attribution',
            whyTempting:
              'Confuses Searle with functionalists.',
            refutation:
              'Searle attacks Brain Simulator precisely via his water-pipe analogy!',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Ignores primary text.',
            refutation:
              'Verified directly in `BBS 1980` (`pp. 421–422`).',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Chomsky (1993): Poverty of the Stimulus & I-Language',
        sourceAnchor: 'Noam Chomsky (1993), pp. 513–534',
        stem: 'What central empirical mystery does **Noam Chomsky’s (1993) "Poverty of the Stimulus"** (`Plato’s Problem`) highlight to argue for an innate **Universal Grammar (`UG`)**?',
        stemHi: '**Noam Chomsky (1993)** जन्मजात **Universal Grammar (`UG`)** के पक्ष में तर्क देने के लिए किस मुख्य अनुभवजन्य रहस्य **"Poverty of the Stimulus"** (*Plato’s Problem*) को उजागर करते हैं?',
        options: [
          'Adult parents teach infants formal Aristotelian logic syllogisms continuously from birth.',
          'Young children effortlessly master intricate, structure-dependent grammatical rules despite receiving finite, noisy, fragmentary spoken input lacking explicit systematic error correction.',
          'All humans are born already knowing exact English and Mandarin dictionary vocabulary words.',
          'Human brains contain zero specialized biological organization for syntax whatsoever.',
        ],
        optionsHi: [
          'माता-पिता जन्म से ही शिशुओं को लगातार अरस्तू के औपचारिक तर्कशास्त्र के नियम पढ़ाते हैं।',
          'छोटे बच्चे सीमित, शोरगुल वाले और अधूरे भाषाई इनपुट (और बिना नियमित गलती-सुधार) के बावजूद बड़ी आसानी से जटिल और संरचना-आधारित व्याकरण के नियमों में महारत हासिल कर लेते हैं।',
          'सभी इंसान जन्म से ही अंग्रेजी और मंदारिन शब्दकोश के सारे शब्द पहले से जानकर पैदा होते हैं।',
          'मानव मस्तिष्क में सिंटैक्स के लिए किसी भी तरह का विशेष जैविक संगठन नहीं होता।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Chomsky’s **Poverty of the Stimulus** points out a striking input–output asymmetry: children never hear negative evidence for subtle syntactic constraints (`yet never guess naive linear word-moving rules!`), leading Chomsky to posit an innate genetic **Language Faculty (`Universal Grammar` / `I-language`)**.',
        teachingTakeaway:
          '**Poverty of the Stimulus (`Chomsky`):** `Meager/noisy childhood input` ≪ `Rich effortless syntactic competence` ⇒ **Innate Universal Grammar (`UG`)**.',
        explanationHi:
          'Chomsky का **Poverty of the Stimulus** दिखाता है कि बच्चे को जितना कम और बिखरा हुआ इनपुट मिलता है, उसकी तुलना में उसकी व्याकरण की समझ बहुत गहरी होती है—इसलिए दिमाग में जन्मजात **UG** होना चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Factual Inversion',
            whyTempting:
              'Imagines heavy formal schooling creates grammar.',
            refutation:
              'Parents rarely lecture toddlers on hierarchical parse trees—yet toddlers master syntax effortlessly!',
          },
          2: {
            trapName: 'Vocabulary Nativism Caricature',
            whyTempting:
              'Confuses innate grammar constraints with innate dictionary words.',
            refutation:
              'Babies obviously learn specific words (`"dog"`, `"kutta"`) from environment while innate **UG** constrains structural principles!',
          },
          3: {
            trapName: 'Anti-Nativist Opposite',
            whyTempting:
              'States Tomasello/empiricism instead of Chomsky.',
            refutation:
              'Directly contradicts Chomsky’s core biolinguistic premise.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Ibbotson & Tomasello (2016): Refuting Universal Grammar',
        sourceAnchor: 'Ibbotson & Tomasello (2016), Scientific American 315(5): 70–75',
        stem: 'In *"Language in a New Key"* (*Scientific American*, 2016), how do **Paul Ibbotson and Michael Tomasello** explain children’s language mastery *after* rejecting **Chomsky’s Universal Grammar (`UG`)**?',
        stemHi: '*"Language in a New Key"* (*Scientific American*, 2016) में, **Chomsky के Universal Grammar (`UG`)** को खारिज करने के बाद **Paul Ibbotson और Michael Tomasello** बच्चों के भाषा सीखने को कैसे समझाते हैं?',
        options: [
          'By returning strictly to B. F. Skinner’s blind conditioned pigeon pecking (`zero social awareness`).',
          'By claiming children invent random private syntax completely independent of social dialogue.',
          'Through two evolved **domain-general human capacities**: **Intention-Reading** (`shared joint attention decoding speakers’ goals`) and **Statistical Pattern-Finding** (`gradual construction-grammar generalization across real utterances`).',
          'By proving all ~7,000 world languages share identical rigid English word order.',
        ],
        optionsHi: [
          'सीधे B. F. Skinner के बिना सामाजिक समझ वाले कबूतर-अनुबंधन (conditioned pecking) पर लौटकर।',
          'यह दावा करके कि बच्चे सामाजिक संवाद से पूरी तरह अलग अपनी निजी मनमानी व्याकरण बना लेते हैं।',
          'दो विकसित **domain-general मानवीय क्षमताओं** के जरिए: **Intention-Reading** (बोलने वाले के इरादे को साझा ध्यान से समझना) और **Statistical Pattern-Finding** (असली बातचीत से धीरे-धीरे निर्माण-व्याकरण सीखना)।',
          'यह साबित करके कि दुनिया की सभी ~7,000 भाषाओं में एक जैसा सख्त अंग्रेजी शब्द-क्रम होता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Ibbotson & Tomasello (`pp. 70–75`) explicitly separate usage-based cognitive linguistics from old behaviorism: kids bring sharp social **Intention-Reading** (`unlike chimps, toddlers follow pointing & shared social goals`) plus **Pattern-Finding** (`abstracting flexible constructions from concrete speech`), explaining vast cross-linguistic diversity without rigid innate `UG`!',
        teachingTakeaway:
          '**Usage-Based Pair (`Tomasello 2016`):** **Intention-Reading** + **Pattern-Finding** (`+ vast ~7,000-language diversity`) replaces **Universal Grammar**!',
        explanationHi:
          'Ibbotson और Tomasello (pp. 70–75) स्पष्ट करते हैं कि बच्चे सामाजिक रूप से दूसरों के इरादे पढ़ते हैं (**Intention-Reading**) और आंकड़ों/पैटर्न को पकड़ते हैं (**Pattern-Finding**)—जिससे ~7,000 भाषाओं की विविधता बिना UG के समझ आती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Skinner Strawman',
            whyTempting:
              'Assumes non-Chomskyan equals old 1950s behaviorism.',
            refutation:
              'Tomasello emphasizes rich **social-cognitive intention reading**—miles beyond stimulus-response conditioning!',
          },
          1: {
            trapName: 'Private Solipsism Error',
            whyTempting:
              'Ignores communicative roots.',
            refutation:
              'Usage-based grammar arises *precisely* from communicative coordination with caregivers!',
          },
          3: {
            trapName: 'Cross-Linguistic Opposite',
            whyTempting:
              'Contradicts Tomasello’s empirical argument.',
            refutation:
              'Vast typological diversity across 7,000 languages is literally Tomasello’s chief weapon *against* `UG`!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Kay & Kempton (1984): English vs. Tarahumara & The Name Strategy',
        sourceAnchor: 'Kay & Kempton (1984), American Anthropologist 86(1): 65–79',
        stem: 'What critical lesson did **Kay & Kempton (1984)** uncover across Experiments 1 and 2 comparing **English** (`separating "green" and "blue"`) and **Tarahumara** (`unifying both under *siyóname*`) speakers on color triads?',
        stemHi: '**Kay और Kempton (1984)** ने **English** (जो ’green’ और ’blue’ को अलग करती है) और **Tarahumara** (जो दोनों को *siyóname* कहती है) बोलने वालों पर रंगों के दो प्रयोगों (Experiments 1 और 2) में क्या महत्वपूर्ण सबक खोजा?',
        options: [
          'English speakers suffer permanent physiological retinal mutations altering blue–green cones.',
          'Tarahumara speakers are colorblind and cannot tell green chips from blue chips apart.',
          'English speakers failed completely on every triad whenever words were printed aloud.',
          'English speakers exaggerated differences across the `green/blue` threshold via **The Name Strategy** (`Experiment 1`), yet that Whorfian distortion vanished once lexical labeling tricks were neutralized (`Experiment 2`), confirming **moderate relativity**, not rigid determinism.',
        ],
        optionsHi: [
          'अंग्रेजी बोलने वालों की आंखों में नीले-हरे शंकु बदलने वाले स्थायी शारीरिक उत्परिवर्तन (mutations) होते हैं।',
          'Tarahumara बोलने वाले वर्णांध (colorblind) होते हैं और हरे व नीले चिप्स में फर्क नहीं कर सकते।',
          'जब भी शब्द जोर से बोले गए, अंग्रेजी बोलने वाले हर तिकड़ी (triad) में पूरी तरह असफल रहे।',
          'अंग्रेजी बोलने वालों ने **The Name Strategy** के जरिए `green/blue` की सीमा पर अंतर बढ़ा-चढ़ाकर देखा (`Experiment 1`), लेकिन शब्दों के लेबल हटाने पर यह Whorfian झुकाव गायब हो गया (`Experiment 2`)—जिससे कठोर नियतिवाद नहीं बल्कि **moderate relativity** साबित हुई।',
        ],
        correctIndex: 3,
        correctExplanation:
          'This two-step design makes Kay & Kempton (1984) a classic (`pp. 65–79`): **Exp. 1** vindicates Whorf moderately (`English speakers lean on verbal category labels *"green vs. blue"* while Tarahumara judges track physical spacing`), while **Exp. 2** refutes hard determinism (`neutralizing lexical boundary names instantly restores English performance to clean physical parity!`).',
        teachingTakeaway:
          '**Kay & Kempton 2-Step:** `Exp. 1 Name Strategy bias` ✅ + `Exp. 2 Reversible under re-framing` ✅ = **Moderate Whorfian Relativity**.',
        explanationHi:
          'यह दो-चरणीय प्रयोग (pp. 65–79) साबित करता है कि भाषा हमारी सोच को थोड़ा मोड़ती जरूर है (**Name Strategy**), पर हमें अंधा नहीं बनाती क्योंकि निर्देश बदलने पर यह असर पलट जाता है (**Moderate Whorfian Relativity** )।',
        distractorAnalysis: {
          0: {
            trapName: 'Retinal Mutation Myth',
            whyTempting:
              'Overstates strong determinism.',
            refutation:
              'Eyesight cones remain biologically identical; Exp. 2 wipes out bias instantly!',
          },
          1: {
            trapName: 'Linguistic-Deficit Myth',
            whyTempting:
              'Confuses missing lexical split with blindness.',
            refutation:
              'Tarahumara speakers perceived color spacing **more accurately** than English speakers in Exp. 1!',
          },
          2: {
            trapName: 'Total Failure Distractor',
            whyTempting:
              'Exaggerates error.',
            refutation:
              'Blocking Name Strategy *improved* unbiased judgment in Exp. 2.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Jesse Prinz (2002): Proxytypes vs. Fodorian Amodal Concepts',
        sourceAnchor: 'Jesse J. Prinz (2002), Cognition 84(2): 207–231',
        stem: 'How does **Jesse Prinz’s (2002)** theory of **Proxytypes (`Concept Empiricism`)** differ from *both* **John Locke’s naive mental images** and **Jerry Fodor’s amodal Mentalese**?',
        stemHi: '**Jesse Prinz (2002)** का **Proxytypes (`Concept Empiricism`)** का सिद्धांत **John Locke की सरल मानसिक तस्वीरों** और **Jerry Fodor की अमूर्त (amodal) Mentalese**—*दोनों* से कैसे अलग है?',
        options: [
          'Unlike Locke’s rigid static pictures, **Proxytypes** are dynamic, context-sensitive **multimodal perceptual/motor/affective simulations** activated in working memory; unlike Fodor’s disembodied abstract symbols, concepts stay grounded in **sensory–bodily brain modalities**.',
          'Prinz claims human brains store infinite amodal ASCII spreadsheets with zero perceptual cortex activity.',
          'Prinz argues abstract concepts like *"justice"* or *"truth"* are completely impossible for humans to think.',
          'Prinz affirms humans share identical fixed mental pictures frozen identically across every task.',
        ],
        optionsHi: [
          'Locke की स्थिर तस्वीरों के उलट, **Proxytypes** working memory में सक्रिय होने वाले गतिशील, संदर्भ-संवेदनशील **multimodal perceptual/motor/affective simulations** हैं; और Fodor के शरीर-रहित अमूर्त चिन्हों के उलट, अवधारणाएं **संवेदी-शारीरिक मस्तिष्क प्रणालियों** से जुड़ी रहती हैं।',
          'Prinz का दावा है कि मानव मस्तिष्क बिना किसी संवेदी हिस्से की गतिविधि के अनंत amodal ASCII स्प्रेडशीट रखते हैं।',
          'Prinz का तर्क है कि *’justice’* या *’truth’* जैसी अमूर्त अवधारणाओं को सोचना इंसानों के लिए बिल्कुल असंभव है।',
          'Prinz मानते हैं कि सभी इंसान हर काम में बिल्कुल एक जैसी जमी हुई मानसिक तस्वीरें साझा करते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Prinz’s `2002` rehabilitation (`pp. 207–231`) rescues empiricism gracefully by avoiding 17th-century blurry snapshot traps (`proxytypes tailor dynamically to context`) while citing brain-imaging and behavioral evidence against pure **amodal Fodorian Mentalese** (`showing visual, auditory, somatic, and affective simulation active even during abstract reasoning!`).',
        teachingTakeaway:
          '**Prinz (2002):** `Dynamic Multimodal Simulations (Proxytypes)` ≠ static Lockean snapshots ≠ disembodied amodal Fodorian `#SYMBOLS#`.',
        explanationHi:
          'Prinz (2002, pp. 207–231) अनुभववाद को नया रूप देते हैं: उनकी अवधारणाएं न तो Locke की धुंधली फोटो हैं और न ही Fodor के शरीर-विहीन `#SYMBOLS#`, बल्कि मस्तिष्क में चलने वाले गतिशील बहु-संवेदी सिमुलेशन हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Amodal Fodor Swap',
            whyTempting:
              'Restates the exact theory Prinz attacks!',
            refutation:
              'Fodor’s disembodied Mentalese is **Prinz’s chief target**!',
          },
          2: {
            trapName: 'Abstract Nihilism Myth',
            whyTempting:
              'Assumes empiricists give up on abstract thought.',
            refutation:
              'Prinz specifically explains abstract concepts via **somatic–affective and relational sensory grounding**!',
          },
          3: {
            trapName: 'Static Picture Trap',
            whyTempting:
              'Repeats Berkeley’s critique of Locke.',
            refutation:
              'Prinz’s *context-variable* proxytypes solve static rigid-picture objections directly.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Cross-Unit 2 Synthesis: Chomsky, Tomasello, Prinz & Kay/Kempton',
        sourceAnchor: 'Chomsky (1993); Kay & Kempton (1984); Ibbotson & Tomasello (2016); Prinz (2002)',
        stem: 'Consider three claims regarding **Unit 2 (*Language and Mind*)**:\n(I) **Ibbotson & Tomasello (2016)** align conceptually with **Jesse Prinz’s (2002)** empiricist spirit by shifting explanation away from a rigid, innate, domain-specific formal module (`UG / amodal Mentalese`) toward flexible, experience-grounded cognition (`usage-based social intention + multimodal proxytypes`).\n(II) **Chomsky (1993)** urges linguistics to prioritize external social speech communities (**E-Language**) over internal brain-computational grammar (**I-Language**).\n(III) **Kay & Kempton (1984)** demonstrate that vocabulary creates *soft cognitive bias* via **The Name Strategy** without producing permanent visual blindness.\nWhich statements are valid?',
        stemHi: '**Unit 2 (*Language and Mind*)** के बारे में इन तीन कथनों पर विचार करें:\n(I) **Ibbotson और Tomasello (2016)** एक सख्त, जन्मजात, औपचारिक मॉड्यूल (`UG / amodal Mentalese`) के बजाय लचीले और अनुभव-आधारित संज्ञान (`usage-based social intention + multimodal proxytypes`) की ओर मुड़कर **Jesse Prinz (2002)** की अनुभववादी भावना से जुड़ते हैं।\n(II) **Chomsky (1993)** भाषाविज्ञान से आग्रह करते हैं कि वह आंतरिक मस्तिष्क-व्याकरण (**I-Language**) के ऊपर बाहरी सामाजिक बोलचाल (**E-Language**) को प्राथमिकता दे।\n(III) **Kay और Kempton (1984)** दिखाते हैं कि शब्दावली **The Name Strategy** के जरिए *हल्का संज्ञानात्मक झुकाव* पैदा करती है, बिना कोई स्थायी दृष्टिहीनता लाए।\nकौन-से कथन सही हैं?',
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
          '(I) and (III) capture Unit 2’s core analytical landscape cleanly (`empiricist/usage alignment + Kay/Kempton moderate Whorfianism`). Statement (II) flips Chomsky (1993) completely backwards: **Chomsky champions `I-Language`** (`individual internal brain-state`) and dismisses external `E-Language` as scientifically unsystematic!',
        teachingTakeaway:
          '**Chomsky’s Flip Guard:** `Chomsky = I-Language` (`Internal/Individual`) **OVER** `E-Language` (`External corpus`).',
        explanationHi:
          '(I) और (III) Unit 2 के मुख्य विचारों को बिल्कुल ठीक पकड़ते हैं। कथन (II) Chomsky (1993) की बात को उल्टा लिख देता है क्योंकि वे बाहरी **E-Language** के बजाय आंतरिक **I-Language** पर जोर देते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Selection',
            whyTempting:
              'Forgot Kay & Kempton.',
            refutation:
              '(III) summarizes Kay & Kempton’s exact two-experiment finding accurately.',
          },
          2: {
            trapName: 'I/E-Language Reversal',
            whyTempting:
              'Swapped I- and E-language in Chomsky.',
            refutation:
              'Chomsky famously argued **only I-language** (`not E-language`) forms a real scientific natural object!',
          },
          3: {
            trapName: 'Missed (II) Inversion',
            whyTempting:
              'Overlooked `I` vs. `E` polarity.',
            refutation:
              'Statement (II) directly contradicts Chomsky (1993)!',
          },
        },
      },

      // --- UNIT 3 (Targets: 2, 3, 0, 1, 2) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Hubert Dreyfus (1999): Heideggerian Coping vs. Husserlian Intentionality',
        sourceAnchor: 'Hubert L. Dreyfus (1999), Philosophical Topics 27(2): 3–24',
        stem: 'Why does **Hubert Dreyfus (1999)** group **Edmund Husserl** surprisingly alongside **rationalist logical analysts and GOFAI programmers**, elevating **Heidegger and Merleau-Ponty** above them?',
        stemHi: '**Hubert Dreyfus (1999)** आश्चर्यजनक रूप से **Edmund Husserl** को **तार्किक विश्लेषकों और GOFAI प्रोग्रामर** के साथ क्यों रखते हैं, और **Heidegger व Merleau-Ponty** को उनसे ऊपर क्यों रखते हैं?',
        options: [
          'Because Husserl built electronic robotic arms at MIT in the 1920s.',
          'Because Heidegger rejected human bodily existence in favor of formal symbolic equations.',
          'Because Husserl pictured conscious perception as strictly mediated by **explicit internal mental contents (`noema` / representational rules)**—whereas Heidegger and Merleau-Ponty reveal our primary relation to the world is **non-representational absorbed skilled coping (`Know-How`)**.',
          'Because Dreyfus argues phenomenological experience has no value whatsoever in cognitive science.',
        ],
        optionsHi: [
          'क्योंकि Husserl ने 1920 के दशक में MIT में इलेक्ट्रॉनिक रोबोटिक हाथ बनाए थे।',
          'क्योंकि Heidegger ने औपचारिक प्रतीकात्मक समीकरणों के पक्ष में मानव शारीरिक अस्तित्व को खारिज कर दिया था।',
          'क्योंकि Husserl ने सचेत बोध को **स्पष्ट आंतरिक मानसिक सामग्री (`noema` / representational rules)** से बंधा माना—जबकि Heidegger और Merleau-Ponty दिखाते हैं कि दुनिया से हमारा पहला संबंध **गैर-प्रतिनिधि (non-representational) absorbed skilled coping (`Know-How`)** है।',
          'क्योंकि Dreyfus मानते हैं कि cognitive science में phenomenological अनुभव का कोई मूल्य नहीं है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Dreyfus’s eye-opening 1999 thesis (`pp. 3–24`): **Husserl** (and **Searle’s** `"conditions of satisfaction"`) remained intellectualist—requiring internal **mental representations** before we touch anything! **Heidegger (`Being-in-the-world / Zuhandenheit`)** and **Merleau-Ponty** prove fluent **bodily coping (`Know-How`)** precedes detached reflection (`Know-That`).',
        teachingTakeaway:
          '**Dreyfus (1999):** `Husserl + Searle + GOFAI` = Representationalism first; `Heidegger + Merleau-Ponty` = **Absorbed Skilled Coping** first!',
        explanationHi:
          'Dreyfus (1999, pp. 3–24) का अनोखा तर्क यही है: Husserl (और Searle) हर काम से पहले मन में एक representation मांगते हैं, जबकि Heidegger और Merleau-Ponty दिखाते हैं कि हमारा शरीर बिना सोचे-समझे दुनिया से सीधे जुड़ा रहता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anachronistic Invention',
            whyTempting:
              'Literal joke.',
            refutation:
              'Husserl wrote pure philosophy; Dreyfus links him *conceptually* to later AI.',
          },
          1: {
            trapName: 'Heidegger Inversion',
            whyTempting:
              'Swapped Heidegger and logical positivists.',
            refutation:
              'Heidegger rooted consciousness inside lived existential engagement, NOT pure logic.',
          },
          3: {
            trapName: 'Title Paradox',
            whyTempting:
              'Ignores the article’s exact title.',
            refutation:
              'The paper literally defends *"The **Primacy** of Phenomenology over Logical Analysis"*!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Dreyfus (1999): The Frame Problem & Breakdown',
        sourceAnchor: 'Hubert L. Dreyfus (1999), pp. 8–20',
        stem: 'According to **Hubert Dreyfus (1999)**, when do explicit propositions and detached logical rules (`Vorhandenheit` / *Know-That*) genuinely take center stage inside human activity?',
        stemHi: '**Hubert Dreyfus (1999)** के अनुसार, मानवीय गतिविधि में स्पष्ट प्रस्ताव और अलग-थलग तार्किक नियम (`Vorhandenheit` / *Know-That*) सचमुच केंद्र में कब आते हैं?',
        options: [
          'Throughout every millisecond of smooth expert dancing, cycling, and door-opening.',
          'Only before birth inside unconscious genetic chromosomes.',
          'Never—human beings lack any capacity to analyze propositions or rules rationally.',
          'Specifically during **practical breakdown (`e.g. a broken tool, stuck latch, or novice confusion`)** when effortless **absorbed coping (*Zuhandenheit*)** hits resistance and forces reflective analysis.',
        ],
        optionsHi: [
          'सहज नृत्य, साइकिल चलाने और दरवाजा खोलने के हर मिलीसेकंड के दौरान।',
          'केवल जन्म से पहले अचेतन आनुवंशिक गुणसूत्रों के अंदर।',
          'कभी नहीं—मनुष्यों में प्रस्तावों या नियमों का तार्किक विश्लेषण करने की कोई क्षमता ही नहीं है।',
          'खास तौर पर **व्यावहारिक रुकावट (practical breakdown—जैसे टूटा औजार, अटका कुंडा, या नए सीखने वाले की उलझन)** के दौरान जब सहज **absorbed coping (*Zuhandenheit*)** रुकती है और चिंतन करना पड़ता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Following *Being and Time*, Dreyfus (`1999`) proves **detached logical reflection (`Vorhandenheit`) is strictly *derivative***: you notice the heavy weight of your hammer or dissect mechanical propositions **only when the hammer breaks (`breakdown`)**! Smooth daily life runs via pre-reflective **readiness-to-hand (*Zuhandenheit*)**—which is why AI suffers the **Frame Problem** trying to replace coping with rule lists.',
        teachingTakeaway:
          '**Dreyfus Priority:** `Smooth Coping (Zuhandenheit)` = Default Primary; `Detached Rules/Logic (Vorhandenheit)` = **Derivative upon Breakdown**.',
        explanationHi:
          'Heidegger के अनुसार **Vorhandenheit** (तार्किक विश्लेषण) बाद की चीज है: हम हथौड़े के वजन या नियमों के बारे में तभी सोचते हैं जब काम अटक जाए (**breakdown**), वरना सामान्य तौर पर **Zuhandenheit** अपने आप चलता रहता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Hyper-Intellectualist Trap',
            whyTempting:
              'What GOFAI and Husserl assumed.',
            refutation:
              'Smooth experts (`pilots, chess masters, cyclists`) rely on intuitive perceptual coping—explicit rule recitation actually *slows down* fluent performance!',
          },
          1: {
            trapName: 'Genetic Confusion',
            whyTempting:
              'Unrelated.',
            refutation:
              'Phenomenology analyzes lived experience, not prenatal DNA.',
          },
          2: {
            trapName: 'Anti-Reason Extremism',
            whyTempting:
              'Overstates Dreyfus as irrationalist.',
            refutation:
              'Dreyfus fully values logical analysis (`science, breakdown troubleshooting`)—only warning it **isn’t self-grounding**!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Hooijmans & Keijzer (2007): The Fregean Legacy & Biological Grounding',
        sourceAnchor: 'Hooijmans & Keijzer (2007), Pragmatics & Cognition 15(3): 515–546',
        stem: 'Why do **Hooijmans and Keijzer (2007)** blame **Gottlob Frege’s anti-psychologist tradition** for misleading classical AI robotics (`causing the Symbol Grounding crisis`)?',
        stemHi: '**Hooijmans और Keijzer (2007)** शास्त्रीय AI रोबोटिक्स को भटकाने (जिससे **Symbol Grounding संकट** पैदा हुआ) का दोष **Gottlob Frege की मनोविज्ञान-विरोधी परंपरा** पर क्यों मढ़ते हैं?',
        options: [
          'Because cognitive science mistook **Frege’s disembodied, objective logical calculus** (`truth/reference divorced cleanly from living biological drives`) for a general architecture of biological animal/robotic minds—ignoring **metabolic and sensorimotor grounding**.',
          'Because Frege invented modern electrical transistors that overheated inside 1970s MIT labs.',
          'Because Frege forbade logicians from studying arithmetic or quantification altogether.',
          'Because Frege advocated purely biological robotic evolution over logic.',
        ],
        optionsHi: [
          'क्योंकि cognitive science ने **Frege के शरीर-विहीन, वस्तुनिष्ठ तार्किक गणित** (जो जीवित जैविक जरूरतों से बिल्कुल अलग था) को गलती से जैविक/रोबोटिक दिमाग का सामान्य ढांचा समझ लिया—और **metabolic व sensorimotor grounding** को अनदेखा कर दिया।',
          'क्योंकि Frege ने आधुनिक इलेक्ट्रिकल ट्रांजिस्टर बनाए थे जो 1970 के दशक की MIT लैब में ज्यादा गर्म हो जाते थे।',
          'क्योंकि Frege ने तर्कशास्त्रियों को अंकगणित या परिमाणीकरण का अध्ययन करने से पूरी तरह मना किया था।',
          'क्योंकि Frege ने तर्क से ऊपर पूरी तरह जैविक रोबोटिक विकास की वकालत की थी।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Hooijmans & Keijzer (`pp. 515–546`) deliver an incisive intellectual history: **Frege** severed pure logical *Sinn* and *Bedeutung* sharply from psychological survival to safeguard math logic. Classical AI then modeled living minds as floating **Fregean inference machines**, detaching words (`"apple"`, `"table"`) from **biological metabolism and dynamic action–perception loops** (`creating ungrounded symbols`)!',
        teachingTakeaway:
          '**Fregean Trap (`Hooijmans & Keijzer 2007`):** What purified abstract mathematics (*anti-psychologism*) crippled real-world AI when treated as the core of **living biological intelligence**!',
        explanationHi:
          'Hooijmans और Keijzer (pp. 515–546) बताते हैं कि Frege ने गणित बचाने के लिए तर्क को मनोविज्ञान और जीवविज्ञान से अलग किया था; पर AI ने उसी को जीवित दिमाग का नियम मान लिया जिससे प्रतीक हवा में लटक गए।',
        distractorAnalysis: {
          1: {
            trapName: 'Anachronistic Tech Confusion',
            whyTempting:
              'Nonsensical timeline.',
            refutation:
              'Frege (`1848–1925`) wrote pure logic and semantics long before microchips.',
          },
          2: {
            trapName: 'Historical Reversal',
            whyTempting:
              'Contradicts Frege’s life work.',
            refutation:
              'Frege literally **founded** modern predicate quantification (`Begriffsschrift`)!',
          },
          3: {
            trapName: 'Opposite Thesis',
            whyTempting:
              'Flips anti-psychologism upside-down.',
            refutation:
              'Frege was famously **anti-biological / anti-psychologist** in philosophy of logic.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Searle’s Robot Reply vs. True Biological Grounding',
        sourceAnchor: 'Searle (1980); Hooijmans & Keijzer (2007)',
        stem: 'How does **Hooijmans & Keijzer’s (2007) biological grounding** go significantly deeper than the crude **"Robot Reply"** rejected by **John Searle (1980)**?',
        stemHi: '**Hooijmans और Keijzer (2007) की biological grounding** उस साधारण **"Robot Reply"** से कहीं ज्यादा गहरी कैसे है जिसे **John Searle (1980)** ने खारिज कर दिया था?',
        options: [
          'By putting even faster silicon chess programs inside a taller steel puppet.',
          'Searle’s 1980 Robot Reply kept a **blind syntactic Chinese-Room computer** glued onto mechanical sensors (`leaving symbols detached`); true **biological grounding** argues living cognitive meaning arises only from **self-maintaining metabolic organization + continuous sensorimotor coupling**, abandoning disembodied pure syntax.',
          'By deleting sensors and locking the computer back inside a cardboard closet.',
          'By arguing living bacteria write Mandarin poetry automatically.',
        ],
        optionsHi: [
          'एक ऊंची स्टील की कठपुतली के अंदर और भी तेज सिलिकॉन शतरंज प्रोग्राम डालकर।',
          'Searle के 1980 वाले Robot Reply में यांत्रिक सेंसर के साथ एक **अंधा सिंटैक्टिक Chinese-Room कंप्यूटर** ही चिपका था; जबकि असली **biological grounding** कहती है कि अर्थ केवल **खुद को बनाए रखने वाले metabolic संगठन + लगातार sensorimotor जुड़ाव** से पैदा होता है, न कि शरीर-रहित syntax से।',
          'सेंसर हटाकर और कंप्यूटर को वापस गत्ते के बंद कमरे में बंद करके।',
          'यह तर्क देकर कि जीवित बैक्टीरिया अपने आप मंदारिन कविता लिखते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Notice how cleanly this bridges Unit 1 and Unit 3! Searle crushed the 1980 **Robot Reply** easily precisely because its designers simply bolted cameras onto an *unchanged syntactic Chinese Room*. True **biological grounding (`Hooijmans & Keijzer`)** dissolves the inner syntax–room architecture itself, anchoring sense inside **metabolic homeostasis and organismic action–perception loops**!',
        teachingTakeaway:
          '**Puppet AI vs. Biological Robotics:** `Camera + Syntactic Room` = still ungrounded (`Searle beats it`); `Metabolic sensorimotor autonomy` = genuine **biological grounding** (`Hooijmans & Keijzer`).',
        explanationHi:
          'Unit 1 और Unit 3 का यह बहुत सुंदर जुड़ाव है: कठपुतली वाले रोबोट में सिर्फ कैमरा लगा देने से भीतर का सिंटैक्टिक नियम नहीं बदलता (जिसे Searle हरा देते हैं), जबकि **biological grounding** खुद जीवित रहने और पर्यावरण से निरंतर सक्रिय संपर्क पर टिकी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Bigger-Hardware Myth',
            whyTempting:
              'Thinks speed fixes grounding.',
            refutation:
              'Faster syntactic symbol shuffling leaves semantics identically zero!',
          },
          2: {
            trapName: 'Total Reversal',
            whyTempting:
              'Opposite of robotics.',
            refutation:
              'Grounding explicitly *requires* deep active ecological embodiment.',
          },
          3: {
            trapName: 'Hyperbolic Caricature',
            whyTempting:
              'Mocks minimal cognition.',
            refutation:
              'Basic organismic sense-making (`e.g. chemotaxis`) grounds adaptive valence, not instant Mandarin poetry.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Why The Frame Problem Resists Mere Memory Upgrades',
        sourceAnchor: 'Hubert L. Dreyfus (1999), pp. 10–19',
        stem: '**Assertion (A):** According to **Hubert Dreyfus (1999)**, scaling up a GOFAI system by feeding it *billions* more isolated propositional facts (`"grass is green"`, `"doors swing inward"`) actually **worsens** rather than cures its common-sense **Frame Problem**.\n**Reason (R):** Without pre-reflective, holistic bodily familiarity (*Being-in-the-world*) to immediately spotlight situationally relevant affordances, forcing an explicit rule-checker to verify which stored facts remain relevant or change after every action creates an exponentially exploding search bottleneck.',
        stemHi: '**Assertion (A):** **Hubert Dreyfus (1999)** के अनुसार, GOFAI सिस्टम में *अरबों* और सामान्य तथ्यों (`’घास हरी है’`, `’दरवाजे अंदर खुलते हैं’`) को डालने से उसकी आम-समझ वाली **Frame Problem** सुलझने के बजाय **और बिगड़ जाती है**।\n**Reason (R):** परिस्थिति के हिसाब से काम की चीज को तुरंत पकड़ने वाले पूर्व-चिंतन शारीरिक परिचय (*Being-in-the-world*) के बिना, हर काम के बाद एक नियम-जांचने वाले सिस्टम से यह जांचवाना कि कौन-से संग्रहीत तथ्य बदले और कौन-से नहीं, खोज का एक अनंत विस्फोट पैदा कर देता है।',
        options: [
          'Both (A) and (R) are true, yet (R) undermines Dreyfus’s argument.',
          '(A) is false because adding more explicit encyclopedia sentences makes symbolic AI run faster.',
          'Both (A) and (R) are true, and (R) pinpoints why **Frame Problem** is structural rather than merely lacking data.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, फिर भी (R) Dreyfus के तर्क को कमजोर करता है।',
          '(A) गलत है क्योंकि अधिक विश्वकोश वाक्य जोड़ने से प्रतीकात्मक AI तेजी से चलता है।',
          '(A) और (R) दोनों सही हैं, और (R) ठीक से दिखाता है कि **Frame Problem** केवल डेटा की कमी नहीं बल्कि एक संरचनात्मक समस्या है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Assertion (A) and Reason (R) state Dreyfus’s devastating computational-phenomenological diagnosis (`pp. 10–19`): adding *more* ungrounded context-free propositions only expands the haystack through which a blind syntactic checker must hunt (`exponentially magnifying relevance failure`), proving human intelligence relies on **non-propositional embodied holism**!',
        teachingTakeaway:
          '**Frame Problem Law (`Dreyfus`):** More un-situated `Know-That` rules ⇒ *Bigger haystack*! Only lived **bodily holism** bypasses combinatorial explosion.',
        explanationHi:
          'दोनों कथन Dreyfus (pp. 10–19) की सटीक पहचान हैं: संदर्भ से कटे हुए ज्यादा तथ्य जोड़ने से केवल भूसे का ढेर बड़ा होता है, जिसे पार करने के लिए इंसान के पास समग्र शारीरिक समझ होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Argument Polarity Error',
            whyTempting:
              'Misread support as refutation.',
            refutation:
              '(R) *directly supports* (A) cleanly!',
          },
          1: {
            trapName: 'Big-Data Myth in GOFAI',
            whyTempting:
              'Assumes giant factual lists fix relevance automatically.',
            refutation:
              'In explicit logical GOFAI (`like Cyc`), adding axioms multiplied contradiction and search costs dramatically!',
          },
          3: {
            trapName: 'Blanket Rejection',
            whyTempting:
              'Overlooks AI history.',
            refutation:
              'The combinatorial explosion of the Frame Problem is one of AI philosophy’s best-established results.',
          },
        },
      },

      // --- UNIT 4 (Targets: 3, 0, 1, 2, 3) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Julian Kiverstein (2012): Conservative vs. Radical Embodiment',
        sourceAnchor: 'Julian Kiverstein (2012), Topics in Cognitive Science 4(4): 740–758',
        stem: 'In **Julian Kiverstein’s (2012)** taxonomy of embodied cognitive science, what divides **Conservative (`Body-Bounded`) Embodiment** sharply from **Radical (`Enactive`) Embodiment**?',
        stemHi: '**Julian Kiverstein (2012)** के embodied cognitive science के वर्गीकरण में, **Conservative (`Body-Bounded`) Embodiment** को **Radical (`Enactive`) Embodiment** से कौन-सी बात साफ तौर पर अलग करती है?',
        options: [
          'Conservative theorists believe animals lack physical bodies altogether.',
          'Radical theorists believe cognition occurs exclusively inside dead marble rocks.',
          'There is no disagreement—both theories endorse purely amodal Turing tape computers.',
          'Conservative embodiment sees the body strictly as a **causal assistant/format (`still keeping cognition inside skull representations`)**, whereas **Radical embodiment** argues tightly coupled **brain–body–world interaction literally *constitutes* cognition without classical inner symbols**.',
        ],
        optionsHi: [
          'Conservative सिद्धांतकार मानते हैं कि जानवरों में कोई भौतिक शरीर ही नहीं होता।',
          'Radical सिद्धांतकार मानते हैं कि संज्ञान (cognition) केवल मृत संगमरमर की चट्टानों के अंदर होता है।',
          'कोई असहमति नहीं है—दोनों सिद्धांत पूरी तरह अमूर्त Turing टेप कंप्यूटरों का समर्थन करते हैं।',
          'Conservative embodiment शरीर को केवल एक **causal सहायक/माध्यम (संज्ञान को अभी भी खोपड़ी के अंदर के प्रतिनिधित्व में रखते हुए)** मानता है, जबकि **Radical embodiment** मानता है कि सघन रूप से जुड़ा **brain–body–world interaction बिना शास्त्रीय आंतरिक प्रतीकों के सचमुच संज्ञान को *रचता (constitutes)* है**।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Kiverstein (`pp. 740–758`) separates `"mild embodiment"` from genuine revolution cleanly: **Conservative (`Clark/Goldman/Barsalou`)** preserves **neural-cranial constitution** (`using bodily cues causally or modal simulations inside brains`), while **Radical Enactive (`Thompson, Noë, Chemero`)** pushes cognitive constitution directly across **dynamic organism–world action loops**!',
        teachingTakeaway:
          '**Kiverstein’s Line:** `Causal body input inside skull` (**Conservative**) vs. `Brain–Body–World constitutes mind` (**Radical Enactive**).',
        explanationHi:
          'Kiverstein (pp. 740–758) नरम और क्रांतिकारी विचारों को अलग करते हैं: **Conservative** दिमाग को खोपड़ी के भीतर ही रखता है (शरीर सिर्फ मददगार है), जबकि **Radical** मस्तिष्क-शरीर-दुनिया के जुड़ाव को ही मन मानता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurd Denial',
            whyTempting:
              'Misreads "Conservative."',
            refutation:
              'Conservative theorists fully embrace bodily grounding (`modal simulations, gesture aid`)—they simply keep constitution skull-bound!',
          },
          1: {
            trapName: 'Rock Nonsense',
            whyTempting:
              'Irrelevant fantasy.',
            refutation:
              'Radical enactivism emphasizes **living, metabolizing sensorimotor animals**, never inert stones!',
          },
          2: {
            trapName: 'Amodal Collapse',
            whyTempting:
              'Conflates both with classic GOFAI.',
            refutation:
              'Both camps reject classic amodal disembodied software (`especially Radical enactivism!`).',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Mark Johnson (1999): Image Schemas & Conceptual Metaphor',
        sourceAnchor: 'Mark Johnson (1999), Perspectives on Embodiment, pp. 81–102',
        stem: 'How does **Mark Johnson (1999)** prove that even **abstract logic, morality, and law** (`not just everyday kicking or hugging`) are thoroughly **embodied**?',
        stemHi: '**Mark Johnson (1999)** यह कैसे साबित करते हैं कि रोजमर्रा की शारीरिक हरकतों के अलावा **अमूर्त तर्क, नैतिकता और कानून** भी पूरी तरह **embodied** हैं?',
        options: [
          'Through **Image Schemas** (`recurring bodily movement patterns like *Container*, *Balance*, and *Source–Path–Goal*`) projected systematically upward via **Conceptual Metaphor** to structure abstract inferential logic, set containment, and moral equality.',
          'By asserting logic rules sit genetically coded purely inside human knee ligaments without brain involvement.',
          'By abolishing mathematical reasoning completely in favor of silent sports.',
          'By proving conceptual metaphors are solely decorative poetry unrelated to logical inference.',
        ],
        optionsHi: [
          '**Image Schemas** (शारीरिक गति के दोहराए जाने वाले पैटर्न जैसे *Container*, *Balance*, और *Source–Path–Goal*) के जरिए, जिन्हें **Conceptual Metaphor** द्वारा व्यवस्थित रूप से अमूर्त तार्किक अनुमान, समुच्चय समावेशन और नैतिक समानता को गढ़ने के लिए ऊपर प्रोजेक्ट किया जाता है।',
          'यह दावा करके कि तर्क के नियम बिना मस्तिष्क की भागीदारी के आनुवंशिक रूप से केवल मानव घुटने के स्नायुबंधन में कोडित होते हैं।',
          'मूक खेलों के पक्ष में गणितीय तर्क को पूरी तरह समाप्त करके।',
          'यह साबित करके कि conceptual metaphors केवल सजावटी कविता हैं जिनका तार्किक अनुमान से कोई लेना-देना नहीं है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Johnson (`pp. 81–102`) demolishes Cartesian/Kantian **"pure disembodied Reason"**: elementary bodily **Image Schemas** (`understanding inside–outside containers, gravity balance, force paths`) project directly into formal **Boolean inclusion (`x ∈ A ⊂ B`)**, **Justice as Equilibrium scales**, and **Causality as forced paths**—providing the very spatial logic human thought draws upon!',
        teachingTakeaway:
          '**Johnson (1999):** **Bodily Image Schemas** (`Container, Balance, Path`) + **Conceptual Metaphor** = Grounding of **Abstract Logic & Ethics**!',
        explanationHi:
          'Johnson (pp. 81–102) ’शरीर-विहीन शुद्ध तर्क’ के मिथक को तोड़ते हैं: बचपन के शारीरिक **Image Schemas** (अंदर-बाहर, संतुलन, रास्ता) ही बाद में तार्किक समावेशन (A ⊂ B) और न्याय की भावना का आधार बनते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Knee-Ligament Caricature',
            whyTempting:
              'Mocks embodiment crudely.',
            refutation:
              'Image schemas live inside **brain–body–sensorimotor neural patterns** (`cross-modal kinetic schemas`), not isolated knee bones!',
          },
          2: {
            trapName: 'Anti-Reason Error',
            whyTempting:
              'Thinks Johnson opposes math.',
            refutation:
              'Johnson (`with Lakoff, *Where Mathematics Comes From*`) *explains* math’s astonishing human power via embodied grounding!',
          },
          3: {
            trapName: 'Dead-Ornament Trap',
            whyTempting:
              'Classic rationalist dismissal of metaphor.',
            refutation:
              'Johnson proves metaphors govern **actual inferential reasoning**, never mere poetic frosting!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Coupling–Constitution Objection (`Kiverstein 2012`)',
        sourceAnchor: 'Julian Kiverstein (2012), Topics in Cognitive Science 4(4)',
        stem: 'What philosophical trap does **Adams & Aizawa / Rupert’s "Coupling–Constitution Fallacy"** (`analyzed by Julian Kiverstein 2012`) warn radical embodied/extended-mind theorists against?',
        stemHi: '**Adams & Aizawa / Rupert का "Coupling–Constitution Fallacy"** (जिसका विश्लेषण Julian Kiverstein 2012 करते हैं) radical embodied/extended-mind सिद्धांतकारों को किस दार्शनिक जाल से सावधान करता है?',
        options: [
          'Assuming every digital computer automatically holds a biological nervous system.',
          'Mistaking a **useful external causal interaction (`e.g. a notebook or finger aiding thought`)** for being a **literal constituent organ/part of the cognitive mind itself** (`just as oxygen aids brains without making the atmosphere literally "thinking"`).',
          'Forgetting to add battery power to autonomous robots inside labs.',
          'Claiming English and Tarahumara share identical basic color vocabularies.',
        ],
        optionsHi: [
          'यह मान लेना कि हर डिजिटल कंप्यूटर में अपने आप एक जैविक तंत्रिका तंत्र होता है।',
          '**किसी उपयोगी बाहरी कारण-सहायता (causal interaction—जैसे सोच में मदद करने वाली नोटबुक या उंगली)** को गलती से **खुद संज्ञान करने वाले मन का वास्तविक अंग/हिस्सा** मान लेना (जैसे ऑक्सीजन दिमाग की मदद करती है पर वातावरण खुद ’सोचने’ नहीं लगता)।',
          'प्रयोगशालाओं में स्वायत्त रोबोटों में बैटरी पावर जोड़ना भूल जाना।',
          'यह दावा करना कि अंग्रेजी और Tarahumara एक जैसी बुनियादी रंग शब्दावली साझा करते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'This crisp analytic objection (`discussed carefully across Kiverstein 2012`) sharpens the border between Conservative and Radical embodiment: **causal dependence (`A helps B think`) ≠ constitutive identity (`A is literally inside mind`)**! Radical enactivists respond that continuous **bidirectional nonlinear coupling** forms one irreducible system rather than discrete passive props.',
        teachingTakeaway:
          '**Coupling–Constitution Trap:** `Causally assists thought` (`pencil/cane`) ≟ `Literally constitutes thought`! Core divide in 4E science.',
        explanationHi:
          'यह 4E विज्ञान की एक बड़ी बहस है: किसी चीज का सोचने में *मदद करना* (**causal coupling**) और खुद मन का *हिस्सा होना* (**constitution**) एक बात नहीं है—हालांकि Radical सिद्धांतकार कहते हैं कि दोतरफा फीडबैक में यह सीमा टूट जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Hardware Error',
            whyTempting:
              'Distractor.',
            refutation:
              'Unrelated to extended-mind boundary logic.',
          },
          2: {
            trapName: 'Literal Toy Trap',
            whyTempting:
              'Irrelevant.',
            refutation:
              'Philosophical boundary dispute, not battery failure.',
          },
          3: {
            trapName: 'Unit-2 Cross-Leak',
            whyTempting:
              'Recalls Kay & Kempton (`Unit 2`).',
            refutation:
              'Color words belong to **Unit 2 (`Sapir–Whorf`)**, not Kiverstein’s **Unit 4** boundary test!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Johnson (1999): Nature of Image Schemas',
        sourceAnchor: 'Mark Johnson (1999), pp. 85–95',
        stem: 'Why does **Mark Johnson (1999)** carefully clarify that **Image Schemas** (`e.g. CONTAINER`, `BALANCE`, `PATH`) are **NOT** concrete photographic pictures inside the mind (`avoiding Berkeley’s critique of Locke`)?',
        stemHi: '**Mark Johnson (1999)** सावधानी से यह स्पष्ट क्यों करते हैं कि **Image Schemas** (जैसे `CONTAINER`, `BALANCE`, `PATH`) मन के अंदर की ठोस **फोटोग्राफिक तस्वीरें नहीं हैं** (जिससे वे Locke पर Berkeley की आलोचना से बच सकें)?',
        options: [
          'Because Image Schemas exist solely inside written English dictionaries and never occur in infants.',
          'Because Johnson agrees with Fodor that mental representations must contain zero sensory ties.',
          'Because Image Schemas are **dynamic, recurring cross-modal sensorimotor patterns of bodily action and orientation** (`skeletal movement topologies across touch, sight, balance, and proprioception`), flexible enough to structure infinite concrete and abstract concepts.',
          'Because human eyes cannot see physical shapes or colors.',
        ],
        optionsHi: [
          'क्योंकि Image Schemas केवल लिखित अंग्रेजी शब्दकोशों में होते हैं और शिशुओं में कभी नहीं होते।',
          'क्योंकि Johnson Fodor से सहमत हैं कि मानसिक प्रतिनिधित्व में कोई संवेदी जुड़ाव नहीं होना चाहिए।',
          'क्योंकि Image Schemas **शारीरिक क्रिया और दिशा के गतिशील, बार-बार होने वाले cross-modal sensorimotor पैटर्न** (स्पर्श, दृष्टि, संतुलन और शरीर-बोध में गति के ढांचे) हैं, जो अनंत ठोस व अमूर्त अवधारणाओं को गढ़ने लायक लचीले होते हैं।',
          'क्योंकि मानव आंखें भौतिक आकृतियों या रंगों को देख ही नहीं सकतीं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Exactly right! Just as **Prinz (2002)** avoids Lockean snapshot absurdities via dynamic *proxytypes*, **Johnson (1999)** defines **Image Schemas** (`pp. 85–95`) as **pre-conceptual dynamic kinesthetic–perceptual topologies** (`moving in/out, tipping/balancing, pushing forward`) spanning **vision, touch, inner ear equilibrium, and muscle effort**—far more versatile than any frozen flat portrait!',
        teachingTakeaway:
          '**Image Schemas ≠ Snapshots:** They are **dynamic cross-modal sensorimotor movement topologies** (`in–out, balance, path`)!',
        explanationHi:
          'जैसे Prinz के proxytypes स्थिर तस्वीर नहीं हैं, वैसे ही Johnson के **Image Schemas** (pp. 85–95) भी कोई जमे हुए फोटो नहीं बल्कि शरीर के हिलने-डुलने और संतुलन बनाने के गतिशील **sensorimotor** ढांचे हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Verbal-Only Flip',
            whyTempting:
              'Confuses schemas with dictionary words.',
            refutation:
              'Image schemas begin **pre-verbally in infancy** via crawling, grasping, and upright balancing!',
          },
          1: {
            trapName: 'Fodor Inversion',
            whyTempting:
              'Inverts Johnson’s whole anti-disembodiment stance.',
            refutation:
              'Johnson insists concepts **grow directly out of bodily sensorimotor experience**!',
          },
          3: {
            trapName: 'Sensory Absurdity',
            whyTempting:
              'False claim.',
            refutation:
              'Obviously vision participates closely alongside proprioception and kinesthesia.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full GE 1 Capstone Synthesis: Computationalism vs. 4E Cognitive Science',
        sourceAnchor: 'Full GE 1 (Units 1–4)',
        stem: 'Assess three synthesizing propositions connecting **all four Units of GE 1**:\n(I) **Alan Turing (1950)** and **Noam Chomsky (1993)** exemplify classical cognitive science’s computational abstraction (`treating intelligence or grammar as formal information rules separable in principle from specific organic bodies`), whereas **Searle (1980)**, **Dreyfus (1999)**, **Hooijmans & Keijzer (2007)**, **Kiverstein (2012)**, and **Johnson (1999)** expose why abstraction stripped from biology, phenomenology, or semantics breaks down.\n(II) Both **Jesse Prinz’s (2002) Proxytypes** and **Mark Johnson’s (1999) Image Schemas** defend disembodied amodal `#SYMBOLS#` wholly cut off from sensory and motor systems.\n(III) **Hubert Dreyfus’s (1999)** critique of explicit propositional rules (`Know-That`) directly parallels **Kiverstein’s (2012) Radical Enactivism** by locating primary cognitive skill inside active world-engagement rather than passive inner databases.\nWhich statements are accurate?',
        stemHi: '**GE 1 की चारों Units** को जोड़ने वाले इन तीन संश्लेषित कथनों का आकलन करें:\n(I) **Alan Turing (1950)** और **Noam Chomsky (1993)** शास्त्रीय संज्ञानात्मक विज्ञान के अमूर्त संगणनात्मक रूप (बुद्धि या व्याकरण को विशिष्ट जैविक शरीर से अलग औपचारिक नियमों के रूप में देखना) का उदाहरण हैं, जबकि **Searle (1980)**, **Dreyfus (1999)**, **Hooijmans & Keijzer (2007)**, **Kiverstein (2012)**, और **Johnson (1999)** दिखाते हैं कि जीवविज्ञान, phenomenology या अर्थ से कटा अमूर्तन क्यों विफल होता है।\n(II) **Jesse Prinz के (2002) Proxytypes** और **Mark Johnson के (1999) Image Schemas** दोनों ही संवेदी और मोटर प्रणालियों से पूरी तरह कटे हुए शरीर-रहित अमूर्त `#SYMBOLS#` का बचाव करते हैं।\n(III) **Hubert Dreyfus (1999)** की स्पष्ट प्रस्ताव नियमों (`Know-That`) की आलोचना **Kiverstein (2012) के Radical Enactivism** के समानांतर है क्योंकि दोनों मुख्य कौशल को निष्क्रिय आंतरिक डेटाबेस के बजाय दुनिया से सक्रिय जुड़ाव में देखते हैं।\nइनमें से कौन-से कथन सटीक हैं?',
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
          '(I) and (III) trace GE 1’s exact philosophical arc cleanly from computational formalism (`Turing/Chomsky`) to embodied–enactive critiques (`Searle, Dreyfus, Hooijmans & Keijzer, Kiverstein, Johnson`)! Statement (II) inverts **both Prinz and Johnson** upside-down (`they champion sensory/motor/bodily grounding specifically AGAINST disembodied amodal Mentalese!`).',
        teachingTakeaway:
          '**GE 1 Unified Blueprint:** `Formal Rule Mind (Turing/Chomsky)` → `Semantic/Frame/Grounding Critiques (Searle/Dreyfus/Keijzer)` → `Modal & Enactive Embodiment (Prinz/Johnson/Kiverstein)`.',
        explanationHi:
          '(I) और (III) पूरे GE 1 कोर्स की कहानी को बिल्कुल ठीक जोड़ते हैं—औपचारिक नियमों से शुरू होकर शारीरिक और सक्रिय संज्ञान तक। कथन (II) Prinz और Johnson दोनों के मुख्य विचार को बिल्कुल उल्टा बताता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Phenomenology–Enactive Bridge',
            whyTempting:
              'Caught arc cleanly, omitted Dreyfus–Kiverstein link.',
            refutation:
              '(III) states the vital historical lineage directly connecting Heideggerian coping (`Dreyfus`) to Radical Enactivism (`Kiverstein/Noë`)!',
          },
          1: {
            trapName: 'Narrow Focus',
            whyTempting:
              'Skipped overall Unit 1–4 trajectory.',
            refutation:
              '(I) maps the entire conceptual transition accurately.',
          },
          2: {
            trapName: 'Missed (II) Inversion',
            whyTempting:
              'Misattributed Fodor’s amodalism to Prinz and Johnson.',
            refutation:
              '(II) directly reverses both Prinz’s *Concept Empiricism* and Johnson’s *Embodied Reason*!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Philosophy & AI Foundations (Brook, Turing, Searle)',
        instruction: 'Match each Unit 1 concept or rebuttal with its exact philosophical meaning.',
        instructionHi:
          'Unit 1 की प्रत्येक अवधारणा या खंडन को उसके सटीक दार्शनिक अर्थ से मिलाएं।',
        columnAHeader: 'Concept / Debate Term',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Philosophy IN Cognitive Science (Brook 2009)',
            right: 'Collaborates directly inside mind science building first-order hypotheses on consciousness and representation',
            rationale: 'Contrasts with second-order Philosophy OF cognitive science auditing methods.',
            rationaleHi:
              '**Philosophy IN Cognitive Science** (Brook 2009) विज्ञान के तरीकों की बाहरी जांच करने के बजाय खुद विज्ञान के अंदर मन और चेतना के पहले स्तर के मॉडल बनाती है।',
          },
          {
            id: 'p2',
            left: 'Imitation Game / Turing Test (1950)',
            right: 'Operational blind text-chat benchmark replacing the vague metaphysical riddle Can machines think?',
            rationale: 'Detaches intellectual evaluation from silicon vs. biological flesh prejudices.',
            rationaleHi:
              '**Imitation Game / Turing Test** ’क्या मशीनें सोच सकती हैं?’ के अस्पष्ट सवाल को हटाकर सिर्फ लिखित संवाद के जरिए बुद्धि परखने का व्यावहारिक तरीका देता है।',
          },
          {
            id: 'p3',
            left: 'Child Machine Reply (Turing)',
            right: 'Adaptive learning program capable of surprising designers, refuting Lady Lovelace’s limitation claim',
            rationale: 'Anticipated machine learning overcoming rigid pre-programmed determinism.',
            rationaleHi:
              '**Child Machine Reply** सीखने वाले प्रोग्राम की बात करके Lady Lovelace के इस दावे को काटता है कि मशीनें अपने निर्माता को कभी चौंका नहीं सकतीं।',
          },
          {
            id: 'p4',
            left: 'Chinese Room Core Principle (Searle 1980)',
            right: 'Pure formal symbol syntax is never sufficient for genuine semantic understanding or intentionality',
            rationale: 'Separates Weak AI simulation utility from literal Strong AI claims.',
            rationaleHi:
              '**Chinese Room Core Principle** साबित करता है कि कोरे नियम-आधारित **syntax** से कभी असली अर्थ (**semantics**) या आशय पैदा नहीं हो सकता।',
          },
          {
            id: 'p5',
            left: 'Biological Naturalism (Searle)',
            right: 'Consciousness arises from real neurobiological brain causation like stomach digestion, not software alone',
            rationale: 'Rejects both Cartesian substance dualism and Strong computational functionalism.',
            rationaleHi:
              '**Biological Naturalism** मानता है कि पाचन की तरह चेतना भी केवल सॉफ्टवेयर से नहीं बल्कि असली मस्तिष्क की जैविक कारण-प्रक्रिया से निकलती है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Language, Nativism, Relativity & Concepts',
        instruction: 'Match each Unit 2 thinker or concept to its precise theoretical claim.',
        instructionHi:
          'Unit 2 के प्रत्येक विचारक या अवधारणा को उसके सटीक सैद्धांतिक दावे से मिलाएं।',
        columnAHeader: 'Thinker / Term',
        columnBHeader: 'Exact Theoretical Claim',
        pairs: [
          {
            id: 'p1',
            left: 'Chomsky (1993) — I-Language & Poverty of Stimulus',
            right: 'Internal individual syntactic grammar far outstrips sparse childhood input, requiring innate Universal Grammar',
            rationale: 'Shifts linguistics onto internal cognitive constraints over social corpora.',
            rationaleHi:
              '**Chomsky (1993)** का कहना है कि बच्चे के पास मिलने वाले कम इनपुट की तुलना में आंतरिक व्याकरण (**I-Language**) बहुत बड़ा है, इसलिए जन्मजात Universal Grammar जरूरी है।',
          },
          {
            id: 'p2',
            left: 'Ibbotson & Tomasello (2016) — Usage-Based Model',
            right: 'Children learn diverse constructions via social intention-reading and statistical pattern-finding without UG',
            rationale: 'Challenges Universal Grammar using 7,000-language diversity and infant joint attention.',
            rationaleHi:
              '**Ibbotson & Tomasello (2016)** ~7,000 भाषाओं की विविधता दिखाकर कहते हैं कि बच्चे UG के बिना सामाजिक **intention-reading** और **pattern-finding** से सीखते हैं।',
          },
          {
            id: 'p3',
            left: 'Kay & Kempton (1984) — The Name Strategy',
            right: 'English green/blue words exaggerate perceptual gaps (absent in Tarahumara), yet reverse when labeling is blocked',
            rationale: 'Establishes moderate Sapir–Whorfian relativity rather than hard determinism.',
            rationaleHi:
              '**Kay & Kempton (1984)** दिखाते हैं कि शब्द रंगों में फर्क बढ़ाते हैं पर लेबल हटाने पर यह असर मिट जाता है—यानी **moderate Whorfian relativity**।',
          },
          {
            id: 'p4',
            left: 'Jesse Prinz (2002) — Proxytypes',
            right: 'Context-flexible multimodal perceptual and somatic brain simulations grounding concrete and abstract concepts',
            rationale: 'Revives concept empiricism over static Lockean portraits and amodal Mentalese.',
            rationaleHi:
              '**Jesse Prinz (2002)** के **Proxytypes** संदर्भ के अनुसार बदलने वाले बहु-संवेदी मस्तिष्क सिमुलेशन हैं जो Locke की तस्वीरों और अमूर्त Mentalese से बेहतर हैं।',
          },
          {
            id: 'p5',
            left: 'Amodal Mentalese Target',
            right: 'Classical assumption that core thought deploys abstract disembodied symbols wholly detached from sensory cortex',
            rationale: 'Targeted directly by Prinz’s perceptual grounding and neurocognitive studies.',
            rationaleHi:
              '**Amodal Mentalese Target** वह पुरानी धारणा है कि सोच संवेदी हिस्सों से कटे अमूर्त चिन्हों में चलती है, जिसे Prinz सीधे चुनौती देते हैं।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Phenomenology, Symbol Grounding & Robotics',
        instruction: 'Match each Unit 3 concept or critique accurately to Dreyfus (1999) or Hooijmans & Keijzer (2007).',
        instructionHi:
          'Unit 3 की प्रत्येक अवधारणा या आलोचना को Dreyfus (1999) या Hooijmans & Keijzer (2007) से सटीक रूप से मिलाएं।',
        columnAHeader: 'Concept / Position',
        columnBHeader: 'Analytical Significance',
        pairs: [
          {
            id: 'p1',
            left: 'Absorbed Skilled Coping (Dreyfus 1999)',
            right: 'Primary non-representational bodily Know-How preceding explicit logical rules and propositions',
            rationale: 'Drawn from Heidegger (Zuhandenheit) and Merleau-Ponty against GOFAI.',
            rationaleHi:
              '**Absorbed Skilled Coping** (Dreyfus) Heidegger और Merleau-Ponty के आधार पर शारीरिक **Know-How** को तार्किक नियमों से पहले रखता है।',
          },
          {
            id: 'p2',
            left: 'Husserl / Searle Representational Alignment',
            right: 'Both make internal mental contents or conditions of satisfaction primary before fluent world action',
            rationale: 'Explains why Dreyfus places Husserl closer to logical GOFAI than to Heidegger.',
            rationaleHi:
              '**Husserl / Searle Representational Alignment** दिखाता है कि Dreyfus Husserl को भी आंतरिक मानसिक सामग्री पर जोर देने के कारण GOFAI के करीब रखते हैं।',
          },
          {
            id: 'p3',
            left: 'Practical Breakdown (Vorhandenheit)',
            right: 'Disruption of smooth habit prompting explicit reflective propositional thinking as derivative backup',
            rationale: 'Explains why detached logic emerges secondarily during failure or novelty.',
            rationaleHi:
              '**Practical Breakdown (Vorhandenheit)** बताता है कि अलग-थलग तार्किक चिंतन तभी सामने आता है जब सहज आदत किसी रुकावट से टूटती है।',
          },
          {
            id: 'p4',
            left: 'The Frame Problem',
            right: 'Exponential bottleneck confronting rule-based AI trying to identify situationally relevant facts via logic alone',
            rationale: 'Solved effortlessly in lived humans by holistic bodily background familiarity.',
            rationaleHi:
              '**The Frame Problem** नियम-आधारित AI की वह सीमा है जहाँ अनगिनत तथ्यों में काम का तथ्य छांटना कठिन हो जाता है, जिसे इंसान शारीरिक समझ से हल कर लेता है।',
          },
          {
            id: 'p5',
            left: 'Biological Grounding (Hooijmans & Keijzer 2007)',
            right: 'Anchoring cognitive meaning in metabolic organism self-maintenance and sensorimotor action against Fregean AI',
            rationale: 'Goes beyond puppet-robot cameras to explain authentic representational semantics.',
            rationaleHi:
              '**Biological Grounding** (Hooijmans & Keijzer) Fregean AI के खिलाफ जीव के अपने अस्तित्व-रक्षण और sensorimotor जुड़ाव को अर्थ का आधार बनाती है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Conservative vs. Radical Embodiment & Image Schemas',
        instruction: 'Match each Unit 4 distinction or concept to its exact position in Kiverstein (2012) and Johnson (1999).',
        instructionHi:
          'Unit 4 के प्रत्येक भेद या अवधारणा को Kiverstein (2012) और Johnson (1999) की सटीक स्थिति से मिलाएं।',
        columnAHeader: 'Concept / Debate Term',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Conservative Embodiment (Kiverstein 2012)',
            right: 'Treats body cues and gestures strictly as causal inputs aiding neural representations inside the skull',
            rationale: 'Reforms rather than overturns computational neural-internalism.',
            rationaleHi:
              '**Conservative Embodiment** (Kiverstein) शरीर और हावभाव को केवल खोपड़ी के अंदर होने वाली सोच की मदद करने वाला कारण-सहायक मानता है।',
          },
          {
            id: 'p2',
            left: 'Radical Enactive Embodiment (Kiverstein 2012)',
            right: 'Maintains tightly coupled brain–body–environment sensorimotor loops literally constitute cognition itself',
            rationale: 'Dissolves sharp inner-computer vs. passive-external boundaries.',
            rationaleHi:
              '**Radical Enactive Embodiment** मानता है कि मस्तिष्क-शरीर-पर्यावरण का सघन sensorimotor चक्र खुद ही संज्ञान को रचता है।',
          },
          {
            id: 'p3',
            left: 'Coupling–Constitution Objection',
            right: 'Charges extended/radical theorists with confusing helpful causal tools for literal parts of mind',
            rationale: 'Critique (Adams & Aizawa) answered via reciprocal bidirectional dynamic loops.',
            rationaleHi:
              '**Coupling–Constitution Objection** यह चेतावनी देता है कि मदद करने वाले बाहरी औजारों को मन का हिस्सा न समझ लिया जाए, जिसका जवाब दोतरफा गतिशील जुड़ाव से दिया जाता है।',
          },
          {
            id: 'p4',
            left: 'Image Schemas (Mark Johnson 1999)',
            right: 'Recurring pre-verbal kinesthetic movement topologies like Container, Balance, and Path–Goal',
            rationale: 'Dynamic cross-modal patterns—never frozen flat mental snapshots.',
            rationaleHi:
              '**Image Schemas** (Mark Johnson) Container, Balance और Path जैसे बार-बार होने वाले गतिशील शारीरिक ढांचे हैं, न कि स्थिर तस्वीरें।',
          },
          {
            id: 'p5',
            left: 'Conceptual Metaphor in Reason',
            right: 'Projects physical spatial logic from bodily schemas straight into abstract deductive logic and moral justice',
            rationale: 'Dismantles objectivist myths of pure fleshless Reason.',
            rationaleHi:
              '**Conceptual Metaphor in Reason** शारीरिक अनुभवों के तर्क को अमूर्त गणित और न्याय तक ले जाकर शरीर-विहीन Reason के मिथक को तोड़ता है।',
          },
        ],
      },
    ],

    writtenQAs: [
      // --- UNIT 1 ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize **John Searle’s (1980) Chinese Room Argument** against **Strong AI**, and explain his responses to both the **Systems Reply** and the **Robot Reply**.',
        questionHi:
          '**Strong AI** के खिलाफ **John Searle (1980) के Chinese Room Argument** का सारांश लिखें, और **Systems Reply** तथा **Robot Reply** दोनों पर उनके जवाब समझाएं।',
        keyTermsToInclude: [
          'Weak AI vs. Strong AI',
          'Syntax vs. Semantics (intentionality)',
          'Chinese Room scenario',
          'Systems Reply (open-field memorization)',
          'Robot Reply (uninterpreted sensory symbols)',
        ],
        answerOutline: [
          'Distinguish **Weak AI** (`useful computational simulation tool`) from **Strong AI** (`program literally understands/constitutes mind`).',
          'State the core principle: formal computation runs solely on **syntax**, whereas genuine understanding requires **semantics (`intentionality`)**—demonstrated by an English speaker shuffling Chinese squiggles cleanly inside a room with zero comprehension.',
          'Present **Searle’s two classic rebuttals**: *(a)* **Systems Reply**: let the person *memorize the whole rulebook* in an open field (`still zero Chinese!`); *(b)* **Robot Reply**: camera wires merely feed uninterpreted symbol codes without semantics.',
        ],
        modelAnswer:
          'In *"Minds, Brains, and Programs"* (*Behavioral and Brain Sciences*, 1980), **John R. Searle** draws a decisive line between **Weak AI** (`treating computer programs as handy scientific simulation tools`, which he endorses) and **Strong AI** (`the bold thesis that an appropriately programmed computer literally *is* a mind holding genuine understanding`, which he refutes).\n\nImagine an English-only speaker locked inside a room manipulating unfamiliar Mandarin characters strictly via faultless English rule-books (`matching squiggle shapes purely syntactically`). Outside native speakers praise flawless answers—passing the **Turing Test**—yet inside, the operator understands **not a single word of Chinese!** Searle’s axiom stands clear: **syntax (`formal symbol rules`) is never sufficient for semantics (`intentional real-world meaning`)**.\n\n**Countering Rebuttals:**\n1. **The Systems Reply** protests that the *whole room system* (`not the individual inside`) understands Mandarin. Searle collapses this cleanly: let the inmate **memorize every ledger and walk outside in an open field**—now he *is* the entire formal system, yet still grasps zero Chinese!\n2. **The Robot Reply** bolts cameras and robotic arms onto the room. Searle replies that external cameras simply transmit digital sensory codes back into the identical syntactic lookup table, leaving real **semantic understanding (`grounded in neurobiological causation — Biological Naturalism`)** wholly absent.',
        simpleAnswerHi:
          'शुरुआत **Weak AI** (कंप्यूटर को उपयोगी सिमुलेशन टूल मानना, जिसे Searle मानते हैं) और **Strong AI** (सही प्रोग्राम खुद मन बन जाता है, जिसे वे नकारते हैं) के फर्क से करें। फिर मुख्य सिद्धांत रखें कि कंप्यूटर केवल **syntax** (नियम से चिन्ह मिलाना) चलाता है, जबकि समझ के लिए **semantics** (अर्थ की पकड़) चाहिए—जिसे चीनी कमरे में बैठा अनजान व्यक्ति साबित करता है। इसके बाद दोनों मुख्य जवाब लिखें: *(a)* **Systems Reply** पर Searle कहते हैं कि व्यक्ति पूरी किताब याद कर ले (खुद पूरा सिस्टम बन जाए) तो भी चीनी नहीं समझेगा; और *(b)* **Robot Reply** पर कि कैमरे और हाथ लगाने से भी अंदर सिंटैक्स ही जाता है। अंत में Searle का **Biological Naturalism** बताकर स्पष्ट करें कि वे Cartesian dualist नहीं हैं।',
        examinerNote:
          'Preserve **Weak vs. Strong AI**, **memorization rebuttal**, and avoid accusing Searle of Cartesian dualism (`highlight Biological Naturalism`).',
        sourceAnchor: 'John R. Searle (1980), Behavioral and Brain Sciences 3: 417–424',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Alan Turing’s (1950)** rationale for replacing *"Can machines think?"* with the **Imitation Game**, critically evaluating his defenses against **Consciousness** and **Lady Lovelace’s** objections alongside **Andrew Brook’s (2009)** distinction between philosophy *in* and *of* cognitive science.',
        questionHi:
          '*"Can machines think?"* की जगह **Imitation Game** लाने के **Alan Turing (1950)** के तर्क का विश्लेषण करें, और **Consciousness** व **Lady Lovelace** की आपत्तियों पर उनके बचाव का मूल्यांकन **Andrew Brook (2009)** के philosophy *in* और *of* cognitive science के भेद के साथ करें।',
        keyTermsToInclude: [
          'Philosophy IN vs. OF cognitive science (Brook 2009)',
          'Imitation Game operational benchmark',
          'Other-minds / Solipsism reply (Consciousness)',
          'Learning Child Machine (Lady Lovelace)',
          'Behavioral sufficiency vs. Searlean semantics',
        ],
        answerOutline: [
          'Situate **Andrew Brook (2009)**: **Philosophy *in* CogSci** frames cognitive architectures (`like Turing’s computationalism`), whereas **Philosophy *of* CogSci** evaluates whether behavioral criteria measure real cognition (`critiqued by Searle`).',
          'Explain **Turing’s (1950) pivot**: rescuing inquiry from ambiguous common language via blind text dialogue (`isolating intellect from physical carbon bias`).',
          'Unpack **two signature rebuttals**: *(i)* **Consciousness Objection** (`demanding direct interior sonnet-feeling collapses into solipsism regarding other humans!`); *(ii)* **Lady Lovelace’s Objection** (`adaptive "Child-Machine" learning programs escape static pre-coded scripts`).',
          'Critically evaluate the Turing Test (`strong operational test vs. Blockhead/Chinese Room syntactic loophole`).',
        ],
        modelAnswer:
          'Unit 1 opens by defining philosophy’s double contribution to mind-science (**Andrew Brook 2009**): **Philosophy *in* Cognitive Science** builds foundational conceptual models (`functionalism, architecture of thought`), whereas **Philosophy *of* Cognitive Science** audits explanatory coherence across linguistics, neuroscience, and AI.\n\n**1. Alan Turing’s Operational Reset (1950):** Seeing *"Can machines think?"* trapped in vague ordinary-language guesswork and anatomical prejudice, **Alan Turing** constructs the text-only **Imitation Game** (*Mind* 59): an interrogator converses blindly via teletype across domains to tell computer from human. Isolating typed intellect prevents knee-jerk rejection purely over copper wires (`carbon chauvinism`).\n\n**2. Key Philosophical Defenses (`Mind 1950`):**\n- **Against Jefferson’s Consciousness Objection:** Critics insist a computer can never *feel* grief over writing a sonnet. Turing strikes clinically: **how do you know *other humans* experience inward feelings apart from witty, emotional conversation and behavior?** Requiring private first-person inspection slips straight into **solipsism** (`making behavioral indistinguishability the only fair intersubjective test`).\n- **Against Lady Lovelace’s Objection:** To *"machines only obey programmers blindly,"* Turing answers presciently by proposing **learning "Child Machines"** subjected to reinforcement feedback—predicting emergent machine behavior capable of surprising creators completely.\n\n**3. Critical Verdict (`Philosophy OF Cognitive Science Audit`):** Turing excels pragmatically *if* viewed as dismantling biological chauvinism (`Brook’s IN mode`), yet falls vulnerable once behaviorism gets inflated into metaphysics (`Searle’s Chinese Room` & `Blockhead` lookup-tables prove outward typing can match humans **syntactically** without interior consciousness or grounded semantics—fueling the embodied turn in Units 3–4!).',
        simpleAnswerHi:
          'जवाब की शुरुआत **Andrew Brook (2009)** के दोहरे भेद से करें: **Philosophy *in* CogSci** (जो Turing की तरह मन के मॉडल बनाती है) और **Philosophy *of* CogSci** (जो उनकी सीमाओं की जांच करती है)। फिर **Turing (1950)** के व्यावहारिक मोड़ को समझाएं कि उन्होंने अस्पष्ट सवाल को छोड़कर अंधे टेक्स्ट-चैट (Imitation Game) को क्यों चुना ताकि मांस-मज्जा बनाम सिलिकॉन का पक्षपात हटे। इसके बाद उनकी दोनों मुख्य रक्षा लिखें: *(i)* **Consciousness Objection** का जवाब **other-minds parity** से (वरना *solipsism* होगा), और *(ii)* **Lady Lovelace** का जवाब सीखने वाली **Child Machines** से। अंत में Blockhead और Searle के Chinese Room से इसकी सीमाओं का संतुलित मूल्यांकन करें।',
        examinerNote:
          'Weave **Brook (2009)** cleanly into the **Turing–Searle** assessment to demonstrate genuine Unit 1 integration.',
        sourceAnchor: 'Andrew Brook (2009); Alan Turing (1950), Mind 59: 433–460',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain how **Paul Kay & Willett Kempton’s (1984)** two-stage color experiment comparing **English** and **Tarahumara** speakers supports a **Moderate (`rather than Deterministic`) Sapir–Whorf Hypothesis**.',
        questionHi:
          'समझाएं कि **English** और **Tarahumara** बोलने वालों की तुलना करने वाला **Paul Kay और Willett Kempton (1984)** का दो-चरणीय रंग प्रयोग किस तरह एक **Moderate (`न कि Deterministic`) Sapir–Whorf Hypothesis** का समर्थन करता है।',
        keyTermsToInclude: [
          'English (green vs. blue) vs. Tarahumara (siyóname)',
          'Experiment 1: The Name Strategy',
          'Perceptual Munsell boundary distortion',
          'Experiment 2: Neutralizing lexical boundary strategy',
          'Moderate Relativity vs. Hard Linguistic Determinism',
        ],
        answerOutline: [
          'Set up lexical asymmetry: **English** divides green/blue sharply; **Tarahumara** groups both under *siyóname*.',
          'Describe **Experiment 1**: evaluating equal physical-distance triads across the `green–blue` boundary (`Tarahumara follows true visual distance; English speakers pull chips apart across the word boundary via **The Name Strategy**`).',
          'Describe **Experiment 2**: blocking categorical naming instructions instantly **erases** the English boundary distortion—refuting hard determinism while proving **soft/moderate cognitive Whorfian influence**.',
        ],
        modelAnswer:
          'In *"What is the Sapir-Whorf Hypothesis?"* (*American Anthropologist*, 1984), **Paul Kay and Willett Kempton** test whether spoken language alters non-linguistic perception by comparing **English speakers** (`splitting "green" and "blue" strictly`) against **Tarahumara speakers** (`using one umbrella word *siyóname* spanning both`).\n\nIn **Experiment 1**, subjects picked which endpoint differed most across three physically equidistant chips straddling the English `green–blue` borderline. **Tarahumara** judges aligned cleanly with real optical wavelengths, whereas **English speakers systematically exaggerated differences straddling the English lexical boundary**—unconsciously deploying **The Name Strategy** (*"Chips A and B are both green while C is blue, so C must look further away!"*).\n\nCrucially, **Experiment 2** refuted hard linguistic determinism (*which claims language permanently wires visual blindness*): when researchers phrased instructions neutrally to block categorical naming (*"compare greenness vs. blueness directly"*), **English judgments collapsed seamlessly back to unbiased physical perception!** Together, both experiments establish a **Moderate Sapir–Whorfian Relativity**: language quietly nudges habitual categorization (`Name Strategy`), without imprisoning human vision inside irreversible reality walls.',
        simpleAnswerHi:
          'पहले शब्दों का अंतर बताएं: **English** में हरा (green) और नीला (blue) अलग शब्द हैं, जबकि **Tarahumara** दोनों के लिए एक ही शब्द *siyóname* इस्तेमाल करती है। फिर **Experiment 1** समझाएं: समान भौतिक दूरी वाले रंगों की तिकड़ी में अंग्रेजी बोलने वालों ने हरा-नीला सीमा पर फर्क बढ़ा-चढ़ाकर आंका (**The Name Strategy**), जबकि Tarahumara बोलने वालों ने वास्तविक रंग दूरी देखी। इसके बाद **Experiment 2** लिखें: जब निर्देशों से शब्दों के नामकरण को रोका गया, तो अंग्रेजी बोलने वालों का यह पूर्वाग्रह तुरंत **गायब** हो गया। इससे साफ साबित होता है कि भाषा दृष्टि को स्थायी रूप से नहीं बांधती बल्कि केवल नरम, पलटने लायक संज्ञानात्मक झुकाव (**Moderate Relativity**) पैदा करती है।',
        examinerNote:
          'Always cite **Experiment 1 (`Name Strategy` present)** AND **Experiment 2 (`reversible once naming neutralized`)**.',
        sourceAnchor: 'Paul Kay & Willett Kempton (1984), American Anthropologist 86(1): 65–79',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the clash between **Classical Cognitivist Nativism (`Chomsky 1993` & `Amodal Symbols`)** and the **Empiricist / Usage-Based Revolution (`Ibbotson & Tomasello 2016` & `Jesse Prinz 2002`)** across language acquisition, linguistic relativity (`Kay & Kempton 1984`), and mental representation.',
        questionHi:
          'भाषा अर्जन, भाषाई सापेक्षता (`Kay & Kempton 1984`), और मानसिक प्रतिनिधित्व के संदर्भ में **Classical Cognitivist Nativism (`Chomsky 1993` & `Amodal Symbols`)** और **Empiricist / Usage-Based Revolution (`Ibbotson & Tomasello 2016` & `Jesse Prinz 2002`)** के बीच के टकराव का आलोचनात्मक मूल्यांकन करें।',
        keyTermsToInclude: [
          'I-Language vs. E-Language & Poverty of Stimulus (Chomsky)',
          'Universal Grammar (UG) vs. 7,000-language diversity',
          'Intention-reading & Statistical pattern-finding (Tomasello)',
          'Proxytypes & Concept Empiricism (Prinz 2002)',
          'Moderate Whorfian Name Strategy (Kay & Kempton)',
          'Amodal Mentalese vs. Modal Grounding',
        ],
        answerOutline: [
          '**Introduction**: Unit 2’s seismic pivot—does mind begin with an *innate domain-specific logical grammar*, or *embodied/social domain-general cognition*?',
          '**Part 1 — Chomsky’s Rationalist Bastion (`1993`)**: *I-Language* internalism, *Plato’s Problem / Poverty of the Stimulus* (`structure-dependent syntax`), and innate **Universal Grammar (`UG`)** (`echoing Fodor’s amodal Mentalese`).',
          '**Part 2 — Usage-Based Linguistics (`Ibbotson & Tomasello 2016`)**: Disproving `UG` empirically via ~7,000 non-conforming grammars (`missing crisp noun/verb invariants`) and early concrete phrase templates built by **shared social intention-reading + pattern-finding**.',
          '**Part 3 — Conceptual Grounding (`Prinz 2002`) & Lexical Relativity (`Kay & Kempton 1984`)**: How **Prinz’s dynamic multimodal Proxytypes** replace dead Fodorian amodal codes (`handling compositionality & abstract social/emotional states`), while **Kay & Kempton** prove spoken lexical habits gently bias perceptual decisions.',
          '**Critical Synthesis (`Minimalist Merge & Neuro-Pluralism`)**: Assessing rationalist rebuttals (`minimal recursive Merge`, `associative imagery objection to Prinz`) to construct a mature hybrid model.',
        ],
        modelAnswer:
          '**1. The Battle Over Cognitive Architecture:** Few debates inside modern philosophy of cognitive science cut deeper than **Unit 2’s** clash between **Rationalist Nativism** (`led by Noam Chomsky and Jerry Fodor`) and **Empiricist–Interactive Architecture** (`championed by Michael Tomasello, Jesse Prinz, and moderate linguistic relativists`). At stake is how human infants climb from biological cries into infinite abstract meaning—and whether our brains think in **disembodied innate syntax (`UG / Mentalese`)** or **sensorimotor, socially grounded simulations**.\n\n**2. Chomsky’s Biolinguistic Rationalism (`1993`):** In *"On the nature, use, and acquisition of language,"* **Noam Chomsky** frames scientific linguistics strictly around **I-Language** (`internal, individual, intensional brain states`), setting loose public usage (**E-Language**) aside. Pointing to **Plato’s Problem (`Poverty of the Stimulus`)**—toddlers never hear negative grammatical drills yet instantaneously reject flat word-order moves in *"The man who is tall is happy"*—Chomsky concludes general associative learning cannot explain syntax. Only an innate, domain-specific genetic **Universal Grammar (`UG`)** pre-equips human brains with abstract hierarchical constraints awaiting environmental switches.\n\n**3. Usage-Based Refutation (`Ibbotson & Tomasello 2016`):** Nearly a quarter-century later, **Paul Ibbotson and Michael Tomasello** (*Scientific American* 2016) marshal striking empirical evidence that **Universal Grammar** failed cross-linguistic validation: **~7,000 world languages** (`Pirahã, Straits Salish, Riau Indonesian`) defy clean universal Chomskyan syntactic categories! Even closer to nursery reality, infants don’t operate abstract algebraic trees early on—they acquire frozen functional expressions (`"I wanna..."`, `"More milk"`) through two powerful **domain-general human evolutionary endowments**: **(a) Shared Intention-Reading** (`gaze-following and communicative cooperation decoding what caregivers mean`), and **(b) Statistical Pattern-Finding** (`gradually extracting flexible construction templates by analogy`). Rather than reverting to blind Skinnerian behaviorism, Tomasello replaces isolated syntactic switches with rich social–pragmatic intelligence!\n\n**4. Concept Empiricism (`Jesse Prinz 2002`) & Linguistic Relativity (`Kay & Kempton 1984`):** Paralleling Chomsky’s `UG` in syntax, **Jerry Fodor** insisted human concepts live inside **amodal, disembodied `Language of Thought` tokens (`#DEMOCRACY#`)**. **Jesse Prinz (2002)** dismantles that purely rationalist picture with **Concept Empiricism**: drawing on neurocognitive simulations, **Proxytypes** show thinking recruits context-variable ensembles across **vision, sound, motor memory, and bodily somatic feelings**—avoiding Locke’s static-portrait flaws while grounding even abstract nouns (`"justice"`, `"causation"`) directly inside perceptual–affective experience! Meanwhile, **Kay & Kempton (1984)** demonstrate across **English vs. Tarahumara** color boundaries that spoken lexical words (*"green" vs. "blue"*) subtly guide perceptual judgment via **The Name Strategy** (`Experiment 1`), yet stay gently overridable once explicit phrasing removes lexical naming (`Experiment 2`)—refining how language interacts flexibly with shared perceptual hardware!\n\n**5. Critical Synthesis & Open Frontiers:** Neither camp achieves effortless total victory alone. **Chomskyans (`2017`)** counter cleanly by trimming `UG` down to tiny recursive **`Merge`** (`claiming vast surface language variety never refutes a simple innate recursive seed!`), while critics of Prinz (`Machery`) challenge purely modal simulations over strict logical connectives (`"or"`, `"not"`). Even so, putting **Tomasello, Prinz, and Kay & Kempton** together delivers a decisive paradigm shift: **abstract mind doesn’t drop fully formed from isolated genetic syntax modules—it grows interactively out of shared social intention, cultural vocabulary, and multimodal perceptual grounding**, paving the exact road toward Unit 3’s phenomenological critique and Unit 4’s Embodied Mind.',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में Unit 2 की बड़ी बहस को सामने रखें: क्या मन जन्मजात अमूर्त नियमों से शुरू होता है या अनुभव और सामाजिक संवाद से? पहले भाग में **Chomsky (1993)** का पक्ष रखें (*I-Language*, *Poverty of the Stimulus*, जन्मजात *UG*) और Fodor का अमूर्त *Mentalese*। दूसरे भाग में **Ibbotson & Tomasello (2016)** की चुनौती रखें (~7,000 भाषाओं की विविधता, *Intention-Reading* और *Pattern-Finding*)। तीसरे भाग में **Prinz (2002)** के *Proxytypes* (बहु-संवेदी सिमुलेशन) और **Kay & Kempton (1984)** की *moderate relativity* को जोड़ें। अंत में Chomsky के नए **Minimalist Merge** जवाबों को भी परखते हुए एक संतुलित निष्कर्ष दें कि कैसे जीवविज्ञान और सामाजिक अनुभव मिलकर भाषा व विचार गढ़ते हैं।',
        examinerNote:
          'Check integration across **all four Unit 2 readings** (`Chomsky 1993`, `Ibbotson & Tomasello 2016`, `Kay & Kempton 1984`, `Prinz 2002`) plus explicit **Chomskyan Minimalist / Amodal counter-checks**.',
        sourceAnchor: 'Chomsky (1993); Kay & Kempton (1984); Ibbotson & Tomasello (2016); Prinz (2002)',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain why **Hubert Dreyfus (1999)** gives **Heideggerian phenomenology** primacy over *both* **Husserlian intentionality** and **classical logical AI (`GOFAI`)**.',
        questionHi:
          'समझाएं कि **Hubert Dreyfus (1999)** **Heideggerian phenomenology** को **Husserlian intentionality** और **classical logical AI (`GOFAI`)**—*दोनों* से ऊपर क्यों रखते हैं।',
        keyTermsToInclude: [
          'Husserl’s internal noema vs. Heidegger’s coping',
          'Zuhandenheit (Know-How) vs. Vorhandenheit (Know-That)',
          'The Frame Problem (background relevance)',
          'Breakdown as source of explicit logic',
          'Searle critique overlap',
        ],
        answerOutline: [
          'State Dreyfus’s unexpected grouping: **Husserl (`noema`)**, **Frege/Searle**, and **GOFAI** all prioritize explicit mental representations before engaged world-interaction.',
          'Present **Heidegger & Merleau-Ponty’s inversion**: fluent action rests fundamentally on **non-representational skilled bodily coping (`Know-How / Zuhandenheit`)**.',
          'Show why this explains the **Frame Problem** (`unbounded fact-lists cannot fix dynamic relevance`) and makes propositional logic (`Vorhandenheit`) strictly **derivative upon practical breakdown**.',
        ],
        modelAnswer:
          'In *"The Primacy of Phenomenology over Logical Analysis"* (*Philosophical Topics*, 1999), **Hubert L. Dreyfus** challenges classic analytic philosophy and symbolic AI (`GOFAI`) by drawing a striking boundary **inside** phenomenology itself.\n\n**1. Husserl Inside the Representational Trap:** Surprisingly, Dreyfus demonstrates that **Edmund Husserl** shares the exact foundational mistake of Frege, **John Searle (`conditions of satisfaction`)**, and GOFAI programmers: treating everyday intelligent perception as governed first by explicit **internal mental representations (`noema` / propositional rules)** inside consciousness. That model runs straight into **the Frame Problem**: no giant rule-list can logically specify which tiny sliver of infinite facts matters in fluid situations without combinatorial explosion.\n\n**2. Heidegger & Merleau-Ponty’s Primacy of Coping:** Following *Being and Time*, Dreyfus proves **Know-How (`absorbed skilled coping / Zuhandenheit`) precedes Know-That (`detached logical rules / Vorhandenheit`)**. Reaching effortlessly for a doorknob or recognizing familiar mood involves zero internal propositional computation; **explicit conscious rules emerge solely when coping suffers practical breakdown (`e.g., a jammed handle`)**, demonstrating phenomenology’s primordial explanatory grounding over detached logical analysis.',
        simpleAnswerHi:
          'सबसे पहले Dreyfus के चौंकाने वाले वर्गीकरण को बताएं: वे **Husserl (`noema`)**, **Frege/Searle**, और **GOFAI** सभी को एक ही तरफ रखते हैं क्योंकि ये सब किसी भी काम से पहले मन में स्पष्ट मानसिक नियमों (representations) की मांग करते हैं। इसके बाद **Heidegger और Merleau-Ponty** का उलटवार रखें: हमारा असली आधार बिना विचारों वाला **absorbed skilled coping (`Know-How` / *Zuhandenheit*)** है। यही बात **Frame Problem** को समझाती है (तथ्यों की कोई अंतहीन सूची स्थिति की सहज समझ नहीं दे सकती) और दिखाती है कि अलग-थलग तार्किक सोच (*Vorhandenheit*) केवल काम में रुकावट (**breakdown**) आने पर ही पैदा होती है।',
        examinerNote:
          'Clearly isolate why **Husserl** sits on the *representationalist* side in Dreyfus (1999) while **Heidegger + Merleau-Ponty** rescue *non-representational coping*.',
        sourceAnchor: 'Hubert L. Dreyfus (1999), Philosophical Topics 27(2): 3–24',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Hooijmans & Keijzer’s (2007)** critique of the **Fregean AI tradition**, explaining how **biological grounding** resolves the **Symbol Grounding Problem** far more radically than the classic **"Robot Reply"** criticized by Searle.',
        questionHi:
          '**Hooijmans और Keijzer (2007)** द्वारा की गई **Fregean AI tradition** की आलोचना का विश्लेषण करें, और समझाएं कि **biological grounding** किस तरह **Symbol Grounding Problem** को Searle द्वारा आलोचित पुराने **"Robot Reply"** से कहीं ज्यादा बुनियादी तरीके से हल करती है।',
        keyTermsToInclude: [
          'Frege’s anti-psychologist Sense/Reference split',
          'Symbol Grounding Problem (uninterpreted circularity)',
          'Searle’s 1980 Robot Reply flaw',
          'Metabolic survival & sensorimotor coupling',
          'Autonomy over disembodied truth-calculus',
        ],
        answerOutline: [
          'Diagnose **Fregean AI**: how **Frege’s** clean separation of logical `Sinn/Bedeutung` from messy biological psychology misled cognitive science into modeling living intelligence as floating truth-calculi.',
          'Define the **Symbol Grounding Problem**: syntactic symbols referencing only internal binary dictionary tables hold zero worldly semantics (`causing GOFAI failure in physical environments`).',
          'Contrast **Searle’s 1980 Robot Reply** (`bolting dumb camera sensors onto a syntactic Chinese Room still delivers blind shapes!`) with **Hooijmans & Keijzer’s Biological Grounding** (`self-maintaining metabolic survival + closed sensorimotor loops give stimuli intrinsic valence directly`).',
        ],
        modelAnswer:
          'In *"Robotics, biological grounding and the Fregean tradition"* (*Pragmatics & Cognition*, 2007), **Hooijmans and Keijzer** trace symbolic AI’s stagnation directly to a historic philosophical category error.\n\n**1. The Misapplied Fregean Blueprint:** **Gottlob Frege** famously purged psychology and biology out of logic to protect pure mathematical objectivity (`separating timeless Sinn and truth-values from living brain chemistry`). While brilliant for mathematics, importing Frege’s **disembodied, anti-biological truth-calculus** straight into cognitive science convinced early AI pioneers that human minds work like context-free logic software—triggering the acute **Symbol Grounding Problem**: inside a pure computer, tokens point solely toward other arbitrary symbols (`"dictionary-in-Chinese"` with zero real-world reference!).\n\n**2. Why Biological Grounding Beats Searle’s "Robot Reply":** In 1980, **John Searle** swatted aside the **"Robot Reply"** effortlessly because its proponents kept a blind syntactic Chinese-Room ledger inside the robot’s head (`camera pixels simply arrived as ungrounded extra squiggles`). **Hooijmans & Keijzer** propose a radically deeper biological cure: genuine cognitive grounding requires **self-maintaining metabolic organization coupled continuously to sensorimotor action** (`inspired by autonomous living bacteria and adaptive behavior-based robotics`). For an active metabolizing organism, a sugar gradient or colliding wall isn’t an arbitrary ASCII code—it carries immediate **biological survival significance (`enabling authentic meaning prior to Fregean syntax`)**.',
        simpleAnswerHi:
          'शुरुआत इस बात से करें कि Hooijmans & Keijzer गणित में Frege का सम्मान करते हैं, पर यह ऐतिहासिक गलती दिखाते हैं कि AI ने उनके मनोविज्ञान-विहीन तार्किक मॉडल (*Sinn/Bedeutung*) को जीवित दिमाग का मॉडल मान लिया। इससे **Symbol Grounding Problem** पैदा हुआ—जहाँ चिन्ह सिर्फ दूसरे चिन्हों की ओर इशारा करते हैं और दुनिया से नहीं जुड़ते। फिर **Searle के 1980 Robot Reply** से फर्क साफ करें: एक सिंटैक्टिक कंप्यूटर पर सिर्फ कैमरा लगा देने से प्रतीक जीवंत नहीं होते, जबकि असली **biological grounding** में अर्थ जीव के अपने **metabolic अस्तित्व-रक्षण और निरंतर sensorimotor जुड़ाव** से पैदा होता है।',
        examinerNote:
          'Make clear that Hooijmans & Keijzer honor Frege inside *mathematics* while pinpointing why applying his anti-psychologism to *biological cognition* failed.',
        sourceAnchor: 'M. P. L. M. Hooijmans & Fred Keijzer (2007), Pragmatics & Cognition 15(3): 515–546',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Conservative (`Body-Bounded`) Embodiment** from **Radical (`Enactive`) Embodiment** in **Julian Kiverstein (2012)**, clarifying the role of the **Coupling–Constitution** debate.',
        questionHi:
          '**Julian Kiverstein (2012)** में **Conservative (`Body-Bounded`) Embodiment** और **Radical (`Enactive`) Embodiment** के बीच फर्क बताएं, और इसमें **Coupling–Constitution** बहस की भूमिका स्पष्ट करें।',
        keyTermsToInclude: [
          'Conservative / Body-Bounded Embodiment',
          'Radical / Enactive Embodiment',
          'Causal influence vs. Constitutive basis',
          'Coupling–Constitution Fallacy (Adams & Aizawa)',
          'Brain–body–world dynamic loop',
        ],
        answerOutline: [
          'Define **Conservative Embodiment**: treats bodily sensations, gestures, and modal cortex areas as **causal aids / simulation formats**, while keeping actual **cognitive constitution strictly inside neural skull boundaries** (`Clark/Goldman/Barsalou`).',
          'Define **Radical Enactive Embodiment**: insists **coupled brain–body–environment sensorimotor interactions *constitute* cognition itself** without detached classical inner world-models (`Thompson, Noë, Chemero`).',
          'Explain **Coupling–Constitution Critique**: skeptics argue tight causal interaction doesn’t make external limbs/tools literally *part of mind*; radical theorists answer via bidirectional systemic reciprocity.',
        ],
        modelAnswer:
          'In *"The Meaning of Embodiment"* (*Topics in Cognitive Science* 4(4), 2012), **Julian Kiverstein** proves *"embodied cognition"* splits cleanly into **two fundamentally opposed research programs**:\n\n**1. Conservative (`Body-Bounded`) Embodiment:** Thinkers like Goldman or early modal cognitivists agree human anatomy, hand gestures, and sensory formats **causally shape and assist thought** (`offloading memory or shaping modal brain simulations`). Crucially, however, they preserve classical internalism regarding **constitution**: real cognition still happens exclusively *inside neural skull boundaries*.\n\n**2. Radical (`Enactive`) Embodiment:** Theorists like Evan Thompson, Alva Noë, and Anthony Chemero reject traditional skull-bound representation altogether, insisting **cognition *is* the continuous, dynamically coupled interaction spanning brain, moving body, and structured world** (`such as skilled blind navigation via a vibrating cane`).\n\nThis exact split triggers the **Coupling–Constitution Objection** (`Adams & Aizawa`): critics charge radicals commit a category error by equating helpful causal environment coupling (`like air helping brains stay alive`) with genuine cognitive constitution. Radicals respond that where symmetric continuous world–body feedback loops operate seamlessly, drawing sharp cuts inside the cranium fractures one coherent living cognitive process.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर के केंद्र में **Causation (Conservative)** बनाम **Constitution (Radical)** का अंतर रखें। **Conservative Embodiment** मानता है कि शरीर की बनावट, हावभाव और संवेदी क्षेत्र सिर्फ *कारण-सहायक* हैं—असली संज्ञान अभी भी खोपड़ी के अंदर के न्यूरल प्रतिनिधित्व में ही रहता है। इसके उलट **Radical Enactive Embodiment** दावा करता है कि मस्तिष्क, शरीर और पर्यावरण के बीच का सक्रिय sensorimotor जुड़ाव खुद ही संज्ञान को **रचता (constitutes)** है, बिना किसी पारंपरिक आंतरिक प्रतीक के। अंत में **Coupling–Constitution Critique** (`Adams & Aizawa`) समझाएं कि मदद करने वाली बाहरी चीजों को मन का हिस्सा मानने की गलती से कैसे बचा जाए।',
        examinerNote:
          'Ensure **Causation (`Conservative`) vs. Constitution (`Radical`)** sits visibly at the center of the contrast.',
        sourceAnchor: 'Julian Kiverstein (2012), Topics in Cognitive Science 4(4): 740–758',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Construct an overarching synthesis of **GE 1 (*Introduction to Cognitive Science*)** linking **Mark Johnson’s (1999) *Embodied Reason* (`Image Schemas & Conceptual Metaphor`)** and **Julian Kiverstein’s (2012) *Radical vs. Conservative Embodiment*** back to **classical AI limits (`Turing 1950; Searle 1980`)**, **linguistic-conceptual grounding (`Chomsky, Tomasello, Prinz`)**, and **phenomenology (`Dreyfus, Hooijmans & Keijzer`)**.',
        questionHi:
          '**GE 1 (*Introduction to Cognitive Science*)** का एक व्यापक संश्लेषण तैयार करें जो **Mark Johnson (1999) के *Embodied Reason* (`Image Schemas & Conceptual Metaphor`)** और **Julian Kiverstein (2012) के *Radical vs. Conservative Embodiment*** को वापस **classical AI की सीमाओं (`Turing 1950; Searle 1980`)**, **भाषाई-वैचारिक आधार (`Chomsky, Tomasello, Prinz`)**, और **phenomenology (`Dreyfus, Hooijmans & Keijzer`)** से जोड़े।',
        keyTermsToInclude: [
          'Syntactic vs. Semantic gap (Turing / Searle)',
          'UG vs. Usage-based & Proxytypes (Chomsky / Tomasello / Prinz)',
          'Heideggerian Coping & Biological Grounding (Dreyfus / Keijzer)',
          'Image Schemas (Container, Balance, Path) & Metaphor (Johnson)',
          'Conservative vs. Radical Enactive Embodiment (Kiverstein)',
          '4E Cognitive Pluralism',
        ],
        answerOutline: [
          '**Introduction**: Tracing the two-generation arc of cognitive science (**Andrew Brook 2009**)—shifting from disembodied classical computation toward situated, biological, embodied cognition.',
          '**Arc 1 — The Grounding Crisis (`Units 1 & 3`)**: Why **Turing’s** formal symbol game hits **Searle’s Chinese Room (`syntax without semantics`)**, **Dreyfus’s Frame Problem (`Heideggerian Know-How precedes Husserlian/GOFAI Know-That`)**, and **Hooijmans & Keijzer’s biological anti-Fregean diagnosis**.',
          '**Arc 2 — Language, Concepts & Bodily Metaphors (`Units 2 & 4`)**: How **Ibbotson & Tomasello (2016)** (`intention-reading/pattern-finding`), **Kay & Kempton (`moderate lexical bias`)**, and **Prinz’s (`2002`) multimodal Proxytypes** dissolve amodal rationalism—culminating in **Mark Johnson’s (1999) *Image Schemas* (`Container, Balance, Path`)** powering logic and ethics via **Conceptual Metaphor**!',
          '**Arc 3 — Mapping Embodiment’s Internal Debate (`Kiverstein 2012`)**: Weighing **Conservative modal simulations** (`Prinz, Clark-early`) against **Radical Enactive loops** (`Noë, Thompson, Dreyfus`) via the *Coupling–Constitution* challenge.',
          '**Critical Synthesis**: Why mature twenty-first-century mind science balances **grounded offline representation (`scientific math/logic`)** cleanly upon **embodied, metabolically anchored, socially attuned world-coping**.',
        ],
        modelAnswer:
          '**1. From Software Inside Skulls to Embodied Organisms in Worlds:** Organized around **Andrew Brook’s (2009)** twin mandate—Philosophy *IN* cognitive science (`modeling mind`) and Philosophy *OF* cognitive science (`auditing foundations`)—DU **GE 1** tells one dramatic intellectual story: the rise, crisis, and embodied transformation of cognitive science.\n\n**2. Act I — Formal Computation & The Grounding Crisis (`Turing, Searle, Dreyfus, Hooijmans & Keijzer`):**\nFirst-generation cognitive science modeled the brain after **Alan Turing’s (1950)** discrete symbol-processor and **Gottlob Frege’s** anti-biological truth-calculus—treating intelligence as amodal syntax independent of living flesh. Immediately, three devastating philosophical diagnostics exposed fatal hollowness inside pure symbol-shuffling:\n- **Searle’s Chinese Room (1980):** Demonstrated cleanly that passing behavioral **Imitation Games** purely via blind rule-tables delivers **syntax without genuine intentional semantics** (`defeating Strong AI even against Systems, Robot, and Brain-Simulator replies`, grounding *Biological Naturalism*).\n- **Dreyfus’s Frame Problem (1999):** Indicted both **GOFAI** and **Husserl’s inner *noema*** (`plus Searlean internal satisfaction conditions!`), proving absorbed **Heidegger–Merleau-Ponty bodily coping (`Zuhandenheit / Know-How`)** outperforms context-free propositional lists (`Vorhandenheit`), which enter strictly derivatively upon practical **breakdown**.\n- **Hooijmans & Keijzer (2007):** Diagnosed how copying Frege divorced symbols from living survival, arguing genuine robotic/human intelligence demands **self-maintaining metabolic organization + sensorimotor feedback loops** (`biological grounding`).\n\n**3. Act II — Rebuilding Language & Concepts From Flesh & Social Use (`Chomsky, Tomasello, Kay/Kempton, Prinz, Johnson`):**\nUnit 2 and Unit 4 replace disembodied innateness cleanly from the ground up:\n- **Language Without Rigid Blueprints:** Challenging **Chomsky’s (1993)** **Universal Grammar (`UG` / `I-Language`)**, **Ibbotson & Tomasello (2016)** explain ~7,000 divergent languages via **shared human social intention-reading and statistical pattern-finding**, while **Kay & Kempton (1984)** prove lexical labels (`green/blue` vs. Tarahumara *siyóname*) steer categorical judgments softly (`Name Strategy`) without genetic determinism.\n- **Concepts & Reason Anchored in Sensorimotor Schemas:** **Jesse Prinz (2002)** dismantles pure amodal `#SYMBOLS#` through **Proxytypes** (`dynamic multimodal sensory/affective simulations`), which **Mark Johnson (1999)** pushes cleanly up into pure philosophy itself: even abstract deductive containment (`All A are B`), causal necessity, and moral fairness deploy evolutionary kinesthetic **Image Schemas (`CONTAINER, BALANCE, SOURCE–PATH–GOAL`)** via **Conceptual Metaphor** (`"no fleshless pure Reason!"`).\n\n**4. Act III — Arbitrating Conservative vs. Radical Embodiment (`Julian Kiverstein 2012`):**\nEven after rejecting disembodied logic, Unit 4 guards against empty buzzwords through **Kiverstein’s (2012)** decisive fork:\n- **Conservative Embodiment** (`Prinz, Goldman, barsalou-style simulations`) anchors thought inside modal sensory-motor *brain* processes assisted causally by hands and language—avoiding the **Coupling–Constitution Fallacy (`Adams & Aizawa`)** while retaining clean accounts of **offline imagination (`mathematics, distant future plans`)**.\n- **Radical Enactive Embodiment** (`Dreyfus, Thompson, Noë, Hooijmans & Keijzer`) pushes further, treating **bidirectional brain–body–world sensorimotor engagement itself as constitutive of live cognition**—best capturing real-time fluid perception, robotic agility, and absorbed coping.\n\n**5. Final Verdict:** A comprehensive cognitive science neither discards symbolic abstraction (`nor reduces poetry/justice purely to mechanical reflexes`) nor traps intelligence inside ungrounded Chinese Rooms: it roots **flexible social language (`Tomasello`), contextual sensory concepts (`Prinz`), and metaphorical logic (`Johnson`)** securely inside **biologically grounded, enactively coupled human embodiment (`Dreyfus, Hooijmans & Keijzer, Kiverstein`)**.',
        simpleAnswerHi:
          'इस 20-नंबर के संश्लेषण की शुरुआत **Andrew Brook (2009)** के Philosophy *IN* और *OF* Cognitive Science के ढांचे से करें—जो दिखाता है कि संज्ञानात्मक विज्ञान कैसे शरीर-विहीन सॉफ्टवेयर मॉडल से शरीर-बद्ध और सक्रिय मन की ओर बढ़ा। **Arc 1 (Units 1 & 3)** में दिखाएं कि कैसे Turing के औपचारिक चिन्ह Searle की **syntax vs. semantics**, Dreyfus के **Frame Problem**, और Keijzer की **Fregean AI** आलोचना से टकराते हैं। **Arc 2 (Units 2 & 4)** में Chomsky के जन्मजात नियमों के सामने Tomasello की सामाजिक समझ, Prinz के *Proxytypes*, Kay–Kempton की सापेक्षता, और **Johnson** के *Image Schemas* व *Conceptual Metaphor* को रखें। अंत में **Kiverstein (2012)** की Conservative बनाम Radical बहस से निष्कर्ष निकालें कि परिपक्व संज्ञानात्मक विज्ञान कैसे अमूर्त विज्ञान और शारीरिक जुड़ाव दोनों को संतुलित करता है।',
        examinerNote:
          'Distinction-level capstone responses connect **Brook’s IN/OF lens**, **Searle’s Syntax/Semantics**, **Dreyfus’s Heidegger vs. Husserl**, **Keijzer’s Fregean critique**, **Chomsky vs. Tomasello**, **Prinz/Johnson**, and **Kiverstein’s Causal-vs.-Constitutive split** into one seamless narrative.',
        sourceAnchor: 'Full GE 1 Synthesis: Brook, Turing, Searle, Chomsky, Kay/Kempton, Tomasello, Prinz, Dreyfus, Hooijmans & Keijzer, Kiverstein, Johnson',
      },
    ],
  },
};

export default suite;
