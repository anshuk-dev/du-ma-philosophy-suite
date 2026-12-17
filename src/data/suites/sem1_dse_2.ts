import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dse_2',
  code: 'DSE 2',
  semester: 1,
  title: 'Philosophy of Mind (Western)',
  guideWords: 'PHYSICALISM — CAUSATION — CONSCIOUSNESS',
  orientation: {
    simpleOverview:
      'Pinch your arm and you feel a sharp sting; listen to a favorite song and you feel sudden joy. Inside your skull, however, scientists only find electrical impulses and wet gray brain cells. Philosophy of Mind (Western) confronts one of life’s deepest puzzles: how do vivid feelings, beliefs, and conscious experiences fit inside a physical universe? First, we compare dualism (mind and body are distinct) with physicalism (everything is fundamentally physical), including computer-like functionalism. Next, we ask how thoughts can actually move your hand if physics already explains every muscle twitch. Then we meet two bold extremes: eliminativism (common-sense beliefs are flawed myths) and panpsychism (mind-like qualities exist everywhere). Finally, we weigh emergentism and quantum consciousness claims.',
    simpleOverviewHi:
      'हाथ पर चुटकी काटते ही आपको तेज दर्द महसूस होता है, और कोई पसंदीदा गाना सुनते ही खुशी की लहर दौड़ जाती है। लेकिन आपकी खोपड़ी के अंदर वैज्ञानिकों को सिर्फ बिजली के झटके और गीली धूसर कोशिकाएं (neurons) ही मिलती हैं। **Philosophy of Mind (Western)** जीवन की इसी सबसे बड़ी पहेली से जूझती है: भौतिक दुनिया के अंदर सजीव एहसास, विश्वास और चेतना कैसे फिट बैठते हैं? इस course की चार units में हम पहले **Dualism** और **Physicalism** (साथ ही कंप्यूटर जैसे **Functionalism**) की तुलना करते हैं; फिर **Mental Causation** की समस्या देखते हैं, **Eliminativism** और **Panpsychism** के दो विपरीत रास्तों पर चलते हैं, और अंत में **Emergentism**, **Biological Naturalism** तथा **Quantum Consciousness** के दावों को परखते हैं।',
    whatIsIt:
      'Philosophy of Mind (Western)—DU M.A. Elective DSE 2—tackles humanity’s most intimate enigma: **how conscious experience, beliefs, pains, and desires fit inside a physical universe governed by neurobiology and fundamental physics**. Spanning **Cartesian Dualism, Physicalism, Functionalism, Jaegwon Kim’s Mental Causation Exclusion Problem, Churchland’s Eliminativism, Russellian Panpsychism, Strong Emergentism, Searle’s Biological Naturalism, and Quantum-Consciousness debates**, this paper traces the full dialectical map of contemporary mind science.',
    whyItMatters:
      'Every claim in neuroscience, artificial intelligence, psychiatry, and cognitive psychology quietly assumes an answer to the mind–body problem. Can silicon software *genuinely think or feel* if mind is purely functional (*Putnam, Fodor*)? If neural firings completely obey physics, does your conscious *decision* to raise your hand actually move a muscle, or is consciousness a powerless passenger (*Kim*)? Could folk talk of "beliefs" vanish like witchcraft (*Churchland*), does fundamental physics hide micro-consciousness inside electrons (*Goff*), or can biology explain subjectivity without dualism (*Searle*)? DSE 2 arms you to test every candidate rigorously.',
    unitArc:
      '**Unit 1** establishes the baseline polarity between **Dualism** (**Howard Robinson 2023**: Substance vs. Property dualism, interaction vs. epiphenomenalism) and **Physicalism** (**Andreas Elpidorou 2018**: **Hempel’s Dilemma**, supervenience, grounding), introducing **Jerry Fodor’s (1981)** famous functionalist map (`software vs. hardware`). **Unit 2** tests the causal architecture of mental states: **Hilary Putnam’s** **Multiple Realizability** demolition of *both* Behaviorism (*Super-Spartans*) and Mind–Brain Type Identity (*octopus/alien pain*), colliding directly with **Jaegwon Kim’s (2000)** **"Exclusion / Supervenience Argument"** threatening non-reductive physicalists with epiphenomenalism! **Unit 3** leaps to radical alternatives when standard physicalism stalls: **Paul Churchland’s (2007)** **Eliminative Materialism** (treating *folk psychology* like abandoned phlogiston in favor of computational neuro-vectors) pitched against **Philip Goff’s (2017)** **Russellian Panpsychism** (solving *Galileo’s structural physics gap* by placing consciousness inside matter’s intrinsic nature—while confronting the **Combination Problem**). **Unit 4** closes at the cutting edge of consciousness theory: **Gerald Vision’s (2017)** **Weak vs. Strong Emergentism** (irreducible *downward causation*), **John Searle’s (2007)** **Biological Naturalism** (*first-person ontology caused naturally by brains like liquid H₂O*), and **Valia Allori’s (2021)** sober physics audit of **Quantum Mechanics and Consciousness** (*measurement problem, Wigner/Penrose vs. GRW/Bohm*).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Taxonomy of Mind–Body Theories',
        competency:
          'Distinguish Substance Dualism from Property Dualism, Behaviorism from Type-Identity Physicalism, Functionalism from Neuro-Eliminativism, and Weak from Strong Emergence.',
        diagnosticCheck:
          'Can you distinguish *pain = behavior disposition* (Behaviorism), *pain = C-fibers firing* (Type-Identity), and *pain = functional input–output role* (Functionalism)?',
      },
      {
        tier: 'Intermediate',
        focus: 'Signature Objections & Thought Experiments',
        competency:
          'Reconstruct Putnam’s *Super-Spartans* and *Octopus* arguments, **Hempel’s Dilemma** in defining physicalism, Goff’s *"intrinsic nature"* motivation (`Galileo’s Error`), and Searle’s *H₂O Liquidity* analogy.',
        diagnosticCheck:
          'Can you explain *why* octopuses refuting "pain = C-fibers" defeats **Type-Identity** *without* defeating **Token Physicalism**, and why *"current vs. ideal future physics"* traps Physicalists?',
      },
      {
        tier: 'Advanced',
        focus: 'Causal Exclusion, Combination & Measurement Puzzles',
        competency:
          'Trace **Jaegwon Kim’s Supervenience/Exclusion Argument** step by step (*Causal Closure + Supervenience + Non-Overdetermination → Epiphenomenalism*), Churchland’s neural-network refutation of *"self-refutation"*, the **Combination Problem** for Panpsychism, and **downward causation** challenges in Vision (2017).',
        diagnosticCheck:
          'Can you draw why `M -> M*` collapses into `P -> P*` under Kim’s Exclusion Argument, and contrast *Wigner-style observer collapse* against objective collapse (*GRW*) in Allori (2021)?',
      },
      {
        tier: 'Expert',
        focus: 'Fine-Grained Nuances & Cross-Theory Traps',
        competency:
          'Navigate subtle boundaries: *Conceptual/Semantic* vs. *Ontological* dualism, *Russellian Panpsychism* vs. crude *animistic rock-beliefs*, why Searle insists **first-person ontological irreducibility** does NOT prove anti-physicalist **Cartesian Dualism**, and *Strong Emergence* vs. *Property Dualism*.',
        diagnosticCheck:
          'Can you spot why calling Searle a *"Property Dualist"* misses his critique of dualistic vocabulary (`"Dualism Revisited"`), and why Churchland denies *"Eliminativism contradicts itself by believing EM"*?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: DUALISM AND PHYSICALISM
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Dualism and Physicalism',
      whatThisUnitCovers:
        'This unit maps the foundational battleground between **Dualism** and **Physicalism** via **Howard Robinson (2023)** (*SEP*: Substance vs. Property Dualism and classical arguments), **Andreas Elpidorou (2018)** (*Topoi*: **Hempel’s Dilemma**, Supervenience, and the definition of Physicalism), and **Jerry Fodor (1981)** (*Scientific American*: historic arc from dualism and behaviorism to functionalist software).',
      simpleIntro:
        'When you decide to lift a coffee cup, did an invisible non-physical mind push your physical arm, or is your mind simply your brain at work? This unit introduces the classic clash between dualism—the view championed since Descartes that mind and matter are fundamentally different—and physicalism, the modern view that everything rests on physical stuff. Using Howard Robinson’s map of dualisms, Andreas Elpidorou’s analysis of physicalism (and Hempel’s Dilemma: does ’physical’ mean today’s incomplete physics or some unknown future physics?), and Jerry Fodor’s classic survey, we trace how philosophers moved from behaviorism and brain-identity toward functionalism: treating the mind like software running on brain hardware.',
      simpleIntroHi:
        'जब आप कॉफी का कप उठाने का फैसला करते हैं, तो क्या किसी अदृश्य अभौतिक मन ने आपके हाथ को धक्का दिया, या आपका मन खुद आपके दिमाग के काम करने का ही एक तरीका है? यह unit **Dualism** (Descartes की वह सोच कि मन और शरीर बिल्कुल अलग हैं) और **Physicalism** (कि सब कुछ भौतिक तत्वों पर टिका है) की सीधी भिड़ंत से शुरू होती है। **Howard Robinson**, **Andreas Elpidorou** (और **Hempel’s Dilemma**) तथा **Jerry Fodor** के ज़रिए हम देखते हैं कि कैसे विचारक behaviorism और brain-identity से आगे बढ़कर **Functionalism**—यानी दिमाग के hardware पर चलने वाले software—तक पहुँचे।',
      readingGuides: [],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Varieties of Dualism & Classic Mind–Body Arguments (Robinson 2023; Fodor 1981)',
          tier: 'Basic',
          simpleBasicsHi:
            'मन के दर्शन में **Dualism** मानता है कि मानसिक अनुभव पूरी तरह भौतिक पदार्थ में नहीं समा सकते। इसके दो बड़े रूप हैं: **Substance Dualism** (जहाँ मन और शरीर दो बिल्कुल अलग चीज़ें हैं, जैसे मशीन पर बैठा कोई अदृश्य भूत) और **Property Dualism** (जहाँ एक ही भौतिक दिमाग है, पर उसके पास कुछ ऐसे अनुभव वाले गुण—**qualia**—हैं जिन्हें भौतिकी नहीं पकड़ पाती)।',
          simpleDeepHi:
            'Howard Robinson (2023) दिखाते हैं कि **Substance Dualism** को राजकुमारी Elisabeth का सबसे बड़ा सवाल अटकाता है: बिना आकार-भार वाली आत्मा भौतिक न्यूरॉन्स को धक्का कैसे दे सकती है? वहीं **Property Dualism** अक्सर **Epiphenomenalism** के खतरे में फंस जाता है—यानी दिमाग तो एहसास पैदा करे, पर आपका दर्द या विचार कभी शरीर के काम पर असर न डाल सके।',
          layer1_whatIsIt:
            'In philosophy of mind, **Dualism** denies that mentality reduces cleanly to physical matter alone—holding that mind and body (or mental properties and physical brain states) belong to fundamentally distinct ontological kinds (**Howard Robinson 2023**). It divides principally into **(1) Substance Dualism** (Descartes’s two distinct substances: spatially extended body *res extensa* vs. non-spatial thinking mind *res cogitans*) and **(2) Property Dualism** (holding there is *only one* physical brain-substance, yet it generates **irreducibly non-physical conscious properties / qualia**).',
          layer2_whyItMattersAndAnalogy:
            'Compare a **software program running inside an aluminum laptop** versus a **ghost invisibly hovering over a keyboard**. **Substance Dualism** says the real thinker is an immaterial soul (*ghost*) somehow nudging bodily brain neurons (`interactionism`, struggling immediately with Princess Elisabeth’s classic *causal interface* puzzle: *"How can weightless non-spatial soul push spatial brain molecules without breaking conservation of energy?"*—pushing rivals into **Occasionalism** or **Parallelism**). **Property Dualism** drops the ghostly extra soul altogether: just as spinning metal generates magnetism, the physical brain possesses both *electrical* properties (`observable from outside`) and **irreducibly subjective phenomenal properties** (`what it feels like from inside`, often drifting toward **Epiphenomenalism**, where physical fire makes pain-smoke rise impotently!).',
          layer3_deepMechanism:
            'Howard Robinson (2023) classifies both **sub-types** and **major pro-dualist arguments**:\n**(1) Causal Typology:** *Interactionist Dualism* (mind & brain causally influence each other); *Epiphenomenalism* (brain causes conscious qualia, yet qualia *never* cause physical behavior); *Parallelism / Occasionalism* (mind & brain run synchronized like two matched clocks without colliding).\n**(2) Four Classic Arguments Supporting Dualism:**\n- *Predicate / Conceptual Irreducibility:* Everyday subjective descriptions (`"sharp pain"`) don’t translate analytically into physics talk.\n- *Modal / Zombie Conceivability Argument:* Following Descartes and Chalmers, if we can coherently **conceive** a molecule-for-molecule physical duplicate (*Philosophical Zombie*) wholly devoid of inner conscious experience (*without logical contradiction*), then consciousness cannot be identical with physical facts!\n- *Knowledge Argument (Frank Jackson’s Mary):* Brilliant neuroscientist Mary knows *every* physical wave-length/synapse fact about red in a black-and-white room—yet learns something *brand new* (`what it is like to see red`) upon stepping outside!\n- *Unity of Consciousness & Intentionality:* Seamless single unified experience cannot reside inside discrete billions of spatial neural points (*or so dualists press*).',
          layer4_dialecticalObjections:
            '**Jerry Fodor (1981)** and physicalists target **two lethal flaws** inside dualism: **(1)** Substance Dualism violates **conservation of momentum/energy** (*how do immaterial thoughts accelerate spatial neurons unless non-physical forces intrude invisibly inside physics?*); **(2)** **Property Dualism / Epiphenomenalism** renders human heartbreak, thirst, and rational thought **wholly powerless to influence our physical words or actions** (*how could Mary even verbally gasp "Oh, red feels new!" if the felt redness itself caused zero vocal motion?*).',
          layer5_expertFrontierAndTrap:
            'Crucial Distinction (Robinson 2023): **Do NOT confuse "Dualism" strictly with Descartes’s Immortal Soul!** Modern analytic **Property Dualists** (e.g., David Chalmers, early Frank Jackson) completely reject immaterial Cartesian souls floating independently after brain death—arguing solely that **phenomenal conscious properties (*qualia*)** are *fundamental non-physical properties* anchored inside the natural universe alongside mass and spin!',
          primarySource: 'Howard Robinson, "Dualism" (SEP 2023); Jerry Fodor, "The Mind-Body Problem" (1981)',
          recallAnchor: '**Substance Dualism** (`2 substances: interaction vs. Elisabeth causal crisis`) vs. **Property Dualism** (`1 physical brain + irreducible non-physical qualia`, risking **Epiphenomenalism**).',
        },
        {
          id: 'u1_c2',
          name: 'Defining Physicalism Cleanly: Supervenience & Hempel’s Dilemma (Elpidorou 2018)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Physicalism** कहता है कि ’सब कुछ भौतिक है या भौतिक पर टिका है।’ लेकिन जब कोई कहे कि ’दुनिया में सब कुछ **Physics** तय करती है’, तो तुरंत **Hempel’s Dilemma** सामने आता है: आपका मतलब **आज की physics** से है (जो अभी अधूरी है, इसलिए यह दावा झूठा होगा), या **भविष्य की पूरी physics** से (जिसके बारे में अभी कुछ पता ही नहीं, तो शायद उसमें चेतना भी जुड़ जाए)?',
          simpleDeepHi:
            'Andreas Elpidorou (2018) इसके दो हल समझाते हैं: पहला, **Via Negativa** (भविष्य की physics को इस तरह समझना कि उसमें कोई बुनियादी मानसिक तत्व या भूत शामिल नहीं है); और दूसरा, यह समझना कि केवल **Global Supervenience** (कि भौतिक बदलने पर मानसिक बदले) काफी नहीं है, बल्कि मन को भौतिक पर **grounding / realization** से टिकना होगा।',
          layer1_whatIsIt:
            'In *"Introduction: The Character of Physicalism"* (*Topoi* 37, 2018, pp. 435–455), **Andreas Elpidorou** examines how physicalists even *formulate* their core slogan—**"Everything is physical (or grounded in / determined by the physical)"**—without turning it into an immediate falsehood or vacuous truism. Two formidable obstacles govern this challenge: formulating the right **dependence relation** (**Supervenience** vs. **Grounding / Identity**) and surviving **Hempel’s Dilemma** (`what counts as "physical"?`).',
          layer2_whyItMattersAndAnalogy:
            'Suppose you proudly announce a rule: **"Every valid scientific fact is strictly governed by PHYSICS!"** A cheeky philosopher instantly asks: *"Hold on—which Physics textbook?! Do you mean **2026 Physics** (*complete today? Wait—even physicists know quantum gravity and dark matter prove 2026 physics is still incomplete and partially false!*), OR do you mean **Ideal Completed Physics 1,000 years from now** (*Wait—what if Future Physics in year 3026 gives up and includes irreducible consciousness inside its equations, making ’Physicalism’ trivially true even if panpsychism wins?!*)?"* That razor trap is **Hempel’s Dilemma**!',
          layer3_deepMechanism:
            'Master **Elpidorou’s three surgical clarifications** of contemporary Physicalism:\n**(1) Minimal Physicalism via Global Supervenience:** Because reducing psychology cleanly to physics (*Type-Identity*) struggles against multiple realizability (Unit 2!), contemporary **Non-Reductive Physicalism** typically relies on **Minimal Supervenience**: *"Any world which is a minimal physical duplicate of our world is a duplicate simpliciter"* (`no mental difference without a physical difference`). Wait—**limitation of bare supervenience:** Necessary co-variation (`whenever God copies physical world P, mental M tags along`) fails to explain **asymmetric metaphysical dependence** (supervenience holds symmetrically even for dualist laws!), pushing many physicalists toward **Grounding**, **Metaphysical Realization**, or **Truthmaking**.\n**(2) Surviving Hempel’s Dilemma (`"Via Negativa"` vs. `"Ideal Physics"`):**\n  - *Horn 1 (Current Physics):* Almost certainly false/incomplete.\n  - *Horn 2 (Future Completed Physics):* Vacuously circular (`if future physics adds fundamental soul-particles, "physicalism" loses all anti-dualist teeth!`).\n  - *Standard Solutions (Wilson / Melnyk / Elpidorou, Suggested Readings):* Either characterize **"the physical"** via **NMP (*No Fundamental Mentality / Via Negativa* — "not fundamentally mental, non-living building blocks of current inorganic physics")** or tie physicalism tightly to **an empirical attitudinal constraint / current-physics continuity** (`"what fundamental physics discovers in the *same family* without basic intentional/experiential minds"`).\n**(3) *A Priori* vs. *A Posteriori* Physicalism:** Separating **Type-A Physicalists** (*analytic deducibility: complete physical truths entail consciousness truths a priori*) from **Type-B Physicalists** (*necessity a posteriori: water = H₂O, consciousness = brain process, even though phenomenal concepts block easy deduction!*).',
          layer4_dialecticalObjections:
            '**Property Dualists (Chalmers) and Panpsychists (Goff, Unit 3)** press **Hempel’s Dilemma** and the **Supervenience Critique** relentlessly: invoking `"Via Negativa"` (*"physical simply means NOT fundamentally mental"*) admits physicalism defines itself negatively against mind rather than from positive physics; meanwhile, **Type-B *a posteriori* physicalism** struggles to explain why `pain` vs `C-fiber firing` behaves wholly differently from `water` vs `H₂O` (*where physical microstructure visibly explains liquidity transparently without an Explanatory Gap!*).',
          layer5_expertFrontierAndTrap:
            'Surgical Exam Distinction (Elpidorou 2018): **Keep *Attitude-Physicalism* (`Alyssa Ney`, Suggested Reading 6: a methodological commitment to physics) cleanly distinct from *Metaphysical Physicalism* (`Elpidorou/Wilson`: claim about reality’s non-mental grounding)!** And remember **Supervenience alone is NOT sufficient for Physicalism** (`even Leibniz’s Pre-Established Harmony or Parallelism guarantees covariation if God maps every mental change onto a brain state!`)—true physicalism needs **asymmetric grounding/realization**!',
          primarySource: 'Andreas Elpidorou, "Introduction: The Character of Physicalism" (Topoi 37, 2018, pp. 435–455)',
          recallAnchor: '**Hempel’s Dilemma** (*Current physics = false* vs. *Future physics = empty*) answered by *Via Negativa (`no basic mentality`)*. **Supervenience** (`covariation`) alone ≠ **Physicalism** (needs *Grounding/Realization*).',
        },
        {
          id: 'u1_c3',
          name: 'Fodor (1981): From Behaviorism & Type-Identity to Functionalist Software',
          tier: 'Advanced',
          simpleBasicsHi:
            'Jerry Fodor (1981) बताते हैं कि बीसवीं सदी का **Physicalism** तीन चरणों से गुजरा: पहले **Logical Behaviorism** ने कहा मन केवल बाहरी व्यवहार है, पर वह मन के अंदरूनी विचारों के जाल को नहीं पकड़ पाया। फिर **Type-Identity** ने कहा दर्द बराबर C-fibers का जलना है, लेकिन दूसरे ग्रह के जीव अलग दिमाग से भी दर्द महसूस कर सकते हैं! तब आया **Functionalism**, जो मन को दिमाग के hardware पर चलने वाले **software** जैसा देखता है।',
          simpleDeepHi:
            'Fodor साफ करते हैं कि **Behaviorism** विश्वास और इच्छा के आपसी तालमेल (**belief-desire holism**) से टूटता है (छाता उठाना इस पर भी निर्भर है कि आप भीगना चाहते हैं या नहीं)। वहीं **Functionalism** मानसिक अवस्था को उसके **causal role** (input–state–output) से परिभाषित करता है और **token physicalism** के ज़रिए विविध जीवों में मन को संभव मानता है—भले ही **qualia** (दर्द के असली एहसास) पर यह अभी भी जूझता है।',
          layer1_whatIsIt:
            'In his lucid classic *"The Mind-Body Problem"* (*Scientific American* 244(1), 1981, pp. 114–123), Jerry Fodor charts why **Physicalism** shifted across twentieth-century philosophy through three competing models: **(1) Logical Behaviorism** (reducing mind purely to outer stimulus–response), **(2) Central-State Type Identity** (*mind = brain tissue*), and **(3) Functionalism**—Fodor’s revolutionary insight that mental states are defined by their **causal computational role** (*software*), allowing identical minds to run on **radically different physical hardware**.',
          layer2_whyItMattersAndAnalogy:
            'Think of how the exact same chess-playing algorithm (**function / software**) can run seamlessly inside an old mechanical brass calculator, a glowing silicon MacBook, OR even a human biological brain (**hardware**)! **Type-Identity Physicalism** resembles foolishly claiming *"Checkmate-detection literally **IS** 14-nanometer silicon transistors!"*—blind to the fact that brass gears and biological synapses perform the exact same logical game! **Behaviorism** made the opposite blunder: claiming chess thoughts don’t cause moves inside the computer at all—they are *just* behavioral statistics of pieces shifting outside!',
          layer3_deepMechanism:
            'Compare Fodor’s **three rival materialist paradigms** (*1981*):\n- **Logical Behaviorism (Ryle, Hempel):** Translates *"John wants an umbrella because he believes it will rain"* into conditionals about observable behavior (`if exposed to rain cues, grabs umbrella`). **Fatal Flaw (`Belief-Desire Holism`):** No single behavior follows from *"believing it is raining"* alone! If John **wants** to soak in a rainstorm, he *leaves* his umbrella behind—every behavioral disposition secretly presupposes *infinite other mental states*!\n- **Type-Identity Physicalism (Smart, Place):** Equates *mental types* strictly with *neurological brain-state types* (`Pain = C-fiber stimulation`). **Fatal Flaw:** Too **neuro-chauvinistic** (`cannot handle alien silicon robots or octopuses feeling pain without C-fibers`!).\n- **Functionalism (`Fodor, Putnam`):** Identifies a mental state strictly by **its causal relations to `(i)` sensory inputs, `(ii)` other mental states, and `(iii)` behavioral outputs**. Preserves genuine **internal mental causation** (*beating Behaviorism!*), fits **Token Physicalism** without biological chauvinism (*beating Type-Identity!*), while leaving one glaring Achilles’ heel noted honestly by Fodor: **Qualia / "Inverted Spectrum"** (*two creatures functionally identical yet experiencing swapped red/green phenomenal colors!*).',
          layer4_dialecticalObjections:
            'Both dualists (**Chalmers**) and biological naturalists (**Searle**, Unit 4) attack Functionalism’s silicon-software optimism: **Searle’s Chinese Room** argues blindly shuffling functional input–output symbols according to formal rules (`syntax`) *never generates conscious understanding (`semantics`) or genuine felt pain*! Even Fodor himself warned that Functionalism captures *propositional cognition* (`beliefs/desires`) far better than qualitative *qualia* (`what pain feels like`).',
          layer5_expertFrontierAndTrap:
            'Essential Distinction (`Fodor 1981`): **Token Physicalism vs. Type Physicalism!** Functionalists *remain physicalists* on **Token Physicalism** (*every individual concrete headache in your brain right now is physically realized by a brain state*); what Functionalism rejects is strictly **Type Physicalism** (*claiming EVERY headache across humans, octopuses, and intelligent computers must share ONE identical carbon chemistry!*).',
          primarySource: 'Jerry A. Fodor, "The Mind-Body Problem" (Scientific American 244(1), 1981, pp. 114–123)',
          recallAnchor: '**Behaviorism** (`fails belief-desire holism`); **Type-Identity** (`fails multiple realizability`); **Functionalism** = causal role (**Software + Token Physicalism**, challenged by **Qualia**!).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Hempel’s Dilemma Testing the Coherence of Physicalism',
          proponent: 'Carl Hempel (analyzed by Andreas Elpidorou 2018)',
          sourceWork: '"Introduction: The Character of Physicalism" (Topoi 37, 2018, pp. 435–455)',
          premises: [
            'P1: Defining **Physicalism** ("everything is physical") requires specifying *which* physics determines the predicate `"physical."`',
            'P2 (**Horn 1 — Current Physics**): If `"physical"` means entities posited by **present physics**, Physicalism is almost certainly **false**, since current physics remains radically incomplete (`dark energy, quantum gravity`).',
            'P3 (**Horn 2 — Future Ideal Physics**): If `"physical"` means whatever **ideal completed physics** discovers, Physicalism collapses into **vacuity/triviality** (`what if future physics includes fundamental experiential particles or Cartesian souls?`).',
          ],
          bridgeRule: 'Dilemma Resolution Requirement: A substantive metaphysical thesis cannot rest simultaneously on demonstrably incomplete present science or an unrestricted empty blank check for unknown future sciences.',
          conclusion: 'C: Naive definitions of Physicalism fail Hempel’s Dilemma; coherent Physicalists must either adopt a **Via Negativa** (`no fundamental mentality / non-experiential micro-constituents`) or continuity with present fundamental inorganic physics.',
          classicObjection: 'Panpsychists (Goff) reply that invoking *"Via Negativa"* ("whatever isn’t mental!") concedes Physicalism merely defines itself by begging the question against fundamental consciousness.',
          counterReply: 'Elpidorou and Wilson argue linking physicalism to non-mental fundamental properties discovered in inorganic particle physics keeps the thesis genuinely empirical, substantive, and non-circular.',
          simpleSummaryHi:
            'यह argument Physicalism (’everything is physical’) की परिभाषा को Hempel’s Dilemma के ज़रिए परखता है: अगर ’physical’ का मतलब current physics से है तो आज का विज्ञान अधूरा होने से Physicalism लगभग झूठा साबित होता है, और अगर future ideal physics से है तो वह खाली और trivial हो जाता है। इसलिए coherent Physicalists को **Via Negativa** (कोई fundamental mentality नहीं) अपनानी पड़ती है। इस पर Panpsychists (Goff) कहते हैं कि ’जो mental नहीं’ कहकर Physicalism खुद सवाल टालता है, जिसके जवाब में Elpidorou और Wilson कहते हैं कि inorganic particle physics से जुड़ने पर यह एक genuine empirical दावा बना रहता है।',
        },
        {
          id: 'u1_a2',
          title: 'Fodor’s Case Against Behaviorism & Type-Identity in Favor of Functionalism',
          proponent: 'Jerry A. Fodor',
          sourceWork: '"The Mind-Body Problem" (Scientific American 244(1), 1981, pp. 114–123)',
          premises: [
            'P1 (**Refuting Behaviorism**): No mental belief (`"it is raining"`) implies any single outward behavior (`carrying an umbrella`) independently of countless interacting internal **desires and other beliefs** (`wants to stay dry vs. wants to get wet`).',
            'P2 (**Refuting Type-Identity**): Mental states (`pain, hunger`) appear credibly across organisms with vastly diverse neural/silicon structures (**Multiple Realizability**), contradicting strict reduction to one mammalian brain chemistry (`C-fibers`).',
            'P3: Defining mental states functionally by **causal networks among sensory inputs, internal mental states, and behavioral outputs** honors internal mental causation while embracing **Token Physicalism** across diverse hardware.',
          ],
          bridgeRule: 'Software-Abstraction Criterion: Explanations tracking multiply realizable psychological generalizations require functionally defined causal roles rather than uniform physical substrate chemistry.',
          conclusion: 'C: **Functionalism** preserves legitimate psychological laws and mental causation better than Behaviorism and Type-Identity Physicalism (*subject to qualia objections*).',
          classicObjection: 'Ned Block (*China Brain*) and Searle argue a functionally identical giant population or symbol-shuffling room lacks genuine qualitative consciousness (*qualia / understanding*).',
          counterReply: 'Fodor concedes raw **qualia** (`what it’s like`) remain Functionalism’s toughest frontier while defending computational-functional roles cleanly for intentional beliefs and reasoning.',
          simpleSummaryHi:
            'Fodor पहले Behaviorism को खारिज करते हैं क्योंकि कोई एक belief अकेले एक behavior तय नहीं करता (उसमें desires और दूसरे beliefs भी जुड़े होते हैं), और फिर Type-Identity को **Multiple Realizability** से तोड़ते हैं क्योंकि pain या hunger अलग-अलग तरह के दिमाग़ों में भी हो सकता है। इसलिए mental states को input, internal states और behavioral output के causal network यानी **Functionalism** से समझना सही है। Ned Block (*China Brain*) और Searle आपत्ति करते हैं कि functional system में असली **qualia** (अंदरूनी अनुभव) नहीं होता; Fodor मानते हैं कि qualia कठिन चुनौती है पर computational roles से सोचने की प्रक्रियाएँ अच्छी तरह समझ आती हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Substance vs. Property Dualism',
          tradition: 'Dualist Metaphysics (Robinson 2023)',
          literalMeaning: 'Two distinct things vs. one thing with dual attribute-types',
          technicalMeaning: '**Substance Dualism** posits immaterial minds separate from spatial bodies (`Descartes`); **Property Dualism** retains one physical brain producing irreducibly non-physical phenomenal **qualia**.',
          simpleMeaningHi:
            '**Substance Dualism** दो अलग चीज़ें मानती है (immaterial soul और physical body, जैसे Descartes), जबकि **Property Dualism** सिर्फ एक physical brain मानती है जिसमें गैर-भौतिक **qualia** गुण होते हैं।',
          contrastTerm: 'Reductive Physicalism / Idealism',
          sourceAnchor: 'Howard Robinson, "Dualism" (SEP 2023)',
        },
        {
          term: 'Hempel’s Dilemma',
          tradition: 'Metaphysics of Physicalism (Elpidorou 2018)',
          literalMeaning: 'False present science vs. empty future science',
          technicalMeaning: 'The defining dilemma forcing Physicalism between false/incomplete **current physics** or vacuous **ideal future physics**—often answered via **"no fundamental mentality" (*Via Negativa*)**.',
          simpleMeaningHi:
            '**Hempel’s Dilemma** Physicalism को दो मुश्किल रास्तों में फँसाती है: आज की अधूरी physics लो तो theory गलत पड़ती है, और future ideal physics लो तो बात खाली हो जाती है—जिसका हल अक्सर **Via Negativa** (’कोई fundamental mentality नहीं’) से दिया जाता है।',
          contrastTerm: 'Cartesian Intuitive Transparency',
          sourceAnchor: 'Elpidorou, "The Character of Physicalism" (Topoi 2018)',
        },
        {
          term: 'Minimal Global Supervenience',
          tradition: 'Non-Reductive Physicalism (Elpidorou / Kim)',
          literalMeaning: 'Fix the physical bottom, and the mental comes automatically',
          technicalMeaning: 'Covariance principle stating *"no mental difference without a physical difference"* (`all minimal physical duplicates of our world are total mental duplicates`)—necessary yet insufficient for *grounding*.',
          simpleMeaningHi:
            '**Minimal Global Supervenience** का मतलब है कि physical स्तर में बिना बदलाव आए mental स्तर में कोई बदलाव नहीं हो सकता, पर यह सिर्फ साथ-साथ बदलना बताती है, **grounding** या बुनियादी निर्भरता नहीं।',
          contrastTerm: 'Ontological Reduction / Symmetric Parallelism',
          sourceAnchor: 'Elpidorou (2018); Kim (2000)',
        },
        {
          term: 'Type vs. Token Physicalism',
          tradition: 'Functionalism & Philosophy of Mind (Fodor 1981)',
          literalMeaning: 'Kind-identity vs. individual instance identity',
          technicalMeaning: '**Type Physicalism** equates whole universal categories (`Pain = C-fiber firing`); **Token Physicalism** merely requires every single individual pain event to be physically instantiated (`hardware-flexible software`).',
          simpleMeaningHi:
            '**Type Physicalism** पूरी mental category (`Pain = C-fiber firing`) को एक मानती है, जबकि **Token Physicalism** बस इतना कहती है कि हर अकेली mental घटना किसी न किसी physical अवस्था से ही बनी होती है।',
          contrastTerm: 'Neurobiological Chauvinism',
          sourceAnchor: 'Jerry Fodor, "The Mind-Body Problem" (1981)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: THE NATURE OF MENTAL STATES AND MENTAL CAUSATION
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'The Nature of Mental States and Mental Causation',
      whatThisUnitCovers:
        'This unit dissects **what mental states are** and **whether non-reductive minds can actually cause physical bodily actions** through **Hilary Putnam’s** pathbreaking critiques (*"The Nature of Mental States"* & *"Brains and Behavior"* in Chalmers) and **Jaegwon Kim’s** classic **"The Many Problems of Mental Causation"** (*Mind in a Physical World*, 2000, pp. 28–56).',
      simpleIntro:
        'Suppose a Stoic ’Super-Spartan’ feels terrible pain inside yet never winces or cries out—does that prove mental states aren’t just outward behavior? Hilary Putnam thought so! He also pointed out multiple realizability: both humans (made of neurons) and hypothetical octopuses or silicon robots can feel pain or compute beliefs, proving mental states depend on functional roles rather than one specific brain chemical. Yet Jaegwon Kim raises a razor-sharp headache: if every physical movement in your arm already has a complete physical cause in your brain, what causal work is left for a non-reductive mental state without overstuffing reality? This is the famous exclusion problem of mental causation.',
      simpleIntroHi:
        'मान लीजिए कोई बेहद सख्त ’Super-Spartan’ अंदर से भयंकर दर्द महसूस कर रहा है, पर वह न कराहता है और न चेहरे पर शिकन लाता है—क्या इससे साबित नहीं होता कि मन सिर्फ बाहरी व्यवहार नहीं है? **Hilary Putnam** ने इसी से Behaviorism को गिराया, और **Multiple Realizability** के तर्क से दिखाया कि इंसान और ऑक्टोपस या रोबोट अलग बनावट के बावजूद एक ही मानसिक काम कर सकते हैं। लेकिन तभी **Jaegwon Kim** एक बड़ी मुश्किल खड़ी कर देते हैं: अगर आपके हाथ के हर हिलने का पूरा कारण पहले से ही दिमाग की भौतिक गति में मौजूद है, तो अलग मानसिक कारण के लिए क्या जगह बची?',
      readingGuides: [],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Putnam’s Critique of Logical Behaviorism: "Super-Spartans" & Perfect Actors',
          tier: 'Basic',
          simpleBasicsHi:
            '**Hilary Putnam** ने ’Super-Spartans’ की अनोखी कहानी से **Logical Behaviorism** (कि ’दर्द’ का मतलब ही कराहना या चोट सहलाना है) पर हमला किया। सोचिए एक ऐसे समाज की कल्पना करें जहाँ लोग बचपन से इस तरह प्रशिक्षित हों कि भयानक दर्द में भी वे बिल्कुल शांत मुस्कुराते रहें और कोई हरकत न करें—क्या आप कहेंगे कि उन्हें दर्द हो ही नहीं रहा? बिल्कुल नहीं!',
          simpleDeepHi:
            'Putnam ’पोलियो के वायरस और उसके लक्षण’ की उपमा देते हैं: जैसे बुखार या लकवा पोलियो का लक्षण है, खुद वायरस नहीं (तभी तो बिना लक्षण के भी वायरस हो सकता है), वैसे ही रोना-चीखना दर्द का बाहरी संकेत है, खुद **pain** नहीं। इससे वह behaviorist दावा भी टूट जाता है जो इसे केवल छिपे **dispositions** से बचाने की कोशिश करता है।',
          layer1_whatIsIt:
            'In *"Brains and Behavior"* (*Chalmers #7*), Hilary Putnam launches an unforgettable thought-experiment assault on **Analytical / Logical Behaviorism** (the doctrine claiming *"pain"* literally *means* nothing more than a behavioral disposition to wince, groan, and nurse wounds). Imagine a society of heroic **"Super-Spartans"** trained over generations to endure scorching pain with stony poker-faces and zero outward groans (`refuting "pain entails wincing"`)—alongside **"Perfect Actors"** faking flawless groans while feeling zero pain inside!',
          layer2_whyItMattersAndAnalogy:
            'Suppose a doctor tells a silent stoic athlete sitting calm and motionless after breaking three ribs: *"Wait—since ’pain’ is logically identical to ’screaming and flinching,’ if you show zero outward behavior or disposition under normal calm, you cannot possibly be in pain!"* Nobody outside extreme behaviorist dogma talks that absurdly! Putnam uses **Super-Spartans** (feeling real pain without behavioral responses) and **X-Worlders** (whose motor nerves were surgically snipped—now called **"Super-Super-Spartans"** lacking even hidden *dispositions* to wince yet screaming silently inside!) to prove pain is an **inner causal state**, NEVER identical to its outward behavioral symptoms!',
          layer3_deepMechanism:
            'Putnam systematically refutes **all three Behaviorist escapes** in *"Brains and Behavior"*:\n**(1) Symptom vs. Cause Argument:** Just as polio virus causes paralysis symptoms *without logically equaling* paralysis (`scientists discovered viral polio even in asymptomatic cases!`), pain is the **inner underlying state** explaining *why* ordinary people wince—never identical with wincing itself.\n**(2) Defeating Dispositional Behaviorism ("Super-Super-Spartans"):** Even when Behaviorists retreat from *actual groans* to *"hypothetical dispositions to groan if uninhibited,"* imagine a Martian culture evolved where pain wires never link to facial motor neurons (`zero behavioral disposition even under truth serum!`), yet they report feeling burning distress cleanly! Still coherent and painful.\n**(3) Fatal Asymmetric First-Person Criterion (`Self-Report`):** Moreover, notice I don’t inspect my own facial mirror or wait to watch myself groan to know I have a toothache—first-person awareness grasps inner pain directly, utterly unlike inspecting external behavior!',
          layer4_dialecticalObjections:
            'Defenders of **Rylean / Wittgensteinian dispositionalism** object that Putnam’s *"Super-Super-Spartans"* secretly *do* retain behavioral criteria (`how did Putnam’s story verify they felt burning distress? Only because they verbally *reported* distress!`), arguing **verbal reports themselves count as linguistic behavior**! Putnam answers sharply: even if we *learn* pain words via public expressions, once learned, `"pain"` designates an **inner physical/functional state**, NOT the verbal or muscular movements that merely announce it (`Polio analogy`!).',
          layer5_expertFrontierAndTrap:
            'Exact Argument Distinction: **Keep Putnam’s *Brains and Behavior* (`vs. Behaviorism` via Super-Spartans) separate from *The Nature of Mental States* (`vs. Type-Identity Physicalism` via Octopuses/Multiple Realizability)!** Logical Behaviorism failed first; then Smart/Place’s Mind–Brain Type-Identity rose to replace it; then Putnam struck *Type-Identity* next with Multiple Realizability!',
          primarySource: 'Hilary Putnam, "Brains and Behavior" (in Chalmers Anthology #7)',
          recallAnchor: '**Super-Spartans** (*no pain behavior*) + **Polio Analogy** (*cause ≠ observable symptom*) demolish **Logical Behaviorism** cleanly.',
        },
        {
          id: 'u2_c2',
          name: 'Putnam’s Multiple Realizability Argument & Turing-Machine Functionalism',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Putnam ने **Multiple Realizability** से **Type-Identity Theory** (’हर दर्द सिर्फ मानव जैसी C-fibers की गतिविधि है’) को भी गिराया। सोचिए एक पीतल की चाबी वाली घड़ी, एक क्वार्ट्ज डिजिटल घड़ी और एक परमाणु घड़ी—तीनों अलग सामग्री से बनी हैं, फिर भी तीनों सचमुच समय बताती हैं! ठीक वैसे ही इंसान, ऑक्टोपस या एलियन बिल्कुल अलग दिमाग होने पर भी एक जैसा **pain** महसूस कर सकते हैं।',
          simpleDeepHi:
            'Putnam **Pain = C-fibers** जैसी प्राकृतिक पहचान को खारिज करके **Turing-Machine / Probabilistic Automaton Functionalism** रखते हैं, जहाँ कोई मानसिक अवस्था अपने **causal-functional role** से पहचानी जाती है, न कि अपने रासायनिक पदार्थ से। हालांकि आगे चलकर इस मॉडल को **China Brain** (जहाँ पूरा देश मिलकर न्यूरॉन्स जैसा काम करे पर क्या उसमें चेतना होगी?) और **Kim’s Exclusion** से कड़ी चुनौती मिलती है।',
          layer1_whatIsIt:
            'In *"The Nature of Mental States"* (*orig. "Psychological Predicates"*, Chalmers #11), Hilary Putnam formulates the **most influential anti-reductionist argument of the twentieth century**: **Multiple Realizability**. Even if every human pain correlates with mammalian **C-fiber firing**, declaring **Pain = C-fiber stimulation** (*Mind–Brain Type-Identity Theory*) commits an impossible empirical gamble—because **octopuses, reptiles, hypothetical silicon Martians, or alien AI** can realize the **exact same functional pain-state** inside utterly unrelated chemical or electronic hardware!',
          layer2_whyItMattersAndAnalogy:
            'Think about a humble **"carburetor"** or **"timepiece (watch)"**: can a mechanical brass pocket-watch with winding springs, a quartz crystal Casio watch, and an atomic cesium clock *all* legitimately tell time? **Yes!** What turns brass gears OR oscillating quartz into *"a watch"* isn’t sharing identical copper metallurgy—it is performing the **abstract functional organization** of tracking regular temporal intervals! Putnam says **Pain** and **Belief** work like *"being a watch"* (**Probabilistic Automaton Functional State**): what makes something feel pain isn’t mammalian wet carbon C-fibers, it is occupying the right **causal–computational functional organization**!',
          layer3_deepMechanism:
            'Reconstruct Putnam’s **4-Step Refutation of Brain-State Type-Identity**:\n**(1) Identity Condition:** If `Pain ≡ Brain State B` (`e.g. C-fibers`) is an **empirical natural-kind identity** (*like Water = H₂O*), then `B` MUST hold **across EVERY creature capable of pain** (`no pain without C-fibers`!).\n**(2) Empirical Refutation (Mammals vs. Molluscs/Octopuses):** Consider an **octopus** exhibiting sharp nociceptive avoidance, learning, and distress despite lacking mammalian cerebral cortex and C-fibers—requiring Type-Identity either to find an impossible physical–chemical property shared equally by octopus, mammal, and alien brains, OR arbitrarily deny animals feel pain!\n**(3) Positive Hypothesis — Probabilistic Automaton Functionalism:** Mental types are **functional states of whole organisms** modeled abstractly as Turing-style **Probabilistic Automata** (*transition tables mapping sensory inputs + present internal state → probabilities of next state + motor outputs*).\n**(4) Methodological Victory:** Functionalism acts simultaneously as **an empirical scientific hypothesis** (*"No wonder psychological laws apply equally across diverse species!"*) *and* defeats Cartesian Dualism without falling into Type-Identity neuro-chauvinism.',
          layer4_dialecticalObjections:
            '**Jaegwon Kim (`Unit 2`)** and **David Lewis** hit back with **Local ("Species-Specific") Reduction + Causal Drain**: why can’t Type-Identity retreat safely to **`Human-Pain = Human-C-Fibers`** and **`Octopus-Pain = Octopus-State-O`** (`disjunctive/species-specific physical identity`)? Worse, **Ned Block ("China Brain")** shows an entire billion-person nation walking with walkie-talkies could simulate Putnam’s exact **Functional Table** for an hour while possessing **zero unified conscious pain**—proving Machine Functionalism leaves out *felt qualia*! (Note: *later* Putnam himself abandoned computational functionalism in *Representation and Reality* due to meaning holism!)',
          layer5_expertFrontierAndTrap:
            'Precision Warning on Putnam: **Putnam’s Multiple Realizability refutes *Type-Identity* (*Universal Mental Type = One Brain Chemical Type*), NOT *Token Physicalism*!** Every individual octopus-pain still happens inside octopus physical matter (`Token Physicalism`), yet **"Pain"** itself is a functional kind rather than one physical chemical kind—setting up Jaegwon Kim’s devastating **Causal Exclusion Paradox** right next!',
          primarySource: 'Hilary Putnam, "The Nature of Mental States" (Chalmers #11)',
          recallAnchor: 'Octopus + Alien refutes **`Pain = C-fibers`** (**Type-Identity**) → **Probabilistic Automaton Functionalism** (`hardware-independent causal states`), inviting **China Brain** & **Kim Exclusion** critiques.',
        },
        {
          id: 'u2_c3',
          name: 'Jaegwon Kim (2000): The Exclusion / Supervenience Problem of Mental Causation',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Jaegwon Kim** (2000) **Non-Reductive Physicalism** के भीतर छिपा एक तीखा विरोधाभास उजागर करते हैं। मान लीजिए आपका मन चाहा (`M`: सिरदर्द की गोली लेना) और आपका हाथ उठा (`P*`)। लेकिन **Causal Closure of Physics** कहती है कि हाथ उठने के लिए आपके दिमाग की पिछली भौतिक स्थिति (`P`) अकेले 100% काफी थी! तो अगर `P` ने पूरा काम खुद कर दिया, तो फिर गैर-भौतिक `M` ने क्या किया?',
          simpleDeepHi:
            'Kim दिखाते हैं कि तीन प्यारी मान्यताएं—**Supervenience**, **Causal Closure**, और **Exclusion Axiom** (एक घटना के दो अलग-अलग पूरे पर्याप्त कारण नहीं हो सकते, वरना **overdetermination** होगा)—एक साथ नहीं रह सकतीं। नतीजा यह कि या तो `M` केवल निष्क्रिय दर्शक (**Epiphenomenalism**) रह जाता है, या हमें मान लेना होगा कि मानसिक अवस्थाएं अपने भौतिक **realizers** में **Functional Reduction** से समा जाती हैं।',
          layer1_whatIsIt:
            'In *"The Many Problems of Mental Causation"* (*Mind in a Physical World*, MIT Press, 2000, pp. 28–56), Jaegwon Kim exposes a devastating logical crisis trapping **Non-Reductive Physicalism** (the dominant orthodoxy born from Davidson, Fodor, and Putnam!). Non-reductive physicalists want **three comforting things at once**: **(1)** minds **supervene** on physical brains without being reducible to brain states (`Mental ≠ Physical`), **(2)** physical reality is **causally closed**, AND **(3)** mental desires/pains genuinely **cause** physical actions (`My headache makes me grab aspirin!`). Kim’s famous **Supervenience / Causal Exclusion Argument** proves **you CANNOT keep all three without either *reducing* mind to physics OR surrendering mental causation to *Epiphenomenalism*!**',
          layer2_whyItMattersAndAnalogy:
            'Suppose two billiard balls hit an 8-ball into a corner pocket—except Wait: **Physical Cue Ball `P`** ALREADY hit the 8-ball with **100% sufficient physical momentum** to sink it into the pocket (`Causal Closure of Physics`)! Now a non-reductive dualist points above Cue Ball `P` and claims: *"Look! Non-reductive Mental Event `M` (which merely rides piggyback atop `P` without *being* `P`) ALSO caused the 8-ball to drop!"* Jaegwon Kim narrows his eyes: **Hold on (`No Systematic Overdetermination`)!** If physical `P` *alone* already 100% suffices to produce physical outcome `P*`, what causal work is left for `M` to do?! Either `M` **literally IS** `P` (*Reduction!*), OR `M` gets **excluded as a powerless causal ghost** (**Epiphenomenalism**)!',
          layer3_deepMechanism:
            'Trace Kim’s **step-by-step Supervenience / Exclusion Deduction** (`pp. 37–46`) with precision:\n- **Step 1 (Mental-to-Mental Claim `M → M*`):** Suppose wanting aspirin (`M`) causes intending to open the cabinet (`M*`).\n- **Step 2 (Physical Supervenience Baseline):** Under Physicalism, `M*` occurs **ONLY because its physical neural base `P*` occurs** (*`M*` supervenes upon `P*`*). Therefore, **`M` can cause `M*` ONLY by causing `P*`** (`downward mental-to-physical causation: M → P*`)!\n- **Step 3 (Physical Supervenience of `M`):** Yet `M` itself has a physical neural subvenient base `P` (*`M` supervenes on `P`*). Look at the diamond diagram: **BOTH `P` and `M` now claim to cause `P*` (`P → P*` AND `M → P*`)!**\n- **Step 4 (Causal Closure + Exclusion Crunch):**\n  1. **Causal Closure of the Physical:** At time `t`, `P*` MUST already have a **complete sufficient physical cause (`P`)** (`never appealing outside physics`).\n  2. **Causal Exclusion Principle:** *"No single event can have two or more distinct, independent sufficient causes occurring simultaneously"* (unless rare firing-squad **overdetermination**—which cannot happen inside *every* normal human thought across life!).\n  3. **Inevitability Crisis:** Since `P` is indisputably a sufficient physical cause of `P*`—and Non-Reductive Physicalists insist **`M ≠ P`**—**`P` **excludes** `M` from causing `P*` (and therefore excludes `M` from causing `M*` too!)**!\n- **Kim’s Brutal Verdict (Ch. 2–4):** Non-reductive physicalism collapses straight into **Epiphenomenalism** (*mind causes zero bodily motion!*). To rescue mental causation cleanly, Kim endorses **Functional Reduction**: identify *functionalized* cognitive states **directly with their local physical neural realizers (`M-tokens = P-tokens`)**, leaving *only irreducible raw qualia* stranded outside as potentially epiphenomenal!',
          layer4_dialecticalObjections:
            '**Non-Reductive Physicalists** (**Lynne Rudder Baker, Karen Bennett, Stephen Yablo**) construct fierce replies against Kim’s Exclusion Axiom: **Stephen Yablo ("Mental Causation" — Determinable vs. Determinate)**: *"Look! When a pigeon pecks strictly at **scarlet** patches (`determinate`), does saying the **redness** (`determinable`, supervening seamlessly upon scarlet!) caused the pigeon to peck compete against scarlet like two rival billiard balls?!"* No! Determinables and determinates **don’t compete causally** because they aren’t wholly distinct independent events (`like a statue and its bronze`)! **Interventionist theories (`James Woodward`)** likewise show `M` counts as a robust **difference-maker** across counterfactual tweaks (`if mental belief differed across physical realizers, behavior still tracks M cleanly`!).',
          layer5_expertFrontierAndTrap:
            'Surgical Kim Exam Trap: **NEVER confuse Kim’s Exclusion Argument with a defense of Dualism!** Kim is a staunch **Physicalist** attacking *wishful* **Non-Reductive Physicalists** (*Davidson, Fodor, Putnam*), showing that if you insist `M ≠ P` while keeping `Physical Causal Closure`, **Physicalism itself kicks non-reduced `M` out of the causal circuit**, forcing you either back to **Kim’s Functional Reduction (`M = its physical realizer`)** or bleak **Epiphenomenalism**!',
          primarySource: 'Jaegwon Kim, "The Many Problems of Mental Causation" in Mind in a Physical World (2000, pp. 28–56)',
          recallAnchor: '**Supervenience + Physical Closure + Exclusion Axiom** → `P` kicks irreducible `M` out of causing `P*` (`Epiphenomenalism!`), unless `M` undergoes **Functional Reduction** to physical realizers (`vs. Yablo’s determinate/determinable reply`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Putnam’s Multiple Realizability Refutation of Mind–Brain Type-Identity',
          proponent: 'Hilary Putnam',
          sourceWork: '"The Nature of Mental States" (in Chalmers #11)',
          premises: [
            'P1: Mind–Brain Type-Identity Theory asserts every universal mental-state type (*e.g.*, **Pain**) is strictly identical to a single universal neuro-chemical state type (*e.g.*, **C-fiber stimulation**).',
            'P2: If `Pain ≡ C-fiber firing` were an empirical natural-kind identity (`like Water = H₂O`), no creature lacking C-fibers could possibly feel pain.',
            'P3: Countless biologically alien creatures (**octopuses, molluscs, extraterrestrials, advanced silicon AI**) can organize sensory damage-detection and aversive learning identically despite having utterly incompatible brain chemistry (**Multiple Realizability**).',
          ],
          bridgeRule: 'Leibniz’s Law Applied to Mental Kinds: If `X` (pain in octopus/silicon) obtains while `Y` (mammalian C-fibers) is absent, `X` cannot be identical with type `Y`.',
          conclusion: 'C: Mental state types cannot be brain-chemical types; rather, mental states are **Functional States** (probabilistic automata causal roles) realized across heterogeneous hardware.',
          classicObjection: 'Jaegwon Kim (*Mind in a Physical World*) counters via **"local/species-specific reduction"** (`Human-pain = Human-C-fibers; Octopus-pain = Octopus-State-O`), turning `"Pain"` into an empty *disjunctive* concept rather than an irreducible non-physical level.',
          counterReply: 'Fodor and Putnam reply that psychology’s shared explanatory generalizations (`learning, pain avoidance`) apply identically across diverse species—a unity **disjunctive chemistry** fails completely to explain!',
          simpleSummaryHi:
            'Putnam कहते हैं कि Mind–Brain Type-Identity Theory मानती है कि हर mental type (जैसे Pain) किसी एक brain-chemical type (`C-fiber firing`) के बिल्कुल बराबर है, लेकिन octopus, molluscs या silicon AI जैसे जीव बिना C-fibers के भी pain महसूस कर सकते हैं। Leibniz’s Law के हिसाब से अगर एक चीज़ हो और दूसरी न हो तो दोनों एक नहीं हो सकतीं, इसलिए mental states असल में **Functional States** हैं जो अलग-अलग hardware में realize हो सकते हैं। Jaegwon Kim ’species-specific local reduction’ का जवाब देते हैं, पर Fodor और Putnam कहते हैं कि psychology के नियम सभी प्रजातियों पर एक साथ लागू होते हैं।',
        },
        {
          id: 'u2_a2',
          title: 'Jaegwon Kim’s Supervenience / Causal Exclusion Argument',
          proponent: 'Jaegwon Kim',
          sourceWork: '"The Many Problems of Mental Causation" in Mind in a Physical World (2000, pp. 28–56)',
          premises: [
            'P1 (**Mind–Body Supervenience**): Every mental event `M` (and effect `M*`) occurs by virtue of having a sufficient physical subvenient neural base `P` (and `P*`); thus `M` causes `M*` only by causing `P*`.',
            'P2 (**Physical Causal Closure**): At the time `P` occurs, `P` itself already provides a **complete, sufficient physical cause** of `P*`.',
            'P3 (**Causal Exclusion Principle**): No single event (`P*`) has two wholly distinct, simultaneously sufficient causes (`P` and `M`), ruling out universal systematic causal overdetermination.',
            'P4 (**Non-Reductivist Premise**): `M` is *not* identical with (`or functionally reducible to`) physical event `P`.',
          ],
          bridgeRule: 'Exclusion Squeeze Rule: Given P2 (`P → P*` suffices) and P3 (`no double-sufficient causes`), any candidate `M ≠ P` loses causal efficacy over `P*`—leaving `M` epiphenomenal.',
          conclusion: 'C: **Non-Reductive Physicalism cannot rescue mental causation**; either mind undergoes **Functional Reduction** into its physical realizer `P`, or mental causation dies into **Epiphenomenalism**.',
          classicObjection: 'Stephen Yablo (*Determinate vs. Determinable*) argues `M` and `P` never compete like distinct rival causes (`scarlet` never excludes `redness` from provoking a pigeon’s peck!).',
          counterReply: 'Kim protests that unlike geometric determinates (`crimson/red`), functional mental states and neural physics aren’t linked via conceptual determinable hierarchy—unless *functional reduction* already absorbs `M` cleanly into `P`!',
          simpleSummaryHi:
            'Jaegwon Kim दिखाते हैं कि अगर हर mental event `M` किसी physical base `P` पर supervene करता है, **Physical Causal Closure** के मुताबिक `P` अकेला ही अगले physical event `P*` को पैदा करने के लिए काफी है, और **Causal Exclusion** के कारण किसी एक effect के दो अलग-अलग sufficient causes नहीं हो सकते, तो `M` (अगर वह `P` से अलग है) बेअसर हो जाता है। इसका मतलब **Non-Reductive Physicalism** या तो **Functional Reduction** स्वीकार करे या **Epiphenomenalism** में गिर जाए। Stephen Yablo (*Determinate vs. Determinable*) कहते हैं कि जैसे scarlet और redness आपस में टकराते नहीं वैसे `M` और `P` भी नहीं टकराते, पर Kim का जवाब है कि neural physics और functional states के बीच वैसा सीधा conceptual रिश्ता नहीं है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Super-Spartans & Polio Symptom Argument',
          tradition: 'Critique of Behaviorism (Putnam)',
          literalMeaning: 'Unflinching Stoics concealing pain internally',
          technicalMeaning: 'Putnam’s thought experiment proving `pain` is an **internal causal state** (`just as hidden polio virus causes symptoms`) rather than identical to outer groans or wincing **dispositions**.',
          simpleMeaningHi:
            'Putnam का **Super-Spartans** और **Polio Symptom** उदाहरण साबित करता है कि pain अंदरूनी causal state है, न कि बाहर चीखने या wincing की आदत—इससे Logical Behaviorism गलत साबित होता है।',
          contrastTerm: 'Logical / Analytical Behaviorism (Ryle / Hempel)',
          sourceAnchor: 'Putnam, "Brains and Behavior" (Chalmers #7)',
        },
        {
          term: 'Multiple Realizability',
          tradition: 'Functionalism (Putnam / Fodor)',
          literalMeaning: 'Same software/function across diverse hardware',
          technicalMeaning: 'Empirical thesis that identical mental types (`Pain`, `Belief`) instantiate across incompatible material architectures (mammalian C-fibers, octopus brains, silicon), refuting **Type-Identity Theory**.',
          simpleMeaningHi:
            '**Multiple Realizability** का मतलब है कि एक ही mental state (जैसे Pain या Belief) अलग-अलग तरह के hardware (इंसानी दिमाग़, octopus, या silicon) में मौजूद हो सकता है, जो **Type-Identity Theory** को तोड़ता है।',
          contrastTerm: 'Mind–Brain Type-Identity Theory (Smart / Place)',
          sourceAnchor: 'Putnam, "The Nature of Mental States" (Chalmers #11)',
        },
        {
          term: 'Causal Closure of the Physical',
          tradition: 'Physicalist Metaphysics (Kim 2000)',
          literalMeaning: 'Physics never needs ghosts to explain physical motion',
          technicalMeaning: 'Principle that every physical event having a sufficient cause at time `t` has a **complete, sufficient physical cause** at time `t`—blocking immaterial Cartesian intervention.',
          simpleMeaningHi:
            '**Causal Closure of the Physical** कहता है कि किसी भी physical घटना के लिए समय `t` पर पूरा physical कारण पहले से मौजूद होता है, इसलिए बाहरी ghostly soul की दखल की गुंजाइश नहीं बचती।',
          contrastTerm: 'Interactionist Substance Dualism / Emergent Breaks',
          sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (2000, pp. 28–56)',
        },
        {
          term: 'Causal Exclusion Problem (Supervenience Squeeze)',
          tradition: 'Metaphysics of Mind (Jaegwon Kim)',
          literalMeaning: 'Physical base `P` crowds out non-reduced mental `M`',
          technicalMeaning: 'Deduction proving that given **Supervenience**, **Physical Closure**, and **No Overdetermination**, non-reducible mental states (`M ≠ P`) get squeezed into causal impotence (**Epiphenomenalism**).',
          simpleMeaningHi:
            '**Causal Exclusion Problem** दिखाता है कि Supervenience और Physical Closure मान लेने पर non-reductive mental state `M` को उसका physical base `P` कारण बनने से बाहर धकेल देता है और **Epiphenomenalism** बचता है।',
          contrastTerm: 'Determinate–Determinable Non-Competition (*Yablo*)',
          sourceAnchor: 'Kim (2000), Ch. 2',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: ELIMINATIVISM AND PANPSYCHISM
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Eliminativism and Panpsychism',
      whatThisUnitCovers:
        'This unit explores two bold extremes born when both dualism and standard physicalism seem deadlocked: **Paul Churchland’s Eliminative Materialism** (*"The Evolving Fortunes of Eliminative Materialism"*, 2007, pp. 160–181—abandoning **Folk Psychology** like phlogiston for neurocomputational vectors) and **Philip Goff’s Panpsychism** (*"Panpsychism"*, *Blackwell Companion to Consciousness*, 2017, pp. 106–124—placing consciousness inside the intrinsic nature of physical matter while facing the **Combination Problem**).',
      simpleIntro:
        'Every day we say things like ’Maya opened the fridge because she believed milk was inside and desired tea.’ What if that entire everyday ’folk psychology’ is as mistaken as blaming fever on evil spirits? Paul Churchland’s eliminative materialism argues that future neuroscience may discard beliefs and desires altogether rather than neatly matching them to brain states. Moving in the exact opposite direction, Philip Goff defends panpsychism: perhaps Galileo left consciousness out when he stripped reality down to math, and basic matter itself carries simple proto-conscious qualities on the inside. Together, these bold extremes force us to rethink what science leaves out.',
      simpleIntroHi:
        'हम हर दिन कहते हैं, ’माया ने फ्रिज खोला क्योंकि उसे लगा अंदर दूध है और वह चाय पीना चाहती थी।’ क्या हो अगर ’विश्वास’ और ’इच्छा’ वाली यह पूरी आम समझ (**folk psychology**) उतनी ही गलत निकले जैसे कभी लोग बुखार को बुरी आत्मा का असर मानते थे? **Paul Churchland** का **Eliminative Materialism** कहता है कि भविष्य का neuroscience इन शब्दों को कूड़े में फेंक देगा। इसके ठीक उलट, **Philip Goff** **Panpsychism** का बचाव करते हैं: शायद Galileo ने दुनिया को सिर्फ गणित में नापकर चेतना को बाहर छोड़ दिया था, और पदार्थ के सबसे छोटे कणों के भीतर भी अनुभव का एक बुनियादी पहलू मौजूद है।',
      readingGuides: [],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Paul Churchland: Eliminative Materialism & Collapse of Folk Psychology (2007)',
          tier: 'Basic',
          simpleBasicsHi:
            '**Paul Churchland** (2007) दावा करते हैं कि हमारी रोजमर्रा की **Folk Psychology** (’विश्वास, इच्छा, डर’) कोई पत्थर की लकीर नहीं, बल्कि एक बहुत पुरानी और नाकाम वैज्ञानिक थ्योरी है। याद कीजिए पहले लोग आग जलने को ’Phlogiston’ नाम के काल्पनिक पदार्थ से समझाते थे, पर ऑक्सीजन की खोज के बाद रसायन विज्ञान ने उस शब्द को जोड़ने के बजाय पूरी तरह हटा (**eliminate**) दिया—Churchland के अनुसार दिमाग का विज्ञान भी यही करेगा।',
          simpleDeepHi:
            'Churchland **Folk Psychology** की तीन बड़ी कमियाँ गिनते हैं: यह नींद, सीखने, मानसिक रोग या Alzheimer’s पर कुछ नहीं बता पाती; यह 2,500 सालों से एक जगह अटकी हुई है; और यह **neural network / vector coding** की भाषा से बिल्कुल मेल नहीं खाती। जब आलोचक कहते हैं कि ’Churchland का यह विश्वास रखना ही उनके सिद्धांत को झूठा साबित करता है’, तो वे इसे ’vitalism’ की पुरानी गलती जैसा बताकर खारिज कर देते हैं।',
          layer1_whatIsIt:
            'In *"The Evolving Fortunes of Eliminative Materialism"* (2007, pp. 160–181; plus Suggested Reading #10), Paul Churchland champions **Eliminative Materialism (EM)**: the startling hypothesis that our everyday common-sense framework of **"beliefs," "desires," "hopes," and "propositional attitudes" (Folk Psychology)** is *not* an indisputable eternal bedrock, nor even smoothly *reducible* to brain neurons—it is a **deeply flawed, stagnant, prescientific empirical theory** destined to be **eliminated and replaced wholesale** by mature **computational neuroscience**, just as **caloric fluid**, **phlogiston**, and **witchcraft** vanished from chemistry and medicine!',
          layer2_whyItMattersAndAnalogy:
            'Think about how **phlogiston theory** explained combustion in the 1700s (*"Burning logs release invisible fire-substance Phlogiston into the air!"*). When Antoine Lavoisier discovered **oxygen oxidation**, chemists didn’t clumsily try to identify *"Phlogiston = Oxygen"* (*Reduction*!)—because phlogiston’s laws worked *backwards* (`losing phlogiston actually made burned rust weigh MORE!`!). Chemistry simply **eliminated** `"phlogiston"` from science altogether! Churchland argues our sentence-like talk of *"believing propositions inside brains"* is **modern psychology’s phlogiston**: brain scans reveal *zero* English sentences stored on synapses; real brains compute via high-dimensional **vector-coding across artificial/biological neural networks**!',
          layer3_deepMechanism:
            'Trace Paul Churchland’s **case for EM** and his **2007 updates**:\n**(1) Three Symptoms Doom Folk Psychology (`FP`):** *(i)* Total **explanatory bankruptcy** (*FP knows zero about sleep, mental illness, infant learning, creativity, motor control, or Alzheimer’s!*); *(ii)* **2,500-year theoretical stagnation** (*Aristotle/Sophocles explained human behavior almost identically to modern common sense, while physics exploded!*); *(iii)* **Isolation** (*sentential "beliefs/desires" share zero structural isomorphism with electrochemical spikes and synaptic weights!*).\n**(2) Why Reduction Fails (`Elimination ≠ Identity`):** Unlike `heat = mean molecular kinetic energy` (clean inter-theoretic reduction where old terms survive!), `FP`’s **propositional structure** fails to map onto **parallel-distributed vector transformations** (`activation spaces` in recurrent neural networks—Churchland’s 2007 update celebrating computational neuroscience’s huge progress since 1981!).\n**(3) Answering the "Self-Refutation" Charge (`EM Paradox`):** Critics yell: *"If beliefs don’t exist, Paul Churchland cannot *believe* Eliminative Materialism is true—making EM self-refuting!"* Churchland snaps back with the **Vitalist Parallel**: imagine an 18th-century vitalist yelling at an anti-vitalist biologist, *"If there is no Vital Spirit (`élan vital`), then **you have no Vital Spirit to utter words attacking Vital Spirit**—you contradict yourself!"* The objection blatantly **begs the question** by demanding future neuroscientists describe their own true cognitive vector-states solely using the bankrupt old word `"belief"`!',
          layer4_dialecticalObjections:
            '**Jerry Fodor** (`Unit 1`) and **Baker** defend Folk Psychology fiercely against Churchland: **(1)** Far from failing, `FP` (`belief + desire explanation`) accurately predicts human coordination across the globe every second (*catching airplanes, ordering meals, playing chess!*), which modern fMRI neuroscience still cannot begin to replace cleanly at street level! **(2)** Even if computational vector maps replace `"sentences in the head,"` humans may still legitimately hold **real higher-order intentional states** (`Dennett’s Intentional Stance` or `Kim’s functional realizers`) just as meteorologists still talk about *"hurricanes"* despite fluid dynamics!',
          layer5_expertFrontierAndTrap:
            'Surgical Distinction in Churchland (2007): **EM does NOT deny that real inner neurocognitive processes, perception, or pain occur inside human heads (`"Mind is fake!"` = caricature)!** Churchland attacks specifically **the sentential *Folk-Psychological taxonomy* (*propositional attitudes* like `"beliefs that P"` conceived as sentence-like symbols inside brains)**—predicting **neural activation-vector coding** will supersede old linguistic labels just as **oxidation** superseded **phlogiston**!',
          primarySource: 'Paul Churchland, "The Evolving Fortunes of Eliminative Materialism" (2007, pp. 160–181)',
          recallAnchor: '**Folk Psychology** = stagnant empirical proto-theory (*stagnation + neuro-vector mismatch*) slated for **Elimination** (like **Phlogiston**), dodging self-refutation via the **Anti-Vitalist counter-analogy**.',
        },
        {
          id: 'u3_c2',
          name: 'Philip Goff (2017): Panpsychism, Galileo’s Error & Russellian Monism',
          tier: 'Intermediate',
          simpleBasicsHi:
            'क्या **Panpsychism** का मतलब यह है कि आपकी कॉफी का मग या सड़क का पत्थर भी बैठकर अपने बिल की चिंता कर रहा है? **Philip Goff** (2017) साफ कहते हैं—बिल्कुल नहीं! **Panpsychism** बस यह मानता है कि ब्रह्मांड के सबसे छोटे बुनियादी कणों में बेहद सरल, कच्चा अनुभव (**proto-experience**) होता है, और जब वे कण दिमाग की तरह जटिल ढंग से जुड़ते हैं, तो हमारी गहरी चेतना बनती है।',
          simpleDeepHi:
            'Goff **Russellian Panpsychism** के पक्ष में ’Galileo’s Error’ और Eddington–Russell का **Intrinsic Nature Argument** रखते हैं: आधुनिक गणितीय भौतिकी केवल यह बताती है कि कण बाहर से एक-दूसरे के साथ क्या *करते* हैं (relational/dispositional structure), पर यह नहीं बताती कि वे अपने *भीतर* क्या हैं। चेतना उसी पदार्थ की **intrinsic nature** है—हालांकि इसके सामने यह बड़ी चुनौती आती है कि छोटे अनुभव जुड़कर एक बड़ा अनुभव कैसे बनते हैं (**Combination Problem**)।',
          layer1_whatIsIt:
            'In *"Panpsychism"* (*Blackwell Companion to Consciousness*, 2017, pp. 106–124), **Philip Goff** revives one of philosophy’s oldest radical solutions to consciousness: **Panpsychism**—the view that **consciousness (phenomenal experience / proto-experience) is a fundamental and ubiquitous feature of the physical universe**, present in simple micro-forms right down at the level of fundamental physics (**electrons, quarks**), out of which human and animal brains organize rich conscious life.',
          layer2_whyItMattersAndAnalogy:
            'Wait—does Philip Goff think **a coffee mug or pebble is quietly worrying about its tax bill or plotting politics**?! **NO!** Goff clears up that silly caricature on page 1: Panpsychists hold **fundamental micro-particles** possess ultra-simple **raw experiential forms** (*not complex cognitive beliefs!*), while macroscopic pebbles and rocks remain mere un-unified **aggregates** devoid of unified macro-consciousness (**unlike integrated biological brains**)! Why go that far? Think of **chess pieces on a purely mathematical spreadsheet**: physics tells us *precisely what electrons **DO** (`mass, charge, spin—their mathematical behavioral dispositions`)*, yet says **ZERO about what an electron *IS in itself* (`its intrinsic nature`)**! **Russellian Panpsychism** fills physics’ silent hollow cleanly with consciousness!',
          layer3_deepMechanism:
            'Unpack Goff’s **two primary positive arguments** for **Russellian Panpsychism**:\n**(1) Eddington & Bertrand Russell’s *Intrinsic Nature Argument* ("Galileo’s Error"):** Modern mathematical physics since Galileo characterizes matter **purely relationally/dispositional-structurally** (`"Mass = resistance to acceleration; Charge = tendency to repel/attract"`). Notice that endless chains of `"what X does to Y"` leave reality’s **intrinsic concrete stuff (*categorical ground*)** completely unmentioned—we know **only ONE concrete intrinsic quality directly from the inside across the entire universe: *our own conscious experience*!** Placing **experientiality** right into matter’s fundamental **intrinsic nature** bridges consciousness into physics without breaking causal closure or needing Cartesian magic!\n**(2) Escape From Both Dualism and Emergentist Magic (`"No Brute Jump"`):** Unlike **Substance Dualism** (which violates physical closure via spooky outside interaction) and **Physicalist/Emergentist Materialism** (which asks completely un-conscious mathematical micro-particles suddenly to *"poof!"* produce felt redness out of thin air without explaining *how*—the **Explanatory Gap / Brute Emergence**!), Panpsychism gets **consciousness from basic consciousness** (*continuously, naturally inside one single physical world*!).',
          layer4_dialecticalObjections:
            'Panpsychism’s mortal Achilles’ heel—identified frankly by Goff himself—is **William James’s Combination Problem** (`most crisply in **Subject-Summing**`): take a million miniature conscious subjects (*electrons inside my visual cortex*), each quietly feeling tiny micro-sparkles. How on earth can a million tiny **separate** conscious minds *combine/fuse together* to create **ONE single unified macro-subject ("Me experiencing a sunset")**?! Calling a crowd of 100 people "one hive-mind" never fuses 100 subjective viewpoints into one single "I"!',
          layer5_expertFrontierAndTrap:
            'Precision Distinctions in Goff (2017): **(1) *Constitutive Panpsychism* vs. *Cosmopsychism*:** Rather than building our macro-mind bottom-up from millions of tiny electrons (*"bottom-up micropsychism"*, battered by Subject-Summing), some contemporary Panpsychists (**including Goff in *Cosmopsychism***!) try inverting the stack—positing **one unified fundamental cosmic consciousness (`universe as whole`)** whose individual human minds emerge via **decombination / grounding downward** (*echoing classical Indian Advaita/Śaiva analogies!*). **(2) Never confuse Panpsychism with saying rocks or chairs are conscious thinkers!**',
          primarySource: 'Philip Goff, "Panpsychism" (Blackwell Companion to Consciousness, 2017, pp. 106–124)',
          recallAnchor: 'Physics maps only **extrinsic causal relations**; **Russellian Panpsychism** supplies matter’s **intrinsic experiential nature** (dodging Dualism & Brute Emergence—confronting the **Combination Problem**!).',
        },
        {
          id: 'u3_c3',
          name: 'Eliminativism vs. Panpsychism: The Subjectivity–Science Crossroads',
          tier: 'Advanced',
          simpleBasicsHi:
            'एक साथ रखे जाने पर **Churchland** और **Goff** एक ही मोड़ के दो बिल्कुल उल्टे रास्ते दिखाते हैं: दिमाग के भौतिक समीकरणों और हमारे भीतर के सजीव एहसास में फर्क देखकर Churchland भीतर के एहसास की कहानी को झूठा बताकर छोड़ देते हैं, जबकि Goff इस एहसास को सबसे पक्का सच मानकर खुद भौतिक विज्ञान की समझ को भीतर से बड़ा करना चाहते हैं।',
          simpleDeepHi:
            'दोनों के बीच तीन तीखे टकराव हैं: (1) **First-person datum** पर—Goff चेतना के होने को Descartes से भी ज्यादा अटल सच मानते हैं, जबकि Churchland इसे खराब मानचित्र कहते हैं; (2) **Science के दायरे** पर—Churchland सिर्फ third-person neurocomputation को अंतिम मानते हैं, जबकि Goff कहते हैं कि भौतिकी **intrinsic nature** पर चुप है; और (3) दोनों के खतरे—एक ओर **Elimination** की अवास्तविकता, दूसरी ओर **Combination Problem**।',
          layer1_whatIsIt:
            'Placed together in DU DSE 2 Unit 3, **Paul Churchland’s Eliminative Materialism** and **Philip Goff’s Panpsychism** represent **diametrically opposite diagnoses of the Explanatory Gap**: facing the glaring mismatch between objective brain equations and subjective consciousness, **Churchland** sacrifices folk subjectivity to neurocomputational objectivity (**"There are no folk mental sentences—only neural vector spaces!"**), whereas **Goff** rewrites physics’ ontology around universal subjectivity (**"There is no purely insentient matter—physics describes only the outer behavior of experiential reality!"**).',
          layer2_whyItMattersAndAnalogy:
            'Think of looking at a mismatch between a digital GPS map and a traveler’s vivid memories of walking through a stormy forest. **Eliminativism** says: *"Your old storybook narrative of ’feelings and beliefs’ is simply a medieval map error—throw out the storybook and read pure GPS vector telemetry!"* **Panpsychism** says: *"No! Your vivid forest experience is literally the **only direct glimpse inside real terrain we ever get**, while the GPS tracks merely mathematical relations across its outer surface!"* Almost every radical debate in contemporary consciousness studies orbits inside this stark polarity.',
          layer3_deepMechanism:
            'Compare Churchland (2007) and Goff (2017) across **three sharp axes**:\n- **Status of First-Person Datum (*Qualia & Propositional Attitudes*):** Goff defends the **undeniable certainty of phenomenal consciousness** (`even if Descartes was wrong about an immortal soul, you cannot be deluded that agonizing pain feels painful right now!`—anti-illusionism). Churchland counters that **even "introspective obviousness" is theory-laden** (`we only think we see "beliefs" inside because our brains got trained on Folk-Psychological vocabulary`, just as medieval observers sincerely claimed to "directly see demonic possession"!)\n- **Relation to Natural Science:** Churchland relies strictly on **empirical neuro-reduction/replacement** (`vector-processing networks in V1/motor cortex`), viewing panpsychism as anti-scientific speculation multiplying micro-ghosts inside protons. Goff relies on **Russellian structuralism**: pointing out that empiricism *only observes outer mathematical causal relations* and *never* refutes intrinsic micro-consciousness!\n- **Where Both Challenge Standard Non-Reductive Physicalism:** Surprisingly, **both Churchland and Goff reject comforting Non-Reductive Physicalism** (`Unit 2`!): both argue you cannot coherently have *ordinary physical micro-physics alone* AND *irreducible high-level beliefs/qualia* causing behavior cleanly—forcing either **downward neuro-elimination (`Churchland`)** or **ground-floor panpsychic revision (`Goff`)**!',
          layer4_dialecticalObjections:
            'Each attacks the other’s blind spot: **Goff** charges **Churchland** (*and Illusionists like Keith Frankish / Dennett*) with **"denying the single best-known fact in the universe (`conscious experience`)"** simply to protect physicalist dogma! Meanwhile, **Churchland** and physicalists retort that **Panpsychism** solves *nothing* empirically—offering zero testable neurological predictions (`"How many micro-experiences does one neutrino feel?"`) while stalling behind the unsolved **Combination Problem**!',
          layer5_expertFrontierAndTrap:
            'Subtle ExamNuance (*Churchland 2007 vs. Early 1981*): Make sure to recognize **what evolved in Churchland (2007)**: early 1981 EM spoke mainly speculatively of replacing folk sentences in some distant future; by 2007, Churchland argues **actual artificial and biological neural-network models (vector spaces, semantic state-space trajectories, recurrent networks)** *already demonstrate* how brains categorize colors, faces, and grammar **without** running English sentence-logic inside skulls—turning EM from science-fiction prophecy into active computational neuroscience!',
          primarySource: 'Paul Churchland (2007, pp. 160–181); Philip Goff (2017, pp. 106–124)',
          recallAnchor: 'Unit 3 Polarity: **Churchland 2007** (`neural vector states supersede Folk Psychology`) ↔ **Goff 2017** (`first-person consciousness anchors physics’ intrinsic nature`, risking **Combination Problem**).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Churchland’s Explanatory-Failure Argument for Eliminative Materialism',
          proponent: 'Paul M. Churchland',
          sourceWork: '"The Evolving Fortunes of Eliminative Materialism" (2007, pp. 160–181)',
          premises: [
            'P1: Everyday **"Folk Psychology"** (*explaining action via sentence-like propositional attitudes: beliefs, desires, fears*) is a contingent, prescientific empirical theory rather than infallible intuitive truth.',
            'P2: Unlike smoothly reducible theories (`thermal gas kinetics`), Folk Psychology suffers **massive explanatory gaps** (`sleep, mental illness, creativity, neural learning`), **millennia of stagnation**, and complete structural mismatch against **parallel distributed neuro-vector networks** (`recurrent neural nets`).',
            'P3: Historically, stagnant empirical frameworks sharing zero ontological alignment with mature science (*phlogiston, caloric fluid, epicycles*) were **eliminated wholesale**, not reduced.',
          ],
          bridgeRule: 'Inter-Theoretic Elimination Principle: Where an old common-sense theory fails to explain major phenomena and resists mapping onto mature computational neuroscience, its central posits (`sentential beliefs/desires`) drop cleanly out of scientific ontology.',
          conclusion: 'C: Mature computational neuroscience will ultimately **eliminate** Folk Psychology (`eliminating propositional attitudes`), refuting `"self-refutation"` charges cleanly just as chemistry eliminated `"Vital Spirit."`',
          classicObjection: 'Fodor and Baker counter that `FP` works phenomenally well across daily human prediction, and claiming `"nobody holds beliefs"` remains pragmatically incoherent unless `"belief"` simply gets replaced silently by identical epistemic claims.',
          counterReply: 'Churchland replies daily crude effectiveness (`like flat-earth carpentry or caloric heating rules!`) proves practical rule-of-thumb convenience, not scientific ontological truth (`neuro-vectors provide far sharper explanatory architecture`).',
          simpleSummaryHi:
            'Paul Churchland कहते हैं कि हमारी रोज़मर्रा की **Folk Psychology** (belief, desire जैसी बातों से व्यवहार समझाना) कोई अटल सच नहीं बल्कि एक पुरानी, कमज़ोर empirical theory है जो sleep, mental illness और creativity को समझा नहीं पाती। जैसे phlogiston और caloric fluid को नए विज्ञान ने पूरी तरह हटा दिया, वैसे ही mature computational neuroscience भी Folk Psychology को **eliminate** कर देगी। Fodor और Baker कहते हैं कि रोज़मर्रा में यह बहुत काम आती है और ’कोई belief नहीं होता’ कहना खुद को काटता है; Churchland जवाब देते हैं कि रोज़ का काम चलना सच होने का सबूत नहीं है, और ’self-refutation’ का आरोप वैसे ही बेतुका है जैसे vitalism का विरोध करने वाले से ’Vital Spirit’ माँगना।',
        },
        {
          id: 'u3_a2',
          title: 'Goff’s Russellian Intrinsic-Nature Argument for Panpsychism',
          proponent: 'Philip Goff',
          sourceWork: '"Panpsychism" in The Blackwell Companion to Consciousness (2017, pp. 106–124)',
          premises: [
            'P1 (**Galileo’s Error / Structural Limits of Physics**): Mathematical physics describes fundamental matter strictly via **extrinsic relational/dispositional behavior** (`mass, charge, spin—what particles DO`), remaining silent on matter’s **intrinsic categorical nature** (`what matter IS in itself`).',
            'P2: Standard physicalism struggles either to deduce raw felt *qualia* from wholly insentient mathematical relations (**Explanatory Gap / Zombies**) or to explain how brute emergence spawns experience from zero.',
            'P3: The **sole intrinsic quality** known directly to humans without mediation is **conscious experience**—and placing micro-experience as matter’s intrinsic ground honors causal closure while avoiding Cartesian substance gaps.',
          ],
          bridgeRule: 'Parsimony of Intrinsic Grounding: Rather than inventing unobservable mysterious non-experiential "stuff" and simultaneously facing an unbridgeable consciousness gap, grounding physics in fundamental experientiality solves both problems together.',
          conclusion: 'C: **Russellian Panpsychism** offers a coherent third path beyond Dualism and reductive Materialism (*conditioned on resolving the **Combination Problem***).',
          classicObjection: 'Physicalists (*Papineau, Dennett*) press William James’s **Subject-Summing Combination Problem**: millions of tiny independent micro-subjects (`electrons`) cannot add together mathematically to form one unified human ego (`"I"`).',
          counterReply: 'Goff explores **Cosmopsychism** (`top-down grounding from one cosmic consciousness`) and **phenomenal bonding** (`relation uniting micro-experiences`) to bypass naive bottom-up subject-summing.',
          simpleSummaryHi:
            'Philip Goff कहते हैं कि **Galileo’s Error** के बाद से mathematical physics सिर्फ matter के बाहरी relational व्यवहार (mass, charge, spin) बताती है, पर matter अंदर से असल में क्या है (उसकी **intrinsic nature**) इस पर चुप रहती है। चूँकि इंसान सीधे तौर पर केवल **conscious experience** को ही अंदर से जानते हैं, इसलिए micro-experience को matter की intrinsic nature मानना Dualism और Materialism से बेहतर तीसरा रास्ता (**Russellian Panpsychism**) है। Physicalists **Combination Problem (Subject-Summing)** उठाते हैं कि करोड़ों छोटे micro-subjects जुड़कर एक human ’मैं’ कैसे बनते हैं; इसके जवाब में Goff **Cosmopsychism** और phenomenal bonding जैसे मॉडल सुझाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Eliminative Materialism & Folk Psychology',
          tradition: 'Neurophilosophy (Paul Churchland 2007)',
          literalMeaning: 'Abolishing common-sense belief-talk for neuro-vectors',
          technicalMeaning: 'Thesis treating everyday belief/desire **Folk Psychology** as a false empirical proto-theory slated for total **elimination** (`like phlogiston`) by **computational vector-coding neuroscience**.',
          simpleMeaningHi:
            '**Eliminative Materialism** रोज़ की belief-desire वाली **Folk Psychology** को phlogiston जैसी गलत पुरानी theory मानता है जिसे **computational vector-coding neuroscience** पूरी तरह हटा देगी।',
          contrastTerm: 'Intentional Realism (Fodor) / Smooth Inter-Theoretic Reduction',
          sourceAnchor: 'Churchland, "Evolving Fortunes of Eliminative Materialism" (2007)',
        },
        {
          term: 'Neurocomputational Vector Coding',
          tradition: 'Churchland’s Updated Materialism (2007)',
          literalMeaning: 'Distributed activation-patterns across neural networks',
          technicalMeaning: 'Empirical mechanism of real brains (`high-dimensional vector points across synaptic weights`) explaining sensory perception and categorization without relying on sentence-like propositional symbols.',
          simpleMeaningHi:
            '**Neurocomputational Vector Coding** दिमाग़ के synaptic weights में फैले activation patterns से perception और सोच को समझाती है, जिसमें Fodor जैसी भाषाई वाक्यों की ज़रूरत नहीं पड़ती।',
          contrastTerm: 'Language of Thought (*Fodorian Sentential Logic*)',
          sourceAnchor: 'Churchland (2007), pp. 166–179',
        },
        {
          term: 'Russellian Panpsychism ("Galileo’s Error")',
          tradition: 'Philosophy of Consciousness (Philip Goff 2017)',
          literalMeaning: 'Consciousness as the hidden inner nature of physical matter',
          technicalMeaning: 'Synthesis of Russell & Eddington arguing physics maps only *relational behavior* of particles, while **consciousness / proto-experience** constitutes matter’s **intrinsic categorical nature**.',
          simpleMeaningHi:
            '**Russellian Panpsychism (’Galileo’s Error’)** मानता है कि physics सिर्फ कणों के बाहरी रिश्तों को नापती है, जबकि उन कणों का अंदरूनी **intrinsic** स्वभाव सरल **consciousness / proto-experience** है।',
          contrastTerm: 'Crude Micro-Cognition / Insentient Materialism',
          sourceAnchor: 'Philip Goff, "Panpsychism" (2017, pp. 106–124)',
        },
        {
          term: 'The Combination Problem (Subject-Summing)',
          tradition: 'Critique of Panpsychism (James / Goff)',
          literalMeaning: 'How tiny conscious particles fuse into one human mind',
          technicalMeaning: 'Panpsychism’s central hurdle: explaining how billions of discrete micro-conscious atoms/electrons combine to yield **one unified macro-subject’s experience**—motivating alternatives like *Cosmopsychism*.',
          simpleMeaningHi:
            '**The Combination Problem (Subject-Summing)** Panpsychism की सबसे बड़ी पहेली है कि अरबों छोटे-छोटे micro-conscious कण मिलकर एक जुड़ा हुआ इंसान जैसा macro-subject कैसे बनाते हैं—जिससे बचने के लिए **Cosmopsychism** देखा जाता है।',
          contrastTerm: 'Cosmopsychism (*Top-Down Grounding*)',
          sourceAnchor: 'Goff (2017), pp. 114–122',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: EMERGENTISM AND APPROACHES TO CONSCIOUSNESS
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Emergentism and Approaches to the Study of Consciousness',
      whatThisUnitCovers:
        'This unit examines cutting-edge scientific and naturalistic approaches to consciousness: **Gerald Vision’s (2017)** rigorous taxonomy of **Emergentism** (*Weak vs. Strong Emergence* & **downward causation**), **John R. Searle’s (2007)** **Biological Naturalism** (*"Dualism Revisited"*, dismantling Descartes’s false *mental/physical* dichotomy to honor **first-person subjectivity** naturally inside brains), and **Valia Allori’s (2021)** philosophy-of-physics critique of **Quantum Mechanics and Consciousness**.',
      simpleIntro:
        'Water is wet and flows, even though no single hydrogen or oxygen atom is ’wet’ on its own. Could consciousness similarly emerge when billions of neurons interact in complex ways? Gerald Vision distinguishes modest ’weak’ emergence (surprising patterns explained by lower parts) from dramatic ’strong’ emergence (brand-new powers exerting downward causation back onto neurons). John Searle proposes biological naturalism: consciousness is simply a real biological feature caused by brain processes, much like digestion—neither mysterious ghost-dualism nor crude reductionism. Finally, Valia Allori tests trendy claims linking consciousness to quantum mechanics, separating genuine physics from speculative leaps.',
      simpleIntroHi:
        'पानी गीला होता है और बहता है, जबकि हाइड्रोजन या ऑक्सीजन के किसी एक अकेले परमाणु में कोई ’गीलापन’ नहीं होता। क्या ठीक इसी तरह अरबों न्यूरॉन्स के आपस में जुड़ने पर चेतना ’उभर’ (**emerge**) सकती है? **Gerald Vision** इस मामूली **Weak Emergence** को चमत्कारी **Strong Emergence** से अलग करते हैं। फिर **John Searle** **Biological Naturalism** देते हैं—जैसे पेट खाना पचाता है, वैसे ही दिमाग एक प्राकृतिक प्रक्रिया से चेतना पैदा करता है। अंत में **Valia Allori** quantum physics और चेतना को जोड़ने वाले लोकप्रिय दावों की सच्चाई जांचती हैं।',
      readingGuides: [],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Gerald Vision (2017): Weak vs. Strong Emergentism & Downward Causation',
          tier: 'Basic',
          simpleBasicsHi:
            '**Gerald Vision** (2017) समझाते हैं कि सिर्फ यह कह देना कि दिमाग से चेतना ’emerge’ होती है, तब तक खाली शब्द है जब तक हम **Weak** और **Strong Emergentism** में फर्क न करें। **Weak Emergence** ट्रैफिक जाम या पानी के गीलेपन जैसा है—देखने में नया लगता है, पर नीचे के नियमों से ही पूरा समझा जा सकता है। **Strong Emergence** का मतलब होगा एक ऐसी बिल्कुल नई ताकत का पैदा होना जो नीचे के न्यूरॉन्स को भी नया आदेश (**downward causation**) दे सके।',
          simpleDeepHi:
            'Vision दोनों के लिए कड़े पैमाने रखते हैं: **Weak Emergence** सिद्धांत में निचले स्तर के पूरे ज्ञान से समझाया जा सकता है (epistemically surprising पर ontologically reducible), जबकि **Strong Emergence** किसी भी आदर्श सिद्धांत से भी निचले हिस्से से निकाला नहीं जा सकता (**non-deducible**)। हालांकि Strong Emergence के साथ **downward causation** सीधे **Causal Closure of Physics** से टकराने का खतरा उठाता है।',
          layer1_whatIsIt:
            'In *"Emergentism"* (*Blackwell Companion to Consciousness*, 2017, pp. 337–348), **Gerald Vision** clarifies why calling consciousness `"emergent"` from complex neural networks solves nothing unless we cleanly separate **Weak (Epistemic) Emergence** from **Strong (Ontological) Emergence**. Weak emergence merely surprises us (*unexpected global patterns strictly deducible from lower parts*); **Strong Emergence** insists complex wholes generate **wholly novel, irreducible properties carrying genuine *downward causation*** unpredicted even by ideal physics of isolated particles!',
          layer2_whyItMattersAndAnalogy:
            'Look at two dramatic transitions in nature: **Case 1 (Weak Emergence — Traffic Jams or Liquid H₂O):** One lone H₂O molecule isn’t `"wet,"` yet billions sliding together form **liquidity** (`wetness`). Does liquidity break lower atomic physics or add spooky non-molecular powers? **No!** Given exact atomic laws + geometry, **ideal physics deduces liquidity cleanly!** **Case 2 (Strong Emergence — Conscious Pain?):** **British Emergentists (C. D. Broad)** and Vision ask whether mind resembles Case 2: even knowing *every* electron law inside an isolated wire, conscious feeling bursts onto the scene as an **ontologically irreducible new layer** obeying **trans-ordinal laws** that reach *back downward* to steer motor limbs (**Downward Causation**)!',
          layer3_deepMechanism:
            'Master **Vision’s three analytical checkpoints** (`pp. 337–348`):\n**(1) Weak vs. Strong Criteria (*Broad / Chalmers / Vision*):** *Weak Emergence* = unexpected macro-behavior arising purely from complex micro-interactions (*wholly reducible/explainable in principle given complete bottom-level laws*). *Strong Emergence* = macro-properties **cannot even in principle** be derived from bottom-level laws operating among unorganized isolated parts (**novel fundamental forces/laws kicking in above critical thresholds**).\n**(2) Synchronic Supervenience vs. Brute Gap:** Unlike dualism, **emergentists remain monists** (`no non-physical soul!`): mental emergence **requires** a complex biological substrate; yet unlike reductive physicalists, strong emergentists reject downward reduction—leaving how emergence works **intrinsically non-transparent ("brute" / natural mystery)**.\n**(3) The Downward Causation Dilemma (`Kim’s Revenge!`):** Can a strongly emergent conscious choice genuinely alter micro-electron paths inside motor nerves (*downward causation*)? If physics remains **strictly closed** (`no lower physical law ever breaks`), downward causation collapses cleanly into redundancy (**Unit 2 Kim**!); yet if consciousness *does* alter lower physical particle motions, Strong Emergence seems to **violate universal conservation laws / physics closure**, becoming almost indistinguishable from **Property Dualism**!',
          layer4_dialecticalObjections:
            '**Reductive Physicalists (Kim)** taunt Strong Emergentists cleanly: *"Strong Emergence plus Downward Causation is just **Property Dualism wearing a biology coat**!"* Meanwhile, **Searle (2007)** argues `Weak-vs-Strong` framing itself falls into Cartesian traps by forgetting **causally emergent system features (`liquidity, consciousness`)** can be **causally explainable bottom-up** (*contra* `"magical brute emergence"`) *without* erasing **first-person ontological subjectivity**!',
          layer5_expertFrontierAndTrap:
            'Precision Exam Distinction (`Vision 2017`): **Keep *"Unpredictable"* (Weak/Epistemic — e.g., chaotic weather or H₂O surface tension) rigorously distinct from *"Irreducible + Downward-Causal"* (Strong/Ontological Emergence)!** Simply saying *"The whole brain does things a single neuron cannot do!"* only proves **banal Weak Emergence** (`every car engine does that!`); philosophical **Strong Emergentism** stands or falls specifically on **non-deducibility even from ideal physics + novel *downward causation***!',
          primarySource: 'Gerald Vision, "Emergentism" (Blackwell Companion to Consciousness, 2017, pp. 337–348)',
          recallAnchor: '**Weak Emergence** (`surprising yet reducible in principle`, e.g., H₂O liquidity) vs. **Strong Emergence** (`non-deducible even ideally` + **Downward Causation** risking breach of physical closure).',
        },
        {
          id: 'u4_c2',
          name: 'John Searle (2007): "Dualism Revisited" & Biological Naturalism',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**John Searle** (2007) कहते हैं कि **Dualism** और **Eliminativism** दोनों एक ही पुरानी भूल के शिकार हैं—यह मानना कि अगर कोई चीज़ सिर्फ भीतर महसूस होती है (**subjective**), तो वह सच में वैज्ञानिक या भौतिक नहीं हो सकती! Searle एक गिलास पानी का उदाहरण देते हैं: पानी का बहना ऊपर के स्तर का एक असली गुण है जो नीचे के `H₂O` अणुओं से ही पैदा होता है; ठीक वैसे ही **Biological Naturalism** कहता है कि दिमाग की प्रक्रियाएं चेतना को पैदा करती हैं।',
          simpleDeepHi:
            'Searle **ontologically subjective** (यानी जिसका होना केवल किसी के अनुभव करने पर निर्भर हो, जैसे दर्द) और **epistemically objective** (जिसे विज्ञान से सच या झूठ जांचा जा सके) में बड़ा फर्क करते हैं। उनके अनुसार दिमाग में चेतना का **causal reduction** तो मुमकिन है (दिमाग ही इसे पैदा और स्थित करता है), लेकिन इसकी वजह से हमारे पहले-व्यक्ति के अनुभव का **ontological elimination** नहीं किया जा सकता।',
          layer1_whatIsIt:
            'In *"Dualism Revisited"* (*Journal of Physiology* 101, 2007, pp. 169–178), **John R. Searle** argues that nearly a century of Western philosophy of mind—including **Cartesian Dualism, Behaviorism, Computational Functionalism, and Eliminativism**—got trapped inside **the exact same disastrous mistake inherited from Descartes**: assuming **"objective physical reality"** and **"first-person subjective consciousness"** are mutually exclusive categories! Replacing both poles with **Biological Naturalism**, Searle holds consciousness is **caused entirely by lower-level neurobiological brain processes** and **realized right inside the brain** as a natural higher-level feature—precisely like **digestion** in stomachs or **liquidity** in water!',
          layer2_whyItMattersAndAnalogy:
            'Think about **a glass of liquid water** sitting on a desk: at the bottom micro-level are discrete H₂O molecules buzzing (`none of them individually "wet"`). Yet **liquidity** is NOT an immaterial liquid-ghost hovering over the glass (`Dualism`), nor an illusion you should eliminate (`Eliminativism`), nor an abstract computer program runnable on wooden marbles (`Functionalism`!)—**liquidity is a real higher-level physical feature *caused* by molecular lattice movements AND *realized inside* the H₂O system simultaneously**! Consciousness differs cleanly in just **one stunning biological detail**: **it has a first-person (*subjective*) ontology**, whereas liquidity is wholly third-person objective!',
          layer3_deepMechanism:
            'Master **Searle’s four decisive moves** in *"Dualism Revisited"* (`pp. 169–178`):\n**(1) Breaking the Cartesian Vocabulary Trap:** Modern Materialists absurdly reject consciousness (`Behaviorism, Functionalism, Churchland`) solely because they secretly **accepted Descartes’s false axiom**: *"Whatever is *mental* (qualitative, subjective) cannot be *physical/biological*!"* Searle exposes that **ontological subjectivity (*"only exists as experienced by a subject"*) ≠ metaphysical dualism!**\n**(2) Ontological vs. Epistemic Subjectivity/Objectivity (`Crucial 4-Way Split!`):**\n  - *"Van Gogh was a better painter than Picasso"* = **Epistemically Subjective** (`matter of personal taste`).\n  - *"I currently have a dull toothache"* = **Ontologically Subjective** (`exists ONLY inside first-person experience`), YET **Epistemically Objective** (`scientifically true fact whether observers like it or not!`)!\n**(3) Causal Reduction *Without* Ontological Reduction:** You can **causally reduce** consciousness completely (`neurons at `t` cause unified felt experience cleanly—just like molecular motion causes solidity/heat`), **WITHOUT ontologically eliminating** the first-person felt quality (`unlike heat, where we redefine "heat" purely as molecular motion, we CANNOT redefine felt pain into cold third-person neuron firings without erasing what pain IS!`).\n**(4) Avoiding Both Dualism & Computationalism:** Because consciousness is a real **biological phenomenon** (`like photosynthesis or lactation`) caused by specific neurobiology, brain-to-behavior causation requires zero spooky ghost pushing neurons—**conscious system-states causally steer arms smoothly because they *are* the brain’s unified biological system states!**',
          layer4_dialecticalObjections:
            '**Property Dualists (`Chalmers`)** and **Kim (`Unit 2`)** challenge Searle sharply: Wait—calling H₂O liquidity `"higher-level biological"` works ONLY because molecular movement explains *liquid pouring* transparently (`conceptual causal reduction!`). With consciousness, you admit **ontological first-person subjectivity CANNOT reduce to third-person neuro-anatomy** (`Causal without Ontological Reduction`)—**doesn’t admitting two irreducible kinds of real properties (`first-person subjective vs. third-person physical`) make Searle himself a covert *Property Dualist*?!** Meanwhile, **Allori & physicists** question how *"biological higher-level subjectivity"* exerts independent causal influence without violating **Kim’s Exclusion Principle**!',
          layer5_expertFrontierAndTrap:
            'Surgical Exam Distinction (Searle 2007): **Never mislabel John Searle either a "Cartesian Property Dualist" OR a "Computational Functionalist"!** Searle explicitly attacks *BOTH* inside *"Dualism Revisited"*: **(1)** **Anti-Functionalism**: minds are *specifically biological* neurochemical products (`silicon simulation of rain never wets anyone; computer simulation of digestion never digests pizza!`); **(2)** **Anti-Dualism**: rejecting **"Ontological Reduction"** (*pain = third-person C-fibers*) leaves us strictly inside ONE natural biological world—keeping **Epistemic Objectivity** for neuroscientists studying **Ontologically Subjective** first-person brains!',
          primarySource: 'John R. Searle, "Dualism Revisited" (Journal of Physiology 101, 2007, pp. 169–178)',
          recallAnchor: 'Searle 2007: **Ontologically Subjective ≠ Epistemically Arbitrary**! Brains **cause & realize** consciousness (`H₂O liquidity`): **Causal Reduction YES**, **Ontological Elimination of 1st-Person NO**.',
        },
        {
          id: 'u4_c3',
          name: 'Valia Allori (2021): Quantum Mechanics and Consciousness Critically Assessed',
          tier: 'Expert',
          simpleBasicsHi:
            'आजकल कई लोकप्रिय किताबें कहती हैं, ’Quantum physics साबित करती है कि इंसान की चेतना ही लहरों को ठोस दुनिया में बदलती है!’ भौतिक विज्ञानी और दार्शनिक **Valia Allori** (2021) एक सीधा नियम याद दिलाती हैं: ’दो अलग रहस्यों (Quantum Mechanics + Consciousness) को आपस में चिपका देने से वे एक-दूसरे का हल नहीं बन जाते!’ वे Wigner और Penrose के दावों को सख्त विज्ञान की कसौटी पर परखती हैं।',
          simpleDeepHi:
            'Allori दिखाती हैं कि **Quantum Measurement Problem** के कारण ही Wigner की **consciousness-collapse** और Penrose–Hameroff की **Orch-OR** (microtubules) थ्योरी जन्मी। लेकिन आधुनिक **Bohmian mechanics, GRW** और **Decoherence** बिना किसी ’चेतन दर्शक’ की मदद के ही measurement की समस्या हल कर देते हैं—और वैसे भी quantum स्तर की अनिश्चितता यह नहीं समझाती कि लाल रंग या दर्द *कैसा महसूस होता है* (`qualia`)।',
          layer1_whatIsIt:
            'In *"Contemporary Echoes of the World Soul: Quantum Mechanics and Consciousness"* (2021, in Wilberding *World Soul*, pp. 320–342), physicist-philosopher **Valia Allori** turns a rigorous scientific magnifying glass onto the recurring modern dream linking **Quantum Mechanics (`QM`)** to **Consciousness**—evaluating **Wigner-style observer-collapse claims, Penrose–Hameroff’s microtubule *Orch-OR*, and David Bohm’s pilot-wave holism** against clean **realist quantum foundations (`GRW / Bohmian Mechanics / Many-Worlds`)**.',
          layer2_whyItMattersAndAnalogy:
            'Popular pop-science books constantly announce: *"Quantum physics proves human consciousness collapses waves into reality—two mysteries (`QM + Mind`) magically solve each other!"* **Allori** reminds us gently of a crucial logical rule (*"Two Mysteries Don’t Equal One Explanation!"*): saying *"Nobody understands quantum wave-collapse, and nobody understands subjective consciousness, therefore **consciousness causes quantum collapse**"* often swaps honest science for wishful mysticism—especially since **mathematically rigorous, observer-free quantum theories (`Bohmian hidden-variable particles`, `GRW spontaneous physical collapse`) solve the Measurement Problem completely without mentioning minds at all!**',
          layer3_deepMechanism:
            'Trace **Valia Allori’s precise philosophical–physics evaluation** (`pp. 320–342`):\n**(1) Origin of the Quantum–Mind Marriage (`The Measurement Problem`):** Standard textbook Copenhagen/von Neumann QM splits dynamics in two: **linear deterministic Schrödinger evolution** (`particles smeared in superpositions like Schrödinger’s dead-and-alive cat`) until **"measurement"** snaps the wavefunction instantaneously into one definite result! **Eugene Wigner** (`"Wigner’s Friend"`) famously speculated that since measuring devices are themselves physical atoms inside superpositions, **only a *non-physical conscious observer* finally collapses the wavefunction** (*resurrecting Dualism via physics!*).\n**(2) Why Wigner’s Consciousness-Collapse Falters (`Observer-Free Quantum Realism`):** Allori points cleanly to modern **Quantum Ontology**:\n- **Spontaneous Collapse (`GRW theory`):** Wavefunctions collapse spontaneously at minuscule random physical rates proportional to particle mass (`zero conscious observer needed!`), explaining macro-stability billions of years before humans evolved!\n- **Bohmian Mechanics (`Pilot-Wave`):** Real physical particles always possess definite trajectories guided non-locally by the wavefunction (**zero collapse ever occurs!**).\n- **Everett / Many-Worlds:** Complete branching Schrödinger evolution (*zero collapse!*).\n**(3) Assessing Quantum Brain Models (`Penrose–Hameroff Orch-OR` & `Stapp`):** Even granting **quantum non-locality** or speculative **microtubule orchestration**, Allori highlights two sharp gaps: **(a)** warm, wet mammalian brains decohere fragile superpositions instantaneously (`Max Tegmark’s decoherence critique`), and **(b)** **even if neurons utilized quantum tunneling or indeterminacy, how does random physical wave-collapse generate qualitative *felt redness or pain*?!** Quantum **indeterminism** ≠ **phenomenal subjectivity** (*though Bohmian holistic interdependence echoes ancient "World Soul" motifs structurally without proving literal cosmic mind!*).',
          layer4_dialecticalObjections:
            '**Quantum-mind proponents** (`Henry Stapp, Stuart Hameroff, Roger Penrose`) reply that standard classical physics (`billiard-ball determinism`) leaves zero room for **free conscious agency / Gödelian non-computability**, whereas shielded biological **quantum coherence** inside cytoskeletal **microtubules** (*Orch-OR*) might bypass wet thermal decoherence—and **Panpsychists** suggest fundamental non-local quantum holism fits **Cosmopsychism** far better than naive isolated Newtonian atoms!',
          layer5_expertFrontierAndTrap:
            'Critical Nuance in Allori (2021): **NEVER treat Quantum Consciousness as settled textbook orthodoxy, nor claim Valia Allori uncritically endorses Wigner’s dualism!** Allori’s essay carefully respects the historical **structural resonance** (*World Soul / holistic non-locality*) while applying strict **philosophy-of-physics discipline**: showing **observer-independent solutions (`GRW, Bohmian Mechanics`) abolish the premise that quantum mechanics *needs* consciousness to collapse waves**!',
          primarySource: 'Valia Allori, "Contemporary Echoes of the World Soul: Quantum Mechanics and Consciousness" (in Wilberding 2021, pp. 320–342)',
          recallAnchor: 'QM **Measurement Problem** spawned **Wigner’s Consciousness-Collapse** & **Penrose Orch-OR**; **Allori (2021)** notes **Bohm / GRW / Decoherence** solve measurement **without minds** (`QM indeterminism ≠ qualia!`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Searle’s Biological Naturalist Critique of Both Dualism & Reductionism',
          proponent: 'John R. Searle',
          sourceWork: '"Dualism Revisited" (Journal of Physiology 101, 2007, pp. 169–178)',
          premises: [
            'P1: Both **Cartesian Dualism** and **Materialist Reductionism/Eliminativism** share one false premise: assuming *"ontologically subjective first-person experience"* cannot belong naturally to *"physical biological reality."* ',
            'P2: Consciousness is **causally generated completely by lower-level neurobiology** (`like molecules producing H₂O liquidity`) and exists as a **real higher-level system feature of the brain** (*Causal Reductionism*).',
            'P3: Crucially, unlike third-person heat (`redefined purely as kinetic energy`), first-person **ontological subjectivity** cannot be dropped into third-person anatomy without erasing consciousness (**anti-Ontological Reduction**)—yet **epistemically objective** neuroscience can still study those subjective facts!',
          ],
          bridgeRule: 'Subjectivity–Objectivity Separation: Distinguishing *ontological* subjectivity (`existing only for an experiencer`) from *epistemic* subjectivity (`mere personal opinion`) preserves consciousness safely inside unified biology.',
          conclusion: 'C: **Biological Naturalism** dissolves the Cartesian stalemate cleanly—treating consciousness as a real, causally efficacious **natural biological property** without immaterial souls or computational reduction.',
          classicObjection: 'Property Dualists (`Chalmers`) and `Kim` insist maintaining *irreducible first-person ontology* alongside third-person physics quietly smuggles Property Dualism back in—struggling to block **Causal Exclusion (`P` vs. `M`)**.',
          counterReply: 'Searle denies "first-person ontology" creates a separate metaphysical realm: `higher-level solid/liquid system features` cause physical results smoothly alongside lower micro-parts without violating physics.',
          simpleSummaryHi:
            'John Searle कहते हैं कि Cartesian Dualism और Materialist Reductionism दोनों इस गलत धारणा में फँसे हैं कि जो चीज़ **ontologically subjective** (first-person अनुभव) है वह physical nature का हिस्सा नहीं हो सकती। **Biological Naturalism** मानता है कि जैसे H₂O के molecules पानी की liquidity पैदा करते हैं, वैसे ही brain के neurons consciousness को causally पैदा करते हैं, पर इसे third-person में घटाकर खत्म नहीं किया जा सकता। Chalmers और Kim आपत्ति करते हैं कि यह छुपा हुआ Property Dualism है, जिस पर Searle कहते हैं कि ऊँचे स्तर की biological system properties बिना किसी अलग metaphysical दुनिया के भी physical असर डालती हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Allori’s Philosophy-of-Physics Critique of Mind-Causes-Collapse Theories',
          proponent: 'Valia Allori',
          sourceWork: '"Contemporary Echoes of the World Soul: Quantum Mechanics and Consciousness" (in Wilberding 2021, pp. 320–342)',
          premises: [
            'P1: Observer-collapse theories (`Wigner`) claim **consciousness** is uniquely required outside quantum physics to collapse superposed wavefunctions into definite macroscopic facts (**Measurement Problem**).',
            'P2: Rigorous observer-free realist formulations (**GRW spontaneous collapse**, **Bohmian hidden-variable trajectories**, **Many-Worlds**) cleanly solve the Measurement Problem without invoking human minds or consciousness.',
            'P3: Even invoking warm biological **quantum coherence/decoherence** in brain microtubules (*Orch-OR*) fails to explain why physical quantum jumps produce *subjective qualitative feel (`qualia`)* rather than non-conscious indeterminacy.',
          ],
          bridgeRule: 'Explanatory Relevance Criterion: Quantum non-locality or stochastic indeterminism does not bridge the **Explanatory Gap** between third-person equations and first-person phenomenal consciousness.',
          conclusion: 'C: While quantum non-locality structurally echoes holistic *World Soul* ideas, contemporary philosophy of physics provides **no compelling empirical need** for consciousness to drive quantum mechanics or vice versa without further mechanisms.',
          classicObjection: 'Stapp and Penrose maintain standard classical neuro-mechanics leaves free will and mathematical non-computability unaccounted for without quantum selection events.',
          counterReply: 'Allori maintains substituting *random indeterministic quantum dice* (`indeterminism ≠ reasoned freedom`) or mysterious collapse does not constructively clarify either agency or qualia.',
          simpleSummaryHi:
            'Valia Allori बताती हैं कि Wigner जैसी observer-collapse theories कहती हैं कि quantum wavefunction को collapse करने के लिए consciousness ज़रूरी है, लेकिन **GRW spontaneous collapse**, **Bohmian mechanics** और **Many-Worlds** बिना किसी conscious observer के ही Measurement Problem हल कर देते हैं। Brain microtubules में quantum coherence (*Orch-OR*) भी यह नहीं समझाती कि quantum jumps से **qualia** या first-person अनुभव कैसे बनता है। Stapp और Penrose की free will और non-computability वाली आपत्ति पर Allori जवाब देती हैं कि random quantum indeterminism का मतलब reasoned freedom या subjective experience नहीं होता।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Weak vs. Strong Emergence (Downward Causation)',
          tradition: 'Metaphysics of Consciousness (Gerald Vision 2017)',
          literalMeaning: 'Surprising deducible wholes vs. novel irreducible causation',
          technicalMeaning: '**Weak emergence** yields unexpected macro patterns reducible in principle (`H₂O liquidity`); **Strong emergence** asserts non-deducible properties carrying **downward causation** onto micro-physics.',
          simpleMeaningHi:
            '**Weak Emergence** में पूरा सिस्टम जटिल होने पर भी सिद्धांत में नीचे की physics से निकाला जा सकता है (`H₂O liquidity`), पर **Strong Emergence** में ऐसे नए गुण आते हैं जो नीचे से deducible नहीं होते और **downward causation** करते हैं।',
          contrastTerm: 'Micro-Physical Reductionism',
          sourceAnchor: 'Gerald Vision, "Emergentism" (Blackwell Companion 2017)',
        },
        {
          term: 'Biological Naturalism (Searle 2007)',
          tradition: 'Naturalistic Philosophy of Mind (John Searle)',
          literalMeaning: 'Consciousness as an organic higher-level brain process',
          technicalMeaning: 'Doctrine holding lower-level brain neurons **cause** and **realize** consciousness (`like digestion or H₂O liquidity`), combining **Causal Reduction** with refusal of **Ontological Elimination** of first-person feel.',
          simpleMeaningHi:
            'Searle का **Biological Naturalism (2007)** मानता है कि neurons ही consciousness को पैदा (cause) और realize करते हैं (जैसे पाचन या H₂O liquidity), इसलिए यह **Causal Reduction** मानता है पर first-person अनुभव को खत्म नहीं करता।',
          contrastTerm: 'Cartesian Dualism / Strong Computational AI',
          sourceAnchor: 'John Searle, "Dualism Revisited" (Journal of Physiology 2007)',
        },
        {
          term: 'Ontological vs. Epistemic Subjectivity',
          tradition: 'Searle’s Anti-Cartesian Distinction (2007)',
          literalMeaning: 'Mode of existence vs. scientific verifiability',
          technicalMeaning: 'Pain has **ontological subjectivity** (`exists solely as felt by a subject`) yet permits **epistemically objective** scientific truth (`"Patient X feels sharp pain"` is factually true or false!).',
          simpleMeaningHi:
            '**Ontological Subjectivity** का मतलब है कि दर्द सिर्फ अनुभव करने वाले के लिए ही मौजूद होता है, लेकिन इसके बावजूद वह **Epistemic Objectivity** रखता है क्योंकि ’मरीज़ को दर्द है’ एक सच या झूठ वैज्ञानिक तथ्य है।',
          contrastTerm: 'Epistemic Relativism / Naive Behaviourist Objectivism',
          sourceAnchor: 'John Searle, "Dualism Revisited" (2007, pp. 170–174)',
        },
        {
          term: 'Measurement Problem & Observer-Free QM (GRW/Bohm)',
          tradition: 'Philosophy of Physics & Consciousness (Allori 2021)',
          literalMeaning: 'Why quantum superpositions yield definite classical results',
          technicalMeaning: 'Puzzle inspiring **Wigner’s consciousness-collapse** and **Orch-OR** speculations—sharply challenged by observer-free **GRW collapse** and **Bohmian trajectories**, plus thermal **decoherence**.',
          simpleMeaningHi:
            'Quantum **Measurement Problem** से जुड़े Wigner के mind-collapse या Orch-OR दावों को observer-free **GRW collapse**, **Bohmian trajectories** और thermal **decoherence** कड़ी चुनौती देते हैं।',
          contrastTerm: 'Mystical Consciousness-Causes-Reality Claims',
          sourceAnchor: 'Valia Allori, "Contemporary Echoes of the World Soul" (2021)',
        },
      ],
    },
  ],

  assessments: {
    // =========================================================================
    // 20 BALANCED MCQs (5 PER UNIT · KEY DISTRIBUTION A:5, B:5, C:5, D:5)
    // =========================================================================
    mcqs: [
      // --- UNIT 1 MCQs ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Howard Robinson (2023): Substance vs. Property Dualism',
        sourceAnchor: 'Howard Robinson, "Dualism" (SEP 2023)',
        stem: 'How does **Property Dualism** (e.g., contemporary anti-physicalist qualia theories) fundamentally differ from classical **Cartesian Substance Dualism**?',
        stemHi: '**Property Dualism** (जैसे आज की anti-physicalist qualia theories) और classical **Cartesian Substance Dualism** में बुनियादी फर्क क्या है?',
        options: [
          'Property Dualism denies immaterial souls (`res cogitans`), holding there is **only one physical substance (the brain)** that nonetheless possesses **irreducibly non-physical conscious properties (*qualia*)** alongside physical properties.',
          'Property Dualism insists human minds survive bodily cremation completely independently as pure mathematical spirits.',
          'Property Dualism claims physical brains do not exist at all and all reality consists purely of Berkeleyan mental ideas.',
          'Property Dualism agrees completely with Reductive Physicalism that *"pain"* is just identical to third-person C-fiber firings.',
        ],
        optionsHi: [
          'Property Dualism अलग immaterial soul (`res cogitans`) को नहीं मानती, बल्कि सिर्फ **एक physical substance (brain)** मानती है जिसमें physical गुणों के साथ **irreducibly non-physical conscious properties (*qualia*)** भी होते हैं।',
          'Property Dualism का दावा है कि शरीर जलने के बाद भी दिमाग़ pure mathematical spirit बनकर पूरी तरह आज़ाद रहता है।',
          'Property Dualism मानती है कि physical brain होता ही नहीं और पूरी दुनिया सिर्फ Berkeleyan mental ideas से बनी है।',
          'Property Dualism Reductive Physicalism से पूरी तरह सहमत है कि ’pain’ असल में सिर्फ third-person C-fiber firings के बराबर है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Howard Robinson (2023) distinguishes **Substance Dualism** (two fundamentally distinct entity-substances: material body vs. immaterial soul) cleanly from **Property Dualism** (one physical brain substance bearing two irreducible property types: neural/electrical vs. non-physical phenomenal **qualia**).',
        teachingTakeaway:
          '**Substance Dualism** = 2 things (`soul + body`); **Property Dualism** = 1 physical thing (`brain`) + irreducible non-physical **qualia**!',
        explanationHi:
          'Howard Robinson (2023) साफ फर्क बताते हैं कि **Substance Dualism** दो अलग चीज़ें मानती है (soul और body), जबकि **Property Dualism** सिर्फ एक ही physical brain मानकर उसमें दो तरह के गुण (physical और irreducible **qualia**) मानती है। असल बात यही है कि चीज़ एक ही है, बस उसके अनुभव वाले गुण physical में नहीं घटाए जा सकते।',
        distractorAnalysis: {
          1: {
            trapName: 'Substance-Dualist Projection',
            whyTempting:
              'Classic Descartes (*Meditation 6* argument for separable soul).',
            refutation:
              'Immaterial survival belongs strictly to **Substance Dualism**, *not* naturalistic Property Dualism!',
          },
          2: {
            trapName: 'Subjective Idealism Mixup',
            whyTempting:
              'Berkeley is another anti-materialist.',
            refutation:
              'Idealism is **monistic** (*only mind exists*), never dualistic over physical brains.',
          },
          3: {
            trapName: 'Reductive Physicalist Flip',
            whyTempting:
              'Shares acceptance of physical brains.',
            refutation:
              'Type-Identity eliminates irreducible non-physical qualia; Property Dualism insists qualia are fundamentally non-physical.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Elpidorou (2018): Hempel’s Dilemma & Defining Physicalism',
        sourceAnchor: 'Andreas Elpidorou, "The Character of Physicalism" (Topoi 2018)',
        stem: 'What exact logical trap does **Hempel’s Dilemma** pose when trying to define **"Physicalism"** rigorously?',
        stemHi: '**Physicalism** की सटीक परिभाषा देते समय **Hempel’s Dilemma** कौन-सा exact logical जाल खड़ा करती है?',
        options: [
          'It proves mathematically that no electron can ever interact casually with calcium ions inside synapses.',
          'It shows supervenience guarantees Type-Identity Reduction effortlessly in every possible world.',
          'If **"physical"** means entities inside **current physics**, Physicalism is almost certainly **false** (*present physics is incomplete*); yet if it means whatever **future ideal physics** posits, Physicalism turns **vacuous/trivial** (*what if ideal physics adds fundamental minds?!*).',
          'It forces physicalists to accept Descartes’s *pineal gland* as the literal seat of the immaterial soul.',
        ],
        optionsHi: [
          'यह गणित से साबित करती है कि कोई भी electron कभी synapses में calcium ions पर असर नहीं डाल सकता।',
          'यह दिखाती है कि supervenience हर मुमकिन दुनिया में बिना किसी मेहनत के Type-Identity Reduction की गारंटी दे देती है।',
          'अगर **’physical’** का मतलब **current physics** की चीज़ें हैं तो Physicalism लगभग **false** है (*आज की physics अधूरी है*); और अगर इसका मतलब **future ideal physics** से है तो Physicalism **vacuous/trivial** हो जाती है (*क्या पता आगे physics में fundamental minds जुड़ जाएँ!*)।',
          'यह physicalists को मजबूर करती है कि वे Descartes की *pineal gland* को ही आत्मा का असली घर मान लें।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Elpidorou (2018) highlights **Hempel’s Dilemma** as physicalism’s core formulation test: appealing to *today’s* incomplete physics renders the doctrine false (`current physics lacks dark matter / unified gravity`), whereas appealing blindly to *future ideal physics* empties `"physicalism"` of content unless constrained by **Via Negativa (`no fundamental mentality`)**!',
        teachingTakeaway:
          '**Hempel’s Dilemma**: Current Physics (*false/incomplete*) vs. Future Ideal Physics (*empty/trivial*) → solved via *Via Negativa (`no basic minds`)*!',
        explanationHi:
          'Elpidorou (2018) बताते हैं कि **Hempel’s Dilemma** के पहले सींग (current physics) में आज के अधूरे विज्ञान की वजह से theory गलत साबित होती है, और दूसरे सींग (ideal future physics) में हम बिना जाने किसी भी भविष्य के सिद्धांत को खाली चेक दे देते हैं। इसी से बचने के लिए कई physicalists **Via Negativa** (’कोई बुनियादी mental चीज़ नहीं’) अपनाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Causal Physics Fabrication',
            whyTempting:
              'Sounds technical.',
            refutation:
              'Hempel’s Dilemma is strictly **semantic/metaphysical** (`how to define "physical"`), never a claim about calcium biochemistry.',
          },
          1: {
            trapName: 'Supervenience Misconception',
            whyTempting:
              'Both appear inside Elpidorou (2018)!',
            refutation:
              'Minimal Supervenience does *not* entail Type-Identity reduction—and leaves asymmetric *grounding* uncaptured.',
          },
          3: {
            trapName: 'Dualist Parody',
            whyTempting:
              'Famous Cartesian anatomical myth.',
            refutation:
              'Unrelated to Carl Hempel’s philosophy of science dilemma.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Jerry Fodor (1981): Why Logical Behaviorism Collapsed',
        sourceAnchor: 'Jerry A. Fodor, "The Mind-Body Problem" (Scientific American 1981)',
        stem: 'According to Jerry Fodor’s 1981 survey (*"The Mind-Body Problem"*), why does **Logical Behaviorism** fail to translate statements like *"John believes it is raining"* purely into fixed behavioral dispositions (`"John grabs an umbrella"`)?',
        stemHi: 'Jerry Fodor के 1981 लेख (*’The Mind-Body Problem’*) के अनुसार, **Logical Behaviorism** ’John को लगता है बारिश हो रही है’ जैसे वाक्यों को सीधे किसी एक behavioral आदत (’John छाता उठाता है’) में क्यों नहीं बदल पाता?',
        options: [
          'Because John is always physically paralyzed when clouds appear.',
          'Because **beliefs produce behavior ONLY jointly with interacting desires and background beliefs** (`if John desires to get soaked, he deliberately leaves the umbrella home`), making pure non-mental behavioral definitions circular (**holism of the mental**).',
          'Because Behaviorism relies heavily on immaterial Cartesian pineal glands.',
          'Because behavioral actions violate conservation of energy inside classical mechanics.',
        ],
        optionsHi: [
          'क्योंकि बादल दिखते ही John को हमेशा शारीरिक लकवा मार जाता है।',
          'क्योंकि **beliefs अकेले व्यवहार नहीं बनाते, वे दूसरी desires और background beliefs के साथ मिलकर ही काम करते हैं** (*अगर John भीगना चाहता है तो वह जानबूझकर छाता घर छोड़ देगा*), जिससे बिना mental शब्दों के परिभाषा **circular** हो जाती है (**holism of the mental**)।',
          'क्योंकि Behaviorism बहुत हद तक Descartes की immaterial pineal gland पर टिका होता है।',
          'क्योंकि इंसान के व्यवहार से classical mechanics का energy conservation नियम टूट जाता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Fodor highlights **Belief–Desire Holism** (Chisholm/Geach critique): no isolated belief predicts a behavior independently of **other mental states**! You cannot define *"believes it’s raining"* behaviorally without writing *"unless he **wants** to feel wet, or **falsely believes** umbrellas summon lightning..."*—re-importing mental terms right back into the definition!',
        teachingTakeaway:
          'Belief `P` predicts umbrella-carrying **ONLY given Desire `Q` and Belief `R`** → pure Behaviorist translation is hopelessly circular!',
        explanationHi:
          'Fodor **Belief–Desire Holism** (Chisholm/Geach की आलोचना) दिखाते हैं कि कोई अकेली belief बिना दूसरी mental states के कोई एक तय behavior नहीं देती। आप ’बारिश मानता है’ को व्यवहार से परिभाषित करने चलेंगे तो उसमें ’बशर्ते वह भीगना न चाहता हो’ जैसी दूसरी mental शर्तें जोड़नी ही पड़ेंगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Trivial Contingency',
            whyTempting:
              'Distractor.',
            refutation:
              'Fodor’s critique applies cleanly to healthy walking humans—the barrier is logical/holistic, not paralysis.',
          },
          2: {
            trapName: 'Cartesian Flip Error',
            whyTempting:
              'Complete reversal.',
            refutation:
              'Behaviorism is fiercely *anti-Cartesian* (`"ghost in the machine"`), never pineal-gland dualism!',
          },
          3: {
            trapName: 'Physics Mixing Trap',
            whyTempting:
              'Conservation of energy applies against *Interactionist Dualism*!',
            refutation:
              'Behaviorism never breaks conservation of energy—it collapses on **semantic circularity and inner-causation denial**.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Elpidorou (2018): Why Bare Supervenience Is Insufficient for Physicalism',
        sourceAnchor: 'Elpidorou (2018), Topoi 37, pp. 435–455',
        stem: '**Assertion (A):** Although Physicalists affirm **Mind–Body Supervenience** (*"no mental change without physical change"*), bare supervenience by itself is **NOT sufficient to define Physicalism**.\n**Reason (R):** Supervenience describes only **symmetric modal covariation** without specifying **asymmetric ontological dependence (*Grounding / Realization*)**—meaning even Dualists (**Leibnizian Parallelism** or **brute psychophysical laws**) could satisfy supervenience while rejecting Physicalism!',
        stemHi: '**Assertion (A):** Physicalists **Mind–Body Supervenience** (’बिना physical बदलाव के कोई mental बदलाव नहीं’) मानते हैं, फिर भी सिर्फ supervenience Physicalism को परिभाषित करने के लिए **काफी नहीं** है।\n**Reason (R):** Supervenience सिर्फ **symmetric modal covariation** बताती है और **asymmetric ontological dependence (*Grounding / Realization*)** नहीं बताती—इसलिए Dualists (*Leibnizian Parallelism* या *brute psychophysical laws*) भी Physicalism को नकारते हुए supervenience मान सकते हैं!',
        options: [
          '(A) is false, because Supervenience strictly entails Physicalism without needing grounding or realization.',
          '(A) is true, but (R) is false because dualists reject every consistent correlation between mind and brain.',
          'Both (A) and (R) are false.',
          'Both (A) and (R) are true, and (R) provides the exact metaphysical reason for (A).',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Supervenience बिना किसी grounding या realization के ही सीधे Physicalism साबित कर देती है।',
          '(A) सही है, लेकिन (R) गलत है क्योंकि dualists दिमाग़ और मन के बीच हर तरह के नियमबद्ध तालमेल को नकारते हैं।',
          '(A) और (R) दोनों गलत हैं।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक बताता है कि (A) क्यों सही है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Elpidorou (2018) (*following Kim/Horgan*) explains why **bare supervenience** merely registers covariation (`"Whenever P, M follows"`), which holds equally inside **Property Dualism** (via brute psychophysical bridge laws!) or **Leibnizian Parallelism**! True Physicalism needs **metaphysical asymmetric grounding / physical realization** explaining *why* mental states obtain in virtue of physics!',
        teachingTakeaway:
          '**Covariance (`Supervenience`)** ≠ **In-Virtue-Of Dependence (`Physical Grounding`)**! Brute Dualist bridge-laws can still supervene!',
        explanationHi:
          'Elpidorou (2018) समझाते हैं कि **bare supervenience** सिर्फ इतना बताती है कि `P` और `M` साथ-साथ बदलते हैं, पर यह नहीं बताती कि `M`, `P` की वजह से ही बना है (**grounding**)। Brute bridge laws वाले Property Dualists भी साथ-साथ बदलना मान सकते हैं, इसलिए Physicalism को asymmetric dependence जोड़नी पड़ती है।',
        distractorAnalysis: {
          0: {
            trapName: '1980s Orthodoxy Error',
            whyTempting:
              'Early physicalists hoped supervenience alone sufficed!',
            refutation:
              'Elpidorou (2018) explicitly documents how post-1990 metaphysics exposed supervenience’s explanatory insufficiency (*Horgan’s "superdupervenience"*).',
          },
          1: {
            trapName: 'Anti-Correlation Caricature',
            whyTempting:
              'Assumes dualists deny neural correlations.',
            refutation:
              'Even *Cartesian Interactionists* and *Epiphenomenalists* accept tight systematic brain–mind correlation!',
          },
          2: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) summarize contemporary *Topoi* metaphysics cleanly.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Frank Jackson’s Knowledge Argument & Chalmers’s Zombie Test',
        sourceAnchor: 'Howard Robinson, "Dualism" (SEP 2023)',
        stem: 'Evaluate these three claims from **Howard Robinson’s (2023)** survey of arguments for Dualism:\n(I) **Frank Jackson’s *Knowledge Argument* ("Mary’s Room")** argues that knowing *every* complete physical fact about color vision fails to disclose **what it is like to experience red** (*qualia*), challenging Physicalism.\n(II) **Token Physicalism** (*accepted by Fodor 1981*) rejects reducing universal mental kinds (`Pain`) to one neural type while insisting *each individual concrete mental occurrence* is physically realized.\n(III) **Epiphenomenalism** holds that immaterial conscious qualia frequently intervene cleanly downward to move arms and change physical physics laws.\nWhich statements are accurate?',
        stemHi: '**Howard Robinson (2023)** के Dualism वाले तर्कों पर इन तीन दावों को जाँचिए:\n(I) **Frank Jackson का *Knowledge Argument* (’Mary’s Room’)** कहता है कि रंग देखने के सारे physical तथ्य जानने के बाद भी लाल रंग देखने का **असली अनुभव (*qualia*)** बाकी रह जाता है, जो Physicalism को चुनौती देता है।\n(II) **Token Physicalism** (*जिसे Fodor 1981 मानते हैं*) पूरी mental category (`Pain`) को एक neural type में घटाने से मना करता है, पर मानता है कि *हर अकेली concrete mental घटना* किसी न किसी physical रूप में होती है।\n(III) **Epiphenomenalism** मानता है कि immaterial conscious qualia अक्सर नीचे आकर हाथों को हिलाते हैं और physics के नियम बदल देते हैं।\nकौन-से कथन सही हैं?',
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
          '(I) and (II) faithfully represent Mary’s Room (*Robinson 2023*) and Fodor’s Token Physicalism (*1981*). (III) is **completely inverted**: **Epiphenomenalism** specifically asserts that conscious qualia are **causally impotent** by-products (`like steam-whistle smoke from a train`), exercising **ZERO causal power** over physical bodily limbs!',
        teachingTakeaway:
          '**Epiphenomenalism** = **1-way street (`Brain → Qualia`, NEVER `Qualia → Brain`)**!',
        explanationHi:
          '(I) और (II) Mary’s Room और Fodor के Token Physicalism को बिल्कुल सही दिखाते हैं। (III) बिल्कुल उल्टा है क्योंकि **Epiphenomenalism** मानता है कि brain से qualia तो बनते हैं, पर qualia आगे कोई physical असर नहीं डाल सकते (वे causally impotent होते हैं)।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Token Physicalism',
            whyTempting:
              'Focuses solely on Robinson.',
            refutation:
              '(II) accurately describes Fodor’s Token vs. Type distinction.',
          },
          2: {
            trapName: 'Interactionism / Epiphenomenalism Swap',
            whyTempting:
              'Swapped the two causal dualisms.',
            refutation:
              'Downward mind-to-body intervention defines **Interactionism**, the exact opposite of **Epiphenomenalism**!',
          },
          3: {
            trapName: 'All-True Trap',
            whyTempting:
              'Missed the direct contradiction in (III).',
            refutation:
              '(III) flips Epiphenomenalism’s core thesis backwards.',
          },
        },
      },

      // --- UNIT 2 MCQs ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Putnam: Refuting Type-Identity via Multiple Realizability',
        sourceAnchor: 'Hilary Putnam, "The Nature of Mental States" (Chalmers #11)',
        stem: 'Why does **Hilary Putnam’s *Multiple Realizability*** argument (*"The Nature of Mental States"*) defeat **Mind–Brain Type-Identity Theory** (*e.g.*, `Pain = C-fiber firing`)?',
        stemHi: '**Hilary Putnam का *Multiple Realizability*** तर्क (*’The Nature of Mental States’*) **Mind–Brain Type-Identity Theory** (*जैसे*, `Pain = C-fiber firing`) को कैसे हराता है?',
        options: [
          'Because Putnam claims octopuses and mammals possess immortal ghostly souls lacking physical brains altogether.',
          'Because Type-Identity agrees completely with Descartes that minds inhabit zero spatial coordinates.',
          'Because biologically diverse creatures—such as **mammals, octopuses, and hypothetical silicon AI**—can realize the **exact same psychological state (e.g., pain)** despite having wholly distinct physical/chemical substrates (`no C-fibers in an octopus!`), proving mental kinds are **Functional States**.',
          'Because physics denies C-fibers or electrical currents ever exist inside mammalian spinal cords.',
        ],
        optionsHi: [
          'क्योंकि Putnam दावा करते हैं कि octopuses और mammals के पास बिना किसी physical brain के अमर भूत जैसी आत्माएँ होती हैं।',
          'क्योंकि Type-Identity पूरी तरह Descartes से सहमत है कि मन किसी भी स्थान में मौजूद नहीं होता।',
          'क्योंकि बिल्कुल अलग-अलग जीव—जैसे **mammals, octopuses, और hypothetical silicon AI**—पूरी तरह अलग physical/chemical बनावट (*octopus में कोई C-fibers नहीं!*) होने के बावजूद **एक ही psychological state (जैसे pain)** महसूस कर सकते हैं, जिससे साबित होता है कि mental kinds असल में **Functional States** हैं।',
          'क्योंकि physics इस बात से इनकार करती है कि mammals की spinal cord में कभी C-fibers या बिजली का करंट होता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Type-Identity commits to `∀x (Pain(x) ↔ C-Fibers(x))` across *all* pain-feelers. Pointing to **octopuses/molluscs** (*radically different neuro-anatomy yet clearly capable of pain*) breaks that strict chemical equivalence—redefining **pain** as an **abstract functional organization** (`Probabilistic Automaton`) rather than carbon brain tissue!',
        teachingTakeaway:
          '**Multiple Realizability** = One Functional Mind across Many Diverse Hardwares → fatal blow to **Type-Identity**!',
        explanationHi:
          'Type-Identity हर दर्द महसूस करने वाले जीव में `Pain ↔ C-Fibers` की बराबरी मानती है। Putnam दिखाते हैं कि octopus जैसे जीवों का नर्वस सिस्टम अलग होते हुए भी वे दर्द का वही काम और बचाव करते हैं—इसका मतलब pain कोई एक रासायनिक चीज़ नहीं बल्कि एक **Functional State** है जो अलग-अलग hardware में चल सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Dualist Leap Error',
            whyTempting:
              'Assumes refuting Brain-Identity automatically brings Descartes back.',
            refutation:
              'Putnam replaces Type-Identity with **Functionalism** (*still wholly naturalistic/materialist!*), never Cartesian dualism!',
          },
          1: {
            trapName: 'Wrong School Attribution',
            whyTempting:
              'Random.',
            refutation:
              'Smart & Place *defined* Type-Identity specifically against Descartes!',
          },
          3: {
            trapName: 'Scientific Denial Absurdity',
            whyTempting:
              'Distractor.',
            refutation:
              'C-fibers genuinely transmit human pain signals—Putnam denies only that *all* possible pain-feelers in nature *must* share mammalian C-fibers!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Putnam: Super-Spartans & Polio Analogy Against Behaviorism',
        sourceAnchor: 'Hilary Putnam, "Brains and Behavior" (Chalmers #7)',
        stem: 'How do **Hilary Putnam’s "Super-Spartans"** and his **Polio-Virus analogy** (*"Brains and Behavior"*) dismantle **Logical Behaviorism**?',
        stemHi: '**Hilary Putnam के ’Super-Spartans’** और उनकी **Polio-Virus analogy** (*’Brains and Behavior’*) **Logical Behaviorism** को कैसे तोड़ते हैं?',
        options: [
          'They prove **pain is an inner causal state** (*like polio virus*), logically independent of outward groaning or even hidden behavioral dispositions (*Super-Spartans feel genuine agony while exhibiting calm, expressionless poker-faces*).',
          'They show stoic warriors never actually feel physical injuries inside warfare.',
          'They confirm logical behaviorists correctly analyzed pain simply as public screaming.',
          'They prove only medical viruses can ever experience pain.',
        ],
        optionsHi: [
          'वे साबित करते हैं कि **pain एक अंदरूनी causal state है** (*जैसे polio virus*), जो बाहर कराहने या wincing की छिपी आदतों से भी अलग हो सकता है (*Super-Spartans असली पीड़ा में भी शांत, बिना हाव-भाव वाला चेहरा रखते हैं*)।',
          'वे दिखाते हैं कि stoic योद्धाओं को युद्ध के मैदान में लगी चोटों से कभी कोई दर्द नहीं होता।',
          'वे पुष्टि करते हैं कि logical behaviorists ने दर्द को सिर्फ सरेआम चिल्लाने के रूप में बिल्कुल सही समझाया था।',
          'वे साबित करते हैं कि सिर्फ मेडिकल वायरस ही कभी दर्द का अनुभव कर सकते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Putnam’s **Super-Spartans** (trained to feel pain silently) and **Super-Super-Spartans** (pain motor-wires severed—zero disposition to wince!) collapse behavioral definitions cleanly: just as polio is the *inner viral cause* capable of existing *without* visible paralysis symptoms, **pain** is an internal functional/physical cause rather than outward wincing!',
        teachingTakeaway:
          '**Pain : Wincing :: Polio Virus : Paralysis** (`inner cause ≠ external symptom`, proven by **Super-Spartans**!).',
        explanationHi:
          'Putnam के **Super-Spartans** (जो चुपचाप दर्द सहने की ट्रेनिंग ले चुके हैं) और **Super-Super-Spartans** (जिनकी दर्द पर प्रतिक्रिया देने वाली नसें ही नहीं हैं) दिखाते हैं कि बिना किसी बाहरी व्यवहार या उसकी संभावना के भी असली दर्द हो सकता है। जैसे polio का अंदरूनी वायरस उसके बाहरी लक्षणों से अलग है, वैसे ही pain भी अंदरूनी causal state है।',
        distractorAnalysis: {
          1: {
            trapName: 'Literal Suppression Confusion',
            whyTempting:
              'Misreads *"calm exterior"* as *"no pain felt."* ',
            refutation:
              'The entire point of Super-Spartans is that they **genuinely FEEL fierce pain inwardly** while suppressing outward wincing!',
          },
          2: {
            trapName: 'Target Endorsement Flip',
            whyTempting:
              'Inverse of Putnam’s paper.',
            refutation:
              'Putnam wrote *"Brains and Behavior"* explicitly to refute Logical Behaviorism!',
          },
          3: {
            trapName: 'Analogy Over-Literalization',
            whyTempting:
              'Misreads the Polio comparison.',
            refutation:
              'Polio illustrates the *logical gap between causal state and outward diagnostic symptoms*—obviously viruses don’t feel pain!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Jaegwon Kim (2000): The Exclusion / Supervenience Dilemma',
        sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (2000, pp. 28–56)',
        stem: 'In *"The Many Problems of Mental Causation"* (2000), why does **Jaegwon Kim** conclude that **Non-Reductive Physicalism** collapses into **Epiphenomenalism** unless it accepts **Functional Reduction**?',
        stemHi: '*’The Many Problems of Mental Causation’* (2000) में **Jaegwon Kim** यह निष्कर्ष क्यों निकालते हैं कि जब तक **Non-Reductive Physicalism** **Functional Reduction** नहीं अपनाता, तब तक वह **Epiphenomenalism** में गिर जाता है?',
        options: [
          'Because Kim proves conscious thoughts act directly outside physics by breaking atomic conservation laws.',
          'Because Putnam’s Super-Spartans prove physical neurons cannot trigger vocal chords.',
          'Because Kim accepts Descartes’s immaterial soul as the ultimate cause of muscle contraction.',
          'Because given **Physical Causal Closure**, `M`’s physical base `P` **already suffices completely to cause physical behavior `P*`**—so under **Causal Exclusion**, any non-reductive mental state (`M ≠ P`) gets **squeezed out of causing `P*`** (*and hence squeezed out of causing subsequent `M*` too*!).',
        ],
        optionsHi: [
          'क्योंकि Kim साबित करते हैं कि conscious विचार physics के बाहर काम करते हुए atomic conservation नियम तोड़ देते हैं।',
          'क्योंकि Putnam के Super-Spartans साबित करते हैं कि physical neurons गले की नसें नहीं हिला सकते।',
          'क्योंकि Kim मांसपेशियाँ हिलाने का आखिरी कारण Descartes की immaterial soul को मान लेते हैं।',
          'क्योंकि **Physical Causal Closure** के हिसाब से `M` का physical base `P` **अकेला ही physical behavior `P*` पैदा करने के लिए काफी है**—इसलिए **Causal Exclusion** के तहत कोई भी non-reductive mental state (`M ≠ P`) `P*` को पैदा करने से **बाहर कर दिया जाता है** (*और इस तरह अगले `M*` का कारण भी नहीं बन पाता*)!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Kim’s famous **Supervenience/Exclusion squeeze** catches Non-Reductive Physicalists cleanly in their own physicalist assumptions: since `M*` requires physical base `P*`, `M` must cause `P*`—yet `M`’s own neural base `P` *already* provides a complete physical sufficient cause for `P*` (**Closure**), excluding distinct `M ≠ P` unless `M` undergoes **Functional Reduction** to physical realizers!',
        teachingTakeaway:
          '**Closure (`P → P*`) + Exclusion (`no double-sufficient causes`) + Non-Reduction (`M ≠ P`)** → `P` kicks `M` out into **Epiphenomenalism**!',
        explanationHi:
          'Kim का **Supervenience/Exclusion** तर्क Non-Reductive Physicalists को उन्हीं के नियमों में फँसाता है: `M` किसी `M*` को तभी पैदा कर सकता है जब वह `M*` के base `P*` को पैदा करे। लेकिन `P` पहले से ही `P*` का पूरा physical कारण है, तो दो अलग sufficient कारण न होने के नियम से `M` बेअसर (**Epiphenomenalism**) हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Interactionist Inversion',
            whyTempting:
              'Reverses Kim’s Physical Closure premise.',
            refutation:
              'Kim **strictly upholds Physical Causal Closure**—that’s precisely *why* non-reduced `M` gets crowded out!',
          },
          1: {
            trapName: 'Irrelevant Argument Mashup',
            whyTempting:
              'Mixes Putnam’s Super-Spartans into Kim.',
            refutation:
              'Super-Spartans refute *Behaviorism*, not neural muscle-firing.',
          },
          2: {
            trapName: 'Dualist Misattribution',
            whyTempting:
              'Confuses Kim’s diagnosis with Descartes.',
            refutation:
              'Kim is a staunch **Physicalist** insisting non-reductive physicalists face the *same* epiphenomenalist crisis they used to mock in Dualists!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Kim vs. Yablo: Determinate–Determinable Reply to Exclusion',
        sourceAnchor: 'Kim (2000); Yablo Determinable–Determinate Mental Causation Debate',
        stem: '**Assertion (A):** Critics such as **Stephen Yablo** argue that mental property `M` and its subvenient neural property `P` do *not* violate Jaegwon Kim’s Causal Exclusion Principle like two competing billiard balls.\n**Reason (R):** Because **determinables** (*e.g.*, `"redness"`) never compete causally against their concrete **determinates** (*e.g.*, `"scarlet"`—when a pigeon pecks a scarlet patch, saying *both* its scarlet shade and redness caused the peck involves **no genuine causal overdetermination**), mental properties similarly co-govern behavior alongside physical bases.',
        stemHi: '**Assertion (A):** **Stephen Yablo** जैसे आलोचक कहते हैं कि mental property `M` और उसका neural base `P`, Jaegwon Kim के Causal Exclusion Principle में दो टकराती हुई billiard balls की तरह नहीं लड़ते।\n**Reason (R):** क्योंकि **determinables** (*जैसे*, `’redness’`) अपने ठोस **determinates** (*जैसे*, `’scarlet’`—जब कबूतर scarlet धब्बे पर चोंच मारता है तो यह कहना कि *scarlet* और *red* दोनों ने चोंच मरवाई, **कोई असली causal overdetermination नहीं** है) से कारण बनने में प्रतिस्पर्धा नहीं करते, ठीक वैसे ही mental properties और physical bases साथ काम करते हैं।',
        options: [
          '(A) is false, because Yablo argues `scarlet` and `red` represent two separate physical cue balls striking the pigeon.',
          'Both (A) and (R) are true, and (R) accurately explains Yablo’s non-competition defense against Kim.',
          '(A) is true, but (R) is false because `red` is physically identical to `C-fiber excitation`.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Yablo कहते हैं कि `scarlet` और `red` कबूतर को मारने वाली दो अलग billiard balls हैं।',
          '(A) और (R) दोनों सही हैं, और (R) Kim के खिलाफ Yablo के non-competition बचाव को ठीक से समझाता है।',
          '(A) सही है, पर (R) गलत है क्योंकि `red` असल में `C-fiber excitation` के बिल्कुल बराबर है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Yablo’s celebrated **Determinable / Determinate** strategy (`plus Woodwardian interventionism`) offers Non-Reductive Physicalism’s strongest shield against Kim’s Exclusion Argument: exclusion only bans competition between **wholly distinct** causes (`firing squad`), whereas a macro-mental determinable and its physical realizer stand in non-competing structural containment (`scarlet / red`)!',
        teachingTakeaway:
          '**Yablo’s Shield vs. Kim**: `Scarlet` doesn’t causally exclude `Red` from moving pigeons—Wait: Kim counters functional roles aren’t clean conceptual determinables!',
        explanationHi:
          'Yablo की **Determinable / Determinate** रणनीति Non-Reductive Physicalism का सबसे मजबूत बचाव मानी जाती है। जैसे किसी चीज़ का लाल होना और गहरा सिंदूरी (scarlet) होना दो अलग-अलग टकराने वाले कारण नहीं हैं, वैसे ही mental और physical भी एक साथ काम कर सकते हैं—हालाँकि Kim कहते हैं कि functional roles और neural states के बीच ऐसा सीधा रिश्ता नहीं बनता।',
        distractorAnalysis: {
          0: {
            trapName: 'Rival-Balls Error',
            whyTempting:
              'Uses Kim’s metaphor against Yablo!',
            refutation:
              'Yablo introduces *scarlet/red* **specifically to prove** they are *not* rival independent cue balls!',
          },
          2: {
            trapName: 'Word Mashup',
            whyTempting:
              'Nonsense pairing.',
            refutation:
              'Randomly swaps `"red"` into C-fibers.',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) represent this classic exclusion debate cleanly.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Kim’s Response to Multiple Realizability & Functional Reduction',
        sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (2000)',
        stem: 'Consider **Jaegwon Kim’s** proposed **Functional Reduction** rescue of mental causation (2000):\n(I) Kim argues Non-Reductive Physicalism mistakenly demands *one single global brain-type* across every species—whereas **species-specific (local) reduction** identifies *human pain* with *human C-fibers* and *octopus pain* with *octopus neural state O*.\n(II) Because a **functionalized concept** (`"pain"`) merely names a **second-order causal role** occupied by distinct local physical mechanisms, every concrete human pain occurrence **causes behavior purely via its physical neural realizer**.\n(III) Kim concludes that raw felt **phenomenal qualia** (`"what red feels like"`) fit effortlessly inside Functional Reduction without any leftover Explanatory Gap.\nWhich statements are accurate?',
        stemHi: 'Mental causation को बचाने के लिए **Jaegwon Kim** के **Functional Reduction** (2000) पर इन तीन बातों को जाँचिए:\n(I) Kim कहते हैं कि Non-Reductive Physicalism गलती से हर प्रजाति में *एक ही global brain-type* ढूँढता है—जबकि **species-specific (local) reduction** *human pain* को *human C-fibers* और *octopus pain* को *octopus neural state O* से जोड़ता है।\n(II) चूँकि एक **functionalized concept** (`’pain’`) बस एक **second-order causal role** का नाम है जिसे अलग-अलग local physical systems निभाते हैं, इसलिए हर concrete human pain अपने **physical neural realizer के ज़रिए ही** व्यवहार पैदा करता है।\n(III) Kim निष्कर्ष निकालते हैं कि कच्चा अनुभव (**phenomenal qualia**, `’लाल कैसा लगता है’`) भी बिना किसी **Explanatory Gap** के आसानी से Functional Reduction में फिट हो जाता है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I) and (II) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          'केवल (I) और (II)',
          '(I), (II), और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          '(I) and (II) capture Kim’s **Functional Model of Reduction** and **local species-specific reduction** cleanly. (III) is **false**: in Ch. 4 of *Mind in a Physical World*, Kim honestly concedes that while intentional/cognitive mental states (`belief, memory`) functionalize cleanly, **raw phenomenal *qualia*** resist functional reduction—leaving a **"near-physicalism"** residue (`epiphenomenal qualia!`)!',
        teachingTakeaway:
          'Kim (2000) rescues **Cognitive Mental Causation** via **Functional + Local Reduction**, yet honestly flags **Qualia** as the stubborn irreducible remainder!',
        explanationHi:
          '(I) और (II) Kim के **Functional Reduction** और **local species-specific reduction** को बिल्कुल सटीक बताते हैं। (III) गलत है क्योंकि Kim खुद *Mind in a Physical World* के Ch. 4 में ईमानदारी से मानते हैं कि cognitive/intentional states तो reduce हो जाती हैं, पर **phenomenal qualia** का अनुभव अभी भी एक अड़ियल बची हुई पहेली है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omission of Functional Role',
            whyTempting:
              'Misses step two of Kim’s functional-reduction recipe.',
            refutation:
              '(II) captures Kim’s exact functionalist reduction move (`define M by causal role → find local physical realizer P → reduce M-token to P`).',
          },
          1: {
            trapName: 'Over-Optimistic Qualia Reduction',
            whyTempting:
              'Assumes Kim declared total victory over consciousness too!',
            refutation:
              'Kim famously concludes *Mind in a Physical World* (`Physicalism, or Something Near Enough`) admitting **qualia resist functional reduction**!',
          },
          3: {
            trapName: 'Unfiltered Affirmation',
            whyTempting:
              'All sound technical.',
            refutation:
              '(III) hides a critical misrepresentation of Kim’s famous concession regarding qualia.',
          },
        },
      },

      // --- UNIT 3 MCQs ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Paul Churchland (2007): Folk Psychology & Elimination',
        sourceAnchor: 'Paul Churchland, "Evolving Fortunes of Eliminative Materialism" (2007)',
        stem: 'Why does **Paul Churchland’s Eliminative Materialism** compare everyday concepts like **"belief"** and **"desire" (Folk Psychology)** to **phlogiston** and **caloric fluid** rather than **water (H₂O)** or **heat (kinetic energy)**?',
        stemHi: '**Paul Churchland का Eliminative Materialism** रोज़मर्रा के **’belief’** और **’desire’ (Folk Psychology)** शब्दों की तुलना **water (H₂O)** या **heat (kinetic energy)** के बजाय **phlogiston** और **caloric fluid** से क्यों करता है?',
        options: [
          'Because Churchland denies human beings possess physical nervous systems or electrochemical brains inside their skulls.',
          'Because `water` and `heat` smoothly reduced to physics inside modern science (`surviving intact`), whereas **Folk Psychology** fails badly at explaining brain illness/sleep and mismatches **neurocomputational vector networks** so sharply that it faces **wholesale elimination and replacement**, like **phlogiston**!',
          'Because Churchland argues Aristotle’s *De Anima* already translated beliefs cleanly into exact vector matrices.',
          'Because phlogiston theory turned out completely true in twentieth-century oxidation chemistry.',
        ],
        optionsHi: [
          'क्योंकि Churchland मानते हैं कि इंसानों की खोपड़ी के अंदर कोई physical nervous system या दिमाग़ होता ही नहीं है।',
          'क्योंकि `water` और `heat` तो आधुनिक विज्ञान में smoothly reduce होकर बच गए, जबकि **Folk Psychology** दिमागी बीमारी और नींद समझाने में बुरी तरह फेल होती है और **neurocomputational vector networks** से इतनी अलग है कि **phlogiston** की तरह पूरी तरह **हटाकर बदल दी जाएगी**!',
          'क्योंकि Churchland कहते हैं कि Aristotle की *De Anima* पहले ही beliefs को सटीक vector matrices में बदल चुकी थी।',
          'क्योंकि बीसवीं सदी की oxidation chemistry में phlogiston theory पूरी तरह सच साबित हो गई थी।',
        ],
        correctIndex: 1,
        correctExplanation:
          'This crisp contrast separates **Reductive Physicalism** (`heat = kinetic energy`: concepts map smoothly and stay!) from **Eliminative Materialism** (`phlogiston / demonic possession`: conceptual ontology mismatches real physical mechanism so fatally it vanishes—predicted by Churchland 2007 as neural **vector-coding** supersedes sentential **"propositional attitudes"**)!',
        teachingTakeaway:
          '**Reduction** (`Water = H₂O` stays!) vs. **Elimination** (`Phlogiston`, `Folk-Psychological beliefs` dropped for neuro-vectors!).',
        explanationHi:
          'यही **Reductive Physicalism** (`Heat = kinetic energy`: पुराना नाम नए विज्ञान में फिट होकर बच जाता है) और **Eliminative Materialism** (`Phlogiston`: पूरी पुरानी थ्योरी गलत निकलती है और उसकी जगह नई थ्योरी आती है) का मुख्य फर्क है। Churchland के अनुसार Folk Psychology की जगह computational neuroscience ले लेगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Crude Brain Denial Caricature',
            whyTempting:
              'Confuses *"denying beliefs exist"* with *"denying brains exist."* ',
            refutation:
              'Churchland celebrates **computational neuroscience** (`real physical brains`) precisely in order to replace *Folk Psychology*!',
          },
          2: {
            trapName: 'Anachronistic Attribution',
            whyTempting:
              'Aristotle appears in history.',
            refutation:
              'Churchland blames *2,500 years of stagnant folk tradition since ancient Greece*, not praising Aristotelian vector matrices!',
          },
          3: {
            trapName: 'History of Science Reversal',
            whyTempting:
              'Opposite fact.',
            refutation:
              'Lavoisier’s oxygen theory **falsified and eliminated** phlogiston completely.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Churchland: Reply to the "Self-Refutation" Charge',
        sourceAnchor: 'Paul Churchland (2007) & "Eliminative Materialism and Propositional Attitudes"',
        stem: 'How does **Paul Churchland** answer critics who object that **Eliminative Materialism (EM) refutes itself** (*"If no beliefs exist, then Paul Churchland cannot believe EM is true!"*)?',
        stemHi: 'जब आलोचक कहते हैं कि **Eliminative Materialism (EM) खुद को काटता है** (*’अगर कोई belief ही नहीं है तो Paul Churchland यह कैसे believe कर सकते हैं कि EM सच है!’*), तो **Paul Churchland** इसका क्या जवाब देते हैं?',
        options: [
          'He concedes EM is logically contradictory and retreats back to Cartesian Substance Dualism.',
          'He insists nobody ever utters or defends philosophical sentences in scientific journals.',
          'He argues computational vector computers actually store printed English folk sentences inside neurons.',
          'He diagnoses the objection as **question-begging** via the **Anti-Vitalist counter-analogy**: demanding future neuroscientists justify EM using the dying folk word `"belief"` resembles an 18th-century vitalist declaring *"If Vital Spirit doesn’t exist, you have no Vital Spirit to argue against Vital Spirit!"*',
        ],
        optionsHi: [
          'वे मान लेते हैं कि EM में तार्किक विरोधाभास है और वापस Cartesian Substance Dualism में लौट जाते हैं।',
          'वे कहते हैं कि वैज्ञानिक पत्रिकाओं में कभी कोई भी व्यक्ति दार्शनिक वाक्य बोलता या बचाता ही नहीं है।',
          'वे तर्क देते हैं कि computational vector computers असल में neurons के अंदर छपे हुए अंग्रेज़ी वाक्य रखते हैं।',
          'वे इस आपत्ति को **Anti-Vitalist counter-analogy** के ज़रिए **question-begging** बताते हैं: भविष्य के neuroscientist से मरते हुए शब्द `’belief’` में जवाब माँगना वैसा ही है जैसे कोई 18वीं सदी का vitalist कहे—*’अगर Vital Spirit नहीं है तो तुम्हारे पास Vitalism को नकारने की Vital Spirit भी नहीं है!’*',
        ],
        correctIndex: 3,
        correctExplanation:
          'Churchland’s classic **Anti-Vitalist analogy** exposes the critic’s trap cleanly: just as an anti-vitalist expresses true scientific insight via biochemical mechanisms *without* needing "Vital Spirit," a neuro-eliminativist’s brain expresses true computational **state-space vector representation** (`a superior physical cognitive state!`) without invoking old Folk-Psychological `"beliefs"`!',
        teachingTakeaway:
          'Saying *"EM refutes itself because you don’t **believe** EM"* begs the question just like *"You lack **Vital Spirit** to deny Vitalism!"*',
        explanationHi:
          'Churchland की **Anti-Vitalist analogy** आलोचक के जाल को साफ खोल देती है: जैसे बिना ’Vital Spirit’ के भी वैज्ञानिक जैव-रसायन (biochemistry) से सच बात रख सकता है, वैसे ही भविष्य का neuroscientist ’belief’ जैसे पुराने शब्द के बिना ही दिमाग़ की सही सच्चाई बता सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Fictional Concession',
            whyTempting:
              'Critics wish he surrendered!',
            refutation:
              'Churchland defends EM robustly through 2007 with zero retreat toward Cartesianism.',
          },
          1: {
            trapName: 'Silence Nonsense',
            whyTempting:
              'Absurd distractor.',
            refutation:
              'Churchland publishes actively while analyzing language as **high-dimensional neurocomputational activity**!',
          },
          2: {
            trapName: 'Fodorian Flipped Position',
            whyTempting:
              'Sounds like Jerry Fodor’s *Language of Thought* (`mentalese`).',
            refutation:
              'Churchland rejects *"sentences in the head"* (`mentalese`) precisely in favor of **distributed synaptic weight vectors**!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Philip Goff (2017): Intrinsic Nature Argument for Panpsychism',
        sourceAnchor: 'Philip Goff, "Panpsychism" (Blackwell Companion to Consciousness, 2017)',
        stem: 'According to **Philip Goff (2017)**, what fundamental blind spot in post-Galilean physics motivates **Russellian Panpsychism**?',
        stemHi: '**Philip Goff (2017)** के अनुसार, Galileo के बाद की physics में कौन-सी बुनियादी कमी **Russellian Panpsychism** को जन्म देती है?',
        options: [
          'Mathematical physics describes *only* matter’s **extrinsic relational behavior** (`mass, charge, spin—what particles DO`), remaining completely silent on matter’s **intrinsic categorical nature** (`what matter IS in itself`)—which Panpsychism identifies cleanly with **simple experiential properties**.',
          'Physics already solved human consciousness completely inside Newtonian gravitational equations.',
          'Goff proves every stone and coffee table consciously deliberates over parliamentary bills and emotional guilt.',
          'Panpsychism rejects all physical laws completely, replacing electrons with Cartesian immaterial ghosts.',
        ],
        optionsHi: [
          'Mathematical physics सिर्फ matter के **extrinsic relational व्यवहार** (*mass, charge, spin—कण क्या करते हैं*) को बताती है, पर matter **अंदर से खुद क्या है (*intrinsic categorical nature*)** इस पर पूरी तरह चुप रहती है—और Panpsychism इसी अंदरूनी स्वभाव को **simple experiential properties** मानता है।',
          'Physics ने Newton के गुरुत्वाकर्षण समीकरणों के अंदर ही इंसान की consciousness को पूरी तरह सुलझा लिया है।',
          'Goff साबित करते हैं कि हर पत्थर और कॉफी टेबल संसद के बिलों और नैतिक अपराधबोध पर सोच-विचार करती है।',
          'Panpsychism physics के सारे नियमों को नकारकर electrons की जगह Cartesian immaterial ghosts रख देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Following Bertrand Russell and Arthur Eddington (**"Galileo’s Error"**), Goff argues physics leaves a massive ontological hole (`"what breathes fire into purely mathematical equations?"`). Using the sole intrinsic reality humans directly witness—**conscious experience**—supplies matter’s intrinsic ground seamlessly without dualist causal violations!',
        teachingTakeaway:
          'Physics maps **Extrinsic Structure/Relations** (`what matter DOES`); **Russellian Panpsychism** fills **Intrinsic Nature** (`what matter IS`) with simple **experience**!',
        explanationHi:
          'Bertrand Russell और Arthur Eddington (**’Galileo’s Error’**) के रास्ते चलते हुए Goff कहते हैं कि गणितीय समीकरण सिर्फ ढाँचा बताते हैं, पर उस ढाँचे में असल ’जान’ क्या है यह नहीं बताते। इंसान सिर्फ consciousness को ही अंदर से जानते हैं, इसलिए उसे ही matter की intrinsic nature मानना सबसे सरल रास्ता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Scientistic Opposite',
            whyTempting:
              'Extreme Type-A illusion.',
            refutation:
              'Goff argues Newtonian/quantum physics explicitly bracketed qualitative consciousness (`Galileo’s split of secondary qualities`).',
          },
          2: {
            trapName: 'Pebble-Thought Caricature',
            whyTempting:
              'The single most common popular misconception about Panpsychism!',
            refutation:
              'Goff expressly explains in Ch. 1 (`2017`) that pebbles/tables are **un-unified aggregates**, NOT conscious agents holding beliefs!',
          },
          3: {
            trapName: 'Cartesian Confusion',
            whyTempting:
              'Lumps all non-materialists together.',
            refutation:
              'Russellian Panpsychists **preserve Physical Causal Closure** completely—consciousness sits *inside* fundamental physics, never hovering above it!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Goff (2017): The Combination Problem & Cosmopsychism',
        sourceAnchor: 'Philip Goff, "Panpsychism" (2017, pp. 114–124)',
        stem: '**Assertion (A):** Despite neatly escaping Cartesian interaction puzzles and brute emergence, constitutive micro-panpsychism confronts a major internal obstacle known as **the Combination Problem**.\n**Reason (R):** As William James originally highlighted (**Subject-Summing**), it remains extraordinarily hard to explain how millions of distinct tiny conscious micro-subjects (`electrons in a cortex`) fuse together into **one single unified macro-conscious perspective (`"Me"`)**—leading philosophers like Goff to explore **Cosmopsychism** (*decombination from one cosmic consciousness*).',
        stemHi: '**Assertion (A):** Cartesian interaction और चमत्कारी emergence से बचने के बावजूद, constitutive micro-panpsychism के सामने **Combination Problem** नाम की बड़ी अंदरूनी बाधा खड़ी हो जाती है।\n**Reason (R):** जैसा William James ने पहले ही दिखाया था (**Subject-Summing**), यह समझाना बेहद कठिन है कि करोड़ों छोटे-छोटे conscious micro-subjects (*दिमाग़ के electrons*) जुड़कर **एक जुड़ा हुआ macro-conscious अनुभव (’मैं’)** कैसे बनाते हैं—इसी वजह से Goff जैसे दार्शनिक **Cosmopsychism** (*एक cosmic consciousness से नीचे बँटवारा*) पर विचार करते हैं।',
        options: [
          '(A) is false, because adding tiny conscious particles automatically creates one unified mind like adding brick weights together.',
          '(A) is true, but (R) is false because William James was a strict Behaviorist rejecting consciousness altogether.',
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि छोटे conscious कणों को जोड़ने से ठीक ईंटों के वज़न की तरह अपने-आप एक मन बन जाता है।',
          '(A) सही है, पर (R) गलत है क्योंकि William James consciousness को पूरी तरह नकारने वाले सख्त Behaviorist थे।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) को समझाता है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Goff candidly dedicates half of his 2017 chapter to the **Combination Problem** (`especially Subject-Summing`), explaining why bottom-up pooling of mini-perspectives fails to mimic arithmetic weight-addition—driving modern panpsychists toward **phenomenal bonding** or top-down **Cosmopsychism**!',
        teachingTakeaway:
          '**Brick weights add cleanly (`1 kg + 1 kg = 2 kg`); *Subjects* don’t (`100 tiny minds ≠ 1 unified Ego`!)** → **Subject-Summing Combination Problem**.',
        explanationHi:
          'Goff खुद **Combination Problem** (खासकर **Subject-Summing**) को अपनी मुख्य चुनौती मानते हैं। ईंटों का वज़न तो जुड़कर कुल वज़न बन जाता है, पर सौ छोटे-छोटे मन अपने-आप जुड़कर एक ’मैं’ नहीं बनाते—इसलिए आजकल कई panpsychists ऊपर से नीचे वाले **Cosmopsychism** की ओर मुड़ रहे हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Weight-Addition Fallacy',
            whyTempting:
              'Intuitive physical aggregation model.',
            refutation:
              'William James famously proved 100 soldiers standing shoulder-to-shoulder don’t create a 101st private experiential mind!',
          },
          1: {
            trapName: 'Thinker Misattribution',
            whyTempting:
              'Random confusion.',
            refutation:
              'William James’s *Principles of Psychology* articulated the classic **"mind-dust" combination objection** against panpsychism.',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) summarize Goff (2017) cleanly.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Churchland (2007) Evolution & Panpsychism Contrast',
        sourceAnchor: 'Churchland (2007); Goff (2017)',
        stem: 'Consider these three evaluations comparing **Churchland (2007)** and **Goff (2017)**:\n(I) By 2007, Paul Churchland points to real **computational neural-network modeling** (`vector spaces and distributed synaptic representations`) as active empirical support replacing Fodorian sentential *"belief-boxes."* \n(II) Both Churchland and Goff challenge standard **Non-Reductive Physicalism**, albeit from opposite poles—Churchland pushing *down* into pure neurobiology (`elimination`) while Goff embeds *experience* directly inside fundamental physics (`panpsychism`).\n(III) Philip Goff argues brute, unexplainable emergence of redness out of totally insentient billiard-ball atoms is far more intelligible than Russellian Panpsychism.\nWhich statements are accurate?',
        stemHi: '**Churchland (2007)** और **Goff (2017)** की तुलना करने वाले इन तीन कथनों को परखिए:\n(I) 2007 तक Paul Churchland असली **computational neural-network modeling** (*vector spaces और distributed synaptic representations*) को Fodor के वाक्यात्मक *’belief-boxes’* की जगह लेने वाले ठोस सबूत के रूप में पेश करते हैं।\n(II) Churchland और Goff दोनों ही आम **Non-Reductive Physicalism** को चुनौती देते हैं, बस उल्टे सिरों से—Churchland नीचे शुद्ध neurobiology की तरफ (*elimination*) जाते हैं जबकि Goff अनुभव को सीधे बुनियादी physics में (*panpsychism*) रखते हैं।\n(III) Philip Goff का तर्क है कि बिल्कुल बेजान बिलियर्ड-बॉल जैसे atoms से बिना किसी कारण के लाल रंग का अनुभव फूट पड़ना (*brute emergence*) Russellian Panpsychism से कहीं ज़्यादा समझ में आता है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (II) only',
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 0,
        correctExplanation:
          '(I) and (II) capture both thinkers’ 2007/2017 positions and their deeper architectural kinship (`rejecting non-reductive physicalist middle-ground`). (III) is **completely backwards**: Goff champions Panpsychism specifically because **brute emergence ("magic poof of consciousness from non-conscious matter") is unintelligible**!',
        teachingTakeaway:
          'Goff rejects **Brute Emergence** precisely because *"you can’t squeeze experience out of pure math-zeros!"*',
        explanationHi:
          '(I) और (II) दोनों दार्शनिकों के 2007/2017 के रुख और Non-Reductive Physicalism के खिलाफ उनकी गहरी समानता को सही दिखाते हैं। (III) बिल्कुल उल्टा है क्योंकि Goff Panpsychism का समर्थन इसी वजह से करते हैं कि बेजान गणितीय कणों से अचानक **brute emergence** होना समझ से बाहर है।',
        distractorAnalysis: {
          1: {
            trapName: 'Partial Omission',
            whyTempting:
              'Drops the dialectical bridge between Unit 3’s two thinkers.',
            refutation:
              '(II) highlights cleanly why *both* thinkers break with Unit 2’s non-reductive orthodoxy.',
          },
          2: {
            trapName: 'Anti-Brute-Emergence Flip',
            whyTempting:
              'Mentions *"brute emergence"* literally.',
            refutation:
              'Goff attacks *emergentism’s brute jump* fiercely on pp. 110–113!',
          },
          3: {
            trapName: 'All-True Distractor',
            whyTempting:
              'Missed (III)’s upside-down framing.',
            refutation:
              '(III) states the exact opposite of Goff’s anti-emergentist case.',
          },
        },
      },

      // --- UNIT 4 MCQs ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Gerald Vision (2017): Weak vs. Strong Emergentism',
        sourceAnchor: 'Gerald Vision, "Emergentism" (Blackwell Companion to Consciousness, 2017)',
        stem: 'According to **Gerald Vision (2017)**, what separates **Strong (Ontological) Emergence** from benign **Weak (Epistemic) Emergence** (*such as H₂O liquidity or bird flocks*)?',
        stemHi: '**Gerald Vision (2017)** के अनुसार, **Strong (Ontological) Emergence** और साधारण **Weak (Epistemic) Emergence** (*जैसे पानी की liquidity या पक्षियों के झुंड*) में क्या फर्क है?',
        options: [
          'Weak Emergence claims conscious minds hover wholly detached from biological brains without neuro-substrates.',
          'Strong Emergence means purely psychological metaphors inside literary novels devoid of causal claims.',
          'Weak Emergence denies physical laws apply to molecules, whereas Strong Emergence derives pain effortlessly from electron equations.',
          '**Strong Emergence** asserts that complex wholes produce **ontologically novel properties** that are **non-deducible *even in principle* from ideal micro-physics** AND exercise irreducible **downward causation** upon micro-parts—unlike **Weak Emergence**, which remains deducible in principle from lower physics.',
        ],
        optionsHi: [
          'Weak Emergence दावा करता है कि conscious मन बिना किसी दिमाग़ के पूरी तरह हवा में तैरता रहता है।',
          'Strong Emergence का मतलब सिर्फ साहित्यिक उपन्यासों में इस्तेमाल होने वाले मनोवैज्ञानिक रूपक हैं।',
          'Weak Emergence molecules पर physics के नियम नकारता है, जबकि Strong Emergence electron के समीकरणों से दर्द निकाल लेता है।',
          '**Strong Emergence** मानता है कि जटिल समूहों में ऐसे **ontologically novel गुण** आते हैं जो **ideal micro-physics से सिद्धांत में भी deducible नहीं होते** और वे निचले कणों पर **downward causation** डालते हैं—जबकि **Weak Emergence** सिद्धांत में निचली physics से निकल सकता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Vision (2017) stresses that benign macro-patterns (`H₂O liquidity, traffic jams`) are **Weakly Emergent** (*surprising yet wholly derivable in principle from complete particle laws*). **Strong Emergence** makes the bold ontological leap: novel macro-properties cannot even ideally be derived bottom-up, introducing irreducible **trans-ordinal laws and downward causation**!',
        teachingTakeaway:
          '**Weak Emergence** (`complex yet bottom-up deducible`) vs. **Strong Emergence** (`non-deducible even ideally` + **downward causation**).',
        explanationHi:
          'Vision (2017) साफ फर्क करते हैं कि पानी का तरल होना या ट्रैफिक जाम **Weakly Emergent** है—देखने में नया लगता है पर नीचे के कणों के नियमों से निकाला जा सकता है। **Strong Emergence** बड़ी शर्त रखता है: नए गुण नीचे से निकाले ही न जा सकें और वे कणों पर ऊपर से नीचे असर (**downward causation**) भी डालें।',
        distractorAnalysis: {
          0: {
            trapName: 'Substrate-Detachment Error',
            whyTempting:
              'Sounds like Substance Dualism.',
            refutation:
              'All forms of Emergence (**Weak and Strong**) hold consciousness depends **synchronically on complex material brains**!',
          },
          1: {
            trapName: 'Literary Trivialization',
            whyTempting:
              'Distractor.',
            refutation:
              'Vision addresses hard metaphysics of science (`Broad, Kim, Chalmers`).',
          },
          2: {
            trapName: 'Exact Polarity Swap',
            whyTempting:
              'Swapped deducible vs. non-deducible.',
            refutation:
              'Weak Emergence **keeps** ideal physical deducibility; Strong Emergence **denies** it!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'John Searle (2007): Biological Naturalism & Subjectivity Split',
        sourceAnchor: 'John R. Searle, "Dualism Revisited" (Journal of Physiology 2007, pp. 169–178)',
        stem: 'In *"Dualism Revisited"* (2007), how does **John Searle’s Biological Naturalism** reconcile **first-person consciousness** with scientific **neurobiology**?',
        stemHi: '*’Dualism Revisited’* (2007) में **John Searle का Biological Naturalism** **first-person consciousness** और वैज्ञानिक **neurobiology** के बीच तालमेल कैसे बिठाता है?',
        options: [
          'He insists pain is a purely third-person illusion eliminated completely by behavioral observations.',
          'He rejects Descartes’s false *Mental ≠ Physical* dichotomy: distinguishing **ontological subjectivity** (`pain exists only as experienced by a subject`) from **epistemic objectivity** (`"X feels pain"` is an objective scientific fact!), concluding brains **causally generate and realize** consciousness (`like H₂O liquidity`)—allowing **causal reduction without ontological elimination**.',
          'He endorses Cartesian Substance Dualism, insisting an immaterial soul floats outside physics to steer muscles.',
          'He argues abstract silicon computer programs execute syntactic symbols cleanly to produce genuine consciousness (**Strong AI**).',
        ],
        optionsHi: [
          'वे ज़ोर देते हैं कि दर्द सिर्फ एक third-person भ्रम है जिसे बाहरी व्यवहार देखकर पूरी तरह खत्म किया जा सकता है।',
          'वे Descartes के गलत *Mental ≠ Physical* बँटवारे को नकारते हैं: **ontological subjectivity** (*दर्द सिर्फ अनुभव करने वाले के लिए ही होता है*) और **epistemic objectivity** (*’X को दर्द हो रहा है’ एक पक्का वैज्ञानिक तथ्य है!*) में फर्क करते हुए कहते हैं कि दिमाग़ consciousness को **causally पैदा और realize** करता है (*जैसे H₂O liquidity*)—यानी **ontological elimination के बिना causal reduction**।',
          'वे Cartesian Substance Dualism मान लेते हैं कि एक immaterial soul physics के बाहर से मांसपेशियाँ चलाती है।',
          'वे तर्क देते हैं कि केवल syntactic symbols चलाने वाले silicon computer programs भी असली consciousness पैदा कर लेते हैं (**Strong AI**).',
        ],
        correctIndex: 1,
        correctExplanation:
          'Searle (2007) attacks **both** Cartesians (`mind ≠ physical biology`) and Computational Materialists (`deny qualia so physics wins!`). By separating **Ontological Subjectivity** (`1st-person existence`) from **Epistemic Objectivity** (`scientifically verifiable fact`), consciousness enters unified biology naturally (**caused by neurons, realized in brains**)!',
        teachingTakeaway:
          'Searle 2007: **Consciousness = Higher-Level Biological Feature** (`caused by neurons`). Keep **Ontological 1st-Person Subjectivity** + **Epistemic Scientific Objectivity**!',
        explanationHi:
          'Searle (2007) दोनों पक्षों—Cartesians और Computational Materialists—की एक ही साझा गलती पकड़ते हैं। **Ontological subjectivity** (अंदरूनी अस्तित्व) होने के बावजूद consciousness पर **epistemically objective** विज्ञान हो सकता है, और यह brain के neurons से ही पैदा होती है—हालाँकि बिना जीवविज्ञान के कोरे silicon में नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Eliminativist Misattribution',
            whyTempting:
              'That’s Churchland/Dennett!',
            refutation:
              'Searle attacks behaviorists and eliminativists fiercely inside `"Dualism Revisited"` for absurdly denying felt consciousness!',
          },
          2: {
            trapName: 'Dualist Title Trap',
            whyTempting:
              'Sees *"Dualism"* in the essay title!',
            refutation:
              'Searle revisits dualism strictly to **diagnose and transcend** the shared Cartesian mistake poisoning *both* Dualism and Materialism!',
          },
          3: {
            trapName: 'Chinese-Room Adversary View',
            whyTempting:
              'Functionalism / Strong AI.',
            refutation:
              'John Searle famously coined the **Chinese Room** specifically to **refute** Strong AI computationalism (`syntax ≠ biological consciousness`)!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Valia Allori (2021): Quantum Mechanics & Consciousness',
        sourceAnchor: 'Valia Allori, "Contemporary Echoes of the World Soul" (Wilberding 2021)',
        stem: 'How does physicist-philosopher **Valia Allori (2021)** evaluate theories claiming **human consciousness collapses quantum wavefunctions** (`Wigner`) or relies on **quantum indeterminacy** inside brains?',
        stemHi: 'भौतिकशास्त्री-दार्शनिक **Valia Allori (2021)** उन सिद्धांतों का मूल्यांकन कैसे करती हैं जो कहते हैं कि **इंसानी consciousness quantum wavefunctions को collapse करती है** (`Wigner`) या दिमाग़ में **quantum indeterminacy** पर टिकी है?',
        options: [
          'She proves standard classical physics is wholly obsolete because every human desire collapses electrons telekinetically.',
          'She endorses Wigner’s mind-collapse theory unconditionally as proved experimental fact.',
          'While exploring historical resonances with holistic *World Soul* ideas (`e.g. Bohmian non-locality`), she underscores that **observer-free quantum theories (`GRW spontaneous collapse`, `Bohmian Mechanics`, `Many-Worlds`) solve the Measurement Problem completely without minds**—and quantum indeterminism fails to bridge the **Explanatory Gap** for qualia.',
          'She proves all living cells remain forever completely devoid of classical thermal noise (**zero decoherence**).',
        ],
        optionsHi: [
          'वे साबित करती हैं कि पूरी classical physics बेकार हो चुकी है क्योंकि हर इंसान की इच्छा से electrons telekinetically collapse होते हैं।',
          'वे Wigner की mind-collapse theory को एक साबित हो चुके प्रयोगात्मक सच के रूप में बिना शर्त मान लेती हैं।',
          'वे *World Soul* जैसे विचारों से ढाँचागत समानता (*जैसे Bohmian non-locality*) देखते हुए भी स्पष्ट करती हैं कि **observer-free quantum theories (`GRW spontaneous collapse`, `Bohmian Mechanics`, `Many-Worlds`) बिना मन के ही Measurement Problem सुलझा लेती हैं**—और quantum indeterminism qualia का **Explanatory Gap** नहीं भरता।',
          'वे साबित करती हैं कि सभी जीवित कोशिकाओं में कभी कोई classical thermal noise (**decoherence**) नहीं होता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Allori (2021) separates **serious realist quantum foundations** (`GRW / Bohmian pilot-wave / Everett`) from speculative mind-causes-collapse leaps (`Wigner`): since physics already possesses rigorous **observer-independent** solutions to measurement—and warm mammalian brains suffer rapid thermal **decoherence** (`Tegmark`)—invoking quantum randomness neither solves consciousness nor proves mind causes collapse!',
        teachingTakeaway:
          '**Allori 2021**: **GRW / Bohm** solve quantum measurement *without observers*; quantum indeterminism ≠ subjective **qualia**!',
        explanationHi:
          'Allori (2021) गंभीर quantum foundations (`GRW / Bohm / Everett`) को Wigner जैसी अटकलों से अलग रखती हैं। जब बिना किसी conscious observer के ही quantum measurement की समस्या सुलझ जाती है और quantum randomness से **qualia** (’लाल कैसा लगता है’) समझ नहीं आता, तो consciousness के लिए quantum collapse मानने की कोई वैज्ञानिक ज़रूरत नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Pop-Quantum Mysticism',
            whyTempting:
              'New-Age misuse of Copenhagen physics.',
            refutation:
              'Allori applies strict *philosophy of physics* discipline expressly against ungrounded telekinetic observer myths.',
          },
          1: {
            trapName: 'Selective Reading Error',
            whyTempting:
              'Allori surveys Wigner carefully in the chapter!',
            refutation:
              'She surveys Wigner & Penrose *critically* to show why observer-independent interpretations eliminate Wigner’s alleged need for non-physical minds.',
          },
          3: {
            trapName: 'Thermal Noise Inversion',
            whyTempting:
              'Tegmark’s decoherence critique!',
            refutation:
              'Warm wet biological brains trigger *ultra-fast* thermal **decoherence**, posing massive hurdles to coherent quantum computation.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Emergentism vs. Physical Closure Tension (Vision 2017 & Kim)',
        sourceAnchor: 'Gerald Vision (2017); Jaegwon Kim (2000)',
        stem: '**Assertion (A):** Critics charge **Strong Emergentism** with facing a severe **Downward Causation Dilemma** right alongside Jaegwon Kim’s Causal Exclusion Problem.\n**Reason (R):** If a strongly emergent mental state causes a physical bodily change *without altering micro-physics*, it seems causally redundant (`excluded by Physical Closure`); yet if it *does* override bottom-up electron trajectories (`downward causation`), Strong Emergentism breaks physics’ micro-closure—looking structurally indistinguishable from **Interactionist Property Dualism**!',
        stemHi: '**Assertion (A):** आलोचक **Strong Emergentism** पर आरोप लगाते हैं कि Jaegwon Kim के Causal Exclusion Problem की तरह ही उसके सामने भी एक गंभीर **Downward Causation Dilemma** है।\n**Reason (R):** अगर कोई strongly emergent mental state बिना micro-physics बदले शरीर में बदलाव लाती है तो वह बेकार लगती है (*Physical Closure से बाहर*); और अगर वह नीचे से चलने वाले electrons की गति को सचमुच बदलती है (*downward causation*), तो वह physics के micro-closure को तोड़कर **Interactionist Property Dualism** जैसी ही दिखने लगती है!',
        options: [
          'Both (A) and (R) are true, and (R) provides the exact structural dilemma.',
          '(A) is false, because downward causation works effortlessly without ever colliding with micro-physical conservation laws.',
          '(A) is true, but (R) is false because Strong Emergentism claims mental states are completely deducible from isolated neurons.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक dilemma को सामने रखता है।',
          '(A) गलत है, क्योंकि downward causation कभी भी micro-physical conservation नियमों से टकराए बिना आराम से काम करता है।',
          '(A) सही है, पर (R) गलत है क्योंकि Strong Emergentism मानता है कि mental states अकेले neurons से पूरी तरह deducible हैं।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Vision (2017) candidly confronts **Downward Causation** as Strong Emergentism’s toughest battlefield: how do emergent wholes alter parts (`macro → micro`) without either collapsing into Kimian redundancy (`macro already fixed by micro`) or snapping basic micro-physical closure like dualist forces?',
        teachingTakeaway:
          '**Strong Emergence + Downward Causation** walks a razor edge between **Kim’s Exclusion** and **breaking micro-physical closure**!',
        explanationHi:
          'Vision (2017) खुद **Downward Causation** को Strong Emergentism की सबसे कठिन कसौटी मानते हैं। यह सिद्धांत एक पतली धार पर चलता है: या तो नीचे की physics पूरी है (तो ऊपर वाला मन फालतू है), या मन नीचे की physics को मोड़ता है (तो Physical Causal Closure टूटता है)।',
        distractorAnalysis: {
          1: {
            trapName: 'Wishful Non-Collision',
            whyTempting:
              'Takes holistic metaphors for granted.',
            refutation:
              'Precisely explaining *how* macro-causes move lower electrons *without violating micro-physics laws* is Vision & Broad’s exact hard puzzle!',
          },
          2: {
            trapName: 'Weak/Strong Flip',
            whyTempting:
              'Reversed the definition!',
            refutation:
              'Bottom-up deducibility defines **Weak**—not Strong—Emergence!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) summarize contemporary philosophy of emergence cleanly.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Unit 4 Synthesis: Vision, Searle & Allori',
        sourceAnchor: 'Vision (2017); Searle (2007); Allori (2021)',
        stem: 'Check these three claims spanning Unit 4 (*Emergentism & Approaches to Consciousness*):\n(I) **John Searle** endorses **Causal Reduction** (*brain biology generates conscious experience*) while rejecting **Ontological Reduction** (*we cannot erase first-person felt subjectivity into third-person anatomy*).\n(II) **Weak Emergence** (*e.g.*, liquid wetness of H₂O) surprises observers perceptually yet remains **explainable/deducible in principle** from micro-level interactions.\n(III) **Searle (2007)** warmly celebrates **Functionalism and Strong AI** as proving silicon microchips experience real biological pain identically to mammalian neurons.\nWhich statements are accurate?',
        stemHi: 'Unit 4 (*Emergentism & Approaches to Consciousness*) से जुड़े इन तीन दावों को जाँचिए:\n(I) **John Searle** **Causal Reduction** (*brain biology conscious अनुभव पैदा करती है*) को मानते हैं, पर **Ontological Reduction** (*first-person अनुभव को खत्म करके सिर्फ third-person anatomy बना देना*) को नहीं मानते।\n(II) **Weak Emergence** (*जैसे*, H₂O का गीलापन/तरलता) देखने में नया लगने के बावजूद सिद्धांत में micro-level क्रियाओं से **समझाया/निकाला जा सकता है**।\n(III) **Searle (2007)** **Functionalism और Strong AI** की खूब तारीफ करते हुए कहते हैं कि silicon microchips बिल्कुल mammals के neurons की तरह असली biological दर्द महसूस करते हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) state Searle’s Biological Naturalism and Vision’s Weak Emergence accurately. (III) is **totally false**: Searle’s entire career—and *"Dualism Revisited"* (2007)—explicitly **condemns Strong AI / Functionalism** for ignoring the **specific biological neurochemistry** that causes real subjectivity (`unlike empty syntactic chip-shuffling`)!',
        teachingTakeaway:
          'Searle = **Biological Causal Naturalism**, **NEVER Strong-AI Functionalism**!',
        explanationHi:
          '(I) और (II) Searle के Biological Naturalism और Vision के Weak Emergence को सटीक बताते हैं। (III) पूरी तरह गलत है क्योंकि Searle अपने पूरे लेखन—और *’Dualism Revisited’* (2007)—में **Strong AI / Functionalism** का कड़ा विरोध करते हैं कि कोरा syntax असली जीववैज्ञानिक अनुभव नहीं बना सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Selection',
            whyTempting:
              'Ignored Vision’s clear distinction.',
            refutation:
              '(II) gives the exact definition of Weak Emergence.',
          },
          1: {
            trapName: 'Searle–Putnam Swap',
            whyTempting:
              'Confuses Searle’s *Biological Naturalism* with Putnam’s *Functionalism*!',
            refutation:
              'Searle (`Chinese Room` & `2007`) is Functionalism’s fiercest naturalistic opponent!',
          },
          2: {
            trapName: 'All-True Distractor',
            whyTempting:
              'Missed (III)’s reversal of Searle.',
            refutation:
              '(III) attributes to Searle the exact computational thesis he repudiates.',
          },
        },
      },
    ],

    // =========================================================================
    // 4 MATCHING COLUMN SETS (1 PER UNIT · 5 PLAIN-TEXT PAIRS EACH)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Match: Dualism, Physicalism & Functionalism',
        instruction:
          'Match each concept from Robinson (2023), Elpidorou (2018), and Fodor (1981) in List I with its exact analysis in List II.',
        instructionHi:
          'List I में दिए गए Robinson (2023), Elpidorou (2018), और Fodor (1981) के विचारों को List II में उनके सटीक अर्थ से मिलाइए।',
        columnAHeader: 'Concept / Dilemma',
        columnBHeader: 'Analytical Characterization',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Substance Dualism vs. Property Dualism',
            right: 'Two distinct entity-substances versus one physical brain bearing irreducible qualia',
            rationale:
              'Robinson separates Cartesian soul/body dualism from naturalistic anti-physicalist property dualism.',
            rationaleHi:
              'Robinson स्पष्ट करते हैं कि Substance Dualism दो अलग चीजें (soul + body) मानता है, जबकि Property Dualism एक ही physical brain में दो तरह के गुण (physical + qualia) मानता है।',
          },
          {
            id: 'u1_m1_p2',
            left: 'Hempel’s Dilemma (Elpidorou 2018)',
            right: 'Current incomplete physics seems false while ideal future physics turns empty',
            rationale:
              'Often mitigated via *Via Negativa* constraining physicality to exclude fundamental mentality.',
            rationaleHi:
              'Elpidorou दिखाते हैं कि Hempel’s Dilemma आज की अधूरी physics और भविष्य की अनजान physics के बीच फँसती है, जिससे बचने को अक्सर Via Negativa अपनाया जाता है।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Global Supervenience Limits',
            right: 'Modal covariation without asymmetric grounding leaving dualist laws possible',
            rationale:
              'Explains why contemporary Physicalism supplements supervenience with asymmetric grounding or realization.',
            rationaleHi:
              'सिर्फ साथ-साथ बदलना (Supervenience) असल grounding नहीं बताता और उसमें dualist laws भी फिट हो सकते हैं, इसलिए आधुनिक Physicalism asymmetric dependence जोड़ता है।',
          },
          {
            id: 'u1_m1_p4',
            left: 'Belief–Desire Holism (Fodor 1981)',
            right: 'Refutation of Behaviorism showing behavior depends on endless interacting attitudes',
            rationale:
              'Believing rain predicts carrying umbrellas only alongside specific desires against getting soaked.',
            rationaleHi:
              'Fodor के अनुसार बारिश का विश्वास तब तक छाता नहीं उठवाता जब तक साथ में भीगने से बचने की इच्छा न हो, इसलिए Behaviorism की परिभाषा टूट जाती है।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Token Physicalism (Functionalist)',
            right: 'Each individual mental event is physically instantiated despite hardware diversity',
            rationale:
              'Lets Functionalists stay physicalists per event without endorsing neuro-chauvinist Type-Identity.',
            rationaleHi:
              'Token Physicalism Functionalists को आज़ादी देता है कि अलग-अलग hardware के बावजूद हर अकेली mental घटना को physical माना जा सके।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2 Match: Putnam & Jaegwon Kim on Mental Causation',
        instruction:
          'Match each argument from Hilary Putnam and Jaegwon Kim (2000) in List I with its philosophical verdict in List II.',
        instructionHi:
          'List I में दिए गए Hilary Putnam और Jaegwon Kim (2000) के तर्कों को List II में उनके सटीक दार्शनिक नतीजे से मिलाइए।',
        columnAHeader: 'Argument / Principle',
        columnBHeader: 'Metaphysical Consequence',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Super-Spartans & Polio Analogy',
            right: 'Separates internal pain states from overt wincing or motor dispositions',
            rationale:
              'Putnam refutes Logical Behaviorism cleanly by distinguishing inner cause from outward symptom.',
            rationaleHi:
              'Putnam का Super-Spartans और Polio उदाहरण अंदरूनी pain state को बाहर कराहने या wincing की आदत से अलग करके Logical Behaviorism को गलत साबित करता है।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Multiple Realizability (Octopus Pain)',
            right: 'Refutes brain-chemistry type identity in favor of probabilistic automata roles',
            rationale:
              'Shows wholly distinct neuro-chemistries can execute identical aversive functional roles.',
            rationaleHi:
              'Octopus में बिना C-fibers के भी pain होना साबित करता है कि mental states दिमाग़ के एक खास रसायन नहीं बल्कि Functional roles हैं।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Causal Closure & Exclusion Principle',
            right: 'Physical base P suffices for physical effect P*, squeezing non-reduced M out',
            rationale:
              'Jaegwon Kim exposes Non-Reductive Physicalism’s drift into involuntary Epiphenomenalism.',
            rationaleHi:
              'Kim दिखाते हैं कि Physical Causal Closure के कारण `P` अकेले `P*` को पैदा करता है, जिससे बिना reduce हुए `M` बेअसर (Epiphenomenal) हो जाता है।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Kim’s Functional Local Reduction',
            right: 'Identifies cognitive mental states with species-specific neural realizers rescuing causation',
            rationale:
              'Saves cognitive beliefs’ causal efficacy while conceding raw phenomenal qualia stay resistant.',
            rationaleHi:
              'Kim की Functional Local Reduction हर प्रजाति में उसके स्थानीय neural realizer को पहचानकर cognitive विचारों की causal ताकत बचाती है, पर qualia कठिन बने रहते हैं।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Yablo’s Scarlet/Red Reply',
            right: 'Treats mental and neural states as non-competing determinable and determinate',
            rationale:
              'Defends Non-Reductive Physicalism against billiard-ball overdetermination charges.',
            rationaleHi:
              'Yablo कहते हैं कि जैसे scarlet रंग redness को कारण बनने से बाहर नहीं करता, वैसे ही neural base भी mental state से टकराता नहीं है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Eliminative Materialism & Panpsychism',
        instruction:
          'Match each position from Churchland (2007) and Goff (2017) in List I with its exact conceptual move in List II.',
        instructionHi:
          'List I में दिए गए Churchland (2007) और Goff (2017) के सिद्धांतों को List II में उनकी सटीक दार्शनिक भूमिका से मिलाइए।',
        columnAHeader: 'Concept / Critique',
        columnBHeader: 'Philosophical Role',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Folk Psychology as Phlogiston',
            right: 'Stagnant sentential theory slated for elimination by computational neuro-vectors',
            rationale:
              'Unlike smooth reduction (`Water = H₂O`), Folk Psychology fails explanatory tests completely.',
            rationaleHi:
              'Water = H₂O की तरह smooth reduction के बजाय Folk Psychology गहरे वैज्ञानिक अंतर के कारण phlogiston की तरह पूरी तरह हटाई (eliminate) जाएगी।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Anti-Vitalist Counter-Analogy',
            right: 'Rebuts claim that denying folk beliefs makes Eliminative Materialism self-refuting',
            rationale:
              'Exposes critic’s question-begging insistence that truth requires old vitalist or folk vocabulary.',
            rationaleHi:
              'Churchland Anti-Vitalist उदाहरण से दिखाते हैं कि पुराने ’belief’ शब्द के बिना EM का बचाव न कर पाने की बात कहना खुद question-begging है।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Galileo’s Error / Intrinsic Nature',
            right: 'Physics describes particle behavior externally while experience supplies intrinsic nature',
            rationale:
              'Russellian Panpsychism avoids Cartesian substance duality while avoiding brute micro-gaps.',
            rationaleHi:
              'Russellian Panpsychism मानता है कि physics कणों का बाहरी व्यवहार बताती है, जबकि उनकी अंदरूनी intrinsic nature अनुभव (experience) है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Subject-Summing Combination Problem',
            right: 'Difficulty explaining how tiny micro-subjects fuse into one unified macro-ego',
            rationale:
              'William James’s foundational objection motivating top-down Cosmopsychism or phenomenal bonding.',
            rationaleHi:
              'William James की Subject-Summing आपत्ति पूछती है कि छोटे-छोटे micro-subjects मिलकर एक बड़ा ’मैं’ कैसे बनते हैं, जिससे Cosmopsychism की चर्चा शुरू होती है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Rocks Are Not Conscious Thinkers',
            right: 'Clarifies inorganic aggregates lack macro-subjectivity despite micro-experiential bases',
            rationale:
              'Separates serious Goffian Panpsychism sharply from naive animist caricatures.',
            rationaleHi:
              'Goff स्पष्ट करते हैं कि चट्टानें या मेज़ खुद सोचने वाले macro-subjects नहीं हैं, बल्कि उनके बुनियादी कणों में micro-experiential आधार होता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Match: Emergence, Searle & Quantum Consciousness',
        instruction:
          'Match each framework from Vision (2017), Searle (2007), and Allori (2021) in List I with its exact claim in List II.',
        instructionHi:
          'List I में दिए गए Vision (2017), Searle (2007), और Allori (2021) के मॉडलों को List II में उनके सटीक दावे से मिलाइए।',
        columnAHeader: 'Framework / Problem',
        columnBHeader: 'Theoretical Position',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Weak vs. Strong Emergence (Vision)',
            right: 'Unexpected deducible wholes versus irreducible properties exerting downward causation',
            rationale:
              'Distinguishes fluid water liquidity cleanly from Broad’s non-deducible trans-ordinal laws.',
            rationaleHi:
              'Vision पानी की liquidity जैसी Weak Emergence (जो नीचे से निकल सके) को Broad के non-deducible और downward causation वाले Strong Emergence से अलग करते हैं।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Searle’s Biological Naturalism',
            right: 'Brain neurons cause and realize subjective consciousness like stomachs cause digestion',
            rationale:
              'Dissolves Cartesian dualism while rejecting silicon Functionalism and Eliminativism alike.',
            rationaleHi:
              'Searle का Biological Naturalism कहता है कि जैसे पेट पाचन पैदा करता है वैसे ही neurons consciousness पैदा करते हैं, इसलिए न Dualism सही है न Strong AI।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Causal vs. Ontological Reduction (Searle)',
            right: 'Neurons fully explain pain causally without erasing felt first-person reality',
            rationale:
              'Preserves epistemic objectivity in neuroscience alongside ontological subjectivity.',
            rationaleHi:
              'Searle के मुताबिक neurons दर्द को causally पूरी तरह समझाते हैं, पर फिर भी felt first-person अनुभव (ontological subjectivity) को मिटाया नहीं जा सकता।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Observer-Free QM (GRW & Bohm)',
            right: 'Solve the quantum measurement puzzle completely without invoking human consciousness',
            rationale:
              'Allori proves quantum mechanics does not scientifically require Wigner-style mental collapse.',
            rationaleHi:
              'Allori दिखाती हैं कि GRW और Bohmian mechanics बिना किसी इंसान के consciousness को लाए ही quantum measurement की पहेली सुलझा देते हैं।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Thermal Decoherence & Qualia Gap',
            right: 'Hurdles facing microtubule quantum models and mind-collapse consciousness theories',
            rationale:
              'Even quantum indeterminism fails to explain qualitative experience (`what red feels like`).',
            rationaleHi:
              'दिमाग़ की गर्मी से होने वाला thermal decoherence और qualia का explanatory gap बताते हैं कि quantum indeterminism भी ’लाल कैसा लगता है’ नहीं समझाता।',
          },
        ],
      },
    ],

    // =========================================================================
    // 8 WRITTEN Q&As (4 SHORT · 2 MEDIUM · 2 LONG — SPANNING ALL 4 UNITS)
    // =========================================================================
    writtenQAs: [
      // --- UNIT 1 ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Hempel’s Dilemma** in defining Physicalism (*Elpidorou 2018*), and clarify why bare **Mind–Body Supervenience** is insufficient by itself to establish Physicalism.',
        questionHi:
          'Physicalism को परिभाषित करने में **Hempel’s Dilemma** (*Elpidorou 2018*) को समझाइए, और साफ कीजिए कि सिर्फ **Mind–Body Supervenience** अकेले Physicalism को साबित करने के लिए काफी क्यों नहीं है।',
        keyTermsToInclude: [
          'Hempel’s Dilemma',
          'Current vs. Future ideal physics',
          'Via Negativa (no basic minds)',
          'Global Supervenience',
          'Asymmetric grounding / realization',
        ],
        answerOutline: [
          'State both horns of **Hempel’s Dilemma**: current physics (`false/incomplete`) vs. ideal future physics (`vacuous/trivial`).',
          'Summarize the **Via Negativa** rescue (`physical = non-mentally founded inorganic constituents`).',
          'Distinguish **modal covariation (`Supervenience`)** from **asymmetric dependence (`Grounding / Realization`)**—noting even Dualists can endorse supervenience.',
        ],
        modelAnswer:
          'In *"Introduction: The Character of Physicalism"* (*Topoi* 37, 2018), **Andreas Elpidorou** highlights **Hempel’s Dilemma** as the sharpest challenge facing any rigorous formulation of **"Everything is physical."** **Horn 1** anchors `"physical"` in **current physics**: yet since present-day physics still struggles with dark matter, quantum gravity, and measurement paradoxes, Physicalism turns out **almost certainly false**. **Horn 2** anchors `"physical"` in **completed ideal future physics**: yet if ideal physics three centuries hence discovers irreducible fundamental proto-experiential entities (`Panpsychism`), defining Physicalism as whatever ideal physics accepts renders Physicalism **vacuously true**! Physicalists answer mainly via **Via Negativa** (`constraining fundamental physics to exclude irreducibly mental/intentional building blocks`).\n\nSecond, Elpidorou explains why **minimal Global Supervenience** (*"no mental difference without a physical difference"*) is necessary yet **insufficient** to define Physicalism: supervenience states only *symmetric modal covariation*. Even **Leibnizian Parallelism** or **Property Dualism** with strict psychophysical bridge-laws guarantees mental states covary cleanly with brains! Genuine Physicalism must add **asymmetric metaphysical grounding or realization** (`the mental exists in virtue of the physical`).',
        simpleAnswerHi:
          '**Hempel’s Dilemma** पूछती है कि ’सब कुछ physical है’ में ’physical’ से क्या मतलब है। पहले हिस्से (**Horn 1**) में अगर आज की physics लें, तो वह अधूरी होने से गलत साबित होगी; दूसरे हिस्से (**Horn 2**) में अगर भविष्य की ideal physics लें, तो क्या पता उसमें कोई mental चीज़ शामिल हो, जिससे दावा खाली (**vacuous**) हो जाएगा। इसका बचाव अक्सर **Via Negativa** (’कोई बुनियादी mental तत्व नहीं’) से किया जाता है। आगे, **Mind–Body Supervenience** (’बिना physical बदलाव के कोई mental बदलाव नहीं’) सिर्फ साथ-साथ बदलने (**covariation**) को बताती है—पर यह नहीं बताती कि mental, physical पर असल में निर्भर (**grounding**) है; इसीलिए Dualists भी brute bridge laws मानकर Supervenience स्वीकार कर सकते हैं।',
        examinerNote:
          'Reward sharp precision on both horns of Hempel’s Dilemma and explicitly noting *why* brute dualist bridge laws satisfy Supervenience too.',
        sourceAnchor: 'Andreas Elpidorou, "Introduction: The Character of Physicalism" (Topoi 37, 2018)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Trace the twentieth-century shift described by **Jerry Fodor (1981)** and **Howard Robinson (2023)**—from **Cartesian Dualism** through **Logical Behaviorism** and **Type-Identity Physicalism** to **Functionalism**—evaluating each stage’s primary achievement and core vulnerability.',
        questionHi:
          '**Jerry Fodor (1981)** और **Howard Robinson (2023)** के आधार पर बीसवीं सदी के बदलाव को समझाइए—**Cartesian Dualism** से **Logical Behaviorism** और **Type-Identity Physicalism** होते हुए **Functionalism** तक—और हर चरण की मुख्य उपलब्धि व कमज़ोरी बताइए।',
        keyTermsToInclude: [
          'Substance vs. Property Dualism',
          'Belief–desire holism',
          'Type-Identity chauvinism',
          'Software/hardware Functionalism',
          'Qualia & Token Physicalism',
        ],
        answerOutline: [
          'Contrast **Dualisms** (*Robinson 2023*: Cartesian Substance interaction crisis + Property Dualism’s epiphenomenalist trap).',
          'Critique **Logical Behaviorism** (*Fodor 1981*: fails belief–desire holism + denies inner mental causation).',
          'Critique **Type-Identity Physicalism** (*neuro-chauvinism vs. multiple hardware realization*).',
          'Present **Functionalism** (*causal relational roles = software, embracing Token Physicalism*) while flagging **Qualia / Inverted Spectrum** limits.',
        ],
        modelAnswer:
          'Bringing together **Howard Robinson (2023)** and **Jerry Fodor’s** classic *"The Mind-Body Problem"* (*Scientific American* 1981) maps the systematic failure–and–refinement cycle driving modern philosophy of mind.\n\n**1. Dualisms and Their Causal Crisis (Robinson 2023):** **Cartesian Substance Dualism** separates spatial physical bodies (*res extensa*) from unextended thinking souls (*res cogitans*), immediately collapsing into Princess Elisabeth’s puzzle: *how can non-spatial thoughts nudge physical brain molecules without violating conservation of momentum?* Modern **Property Dualism** rejects immaterial ghost-substances yet asserts physical brains bear **irreducibly non-physical qualia** (`defended via Mary’s Room and Conceivability Zombies`)—typically falling into **Epiphenomenalism**, where felt pain causes zero bodily muscle movement!\n\n**2. Logical Behaviorism & Its Holistic Collapse (Fodor 1981):** Seeking a purely physical science without dualist ghosts, Behaviorists translated mental words (`"John believes it is raining"`) directly into outer bodily dispositions (`"John opens an umbrella"`). Fodor pinpoints **two fatal flaws**: *(i) Causal Denial* (everyday intuition insists inner beliefs **cause** behavior, rather than *being* behavior); and *(ii) Belief–Desire Holism* (*John skips his umbrella if he **desires** to dance in rain—you cannot eliminate mental terms without smuggling infinitely many background desires and beliefs right back in!*).\n\n**3. Mind–Brain Type-Identity & Its Neuro-Chauvinism:** Next, Place and Smart equated mental *types* strictly with neuro-chemical brain *types* (`Pain = C-fiber stimulation`), solving causation cleanly at the cost of fatal **biological chauvinism**—barring alien silicon AI or intelligent octopuses from feeling pain without human mammalian chemistry.\n\n**4. Functionalism’s Software Revolution & The Qualia Frontier:** Fodor’s **Functionalism** defines every mental type strictly by **its causal network relating `(a)` sensory inputs, `(b)` interacting internal states, and `(c)` motor outputs**. Like **computer software** executing identical chess moves across silicon chips or brass wheels, Functionalism preserves **genuine inner causation** AND honors **Token Physicalism** (`every real instance is physically realized`) across alien species! Yet even Fodor confesses Functionalism’s sharp open boundary: **Qualia** (`Inverted Spectrum / China Brain`), where two systems match functionally while differing radically—or lacking completely—in raw felt inner experience.',
        simpleAnswerHi:
          '**Robinson (2023)** के अनुसार **Cartesian Substance Dualism** (immaterial soul + material body) आपसी तालमेल (**Elisabeth interaction problem**) में फँसती है, और **Property Dualism** एक brain मानकर भी **qualia** के कारण **Epiphenomenalism** के खतरे में रहती है। इसके बाद **Logical Behaviorism** ने अंदरूनी भूत हटाकर व्यवहार पर ध्यान दिया, पर **Fodor (1981)** दिखाते हैं कि **belief–desire holism** के कारण कोई एक belief अकेले एक व्यवहार तय नहीं करती। फिर **Type-Identity Physicalism** ने मन को दिमाग़ के रसायन से जोड़ा, पर **Multiple Realizability** से वह neuro-chauvinism साबित हुई। आखिर में **Functionalism** ने मानसिक अवस्थाओं को software जैसे causal roles मानकर **Token Physicalism** के साथ तालमेल बिठाया—पर **qualia** और **China Brain** जैसी आपत्तियाँ उसकी सबसे बड़ी चुनौती बनी रहीं।',
        examinerNote:
          'Top answers cleanly anchor each move (`Elisabeth interaction → Behaviorist holism → Identity chauvinism → Functionalist software vs. Qualia`) using Robinson (2023) and Fodor (1981).',
        sourceAnchor: 'Howard Robinson (SEP 2023); Jerry A. Fodor (Scientific American 1981)',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Contrast **Hilary Putnam’s** **Super-Spartans** argument (*"Brains and Behavior"*) with his **Multiple Realizability** argument (*"The Nature of Mental States"*), identifying the exact target refuted by each.',
        questionHi:
          '**Hilary Putnam** के **Super-Spartans** तर्क (*’Brains and Behavior’*) और **Multiple Realizability** तर्क (*’The Nature of Mental States’*) के बीच अंतर स्पष्ट कीजिए, और बताइए कि प्रत्येक किस सिद्धांत को गलत साबित करता है।',
        keyTermsToInclude: [
          'Super-Spartans',
          'Polio symptom analogy',
          'Logical Behaviorism',
          'Multiple Realizability (Octopus)',
          'Mind–Brain Type-Identity',
        ],
        answerOutline: [
          'Target 1 (**Logical Behaviorism**): **Super-Spartans** & Polio virus analogy proving pain is an *inner causal state*, NOT outward wincing behavior or dispositions.',
          'Target 2 (**Type-Identity Physicalism**): **Multiple Realizability** (*octopuses, reptiles, Martians*) refuting `Pain = mammalian C-fibers`.',
          'Consequence: Putnam’s positive replacement—**Probabilistic Automaton Functionalism**.',
        ],
        modelAnswer:
          'In two landmark essays from DU DSE 2 Unit 2, **Hilary Putnam** dismantles two successive reductionist theories of mind:\n\n**1. Refuting Logical Behaviorism (*"Brains and Behavior"*):** Against Behaviorists claiming `"pain"` means nothing beyond behavioral groans or wincing dispositions, Putnam constructs **Super-Spartans**—stoic citizens who feel intense inner burning pain yet exhibit zero outward flinching (*and surgically motor-severed Super-Super-Spartans lacking even facial wincing dispositions*). Using his **Polio-virus analogy**, Putnam proves pain is the **inner causal condition** producing symptoms (`when uninhibited`), NEVER identical to outward symptoms themselves.\n\n**2. Refuting Mind–Brain Type-Identity (*"The Nature of Mental States"*):** Turning against materialists who replaced Behaviorism with `Pain = C-fiber stimulation`, Putnam unveils **Multiple Realizability**: an octopus, reptile, or silicon robot can feel pain and execute aversive learning without possessing mammalian C-fibers! Thus universal mental types cannot equal single mammalian brain chemicals—launching **Probabilistic Automaton Functionalism**, defining mind strictly via hardware-independent causal functional roles.',
        simpleAnswerHi:
          'दोनों तर्क अलग-अलग reductionist सिद्धांतों पर हमला करते हैं। पहला, **Super-Spartans** और **Polio-virus** की तुलना **Logical Behaviorism** को तोड़ती है: जैसे बिना बाहरी लक्षणों के भी शरीर में polio का वायरस हो सकता है, वैसे ही सुपर-स्पार्टन्स बिना कराहे या हिले भी असली दर्द महसूस करते हैं—यानी pain एक अंदरूनी causal state है, सिर्फ व्यवहार नहीं। दूसरा, **Multiple Realizability** **Mind–Brain Type-Identity Theory** (`Pain = C-fiber firing`) को तोड़ती है: octopus या अन्य जीव बिना C-fibers वाले अलग दिमाग़ के साथ भी दर्द महसूस करते हैं। इसलिए Putnam निष्कर्ष निकालते हैं कि मानसिक अवस्थाएँ किसी एक रसायन के बजाय **Probabilistic Automaton Functional States** हैं।',
        examinerNote:
          'Ensure both targets remain distinct: **Super-Spartans → Behaviorism**; **Multiple Realizability → Type-Identity**.',
        sourceAnchor: 'Hilary Putnam, "Brains and Behavior" (Chalmers #7) & "The Nature of Mental States" (#11)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Reconstruct and critically evaluate **Jaegwon Kim’s Supervenience / Causal Exclusion Argument** in *"The Many Problems of Mental Causation"* (*Mind in a Physical World*, 2000, pp. 28–56), assessing **Kim’s Functional Reduction**, **Local Reduction**, and **Yablo’s Determinable–Determinate** defense of Non-Reductive Physicalism.',
        questionHi:
          '*’The Many Problems of Mental Causation’* (*Mind in a Physical World*, 2000) में **Jaegwon Kim के Supervenience / Causal Exclusion Argument** का निर्माण और आलोचनात्मक मूल्यांकन कीजिए, जिसमें **Kim’s Functional Reduction**, **Local Reduction**, और **Yablo के Determinable–Determinate** बचाव की समीक्षा शामिल हो।',
        keyTermsToInclude: [
          'Non-Reductive Physicalism',
          'Supervenience (P → P* vs. M → M*)',
          'Physical Causal Closure',
          'Causal Exclusion Principle',
          'Epiphenomenalism threat',
          'Functional / Local Reduction vs. Qualia',
          'Yablo’s Scarlet/Red defense',
        ],
        answerOutline: [
          'Introduction: The post-Fodor/Putnam triumph of **Non-Reductive Physicalism** and Kim’s bombshell showing its unstable foundations.',
          'Exact 4-Stage Reconstruction of **Kim’s Exclusion Argument** (`M → M*` requires `M → P*`; `P` causes `P*` via Closure; **Exclusion Axiom** kicks `M ≠ P` into **Epiphenomenalism**).',
          'Kim’s Solution (**Functional Reduction & Species-Specific/Local Reduction**, *Mind in a Physical World* Ch. 4): how intentional beliefs escape exclusion while **raw Qualia** remain a stubborn irreducible remainder (*"Physicalism, or Something Near Enough"*).',
          'Critical Counter-Arguments: **Stephen Yablo’s** *Determinate vs. Determinable* (`scarlet vs. redness`), **Woodward’s Interventionist difference-making**, and why Kim counters against non-reductive shortcuts.',
        ],
        modelAnswer:
          '**1. The Crisis Inside Orthodoxy:** By 1990, **Non-Reductive Physicalism**—forged by Putnam’s Multiple Realizability and Donald Davidson—ruled philosophy of mind as a tempting "best of both worlds": rejecting spooky Cartesian dualism (**Physicalism via Mind–Body Supervenience**), while preserving autonomy for mental psychology (**Mental types ≠ Brain types**). In *"The Many Problems of Mental Causation"* (*Mind in a Physical World*, 2000, pp. 28–56), **Jaegwon Kim** demonstrates ruthlessly that Non-Reductive Physicalism cannot survive **its own commitment to mental causation**—collapsing straight into **Epiphenomenalism** unless it accepts **Functional Reduction**.\n\n**2. Step-by-Step Reconstruction of Kim’s Supervenience / Exclusion Argument:** Consider an ordinary intentional action: feeling sharp headache pain (`M`) causes taking aspirin (`M*`), which moves your arm physically (`P*`). Kim binds Non-Reductive Physicalism inside **four joint commitments**:\n- **Step 1 (Supervenience Downward Constraint):** Every mental event exists solely because an underlying neural physical base occurs (`M` supervenes on `P`, `M*` supervenes on `P*`). Consequently, **the ONLY way `M` can bring about `M*` is by causing `M*`’s physical subvenient base `P*`** (`downward causation: M → P*`)!\n- **Step 2 (Causal Closure of the Physical Domain):** Under minimal Physicalism, `P*` occurs at time `t` only via a **complete, sufficient physical cause** operating at `t`—specifically **`P` (`M`’s own physical neural realizer) causes `P*`** (`P → P*`).\n- **Step 3 (Causal Exclusion Principle):** No single physical event (`P*`) possesses **two wholly distinct, simultaneously sufficient independent causes** (`P` and `M`), outside rare accidental coincidences (`two simultaneous assassin bullets`)—ruling out massive chronic overdetermination in every human thought!\n- **Step 4 (The Fatal Crunch):** Since `P` undeniably causes `P*` sufficiently (`Closure`), and Non-Reductive Physicalists loudly insist **`M ≠ P`**, **`P` completely *preempts / excludes* `M` from causing `P*`**—and hence **preempts `M` from causing `M*` too**! Irreducible mental properties shrink into **epiphenomenal passengers**, riding helplessly atop physical causes that do 100% of the real work!\n\n**3. Kim’s Proposed Exit — Functional & Local Reduction (and the Qualia Remainder):** Notice Kim does *not* surrender to Dualism! Instead, he solves Multiple Realizability via **two linked moves**:\n1. **Functionalize Mental States (`Causal Role`):** Analyze beliefs, intentions, and desires functionally (`M = whatever lower mechanism plays role R`).\n2. **Species-Specific / Local Physical Reduction:** Rather than seeking impossible species-wide equations (`Human + Octopus`), identify *human token belief* **strictly with its concrete local neural realizer `P`**! If `M` *is* identical to `P` in execution (`token/role realization`), `M` no longer competes with `P`—it *borrows `P`’s genuine physical causal power cleanly*!\n- **The Qualia Concession:** Crucially, Kim ends with astonishing honesty: while intentional cognition functionalizes cleanly, **raw phenomenal qualia** (*what sharp burning pain feels like*) stubbornly resist functional role-reduction—leaving consciousness trapped dangerously near **epiphenomenal irreducibility** (*"Physicalism, or Something Near Enough"*).\n\n**4. Major Counter-Attacks Against Exclusion:** Two vigorous defenses fight back to save Non-Reductive Physicalism:\n- **Stephen Yablo (*Determinable vs. Determinate*):** Yablo argues Exclusion applies strictly to *wholly distinct competing events* (`like two cue balls`). A *determinable* (`"Red"`) and its *determinate* (`"Scarlet"`) **never compete** (`saying "scarlet caused the pigeon to peck" does NOT banish "redness" from causing the peck!`—often **proportionality** favors the mental level!).\n- **Interventionist Causation (*James Woodward / Christian List*):** Counterfactual interventions holding across diverse realizers show *belief `M`* acts as a cleaner stable **difference-maker** than tangled micro-disjunctions `P`.\n- **Kim’s Counter-Reply:** Kim counters that *unlike* `scarlet/red` (whose conceptual definitions sit harmoniously inside color geometry), non-reducible mental properties claim *nomological supervenience*, not logical conceptual containment—leaving `Yablo` unable to bridge the causal gap unless `M` reduces functionally right back into `P`!\n\n**5. Conclusion:** Kim’s Exclusion Argument permanently redefined contemporary Philosophy of Mind—forcing every non-reductivist (`Emergentist, Functionalist, Biological Naturalist`) to explicitly explain *how* mind acts physically without either vanishing into Epiphenomenalism or duplicating physical causes.',
        simpleAnswerHi:
          '1990 के दशक तक **Non-Reductive Physicalism** (Supervenience + Multiple Realizability) सबसे लोकप्रिय था, पर Kim ने **4-चरणीय Exclusion Argument** से दिखाया कि अगर `M` का असर `M*` पर तभी होता है जब `M` उसके physical base `P*` को पैदा करे, और **Physical Causal Closure** से `P` पहले से `P*` का पूरा कारण है, तो **Causal Exclusion** के नियम से `M` (अगर `M ≠ P`) बेकार (**Epiphenomenalism**) हो जाता है। इसके हल में Kim **Functional Reduction** और **species-specific Local Reduction** लाते हैं, जहाँ `human pain` अपने local realizer `C-fibers` के ज़रिए ही काम करता है—हालाँकि Kim मानते हैं कि **qualia** फिर भी reduce नहीं होते। दूसरी तरफ, **Stephen Yablo** कहते हैं कि जैसे `scarlet` और `red` एक-दूसरे को exclude नहीं करते वैसे `M` और `P` भी नहीं करते, पर Kim तर्क देते हैं कि neural physics और functional roles के बीच वैसा सीधा conceptual रिश्ता नहीं होता।',
        examinerNote:
          'Top DU M.A. essays construct the **diamond diagram mechanics (`M → M*` collapsing via `M*`’s base `P*` + `Closure P → P*`)** with surgical exactness, explain **Local Reduction’s qualia gap**, and compare **Yablo’s determinate/determinable shield**.',
        sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (2000, pp. 28–56); cf. Putnam & Yablo',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Paul Churchland’s** case for **Eliminative Materialism** (*2007, pp. 160–181*), noting why he distinguishes **elimination** (`like phlogiston`) from smooth **inter-theoretic reduction** (`like heat`) and how he answers the **"self-refutation" charge**.',
        questionHi:
          '**Paul Churchland** के **Eliminative Materialism** (*2007*) को समझाइए—वे क्यों इसे `heat` जैसे smooth **inter-theoretic reduction** के बजाय `phlogiston` जैसे **elimination** से जोड़ते हैं, और **’self-refutation’** के आरोप का जवाब कैसे देते हैं?',
        keyTermsToInclude: [
          'Folk Psychology (propositional attitudes)',
          'Explanatory stagnation',
          'Neurocomputational vector coding',
          'Elimination vs. Smooth reduction',
          'Anti-vitalist counter-analogy',
        ],
        answerOutline: [
          'Define **Folk Psychology** (`sentential beliefs/desires`) as a vulnerable empirical proto-theory rather than untouchable intuition.',
          'Contrast **smooth reduction (`Heat = kinetic energy`)** with **elimination (`Phlogiston` / `Folk Psychology`)** due to neuro-vector mismatch (`2007 computational neuroscience update`) & deep gaps (`sleep, mental illness, memory`).',
          'Summarize the **Anti-Vitalist analogy** refuting *"self-refutation"* charges as question-begging.',
        ],
        modelAnswer:
          'In *"The Evolving Fortunes of Eliminative Materialism"* (2007), **Paul Churchland** defends **Eliminative Materialism (EM)**: arguing everyday **Folk Psychology (`FP`)**—explaining behavior through sentence-like *propositional attitudes* (`believes that P, desires that Q`)—is a **stagnant, empirically false prescientific theory** slated for complete replacement by computational neuroscience.\n\nUnlike **heat** (which smoothly reduced to molecular kinetic energy while keeping the term `"heat"` intact), `FP` explains nothing about sleep, clinical psychosis, memory consolidation, or neural plasticity—and stores zero English sentences on cerebral synapses. Updating his thesis in 2007, Churchland highlights active **computational neural networks** computing via **distributed vector-transformations across activation spaces**, proving brains operate entirely outside linguistic belief-boxes—dooming `"beliefs"` to follow **phlogiston** and **caloric fluid** into scientific obsolescence.\n\nFinally, against critics claiming *"EM refutes itself since Churchland cannot believe EM!"*, Churchland fires back the **Anti-Vitalist Analogy**: demanding anti-folk neuroscientists formulate truth strictly using `"belief"` resembles an 18th-century vitalist crying *"If Vital Spirit doesn’t exist, you lack Vital Spirit to refute Vitalism!"*—blatantly begging the conceptual question.',
        simpleAnswerHi:
          '**Paul Churchland (2007)** रोज़मर्रा की **Folk Psychology** (belief, desire जैसी बातों से व्यवहार समझना) को कोई अटल सच्चाई नहीं बल्कि एक कमज़ोर पुरानी empirical theory मानते हैं। जहाँ `heat = kinetic energy` या `water = H₂O` जैसे मामले आधुनिक विज्ञान में smoothly reduce होकर बच गए, वहीं Folk Psychology नींद, मानसिक रोग और सीखने को समझाने में नाकाम रहती है और असली **neural vector activation spaces** से मेल नहीं खाती—इसलिए **phlogiston** की तरह यह पूरी तरह **eliminate** हो जाएगी। जब आलोचक कहते हैं कि ’अगर कोई belief नहीं है तो तुम EM को believe कैसे करते हो’, तो Churchland इसे **Anti-Vitalist analogy** से question-begging बताते हैं—जैसे बिना ’Vital Spirit’ माने भी कोई वैज्ञानिक जैव-रसायन की सच्चाई बोल सकता है।',
        examinerNote:
          'Highlight the 2007 update specifically (**artificial & biological neural vector activation spaces**, not vague future promises) alongside the **Anti-Vitalist counter-analogy**.',
        sourceAnchor: 'Paul Churchland, "Evolving Fortunes of Eliminative Materialism" (2007, pp. 160–181)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Philip Goff’s** defense of **Panpsychism** (*2017, pp. 106–124*), explaining **Galileo’s structural physics limitation**, why he prefers **Russellian Panpsychism** over **Dualism** and **Physicalism**, and his strategy regarding the **Combination Problem**.',
        questionHi:
          '**Philip Goff** के **Panpsychism** के बचाव (*2017*) का विश्लेषण कीजिए—**Galileo’s structural physics** की सीमा, **Dualism** और **Physicalism** की तुलना में **Russellian Panpsychism** की श्रेष्ठता, और **Combination Problem** पर उनकी रणनीति बताइए।',
        keyTermsToInclude: [
          'Galileo’s Error / Structural physics',
          'Intrinsic categorical nature',
          'Russellian Panpsychism',
          'Brute emergence avoided',
          'Combination Problem (Subject-Summing)',
          'Cosmopsychism',
        ],
        answerOutline: [
          'Clarify Panpsychism accurately (`micro-experiential foundations`, **refuting** the *"rocks have tax anxieties"* caricature!).',
          'Present **Eddington–Russell’s Intrinsic Nature Argument**: physics describes *purely relational behavior (`mass/charge`)*, leaving matter’s **intrinsic concrete stuff** unknown outside our inner experience.',
          'Contrast against **Dualism** (*avoids interaction paradox*) and **Standard Physicalism** (*avoids brute poof-emergence of consciousness from dead insentient math*).',
          'Evaluate the **Combination Problem (*Subject-Summing*)** and Goff’s top-down **Cosmopsychism** escape route.',
        ],
        modelAnswer:
          'In *"Panpsychism"* (*Blackwell Companion to Consciousness*, 2017, pp. 106–124), **Philip Goff** rehabilitates Panpsychism as a rigorous naturalist middle way between broken Dualism and dead Physicalism. First clearing away popular caricature—**Panpsychists do NOT think tables, socks, or stones sit worried about philosophy exams!** Rather, fundamental micro-entities (`electrons, quarks`) instantiate extraordinarily basic **micro-experiential qualities**, while rocks remain merely non-conscious spatial aggregates (`unlike integrated brains`).\n\n**1. The Intrinsic Nature Argument ("Galileo’s Error"):** Borrowing insights from **Bertrand Russell** and physicist Arthur Eddington, Goff observes that mathematical physics since Galileo characterizes matter **purely relationally/structurally**: saying an electron has `"negative charge"` tells us solely **what it *does*** (*repelling/attracting neighboring particles*), completely hiding **what it *is in itself*** (**intrinsic categorical nature**). Yet we know **only one concrete intrinsic reality directly from inside: *conscious experience***! Placing simple experientiality at physics’s ground-floor fills that hollow cleanly **without breaking causal closure** (`escaping Cartesian Dualism`) AND **without magic** (`getting macro-experience continuously from micro-experience instead of trying to conjure qualitative redness out of totally insentient billiard math`!).\n\n**2. The Combination Problem & Cosmopsychism:** Goff candidly identifies Panpsychism’s sharpest crisis—**William James’s Subject-Summing Combination Problem**: millions of discrete tiny conscious electrons (`"each having its tiny mini-viewpoint"`) inside a brain don’t automatically fuse together into **ONE single unified macro-subject (`Me viewing a mango`)**! To bypass bottom-up aggregation puzzles, Goff explores **phenomenal bonding relations** and top-down **Cosmopsychism** (*taking one fundamental **cosmic universe-consciousness** whose finite human subjects emerge via grounding-downward / decombination*).',
        simpleAnswerHi:
          '**Philip Goff (2017)** साफ करते हैं कि Panpsychism का मतलब यह नहीं कि मेज़ या पत्थर इंसान की तरह सोचते हैं, बल्कि बुनियादी कणों में सरल **micro-experience** होता है। **Galileo’s Error** के बाद से physics सिर्फ matter का बाहरी गणितीय व्यवहार (mass, charge) बताती है, पर उसकी **intrinsic nature** नहीं बताती। चूँकि हम अंदर से सिर्फ **conscious experience** को ही सीधे जानते हैं, इसलिए **Russellian Panpsychism** Dualism के interaction संकट और Physicalism के चमत्कारी **brute emergence** दोनों से बचता है। लेकिन इसकी सबसे बड़ी समस्या **Combination Problem (Subject-Summing)** है—कि करोड़ों छोटे micro-subjects मिलकर एक ’मैं’ कैसे बनते हैं—जिसके हल के लिए Goff ऊपर से नीचे वाले **Cosmopsychism** की संभावना तलाशते हैं।',
        examinerNote:
          'Clean marks require clearly debunking *"thinking rocks"*, explaining **Extrinsic Relational Math vs. Intrinsic Ground (`Russell`)**, and detailing **Subject-Summing + Cosmopsychism**.',
        sourceAnchor: 'Philip Goff, "Panpsychism" (Blackwell Companion to Consciousness, 2017, pp. 106–124)',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **John Searle’s** distinction between **Ontological Subjectivity** and **Epistemic Objectivity** in *"Dualism Revisited"* (2007), and show how **Biological Naturalism** uses **Causal without Ontological Reduction**.',
        questionHi:
          '*’Dualism Revisited’* (2007) में **John Searle** के **Ontological Subjectivity** और **Epistemic Objectivity** के अंतर को समझाइए, और बताइए कि **Biological Naturalism** कैसे बिना **Ontological Reduction** के **Causal Reduction** करता है।',
        keyTermsToInclude: [
          'Biological Naturalism',
          'Ontological vs. Epistemic subjectivity',
          'H₂O liquidity analogy',
          'Causal reduction (YES)',
          'Ontological elimination (NO)',
        ],
        answerOutline: [
          'Diagnose Descartes’s shared trap: assuming *subjective/mental* cannot exist inside *biological/physical* nature.',
          'Define **Ontological vs. Epistemic Subjectivity**: toothache exists *ontologically* only for an experiencer, yet `"X has toothache"` is *epistemically objective scientific truth*.',
          'Explain **Causal Reduction (`neurobiology causes & realizes consciousness like liquid H₂O`)** WITHOUT **Ontological Elimination** of first-person qualitative feel.',
        ],
        modelAnswer:
          'In *"Dualism Revisited"* (*Journal of Physiology* 2007, pp. 169–178), **John Searle** dismantles *both* Cartesian Dualists and Materialist Eliminationists for accepting the exact same flawed Cartesian axiom: *"Anything mental and subjective cannot be part of biological physics!"* Under **Biological Naturalism**, consciousness is a genuine, higher-level **biological phenomenon caused entirely by lower neurobiological processes and realized right inside the brain** (`analogous to stomachs digesting or H₂O molecular lattice movement producing liquid water`).\n\nSearle unlocks this via a crisp distinction between **ontological** and **epistemic** domains:\n- **Epistemically Subjective vs. Objective:** Whether Mozart surpasses Beethoven is an *epistemic* matter of opinion; whether *I feel intense sharp pain* right now is **epistemically objective** scientific fact!\n- **Ontologically Subjective vs. Objective:** Mountains exist third-personally regardless of minds; pain exists **ontologically subjectively**—strictly *as experienced by a first-person subject*.\n\nCrucially, neurobiology achieves full **Causal Reduction** (*neural firing wholly explains how pain arises*), **without Ontological Reduction/Elimination**: unlike redefining `"heat"` strictly into `"molecular motion,"` redefining pain purely into cold C-fiber spikes erases the very first-person biological phenomenon science set out to explain!',
        simpleAnswerHi:
          'Searle (2007) कहते हैं कि Cartesian Dualism और Materialism दोनों इसी एक गलत धारणा से निकले हैं कि जो चीज़ मानसिक और subjective है वह biological physics का हिस्सा नहीं हो सकती। इसे सुलझाने के लिए वे दो बातें अलग करते हैं: दर्द की **Ontological Subjectivity** है (वह सिर्फ महसूस करने वाले के लिए होता है), पर फिर भी उस पर **Epistemic Objectivity** लागू होती है (’मरीज़ को दर्द है’ यह वैज्ञानिक रूप से सच या झूठ तथ्य है)। **Biological Naturalism** में जैसे H₂O के अणु पानी की तरलता पैदा करते हैं, वैसे ही neurons consciousness को **causally पैदा** करते हैं (**Causal Reduction**), पर इसके first-person अनुभव को नकारकर खत्म (**Ontological Elimination**) नहीं किया जा सकता—और न ही कोरे silicon computer (**Strong AI**) इसे पैदा कर सकते हैं।',
        examinerNote:
          'Notice why Searle rejects *both* **Cartesian Ghosts** *and* **Strong-AI Silicon Functionalism**: consciousness needs *real organic biology*, not mere syntax simulation.',
        sourceAnchor: 'John R. Searle, "Dualism Revisited" (Journal of Physiology 101, 2007, pp. 169–178)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine contemporary naturalistic models of consciousness across **Unit 4**: **Gerald Vision’s Weak vs. Strong Emergentism (2017)**, **John Searle’s Biological Naturalism (2007)**, and **Valia Allori’s assessment of Quantum Mechanics and Consciousness (2021)**—judging which framework best handles **Mental Causation** and the **Explanatory Gap**.',
        questionHi:
          '**Unit 4** के समकालीन प्राकृतिक मॉडलों—**Gerald Vision (2017) का Weak vs. Strong Emergentism**, **John Searle (2007) का Biological Naturalism**, और **Valia Allori (2021) का Quantum Mechanics व Consciousness**—की आलोचनात्मक तुलना कीजिए कि कौन **Mental Causation** और **Explanatory Gap** को बेहतर सँभालता है।',
        keyTermsToInclude: [
          'Weak vs. Strong Emergence',
          'Downward causation dilemma',
          'Biological Naturalism (H₂O liquidity)',
          'Causal vs. Ontological reduction',
          'QM Measurement Problem & Wigner',
          'GRW / Bohmian Mechanics & Decoherence',
        ],
        answerOutline: [
          'Introduction: Seeking a post-Cartesian scientific paradigm after Dualism, Type-Identity, and Computational Functionalism.',
          '**Gerald Vision (2017)**: Dissecting *Weak Emergence* (`surprising yet reducible`) vs. *Strong Emergence* (`non-deducible trans-ordinal laws` + **Downward Causation** crashing against Kimian Physical Closure).',
          '**John Searle (2007)**: Bypassing `Weak/Strong` mysteries via *Biological Naturalism* (`causal generation + irreducible 1st-person ontology`), while confronting the **Chalmers/Kim objection** (`is keeping 1st-person ontological irreducibility disguised Property Dualism?!`).',
          '**Valia Allori (2021)**: Evaluating quantum-consciousness proposals (`Wigner, Penrose–Hameroff Orch-OR, Bohmian holism`), proving **observer-free QM (`GRW, Bohm`)** plus **thermal decoherence** undermine naive mind-collapse claims.',
          'Comparative Synthesis: Weighing *Causal Closure*, *Biological Realism*, and the *Hard Problem / Explanatory Gap* across all three perspectives.',
        ],
        modelAnswer:
          '**1. The Post-Cartesian Frontier:** Having seen Classical Substance Dualism fracture on physics conservation, Mind–Brain Identity shatter on Multiple Realizability, and Non-Reductive Physicalism squeeze into Epiphenomenalism under **Jaegwon Kim (Unit 2)**, contemporary philosophy of consciousness turns toward **scientific biological and physical architectures** (**Unit 4**). Comparing **Gerald Vision’s *Emergentism* (2017)**, **John Searle’s *Biological Naturalism* (2007)**, and **Valia Allori’s philosophy-of-physics critique of *Quantum Consciousness* (2021)** tests whether modern natural science can preserve genuine human subjectivity and agency cleanly.\n\n**2. Gerald Vision (2017): The Razor Edge Between Weak and Strong Emergence:** Vision distinguishes **Weak Emergence** (*surprising system behaviors like hurricane vortices or H₂O liquidity—completely deducible in principle from complete micro-physics*) from **Strong Emergence** (asserting macro-brains sprout wholly novel, **non-deducible trans-ordinal laws** wielding **downward causation** directly onto electrons). Crucially, *Weak* Emergence fails the **Explanatory Gap** (never explaining *why* physical neurons yield **felt pain** rather than blank darkness!), whereas *Strong* Emergence instantly hits **Kim’s Downward Causation Dilemma**: either emergent decisions alter physical particle trajectories (`breaking Physical Closure and mimicking Property Dualism!`), OR micro-physics already handles everything alone (`re-collapsing back to Epiphenomenalism`).\n\n**3. John Searle (2007): Biological Naturalism and Its Tension:** **Searle** cuts violently across those old battle lines inside *"Dualism Revisited"*, accusing *both* Dualists and Physicalist Reductionists of worshiping Descartes’s broken separation between *"mental subjectivity"* and *"physical biology."* Using H₂O liquidity and digestion cleanly, Searle asserts **Biological Naturalism**:\n- **Causal Reduction Works Bottom-Up:** Specific synchronized thalamocortical neural assemblies **causally produce** consciousness smoothly (`rejecting magical brute emergence and Dualism alike!`) and **rejecting silicon Strong-AI Functionalism** (`syntax never cooks real digestion or genuine biological consciousness!`).\n- **Ontological Subjectivity Persists:** Separating **Ontological Subjectivity** (`1st-person existence`) from **Epistemic Objectivity** (`scientifically verifiable truths`), Searle bars *"ontological elimination"* (`reducing felt pain to cold C-fibers`), insisting unified conscious brain-states **causally guide bodily action cleanly as biological system states**.\n- **Critical Vulnerability (`Chalmers / Kim Objection`):** Yet Property Dualists and Kim press Searle sharply right on that H₂O analogy: **micro-molecular trajectories completely entail and transparently explain *liquid pouring* (`zero explanatory gap!`); by contrast, knowing every axon firing still leaves wholly mysterious *why it feels painful from inside*!** Holding first-person ontology strictly **irreducible** to third-person biology arguably leaves Searle closer to **Property Dualism** (and vulnerable to **Causal Exclusion**) than he concedes!\n\n**4. Valia Allori (2021): Sober Quantum Physics Audits Consciousness Claims:** Might **Quantum Mechanics** (`QM`) supply the missing bridge—either via **Eugene Wigner’s** conjecture that **conscious minds collapse superpositions** (*solving the Measurement Problem!*), or **Penrose–Hameroff’s *Orch-OR*** (*quantum coherence inside neural microtubules*)? In *"Contemporary Echoes of the World Soul,"* **Valia Allori** applies ruthless physics discipline:\n- **Physics Solves Measurement Without Minds:** Rigorous **observer-free realist theories**—**GRW spontaneous collapse**, **Bohmian hidden-variable trajectories**, and **Everettian Many-Worlds**—solve macroscopic definiteness billions of years before nervous systems evolved, dismantling Wigner’s anthropocentric claim that physics *needs* conscious minds!\n- **Decoherence & The Untouched Explanatory Gap:** Warm, wet brains trigger instantaneous **thermal decoherence** (`Tegmark`), scrubbing fragile quantum superpositions long before large neural synchronization occurs. Worse, **switching classical determinism for quantum randomness never closes the Hard Problem**: explaining how a particle collapses stochastically says **zero** about why any event feels *experientially red or joyful* (*though Bohmian non-locality poetically echoes historical World-Soul holism!*).\n\n**5. Comparative Verdict:** Measured against both **Mental Causation** and **Explanatory Transparency**, **Allori (2021)** rightly protects consciousness theory from mystifying quantum leaps; **Vision (2017)** shows classical **Strong Emergence** must earn downward causation without collapsing into dualism; and **Searle (2007)** frames today’s finest realistic starting anchor (**Biological Naturalism**) by insisting first-person experience is genuinely biological while refusing computational reduction—even if explaining *why* neuronal biology sparkles from inside (**Explanatory Gap** vs. *Goff’s Russellian Panpsychism*) remains philosophy’s boldest open frontier.',
        simpleAnswerHi:
          'Unit 4 में तीनों विचारक Post-Cartesian विज्ञान के भीतर consciousness को समझने के अलग रास्ते रखते हैं। **Gerald Vision (2017)** दिखाते हैं कि पानी की तरलता जैसी **Weak Emergence** तो नीचे की physics से निकल आती है, पर **Strong Emergence** के लिए ऐसी **downward causation** चाहिए जो **Physical Causal Closure** से टकरा सकती है। **John Searle (2007)** **Biological Naturalism** से brain को सीधे consciousness का कारण और स्थान मानते हैं, पर Chalmers और Kim पूछते हैं कि बिना third-person बराबरी के यह भी Property Dualism की समस्या से कैसे बचेगा। वहीं **Valia Allori (2021)** दिखाती हैं कि **GRW** और **Bohmian mechanics** बिना किसी conscious observer के Quantum Measurement Problem हल कर देते हैं और quantum randomness **Explanatory Gap** नहीं भरती—जिससे स्पष्ट होता है कि **Mental Causation** और **qualia** के बीच अभी भी सबसे गहरा तनाव बना हुआ है।',
        examinerNote:
          'Exceptional DU M.A. essays cross-examine all three readings rigorously: exposing **Strong Emergence’s closure clash (`Vision`)**, **Searle’s H₂O-vs.-Qualia tension (`Chalmers/Kim objection`)**, and **Allori’s observer-free `GRW / Bohm` rebuttal to Wigner**.',
        sourceAnchor: 'Vision (2017); Searle (2007); Allori (2021)',
      },
    ],
  },
};

export default suite;


