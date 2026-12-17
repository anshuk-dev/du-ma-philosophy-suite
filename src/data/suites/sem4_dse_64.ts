import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_64',
  code: 'DSE 64',
  semester: 4,
  title: 'De Re, De Dicto and De Se',
  guideWords:
    'Frege’s Puzzle, Referential Opacity, Quantifying In, Direct Reference, Exportation, Centred Worlds, De Se Attitudes',
  orientation: {
    simpleOverview:
      'When you say "Lois Lane believes Superman can fly," you aren’t just describing Superman—you are peeking inside Lois’s mind. And right away, ordinary logic trips over itself! Lois knows Superman and Clark Kent are in front of her, yet she believes Superman flies and doubts Clark Kent can, even though they are the very same person. This course explores three special ways language reports what people think, fear, or desire: de dicto (focused on the exact words or concept in someone’s head), de re (about a real object out in the world, however you describe it), and de se (first-person thoughts about oneself, like "I am late!"). From Frege and Quine to Kripke, Lewis, and Ofra Magidor, you will trace how mind, language, and reality twist around one another.',
    simpleOverviewHi:
      'जब आप कहते हैं ’Lois Lane मानती है कि Superman उड़ सकता है’, तो आप सिर्फ Superman के बारे में नहीं बता रहे—आप Lois के दिमाग के अंदर झाँक रहे हैं। और यहीं पर आम logic लड़खड़ा जाती है! Lois Superman और Clark Kent दोनों को सामने देखती है, फिर भी वह मानती है कि Superman उड़ता है और Clark Kent नहीं उड़ सकता, जबकि दोनों बिल्कुल एक ही इंसान हैं। यह course बताता है कि भाषा लोगों के विचारों, डर और इच्छाओं को तीन खास तरीकों से कैसे रिपोर्ट करती है: De Dicto (दिमाग के अंदर के शब्दों या विचार पर ध्यान), De Re (दुनिया की किसी असली चीज़ के बारे में सीधे बात, चाहे उसे कुछ भी कहें), और De Se (खुद अपने बारे में ’मैं लेट हो गया!’ जैसे first-person विचार)। Frege और Quine से लेकर Kripke, David Lewis और Ofra Magidor तक, आप देखेंगे कि मन, भाषा और हकीकत आपस में कैसे गुँथे हैं।',
    whatIsIt:
      'When we say “Lois believes that Superman can fly,” “Ralph believes of Ortcutt that he is a spy,” or “The god on the tallest mountain knows he himself throws down manna,” we are doing something semantically extraordinary: we are using language to report the contents of minds. Yet the moment words enter the scope of verbs like “believes,” “knows,” or “desires,” the ordinary rules of reference and logic seem to break down. Two names for the exact same person (*Hesperus* and *Phosphorus*, *Superman* and *Clark Kent*) can no longer be swapped without flipping a true belief report into a false one. Quantifiers outside a belief verb struggle to reach variables inside it. And even someone who knows every objective fact in the universe can still fail to know *who* or *where* they themselves are. This course investigates the three great axes of propositional attitude semantics—**de dicto** (about a dictum or proposition), **de re** (of a thing in the world), and **de se** (about oneself)—to uncover how mind, language, and reality connect.',
    whyItMatters:
      'Propositional attitude reports sit at the crossroads of philosophy of language, philosophy of mind, metaphysics, and formal semantics. If Direct Reference theorists are right that proper names merely tag objects in the world, why do rational speakers treat *“Hesperus is Phosphorus”* as a scientific discovery and deny one while affirming the other? If *de re* beliefs link thinkers directly to external objects, what prevents us from holding *de re* beliefs about *“the shortest spy”* whom we have never met? And if knowledge of all third-personal facts leaves out *“I am here now,”* must we abandon standard propositions altogether in favour of David Lewis’s centred worlds, or is the celebrated *de se* itself a philosophical myth as Ofra Magidor contends? Mastering these distinctions equips you to diagnose hidden scope ambiguities, evaluate Kripke’s deepest puzzles about rationality and reference, and navigate contemporary debates over indexicality and self-location.',
    unitArc:
      'The four units form a single tight dialectical escalation. **Unit 1** introduces the foundational crisis through Michael Nelson’s SEP survey: **Frege’s Puzzle** about cognitive significance and **referential opacity** in attitude contexts, contrasting Fregean indirect senses with Naive Russellian pragmatics. **Unit 2** sharpens the structural divide between **de dicto** (notional) and **de re** (relational) readings through W. V. Quine’s (1956) Ortcutt puzzle against “quantifying in” and David Kaplan’s (1968) Fregean rescue via causal “of”-ness and **vivid** mental names. **Unit 3** turns to **Direct Reference** with Saul Kripke’s two landmark interventions: *A Puzzle About Belief* (1979), which uses **Pierre** and **Paderewski** to show that belief paradoxes arise even *without* substituting distinct co-referential names, and *Unrestricted Exportation* (2011), which challenges Kaplanian acquaintance restrictions on *de re* reports. Finally, **Unit 4** moves from *de dicto* and *de re* to the first-person **de se**: **David Lewis** (1979) deploys the **Two Gods**, **Lingens**, and **Heimson–Hume** to argue that attitudes are self-ascriptions of properties over **centred worlds**, before **Ofra Magidor** (2015) mounts a systematic critique claiming that the *de se* is a **myth** reducible to ordinary *de re* and *de dicto* resources.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Vocabulary & Scope Distinctions',
        competency:
          'Distinguish sense (*Sinn*) from reference (*Bedeutung*), transparent from opaque contexts, *de dicto* (notional) from *de re* (relational) readings, and *de se* (first-personal) from third-personal attitudes using canonical cases (*Hesperus/Phosphorus*, *Ortcutt*, *Pierre*, *Two Gods*).',
        diagnosticCheck:
          'Can you paraphrase the *de dicto* vs. *de re* readings of “Ralph believes someone is a spy” using quantifier scope, and explain why *Hesperus* and *Phosphorus* resist substitution inside “Hammurabi believes that…”?',
      },
      {
        tier: 'Intermediate',
        focus: 'Canonical Puzzles & Semantic Mechanisms',
        competency:
          'Trace Frege’s *ungerade Bedeutung* shift, Quine’s triadic vs. operator analysis of quantifying in, Kaplan’s three conditions for representing an object (*denotation, genetic ‘of’-ness, vividness*), Kripke’s Disquotational and Translation Principles, and Lewis’s centred-world property self-ascription.',
        diagnosticCheck:
          'Can you reconstruct step by step how Kripke’s Pierre puzzle generates an apparent contradiction without appealing to Millian substitutivity, and how Lewis reduces *de dicto* propositions to inhabitation properties?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Theory Polemics & Exportation Debates',
        competency:
          'Evaluate the clash between Fregean semantic solutions and Naive Russellian pragmatic responses, assess Kaplan’s “shortest spy” argument against unrestricted exportation alongside Kripke’s (2011) counter-morals, and test Lewis’s acquaintance-relation reduction of *de re* attitudes.',
        diagnosticCheck:
          'Can you articulate why Kaplan requires *vividness* to block exportation from “the shortest spy is a spy,” and how Kripke (2011) questions whether English *believes of* actually obeys such acquaintance constraints?',
      },
      {
        tier: 'Expert',
        focus: 'Contemporary Frontiers & Reductive Critiques',
        competency:
          'Critically adjudicate hyperintensionality in attitude reports, the semantics–pragmatics boundary in exportation and Millianism, and Ofra Magidor’s (2015) four-pronged dismantling of *de se* exceptionalism against Lewisian centred-world semantics.',
        diagnosticCheck:
          'Can you defend or refute Magidor’s claim that the Two Gods’ ignorance and action-explanation cases are fully accounted for by ordinary *de re* propositions under first-person guises without positing centred worlds?',
      },
    ],
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Unit 1 establishes the core problem of propositional attitude reports—sentences of the form “S believes/knows/desires that p”—following Michael Nelson’s SEP entry. It introduces **Frege’s Puzzle** about cognitive significance and substitutivity failure, diagnoses **referential opacity** and **hyperintensionality**, and maps the primary theoretical responses: Frege’s semantic shift to indirect sense (*ungerade Bedeutung*), Naive Russellianism with pragmatic guises, and hidden-indexical accounts.',
      simpleIntro:
        'Normally, if two phrases name the exact same thing—say, "New Delhi" and "the capital of India"—you can swap them freely in any sentence without changing whether it is true or false. Yet put them inside "Maya believes that..." and the magic breaks! Maya might sincerely believe New Delhi is huge while having no idea it is India’s capital. Why do mental verbs like "believes" or "hopes" turn transparent sentences opaque? This introductory unit maps out the big puzzle of propositional attitude reports and previews the rival ways philosophers try to save logic without distorting how human minds actually think.',
      simpleIntroHi:
        'आमतौर पर, अगर दो शब्द ठीक एक ही चीज़ के नाम हों—जैसे ’नई दिल्ली’ और ’भारत की राजधानी’—तो आप किसी भी वाक्य में एक की जगह दूसरा रख सकते हैं और सच-झूठ नहीं बदलेगा। लेकिन उन्हें ’माया मानती है कि...’ के अंदर रखकर देखिए और पूरा जादू टूट जाता है! माया यह मान सकती है कि नई दिल्ली बहुत बड़ी है, जबकि उसे यह भी पता न हो कि वह भारत की राजधानी है। आखिर ’believes’, ’knows’ या ’hopes’ जैसी मानसिक क्रियाएँ पारदर्शी वाक्यों को अपारदर्शी (opaque) क्यों बना देती हैं? यह शुरुआती unit Propositional Attitude Reports की इस बड़ी पहेली को सजाती है और दिखाती है कि दार्शनिक दिमाग के काम करने के तरीके को बिगाड़े बिना लॉजिक को कैसे बचाते हैं।',
      readingGuides: [
        {
          citation: 'Nelson, M. (2024). Propositional Attitude Reports (Stanford Encyclopedia of Philosophy).',
          simpleTakeaway:
            'Michael Nelson gives you the complete field guide to how "believes that" sentences break normal substitution rules. He walks calmly from Frege’s solution (in belief reports, words point to their mental concepts rather than outer objects) to modern Russellian views that pack hidden ways-of-thinking into the background of conversation.',
          deepInsight:
            'Nelson systematizes the core dilemma of hyperintensionality in attitude ascriptions: why even necessarily co-referential or logically equivalent expressions resist salva veritate substitution. He evaluates Fregean indirect reference (ungerade Bedeutung), Neo-Russellian structured propositions with pragmatic guises, and hidden-indexical contextualism.',
          simpleTakeawayHi:
            'Michael Nelson एक पूरा गाइड देते हैं कि ’believes that’ वाले वाक्य नाम बदलने (substitution) के सामान्य नियमों को कैसे तोड़ देते हैं। वे शांत तरीके से Frege के हल (कि विश्वास वाले वाक्यों में शब्द बाहरी चीज़ों की बजाय दिमाग की अवधारणाओं को दिखाते हैं) से लेकर आधुनिक Russellian नज़रियों तक की सैर कराते हैं जो बातचीत की पृष्ठभूमि में सोचने के छुपे तरीकों (guises) को जोड़ते हैं।',
          deepInsightHi:
            'Nelson attitude ascriptions में Hyperintensionality की मुख्य समस्या को व्यवस्थित करते हैं—कि क्यों ज़रूरी तौर पर एक ही चीज़ बताने वाले या तार्किक रूप से बराबर पद भी बिना सत्य-मूल्य बदले (salva veritate) अदले-बदले नहीं जा सकते। वे Frege के Indirect Reference (ungerade Bedeutung), Neo-Russellian structured propositions (pragmatic guises के साथ) और Hidden-Indexical contextualism की तुलना करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Frege’s Puzzle & Cognitive Significance in Attitude Reports',
          tier: 'Basic',
          simpleBasicsHi:
            'Frege’s Puzzle पूछता है कि जब ’Hesperus’ और ’Phosphorus’ दोनों एक ही ग्रह Venus के नाम हैं, तो ’Hammurabi मानता था कि Hesperus शाम को दिखता है’ सच होते हुए भी ’Hammurabi मानता था कि Phosphorus शाम को दिखता है’ गलत क्यों हो सकता है? इसे लाइब्रेरी की दो कैटलॉग पर्चियों की तरह समझिए जो शेल्फ की एक ही किताब (जैसे Stephen King और उनके pen name Richard Bachman) की तरफ इशारा करती हैं—एक ही किताब होने के बावजूद पाठक एक नाम से किताब पढ़ना चाहेगा और दूसरे से मना कर देगा।',
          simpleDeepHi:
            'Michael Nelson के विश्लेषण में, यह पहेली तीन सहज सिद्धांतों के टकराव से पैदा होती है: (1) Millianism (नाम का अर्थ सिर्फ उसकी चीज़ है), (2) Compositionality (वाक्य का अर्थ उसके हिस्सों के अर्थ से बनता है), और (3) Substitutivity (एक ही चीज़ के नाम बदलने से सच-झूठ नहीं बदलता)। विश्वास वाले वाक्यों में ये तीनों एक साथ टिक ही नहीं सकते।',
          layer1_whatIsIt:
            'Frege’s Puzzle asks how two identity statements—such as “Hesperus is Hesperus” and “Hesperus is Phosphorus”—can differ radically in cognitive value (*Erkenntniswert*), even though *Hesperus* and *Phosphorus* refer to the very same celestial object (the planet Venus). When embedded inside propositional attitude reports like “Hammurabi believed that Hesperus is visible in the evening” versus “Hammurabi believed that Phosphorus is visible in the evening,” one report can be true while the other is false.',
          layer2_whyItMattersAndAnalogy:
            'Imagine two library catalogue cards pointing to the same physical book on Shelf 4B: one filed under its pen name (“Richard Bachman”) and the other under its legal name (“Stephen King”). A reader who knows only the first card can sincerely say “I want to read every novel by Stephen King, but I have no interest in Richard Bachman.” If the meaning of a name were exhausted by the physical book it points to, those two mental attitudes should be identical—yet clearly the reader’s cognitive perspective differs sharply.',
          layer3_deepMechanism:
            'In Michael Nelson’s SEP reconstruction, the puzzle arises from an inconsistent triad of intuitively compelling principles: (1) **Millianism / Naive Direct Reference**: the semantic content of a proper name is simply its referent (`⟦Hesperus⟧ = ⟦Phosphorus⟧ = Venus`); (2) **Compositionality**: the proposition expressed by a sentence is determined purely by the semantic contents of its constituent parts and their syntactic combination; (3) **Substitutivity *Salva Veritate***: replacing one expression with another having the same semantic content cannot change the truth value of the whole sentence. Because *“Lois believes Superman can fly”* is true while *“Lois believes Clark Kent can fly”* seems false, at least one of (1)–(3) must yield. Frege rejects (1) by splitting semantic value into **reference (*Bedeutung*)** and **sense (*Sinn*)**, the latter encoding a **mode of presentation (*Art des Gegebenseins*)** of the referent.',
          layer4_dialecticalObjections:
            'Naive Russellians (such as Salmon and Soames, surveyed by Nelson) resist Frege’s split by defending Millianism and biting the bullet on (3): semantically, *“Lois believes Superman can fly”* and *“Lois believes Clark Kent can fly”* actually have the **exact same truth value** (both are true!), because both ascribe belief in the same singular proposition `⟨Superman, Flying⟩`. The strong intuition that *“Lois believes Clark Kent can fly”* is false is explained **pragmatically**: uttering the name *“Clark Kent”* conversationally implicates that Lois would accept the proposition under a *Clark Kent*-guise, which is false. Fregeans counter that this confuses truth conditions with conversational implicature, since speakers judge the embedded substitution genuinely false under truth-conditional tests.',
          layer5_expertFrontierAndTrap:
            'A subtle exam trap is thinking Frege’s Puzzle *only* concerns identity sentences like `a = b`. In fact, as Nelson emphasizes, the deeper form of the puzzle targets **propositional attitude ascriptions**, where substituting co-referential names *inside* a “that”-clause appears to alter the truth value of the matrix report. Moreover, do not confuse *sense* (*Sinn*) with a purely private mental image (*Vorstellung*): for Frege, *Sinn* is objective, public, and shareable across thinkers, whereas *Vorstellung* is subjective and psychological.',
          primarySource:
            'Nelson, Michael, “Propositional Attitude Reports,” *Stanford Encyclopedia of Philosophy* (Fall 2024 Edition), §§1–3.',
          recallAnchor:
            'Co-referential names, identical object, unequal cognitive value → breaks Millianism + Compositionality + Substitutivity.',
        },
        {
          id: 'u1_c2',
          name: 'Referential Opacity, Transparency, and Hyperintensionality',
          tier: 'Intermediate',
          simpleBasicsHi:
            'जब किसी वाक्य में एक ही चीज़ के दो नाम आसानी से बदले जा सकें (जैसे ’Hesperus चमकता है’ से ’Phosphorus चमकता है’), तो वह Referentially Transparent संदर्भ है—एक साफ काँच के बक्से की तरह। लेकिन ’माया मानती है कि...’, ’ढूँढती है’ या ’डरती है’ जैसे शब्द उस बक्से पर धुंधला काँच चढ़ा देते हैं (Referential Opacity), जिससे न तो नाम बदले जा सकते हैं और न सीधे यह निकाला जा सकता है कि दुनिया में ऐसी कोई चीज़ मौजूद ही है।',
          simpleDeepHi:
            'Opacity के कारण शास्त्रीय तर्क के दो बुनियादी नियम—Leibniz’s Law (पहचान पर प्रतिस्थापन) और Existential Generalization (EG, जैसे ’रोहन परी ढूँढ रहा है’ से यह नहीं निकलता कि कोई परी मौजूद है)—असफल हो जाते हैं। यही नहीं, attitude verbs सिर्फ Intensional (संभव दुनिया पर निर्भर) नहीं बल्कि Hyperintensional होते हैं, जहाँ गणितीय या ज़रूरी तौर पर बराबर बातें (जैसे 2+2=4 बनाम कोई कठिन प्रमेय) भी आपस में नहीं बदली जा सकतीं।',
          layer1_whatIsIt:
            'A linguistic context is **referentially transparent** when co-referential terms can be freely swapped without changing truth value and when existential generalization works normally. A context is **referentially opaque** when verbs like “believes,” “knows,” or “seeks” block both free substitution of co-referential terms and straightforward existential generalization from inside the clause.',
          layer2_whyItMattersAndAnalogy:
            'Think of a glass box versus a frosted, labelled crate. In a transparent context (“Hesperus is bright in the evening sky”), the box is clear glass: you look straight through the label “Hesperus” to Venus itself, so swapping the label to “Phosphorus” leaves the truth untouched. Inside an opaque attitude context (“Lois believes that…”), the crate is frosted: the exact label on the outside (“Superman” vs. “Clark Kent”) governs what the believer interacts with, so you cannot swap labels without risking falsehood.',
          layer3_deepMechanism:
            'Opacity diagnoses the failure of two classical logical rules inside “that”-clauses: (a) **Indiscernibility of Identicals (Leibniz’s Law)**: from `a = b` and `Believes(S, Fa)`, we cannot reliably infer `Believes(S, Fb)`; and (b) **Existential Generalization (EG)**: from `Believes(S, Fa)` (for instance, “Ponce de León sought the Fountain of Youth” or “Oedipus sought the murderer of Laius”), we cannot validly infer `∃x Believes(S, Fx)` if `a` fails to exist or is grasped only descriptively. Crucially, as Nelson notes, propositional attitude contexts are not merely **intensional** (sensitive to extension across possible worlds, like `□` and `◇`)—they are **hyperintensional**: even *necessarily* equivalent propositions (such as `2 + 2 = 4` vs. a complex mathematical theorem, or `Hesperus = Hesperus` vs. `Hesperus = Phosphorus` if names are rigid designators) cannot be freely substituted inside belief reports.',
          layer4_dialecticalObjections:
            'Standard possible-worlds semantics models propositions as sets of possible worlds, which cleanly handles modal intensionality (`□` and `◇`) because *“the number of planets”* and *“9”* pick out different numbers in other worlds. However, pure possible-worlds semantics fails catastrophically on **hyperintensional** belief reports: since all necessary truths hold in the exact same set of all possible worlds (`W`), a possible-worlds theorist is forced toward **logical omniscience**—claiming that anyone who believes *“2 + 2 = 4”* thereby believes every mathematical truth! Structured-proposition theorists (both Fregean and Neo-Russellian) avoid this by making propositions fine-grained complexes containing senses or objects/properties.',
          layer5_expertFrontierAndTrap:
            'Watch out for conflating **intensionality** (with an ‘s’, world-sensitivity) and **intentionality** (with a ‘t’, mental directedness/aboutness), and further distinguishing **intensional** from **hyperintensional** contexts. Modal operators (`necessarily`, `possibly`) are intensional *without* being hyperintensional: necessarily co-extensional terms *can* be substituted inside `□(...)`. Attitude verbs (`believes`, `doubts`, `knows`) are **hyperintensional**: even logical equivalents and rigid co-referential names resist substitution.',
          primarySource:
            'Nelson, Michael, “Propositional Attitude Reports,” *SEP* (Fall 2024 Edition), §§1–2; Quine (1956).',
          recallAnchor:
            'Transparent = Leibniz’s Law + EG hold; Intensional = world-sensitive; Hyperintensional = resists even necessary/rigid equivalents.',
        },
        {
          id: 'u1_c3',
          name: 'Fregean Indirect Reference (*Ungerade Bedeutung*) vs. Neo-Russellian & Hidden-Indexical Theories',
          tier: 'Advanced',
          simpleBasicsHi:
            'Attitude वाक्यों में नाम बदलने की समस्या सुलझाने के लिए Frege एक चतुर चाल चलते हैं: जैसे कोई राजनयिक सुरक्षित कमरे (’मेरी मानती है कि...’) में घुसते ही शहरों की बजाय उनके फाइल-नामों पर बात करने लगे, वैसे ही इस वाक्य के अंदर हर शब्द अपनी असली चीज़ के बजाय अपने आम Sense (Sinn) की तरफ इशारा करने लगता है—जिसे Ungerade Bedeutung कहते हैं। इसके मुकाबले Neo-Russellian और Hidden-Indexical थ्योरीज़ कहती हैं कि नाम सीधे वस्तु को ही दिखाते हैं, पर सोचने के तरीके (guise) को चुपचाप साथ जोड़ दिया जाता है।',
          simpleDeepHi:
            'Frege के सिस्टम में सामान्य वाक्य में किसी पद का संदर्भ उसकी customary Bedeutung होती है, पर indirect speech (ungerade Rede) के अंदर उसका संदर्भ उसका customary Sinn बन जाता है, जिससे compositionality बच जाती है। वहीं Neo-Russellian विचार सीधे structured proposition ⟨Venus, Bright⟩ को मानकर guise को pragmatics पर छोड़ते हैं, जबकि Hidden-Indexical थ्योरी एक गुप्त तरीका m जोड़कर ’Believes(S, p, m)’ का रूप देती है।',
          layer1_whatIsIt:
            'To explain why substitution fails inside attitude clauses without abandoning compositionality, Frege proposed that words shift their reference when embedded in indirect speech (*ungerade Rede*): inside “S believes that p,” each expression ceases to refer to its ordinary object and instead refers to its customary **sense** (*ungerade Bedeutung*). By contrast, Neo-Russellians keep reference fixed to ordinary objects and explain apparent substitution failure via pragmatics or covert third relata (guises).',
          layer2_whyItMattersAndAnalogy:
            'Suppose a diplomat normally speaks directly about cities (“Paris”), but whenever he enters a secure briefing room (“Mary believes that…”), every word automatically switches from pointing to the physical city to pointing to the *dossier* under which Mary files that city. That is Frege’s semantic shift. The hidden-indexical theorist instead keeps “Paris” pointing to the city, but adds an invisible slot in “believes” that reads “(under dossier D).”',
          layer3_deepMechanism:
            'In Frege’s system, every expression has a customary sense (`Sinn`) and customary reference (`Bedeutung`). In an extensional sentence *“Hesperus is bright,”* `Hesperus` refers to Venus. Once embedded under *“Hammurabi believes that…”*, the context becomes indirect (*ungerade*), triggering a semantic reference-shift: `Hesperus` now refers to its customary sense (`Sinn(Hesperus)`), and the whole embedded clause refers to the **Thought (*Gedanke*)** it normally expresses. Because `Sinn(Hesperus) ≠ Sinn(Phosphorus)`, the embedded clauses refer to *different* Thoughts, preserving compositionality while blocking substitution. Alternatively, **Hidden-Indexical theorists** (surveyed in Nelson SEP, e.g., Schiffer, Crimmins & Perry) treat `Believes(S, p)` as semantically a **three-place relation** `Believes(S, p, m)` between an agent `S`, a Russellian singular proposition `p`, and a contextually determined **mode of presentation** `m` (with existential or contextual quantification over `m`).',
          layer4_dialecticalObjections:
            'Frege’s shift mechanism faces serious worries surveyed by Nelson: (a) **Semantic innocence violation**: Davidson objected that words in “that”-clauses ought to keep their ordinary meanings rather than shifting wildly on embedding; (b) **Infinite hierarchy of senses**: what happens in *nested* attitude reports like “John believes that Mary believes that Hesperus is bright”? To avoid ambiguity, Frege seems forced into an infinite hierarchy of indirect senses (`Sinn₁`, `Sinn₂`, `Sinn₃`…), raising learnability concerns. Conversely, Hidden-Indexical theories face **Schiffer’s “meaning-intention” and logical-form worries** (if `m` is an unarticulated constituent, how do valid inferences like “Lois believes everything Superman says” work cleanly?).',
          layer5_expertFrontierAndTrap:
            'A classic exam trap is describing Frege’s theory as saying *“in belief reports, words have no reference.”* That is false! For Frege, words in indirect speech *do* have a reference—their **indirect reference (*ungerade Bedeutung*)**, which *is* their customary sense (*gewöhnlicher Sinn*). Only fictional or empty names (like *Odysseus* in ordinary extensional contexts) lack a *Bedeutung*, whereas inside *“Homer believed that Odysseus…”*, *Odysseus* actually gains an indirect reference (its customary sense)!',
          primarySource:
            'Nelson, Michael, “Propositional Attitude Reports,” *SEP* (Fall 2024 Edition), §§3–5.',
          recallAnchor:
            'Embedded under “believes that”: customary *Sinn* becomes *ungerade Bedeutung*; Hidden-Indexical adds covert guise `m` to Russellian `p`.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_ar1',
          title: 'The Substitutivity Failure Argument Against Naive Millianism',
          proponent: 'Fregean Tradition (as reconstructed by Michael Nelson, SEP)',
          sourceWork: 'Nelson, “Propositional Attitude Reports” (*SEP*, Fall 2024), §§1–3',
          premises: [
            'P1 (Semantic Innocence / Naive Millianism): The semantic contribution of a proper name to the proposition expressed by any sentence containing it—including sentences embedded in attitude reports—is solely its referent.',
            'P2 (Compositionality of Content): Two sentences that share the same syntactic structure and assign identical semantic values to corresponding constituent expressions express the same proposition and share the same truth value.',
            'P3 (Co-reference): “Hesperus” and “Phosphorus” (like “Superman” and “Clark Kent”) have the exact same referent (Venus / Kal-El).',
            'P4 (Differential Truth Intuition): “Hammurabi believed that Hesperus is visible in the evening” is true, whereas “Hammurabi believed that Phosphorus is visible in the evening” is false.',
          ],
          bridgeRule:
            'From P1, P2, and P3 via Substitution *Salva Veritate*, both attitude reports must have the same truth value—contradicting P4.',
          conclusion:
            'Therefore, Naive Millianism (P1) is false (assuming P2, P3, and P4 hold); co-referential names must contribute distinct senses (*Sinne*) or modes of presentation in attitude contexts.',
          classicObjection:
            'Naive Russellians (Salmon, Soames) reject P4 as a semantic fact: both reports are *semantically true* because Hammurabi stands in the belief relation to the singular proposition `⟨Venus, Visible-in-evening⟩`. P4 reflects only a *pragmatic* intuition—the false conversational implicature that Hammurabi would assent to the proposition under a *Phosphorus*-guise.',
          counterReply:
            'Fregeans and Hidden-Indexicalists reply that the intuitive truth-value divergence persists even in carefully isolated truth-value judgments, modal embeddings, and rational-action explanations, suggesting that guises or senses enter the **truth conditions** (*what is said*), not merely pragmatic implicatures.',
          simpleSummaryHi:
            'असल बात यह है कि अगर Naive Millianism (नाम का मतलब सिर्फ उसका referent है), Compositionality, और Hesperus = Phosphorus तीनों मान लिए जाएं, तो Substitution Salva Veritate से Hammurabi के दोनों belief reports का truth value एक ही होना चाहिए — लेकिन हमें साफ लगता है कि एक सच है और दूसरा गलत। इसी टकराव से Naive Millianism पर सवाल उठता है और Fregean Sinne या modes of presentation की ज़रूरत दिखती है। Naive Russellians (Salmon, Soames) कहते हैं कि दोनों reports semantically सच हैं और फर्क सिर्फ pragmatics का है, जबकि Fregeans और Hidden-Indexicalists जवाब देते हैं कि truth-value का यह फर्क modal और careful judgments में भी बना रहता है।',
        },
        {
          id: 'u1_ar2',
          title: 'Frege’s Indirect Reference (*Ungerade Bedeutung*) Solution',
          proponent: 'Gottlob Frege (via Michael Nelson, SEP)',
          sourceWork: 'Nelson, “Propositional Attitude Reports” (*SEP*, Fall 2024), §3',
          premises: [
            'P1: The truth value (*Bedeutung*) of a declarative sentence is a function of the referents (*Bedeutungen*) of its constituent expressions (Extensionality of Composition).',
            'P2: Substituting “Phosphorus” for “Hesperus” inside “Hammurabi believes that Hesperus is bright” alters the truth value of the whole sentence.',
            'P3: By P1 and P2, the embedded clause “Hesperus is bright” cannot have its ordinary referent (a truth value) inside the belief report, nor can “Hesperus” have its ordinary referent (Venus).',
            'P4: An attitude report describes a relation between a subject and the *Thought* (*Gedanke*, i.e., customary sense of the embedded sentence) that the subject grasps.',
          ],
          bridgeRule:
            'By Compositionality applied to indirect contexts, if the embedded clause refers to its customary Thought (*Sinn*), its sub-sentential parts must refer to their customary senses.',
          conclusion:
            'Therefore, in propositional attitude contexts (*ungerade Rede*), expressions shift their reference to their customary senses (*ungerade Bedeutung*), blocking co-referential substitution when customary senses differ.',
          classicObjection:
            'This violates **semantic innocence** (Donald Davidson) and generates an **infinite hierarchy of senses** for iterated attitude reports (*“Mary believes that John believes that Hesperus is bright”*), since each additional embedding requires a distinct higher-order indirect sense.',
          counterReply:
            'Neo-Fregeans argue either that the hierarchy collapses cleanly above the first indirect level (since knowing the sense of a sense adds no new cognitive variation) or that non-innocent context-shifting is an empirical feature of natural-language intensional operators.',
          simpleSummaryHi:
            'Frege का तर्क यह है कि वाक्य का truth value (Bedeutung) उसके हिस्सों के referents पर निर्भर करता है, लेकिन ’Hammurabi believes that Hesperus is bright’ में ’Hesperus’ की जगह ’Phosphorus’ रखने से पूरे वाक्य का truth value बदल जाता है। इसलिए indirect speech (ungerade Rede) के अंदर शब्द अपने सामान्य referent के बजाय अपने customary sense (ungerade Bedeutung) को refer करते हैं, जिससे co-referential substitution रुक जाता है। Davidson इसे semantic innocence के खिलाफ बताते हैं और कहते हैं कि इससे senses की infinite hierarchy बनती है; Neo-Fregeans जवाब देते हैं कि पहले indirect level के बाद यह hierarchy collapse हो जाती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Sinn (Sense / Mode of Presentation)',
          transliteration: 'Sinn / Art des Gegebenseins (German)',
          tradition: 'Fregean Philosophy of Language',
          literalMeaning: 'Sense; way of being given',
          technicalMeaning:
            'The objective, shareable cognitive route or mode of presentation by which an expression picks out its referent (*Bedeutung*). Two co-referential names like *Hesperus* and *Phosphorus* have the same *Bedeutung* but distinct *Sinne*.',
          simpleMeaningHi:
            'Sinn (Sense) वह objective और shareable तरीका (mode of presentation) है जिससे कोई नाम अपने referent (Bedeutung) तक पहुँचता है। इसी वजह से ’Hesperus’ और ’Phosphorus’ एक ही ग्रह को दिखाते हुए भी अलग cognitive मूल्य (cognitive value) रखते हैं, और यह निजी mental image (Vorstellung) से अलग होता है।',
          contrastTerm: 'Bedeutung (Reference) / Vorstellung (Subjective Mental Image)',
          sourceAnchor: 'Nelson, SEP (Fall 2024), §§1–3',
        },
        {
          term: 'Ungerade Bedeutung (Indirect Reference)',
          transliteration: 'ungerade Bedeutung (German)',
          tradition: 'Fregean Semantics',
          literalMeaning: 'Indirect or oblique reference',
          technicalMeaning:
            'The shifted semantic reference an expression acquires inside indirect discourse or propositional attitude reports (*ungerade Rede*): instead of referring to its ordinary object, it refers to its customary sense (*gewöhnlicher Sinn*).',
          simpleMeaningHi:
            'Ungerade Bedeutung का मतलब है indirect reference: जब कोई शब्द ’believes that...’ जैसे attitude report के अंदर आता है, तो वह अपने आम object (gewöhnliche Bedeutung) के बजाय अपने customary sense को refer करने लगता है।',
          contrastTerm: 'Gewöhnliche Bedeutung (Customary Reference)',
          sourceAnchor: 'Nelson, SEP (Fall 2024), §3',
        },
        {
          term: 'Referential Opacity',
          transliteration: 'Opaque Context',
          tradition: 'Analytic Philosophy of Language (Quine / Nelson)',
          literalMeaning: 'Not allowing reference to pass straight through',
          technicalMeaning:
            'A linguistic environment (typically created by attitude verbs like “believes that” or quotation) in which co-referential singular terms cannot be reliably substituted *salva veritate* and existential generalization into the clause may fail.',
          simpleMeaningHi:
            'Referential Opacity ऐसा भाषायी संदर्भ है (जैसे ’believes that’ या quotation के अंदर) जहाँ एक ही चीज के दो नाम आपस में बदलने से वाक्य का truth value बदल सकता है और existential generalization भी फेल हो सकता है। यह Referential Transparency के ठीक उलट है।',
          contrastTerm: 'Referential Transparency (Extensional Context)',
          sourceAnchor: 'Nelson, SEP (Fall 2024), §§1–2; Quine (1956)',
        },
        {
          term: 'Hyperintensionality',
          tradition: 'Contemporary Formal Semantics & Philosophy of Language',
          literalMeaning: 'More fine-grained than intensional (world-based) equivalence',
          technicalMeaning:
            'The property of a linguistic context (such as “S believes that…”) in which even necessarily co-extensional or logically equivalent expressions (true at the exact same set of possible worlds) cannot be substituted *salva veritate*.',
          simpleMeaningHi:
            'Hyperintensionality का मतलब है ऐसा संदर्भ जो intensionality से भी ज्यादा बारीक हो — यानी ’S believes that...’ में वे वाक्य भी आपस में नहीं बदले जा सकते जो सभी possible worlds में एक साथ सच हों (जैसे logically equivalent गणितीय सत्य)।',
          contrastTerm: 'Intensionality (World-Sensitivity without Hyper-granularity)',
          sourceAnchor: 'Nelson, SEP (Fall 2024), §§2–4',
        },
      ],
    },
    {
      unitNumber: 2,
      unitTitle: 'De Re and De Dicto readings',
      whatThisUnitCovers:
        'Unit 2 examines the structural ambiguity between **de dicto** (notional) and **de re** (relational) attitude reports, focusing on how singular terms (names and definite descriptions) and quantifiers interact with belief verbs. It centres on **W. V. Quine’s (1956)** challenge to “quantifying in” via the famous **Bernard J. Ortcutt** puzzle, and **David Kaplan’s (1968)** classic Fregean reconstruction of *de re* belief through **denotation**, **genetic ‘of’-ness**, and **vividness**.',
      simpleIntro:
        'Suppose Ralph spots a shady man in a brown hat near the docks and whispers, "I believe that man is a spy." Later, Ralph chats with a respectable pillar of the community, Bernard J. Ortcutt, and thinks, "What an honest citizen!" Unknown to Ralph, the man in the brown hat IS Ortcutt! Look at the puzzle: does Ralph believe Ortcutt is a spy, or not? This unit introduces the crucial split between de dicto beliefs (about a description inside Ralph’s head, like "whoever wears that hat") and de re beliefs (about the real flesh-and-blood Ortcutt out in the world)—and shows how David Kaplan rescues talk about real things from Quine’s doubts.',
      simpleIntroHi:
        'मान लीजिए Ralph बंदरगाह के पास भूरे कोट में एक संदिग्ध आदमी को देखता है और धीरे से कहता है, ’मुझे लगता है वह आदमी जासूस है।’ बाद में Ralph बीच पर एक सभ्य और सम्मानित नागरिक Bernard J. Ortcutt से मिलता है और सोचता है, ’कितना ईमानदार आदमी है!’ Ralph को नहीं पता कि भूरे कोट वाला आदमी और कोई नहीं बल्कि खुद Ortcutt ही है! अब पहेली देखिए: क्या Ralph यह मानता है कि Ortcutt जासूस है, या नहीं? यह unit दो ज़रूरी तरीकों का फर्क बताती है: De Dicto (Ralph के दिमाग के अंदर की बात, जैसे ’जिसने भी कोट पहना है’) और De Re (असली हाड़-माँस के Ortcutt के बारे में सीधी बात)—और दिखाती है कि David Kaplan Quine के संदेहों के बावजूद असली चीज़ों पर हमारे विचारों को कैसे बचाते हैं।',
      readingGuides: [
        {
          citation: 'Quine, W. V. (1956). Quantifiers and Propositional Attitudes.',
          simpleTakeaway:
            'Wait: if Ralph wants a sloop, does he want one specific wooden boat parked in the harbor (de re), or just relief from sloop-lessness—any boat will do (de dicto)? W. V. Quine uses this famous contrast and the Ortcutt spy puzzle to warn that mixing "there exists someone" outside "believes that" lands us in contradiction: Ralph would both believe and disbelieve the same man is a spy!',
          deepInsight:
            'Quine distinguishes notional (de dicto) from relational (de re) attitude readings via quantifier scope, then attacks "quantifying into" opaque modal and attitude contexts. If relational belief requires attributing contradictory properties to Ortcutt under different guises, standard extensional logic breaks down unless belief is relativized to intensional objects or modes.',
          simpleTakeawayHi:
            'अगर Ralph एक नाव (sloop) चाहता है, तो क्या वह बंदरगाह पर खड़ी कोई एक खास लकड़ी की नाव चाहता है (De Re), या बस नाव न होने की कमी दूर करना चाहता है—कोई भी नाव चलेगी (De Dicto)? W. V. Quine इस मशहूर उदाहरण और Ortcutt वाले जासूस की पहेली से चेतावनी देते हैं कि ’believes that’ के बाहर ’there exists someone’ लगाने (quantifying in) से हम विरोधाभास में फँस जाते हैं कि Ralph एक ही इंसान को जासूस मानता भी है और नहीं भी मानता!',
          deepInsightHi:
            'Quine quantifier scope के ज़रिए notional (De Dicto) और relational (De Re) रीडिंग में फर्क करते हैं, और फिर opaque modal व attitude contexts में ’quantifying in’ पर हमला करते हैं। उनका तर्क है कि अलग-अलग रूपों (guises) में Ortcutt के प्रति विरोधी गुण मानने से मानक extensional तर्क टूट जाता है, जब तक कि विश्वास को intensional वस्तुओं या तीन-तरफ़ा संबंधों के रूप में न ढाला जाए।',
        },
        {
          citation: 'Kaplan, D. (1968). Quantifying In.',
          simpleTakeaway:
            'David Kaplan saves Quine’s puzzle without giving up on common sense. How can Ralph have a belief directly about Ortcutt without believing he’s both a spy and innocent? Kaplan explains that Ralph holds different "mental photographs" of Ortcutt. Only when a mental picture is vivid and causally snapped from the real person does your belief latch directly onto him (de re).',
          deepInsight:
            'Kaplan rehabilitates quantifying in by adapting Fregean names-of-expressions: an agent stands in a de re relation to object x via a "vivid name" that both denotes x and stands in the right causal-genetic relation to x (just as a genuine photograph must be causally produced by its subject, not merely resemble someone).',
          simpleTakeawayHi:
            'David Kaplan आम समझ को छोड़े बिना Quine की पहेली का हल निकालते हैं। Ralph बिना पागल हुए Ortcutt को जासूस और निर्दोष दोनों कैसे समझ सकता है? Kaplan समझाते हैं कि Ralph के दिमाग में Ortcutt की दो अलग-अलग ’मानसिक तस्वीरें’ हैं। जब कोई मानसिक तस्वीर साफ और चमकदार (vivid) हो और सीधे असली व्यक्ति से खिंची हो—असली कैमरे की फोटो की तरह—तभी आपका विश्वास सीधे उस असली व्यक्ति (De Re) से जुड़ता है।',
          deepInsightHi:
            'Kaplan Fregean नामों का इस्तेमाल करके quantifying in को फिर से जीवित करते हैं: कोई एजेंट किसी वस्तु x के बारे में De Re विश्वास तब रखता है जब उसके पास एक ’Vivid Name’ α हो जो x को दिखाता हो और x के साथ सही causal-genetic संबंध में हो (ठीक जैसे किसी की तस्वीर सिर्फ शक्ल मिलने से उसकी नहीं होती, बल्कि उसी से खिंची होनी चाहिए)।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'De Dicto (Notional) vs. De Re (Relational) Readings & Quantifier Scope',
          tier: 'Basic',
          simpleBasicsHi:
            'De Dicto (’कथन के बारे में’ या Notional) रीडिंग किसी के दिमाग में मौजूद एक सामान्य विचार की बात करती है—जैसे Ernest शेरों का शिकार कर रहा है का मतलब उसे बस कोई भी एक शेर चाहिए, चाहे जंगल में कोई शेर हो या नहीं। इसके उलट, De Re (’चीज़ के बारे में’ या Relational) रीडिंग सीधे दुनिया की किसी खास मौजूद चीज़ की ओर इशारा करती है—जैसे Ernest किसी एक खास बड़े शेर का पीछा कर रहा है।',
          simpleDeepHi:
            'तार्किक रूप से यह अंतर Quantifier Scope का है: De Dicto में ’∃x’ विश्वास वाले ऑपरेटर के अंदर रहता है—B_r(∃x Sx) यानी ’Ralph मानता है कि कोई जासूस है’ (narrow scope); जबकि De Re में ’∃x’ बाहर आ जाता है—∃x B_r(Sx) यानी ’कोई ऐसा असली x है जिसके बारे में Ralph मानता है कि वह जासूस है’ (wide scope / quantifying in)।',
          layer1_whatIsIt:
            'A **de dicto** (“about the saying/proposition”) reading of an attitude report attributes a general, non-object-directed mental state whose content is a complete proposition or *dictum*—for instance, “Ralph believes that someone (or other) is a spy.” A **de re** (“about the thing”) reading attributes a belief *directly of* a particular object in the world—for instance, “There is a specific person `x` such that Ralph believes `x` to be a spy.”',
          layer2_whyItMattersAndAnalogy:
            'Compare Quine’s classic example: “Ernest is hunting lions.” Under the **notional (*de dicto*)** reading, Ernest just wants *some* lion or other—any lion will bring his safari to a happy end, even if no lions actually exist in that forest! Under the **relational (*de re*)** reading, there is a specific, famous scarred lion out in the savannah that Ernest is tracking down. Only the *de re* reading guarantees that a real lion exists and stands in the “hunted by Ernest” relation.',
          layer3_deepMechanism:
            'Logically, the ambiguity turns on **quantifier scope** relative to the attitude operator `B_r(...)` (“Ralph believes that…”). In the **de dicto** reading, the existential quantifier sits *inside* the scope of the belief operator: `B_r(∃x Sx)` (“Ralph believes that spies exist”). Here no external object is picked out, and existential exportation fails if Ralph merely fears imaginary spies. In the **de re** reading, the quantifier takes *wide scope outside* the belief operator and binds a variable inside it: `∃x B_r(Sx)` (“There exists someone `x` whom Ralph believes to be a spy”). Similarly, with definite descriptions (*“Ralph believes the tallest man in town is a spy”*), narrow scope yields *de dicto* (`B_r(∃!x (Tx ∧ ∀y (Ty → y=x) ∧ Sx))`), whereas wide scope yields *de re* (`∃!x (Tx ∧ B_r(Sx))`).',
          layer4_dialecticalObjections:
            'Can *de re* readings always be reduced cleanly to wide-scope quantification? Quine (1956) argues that if `B_r(...)` is treated as an **opaque sentential operator** (like quotation), then binding a variable `x` *across* the opaque boundary (`∃x B_r(Sx)`) makes no more sense than `∃x (“x” contains three letters)`! Kaplan (1968) responds that we *can* make rigorous sense of quantifying into opaque contexts, provided we specify the **representational relation** connecting the external object `x` to an internal name/concept `α` inside the agent’s mind.',
          layer5_expertFrontierAndTrap:
            'Never equate *de dicto* with “false” or “having no object,” nor equate *de re* simply with “using a proper name.” You can use a definite description *de re* (giving it wide scope: “There is a unique mayor, and Ralph believes *of him* that he is corrupt”), and—if Fregeans are right—you can use a proper name *de dicto* (narrow scope inside the attitude verb, expressing a mode of presentation rather than fixing an external object directly).',
          primarySource:
            'Quine, W. V. (1956), “Quantifiers and Propositional Attitudes,” *Journal of Philosophy* 53(5), 177–187; Kaplan, David (1968), “Quantifying In,” *Synthese* 19(1–2), §§1–4.',
          recallAnchor:
            '*De dicto* = narrow scope `B(∃x Fx)` (notional); *De re* = wide scope `∃x B(Fx)` (relational, quantifying in).',
        },
        {
          id: 'u2_c2',
          name: 'Quine’s Ortcutt Puzzle and the Critique of Quantifying In',
          tier: 'Intermediate',
          simpleBasicsHi:
            '‘Quantifiers and Propositional Attitudes’ (1956) में W. V. Quine Ralph और Bernard J. Ortcutt की कहानी सुनाते हैं—यह बिल्कुल वैसा ही है जैसे कोई सिक्योरिटी गार्ड कैमरे पर नकाबपोश चोर को देखकर लिखे ’यह आदमी खतरनाक है’, और दस मिनट बाद लॉबी में बिना नकाब वाले विनम्र सफाईकर्मी (जो वही आदमी है) से बात करके लिखे ’यह बिल्कुल मासूम है’। अगर दोनों बातों को बाहर निकालकर Ortcutt पर लागू करें, तो लगेगा Ralph एक ही आदमी के बारे में दोनों उल्टी बातें मानता है।',
          simpleDeepHi:
            'Quine दिखाते हैं कि साधारण exportation (B(r, Fa) → ∃x B(r, Fx)) दो संकट लाती है: एक तो Ortcutt के प्रति सीधा विरोधाभास दिखता है, और दूसरे, अगर कोई ’सबसे छोटे जासूस’ को जासूस मानता है तो क्या हम मान लें कि उसका उस अनजान व्यक्ति से सीधा De Re रिश्ता है? इसी से बचने के लिए Quine तीन-जगहों वाला संबंध B(agent, object, attribute) या वाक्य-आधारित हल सुझाते हैं।',
          layer1_whatIsIt:
            'In “Quantifiers and Propositional Attitudes” (1956), W. V. Quine presents the story of Ralph and **Bernard J. Ortcutt** to expose a deep crisis in relational (*de re*) belief reports: Ralph simultaneously believes that the man in the brown hat is a spy and that the gray-haired pillar of the community at the beach is *not* a spy, without realizing both are Ortcutt. If we allow unconstrained *de re* attribution, we seem forced to say that Ralph both believes Ortcutt is a spy and believes Ortcutt is not a spy—making a rational man appear blatantly inconsistent.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a security guard sees a masked intruder on Camera A and files a report: “That intruder is dangerous.” Ten minutes later he chats with the polite building janitor in the lobby—actually the same man unmasked—and writes: “Our janitor is completely harmless.” If someone summarizes the guard’s mind simply as “Of Joe, the guard believes Joe is dangerous AND believes Joe is not dangerous,” we erase the fact that the guard knows Joe under two disconnected guises.',
          layer3_deepMechanism:
            'Quine distinguishes **opaque** (*notional*) belief from **transparent** (*relational*) belief. If we try to derive relational belief (`∃x B(r, Sx)`) from notional belief (`B(r, Sa)`) via **exportation** (`B(r, Fa) → ∃x B(r, Fx)`), disaster strikes: first, **contradiction** threatens in the Ortcutt case (`B(r, Spy(Ortcutt)) ∧ B(r, ¬Spy(Ortcutt))`, or worse, exporting `B(r, Ortcutt = Ortcutt)` vs. non-identity); second, **trivialization** threatens—because anyone who believes *“there are spies”* or *“the shortest spy is a spy”* would automatically have a *de re* belief about whoever happens to be the shortest spy! Quine’s own diagnostic proposal is to abandon quantifying into an opaque operator and instead analyze relational belief as a **triadic predicate** `Believes(Ralph, Ortcutt, z(z is a spy))` relating the believer, the object, and an **attribute/intension** (or open sentence)—though Quine famously remains skeptical of attributes/intensions because they lack clear **identity conditions**.',
          layer4_dialecticalObjections:
            'Quine’s critique leaves two uncomfortable paths: either declare relational *de re* belief reports semantically defective/indeterminate (Quine’s eliminativist/pragmatic leaning, since attributions depend on contextually variable ways of specifying Ortcutt), or rebuild quantifying-in using intensional apparatus. David Kaplan (1968) takes the latter route: Ralph’s beliefs about Ortcutt are *not* contradictory because relational belief is mediated by **mental names/representations** `α₁` (man in brown hat) and `α₂` (gray-haired man at the beach), both of which represent Ortcutt to Ralph under distinct guises.',
          layer5_expertFrontierAndTrap:
            'Notice a key subtlety in Quine (1956): in the Ortcutt case, saying `B(Ralph, Spy(Ortcutt)) ∧ B(Ralph, ¬Spy(Ortcutt))` is *not* yet a formal logical contradiction of the form `P ∧ ¬P` (that would be believing a contradiction: `B(Ralph, Spy(Ortcutt) ∧ ¬Spy(Ortcutt))`). Rather, the puzzle is that **if** relational belief were direct and unmediated (transparent to the referent alone), then Ralph’s perfectly rational mental state becomes indistinguishable from that of someone holding incoherent beliefs about one and the same person, and **unrestricted exportation** makes *de re* belief ridiculously cheap.',
          primarySource:
            'Quine, W. V. (1956), “Quantifiers and Propositional Attitudes,” *Journal of Philosophy* 53(5), 177–187.',
          recallAnchor:
            'Brown-hat spy + beach non-spy = Ortcutt → exposes quantifying-in trouble and prompts Quine’s triadic predicate `B(agent, object, attribute)`.',
        },
        {
          id: 'u2_c3',
          name: 'Kaplan’s Representational Theory: Denotation, Genetic ‘Of’-ness, and Vividness',
          tier: 'Expert',
          simpleBasicsHi:
            '‘Quantifying In’ (1968) में David Kaplan ने De Re विश्वास को बचाने के लिए मानसिक प्रतिनिधित्व α का एक तीन-शर्तों वाला पैमाना R(α, x, a) बनाया। जैसे किसी असली फोटो के लिए सिर्फ किसी से शक्ल मिलना (Denotation) काफी नहीं है बल्कि लाइट का उसी व्यक्ति से आकर कैमरे में पड़ना (Genetic ’Of’-ness) और तस्वीर का साफ होना (Vividness) ज़रूरी है—वैसे ही किसी व्यक्ति के बारे में De Re विश्वास के लिए मानसिक फाइल का उसी से जुड़ना और दिमाग में स्पष्ट होना ज़रूरी है।',
          simpleDeepHi:
            'Kaplan पहले modal contexts के लिए ’necessary/standard names’ (जैसे संख्या ’9’) का उपयोग करते हैं, और फिर epistemic contexts के लिए R(α, x, a) की तीन शर्तें जोड़ते हैं: (1) Semantic Denotation (α असल में x को बताए), (2) External Causal/Genetic ’Of’-ness (जिसने ’सबसे छोटे जासूस’ जैसी खाली कल्पना को बाहर किया), और (3) Internal Cognitive Vividness (जो मानसिक तस्वीर में गहराई व जुड़ाव लाए)।',
          layer1_whatIsIt:
            'In “Quantifying In” (1968), David Kaplan rescues *de re* belief from Quine’s skepticism by adopting a Fregean framework in which we quantify *into* belief contexts via **names/representations (`α`)** that stand in a special three-part relation **`R(α, x, a)`** (“`α` represents `x` to agent `a`”). For `a` to hold a *de re* belief about `x` (`∃α [R(α, x, a) ∧ B(a, ⌜α is F⌝)]`), `α` must satisfy three conditions: it must **denote `x`**, be **causally/genetically *of* `x`**, and be **vivid** for `a`.',
          layer2_whyItMattersAndAnalogy:
            'Imagine trying to send a letter to a specific person. Knowing only “whoever happens to have the shortest shadow at noon” (*denotation* alone) does not give you a genuine personal connection to them—if you say “they need sunscreen,” that is merely a general description (*de dicto*), not a personal thought about *them* (*de re*). A genuine *de re* thought requires a photograph or mental file (**vividness**) that was actually caused by light bouncing off *that very person* (**genetic ‘of’-ness**).',
          layer3_deepMechanism:
            'Kaplan builds his solution in two stages. First, for **modal** contexts (`∃x □(x > 7)`), he uses **necessary/standard names** (like the numeral `‘9’`, which denotes 9 in every possible world, unlike `‘the number of planets’`). Second, for **epistemic/belief** contexts, standardness is neither sufficient nor necessary—what blocks *“Ralph believes the shortest spy is a spy”* from exporting to *“There is someone Ralph believes to be a spy”* is the failure of the representation relation `R(α, x, a)`. Kaplan defines `R(α, x, a)` via three criteria: (1) **Denotation**: `α` genuinely denotes `x`; (2) **Genetic (‘Of’-ness) Condition**: `x` must figure appropriately in the causal/historical chain explaining how `a` acquired `α` (mirroring a causal/photographic relation—ruling out purely descriptive accidental hits like *the shortest spy* or *the first baby born in 2100*); (3) **Vividness**: `α` must be rich in internal imagery, connected beliefs, and cognitive salience within `a`’s mental economy—roughly the internal analogue of acquaintance, though **vividness is a matter of degree**, making *de re* attribution somewhat vague at the margins.',
          layer4_dialecticalObjections:
            'Two major objections challenge Kaplan (1968). First, **Direct Reference / Kripke (2011)** questions whether English *believes of* actually requires vividness or genetic acquaintance at all—what if I hear *“The winner of the Mega-Lottery won $10 million”* and report *“She believes of the winner (who happens to be John) that he won $10 million”*? Second, Kaplan’s **vividness** condition appears irredeemably vague and psychological: how “vivid” must my mental file of Aristotle or a briefly glimpsed stranger be to count as *de re* belief? Kaplan himself concedes that *vividness* admits of degrees, rendering the boundary between *de dicto* and *de re* gradual rather than razor-sharp.',
          layer5_expertFrontierAndTrap:
            'A crucial distinction inside Kaplan (1968): **Denotation** is purely semantic (matching `α` to `x`); **Genetic ‘of’-ness** is external/causal (like a photograph of twin A vs. twin B—even if they look identical, the photo is *of* whichever twin stood before the camera); and **Vividness** is purely internal/cognitive (dependent only on what is inside `a`’s head—a hallucination or Santa Claus file can be vivid even without denotation!). Only all three together license quantifying into belief reports.',
          primarySource:
            'Kaplan, David (1968), “Quantifying In,” *Synthese* 19(1–2), 178–214.',
          recallAnchor:
            'Kaplan’s `R(α, x, a)` = (1) Denotation [semantic] + (2) Genetic ‘Of’-ness [causal/external] + (3) Vividness [cognitive/internal].',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_ar1',
          title: 'Quine’s Critique of Unconstrained Quantifying In',
          proponent: 'W. V. O. Quine',
          sourceWork: 'Quine (1956), “Quantifiers and Propositional Attitudes,” *Journal of Philosophy* 53(5), 177–187',
          premises: [
            'P1: In ordinary notional belief reports (`B(Ralph, p)`), the belief verb creates a referentially opaque context where co-referential terms cannot be freely substituted.',
            'P2: A variable bound by an external quantifier (`∃x B(Ralph, Fx)`) must range purely over objects independently of how those objects are named or described.',
            'P3: If we freely export singular terms from opaque contexts (`B(Ralph, Fa) → ∃x B(Ralph, Fx)`), then in the Ortcutt scenario Ralph’s rational beliefs (`B(Ralph, Spy(man-in-brown-hat))` and `B(Ralph, ¬Spy(man-on-beach))`) collapse into attributing both `Spy(x)` and `¬Spy(x)` of Ortcutt, while trivial beliefs like `B(Ralph, Spy(the shortest spy))` generate absurd *de re* beliefs about whichever spy is shortest.',
          ],
          bridgeRule:
            'Quantifying into an operator requires referential transparency for the bound variable position; yet relational belief reports lack transparency unless reanalyzed.',
          conclusion:
            'Therefore, either quantifying into belief contexts is unintelligible as a straightforward sentential operator, or relational (*de re*) belief must be rebuilt as a triadic predicate `B(believer, object, attribute)`—whose reliance on intensional attributes Quine himself views with deep ontological skepticism.',
          classicObjection:
            'David Kaplan (1968) objects that quantifying in *is* fully intelligible once we interpret `∃x B(a, Fx)` via existential quantification over internal representations `α` that stand in the *representing* relation `R(α, x, a)` to `x`.',
          counterReply:
            'Quineans maintain that Kaplan’s `R(α, x, a)` relies heavily on vague psychological notions (“vividness”) and intensional/quotational machinery, confirming Quine’s thesis that *de re* belief lacks clean, extensional semantic boundaries.',
          simpleSummaryHi:
            'Quine समझाते हैं कि सामान्य notional belief reports (B(Ralph, p)) में referential opacity होती है, जबकि बाहरी quantifier (∃x B(Ralph, Fx)) सीधे object पर range करता है बिना इस पर निर्भर हुए कि उसे किस नाम से बुलाया गया। Ortcutt केस में अगर हम सीधे exportation कर दें तो Ralph के rational beliefs आपस में टकराते हुए दिखते हैं, इसलिए या तो belief context में quantifying in बेमतलब है या de re belief को triadic predicate के रूप में फिर से बनाना होगा। Kaplan कहते हैं कि vivid internal names R(α, x, a) के ज़रिए quantifying in पूरी तरह समझ में आता है, पर Quineans मानते हैं कि ’vividness’ और intensional machinery बहुत अस्पष्ट हैं।',
        },
        {
          id: 'u2_ar2',
          title: 'Kaplan’s Argument Against Unrestricted Exportation (The Shortest Spy)',
          proponent: 'David Kaplan',
          sourceWork: 'Kaplan (1968), “Quantifying In,” *Synthese* 19(1–2), 178–214',
          premises: [
            'P1: Virtually everyone rationally believes the trivial *de dicto* proposition that *the shortest spy is a spy* (assuming there is a unique shortest spy, say Ortcutt).',
            'P2 (Unrestricted Exportation Hypothesis): For any singular term `t`, `B(a, F(t))` entails `∃x (x = t ∧ B(a, Fx))` (i.e., `a` believes *de re* of `t` that it is `F`).',
            'P3: From P1 and P2, it follows that Ralph holds a *de re* belief about Ortcutt—namely, that Ralph believes *of Ortcutt* that he is a spy—even though Ralph has never met, perceived, or heard of Ortcutt and has no idea who the shortest spy is.',
            'P4: Intuitively, knowing nothing about who the shortest spy is does *not* constitute holding a *de re* belief about Ortcutt (otherwise the FBI could solve espionage merely by exporting trivial tautologies!).',
          ],
          bridgeRule:
            'By *Modus Tollens* from P1, P3, and P4, unrestricted exportation (P2) yields an unacceptable overgeneration of *de re* beliefs.',
          conclusion:
            'Therefore, Exportation must be **restricted**: `B(a, F(α))` licenses quantifying in (`∃x B(a, Fx)`) only when `α` genuinely *represents* `x` to `a`—satisfying denotation, genetic ‘of’-ness, and vividness.',
          classicObjection:
            'Saul Kripke (2011) challenges P4: perhaps *de re* belief reports in ordinary English *do* allow far wider exportation than Kaplan thinks, and the oddity of saying “Ralph believes of Ortcutt that he is a spy” stems from pragmatic misleadingness rather than semantic falsity.',
          counterReply:
            'Defenders of Kaplan insist that semantic *de re* truth requires genuine epistemic/causal contact with the object; otherwise the *de re* / *de dicto* distinction collapses into a trivial grammatical transformation of any true *de dicto* belief.',
          simpleSummaryHi:
            'Kaplan ’shortest spy’ उदाहरण से दिखाते हैं कि हर कोई यह साधारण de dicto बात मानता है कि ’the shortest spy is a spy’, लेकिन अगर Unrestricted Exportation मान लें तो बिना Ortcutt को जाने भी Ralph का Ortcutt के बारे में de re belief बन जाएगा। सीधे शब्दों में, किसी अजनबी के बारे में सिर्फ एक description जान लेने से उसके बारे में de re belief नहीं बनता, इसलिए exportation पर रोक जरूरी है: α को x को denote करना होगा, genetically x का होना होगा, और vivid होना होगा। Kripke (2011) इस पर सवाल उठाते हैं कि शायद आम अंग्रेजी में exportation ज्यादा खुला है और अजीबपन सिर्फ pragmatic है, पर Kaplan के समर्थक कहते हैं कि असली de re सच के लिए epistemic/causal contact जरूरी है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'De Dicto vs. De Re',
          transliteration: 'Latin: “about the saying/word” vs. “about the thing”',
          tradition: 'Medieval Logic & Analytic Philosophy of Language',
          literalMeaning: 'Of the dictum (proposition) vs. of the res (thing)',
          technicalMeaning:
            'The scope and semantic contrast between an attitude directed at a general proposition/description (*de dicto* / notional: `B(∃x Fx)`) and an attitude directed at a specific worldly individual (*de re* / relational: `∃x B(Fx)`).',
          simpleMeaningHi:
            'De Dicto (notional: B(∃x Fx)) का मतलब है किसी सामान्य proposition या description पर विश्वास, जबकि De Re (relational: ∃x B(Fx)) का मतलब है दुनिया के किसी खास व्यक्ति या वस्तु के बारे में सीधा विश्वास। यह De Se (अपने बारे में first-person विश्वास) से अलग है।',
          contrastTerm: 'De Se (First-Personal Self-Locating Attitude)',
          sourceAnchor: 'Quine (1956), pp. 177–187; Kaplan (1968)',
        },
        {
          term: 'Quantifying In',
          tradition: 'Modal & Epistemic Logic (Quine / Kaplan)',
          literalMeaning: 'Binding a variable inside an intensional/opaque clause from outside',
          technicalMeaning:
            'The logical operation `∃x O(...x...)` where an external quantifier binds a variable occurring inside the scope of a modal (`□`) or propositional-attitude (`Believes`) operator—expressing a *de re* claim.',
          simpleMeaningHi:
            'Quantifying In (∃x O(...x...)) वह logical प्रक्रिया है जिसमें बाहर लगा quantifier किसी modal (□) या belief operator के अंदर मौजूद variable को बांधता है ताकि de re दावा व्यक्त किया जा सके। यह narrow-scope notional quantification O(∃x ...x...) से अलग है।',
          contrastTerm: 'Notional / Narrow-Scope Quantification `O(∃x ...x...)`',
          sourceAnchor: 'Quine (1956); Kaplan (1968)',
        },
        {
          term: 'Exportation',
          tradition: 'Epistemic Semantics (Quine / Kaplan / Kripke)',
          literalMeaning: 'Moving a singular term out of an embedded clause to wide scope',
          technicalMeaning:
            'The inference rule moving from an internal *de dicto* report `B(a, F(t))` to an external *de re* report `∃x (x = t ∧ B(a, Fx))`. Restricted by Kaplan (via vividness and ‘of’-ness) to block the *shortest spy* paradox.',
          simpleMeaningHi:
            'Exportation वह नियम है जिससे हम अंदरूनी de dicto रिपोर्ट B(a, F(t)) से बाहरी de re रिपोर्ट ∃x (x = t ∧ B(a, Fx)) निकालते हैं। Kaplan इसे vividness और genetic ’of’-ness से सीमित करते हैं ताकि ’shortest spy’ जैसी अजीब दिक्कतें न आएं।',
          contrastTerm: 'Importation (collapsing wide scope into internal belief)',
          sourceAnchor: 'Quine (1956); Kaplan (1968); Kripke (2011)',
        },
        {
          term: 'Vivid Name / Representation `R(α, x, a)`',
          tradition: 'Kaplanian Fregean Semantics',
          literalMeaning: 'A cognitively rich, causally anchored internal name',
          technicalMeaning:
            'Kaplan’s three-part relation under which internal expression `α` represents object `x` to agent `a`: `α` must (1) **denote** `x`, (2) be **genetically of** `x`, and (3) be **vivid** (cognitively rich and salient) for `a`.',
          simpleMeaningHi:
            'Kaplan का R(α, x, a) बताता है कि कोई अंदरूनी नाम α व्यक्ति a के लिए object x का असली representation कब बनता है: उसे x को denote करना होगा, genetically x से जुड़ा होना होगा, और vivid (दिमाग में स्पष्ट और समृद्ध) होना होगा — न कि ’the shortest spy’ जैसा साधारण tag।',
          contrastTerm: 'Non-vivid Descriptive Tag (e.g., “the shortest spy”)',
          sourceAnchor: 'Kaplan (1968), “Quantifying In,” §§7–9',
        },
      ],
    },
    {
      unitNumber: 3,
      unitTitle: 'Direct Reference',
      whatThisUnitCovers:
        'Unit 3 investigates the clash between **Direct Reference** (the thesis that proper names contribute only their referents, not descriptive senses) and propositional attitude reports. It examines **Saul Kripke’s (1979) “A Puzzle About Belief”**—demonstrating via **Pierre** and **Paderewski** that belief puzzles arise even *without* Millian substitutivity—and **Kripke’s (2011) “Unrestricted Exportation and Some Morals for the Philosophy of Language,”** which challenges Kaplanian acquaintance constraints on *de re* belief reports.',
      simpleIntro:
        'Imagine Pierre, a young man growing up in Paris who hears wonderful stories about "Londres" and truthfully thinks in French, "Londres est jolie." Later, Pierre moves to an ugly neighborhood in London, learns English by immersion without realizing "London" translates "Londres," and concludes, "London is not pretty." Notice: Pierre isn’t confused or illogical, yet translating his French thought seems to say he believes London both IS and IS NOT pretty! Using two brilliant puzzles, Saul Kripke forces us to ask whether direct-reference theories break down inside human belief—or whether the breakdown reveals something deep about how we attribute beliefs at all.',
      simpleIntroHi:
        'Pierre की कल्पना कीजिए, एक फ्रांसीसी नौजवान जो पेरिस में बड़े होते हुए ’Londres’ के बारे में सुंदर कहानियाँ सुनकर फ्रेंच में सच मानता है, ’Londres est jolie’ (लंदन सुंदर है)। बाद में Pierre लंदन के एक बदसूरत इलाके में आकर बस जाता है, बिना यह जाने कि ’London’ ही ’Londres’ का अंग्रेजी अनुवाद है, अंग्रेजी सीखता है और निष्कर्ष निकालता है, ’London is not pretty’। ध्यान दीजिए: Pierre पागल या अतार्किक नहीं है, फिर भी उसकी बातों का अनुवाद करने से लगता है वह मानता है कि लंदन सुंदर है भी और नहीं भी! दो कमाल की पहेलियों से Saul Kripke हमें यह पूछने पर मजबूर करते हैं कि क्या Direct-Reference थ्योरीज़ विश्वास के अंदर टूटती हैं, या फिर समस्या खुद हमारे विश्वास बताने के तरीके में है।',
      readingGuides: [
        {
          citation: 'Kripke, S. A. (1979). A Puzzle About Belief.',
          simpleTakeaway:
            'Kripke’s Pierre puzzle shows that belief troubles aren’t just caused by substituting different names like Superman and Clark Kent—you can trap a completely rational person using translation (Londres/London) or even the exact same name (thinking "Paderewski" the pianist and "Paderewski" the politician are two people)! No simple "anti-substitution" rule can dodge this puzzle.',
          deepInsight:
            'By generating contradictions using only standard disquotation and translation principles—without invoking substitutivity of distinct co-referential names—Kripke demonstrates that anti-Millian critiques targeting Direct Reference miss a deeper fracture in our ordinary belief-attribution practices, leaving philosophers unsure how to formalize rational yet divided belief states.',
          simpleTakeawayHi:
            'Kripke की Pierre पहेली दिखाती है कि विश्वास की मुसीबतें सिर्फ Superman और Clark Kent जैसे अलग नाम बदलने से ही नहीं आतीं—आप एक बिल्कुल समझदार इंसान को अनुवाद (Londres/London) या फिर बिल्कुल एक ही नाम से भी फँसा सकते हैं (जैसे कोई ’Paderewski’ नाम के पियानो वादक को प्रतिभाशाली माने और ’Paderewski’ नाम के राजनेता को बेकार समझे, बिना जाने कि दोनों एक ही व्यक्ति हैं)!',
          deepInsightHi:
            'अलग-अलग co-referential नामों के प्रतिस्थापन के बिना, सिर्फ मानक Disquotation और Translation सिद्धांतों का उपयोग करके विरोधाभास पैदा करके, Kripke दिखाते हैं कि Direct Reference पर हमला करने वाले anti-Millian आलोचक एक गहरी दरार को चूक जाते हैं जो खुद हमारी साधारण belief-attribution प्रथाओं के भीतर मौजूद है।',
        },
        {
          citation: 'Kripke, S. A. (2011). Unrestricted Exportation and Some Morals for the Philosophy of Language.',
          simpleTakeaway:
            'If a famous astronomer says, "I believe the tallest spy in Rome is dangerous," can we immediately say, "Look! There is a real person in Rome whom the astronomer believes is dangerous"? Kripke says no! You cannot automatically "export" a description out into real-world de re belief unless the thinker actually knows or has real contact with that person.',
          deepInsight:
            'Kripke rejects unrestricted exportation from de dicto to de re reports, reviving Russellian acquaintance-like constraints in causal-historical form: purely attributive descriptions (like "the shortest spy") fail to yield genuine de re attitudes about whoever happens to satisfy them without epistemic/cognitive contact.',
          simpleTakeawayHi:
            'अगर कोई मशहूर व्यक्ति कहे, ’मैं मानता हूँ कि रोम का सबसे लंबा जासूस खतरनाक है’, तो क्या हम तुरंत कह सकते हैं, ’देखो, रोम में एक असली इंसान है जिसे वह खतरनाक मानता है’? Kripke कहते हैं कि नहीं! आप किसी कोरे वर्णन को सीधे असली दुनिया के De Re विश्वास में ’export’ नहीं कर सकते, जब तक सोचने वाले का उस व्यक्ति से कोई वास्तविक ज्ञान या संपर्क न हो।',
          deepInsightHi:
            'Kripke De Dicto से De Re में Unrestricted Exportation को खारिज करते हैं और causal-historical रूप में Russellian acquaintance जैसी शर्तों को फिर से लाते हैं: ’सबसे छोटा जासूस’ जैसे शुद्ध attributive descriptions बिना किसी epistemic संपर्क के अपने आप उनके धारक के बारे में वास्तविक De Re विश्वास पैदा नहीं करते।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Direct Reference, Rigidity, and the Threat to Attitude Substitutivity',
          tier: 'Basic',
          simpleBasicsHi:
            'Direct Reference (जो Millianism से जुड़ी है) कहती है कि किसी Proper Name का वाक्य के अर्थ में एक ही योगदान होता है—वह असली व्यक्ति या चीज़ जिसका वह नाम है, न कि कोई Fregean Sense। यह बिल्कुल किसी पार्सल के शिपिंग बारकोड जैसा है जो सिर्फ सामान की तरफ इशारा करता है, न कि अंदर रखे सामान की पूरी लिस्ट वाले मेनिफेस्ट जैसा—जिससे पहली नज़र में लगता है कि ’Cicero’ और ’Tully’ को हमेशा बिना फर्क किए बदला जा सकेगा।',
          simpleDeepHi:
            'Direct Reference दो चीज़ों को मिलाती है जिन्हें अलग समझना ज़रूरी है: (1) सभी संभव दुनियाओं में एक ही चीज़ चुनना (Rigid Designation), और (2) वाक्य के अर्थ (Russellian singular proposition ⟨a, F⟩) में सीधे उस व्यक्ति को डालना, बिना किसी descriptive मध्यस्थ के। भले ही इससे attitude वाक्यों में substitution अटकता दिखता है, Kripke (1979) साबित करते हैं कि पहेली इससे कहीं गहरी है।',
          layer1_whatIsIt:
            '**Direct Reference** (often linked with Millianism) holds that the sole semantic contribution a proper name makes to the proposition expressed by a sentence is the **object it names**—not a Fregean sense or a descriptive condition. Because “Cicero” and “Tully” name the same Roman orator, *“Cicero was bald”* and *“Tully was bald”* express the exact same singular proposition.',
          layer2_whyItMattersAndAnalogy:
            'Compare a proper name to a **shipping barcode** versus a **customs manifest**. A Fregean thinks a name carries a descriptive manifest (“the famous Roman orator who denounced Catiline”), which stays inside the mind when someone reads it. A Direct Reference theorist thinks a name is a bare barcode: it points straight to the item in the warehouse without adding descriptive baggage to the semantic content. The crisis is that if two barcodes point to the same item, why can Tom sincerely affirm one barcode inside “Tom believes…” and reject the other?',
          layer3_deepMechanism:
            'Direct Reference combines two claims that must be carefully distinguished: (1) **Rigid Designation** across possible worlds—a proper name picks out the same individual in every possible world in which that individual exists (unlike a non-rigid definite description like *“the US President in 2024”*); and (2) **Millian Semantic Content**—the proposition expressed by `Fa` is the structured **Russellian singular proposition** `⟨a, F-ness⟩` containing the individual `a` itself rather than a mode of presentation. Together with compositionality, Millianism predicts **Substitutivity of Co-referential Names** in attitude reports (`B(S, Fa) ↔ B(S, Fb)` whenever `a = b`). This makes Direct Reference seem uniquely vulnerable to Frege’s Puzzle—until Kripke (1979) flips the tables!',
          layer4_dialecticalObjections:
            'Anti-Millians (Fregeans and Descriptivists) argue that *“Tom believes Cicero was bald”* and *“Tom believes Tully was bald”* plainly can differ in truth value, refuting Millianism *by modus tollens*. Kripke (1979) replies that this diagnosis is **too quick**: he constructs scenarios where the exact same paradox of contradictory-looking belief attributions arises using **only one name** (via translation, or even the same English name twice!), proving that the puzzle is rooted in our ordinary principles of belief attribution rather than in Direct Reference alone.',
          layer5_expertFrontierAndTrap:
            'Do not confuse **Rigid Designation** with **Direct Reference (Millianism)**. A rigidified definite description like *“the actual inventor of bifocals”* or *“the square root of 81”* is a rigid designator, yet it is **descriptively complex**, not directly referential! Conversely, while Direct Reference implies rigidity, Kripke’s *Naming and Necessity* argued primarily for rigidity and against descriptivism, whereas *“A Puzzle About Belief”* (1979) explicitly remains officially neutral on Millianism while showing that Millianism is not uniquely to blame for attitude puzzles.',
          primarySource:
            'Kripke, Saul A. (1979), “A Puzzle About Belief,” in A. Margalit (ed.), *Meaning and Use*, pp. 239–283.',
          recallAnchor:
            'Direct Reference = bare individual `⟨a, F⟩` in semantic content; distinct from mere rigidity; seemingly breaks substitution, yet Kripke 1979 shows the puzzle runs deeper.',
        },
        {
          id: 'u3_c2',
          name: 'Kripke’s Puzzle About Belief: Pierre and Paderewski',
          tier: 'Intermediate',
          simpleBasicsHi:
            '‘A Puzzle About Belief’ (1979) में Kripke Pierre (जो फ्रेंच में ’Londres’ को सुंदर और अंग्रेजी में ’London’ को बदसूरत मानता है) और Peter (जो एक ही नाम ’Paderewski’ के संगीतकार और राजनेता रूपों को दो अलग लोग समझकर अलग राय रखता है) की मिसाल देते हैं। यह बिल्कुल वैसा है जैसे आप एक ही केतली की कॉफी को एक बार क्रिस्टल के कप में और एक बार पेपर कप में पीकर कहें कि एक बढ़िया है और दूसरी बेकार—इसमें कोई तार्किक गलती नहीं, बस जानकारी टूटी हुई है।',
          simpleDeepHi:
            'Kripke दो अलग नामों के substitution के बिना ही पहेली खड़ी कर देते हैं, सिर्फ दो न्यूनतम नियमों से: (1) Disquotational Principle (DP: अगर कोई सामान्य वक्ता ईमानदारी से ’p’ को सही मानता है, तो वह मानता है कि p), और (2) Principle of Translation (PT: एक भाषा के विश्वास का दूसरी भाषा में सही अनुवाद भी विश्वास बना रहता है)। Paderewski केस तो बिना अनुवाद के, सिर्फ एक नाम पर ही DP से विरोधाभास दिखाकर हमारे विश्वास-कथन के नियमों को ही कटघरे में खड़ा कर देता है।',
          layer1_whatIsIt:
            'In “A Puzzle About Belief” (1979), Kripke introduces **Pierre** (who calls one city pretty in French as *“Londres”* and ugly in English as *“London”*) and **Peter** (who thinks the musician *“Paderewski”* has musical talent while thinking the politician *“Paderewski”* has none). Neither Pierre nor Peter is irrational, yet two ultra-minimal pre-theoretical rules—the **Disquotational Principle** and the **Principle of Translation**—force us to say each believes both `p` and `¬p`.',
          layer2_whyItMattersAndAnalogy:
            'Suppose you taste two unmarked cups of coffee from the same pot—one served in a crystal goblet at a café, one served in a paper cup at a gas station—and judge “This cup is delicious” while judging “That cup is terrible.” You have made no logical error at all; you simply lack the empirical knowledge that both samples are identical. Yet our normal rules for reporting beliefs (“He believes the coffee is delicious” and “He believes the coffee is terrible”) suddenly make a sensible thinker look self-contradictory—even when there is only **one** name, “Paderewski,” in one single language!',
          layer3_deepMechanism:
            'Kripke derives the puzzle without invoking Millian substitution of distinct names, relying solely on: (1) **Disquotational Principle (DP)**: If a normal, reflective speaker of a language `L` sincerely assents to sentence `“p”` (free of indexicals or ambiguity), then she believes that `p` (and similarly in its **Strengthened** form: sincere assent to `“¬p”` shows she believes `¬p`, or failure to assent shows lack of belief); and (2) **Principle of Translation (PT)**: If a sentence in one language expresses a truth, its faithful translation into another language also expresses a truth. In **Pierre’s** case: in Paris he assents to *“Londres est jolie”* → by DP(French) + PT(French→English), *Pierre believes that London is pretty*. Later in London, living in a dreary neighbourhood and learning English directly without connecting *London* to *Londres*, he assents to *“London is not pretty”* → by DP(English), *Pierre believes that London is not pretty*. In **Peter’s Paderewski** case, Kripke eliminates even PT: Peter hears of Paderewski the famous pianist (assents to *“Paderewski had musical talent”*) and separately of Paderewski the Polish prime minister (assuming politicians lack musical talent, assents to *“Paderewski had no musical talent”*). Using **only DP** on a single unambiguous English name, Peter appears to hold contradictory beliefs!',
          layer4_dialecticalObjections:
            'How might we escape Kripke’s puzzle? (a) **Fregeans** try saying Pierre/Peter associate different *senses* with *Londres* vs. *London* or the two uses of *Paderewski*—meaning the name is effectively *ambiguous* (homonymous) in Peter’s idiolect, violating DP’s “no ambiguity” clause. Kripke counters that *“Londres”* is standardly translated as *“London”* and *“Paderewski”* is one univocal public name; splitting public names into private idiolect-senses undermines public communication and translation! (b) **Relativizing to guises / Hidden-Indexicals** saves Pierre’s rationality by distinguishing the *ways* he believes `p` and `¬p`, though Kripke notes this still leaves us unable to answer the simple yes/no question: *“Does Pierre, or does he not, believe that London is pretty?”*',
          layer5_expertFrontierAndTrap:
            'A major exam trap is thinking Kripke (1979) *argues for* a specific solution (like Millianism or Fregeanism). Kripke explicitly presents the paper as an **aporetic puzzle** (*a puzzle about belief*): he deliberately leaves the paradox unresolved to demonstrate that **our ordinary practices of belief attribution break down** in Pierre/Paderewski cases, thereby disarming the standard anti-Millian argument that *only* Direct Reference suffers from substitution failures.',
          primarySource:
            'Kripke, Saul A. (1979), “A Puzzle About Belief,” in A. Margalit (ed.), *Meaning and Use*, pp. 239–283.',
          recallAnchor:
            'Pierre (DP + PT) & Paderewski (DP alone, 1 name) → apparent `B(p) ∧ B(¬p)` in a rational agent without substituting distinct names.',
        },
        {
          id: 'u3_c3',
          name: 'Unrestricted Exportation vs. Restricted Acquaintance/Vividness',
          tier: 'Expert',
          simpleBasicsHi:
            '‘Unrestricted Exportation’ (2011) में Kripke जांचते हैं कि कब हम किसी De Dicto बात (’Ralph मानता है कि जो भी यह पदचिह्न छोड़ गया है वह लंबा है’) को De Re (’कोई ऐसा व्यक्ति है जिसे Ralph लंबा मानता है’) में बदल सकते हैं। जहाँ Quine और Kaplan कहते थे कि बिना किसी चमकदार मानसिक तस्वीर (vividness) के De Re संभव नहीं है, वहीं Kripke पूछते हैं कि क्या रोज़मर्रा की भाषा में कई बार बिना इतनी सख्त शर्त के भी exportation काम नहीं करता?',
          simpleDeepHi:
            'Kripke (2011) विश्लेषण करते हैं कि ’सबसे छोटे जासूस’ जैसे वाक्यों में Exportation क्यों अटकता दिखता है: जहाँ Kaplan इसे गहरे semantic या acquaintance की कमी बताते हैं, वहीं Kripke यह संभावना भी टटोलते हैं कि शायद इनमें से कई अड़चनें पूरी तरह semantic नहीं बल्कि बातचीत के नियमों (pragmatic constraints) से आती हैं—जो फिर भी अनजान attributive वर्णनों के बिना-रोकटोक निर्यात को रोकती हैं।',
          layer1_whatIsIt:
            'In “Unrestricted Exportation and Some Morals for the Philosophy of Language” (2011), Kripke critically re-examines **Exportation**—the move from a *de dicto* report (“Ralph believes that `t` is `F`”) to a *de re* report (“Ralph believes of `t` that it is `F`” / `∃x (x = t ∧ B(r, Fx))`). Whereas Quine (1956) and Kaplan (1968) barred unrestricted exportation using examples like *the shortest spy*, Kripke challenges the supposed epistemic/acquaintance barrier and explores the linguistic and philosophical morals of allowing **unrestricted exportation**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a detective saying, “Whoever left this footprint is over six feet tall.” Kaplan insists the detective has *no* *de re* belief about the actual culprit unless he has a vivid mental file causally tied to that person. Kripke asks: in everyday speech, if the culprit happens to be John, is it really *false* to say “The detective believes of John (under the description ‘whoever left this footprint’) that he is over six feet tall,” or is it merely *misleading* to drop the description when speaking to listeners who will assume the detective knows John personally?',
          layer3_deepMechanism:
            'Kripke (2011) examines the **Exportation Principle**: from *`A` believes that the `G` is `F`* (where `t` denotes `x`), may we infer *`A` believes of `x` that it is `F`* (and quantify in: `∃x B(A, Fx)`)? Quine and Kaplan rejected unrestricted exportation because of cases like *“Ralph believes that the shortest spy is a spy”* or *“George IV wondered whether the author of Waverley was Scott.”* Kripke probes two linked questions: (1) **Does natural-language *de re* belief actually require Kaplanian vividness or Russellian acquaintance?** Kripke points to countless unproblematic *de re* reports involving remote historical figures, future individuals (like *Newman1*), or purely descriptive links where vividness is absent, arguing that Kaplan’s acquaintance requirement is unmotivated and unstable. (2) **Semantics vs. Pragmatics**: If exportation is **semantically unrestricted** (or applies broadly across denoting terms in *believes of* constructions), why does *“Ralph believes of Ortcutt that he is a spy”* sound bizarre when Ralph only knows *“the shortest spy is a spy”*? Because omitting the specific mode/description (*“under the guise of the shortest spy”*) violates **conversational/pragmatic norms** of informativeness, misleading the hearer into thinking Ralph knows Ortcutt more directly—not because the *de re* claim itself violates a deep metaphysical acquaintance constraint!',
          layer4_dialecticalObjections:
            'Critics of unrestricted exportation (neo-Kaplanians and epistemologists of *de re* thought) object that if *“Ralph believes of Ortcutt that he is a spy”* comes out semantically true merely because Ralph believes the triviality *“the shortest spy is a spy,”* then the **de re / de dicto distinction loses its genuine epistemic bite**—every trivial descriptive belief generates infinitely many *de re* beliefs about strangers! Kripke’s analysis replies that the *epistemic* difference (having an observational dossier vs. knowing a description) belongs to epistemology and pragmatics, whereas the *semantic* machinery of *believes of* / quantifying-in need not encode rigid acquaintance thresholds into truth conditions.',
          layer5_expertFrontierAndTrap:
            'Do not assume Kripke (2011) simply endorses naive logical validity from `B(r, ∃!x(Sx ∧ Spy(x)))` to `∃x B(r, Spy(x))` without qualification. Rather, Kripke explores how **unrestricted exportation** works for singular terms/descriptions in ordinary *believes-of* attribution, showing that **what seems like a semantic failure of exportation** (in Quine’s and Kaplan’s puzzles) may instead be a **pragmatic restriction** on conversational omission of guises—a moral parallel to how Millians handle Frege’s Puzzle via pragmatics!',
          primarySource:
            'Kripke, Saul A. (2011), “Unrestricted Exportation and Some Morals for the Philosophy of Language,” in *Philosophical Troubles: Collected Papers Vol. I*, OUP.',
          recallAnchor:
            'Kripke (2011) challenges Kaplan’s vividness/acquaintance threshold: apparent failures of exportation (*shortest spy*) may be pragmatic, not semantic.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_ar1',
          title: 'Kripke’s Disquotational-Translation Argument (The Pierre Paradox)',
          proponent: 'Saul A. Kripke',
          sourceWork: 'Kripke (1979), “A Puzzle About Belief,” in *Meaning and Use*, pp. 239–283',
          premises: [
            'P1 (Disquotational Principle, DP): If a normal, reflective speaker of a language `L` sincerely assents to an unambiguous, indexical-free sentence `“p”` of `L`, then she believes that `p`.',
            'P2 (Principle of Translation, PT): If a sentence of language `L₁` expresses a truth in `L₁`, then any faithful translation of it into language `L₂` expresses a truth in `L₂`.',
            'P3: Monolingual French-speaker Pierre sincerely and reflectively assents to *“Londres est jolie”*; faithfully translated into English, this yields *“Pierre believes that London is pretty.”*',
            'P4: Later in London, having acquired English directly without realizing *London = Londres*, Pierre sincerely and reflectively assents to *“London is not pretty”*; by DP in English, *“Pierre believes that London is not pretty.”*',
          ],
          bridgeRule:
            'Applying DP (French) + PT (French→English) to P3, and DP (English) to P4, yields `Believes(Pierre, London is pretty) ∧ Believes(Pierre, London is not pretty)`.',
          conclusion:
            'Therefore, without assuming Millianism or substituting two distinct co-referential names, our ordinary attribution principles force us to attribute contradictory beliefs (`p` and `¬p`) to a completely logical, rational thinker—leaving us with a genuine paradox about how to report Pierre’s beliefs.',
          classicObjection:
            'A Fregean might claim that *“Londres”* and *“London”* express different senses in Pierre’s mind, so *“London is pretty”* is not a faithful translation of Pierre’s French sentence, blocking PT (P2).',
          counterReply:
            'Kripke replies that standard French–English translation pairs *“Londres”* with *“London”* regardless of private speaker associations; moreover, the **Paderewski** case eliminates P2 (translation) altogether, proving the puzzle does not depend on cross-linguistic translation!',
          simpleSummaryHi:
            'Kripke के Pierre पैराडॉक्स में सिर्फ दो साधारण नियम लगते हैं — Disquotational Principle (DP) और Principle of Translation (PT) — बिना Millianism या दो अलग co-referential नामों के substitution के। Pierre फ्रेंच में ’Londres est jolie’ मानता है (जिसका अंग्रेजी अनुवाद ’London is pretty’ है) और बाद में लंदन में सीधे अंग्रेजी सीखकर ’London is not pretty’ मानता है, जिससे हम पर यह थोप दिया जाता है कि वह एक ही बात को सच और गलत दोनों मानता है। Fregeans कह सकते हैं कि Pierre के दिमाग में दोनों नामों के sense अलग हैं, पर Kripke का जवाब है कि सामान्य अनुवाद निजी विचारों पर नहीं चलता और Paderewski केस तो बिना अनुवाद के ही यही पहेली पैदा कर देता है।',
        },
        {
          id: 'u3_ar2',
          title: 'The Paderewski Argument Against Blaming Substitutivity on Direct Reference',
          proponent: 'Saul A. Kripke',
          sourceWork: 'Kripke (1979), “A Puzzle About Belief,” in *Meaning and Use*, pp. 265–269',
          premises: [
            'P1: Critics of Direct Reference (Millianism) claim that puzzles of apparently contradictory belief attributions arise specifically because Millianism allows substituting distinct co-referential names (like *“Hesperus”* for *“Phosphorus”* or *“Cicero”* for *“Tully”*).',
            'P2 (Paderewski Case): Peter, a monolingual English speaker, encounters the single public name *“Paderewski”* in a musical context and sincerely assents to *“Paderewski had musical talent”*; later he encounters the same name *“Paderewski”* in a political context, falsely assuming there are two distinct people, and sincerely assents to *“Paderewski had no musical talent.”*',
            'P3: By the Disquotational Principle alone—using **zero translation** and **zero substitution of distinct names**—Peter both believes that Paderewski had musical talent and believes that Paderewski had no musical talent.',
          ],
          bridgeRule:
            'Since the exact same paradox arises with one univocal name in one language under DP alone, substitution of distinct co-referential names cannot be the unique or essential source of the paradox.',
          conclusion:
            'Therefore, Frege’s Puzzle / attitude paradoxes cannot be used as a straightforward refutation of Direct Reference (Millianism), because any theory (including Descriptivism and Fregeanism) must confront the exact same breakdown in the Paderewski case.',
          classicObjection:
            'Descriptivists argue that Peter’s two uses of *“Paderewski”* actually function as two **homonymous names** with distinct descriptive senses (*“the Polish pianist”* vs. *“the Polish prime minister”*), violating DP’s no-ambiguity proviso.',
          counterReply:
            'Kripke counters that *“Paderewski”* is one public name referring to one historical person via one causal chain; treating every epistemic confusion as semantic homonymy destroys the distinction between linguistic ambiguity and factual ignorance.',
          simpleSummaryHi:
            'Direct Reference (Millianism) के आलोचक कहते थे कि विरोधाभासी belief reports की पहेली दो अलग co-referential नामों के substitution से आती है, लेकिन Kripke का Paderewski केस इसे खारिज कर देता है। इसमें Peter एक ही अंग्रेजी भाषा के एक ही नाम ’Paderewski’ को संगीत और राजनीति के दो संदर्भों में सुनकर DP के आधार पर विरोधाभासी beliefs रखता दिखता है — यहाँ न कोई अनुवाद है न दो अलग नामों की अदला-बदली। Descriptivists इसे दो homonymous names कहकर टालना चाहते हैं, पर Kripke कहते हैं कि यह एक ही public name है और हर confusion को नया नाम मानना गलत है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Direct Reference (Millianism)',
          tradition: 'Kripkean / Neo-Russellian Philosophy of Language',
          literalMeaning: 'Reference unmediated by descriptive sense',
          technicalMeaning:
            'The semantic doctrine that the meaning/content contributed by a proper name (or indexical) to the proposition expressed by a sentence is strictly its **referent**, yielding singular propositions `⟨x, F⟩`.',
          simpleMeaningHi:
            'Direct Reference (Millianism) मानता है कि वाक्य के proposition में किसी proper name (या indexical) का एकमात्र योगदान उसका referent होता है, जिससे singular proposition ⟨x, F⟩ बनता है। इसमें Fregean Descriptivism की तरह बीच में कोई descriptive sense नहीं होता।',
          contrastTerm: 'Fregean Descriptivism / Sense-Mediated Reference',
          sourceAnchor: 'Kripke (1979), pp. 239–245',
        },
        {
          term: 'Disquotational Principle (DP)',
          tradition: 'Kripke’s Methodology of Belief Attribution',
          literalMeaning: 'Removing quotation marks around an assented sentence to report belief',
          technicalMeaning:
            'The principle that if a normal, reflective speaker sincerely assents to an unambiguous, indexical-free sentence `“p”` of her language, then she believes that `p` (with a strengthened variant covering sincere dissent/non-assent).',
          simpleMeaningHi:
            'Disquotational Principle (DP) कहता है कि अगर कोई समझदार और ईमानदार वक्ता अपनी भाषा के स्पष्ट, indexical-free वाक्य ’p’ से सच्ची सहमति जताता है, तो वह मानता है कि p सच है। यह सीधे कोटेशन हटाकर belief रिपोर्ट करने का आधार है।',
          contrastTerm: 'Pragmatic / Metalogical Guise-Relativized Attribution',
          sourceAnchor: 'Kripke (1979), pp. 248–250',
        },
        {
          term: 'Principle of Translation (PT)',
          tradition: 'Kripke’s Methodology of Belief Attribution',
          literalMeaning: 'Faithful translation preserves truth',
          technicalMeaning:
            'The principle that if a sentence in language `L₁` expresses a truth in `L₁`, then any faithful translation of that sentence into language `L₂` expresses a truth in `L₂`—used in the Pierre puzzle to bridge *“Londres”* and *“London.”*',
          simpleMeaningHi:
            'Principle of Translation (PT) के अनुसार अगर भाषा L₁ का कोई वाक्य सच है, तो भाषा L₂ में उसका सही अनुवाद भी सच होगा। Pierre पहेली में यही नियम फ्रेंच ’Londres est jolie’ को अंग्रेजी ’London is pretty’ से जोड़ता है।',
          contrastTerm: 'Idiolect-Restricted / Non-Translational Reporting',
          sourceAnchor: 'Kripke (1979), pp. 250–255',
        },
        {
          term: 'Unrestricted Exportation',
          tradition: 'Philosophy of Language / De Re Semantics (Kripke 2011)',
          literalMeaning: 'Unconstrained inference from *de dicto* to *de re* belief',
          technicalMeaning:
            'The principle that whenever an agent believes that `t` is `F` (where `t` successfully denotes `x`), one may export `t` to report that the agent believes **of `x`** that it is `F`—without requiring Kaplanian vividness or special acquaintance.',
          simpleMeaningHi:
            'Unrestricted Exportation का मतलब है कि अगर कोई व्यक्ति मानता है कि t, F है (और t सचमुच x को दर्शाता है), तो हम बिना Kaplanian vividness या acquaintance की शर्त रखे सीधे कह सकते हैं कि वह x के बारे में मानता है कि वह F है।',
          contrastTerm: 'Restricted Exportation (Kaplanian Vividness / Acquaintance)',
          sourceAnchor: 'Kripke (2011), *Philosophical Troubles*, Vol. I',
        },
      ],
    },
    {
      unitNumber: 4,
      unitTitle: 'De Se Attitudes',
      whatThisUnitCovers:
        'Unit 4 moves beyond *de dicto* and *de re* to **de se** (“about oneself”) attitudes. It studies **David Lewis’s (1979)** landmark thesis in “Attitudes De Dicto and De Se” that the objects of belief are **properties** (sets of **centred worlds** `⟨w, t, x⟩`) rather than uncentred propositions, alongside his famous **Two Gods**, **Lingens**, and **Heimson–Hume** cases. It then turns to **Ofra Magidor’s (2015) “The Myth of the De Se,”** which dismantles the alleged irreducibility of *de se* attitudes across ignorance, action, sharing, and linguistic arguments.',
      simpleIntro:
        'Picture an amnesiac named Rudolf Lingens trapped in the Stanford library. He reads every encyclopedia in the building until he knows every objective fact in the universe—including the biography of "Rudolf Lingens"! Yet one crucial thing still baffles him: "Wait... am I Rudolf Lingens?" Even knowing all impersonal truths leaves out where I stand inside the map. David Lewis famously argued that this proves "de se" (self-locating) attitudes are fundamentally different from ordinary beliefs—not propositions about the world, but self-attributed properties like "being in Stanford." Yet forty years later, Ofra Magidor pushes back: is "the de se" actually a philosophical myth?',
      simpleIntroHi:
        'स्टैनफोर्ड की लाइब्रेरी में फँसे एक याद्दाश्त खो चुके व्यक्ति Rudolf Lingens की तस्वीर सोचिए। वह वहाँ के हर विश्वकोश को पढ़ डालता है जब तक कि उसे ब्रह्मांड का हर वस्तुनिष्ठ तथ्य पता न चल जाए—यहाँ तक कि ’Rudolf Lingens’ की पूरी जीवनी भी! फिर भी एक बुनियादी बात उसे हैरान किए रहती है: ’रुको... क्या मैं ही Rudolf Lingens हूँ?’ सारे निष्पक्ष (impersonal) सत्य जान लेने के बाद भी यह बात छूट जाती है कि इस नक्शे में ’मैं’ कहाँ खड़ा हूँ! David Lewis ने मशहूर तर्क दिया कि इससे साबित होता है कि De Se (खुद की स्थिति बताने वाले) विचार आम beliefs से बिल्कुल अलग हैं—वे दुनिया के बारे में propositions नहीं, बल्कि खुद को दिए गए गुण हैं, जैसे ’स्टैनफोर्ड में होना’। लेकिन चालीस साल बाद, Ofra Magidor पलटकर पूछती हैं: क्या यह ’De Se’ की खासियत दरअसल एक दार्शनिक मिथक है?',
      readingGuides: [
        {
          citation: 'Lewis, D. (1979). Attitudes De Dicto and De Se.',
          simpleTakeaway:
            'Imagine two omniscient gods who know every objective fact about the universe, yet neither knows which god he himself is! David Lewis uses this gripping story to argue that believing isn’t just picking which possible world we live in—it’s locating yourself inside that world, like dropping a "You Are Here" pin on a shopping-mall map.',
          deepInsight:
            'Lewis replaces traditional propositions (sets of possible worlds) with properties (sets of centered worlds, i.e., world–time–individual triples) as the uniform objects of all attitudes. All de dicto belief reduces to self-ascription of a property (living in a world where P holds), while de se and de re beliefs find unified formal treatment.',
          simpleTakeawayHi:
            'दो सर्वज्ञ देवताओं (Two Gods) की कल्पना कीजिए जो ब्रह्मांड का हर वस्तुनिष्ठ तथ्य जानते हैं, फिर भी दोनों में से कोई यह नहीं जानता कि वह खुद कौन-सा देवता है! David Lewis इस पकड़ लेने वाली कहानी से तर्क देते हैं कि विश्वास करना सिर्फ यह चुनना नहीं है कि हम किस संभव दुनिया में रहते हैं—बल्कि उस दुनिया के भीतर खुद की जगह तय करना है, ठीक जैसे मॉल के नक्शे पर ’You Are Here’ की पिन लगाना।',
          deepInsightHi:
            'Lewis पारंपरिक propositions (possible worlds के समूह) की जगह properties (Centred Worlds, यानी world–time–individual के जोड़े ⟨w, t, x⟩) को सभी attitudes का एक जैसा विषय बना देते हैं। हर De Dicto विश्वास भी एक गुण को खुद से जोड़ने (’ऐसी दुनिया में रहना जहाँ P सच है’) में बदल जाता है, जिससे De Se और De Re दोनों को एक ही औपचारिक ढाँचे में जगह मिलती है।',
        },
        {
          citation: 'Magidor, O. (2015). The Myth of the De Se.',
          simpleTakeaway:
            'Hold on, says Ofra Magidor: maybe "I am making a mess" isn’t uniquely special after all! Think of saying "That man is making a mess" while pointing at someone—if you forget who "that man" is, you face the same puzzle without any "I"! Magidor argues we don’t need Lewis’s centered worlds; ordinary propositions plus special ways of thinking explain everything.',
          deepInsight:
            'Magidor challenges de se exceptionalism by showing that every hallmark puzzle—the library amnesiac, the two gods, and motivational force—recurs for non-first-personal demonstratives and rigid designators whenever an agent lacks a certain mode of presentation. Thus, centered-world semantics lacks distinctive explanatory justification over classic Fregean/Russellian propositionalism.',
          simpleTakeawayHi:
            'थोड़ा ठहरिए, Ofra Magidor कहती हैं: शायद ’मैं गंदगी कर रहा हूँ’ उतना अनोखा और जादुई नहीं है जितना बताया गया! मान लीजिए आप किसी की तरफ इशारा करके कहते हैं ’वह आदमी गंदगी कर रहा है’—अगर आप भूल जाएँ कि ’वह आदमी’ कौन है, तो बिना किसी ’मैं’ के भी वही पहेली खड़ी हो जाती है! Magidor तर्क देती हैं कि हमें Lewis के Centred Worlds की ज़रूरत नहीं; साधारण propositions और सोचने के खास तरीके ही सब कुछ समझा देते हैं।',
          deepInsightHi:
            'Magidor De Se exceptionalism को यह दिखाकर चुनौती देती हैं कि इसकी हर मशहूर पहेली—लाइब्रेरी वाला याद्दाश्त खोया आदमी, दो देवता, और काम करने की प्रेरणा—गैर-प्रथम-पुरुषीय demonstratives (’that man’) और rigid designators पर भी ठीक वैसे ही आती है जब एजेंट के पास सोचने का कोई खास तरीका (mode of presentation) न हो। इसलिए Centred-World semantics के पास क्लासिकल propositionalism के मुकाबले कोई अनूठा स्पष्टीकरण नहीं बचता।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'The Irreducibility of *De Se* Attitudes: Two Gods, Lingens, and Heimson–Hume',
          tier: 'Basic',
          simpleBasicsHi:
            'De Se विचार वे प्रथम-पुरुष (first-person) और अपनी स्थिति बताने वाले विचार हैं—जैसे ’मैं खतरे में हूँ’ या ’मैं गंदगी कर रहा हूँ’—जो किसी तीसरे व्यक्ति के नक्शे से नहीं पकड़े जा सकते। इसे दिल्ली के उस बेहद सटीक GPS मैप की तरह समझिए जिसमें हर सड़क, इमारत और इंसान दिख रहा हो, बस ’You Are Here’ वाला नीला बिंदु गायब हो: आप शहर के बारे में सब जानकर भी यह नहीं जान पाएंगे कि आप खुद कहाँ खड़े हैं!',
          simpleDeepHi:
            '‘Attitudes De Dicto and De Se’ (1979) में David Lewis तीन बड़े उदाहरण देते हैं: (1) Two Gods (जो सारे De Dicto तथ्य जानकर भी नहीं जानते कि वे किस पहाड़ वाले देवता हैं); (2) Rudolf Lingens (जिसे सारी जीवनी पढ़कर भी नहीं पता कि वह खुद कौन है); और (3) Heimson–Hume (पागल Heimson और असली Hume दोनों ’मैं Hume हूँ’ सोचते हुए बिल्कुल एक जैसी De Se स्थिति में हैं, भले एक गलत हो और एक सही)।',
          layer1_whatIsIt:
            'A **de se** attitude is a first-personal, self-locating thought—such as “*I* am in danger,” “*I* live on the tallest mountain,” or “*I* am making a mess”—that seems impossible to capture fully using purely objective, third-personal (*de dicto*) propositions or even standard *de re* attitudes.',
          layer2_whyItMattersAndAnalogy:
            'Imagine looking at a perfectly detailed GPS map of Delhi on your phone that shows every street, building, and person in real time—except the blue “You Are Here” dot is missing! You know every objective fact about Delhi, yet until you know *which* dot on the map is **you**, you cannot figure out whether to turn left or right. That missing “You Are Here” dot is **de se** knowledge.',
          layer3_deepMechanism:
            'In “Attitudes De Dicto and De Se” (1979), David Lewis deploys three decisive thought experiments against traditional propositionalism (the view that belief is a relation to a set of possible worlds): (1) **The Two Gods**: Two gods inhabit the same world `w`; one lives on the tallest mountain throwing manna, the other on the coldest mountain throwing thunderbolts. Both gods know **every true proposition** (every truth about which world `w` is actual—all *de dicto* facts). Yet neither knows **which god he himself is**! Since all *de dicto* beliefs are maxed out, what they lack must be non-propositional *de se* knowledge. (2) **Rudolf Lingens** (adapted from Perry): An amnesiac lost in the Stanford library reads a complete biography of Lingens and a map of the library, knowing all objective facts, yet still lacks the self-locating belief *“I am Rudolf Lingens.”* (3) **Heimson and Hume**: Mad Heimson believes *“I am David Hume,”* while the historical David Hume also believed *“I am David Hume.”* Both seem to be in the exact same cognitive state (self-ascribing *being David Hume*), yet they cannot share a *de dicto* proposition (Hume’s belief is true, Heimson’s is false; and Heimson isn’t believing the absurd necessary falsehood *Heimson = Hume*, nor merely a *de re* falsehood about Hume if Heimson lacks acquaintance with Hume).',
          layer4_dialecticalObjections:
            'Ofra Magidor (2015) challenges every premise of these thought experiments. Against the **Two Gods**, Magidor asks: why stipulate that the gods know *every* non-*de-se* proposition? If propositions are Fregean or structured *de re* propositions, the god on the tallest mountain *lacks ordinary non-de-se knowledge*, such as knowing *of himself* (under a perceptual/third-person mode of presentation) that *that god* throws manna! Against **Heimson and Hume**, Magidor argues they need not share the same semantic *proposition*; sharing a functional/cognitive *character* (“I am Hume”) does not require revising semantics to replace propositions with properties.',
          layer5_expertFrontierAndTrap:
            'A frequent exam mistake is thinking *de se* is simply *de re* where the object happens to be oneself (`∃x (x = a ∧ B(a, Fx))`). Lewis explicitly shows that *de re* belief **about yourself** is *not* enough for *de se* belief! If an amnesiac sees himself on live security video and thinks *“That man’s pants are on fire”*, he holds a **de re** belief about himself (`Believes(a, a, being-on-fire)`), yet he still lacks the **de se** belief *“My pants are on fire”*—and so he doesn’t reach for the fire extinguisher!',
          primarySource:
            'Lewis, David (1979), “Attitudes De Dicto and De Se,” *Philosophical Review* 88(4), 513–543.',
          recallAnchor:
            'Two Gods (omniscient *de dicto*, ignorant *de se*); Heimson & Hume (share *de se* state, differ in truth); *de re* about oneself ≠ *de se*.',
        },
        {
          id: 'u4_c2',
          name: 'Lewis’s Centred Worlds and Self-Ascription of Properties',
          tier: 'Intermediate',
          simpleBasicsHi:
            'इस पहेली को सुलझाने के लिए David Lewis (1979) विश्वास के विषय को एक सपाट हवाई नक्शे (uncentred possible world) से बदलकर एक ऐसे नक्शे में ढालते हैं जिस पर एक खास जगह व समय पर पिन लगी हो—जिसे Centred World ⟨w, t, x⟩ कहते हैं। अब विश्वास करना किसी proposition को सच मानना नहीं, बल्कि खुद को कोई गुण देना (self-ascription of a property) है; जैसे दो देवता यह तो जानते हैं कि दुनिया w कौन-सी है, पर उन्हें यह तय करना है कि उस दुनिया में वे किस पिन x पर बैठे हैं।',
          simpleDeepHi:
            'Lewis के एकीकृत ढाँचे में हर attitude इसी तरह काम करता है: (1) सभी attitudes के विषय properties (centred worlds के समूह) हैं; (2) De Dicto विश्वास इस बात को खुद से जोड़ना है कि ’मैं ऐसी दुनिया में हूँ जहाँ P सच है’; और (3) De Re विश्वास किसी खास acquaintance relation के ज़रिए किसी वस्तु से जुड़ने का गुण खुद को देना है—यानी सभी attitudes मूलतः De Se बन जाते हैं।',
          layer1_whatIsIt:
            'To solve the Two Gods and Heimson–Hume puzzles without abandoning possible-worlds semantics, David Lewis (1979) replaces **propositions** (sets of uncentred possible worlds) with **properties** (sets of **centred worlds**, `⟨w, t, x⟩`—a world `w` paired with a designated time `t` and individual `x`). Believing is no longer holding a proposition true; believing is **self-ascribing a property**—locating oneself among the set of centred worlds compatible with one’s beliefs.',
          layer2_whyItMattersAndAnalogy:
            'If a traditional proposition is like a **flat aerial map** of an entire country, a **centred world** is a map with a **pin** stuck into a specific person at a specific moment (`⟨world, time, you⟩`). The Two Gods already know *which flat map* is the real universe (`w`), so uncentred propositions give them nothing new to learn. What the manna-god needs is to rule out pins placed on the coldest mountain—to self-ascribe the property of *inhabiting the tallest mountain*.',
          layer3_deepMechanism:
            'Lewis’s unified framework accomplishes three dramatic reductions: (1) **Objects of attitudes are properties**: Technically, a property corresponds to the set of possible individuals (or centred worlds `⟨w, x⟩` / `⟨w, t, x⟩` for time-slices) that exemplify it. When Heimson and Hume both think *“I am Hume,”* both self-ascribe the exact same property: `{⟨w, x⟩ : x = Hume in w}`—true for Hume, false for Heimson! (2) **Reduction of *de dicto* to *de se***: Every traditional *de dicto* proposition `P` (a set of uncentred worlds) corresponds to the **inhabitation property** of *inhabiting a world in `P`* (`{⟨w, x⟩ : w ∈ P}`). Thus, **all *de dicto* belief is just a special case of *de se* self-ascription** (all *de dicto* beliefs are *de se*!). (3) **Reduction of *de re* to *de se* via Acquaintance**: How do I believe *of* Ortcutt that he is a spy? According to Lewis, `x` believes *de re* of `y` that `y` is `F` iff `x` bears some **relation of acquaintance** `R` uniquely to `y`, and `x` **self-ascribes** the relational property of *bearing acquaintance relation `R` to a unique individual who is `F`*! (This explains Ortcutt neatly: Ralph bears two distinct acquaintance relations `R₁` [seeing at street] and `R₂` [seeing at beach] to Ortcutt.)',
          layer4_dialecticalObjections:
            'Three key objections target Lewis’s centred-world program: (a) **Communication / Belief Sharing** (Stalnaker, Magidor): If belief content is a property self-ascribed by *you*, then when you say *“I am tired”* and I agree *“Yes, you are tired,”* we cannot be grasping the *same* semantic object! (Lewis accepts this: communication coordinates *de se* states via acquaintance relations rather than literal identical content.) (b) **Acquaintance Vulnerability**: Just as Kripke (2011) attacks Kaplan’s acquaintance condition on *de re* belief, critics argue Lewis’s acquaintance-based reduction of *de re* to *de se* fails for *de re* beliefs about unacquainted objects (e.g., *Newman1* or *the shortest spy*). (c) **Magidor’s (2015) critique**: Centred worlds over-complicate semantics for phenomena already explained by Fregean guises or ordinary *de re* attitudes.',
          layer5_expertFrontierAndTrap:
            'Exam precision check: Does Lewis say *de se* reduces to *de dicto*, or *de dicto* reduces to *de se*? The exact reverse of naive intuition! **Lewis reduces *de dicto* (and *de re*) to *de se*!** Every *de dicto* belief is self-ascribing an *inhabitation property* (`w ∈ P`), and every *de re* belief is self-ascribing a relational acquaintance property (`∃!y (R(self, y) ∧ Fy)`). Yet **not** all *de se* beliefs reduce to *de dicto* (the Two Gods disprove that!).',
          primarySource:
            'Lewis, David (1979), “Attitudes De Dicto and De Se,” *Philosophical Review* 88(4), 513–543.',
          recallAnchor:
            'Centred world `⟨w, t, x⟩` = property; *de dicto* = inhabitation property; *de re* = self-ascribing `R`-acquaintance; all attitudes become *de se*.',
        },
        {
          id: 'u4_c3',
          name: 'Magidor’s “Myth of the *De Se*”: Dismantling Self-Location Exceptionalism',
          tier: 'Expert',
          simpleBasicsHi:
            '‘The Myth of the De Se’ (2015) में Ofra Magidor Perry और Lewis की पूरी इमारत पर हमला करती हैं: जैसे शीशे में ’उस आदमी’ पर मकड़ी देखकर चौंकना और ’खुद पर’ मकड़ी देखकर चौंकना अलग भौतिकी नहीं माँगता, वैसे ही De Se विचारों के लिए कोई क्रांतिकारी नई Centred-World semantics बनाने की ज़रूरत नहीं है। सामान्य propositions में ही सोचने के अलग-अलग रूप (Fregean guises) रख देने से सब कुछ समझा जा सकता है।',
          simpleDeepHi:
            'Magidor De Se के चारों स्तंभों को तोड़ती हैं: Two Gods और Lingens जैसी कहानियाँ सिर्फ इस शर्त पर चलती हैं कि उन्हें हर गैर-De-Se बात पता है—जो पहले से ही अपने पक्ष को मानकर चलने जैसा है; काम करने की प्रेरणा (action) और विचारों को साझा करने के वही मामले ’that guy’ या ’that spot’ जैसे De Hoc demonstratives में भी दिखते हैं; इसलिए साधारण propositionalism बिना Centred Worlds के भी सुरक्षित रहता है।',
          layer1_whatIsIt:
            'In “The Myth of the De Se” (2015), Ofra Magidor argues against the orthodoxy of Perry and Lewis: while first-person thoughts obviously exist, there is **no theoretically significant, irreducible category of *de se* attitudes** that breaks standard propositionalism (*de dicto* / *de re*) or requires centred-world semantics. The alleged specialness of the *de se* rests on double standards and overlooked *de re* resources.',
          layer2_whyItMattersAndAnalogy:
            'Imagine someone claiming that because mirrors make you jump when you see a spider behind “that guy” vs. “me,” we need a revolutionary new physics of *mirror-space*. Magidor says: slow down! Seeing a spider on *that guy* (demonstrative *de hoc*) or on *that spot now* (temporal) works by the exact same cognitive and semantic mechanisms as *me*. Treating “I” as a unique metaphysical rupture is an illusion—a philosophical myth.',
          layer3_deepMechanism:
            'Magidor systematically attacks the four classic pillars used to establish the irreducibility of *de se* attitudes: (1) **Ignorance / Omniscience Cases (Two Gods, Lingens)**: These cases rely on stipulating that the god knows *every* non-*de-se* proposition while lacking *“I live on the tallest mountain.”* Magidor exposes a dilemma: under coarse-grained possible-worlds semantics, *“g₁ throws manna”* (`g₁` = the tallest-mountain god) is *already* known, yet why can’t `g₁` recognize himself as `g₁`? Because he lacks a **guise / *de re* identification** (`This perceiver = g₁`), which is simply an ordinary Fregean/Kaplanian **mode-of-presentation puzzle**—identical in structure to *Hesperus = Phosphorus*, not a uniquely *de se* phenomenon! (2) **Action Explanation (The Bear / Messy Shopper)**: Does rational self-preserving action require *de se* belief (*“I am being attacked”*)? Magidor argues that **non-indexical *de re* beliefs** (plus normal desires or a *self-guise* that works just like any demonstrative guise) can motivate action—and conversely, *de se* belief is *neither necessary nor sufficient* if an agent has unusual desires or dissociative guises. (3) **Belief Sharing / Retention (Heimson–Hume)**: Shared psychological states across different agents (*“I am Hume”*) are paralleled by non-*de-se* demonstratives (*“That is a dog”* spoken at different times/places); sharing a **character** or **cognitive role** does not mean *semantic content* is a centred world rather than a truth-evaluable proposition. (4) **Linguistic Evidence (Obligatory *de se* `PRO`)**: Even *“John hopes [PRO to win]”* can be captured via a standard *de re* attitude about John held under a **first-person mode of presentation** (*self-guise*), keeping propositions intact as uniform objects of attitudes.',
          layer4_dialecticalObjections:
            'Defenders of the *de se* (Lewisian centred-world theorists and Perry-style indexicalists) object that Magidor’s appeal to a **“first-person guise”** inside Fregean or *de re* propositions **smuggles the *de se* back in through the back door**: what makes the first-person guise *first-personal* (rather than an ordinary third-person or demonstrative guise) is precisely its irreducible self-locating role in action and immunity to error through misidentification! Magidor responds that acknowledging an everyday *first-person mode of presentation* (alongside *“this cup”*, *“now”*, *“here”*) concedes nothing to centred-world metaphysics: it treats “I” as one indexical guise among many within a uniform propositional semantics.',
          layer5_expertFrontierAndTrap:
            'Exam precision check: Magidor (2015) is **not** denying that people think first-person thoughts (“I am hungry”) or that *“I”* is an indexical! Her thesis (“the myth of the *de se*”) is **anti-exceptionalist**: she denies that *de se* attitudes form a **sui generis semantic or metaphysical kind** that refutes propositionalism (`Attitude = relation to a proposition`) or forces centred worlds (`⟨w, t, x⟩`) over standard *de dicto* / *de re* frameworks.',
          primarySource:
            'Magidor, Ofra (2015), “The Myth of the De Se,” *Philosophical Perspectives* 29(1), 249–283.',
          recallAnchor:
            'Magidor (2015): *De se* ≠ sui generis; Two Gods = Fregean guise ignorance; action/sharing = parity with *de hoc* demonstratives; propositionalism survives.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_ar1',
          title: 'Lewis’s Two Gods Argument Against Propositionalism',
          proponent: 'David Lewis',
          sourceWork: 'Lewis (1979), “Attitudes De Dicto and De Se,” *Philosophical Review* 88(4), 513–543',
          premises: [
            'P1 (Traditional Propositionalism): All belief consists in holding true a proposition—modeled in standard possible-worlds semantics as a set of uncentred possible worlds.',
            'P2 (Two Gods Scenario): Two omniscient gods inhabit a single actual world `w`; one stands on the tallest mountain throwing manna, the other on the coldest mountain throwing thunderbolts. Both gods know *every* true proposition about which world `w` is actual (every *de dicto* truth).',
            'P3: Despite knowing all propositions, neither god knows *which* of the two gods he himself is (the tallest-mountain god does not know *“I live on the tallest mountain”*).',
            'P4: If P1 were true, then knowing every true proposition would exhaust all possible knowledge/belief, leaving nothing for either god to be ignorant of—contradicting P3.',
          ],
          bridgeRule:
            'By *Modus Tollens* on P1–P4, there exists genuine knowledge/belief (*de se* self-location) that is not captured by uncentred propositions.',
          conclusion:
            'Therefore, traditional propositionalism (P1) is false; the objects of belief are **properties** (sets of **centred worlds** `⟨w, t, x⟩`), and believing is **self-ascribing** a property rather than merely endorsing an uncentred world-proposition.',
          classicObjection:
            'Ofra Magidor (2015) objects that P2–P3 trade on an illicit double standard: if propositions are fine-grained (Fregean or structured *de re* propositions), the god *does* lack non-*de-se* propositions (e.g., *that g₁ lives on the tallest mountain* under a third-person or perceptual mode of presentation).',
          counterReply:
            'Lewisians respond that even if we feed the god fine-grained third-person propositions about `g₁` and `g₂` (including all descriptions of their minds and experiences), an objective gap remains unless the god locates *himself* (`I = g₁`) inside the centred world.',
          simpleSummaryHi:
            'David Lewis के Two Gods तर्क में दो सर्वज्ञ देवता एक ही world w में रहते हैं और दुनिया के हर true de dicto proposition को जानते हैं, फिर भी किसी को नहीं पता कि वह खुद कौन-सा देवता है। इसका मतलब है कि सिर्फ uncentred propositions को मान लेने से सारा ज्ञान या belief पूरा नहीं होता, इसलिए traditional propositionalism गलत है और belief असल में centred worlds ⟨w, t, x⟩ (properties) को खुद पर लागू (self-ascribe) करना है। Ofra Magidor कहती हैं कि fine-grained propositions से यह समस्या हल हो सकती है, पर Lewisians जवाब देते हैं कि third-person विवरण कितने भी बारीक हों, ’मैं कौन हूँ’ वाली first-person जानकारी उनसे नहीं निकलती।',
        },
        {
          id: 'u4_ar2',
          title: 'Magidor’s Parity Argument Against *De Se* Exceptionalism',
          proponent: 'Ofra Magidor',
          sourceWork: 'Magidor (2015), “The Myth of the De Se,” *Philosophical Perspectives* 29(1), 249–283',
          premises: [
            'P1 (*De Se* Exceptionalism): Defenders of irreducible *de se* attitudes claim that cases of ignorance (Two Gods), action-motivation (Bear/Messy Shopper), and belief-sharing (Heimson–Hume) prove that *de se* attitudes cannot be standard propositions and demand centred-world semantics.',
            'P2 (Structural Parity with Non-*De-Se* Cases): Every putative anomaly attributed to “I”-thoughts—failing to connect an internal perceptual file to an objective name (Two Gods vs. *Hesperus/Phosphorus*), needing a practical guise to act, or sharing a cognitive character across distinct truth conditions (*“That man is a spy”* spoken in two rooms)—occurs identically with ordinary *de re* and *de hoc* demonstrative beliefs.',
            'P3: Ordinary *de re* and demonstrative anomalies are standardly handled within propositionalism (via Fregean modes of presentation or structured *de re* propositions + pragmatics/cognitive roles) without abandoning propositions for centred worlds.',
          ],
          bridgeRule:
            'By theoretical parsimony and parity of treatment (P2 + P3), whatever semantic/cognitive apparatus handles ordinary *de re* and demonstrative guises handles first-person (“I”) cases as well.',
          conclusion:
            'Therefore, there is no theoretically distinct, irreducible category of *de se* attitudes requiring centred-world semantics; the *de se* is a philosophical myth.',
          classicObjection:
            'Centred-world defenders contend that *“I”* has a uniquely immediate link to intentional agency (Perry’s essential indexical) and immunity to error through misidentification that ordinary demonstratives (*“that”*) lack.',
          counterReply:
            'Magidor replies that agency depends on an intricate cluster of perceptual, motivational, and bodily dispositions—not a magic semantic property of centred worlds—and ordinary demonstratives (*“now,” “here,” “this body”*) exhibit analogous action-guiding immediacy.',
          simpleSummaryHi:
            'Ofra Magidor का parity argument कहता है कि ’मैं’ (de se) वाले विचारों में जो खास समस्याएं गिनाई जाती हैं — जैसे Two Gods की अनभिज्ञता, action motivation, या Heimson–Hume — वैसी ही समस्याएं आम de re और demonstrative (’that’) विचारों में भी होती हैं। जब आम de re और demonstrative guises को propositionalism के अंदर ही (Fregean modes या structured propositions से) संभाल लिया जाता है, तो de se के लिए अलग centred-world semantics बनाने की कोई जरूरत नहीं है। Centred-world के समर्थक कहते हैं कि ’I’ का सीधा संबंध agency से है, पर Magidor का जवाब है कि agency हमारी perceptual और bodily dispositions से आती है, किसी जादुई semantic property से नहीं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'De Se Attitude',
          transliteration: 'Latin: “about oneself”',
          tradition: 'Philosophy of Mind & Language (Lewis / Perry)',
          literalMeaning: 'Concerning the self',
          technicalMeaning:
            'A first-personal, self-locating attitude (canonically expressed using “I” or indirect reflexive “he himself” / `PRO`) in which an agent attributes a property or condition directly to herself *as herself*.',
          simpleMeaningHi:
            'De Se Attitude ऐसा first-personal, self-locating विचार है (जिसे ’I’ या ’he himself’ / PRO से जताते हैं) जिसमें कोई व्यक्ति खुद को ’मैं’ के रूप में पहचानते हुए अपने ऊपर कोई गुण लागू करता है। यह सामान्य de dicto और third-person de re विश्वासों से अलग है।',
          contrastTerm: 'De Dicto (Propositional) / De Re (Third-Personal Object-Directed)',
          sourceAnchor: 'Lewis (1979), pp. 513–520',
        },
        {
          term: 'Centred World `⟨w, t, x⟩`',
          tradition: 'Lewisian Possible-Worlds Semantics',
          literalMeaning: 'A possible world anchored on a specific agent and time',
          technicalMeaning:
            'An ordered pair `⟨w, x⟩` (or triple `⟨w, t, x⟩`) consisting of a possible world `w` and a designated individual/time-slice `x` (at `t`) inhabiting `w`. Sets of centred worlds represent **properties** and serve as the objects of *de se* attitudes.',
          simpleMeaningHi:
            'Centred World ⟨w, t, x⟩ ऐसा possible world w है जो किसी खास व्यक्ति x और समय t पर केंद्रित (anchored) होता है। Lewis के मॉडल में ऐसे centred worlds के sets properties को दर्शाते हैं और uncentred worlds के उलट de se विश्वासों के विषय बनते हैं।',
          contrastTerm: 'Uncentred Possible World `w` (representing a *de dicto* proposition)',
          sourceAnchor: 'Lewis (1979), pp. 531–535',
        },
        {
          term: 'Self-Ascription of Properties',
          tradition: 'David Lewis (1979)',
          literalMeaning: 'Attributing a property to oneself',
          technicalMeaning:
            'Lewis’s unified definition of belief: to believe is not to stand in a relation to an abstract proposition, but to **self-ascribe a property** (narrowing down the set of centred worlds one might inhabit). *De dicto* and *de re* attitudes are special cases.',
          simpleMeaningHi:
            'Lewis के अनुसार belief का मतलब किसी abstract proposition से रिश्ता जोड़ना (Propositionalism) नहीं, बल्कि खुद पर किसी property को लागू करना (self-ascription) है — यानी उन centred worlds को सीमित करना जिनमें आप हो सकते हैं।',
          contrastTerm: 'Propositionalism (Belief as Relation to a Truth-Evaluable Proposition)',
          sourceAnchor: 'Lewis (1979), pp. 518–525',
        },
        {
          term: 'Myth of the *De Se* (First-Person Guise Reduction)',
          tradition: 'Ofra Magidor (2015) / Anti-Exceptionalism',
          literalMeaning: 'Denial that *de se* attitudes form a special semantic kind',
          technicalMeaning:
            'Magidor’s thesis that putatively special *de se* phenomena (Two Gods, action motivation, Heimson–Hume, `PRO`) reduce without remainder to ordinary *de dicto* / *de re* propositional attitudes grasped under standard Fregean or cognitive modes of presentation.',
          simpleMeaningHi:
            'Myth of the De Se Ofra Magidor का दावा है कि जिन घटनाओं को खास de se माना जाता है (Two Gods, action motivation, Heimson–Hume, PRO), वे असल में बिना centred-world semantics के ही सामान्य de dicto/de re propositions और guises से पूरी तरह समझाई जा सकती हैं।',
          contrastTerm: '*De Se* Irreducibility / Centred-World Semantics',
          sourceAnchor: 'Magidor (2015), pp. 249–283',
        },
      ],
    },
  ],
  assessments: {
    mcqs: [
      {
        id: 'mcq_u1_1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Frege’s Puzzle in Attitude Reports',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§1–3',
        stem: 'According to Michael Nelson’s SEP survey, why does Frege’s Puzzle become especially acute inside propositional attitude reports like “Hammurabi believed that Hesperus is visible in the evening” vs. “Hammurabi believed that Phosphorus is visible in the evening”?',
        stemHi: 'Michael Nelson के SEP सर्वे के अनुसार, ’Hammurabi believed that Hesperus is visible in the evening’ बनाम ’Hammurabi believed that Phosphorus is visible in the evening’ जैसे propositional attitude reports में Frege’s Puzzle खास तौर पर तीखा क्यों हो जाता है?',
        options: [
          'Because Naive Millianism, Compositionality, and Substitutivity Salva Veritate jointly predict both reports must share the same truth value, yet intuitively one is true and the other is false.',
          'Because “Hesperus” and “Phosphorus” refer to two distinct celestial bodies at different times of day, making substitution empirically unsound.',
          'Because proper names inside “that”-clauses lose all semantic value and function strictly as meaningless syntactic place-holders.',
          'Because Hammurabi lacked any causal contact with Venus, preventing him from holding any belief whatsoever about either planet.',
        ],
        optionsHi: [
          'क्योंकि Naive Millianism, Compositionality, और Substitutivity Salva Veritate मिलकर कहते हैं कि दोनों reports का truth value एक ही होना चाहिए, जबकि सहज बुद्धि (intuition) से एक सच और दूसरा गलत लगता है।',
          'क्योंकि ’Hesperus’ और ’Phosphorus’ दिन के अलग-अलग समय पर दो अलग खगोलीय पिंडों को refer करते हैं, जिससे substitution तथ्यात्मक रूप से गलत है।',
          'क्योंकि ’that’-clauses के अंदर proper names अपना सारा semantic value खो देते हैं और सिर्फ बेमतलब syntactic place-holders बन जाते हैं।',
          'क्योंकि Hammurabi का Venus के साथ कोई causal संपर्क नहीं था, जिससे वह किसी भी ग्रह के बारे में कोई belief नहीं रख सकता था।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Frege’s Puzzle generates an inconsistent triad: if a name’s sole semantic content is its referent (Millianism) and sentence content is compositional, then co-referential names like “Hesperus” and “Phosphorus” ought to substitute salva veritate inside belief reports—yet Hammurabi’s evening vs. morning beliefs diverge intuitively in truth value.',
        teachingTakeaway:
          'Frege’s Puzzle in attitude contexts pits Millianism + Compositionality + Substitutivity against our intuitive truth-value judgments.',
        explanationHi:
          'सही उत्तर (A) है क्योंकि Frege’s Puzzle एक inconsistent triad बनाता है: अगर नाम का मतलब सिर्फ उसका referent है (Millianism) और अर्थ compositional है, तो ’Hesperus’ और ’Phosphorus’ को बदलने पर truth value नहीं बदलना चाहिए, जबकि intuition उलटा कहता है। यही टकराव propositional attitude reports की मुख्य समस्या है।',
        distractorAnalysis: {
          1: {
            trapName: 'Referential Confusion Trap',
            whyTempting: 'Hesperus appears in the evening and Phosphorus in the morning, tempting beginners to treat them as different objects.',
            refutation: 'Both names denote the exact same planet, Venus; if they named distinct objects, there would be no puzzle about co-reference at all.',
          },
          2: {
            trapName: 'Semantic Void Misreading',
            whyTempting: 'Students hearing that words “shift” in indirect contexts sometimes think names lose reference altogether.',
            refutation: 'Even in Frege’s indirect discourse, names retain a semantic value—their customary sense serves as their indirect reference.',
          },
          3: {
            trapName: 'Spurious Acquaintance Condition',
            whyTempting: 'Conflates Frege’s Puzzle about modes of presentation with Kaplan’s later causal-genetic condition on de re belief.',
            refutation: 'Hammurabi directly observed Venus in the evening and morning skies; his problem is cognitive non-identification, not lack of causal contact.',
          },
        },
      },
      {
        id: 'mcq_u1_2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Referential Opacity and Hyperintensionality',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§1–2',
        stem: 'Consider the following two statements about propositional attitude reports:\nAssertion [A]: Propositional attitude contexts created by verbs like “believes” are not merely intensional, but hyperintensional.\nReason [R]: Even necessarily co-extensional expressions or logically equivalent sentences (such as “2 + 2 = 4” and Fermat’s Last Theorem) cannot be freely substituted salva veritate inside “S believes that…”.\nChoose the correct option:',
        stemHi: 'Propositional attitude reports के बारे में नीचे दिए दो कथनों पर विचार करें:\nAssertion [A]: ’believes’ जैसी क्रियाओं से बनने वाले propositional attitude contexts सिर्फ intensional नहीं, बल्कि hyperintensional होते हैं।\nReason [R]: यहाँ तक कि necessarily co-extensional या logically equivalent वाक्य भी (जैसे ’2 + 2 = 4’ और Fermat’s Last Theorem) ’S believes that...’ के अंदर salva veritate नहीं बदले जा सकते।\nसही विकल्प चुनें:',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Hyperintensionality is defined precisely by sensitivity to distinctions finer than necessary (possible-worlds) equivalence. Because someone can believe “2 + 2 = 4” without believing every mathematical truth—even though both hold in all possible worlds—attitude contexts fail substitution of necessarily equivalents, making [R] the exact explanation of [A].',
        teachingTakeaway:
          'Intensionality = sensitive to contingency across worlds; Hyperintensionality = sensitive even among necessary equivalents.',
        explanationHi:
          'सही उत्तर (B) है। Hyperintensionality की परिभाषा ही यह है कि ऐसा संदर्भ possible-worlds equivalence से भी ज्यादा बारीक फर्क देखता है। कोई व्यक्ति ’2 + 2 = 4’ पर विश्वास कर सकता है बिना Fermat’s Last Theorem को जाने, भले ही दोनों हर possible world में सच हों।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Disconnect Trap',
            whyTempting: 'Students recognize both claims as true from the syllabus but hesitate over whether [R] actually defines hyperintensionality.',
            refutation: '[R] states the exact criterion distinguishing hyperintensional contexts from merely modal-intensional contexts like “necessarily.”',
          },
          2: {
            trapName: 'Logical Omniscience Trap',
            whyTempting: 'Under pure possible-worlds semantics, all necessary truths denote the same set of worlds W, tempting one to deny [R].',
            refutation: 'Logical omniscience is a notorious flaw of coarse-grained possible-worlds semantics, not a true feature of natural-language belief reports.',
          },
          3: {
            trapName: 'Modal Collapse Trap',
            whyTempting: 'Assumes all non-extensional operators are simply intensional.',
            refutation: 'Modal operators like □ are intensional without being hyperintensional; belief verbs go further and block necessary equivalents too.',
          },
        },
      },
      {
        id: 'mcq_u1_3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Fregean Shift vs. Naive Russellianism & Hidden Indexicals',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§3–5',
        stem: 'Which of the following statements accurately characterize the major competing theories of propositional attitude reports surveyed by Michael Nelson?\nI. On Frege’s view, an expression inside “S believes that…” refers to its customary sense (*ungerade Bedeutung*).\nII. On Naive Russellianism (Salmon/Soames), “Lois believes Superman flies” and “Lois believes Clark Kent flies” have different semantic truth values.\nIII. Hidden-indexical theories treat “believes” as a three-place relation involving an agent, a Russellian proposition, and a contextually supplied mode of presentation.\nSelect the correct combination:',
        stemHi: 'Michael Nelson द्वारा सर्वे किए गए propositional attitude reports के प्रमुख सिद्धांतों के बारे में इनमें से कौन-से कथन सही हैं?\nI. Frege के अनुसार, ’S believes that...’ के अंदर कोई शब्द अपने customary sense (ungerade Bedeutung) को refer करता है।\nII. Naive Russellianism (Salmon/Soames) के अनुसार, ’Lois believes Superman flies’ और ’Lois believes Clark Kent flies’ के semantic truth values अलग-अलग होते हैं।\nIII. Hidden-indexical theories ’believes’ को तीन हिस्सों का रिश्ता मानती हैं: agent, Russellian proposition, और context से मिलने वाला mode of presentation।\nसही मेल चुनें:',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II, और III तीनों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and III are accurate: Frege holds that embedded expressions refer to their customary senses, and hidden-indexical theorists add a covert third argument place for modes of presentation/guises. Statement II is false: Naive Russellians insist that both reports express the *exact same* truth value (both true!) and explain the felt difference pragmatically.',
        teachingTakeaway:
          'Naive Russellians bite the semantic bullet (both reports are true) and offload guise differences onto pragmatics.',
        explanationHi:
          'सही उत्तर (C) है क्योंकि कथन I और III बिल्कुल सही हैं। कथन II गलत है क्योंकि Naive Russellians मानते हैं कि दोनों reports का semantic truth value एक ही (सच) होता है, और फर्क सिर्फ pragmatics की वजह से महसूस होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Russellian Conflation Trap',
            whyTempting: 'Since Naive Russellians explain *why* one report sounds false, students mistakenly think they treat it as semantically false.',
            refutation: 'Naive Russellianism denies any semantic truth-value divergence between substitutions of co-referential names; the divergence is strictly pragmatic.',
          },
          1: {
            trapName: 'Fregean Omission Trap',
            whyTempting: 'Confuses hidden-indexical theories with Frege while misreading Naive Russellianism.',
            refutation: 'Statement I is the core of Frege’s indirect-reference solution, while Statement II flatly contradicts Naive Russellianism.',
          },
          3: {
            trapName: 'Blanket Endorsement Trap',
            whyTempting: 'All three sentences use authentic terminology from Nelson’s SEP article.',
            refutation: 'Statement II reverses the signature thesis of Naive Russellianism (Salmon & Soames).',
          },
        },
      },
      {
        id: 'mcq_u1_4',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Failure of Leibniz’s Law and Existential Generalization in Opaque Contexts',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§1–2',
        stem: 'Let `B(s, φ)` denote “Subject `s` believes that `φ`.” Which pair of classical inference schemas BOTH characteristically fail when `B(s, ...)` creates a referentially opaque context?',
        stemHi: 'मान लें B(s, φ) का अर्थ है ’Subject s believes that φ’ । जब B(s, ...) एक referentially opaque संदर्भ बनाता है, तो classical inference के कौन-से दो नियम खास तौर पर फेल हो जाते हैं?',
        options: [
          'Modus Ponens `(P, P → Q ⊢ Q)` and Universal Instantiation `(∀x Fx ⊢ Fa)` outside attitude scope',
          'Disjunction Introduction `(P ⊢ P ∨ Q)` and Double Negation Elimination `(¬¬P ⊢ P)` in extensional sentences',
          'Conjunction Simplification `(P ∧ Q ⊢ P)` and Modus Tollens `(P → Q, ¬Q ⊢ ¬P)` outside attitude scope',
          'Substitutivity of Identicals `(a = b, B(s, Fa) ⊢ B(s, Fb))` and Existential Generalization `(B(s, Fa) ⊢ ∃x B(s, Fx))`',
        ],
        optionsHi: [
          'Attitude scope के बाहर Modus Ponens (P, P → Q ⊢ Q) और Universal Instantiation (∀x Fx ⊢ Fa)',
          'Extensional वाक्यों में Disjunction Introduction (P ⊢ P ∨ Q) और Double Negation Elimination (¬¬P ⊢ P)',
          'Attitude scope के बाहर Conjunction Simplification (P ∧ Q ⊢ P) और Modus Tollens (P → Q, ¬Q ⊢ ¬P)',
          'Substitutivity of Identicals (a = b, B(s, Fa) ⊢ B(s, Fb)) और Existential Generalization (B(s, Fa) ⊢ ∃x B(s, Fx))',
        ],
        correctIndex: 3,
        correctExplanation:
          'Referential opacity is canonically diagnosed by the failure of (1) Substitutivity of Identicals (Leibniz’s Law) inside the attitude operator—since `a = b` and `B(s, Fa)` do not guarantee `B(s, Fb)`—and (2) Existential Generalization from inside the operator, since believing something about Santa Claus or an unspecific detective description need not warrant `∃x B(s, Fx)`.',
        teachingTakeaway:
          'The two classic diagnostic tests for referential opacity are failure of Leibniz’s Law and failure of Existential Generalization.',
        explanationHi:
          'सही उत्तर (D) है। Referential opacity की दो क्लासिक पहचान यही हैं: Leibniz’s Law (Substitutivity of Identicals) का फेल होना और attitude के अंदर से Existential Generalization का फेल होना। ये दोनों नियम opaque contexts में काम नहीं करते।',
        distractorAnalysis: {
          0: {
            trapName: 'Extensional Rules Trap',
            whyTempting: 'Mentions logical rules with quantifiers, mimicking opacity vocabulary.',
            refutation: 'Rules operating *outside* any attitude operator remain completely valid in classical extensional logic.',
          },
          1: {
            trapName: 'Propositional Connective Trap',
            whyTempting: 'Students sometimes think all classical rules fail near attitude verbs.',
            refutation: 'Extensional propositional connectives outside attitude clauses are untouched by referential opacity.',
          },
          2: {
            trapName: 'General Logic Confusion',
            whyTempting: 'Cites valid classical deduction schemas unrelated to singular-term reference.',
            refutation: 'Referential opacity specifically concerns singular terms, identity (`a = b`), and variable binding across attitude boundaries.',
          },
        },
      },
      {
        id: 'mcq_u1_5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Davidson’s Semantic Innocence Objection to Frege',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §3',
        stem: 'In Nelson’s discussion of Frege’s indirect-reference solution, what is the primary charge leveled by Donald Davidson’s “semantic innocence” objection?',
        stemHi: 'Frege के indirect-reference समाधान पर Nelson की चर्चा में, Donald Davidson के ’semantic innocence’ objection का मुख्य आरोप क्या है?',
        options: [
          'It is implausible that expressions change their ordinary semantic reference simply because they appear inside an attitude “that”-clause, and iterated embeddings generate an infinite hierarchy of indirect senses.',
          'Frege mistakenly holds that names have no sense in ordinary non-attitude sentences.',
          'Frege’s distinction between *Sinn* and *Bedeutung* reduces propositions to subjective mental images (*Vorstellungen*).',
          'Frege forbids the use of definite descriptions inside propositional attitude reports.',
        ],
        optionsHi: [
          'यह मानना अटपटा है कि सिर्फ attitude के ’that’-clause में आ जाने से शब्दों का सामान्य semantic reference बदल जाता है, और बार-बार embedding करने पर indirect senses की infinite hierarchy बन जाती है।',
          'Frege गलती से मानते हैं कि सामान्य गैर-attitude वाक्यों में नामों का कोई sense नहीं होता।',
          'Frege का Sinn और Bedeutung का फर्क propositions को निजी mental images (Vorstellungen) तक सीमित कर देता है।',
          'Frege propositional attitude reports के अंदर definite descriptions के इस्तेमाल पर रोक लगाते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Davidson argued for “semantic innocence”: words in “that”-clauses ought to retain their ordinary meanings/referents rather than undergoing systematic reference-shifts. Moreover, Frege’s shift creates an infinite hierarchy of higher-order senses under iterated attitude verbs (“Alice believes that Bob believes that…”).',
        teachingTakeaway:
          'Semantic innocence = words keep their normal semantic values inside embedded “that”-clauses; Frege’s shift violates it.',
        explanationHi:
          'सही उत्तर (A) है। Davidson का ’semantic innocence’ सिद्धांत कहता है कि ’that’-clauses के अंदर भी शब्दों के सामान्य अर्थ और referents वही रहने चाहिए। Frege का reference-shift इस नियम को तोड़ता है और iterated attitude reports में senses की अनंत सीढ़ी (infinite hierarchy) खड़ा कर देता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Inverted Frege Trap',
            whyTempting: 'Reverses Frege’s thesis about where sense vs. reference sits.',
            refutation: 'For Frege, names *always* have a sense (*Sinn*) in ordinary sentences; the shift in indirect contexts makes that customary sense become the *reference* (*Bedeutung*).',
          },
          2: {
            trapName: 'Psychologism Trap',
            whyTempting: 'Confuses Fregean *Sinn* with psychological ideas (*Vorstellungen*).',
            refutation: 'Frege sharply distinguishes objective, public *Sinn* from private, subjective *Vorstellung*.',
          },
          3: {
            trapName: 'Scope Prohibition Trap',
            whyTempting: 'Sounds like a plausible technical restriction.',
            refutation: 'Frege freely analyzes definite descriptions inside attitude clauses—they too shift to their customary senses.',
          },
        },
      },
      {
        id: 'mcq_u2_1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Notional (De Dicto) vs. Relational (De Re) Ambiguity',
        sourceAnchor: 'Quine (1956), “Quantifiers and Propositional Attitudes,” pp. 177–179',
        stem: 'In Quine’s (1956) famous contrast between notional and relational readings of “Ernest is hunting lions” or “Ralph believes someone is a spy,” what distinguishes the *de re* (relational) reading from the *de dicto* (notional) reading?',
        stemHi: 'Quine (1956) के ’Ernest is hunting lions’ या ’Ralph believes someone is a spy’ के notional और relational अर्थों के फर्क में, de re (relational) अर्थ de dicto (notional) अर्थ से कैसे अलग है?',
        options: [
          'The *de re* reading asserts that the agent’s belief is always true, whereas the *de dicto* reading asserts it is false.',
          'The *de re* reading locates a real, specific individual outside the scope of the attitude verb (`∃x B(r, Sx)`), whereas the *de dicto* reading keeps the existential claim inside the attitude (`B(r, ∃x Sx)`) without committing to any particular object.',
          'The *de re* reading applies only to fictional objects, whereas the *de dicto* reading applies only to physical objects.',
          'The *de re* reading eliminates all quantifiers from natural language, whereas the *de dicto* reading introduces modal operators.',
        ],
        optionsHi: [
          'De re अर्थ कहता है कि agent का विश्वास हमेशा सच है, जबकि de dicto अर्थ कहता है कि वह गलत है।',
          'De re अर्थ attitude verb के बाहर एक असली, खास व्यक्ति को रखता है (∃x B(r, Sx)), जबकि de dicto अर्थ existential दावे को attitude के अंदर ही रखता है (B(r, ∃x Sx)) किसी खास व्यक्ति से जुड़े बिना।',
          'De re अर्थ सिर्फ काल्पनिक चीजों पर लागू होता है, जबकि de dicto अर्थ सिर्फ भौतिक चीजों पर।',
          'De re अर्थ भाषा से सभी quantifiers हटा देता है, जबकि de dicto अर्थ modal operators जोड़ता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'On Quine’s relational (*de re*) reading, there exists a particular individual `x` such that Ralph believes `x` to be a spy (`∃x B(r, Sx)`). On the notional (*de dicto*) reading, Ralph merely believes the general existential proposition that espionage exists (`B(r, ∃x Sx)`), with no specific suspect in mind.',
        teachingTakeaway:
          '*De re* = wide-scope quantifier (`∃x B(Fx)`, relational); *De dicto* = narrow-scope quantifier (`B(∃x Fx)`, notional).',
        explanationHi:
          'सही उत्तर (B) है। Quine के अनुसार relational (de re) अर्थ में wide-scope quantifier होता है (∃x B(r, Sx)) जो किसी खास व्यक्ति की ओर इशारा करता है, जबकि notional (de dicto) अर्थ में narrow-scope quantifier (B(r, ∃x Sx)) सिर्फ यह सामान्य विश्वास दिखाता है कि कोई न कोई जासूस है।',
        distractorAnalysis: {
          0: {
            trapName: 'Factivity Trap',
            whyTempting: 'Since *de re* requires the object `x` to exist, beginners assume the predicate `Fx` attributed to `x` must also be true.',
            refutation: 'Ralph can hold a *false* *de re* belief about Ortcutt (believing *of Ortcutt* that he is a spy when Ortcutt is innocent); *de re* requires `x` to exist, not `Fx` to be true.',
          },
          2: {
            trapName: 'Ontological Inversion Trap',
            whyTempting: 'Flips the existential commitment of the two readings.',
            refutation: 'Precisely the reverse: *de re* commits to a real existing *res* (`∃x`), whereas *de dicto* hunting of unicorns/lions requires no real object.',
          },
          3: {
            trapName: 'Eliminativist Confusion Trap',
            whyTempting: 'Mixes up Quine’s skepticism about intensions with the scope contrast itself.',
            refutation: 'The *de re* / *de dicto* contrast is explicitly formulated using existential quantifier scope relative to the attitude verb.',
          },
        },
      },
      {
        id: 'mcq_u2_2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Scope Ambiguity with Definite Descriptions',
        sourceAnchor: 'Quine (1956); Kaplan (1968), “Quantifying In,” §§1–4',
        stem: 'Which pair of formulas accurately represents the **de dicto** (narrow-scope) vs. **de re** (wide-scope) Russellian readings of “Ralph believes that the shortest spy is a spy” (abbreviating `Ux` for “`x` is uniquely the shortest spy” and `Sx` for “`x` is a spy”)?',
        stemHi: '’Ralph believes that the shortest spy is a spy’ के **de dicto** (narrow-scope) बनाम **de re** (wide-scope) Russellian अर्थों को कौन-सा फॉर्मूला जोड़ा सही दिखाता है (जहाँ Ux = ’x अकेला सबसे छोटा जासूस है’ और Sx = ’x जासूस है’)?',
        options: [
          '*De dicto*: `∃x (Ux ∧ B(r, Sx))`  |  *De re*: `B(r, ∃x (Ux ∧ Sx))`',
          '*De dicto*: `∀x (Ux → Sx)`  |  *De re*: `∃x ¬B(r, Sx)`',
          '*De dicto*: `B(r, ∃x (Ux ∧ Sx))`  |  *De re*: `∃x (Ux ∧ B(r, Sx))`',
          '*De dicto*: `B(r, S(r))`  |  *De re*: `B(r, ∀x Sx)`',
        ],
        optionsHi: [
          'De dicto: ∃x (Ux ∧ B(r, Sx))  |  De re: B(r, ∃x (Ux ∧ Sx)) (दोनों उलटे लिखे हैं)',
          'De dicto: ∀x (Ux → Sx)  |  De re: ∃x ¬B(r, Sx) (गलत रूप)',
          'De dicto: B(r, ∃x (Ux ∧ Sx))  |  De re: ∃x (Ux ∧ B(r, Sx)) (सही narrow बनाम wide scope)',
          'De dicto: B(r, S(r))  |  De re: B(r, ∀x Sx) (असंबंधित रूप)',
        ],
        correctIndex: 2,
        correctExplanation:
          'In the *de dicto* reading, the existential quantifier binding the unique shortest spy falls *inside* the belief operator: `B(r, ∃x (Ux ∧ Sx))`. In the *de re* reading, the quantifier takes *wide scope* outside the belief operator: `∃x (Ux ∧ B(r, Sx))`, meaning there is a specific actual person who is the shortest spy and whom Ralph believes to be a spy.',
        teachingTakeaway:
          'Scope of the description’s quantifier relative to `B(r, ...)` separates trivial *de dicto* truth from substantive *de re* belief.',
        explanationHi:
          'सही उत्तर (C) है। De dicto अर्थ में description का quantifier belief operator के अंदर (narrow scope) रहता है: B(r, ∃x (Ux ∧ Sx))। De re अर्थ में वही quantifier belief के बाहर (wide scope) आ जाता है: ∃x (Ux ∧ B(r, Sx))।',
        distractorAnalysis: {
          0: {
            trapName: 'Scope Reversal Trap',
            whyTempting: 'Both formulas are well-formed and represent the two genuine readings, just swapped!',
            refutation: '*De dicto* keeps the quantifier inside `B(r, ...)`; *de re* pulls `∃x` outside `B(r, ...)` so `x` denotes an external *res*.',
          },
          1: {
            trapName: 'Attitude-Drop Trap',
            whyTempting: 'Drops the belief operator in the first formula, matching the trivial truth “the shortest spy is a spy.”',
            refutation: 'The sentence reports Ralph’s belief, so `B(r, ...)` must appear in both readings.',
          },
          3: {
            trapName: 'Self-Ascription Confusion Trap',
            whyTempting: 'Substitutes `r` (Ralph) for the shortest spy.',
            refutation: 'Nothing in the sentence says Ralph believes *himself* to be a spy.',
          },
        },
      },
      {
        id: 'mcq_u2_3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Kaplan’s Three Conditions for Representing an Object `R(α, x, a)`',
        sourceAnchor: 'Kaplan (1968), “Quantifying In,” §§7–9',
        stem: 'Consider the following two statements on David Kaplan’s (1968) theory of *de re* belief:\nAssertion [A]: According to Kaplan, for an internal mental name `α` to license a *de re* belief about `x` (`∃α [R(α, x, a) ∧ B(a, ⌜α is F⌝)]`), it is NOT sufficient that `α` simply denote `x` and be vividly imagined by `a`.\nReason [R]: `α` must also satisfy the genetic (“of”-ness) condition—meaning `x` itself must stand at the causal origin of `a`’s acquisition of `α`—which distinguishes a photograph or perceptual file of `x` from an accidental definite description like “the shortest spy.”\nChoose the correct option:',
        stemHi: 'David Kaplan (1968) की de re belief थ्योरी पर नीचे दिए दो कथनों पर विचार करें:\nAssertion [A]: Kaplan के अनुसार, किसी अंदरूनी मानसिक नाम α से x के बारे में de re belief बनने के लिए (∃α [R(α, x, a) ∧ B(a, ⌜α is F⌝)]) सिर्फ यह काफी नहीं है कि α, x को denote करे और a के दिमाग में vivid हो।\nReason [R]: α को genetic (’of’-ness) शर्त भी पूरी करनी होगी — यानी a द्वारा α को हासिल करने के पीछे खुद x का causal हाथ होना चाहिए — जो असली तस्वीर या perception को ’the shortest spy’ जैसे संयोगी description से अलग करता है।\nसही विकल्प चुनें:',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Kaplan’s representation relation `R(α, x, a)` requires all three conditions: (1) Denotation, (2) Genetic ‘of’-ness (causal/historical link from `x` to `α`), and (3) Vividness. Without genetic ‘of’-ness, someone could vividly daydream a description that accidentally denotes `x` without genuinely having a *de re* thought *of* `x`. Thus [R] directly explains [A].',
        teachingTakeaway:
          'Kaplan’s `R(α, x, a)` = Denotation + Genetic ‘Of’-ness + Vividness; missing any one blocks *de re* representation.',
        explanationHi:
          'सही उत्तर (D) है। Kaplan का representation relation R(α, x, a) तीनों शर्तों को जरूरी मानता है: Denotation, Genetic ’of’-ness (causal रिश्ता), और Vividness। अगर genetic ’of’-ness न हो, तो कोई भी किसी अजनबी की vivid कल्पना कर लेगा पर वह असली de re representation नहीं बनेगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Causal Disconnect Trap',
            whyTempting: 'Students know all three conditions exist, yet miss how [R] directly justifies why two of them aren’t enough.',
            refutation: 'Because [A] explicitly mentions only denotation and vividness, the missing third condition—genetic ‘of’-ness in [R]—is the exact explanation of [A].',
          },
          1: {
            trapName: 'Purely Internalist Trap',
            whyTempting: 'Tempting if one reduces Kaplanian representation solely to internal mental imagery (vividness).',
            refutation: 'Kaplan explicitly insists on the external causal-genetic link (analogous to a photograph being *of* twin A rather than identical twin B).',
          },
          2: {
            trapName: 'Sufficiency Illusion Trap',
            whyTempting: 'Assumes denotation + vividness automatically secures *de re* thought.',
            refutation: 'An accidentally matching vivid description (“the shortest spy,” imagined vividly as wearing a trench coat) fails genetic ‘of’-ness and is not *de re*.',
          },
        },
      },
      {
        id: 'mcq_u2_4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Quine’s Triadic Analysis and Ortcutt Diagnosis',
        sourceAnchor: 'Quine (1956), “Quantifiers and Propositional Attitudes,” pp. 180–187',
        stem: 'Evaluate the following statements about Quine’s (1956) treatment of the Ortcutt puzzle:\nI. Quine argues that quantifying into an opaque sentential operator (`∃x B(Ralph, Fx)`) faces a dilemma analogous to quantifying into quotation marks.\nII. Quine suggests reanalyzing relational belief as a triadic predicate `Believes(Ralph, Ortcutt, z(z is a spy))` relating believer, object, and attribute/intension.\nIII. Quine enthusiastically endorses intensional attributes as ontologically pristine entities with crisp identity conditions.\nSelect the correct combination:',
        stemHi: 'Quine (1956) के Ortcutt पहेली के विश्लेषण के बारे में इन कथनों का मूल्यांकन करें:\nI. Quine कहते हैं कि opaque sentential operator में quantifying in (∃x B(Ralph, Fx)) वैसी ही दुविधा पैदा करता है जैसी quotation marks के अंदर quantify करने पर आती है।\nII. Quine सुझाते हैं कि relational belief को triadic predicate Believes(Ralph, Ortcutt, z(z is a spy)) की तरह फिर से लिखा जाए जो believer, object और attribute को जोड़ता है।\nIII. Quine intensional attributes को एकदम साफ-सुथरे और स्पष्ट पहचान वाले तत्व मानकर उनका पूरा समर्थन करते हैं।\nसही मेल चुनें:',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II, और III तीनों',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and II accurately report Quine (1956): quantifying into an opaque operator resembles quantifying into quotation (`∃x (“x > 7”)`), so Quine proposes a triadic relational predicate taking an attribute/intension `z(z is a spy)`—or even better, a sentence/open-sentence—as its third relatum. Statement III is false: Quine famously distrusts intensions/attributes because they lack clear extensional identity criteria (“no entity without identity”).',
        teachingTakeaway:
          'Quine (1956) models *de re* belief via a triadic predicate taking attributes/open sentences, while remaining deeply skeptical of intensions.',
        explanationHi:
          'सही उत्तर (A) है। कथन I और II Quine (1956) की बात सही बताते हैं — वे quantifying in की तुलना quotation से करते हैं और triadic relational predicate सुझाते हैं। कथन III गलत है क्योंकि Quine खुद intensions/attributes के प्रति बहुत संदेह (skepticism) रखते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-Quinean Intensionalism Trap',
            whyTempting: 'Since Quine introduces attributes in 1956, students forget his lifelong nominalist/extensionalist skepticism toward them.',
            refutation: 'Quine explicitly notes his own unease with attributes/intensions in the closing pages of the paper, favoring syntactic open sentences if possible.',
          },
          2: {
            trapName: 'Dyadic Reduction Trap',
            whyTempting: 'Recognizes Quine’s critique of quantifying in while forgetting his positive triadic proposal.',
            refutation: 'Quine explicitly formulates relational belief as a three-place relation between agent, object, and attribute/intension.',
          },
          3: {
            trapName: 'Over-Affirmation Trap',
            whyTempting: 'Statement III sounds positive because Quine uses attributes as a formal tool in II.',
            refutation: 'Quine’s famous antipathy toward unreduced intensions makes Statement III flatly false.',
          },
        },
      },
      {
        id: 'mcq_u2_5',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Kaplan’s Standard Names in Modal vs. Epistemic Contexts',
        sourceAnchor: 'Kaplan (1968), “Quantifying In,” §§4–6',
        stem: 'In Kaplan (1968), why does the concept of a “standard name” (such as the numeral `“9”`) resolve Quine’s modal puzzle (`∃x □(x > 7)` vs. `□(the number of planets > 7)`), yet prove insufficient by itself for *propositional attitude* (epistemic) contexts?',
        stemHi: 'Kaplan (1968) में ’standard name’ (जैसे संख्या ’9’) का विचार Quine की modal पहेली (∃x □(x > 7) बनाम □(the number of planets > 7)) को तो सुलझा देता है, लेकिन propositional attitude (epistemic) संदर्भों के लिए अकेले काफी क्यों नहीं है?',
        options: [
          'Because numerals are purely fictional expressions without denotation in mathematics.',
          'Because standard names denote the same object across all possible worlds (fixing necessity), whereas in belief contexts an agent can fail to recognize two standard/rigid names or hold beliefs via perceptual non-standard names.',
          'Because Quine proves that `9 > 7` is actually contingent across possible worlds.',
          'Because Kaplan rejects all quantification into modal contexts while accepting it only for belief contexts.',
        ],
        optionsHi: [
          'क्योंकि संख्याएं गणित में सिर्फ काल्पनिक शब्द हैं जिनका कोई denotation नहीं होता।',
          'क्योंकि standard names हर possible world में एक ही object को दर्शाते हैं (जिससे necessity सुलझ जाती है), लेकिन belief के संदर्भ में कोई व्यक्ति दो standard/rigid नामों को एक न पहचाने या perceptual non-standard नाम से belief रख सकता है।',
          'क्योंकि Quine साबित करते हैं कि 9 > 7 असल में possible worlds में contingent है।',
          'क्योंकि Kaplan modal संदर्भों में quantification को पूरी तरह खारिज करते हैं और इसे सिर्फ belief के लिए मानते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'A standard name like `“9”` denotes 9 necessarily across all possible worlds, validating `∃x □(x > 7)` (unlike `“the number of planets”`). However, belief is hyperintensional and agent-relative: someone may know `9` perceptually or under one name without knowing an arithmetical identity, and conversely may hold *de re* beliefs about ordinary individuals (like Ortcutt) who have no necessary “standard name” at all—requiring `R(α, x, a)` with genetic ‘of’-ness and vividness.',
        teachingTakeaway:
          'Standard/necessary names solve modal quantifying-in; epistemic quantifying-in requires the richer agent-relative relation `R(α, x, a)`.',
        explanationHi:
          'सही उत्तर (B) है। Standard name जैसे ’9’ हर possible world में 9 को ही दर्शाता है, इसलिए modal quantifying-in हल हो जाता है। लेकिन belief hyperintensional और agent-relative होता है, इसलिए वहाँ ज्यादा समृद्ध संबंध R(α, x, a) की जरूरत पड़ती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Formalist Misreading',
            whyTempting: 'Distorts Kaplan’s discussion of numerals as standard names.',
            refutation: 'Kaplan treats `“9”` as genuinely denoting the number 9 in every possible world.',
          },
          2: {
            trapName: 'Modal Contingency Trap',
            whyTempting: 'Confuses the contingency of *“the number of planets is 9”* with `9 > 7`.',
            refutation: 'Both Quine and Kaplan agree `9 > 7` is necessary; the puzzle is why *“the number of planets > 7”* is contingent.',
          },
          3: {
            trapName: 'Inverse Methodology Trap',
            whyTempting: 'Reverses the historical order of Kaplan’s argument.',
            refutation: 'Kaplan defends quantifying into *both* modal and epistemic contexts, using distinct criteria for each.',
          },
        },
      },
      {
        id: 'mcq_u3_1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Direct Reference vs. Fregean Sense',
        sourceAnchor: 'Kripke (1979), “A Puzzle About Belief,” pp. 239–245',
        stem: 'What is the defining semantic claim of **Direct Reference** (Millianism) regarding ordinary proper names like “Cicero” and “Tully”?',
        stemHi: '’Cicero’ और ’Tully’ जैसे आम proper names के बारे में **Direct Reference** (Millianism) का मुख्य semantic दावा क्या है?',
        options: [
          'Proper names express a cluster of qualitative descriptions known by the speaker.',
          'Proper names shift their reference to their customary senses whenever embedded inside belief reports.',
          'The sole semantic contribution of a proper name to the proposition expressed by a sentence is its bearer (referent), without any mediating descriptive sense.',
          'Co-referential proper names can never appear in the same language without creating a syntactic contradiction.',
        ],
        optionsHi: [
          'Proper names वक्ता द्वारा जाने गए qualitative descriptions का समूह व्यक्त करते हैं।',
          'Belief reports के अंदर आने पर proper names अपना reference बदलकर अपने customary senses पर ले जाते हैं।',
          'किसी वाक्य के proposition में proper name का एकमात्र semantic योगदान उसका bearer (referent) होता है, बिना किसी बीच के descriptive sense के।',
          'एक ही भाषा में co-referential proper names कभी साथ नहीं आ सकते क्योंकि इससे syntactic विरोध बनता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Direct Reference (Millianism) holds that proper names are mere tags whose semantic content is exhausted by their referent. Consequently, “Cicero was Roman” and “Tully was Roman” express the exact same singular proposition containing Cicero himself.',
        teachingTakeaway:
          'Direct Reference = referent-only semantic contribution (singular propositions `⟨x, F⟩`), no mediating Fregean *Sinn*.',
        explanationHi:
          'सही उत्तर (C) है। Direct Reference (Millianism) मानता है कि proper names सीधे tag की तरह काम करते हैं जिनका पूरा semantic content उनका referent होता है, जिससे singular proposition ⟨x, F⟩ बनता है और किसी Fregean Sinn की जरूरत नहीं होती।',
        distractorAnalysis: {
          0: {
            trapName: 'Cluster Descriptivism Trap',
            whyTempting: 'Describes the Searle/Strawson cluster theory of names that Kripke famously attacked.',
            refutation: 'Descriptivism is the exact rival *opposed* by Direct Reference.',
          },
          1: {
            trapName: 'Fregean Shift Trap',
            whyTempting: 'Confuses Direct Reference with Frege’s *ungerade Bedeutung* thesis from Unit 1.',
            refutation: 'Direct Reference insists names contribute their ordinary referent even inside “that”-clauses.',
          },
          3: {
            trapName: 'Syntactic Prohibition Trap',
            whyTempting: 'Exaggerates the puzzle of co-referential names into a grammatical ban.',
            refutation: 'Co-referential names like *Cicero/Tully* are completely grammatical and common in natural language.',
          },
        },
      },
      {
        id: 'mcq_u3_2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Kripke’s Paderewski Case',
        sourceAnchor: 'Kripke (1979), “A Puzzle About Belief,” pp. 265–269',
        stem: 'Consider the following two statements regarding Saul Kripke’s (1979) **Paderewski** case:\nAssertion [A]: The Paderewski case strengthens the Pierre puzzle by showing that the belief-attribution paradox arises even without invoking the Principle of Translation.\nReason [R]: Peter is a monolingual English speaker who encounters the single public name “Paderewski” in two separate contexts (music and politics) and sincerely assents both to “Paderewski had musical talent” and to “Paderewski had no musical talent,” triggering the paradox via the Disquotational Principle alone.\nChoose the correct option:',
        stemHi: 'Saul Kripke (1979) के **Paderewski** केस पर नीचे दिए दो कथनों पर विचार करें:\nAssertion [A]: Paderewski केस Pierre पहेली को और मजबूत करता है क्योंकि यह दिखाता है कि Principle of Translation के बिना भी belief-attribution का विरोधाभास पैदा होता है।\nReason [R]: Peter सिर्फ अंग्रेजी बोलने वाला व्यक्ति है जो एक ही public नाम ’Paderewski’ को दो अलग संदर्भों (संगीत और राजनीति) में सुनकर ’Paderewski had musical talent’ और ’Paderewski had no musical talent’ दोनों से सच्ची सहमति जताता है, जिससे सिर्फ Disquotational Principle से ही पहेली बन जाती है।\nसही विकल्प चुनें:',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In the Pierre case, Kripke needed both the Disquotational Principle (DP) and the Principle of Translation (PT) to connect *“Londres”* and *“London.”* In the Paderewski case, Peter operates wholly within English using one single name *“Paderewski”*, so DP alone produces `B(Peter, p) ∧ B(Peter, ¬p)`. Hence [R] directly explains [A].',
        teachingTakeaway:
          'Pierre uses DP + PT (French/English); Paderewski uses DP alone (1 English name)—eliminating translation as a scapegoat.',
        explanationHi:
          'सही उत्तर (D) है। Pierre केस में फ्रेंच और अंग्रेजी के बीच Principle of Translation (PT) की जरूरत थी, लेकिन Paderewski केस में Peter एक ही भाषा (अंग्रेजी) और एक ही नाम का उपयोग करता है, जिससे सिर्फ DP से ही पैराडॉक्स खड़ा हो जाता है और अनुवाद को दोष देने का रास्ता बंद हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Separation Trap',
            whyTempting: 'Both look true, making students second-guess the causal link.',
            refutation: '[R] explicitly demonstrates *how* Paderewski dispenses with the Principle of Translation, directly explaining [A].',
          },
          1: {
            trapName: 'Bilingual Conflation Trap',
            whyTempting: 'Mixes up Peter (monolingual English) with Pierre (bilingual French/English).',
            refutation: 'Pierre speaks French and English (*Londres/London*); Peter is strictly monolingual with *Paderewski*.',
          },
          2: {
            trapName: 'Translation-Necessity Trap',
            whyTempting: 'Assumes Kripke’s puzzle fundamentally depends on cross-linguistic translation.',
            refutation: 'Kripke introduced Paderewski precisely to refute objections that blamed the Principle of Translation.',
          },
        },
      },
      {
        id: 'mcq_u3_3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Philosophical Morals of Kripke (1979)',
        sourceAnchor: 'Kripke (1979), “A Puzzle About Belief,” pp. 255–275',
        stem: 'Which of the following accurately state the philosophical conclusions of Kripke’s “A Puzzle About Belief” (1979)?\nI. The paradox shows that apparent attributions of contradictory beliefs (`B(S, p) ∧ B(S, ¬p)`) to rational agents do not depend on substituting two distinct co-referential names.\nII. Kripke concludes that Direct Reference must be false and that every proper name must be synonymous with a Fregean definite description.\nIII. Kripke leaves the puzzle genuinely unresolved, arguing that our ordinary belief-reporting practices break down in Pierre/Paderewski scenarios.\nSelect the correct combination:',
        stemHi: 'Kripke के ’A Puzzle About Belief’ (1979) के दार्शनिक निष्कर्षों के बारे में इनमें से कौन-से कथन सही हैं?\nI. यह पैराडॉक्स दिखाता है कि समझदार लोगों पर विरोधाभासी beliefs (B(S, p) ∧ B(S, ¬p)) थोपने की समस्या दो अलग co-referential नामों के substitution पर निर्भर नहीं है।\nII. Kripke निष्कर्ष निकालते हैं कि Direct Reference पक्का गलत है और हर proper name किसी Fregean definite description का पर्याय है।\nIII. Kripke इस पहेली को सचमुच अनसुलझा (aporetic) छोड़ते हैं और कहते हैं कि Pierre/Paderewski जैसे हालात में हमारी आम belief-reporting प्रथाएं टूटने लगती हैं।\nसही मेल चुनें:',
        options: [
          'I and III only',
          'I and II only',
          'II and III only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I और III',
          'केवल I और II',
          'केवल II और III',
          'I, II, और III तीनों',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and III are true: Kripke shows that the puzzle arises without Millian substitutivity of distinct names, and he explicitly leaves the puzzle as an unresolved aporia exposing limits of ordinary belief attribution. Statement II is the exact opposite of Kripke’s point: Kripke defends Direct Reference *against* hasty refutation by showing Fregeans/descriptivists face the exact same puzzle.',
        teachingTakeaway:
          'Kripke (1979) is aporetic: it shields Direct Reference from a cheap refutation without offering a tidy final solution.',
        explanationHi:
          'सही उत्तर (A) है। Kripke (1979) दिखाते हैं कि यह पहेली Millian substitution के बिना भी आती है (I) और इसे एक असली अनसुलझी पहेली के रूप में छोड़ते हैं (III)। वे Direct Reference को खारिज नहीं करते, इसलिए कथन II गलत है।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-Millian Inversion Trap',
            whyTempting: 'Students often assume any paradox involving names must be an attack on Millianism.',
            refutation: 'Kripke’s *Naming and Necessity* refuted descriptivism; his 1979 paper shows attitude puzzles cannot reinstate descriptivism.',
          },
          2: {
            trapName: 'Descriptivist Wishful Thinking',
            whyTempting: 'Links Kripke with Fregean senses because Kripke discusses Frege sympathetically.',
            refutation: 'Kripke rejects both descriptivist synonyms and the move to split public names into private idiolect homonyms.',
          },
          3: {
            trapName: 'Contradictory Triad Trap',
            whyTempting: 'I and III are true, tempting an uncritical “all of the above.”',
            refutation: 'II contradicts Kripke’s core defense against anti-Millians.',
          },
        },
      },
      {
        id: 'mcq_u3_4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Kripke’s Disquotational Derivation and Substitutivity Independence',
        sourceAnchor: 'Kripke (1979), pp. 248–255; Kripke (2011)',
        stem: 'Let `Assent(s, “p”, L)` mean speaker `s` sincerely and reflectively assents to unambiguous, indexical-free sentence `“p”` in language `L`, and `Tr(L₁, “p”, L₂, “q”)` mean `“q”` in `L₂` faithfully translates `“p”` in `L₁`. Which logical structure captures Kripke’s derivation of Pierre’s paradox WITHOUT using any Substitutivity Principle (`a = b ⊢ B(s, Fa) ↔ B(s, Fb)`)?',
        stemHi: 'मान लें Assent(s, ’p’, L) का मतलब है वक्ता s भाषा L में स्पष्ट वाक्य ’p’ से सच्ची सहमति जताता है, और Tr(L₁, ’p’, L₂, ’q’) का मतलब है L₂ का ’q’, L₁ के ’p’ का सही अनुवाद है। बिना किसी Substitutivity Principle के Kripke द्वारा Pierre पैराडॉक्स निकालने की सही तार्किक संरचना कौन-सी है?',
        options: [
          '`Assent(pierre, “Londres est jolie”, Fr) ∧ Assent(pierre, “London is not pretty”, En)` plus `Hesperus = Phosphorus ⊢ B(pierre, P) ∧ B(pierre, ¬P)`',
          '`DP: Assent(s, “p”, L) → B(s, p)` plus `PT: Tr(Fr, “Londres est jolie”, En, “London is pretty”)` plus `Assent(pierre, “London is not pretty”, En)` → `B(pierre, L) ∧ B(pierre, ¬L)`',
          '`Unrestricted Exportation: B(pierre, ∃!x Cx) → ∃x B(pierre, Cx)` applied to Paris',
          '`Necessitation: ⊢ p ⇒ ⊢ □p` applied to contingent truths about London',
        ],
        optionsHi: [
          'Assent(pierre, ’Londres est jolie’, Fr) ∧ Assent(pierre, ’London is not pretty’, En) के साथ Hesperus = Phosphorus ⊢ B(pierre, P) ∧ B(pierre, ¬P)',
          'DP: Assent(s, ’p’, L) → B(s, p) के साथ PT: Tr(Fr, ’Londres est jolie’, En, ’London is pretty’) और Assent(pierre, ’London is not pretty’, En) → B(pierre, L) ∧ B(pierre, ¬L)',
          'पेरिस पर लागू Unrestricted Exportation: B(pierre, ∃!x Cx) → ∃x B(pierre, Cx)',
          'लंदन के आकस्मिक तथ्यों पर लागू Necessitation: ⊢ p ⇒ ⊢ □p',
        ],
        correctIndex: 1,
        correctExplanation:
          'Kripke’s derivation uses strictly (1) DP on French (`Assent(“Londres est jolie”)`), (2) PT translating French into English (`London is pretty`), and (3) DP on English (`Assent(“London is not pretty”)`), yielding `B(pierre, London is pretty) ∧ B(pierre, London is not pretty)` with zero appeal to co-referential name substitution.',
        teachingTakeaway:
          'Pierre’s derivation needs only DP + PT + factual assent—zero Millian substitution rule.',
        explanationHi:
          'सही उत्तर (B) है। Kripke का तर्क केवल तीन कदमों पर चलता है: फ्रेंच वाक्य पर DP, फ्रेंच से अंग्रेजी में PT, और अंग्रेजी वाक्य पर DP — इससे बिना किसी Millian substitution नियम के ही B(pierre, L) ∧ B(pierre, ¬L) निकल आता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Mixed-Puzzle Trap',
            whyTempting: 'Starts with Pierre’s real assents, then sneaks in `Hesperus = Phosphorus`.',
            refutation: 'Adding `Hesperus = Phosphorus` reintroduces distinct co-referential names, violating the prompt’s “without substitutivity” condition.',
          },
          2: {
            trapName: 'Unit-Swap Exportation Trap',
            whyTempting: 'Uses genuine Unit 3 terminology (Unrestricted Exportation) from Kripke (2011).',
            refutation: 'Exportation concerns *de dicto* → *de re* inference, not Pierre’s Disquotational-Translation paradox.',
          },
          3: {
            trapName: 'Modal Necessitation Trap',
            whyTempting: 'Uses a standard formal modal rule.',
            refutation: 'Modal Necessitation is irrelevant to Kripke’s belief puzzle.',
          },
        },
      },
      {
        id: 'mcq_u3_5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Unrestricted Exportation and Semantics vs. Pragmatics',
        sourceAnchor: 'Kripke (2011), “Unrestricted Exportation and Some Morals for the Philosophy of Language”',
        stem: 'In Kripke (2011), “Unrestricted Exportation and Some Morals for the Philosophy of Language,” how does Kripke challenge the Quine/Kaplan consensus against exporting descriptions like “the shortest spy”?',
        stemHi: 'Kripke (2011) अपने लेख ’Unrestricted Exportation and Some Morals for the Philosophy of Language’ में ’the shortest spy’ जैसे descriptions को export करने के खिलाफ Quine/Kaplan की आम सहमति को कैसे चुनौती देते हैं?',
        options: [
          'He insists that “the shortest spy” is a logically proper name in Russell’s sense that requires direct sensory acquaintance.',
          'He argues that Kaplan’s *vividness* condition must be strengthened to require physical face-to-face meeting.',
          'He questions whether *de re* “believes of” reports actually require Kaplanian vividness/acquaintance, suggesting that apparent exportation failures may reflect *pragmatic* impropriety (omitting a relevant guise) rather than semantic falsity.',
          'He concludes that no English sentence can ever express a *de re* belief.',
        ],
        optionsHi: [
          'वे जोर देते हैं कि ’the shortest spy’ Russell के अर्थ में एक logically proper name है जिसे सीधे sensory acquaintance की जरूरत होती है।',
          'वे कहते हैं कि Kaplan की vividness शर्त को और सख्त करके आमने-सामने की शारीरिक मुलाकात जरूरी करनी चाहिए।',
          'वे सवाल उठाते हैं कि क्या de re ’believes of’ रिपोर्ट्स को सचमुच Kaplanian vividness/acquaintance चाहिए, और सुझाते हैं कि exportation की अजीबोगरीब झिझक semantic असत्यता के बजाय pragmatic अनुपयुक्तता (जरूरी guise छिपाने) से आती है।',
          'वे निष्कर्ष निकालते हैं कि अंग्रेजी का कोई भी वाक्य कभी de re belief व्यक्त नहीं कर सकता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Kripke (2011) challenges the standard view that *de re* belief reports require Kaplanian vividness or acquaintance. He probes whether ordinary *believes of* attributions license unrestricted (or far wider) exportation semantically, while the oddity of saying “Ralph believes of Ortcutt that he is a spy” (when Ralph only knows “the shortest spy is a spy”) stems from **pragmatic** norms against misleadingly omitting the descriptive guise.',
        teachingTakeaway:
          'Kripke (2011): Apparent barriers to *de re* exportation may be pragmatic conventions on omitting guises, not semantic acquaintance thresholds.',
        explanationHi:
          'सही उत्तर (C) है। Kripke (2011) पूछते हैं कि क्या ’believes of’ के लिए सचमुच Kaplanian acquaintance की semantic शर्त जरूरी है। वे सुझाते हैं कि unrestricted exportation शायद semantically ठीक हो, और ’shortest spy’ जैसी रिपोर्ट का अजीब लगना सिर्फ pragmatic कारणों (गुइज छोड़ देने) से हो सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Russellian Acquaintance Confusion',
            whyTempting: 'Russell restricted logically proper names to objects of immediate acquaintance.',
            refutation: 'Kripke explicitly challenges acquaintance-based restrictions on *de re* reports rather than endorsing Russell’s strict sense-datum acquaintance.',
          },
          1: {
            trapName: 'Hyper-Kaplanian Trap',
            whyTempting: 'Reverses Kripke’s critique of Kaplan into a hyper-strict version of Kaplan.',
            refutation: 'Kripke argues *against* Kaplan’s vividness threshold, not for strengthening it.',
          },
          3: {
            trapName: 'De Re Nihilism Trap',
            whyTempting: 'Misreads Kripke’s critique of *restrictions* as a rejection of *de re* reports altogether.',
            refutation: 'Unrestricted exportation *expands* true *de re* reports rather than eliminating them.',
          },
        },
      },
      {
        id: 'mcq_u4_1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Lewis’s Distinction: De Re About Oneself vs. De Se',
        sourceAnchor: 'Lewis (1979), “Attitudes De Dicto and De Se,” pp. 513–525',
        stem: 'Why does David Lewis (1979) deny that a **de re** belief whose object happens to be oneself is automatically a **de se** belief?',
        stemHi: 'David Lewis (1979) इस बात से क्यों इनकार करते हैं कि खुद अपने बारे में कोई **de re** belief अपने आप एक **de se** belief बन जाता है?',
        options: [
          'Because Lewis thinks *de re* belief does not exist in natural language.',
          'Because *de re* beliefs can only be held about physical objects other than human beings.',
          'Because *de se* beliefs are always false, whereas *de re* beliefs are always true.',
          'Because someone can believe *de re* of herself under a third-person guise (e.g., seeing herself on CCTV and thinking “That person’s pants are on fire”) without holding the *de se* belief “My pants are on fire.”',
        ],
        optionsHi: [
          'क्योंकि Lewis मानते हैं कि प्राकृतिक भाषा में de re belief होता ही नहीं है।',
          'क्योंकि de re beliefs केवल इंसानों के अलावा बाकी भौतिक चीजों के बारे में हो सकते हैं।',
          'क्योंकि de se beliefs हमेशा गलत होते हैं, जबकि de re beliefs हमेशा सच होते हैं।',
          'क्योंकि कोई व्यक्ति तीसरे व्यक्ति के रूप (third-person guise) में खुद के बारे में de re belief रख सकता है (जैसे CCTV में खुद को देखकर सोचना ’उस आदमी की पैंट में आग लगी है’) बिना यह de se belief रखे कि ’मेरी पैंट में आग लगी है’।',
        ],
        correctIndex: 3,
        correctExplanation:
          'An amnesiac or shopper watching a security monitor can stand in an acquaintance relation to herself and form a *de re* belief about herself (`That shopper’s pants are on fire`) while failing to self-ascribe the property directly as “I” (`My pants are on fire`). Only when she grasps it under the relation of *identity* (first-personal self-ascription) is it *de se*.',
        teachingTakeaway:
          '*De re* about oneself (via a mirror/camera acquaintance relation) ≠ *De se* (self-ascription via identity).',
        explanationHi:
          'सही उत्तर (D) है। आईने या CCTV कैमरे में खुद को देखकर आप खुद से acquaintance के जरिए अपने बारे में de re belief बना सकते हैं (’उस आदमी की पैंट जल रही है’), लेकिन जब तक आप उसे खुद ’मैं’ के रूप में self-ascribe नहीं करते, वह de se belief नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Eliminativist Misreading',
            whyTempting: 'Confuses Lewis’s *reduction* of *de re* to *de se* acquaintance properties with denying *de re* exists.',
            refutation: 'Lewis gives a precise constructive analysis of *de re* belief via acquaintance relations.',
          },
          1: {
            trapName: 'Object-Exclusion Trap',
            whyTempting: 'Confuses “different from *de se*” with “unable to target oneself.”',
            refutation: 'You *can* have *de re* beliefs about yourself (e.g., via a photograph or mirror); they just aren’t automatically *de se*.',
          },
          2: {
            trapName: 'Truth-Value Dichotomy Trap',
            whyTempting: 'Heimson’s *de se* belief is false, tempting an overgeneralization.',
            refutation: 'Hume’s *de se* belief “I am Hume” is true; truth value does not separate *de se* from *de re*.',
          },
        },
      },
      {
        id: 'mcq_u4_2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Centred Worlds and the Reduction of De Dicto to De Se',
        sourceAnchor: 'Lewis (1979), “Attitudes De Dicto and De Se,” pp. 531–538',
        stem: 'In David Lewis’s (1979) centred-world framework (where a centred world is an ordered pair `⟨w, x⟩` of world `w` and individual `x`), how is a traditional **de dicto** proposition `P` (a set of uncentred worlds) represented as an object of **de se** self-ascription?',
        stemHi: 'David Lewis (1979) के centred-world ढांचे में (जहाँ centred world एक जोड़ा ⟨w, x⟩ है जिसमें world w और व्यक्ति x हैं), एक पारंपरिक **de dicto** proposition P (uncentred worlds का सेट) को **de se** self-ascription के विषय के रूप में कैसे दर्शाया जाता है?',
        options: [
          'As the empty set `∅`, since Lewis eliminates *de dicto* beliefs altogether.',
          'As the **inhabitation property** `{⟨w, x⟩ : x exists in w ∧ w ∈ P}`, so believing *de dicto* that `P` is just self-ascribing the property of inhabiting a `P`-world.',
          'As the singleton `{⟨w₀, Lewis⟩}` containing only the actual world centred on David Lewis.',
          'As a relation of causal acquaintance `R(x, P)` between an agent `x` and an uncentred proposition `P`.',
        ],
        optionsHi: [
          'खाली सेट ∅ के रूप में, क्योंकि Lewis de dicto beliefs को पूरी तरह खत्म कर देते हैं।',
          '**Inhabitation property** {⟨w, x⟩ : x exists in w ∧ w ∈ P} के रूप में, ताकि P पर de dicto विश्वास करने का मतलब सिर्फ ऐसे world में रहने का गुण खुद पर लागू करना हो जहाँ P सच है।',
          'केवल singleton {⟨w₀, Lewis⟩} के रूप में जिसमें सिर्फ David Lewis पर केंद्रित असली दुनिया हो।',
          'व्यक्ति x और uncentred proposition P के बीच causal acquaintance के रिश्ते R(x, P) के रूप में।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Lewis reduces *de dicto* belief to *de se* belief by mapping every set of uncentred worlds `P` onto the **inhabitation property** `{⟨w, x⟩ : w ∈ P}` (inhabiting a world where `P` is true). Thus, every *de dicto* attitude is already a *de se* self-ascription of an inhabitation property—whereas irreducibly *de se* attitudes (like the Two Gods’ locations) pick out sets of centred worlds that vary *within* the same world `w`.',
        teachingTakeaway:
          'Lewis’s asymmetry: *De dicto* → *De se* (via inhabitation properties), NEVER *De se* → *De dicto*!',
        explanationHi:
          'सही उत्तर (B) है। Lewis हर uncentred proposition P को inhabitation property {⟨w, x⟩ : w ∈ P} में बदल देते हैं — यानी P को मानने का मतलब है खुद को P-world का निवासी मानना। इस तरह हर de dicto विश्वास de se में समा जाता है, लेकिन उलटा संभव नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Elimination vs. Reduction Trap',
            whyTempting: 'Confuses “reducing *de dicto* to a subset of *de se*” with “abolishing *de dicto*.”',
            refutation: 'Lewis explicitly preserves *de dicto* beliefs as a neat special case of property self-ascription.',
          },
          2: {
            trapName: 'Actualism Trap',
            whyTempting: 'Mentions a centred world tuple `⟨w₀, Lewis⟩`.',
            refutation: 'Belief contents must range over all possibilities consistent with the agent’s mind, not just one actual pair.',
          },
          3: {
            trapName: 'Acquaintance Misapplication Trap',
            whyTempting: 'Acquaintance relations `R` appear prominently in Lewis (1979), but for *de re* beliefs!',
            refutation: 'Lewis uses acquaintance relations `R(self, y)` to reduce **de re** attitudes to *de se*, not *de dicto* attitudes.',
          },
        },
      },
      {
        id: 'mcq_u4_3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Heimson and Hume in Lewis (1979)',
        sourceAnchor: 'Lewis (1979), “Attitudes De Dicto and De Se,” pp. 524–526',
        stem: 'Consider the following two statements about Lewis’s **Heimson and Hume** example:\nAssertion [A]: Mad Heimson (who believes “I am David Hume”) and the historical David Hume share the exact same cognitive/belief state, even though Hume’s belief is true and Heimson’s is false.\nReason [R]: Both Heimson and Hume self-ascribe the very same **property**—namely, the property of *being David Hume* (`{⟨w, x⟩ : x = Hume in w}`)—which cannot be captured as a shared *de dicto* proposition.\nChoose the correct option:',
        stemHi: 'Lewis के **Heimson and Hume** उदाहरण पर नीचे दिए दो कथनों पर विचार करें:\nAssertion [A]: पागल Heimson (जो मानता है ’मैं David Hume हूँ’) और ऐतिहासिक David Hume दोनों की मानसिक/विश्वास अवस्था (cognitive/belief state) बिल्कुल एक जैसी है, भले ही Hume का विश्वास सच और Heimson का गलत हो।\nReason [R]: Heimson और Hume दोनों खुद पर एक ही **property** — यानी David Hume होने की property ({⟨w, x⟩ : x = Hume in w}) — लागू (self-ascribe) करते हैं, जिसे किसी एक साझा de dicto proposition से नहीं पकड़ा जा सकता।\nसही विकल्प चुनें:',
        options: [
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सच हैं, और [R], [A] का सही कारण है।',
          '[A] और [R] दोनों सच हैं, लेकिन [R], [A] का सही कारण नहीं है।',
          '[A] सच है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सच है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Lewis uses Heimson and Hume to show that what two agents share when both think “I am Hume” is not a *de dicto* proposition (no single proposition is true for Hume yet false for Heimson without making Heimson believe a necessary falsehood or an unacquainted *de re* falsehood). Instead, both self-ascribe the **property of being David Hume**, which Hume exemplifies and Heimson does not.',
        teachingTakeaway:
          'Heimson & Hume share a *property* (being David Hume), yielding identical *de se* self-ascription with opposite truth values.',
        explanationHi:
          'सही उत्तर (A) है। Heimson और Hume दोनों एक ही property (’David Hume होना’) खुद पर लागू करते हैं, इसलिए उनकी मानसिक अवस्था एक जैसी है, जबकि एक के लिए वह सच है और दूसरे के लिए गलत। कोई एक de dicto proposition यह काम नहीं कर सकता।',
        distractorAnalysis: {
          1: {
            trapName: 'Bridge-Blindness Trap',
            whyTempting: 'Correctly recalls both claims yet misses that self-ascribing a property is Lewis’s exact explanation for how truth diverges while content matches.',
            refutation: 'A property can be true *of* Hume and false *of* Heimson while remaining one identical object of self-ascription—directly explaining [A].',
          },
          2: {
            trapName: 'Propositionalist Trap',
            whyTempting: 'Tries to model what they share as an ordinary proposition.',
            refutation: 'Any uncentred proposition has a fixed truth value in a world `w`, so it cannot simultaneously explain why Hume is right and Heimson is mad.',
          },
          3: {
            trapName: 'Truth-Only Trap',
            whyTempting: 'Assumes two people cannot share a belief state if one is right and the other is wrong.',
            refutation: 'Indexical/self-locating thoughts (“I am tired,” “I am Hume”) are the classic cases where identical mental states yield opposite truth values across agents.',
          },
        },
      },
      {
        id: 'mcq_u4_4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Ofra Magidor’s Critique in “The Myth of the De Se” (2015)',
        sourceAnchor: 'Magidor (2015), “The Myth of the De Se,” *Philosophical Perspectives* 29(1), 249–283',
        stem: 'Which of the following accurately reflect Ofra Magidor’s arguments in “The Myth of the De Se” (2015)?\nI. Magidor argues that the Two Gods case begs the question or overlooks ordinary *de re* ignorance (failing to connect a perceptual guise with a third-person proposition like `g₁ throws manna`).\nII. Magidor maintains that non-indexical *de re* attitudes—or standard propositions grasped under a first-person guise—can explain rational action without invoking centred worlds.\nIII. Magidor denies that ordinary speakers ever entertain first-person thoughts using the word “I.”\nSelect the correct combination:',
        stemHi: 'Ofra Magidor के लेख ’The Myth of the De Se’ (2015) के तर्कों को इनमें से कौन-से कथन सही दर्शाते हैं?\nI. Magidor कहती हैं कि Two Gods केस या तो पहले से निष्कर्ष मान लेता है या आम de re अनभिज्ञता को नजरअंदाज करता है (perceptual guise को third-person proposition g₁ throws manna से न जोड़ पाना)।\nII. Magidor मानती हैं कि centred worlds के बिना भी सामान्य non-indexical de re attitudes या first-person guise में पकड़े गए propositions rational action की व्याख्या कर सकते हैं।\nIII. Magidor इस बात से ही इनकार करती हैं कि आम लोग कभी ’I’ शब्द का इस्तेमाल करके first-person विचार सोचते हैं।\nसही मेल चुनें:',
        options: [
          'I and III only',
          'II and III only',
          'I and II only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I और III',
          'केवल II और III',
          'केवल I और II',
          'I, II, और III तीनों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and II capture Magidor’s core anti-exceptionalist strategy: she argues that Two Gods ignorance reduces to ordinary guise/Fregean ignorance and that action explanation does not require sui generis *de se* centred worlds. Statement III is false: Magidor obviously acknowledges first-person indexical thoughts; her “myth” thesis is that they do not constitute an irreducible semantic/metaphysical kind.',
        teachingTakeaway:
          'Magidor denies *de se exceptionalism* (irreducible centred-world semantics), NOT the everyday existence of “I”-thoughts.',
        explanationHi:
          'सही उत्तर (C) है। Magidor की रणनीति यही है कि Two Gods और action-explanation को सामान्य guise और propositionalism से समझाया जा सकता है (I और II)। वे रोजमर्रा के ’I’-thoughts के होने से इनकार नहीं करतीं, सिर्फ de se exceptionalism को खारिज करती हैं — इसलिए III गलत है।',
        distractorAnalysis: {
          0: {
            trapName: 'Straw-Man Literalism Trap',
            whyTempting: 'Taking the title “The Myth of the De Se” literally as denying people think “I”-thoughts.',
            refutation: 'Magidor explicitly targets the *theoretical thesis* that *de se* attitudes are a special irreducible semantic category.',
          },
          1: {
            trapName: 'Two-Gods Concession Trap',
            whyTempting: 'Concedes Lewis’s Two Gods while misreading Magidor’s title.',
            refutation: 'Magidor devotes a major section to dismantling the Two Gods ignorance argument.',
          },
          3: {
            trapName: 'Blanket Endorsement Trap',
            whyTempting: 'I and II are accurate, tempting an uncritical “all three.”',
            refutation: 'Statement III is a gross caricature of Magidor’s position.',
          },
        },
      },
      {
        id: 'mcq_u4_5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Magidor’s Parity Argument (De Se vs. De Hoc)',
        sourceAnchor: 'Magidor (2015), “The Myth of the De Se,” pp. 262–275',
        stem: 'In Magidor (2015), why does she compare Heimson–Hume (*“I am Hume”*) and the Bear case (*“I am being attacked”*) with ordinary demonstrative cases (*“That man is a spy”* or *“That cup is poisoned”*)?',
        stemHi: 'Magidor (2015) Heimson–Hume (’I am Hume’) और Bear केस (’I am being attacked’) की तुलना आम demonstrative केसों (’That man is a spy’ या ’That cup is poisoned’) से क्यों करती हैं?',
        options: [
          'To prove that demonstratives like “that” must also be modeled as Lewisian centred worlds.',
          'To show that Frege’s Puzzle only applies to indexicals and never to proper names.',
          'To argue that first-person pronouns are rigid designators while demonstratives are non-rigid descriptions.',
          'To establish parity: phenomena claimed to prove *de se* irreducibility (shared cognitive role despite different truth values, or guise-dependent action) occur identically with ordinary *de re* / demonstrative attitudes—so no special *de se* semantics is warranted.',
        ],
        optionsHi: [
          'यह साबित करने के लिए कि ’that’ जैसे demonstratives को भी Lewis के centred worlds से मॉडल करना चाहिए।',
          'यह दिखाने के लिए कि Frege’s Puzzle सिर्फ indexicals पर लागू होता है, proper names पर कभी नहीं।',
          'यह तर्क देने के लिए कि first-person pronouns rigid designators हैं जबकि demonstratives non-rigid descriptions हैं।',
          'Parity स्थापित करने के लिए: जिन बातों से de se की अलग सत्ता साबित की जाती है (अलग truth value के बावजूद समान cognitive role या guise पर आधारित action), वे हूबहू आम de re/demonstrative विचारों में भी होती हैं — इसलिए किसी खास de se semantics की जरूरत नहीं है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Magidor’s parity strategy turns the *de se* theorist’s arguments around: if sharing a cognitive character across different truth values forced us to abandon propositions for properties, we would have to do the exact same for *de hoc* demonstratives (“That person is happy” said by two speakers looking at different people). Since propositionalists handle demonstratives cleanly via modes of presentation/guises, they can handle *de se* cases identically.',
        teachingTakeaway:
          'Magidor’s parity test: whatever explains *de hoc* demonstratives (“that”) explains *de se* (“I”) without centred worlds.',
        explanationHi:
          'सही उत्तर (D) है। Magidor का parity test कहता है कि अगर ’I’ की वजह से हमें propositions छोड़कर properties माननी पड़तीं, तो ’that’ (de hoc) केसों में भी यही करना पड़ता। जो तंत्र आम demonstratives को संभालता है, वही ’I’ को भी संभाल लेगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Centred-Expansion Trap',
            whyTempting: 'In fact, some Lewisians *did* extend centred worlds to *de nunc* / *de hoc* demonstratives!',
            refutation: 'Magidor’s own aim is the *reverse*: to deflate centred-world exceptionalism by pulling “I” back into ordinary propositionalism, not to inflate everything into centred worlds.',
          },
          1: {
            trapName: 'Domain Restriction Trap',
            whyTempting: 'Mentions Frege’s Puzzle in the wrong direction.',
            refutation: 'Frege’s Puzzle famously originates with proper names (*Hesperus/Phosphorus*).',
          },
          2: {
            trapName: 'Kaplanian Character Confusion',
            whyTempting: 'Uses true-sounding Kaplanian vocabulary about rigidity.',
            refutation: 'Demonstratives used directly are also rigid designators in Kaplan’s framework, and this does not capture Magidor’s parity argument.',
          },
        },
      },
    ],
    matchingColumns: [
      {
        id: 'match_u1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Frege’s Puzzle, Opacity & Attitude Semantics',
        instruction: 'Match each semantic concept or theory from Unit 1 (Michael Nelson SEP) with its exact philosophical characterization.',
        instructionHi:
          'Unit 1 (Michael Nelson SEP) की हर semantic अवधारणा या सिद्धांत को उसकी सही दार्शनिक व्याख्या से मिलाएं।',
        columnAHeader: 'Concept / Theory',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'm1_p1',
            left: 'Sinn (Mode of Presentation)',
            right: 'Objective cognitive route distinguishing “Hesperus” from “Phosphorus” despite identical reference',
            rationale: 'Frege splits semantic value into reference (*Bedeutung*) and objective sense (*Sinn*), explaining *Erkenntniswert* differences.',
            rationaleHi:
              'Frege अर्थ को reference (Bedeutung) और objective sense (Sinn) में बांटते हैं, जिससे ’Hesperus’ और ’Phosphorus’ का अलग cognitive मूल्य समझ आता है।',
          },
          {
            id: 'm1_p2',
            left: 'Ungerade Bedeutung',
            right: 'Shifted reference inside “believes that…” where expressions denote their customary senses',
            rationale: 'Preserves compositionality in indirect speech (*ungerade Rede*) while blocking co-referential substitution.',
            rationaleHi:
              'Ungerade Bedeutung में ’believes that...’ के अंदर शब्द अपने customary sense को refer करते हैं, जिससे compositionality बचती है और substitution रुकता है।',
          },
          {
            id: 'm1_p3',
            left: 'Hyperintensionality',
            right: 'Failure of substitution *salva veritate* even among necessarily equivalent expressions',
            rationale: 'Distinguishes belief contexts from merely modal-intensional contexts like necessity (`□`).',
            rationaleHi:
              'Hyperintensionality का मतलब है कि belief जैसे संदर्भ में necessarily equivalent शब्द भी आपस में बदले नहीं जा सकते, जो इसे सामान्य modal intensionality से अलग करता है।',
          },
          {
            id: 'm1_p4',
            left: 'Naive Russellianism',
            right: 'Holds substituted co-referential reports share semantic truth value; explains intuition pragmatically',
            rationale: 'Salmon & Soames defend Millian singular propositions by shifting guise-sensitivity to conversational implicature.',
            rationaleHi:
              'Naive Russellianism (Salmon, Soames) मानता है कि co-referential reports का semantic truth value एक ही रहता है और फर्क सिर्फ pragmatic implicature से आता है।',
          },
          {
            id: 'm1_p5',
            left: 'Hidden-Indexical Theory',
            right: 'Models “believes” as a 3-place relation: agent, Russellian proposition, and covert guise',
            rationale: 'Retains singular propositions while making contextually supplied modes of presentation semantically relevant.',
            rationaleHi:
              'Hidden-Indexical Theory ’believes’ को 3-place relation मानती है जिसमें agent, Russellian proposition और एक छिपा हुआ guise (mode of presentation) शामिल होता है।',
          },
        ],
      },
      {
        id: 'match_u2',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Quine (1956) & Kaplan (1968) on De Re / De Dicto',
        instruction: 'Match each Unit 2 concept or puzzle element with its precise role in Quine (1956) or Kaplan (1968).',
        instructionHi:
          'Unit 2 की हर अवधारणा या पहेली को Quine (1956) या Kaplan (1968) में उसकी सटीक भूमिका से मिलाएं।',
        columnAHeader: 'Term / Puzzle Element',
        columnBHeader: 'Role in Quine (1956) / Kaplan (1968)',
        pairs: [
          {
            id: 'm2_p1',
            left: 'Notional (*De Dicto*) Reading',
            right: 'Narrow-scope quantification `B(r, ∃x Sx)` requiring no specific existing individual',
            rationale: 'Explains hunting/believing without ontological commitment to a particular *res*.',
            rationaleHi:
              'Notional (De Dicto) reading में narrow-scope quantification B(r, ∃x Sx) होता है, जो किसी खास वास्तविक व्यक्ति के अस्तित्व की मांग नहीं करता।',
          },
          {
            id: 'm2_p2',
            left: 'Bernard J. Ortcutt',
            right: 'Seen by Ralph in brown hat (spy) and at beach (non-spy), exposing quantifying-in trouble',
            rationale: 'Quine’s flagship case demonstrating why naive exportation threatens rational consistency.',
            rationaleHi:
              'Bernard J. Ortcutt Quine का मशहूर उदाहरण है जहाँ Ralph एक ही आदमी को भूरी टोपी में जासूस और बीच पर गैर-जासूस मानता है, जिससे naive quantifying-in की दिक्कत उजागर होती है।',
          },
          {
            id: 'm2_p3',
            left: 'The Shortest Spy',
            right: 'Kaplan’s counterexample blocking unrestricted exportation from trivial *de dicto* beliefs',
            rationale: 'Prevents inferring a *de re* belief about a stranger merely from believing a tautological description.',
            rationaleHi:
              'The Shortest Spy Kaplan का counterexample है जो दिखाता है कि मामूली de dicto विश्वास से किसी अजनबी के बारे में de re belief निकालने (unrestricted exportation) को रोकना जरूरी है।',
          },
          {
            id: 'm2_p4',
            left: 'Genetic “Of”-ness',
            right: 'Causal/historical link from object `x` to mental name `α` (like a photograph of twin A)',
            rationale: 'Kaplan’s external condition ensuring `α` is genuinely *of* `x`, not an accidental descriptive match.',
            rationaleHi:
              'Genetic ’Of’-ness Kaplan की बाहरी causal/historical शर्त है जो सुनिश्चित करती है कि मानसिक नाम α सचमुच object x से आया है, सिर्फ संयोग से मेल नहीं खा रहा।',
          },
          {
            id: 'm2_p5',
            left: 'Vividness',
            right: 'Internal cognitive richness and salience of representation `α` in agent `a`’s mental economy',
            rationale: 'Kaplan’s degree-admitting internal condition completing `R(α, x, a)` alongside denotation and ‘of’-ness.',
            rationaleHi:
              'Vividness Kaplan की अंदरूनी शर्त है जो agent के दिमाग में representation α की मानसिक स्पष्टता और गहराई दिखाती है और R(α, x, a) को पूरा करती है।',
          },
        ],
      },
      {
        id: 'match_u3',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3: Kripke (1979 & 2011) on Direct Reference & Exportation',
        instruction: 'Match each principle, case, or thesis from Unit 3 with its exact function in Kripke (1979) or Kripke (2011).',
        instructionHi:
          'Unit 3 के हर नियम, उदाहरण या सिद्धांत को Kripke (1979) या Kripke (2011) में उसके सही काम से मिलाएं।',
        columnAHeader: 'Kripkean Principle / Case',
        columnBHeader: 'Exact Philosophical Function',
        pairs: [
          {
            id: 'm3_p1',
            left: 'Disquotational Principle (DP)',
            right: 'Sincere reflective assent to unambiguous `“p”` warrants attributing belief that `p`',
            rationale: 'Core pre-theoretical bridge principle driving both the Pierre and Paderewski puzzles.',
            rationaleHi:
              'Disquotational Principle (DP) कहता है कि स्पष्ट वाक्य ’p’ से सच्ची सहमति जताने पर मान लिया जाता है कि व्यक्ति p पर विश्वास करता है — यही Pierre और Paderewski दोनों पहेलियों की नींव है।',
          },
          {
            id: 'm3_p2',
            left: 'Principle of Translation (PT)',
            right: 'Connects Pierre’s French assent (*“Londres est jolie”*) to English (*“London is pretty”*)',
            rationale: 'Bridges two languages in Pierre’s paradox without invoking co-referential substitution in English.',
            rationaleHi:
              'Principle of Translation (PT) Pierre की फ्रेंच सहमति (’Londres est jolie’) को अंग्रेजी (’London is pretty’) से जोड़ता है, बिना अंग्रेजी में co-referential substitution किए।',
          },
          {
            id: 'm3_p3',
            left: 'Paderewski (Peter’s Case)',
            right: 'Derives `B(p) ∧ B(¬p)` using one single English name and DP alone (zero translation)',
            rationale: 'Eliminates translation and two-name substitution, proving the puzzle threatens all theories equally.',
            rationaleHi:
              'Paderewski (Peter का केस) बिना किसी अनुवाद और बिना दो अलग नामों के, सिर्फ एक अंग्रेजी नाम और DP से B(p) ∧ B(¬p) निकालकर दिखाता है कि यह पहेली सभी सिद्धांतों के लिए समान चुनौती है।',
          },
          {
            id: 'm3_p4',
            left: 'Millianism (Direct Reference)',
            right: 'Identifies a name’s semantic contribution strictly with its referent in a singular proposition',
            rationale: 'Kripke (1979) shields this view from quick refutation via Frege’s Puzzle.',
            rationaleHi:
              'Millianism (Direct Reference) नाम के semantic योगदान को सिर्फ उसके referent तक सीमित मानता है, और Kripke (1979) इसे Frege’s Puzzle से जल्दी खारिज होने से बचाते हैं।',
          },
          {
            id: 'm3_p5',
            left: 'Unrestricted Exportation (Kripke 2011)',
            right: 'Challenges acquaintance limits; attributes oddity of *shortest spy* *de re* reports to pragmatics',
            rationale: 'Re-evaluates Quine/Kaplan by shifting guise-omission constraints from semantics to conversational pragmatics.',
            rationaleHi:
              'Kripke (2011) का Unrestricted Exportation दृष्टिकोण acquaintance की सख्त शर्तों पर सवाल उठाता है और ’shortest spy’ जैसी रिपोर्ट की अजीबोगरीब ध्वनि को semantics के बजाय pragmatics से जोड़ता है।',
          },
        ],
      },
      {
        id: 'match_u4',
        unitNumber: 4,
        tier: 'Expert',
        title: 'Unit 4: Lewis (1979) vs. Magidor (2015) on De Se Attitudes',
        instruction: 'Match each case or theoretical device from Unit 4 with its precise role in the Lewis–Magidor debate.',
        instructionHi:
          'Unit 4 के हर उदाहरण या तकनीकी उपकरण को Lewis–Magidor बहस में उसकी सटीक भूमिका से मिलाएं।',
        columnAHeader: 'Case / Theoretical Device',
        columnBHeader: 'Role in Lewis (1979) / Magidor (2015)',
        pairs: [
          {
            id: 'm4_p1',
            left: 'The Two Gods',
            right: 'Know every *de dicto* proposition in world `w`, yet lack self-locating *de se* knowledge',
            rationale: 'Lewis’s primary proof that uncentred possible-worlds propositions omit essential first-person content.',
            rationaleHi:
              'The Two Gods दोनों world w के हर de dicto proposition को जानते हैं फिर भी खुद की पहचान (de se) नहीं जानते — यह Lewis का मुख्य प्रमाण है कि uncentred propositions अधूरे हैं।',
          },
          {
            id: 'm4_p2',
            left: 'Centred World `⟨w, t, x⟩`',
            right: 'World paired with an individual and time, whose sets represent properties self-ascribed in belief',
            rationale: 'Replaces uncentred propositions as the formal semantic objects of attitudes in Lewis (1979).',
            rationaleHi:
              'Centred World ⟨w, t, x⟩ में दुनिया के साथ व्यक्ति और समय भी जुड़े होते हैं, जिनके sets उन properties को दिखाते हैं जिन्हें व्यक्ति belief में खुद पर लागू करता है।',
          },
          {
            id: 'm4_p3',
            left: 'Heimson & Hume',
            right: 'Self-ascribe the identical property (*being David Hume*) with opposite truth values',
            rationale: 'Illustrates shared cognitive state despite divergent truth without needing a shared *de dicto* proposition.',
            rationaleHi:
              'Heimson और Hume एक ही property (’David Hume होना’) खुद पर लागू करते हैं पर एक सच और दूसरा गलत है — यह दिखाता है कि एक जैसी मानसिक स्थिति के लिए साझा de dicto proposition जरूरी नहीं।',
          },
          {
            id: 'm4_p4',
            left: 'Inhabitation Property',
            right: 'Maps uncentred proposition `P` onto `{⟨w, x⟩ : w ∈ P}`, reducing *de dicto* to *de se*',
            rationale: 'Allows Lewis’s property-self-ascription model to subsume all ordinary *de dicto* beliefs.',
            rationaleHi:
              'Inhabitation Property किसी uncentred proposition P को {⟨w, x⟩ : w ∈ P} में बदलती है, जिससे Lewis के मॉडल में हर सामान्य de dicto belief भी de se बन जाता है।',
          },
          {
            id: 'm4_p5',
            left: 'Magidor’s Parity Strategy',
            right: 'Equates *de se* puzzles with ordinary *de re* / *de hoc* guise anomalies to defend propositionalism',
            rationale: 'Magidor’s (2015) core move arguing that the *de se* is not a sui generis semantic category.',
            rationaleHi:
              'Magidor की Parity Strategy दिखाती है कि de se की कथित खास पहेलियाँ आम de re / de hoc (demonstrative) guises में भी होती हैं, इसलिए de se कोई अलग semantic श्रेणी नहीं है।',
          },
        ],
      },
    ],
    writtenQAs: [
      {
        id: 'qa_u1_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain why propositional attitude reports are said to be both *referentially opaque* and *hyperintensional*, illustrating with a clear example.',
        questionHi:
          'स्पष्ट करें कि propositional attitude reports को *referentially opaque* और *hyperintensional* दोनों क्यों कहा जाता है, एक साफ उदाहरण के साथ समझाएं।',
        keyTermsToInclude: [
          'Referential opacity',
          'Substitutivity salva veritate (Leibniz’s Law)',
          'Existential Generalization',
          'Hyperintensionality',
          'Logical omniscience',
        ],
        answerOutline: [
          'Define referential transparency vs. opacity (failure of Leibniz’s Law and Existential Generalization).',
          'Illustrate opacity via *Hesperus/Phosphorus* or *Superman/Clark Kent* inside “S believes that…”.',
          'Distinguish intensionality (world-sensitivity, e.g. `□`) from hyperintensionality (failure even among necessarily equivalent propositions).',
          'Connect briefly to Michael Nelson’s SEP warning against logical omniscience in possible-worlds semantics.',
        ],
        modelAnswer:
          'A linguistic context is **referentially transparent** when co-referential singular terms can be substituted *salva veritate* (preserving truth value, per Leibniz’s Law) and Existential Generalization holds validly. Propositional attitude verbs such as “believes,” “knows,” and “fears” create **referentially opaque** contexts because both principles break down inside their embedded “that”-clauses. For example, although *Hesperus = Phosphorus* (both name Venus), “Hammurabi believed that Hesperus is visible in the evening” can be true while “Hammurabi believed that Phosphorus is visible in the evening” appears false. Likewise, “Ponce de León sought the Fountain of Youth” does not entail `∃x` (Ponce de León sought `x`).\n\nCrucially, as Michael Nelson highlights in his SEP entry, attitude reports go beyond mere **intensionality** to **hyperintensionality**. Modal operators like “necessarily” (`□`) are *intensional*—sensitive to variations in extension across possible worlds—yet they allow substitution of necessarily equivalent expressions (since `□(2 + 2 = 4)` and `□(Fermat’s Last Theorem)` share the same truth value across all worlds). Belief contexts are **hyperintensional** because even necessarily co-extensional terms or logically equivalent sentences resist substitution inside “S believes that…”: a student can easily believe that `2 + 2 = 4` without believing a complex mathematical theorem. This hyperintensional granularity explains why simple possible-worlds semantics threatens an implausible **logical omniscience** and motivates structured-proposition theories (Fregean senses or Russellian complexes).',
        simpleAnswerHi:
          'सीधे शब्दों में, किसी भाषायी संदर्भ को referentially transparent तब कहते हैं जब एक ही चीज के दो नाम बदलने पर truth value न बदले (Leibniz’s Law) और Existential Generalization सही काम करे। लेकिन ’believes that’ जैसे propositional attitude verbs **referentially opaque** होते हैं क्योंकि ये दोनों नियम यहाँ टूट जाते हैं — जैसे ’Hesperus’ और ’Phosphorus’ दोनों Venus हैं, फिर भी ’Hammurabi believed Hesperus is visible in the evening’ सच हो सकता है और ’Phosphorus’ वाला वाक्य गलत। इसके अलावा, ये संदर्भ सिर्फ intensional (possible-world sensitive, जैसे □) नहीं बल्कि **hyperintensional** होते हैं, क्योंकि यहाँ वे वाक्य भी आपस में नहीं बदले जा सकते जो हर possible world में सच हों (जैसे ’2 + 2 = 4’ और Fermat’s Last Theorem)। उत्तर में Michael Nelson (SEP) के हवाले से opacity और hyperintensionality का फर्क साफ दिखाएं और logical omniscience की समस्या का भी हल्का जिक्र करें।',
        examinerNote:
          'Reward clear separation of (a) opacity (Leibniz’s Law + EG failure) and (b) hyperintensionality vs. mere modal intensionality, anchored in Nelson’s SEP examples.',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§1–2.',
      },
      {
        id: 'qa_u1_med',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'Compare Frege’s indirect-reference (*ungerade Bedeutung*) solution to Frege’s Puzzle in attitude reports with the Naive Russellian pragmatic response.',
        questionHi:
          'Attitude reports में Frege’s Puzzle के लिए Frege के indirect-reference (*ungerade Bedeutung*) समाधान की तुलना Naive Russellian pragmatic जवाब से करें।',
        keyTermsToInclude: [
          'Sinn and Bedeutung',
          'Ungerade Bedeutung (indirect reference)',
          'Semantic innocence',
          'Singular proposition',
          'Pragmatic implicature',
          'Guise / mode of presentation',
        ],
        answerOutline: [
          'State the inconsistent triad behind Frege’s Puzzle in attitude reports (Millianism, Compositionality, Substitutivity *salva veritate*).',
          'Expound Frege’s semantic shift: in *ungerade Rede*, embedded words refer to their customary senses, preserving compositionality and intuitive truth-value divergence.',
          'Note objections to Frege (Davidson’s semantic innocence, infinite hierarchy of senses).',
          'Expound Naive Russellianism (Salmon/Soames): identical semantic truth value via singular propositions `⟨x, F⟩`, shifting guise-differences to pragmatics.',
          'Critically evaluate the semantics–pragmatics tradeoff between the two.',
        ],
        modelAnswer:
          'Frege’s Puzzle in propositional attitude reports arises from a sharp clash among three plausible principles surveyed by Michael Nelson: (1) **Millianism** (a proper name’s sole semantic content is its referent); (2) **Compositionality** (sentence content is a function of constituent contents and syntax); and (3) **Substitutivity *salva veritate*** (swapping semantically identical expressions preserves truth value). Together, these imply that if “Lois believes that Superman can fly” is true, then “Lois believes that Clark Kent can fly” must also be true—clashing sharply with ordinary speaker intuitions.\n\n**Frege’s Indirect-Reference Solution** resolves the triad semantically by rejecting Millianism and introducing a two-tier semantics of **reference (*Bedeutung*)** and **sense (*Sinn*)**. In ordinary extensional contexts, *“Superman”* refers to Kal-El and expresses a flying-hero sense. Once embedded inside an indirect attitude context (*ungerade Rede*), however, expressions undergo a **reference shift**: each word ceases to refer to its customary object and instead takes its customary sense as its **indirect reference (*ungerade Bedeutung*)**. The embedded clause refers to the *Thought* (*Gedanke*) it normally expresses. Because `Sinn(Superman) ≠ Sinn(Clark Kent)`, the two embedded clauses refer to different Thoughts, blocking substitution while rescuing compositionality and honoring our intuition that one report is true and the other false. Yet Frege pays a steep price: Donald Davidson objects that this violates **semantic innocence** (words ought to keep their ordinary meanings when embedded) and forces an **infinite hierarchy of indirect senses** in nested reports (*“Jimmy believes that Lois believes…”*).\n\n**Naive Russellianism** (championed by Nathan Salmon and Scott Soames and reviewed by Nelson) takes the opposite horn: it preserves Millianism, compositionality, and semantic innocence, and **accepts Substitutivity *salva veritate*** as semantically valid! On this view, “Lois believes that Superman can fly” and “Lois believes that Clark Kent can fly” express the **exact same truth value**—both are semantically **true**, because Lois stands in the belief relation to the singular proposition `⟨Kal-El, Flying⟩`. How, then, do Naive Russellians explain why “Lois believes Clark Kent can fly” *sounds* false? They appeal to **pragmatics**: uttering the name *“Clark Kent”* conversationally implicates that Lois accepts that singular proposition *under a Clark-Kent guise* (way of taking the proposition). Because that pragmatic implicature is false, speakers mistakenly recoil from the report as semantically false.\n\n**Comparative Evaluation:** Frege’s account matches pre-theoretic truth-value judgments cleanly at the cost of semantic complexity and non-innocence; Naive Russellianism achieves an elegant, innocent semantics at the cost of declaring widespread speaker truth-value intuitions systematically mistaken—a tension that also motivates Hidden-Indexical compromise views (`Believes(S, p, m)`).',
        simpleAnswerHi:
          'उत्तर की शुरुआत Frege’s Puzzle के तीन टकराने वाले सिद्धांतों (inconsistent triad) से करें: Millianism, Compositionality, और Substitutivity salva veritate। Frege इस पहेली को semantic shift से सुलझाते हैं — वे कहते हैं कि indirect speech (*ungerade Rede*) के अंदर शब्द अपने सामान्य referent के बजाय अपने customary sense (*ungerade Bedeutung*) को refer करते हैं, जिससे co-referential नाम बदलना रुक जाता है और truth-value का फर्क बच जाता है; हालांकि इस पर Davidson की semantic innocence और infinite hierarchy of senses जैसी आपत्तियाँ आती हैं। इसके उलट, Naive Russellians (Salmon, Soames) singular propositions ⟨x, F⟩ बचाए रखते हैं और ध्यान रखें कि वे **दोनों** reports (’Lois believes Superman flies’ और ’Clark Kent flies’) को semantically **सच** मानते हैं, जबकि गलत लगने की भावना को pragmatics (conversational implicature) के खाते में डालते हैं। आखिर में दोनों के बीच semantics और pragmatics के tradeoff का संतुलित मूल्यांकन करें।',
        examinerNote:
          'Full marks require accurately capturing that Naive Russellians treat *both* reports as semantically *true* (not false!) and explaining the role of *ungerade Bedeutung* accurately.',
        sourceAnchor: 'Nelson, “Propositional Attitude Reports,” SEP (Fall 2024), §§1–4.',
      },
      {
        id: 'qa_u2_short',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'State Quine’s (1956) Ortcutt puzzle and explain why it threatens unconstrained “quantifying in” for *de re* belief reports.',
        questionHi:
          'Quine (1956) की Ortcutt पहेली बताएं और समझाएं कि यह *de re* belief reports के लिए अनियंत्रित ’quantifying in’ के लिए खतरा क्यों है।',
        keyTermsToInclude: [
          'Bernard J. Ortcutt',
          'Notional vs. relational belief',
          'Quantifying in',
          'Referential opacity',
          'Triadic predicate',
        ],
        answerOutline: [
          'Summarize the Ortcutt scenario (brown hat at street vs. gray-haired pillar at beach).',
          'Show how naive quantifying-in / exportation yields `∃x (x = Ortcutt ∧ B(Ralph, Spy(x)) ∧ B(Ralph, ¬Spy(x)))`.',
          'Explain Quine’s semantic diagnosis: variables inside opaque contexts cannot be bound transparently without collapsing rationality or invoking suspect intensions.',
        ],
        modelAnswer:
          'In “Quantifiers and Propositional Attitudes” (1956), W. V. Quine introduces **Bernard J. Ortcutt** to expose a deep flaw in unconstrained **quantifying in** (`∃x B(Ralph, Fx)`). Ralph glimpses a suspicious man in a brown hat and rationally believes he is a spy. Later, Ralph sees a distinguished gray-haired man at the beach—unbeknownst to Ralph, the very same Ortcutt—and rationally believes he is *not* a spy. If belief reports were referentially transparent to objects (*de re* relational belief) via naive exportation, we could simultaneously derive that Ralph believes **of Ortcutt** that he is a spy and believes **of Ortcutt** that he is not a spy.\n\nThis threatens unconstrained quantifying in on two fronts. First, it collapses a wholly rational believer’s cognitive life into apparent inconsistency (`B(Ralph, Spy(x)) ∧ B(Ralph, ¬Spy(x))`) because pure object-level quantification erases the two incompatible guises under which Ralph encounters Ortcutt. Second, Quine argues that binding a variable *across* an opaque sentential operator (`∃x B(r, Fx)`) is semantically unintelligible—analogous to quantifying into quotation marks (`∃x (“x > 7”)`). To salvage relational belief, Quine proposes rewriting it as a **triadic predicate** `Believes(Ralph, Ortcutt, z(z is a spy))` relating believer, object, and an attribute/intension—though Quine himself remains deeply skeptical of attributes for lacking clear identity conditions.',
        simpleAnswerHi:
          'Quine (1956) के Ortcutt उदाहरण में Ralph एक संदिग्ध भूरी टोपी वाले आदमी को देखकर मानता है कि वह जासूस है, और बाद में बीच पर एक सम्मानित सफेद बालों वाले आदमी को देखकर मानता है कि वह जासूस नहीं है — जबकि असल में दोनों एक ही व्यक्ति Bernard J. Ortcutt हैं। अगर हम बिना रोक-टोक के quantifying in या exportation लागू कर दें, तो नतीजा निकलेगा ∃x (x = Ortcutt ∧ B(Ralph, Spy(x)) ∧ B(Ralph, ¬Spy(x))), जिससे पूरी तरह समझदार Ralph एक साथ विरोधाभासी beliefs रखता हुआ दिखेगा। Quine का निष्कर्ष है कि opaque belief operators के अंदर बाहरी quantifier से variable बांधना quotation marks के अंदर quantify करने जैसा अटपटा है, इसलिए relational (de re) belief को सीधे sentential operator से नहीं चलाया जा सकता।',
        examinerNote:
          'Look for precise handling of the two encounters with Ortcutt and Quine’s analogy between opaque belief operators and quotation.',
        sourceAnchor: 'Quine (1956), “Quantifiers and Propositional Attitudes,” pp. 179–187.',
      },
      {
        id: 'qa_u2_long',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question: 'Critically examine David Kaplan’s (1968) defence of “quantifying in” against W. V. Quine’s (1956) skepticism. How do *standard names*, *genetic ‘of’-ness*, and *vividness* rescue *de re* belief reports, and what vulnerabilities remain?',
        questionHi:
          'W. V. Quine (1956) के संदेहवाद के खिलाफ David Kaplan (1968) द्वारा ’quantifying in’ के बचाव का आलोचनात्मक परीक्षण करें। *standard names*, *genetic ’of’-ness*, और *vividness* किस तरह *de re* belief reports को बचाते हैं, और कौन-सी कमियां बाकी रह जाती हैं?',
        keyTermsToInclude: [
          'Notional vs. relational',
          'Bernard J. Ortcutt',
          'Standard names',
          'The shortest spy (Exportation)',
          'R(α, x, a)',
          'Denotation',
          'Genetic ‘of’-ness',
          'Vividness',
        ],
        answerOutline: [
          'Introduction: Frame the Quine–Kaplan debate over the intelligibility of quantifying into modal and epistemic contexts.',
          'Section 1: Quine’s (1956) challenge—notional vs. relational scope, opacity as quotation-like, Ortcutt’s apparent inconsistency, and skepticism toward attributes.',
          'Section 2: Kaplan’s (1968) two-stage Fregean rescue—(a) standard/necessary names in modal logic; (b) the shortest-spy objection against unrestricted exportation in belief.',
          'Section 3: Detailed exposition of `R(α, x, a)`—Denotation (semantic), Genetic ‘of’-ness (causal/photographic), and Vividness (internal cognitive richness)—and how it resolves Ortcutt.',
          'Section 4: Critical objections—vagueness of vividness, Kripke’s (2011) challenge to acquaintance constraints, and borderline *de re* cases.',
          'Conclusion: Synthesize Kaplan’s achievement and lasting legacy.',
        ],
        modelAnswer:
          '### 1. The Problem of Quantifying In: Quine’s Challenge (1956)\nWhen we move from a **notional (*de dicto*)** report such as “Ralph believes that someone is a spy” (`B(r, ∃x Sx)`) to a **relational (*de re*)** report such as “There is someone whom Ralph believes to be a spy” (`∃x B(r, Sx)`), we perform what W. V. Quine calls **quantifying in**: binding a variable inside an attitude context from an external quantifier. In “Quantifiers and Propositional Attitudes” (1956), Quine contends that this operation is deeply problematic. Because propositional attitude verbs create **referentially opaque** contexts (blocking co-referential substitution), a variable sitting inside `B(r, ...)` cannot behave purely extensionally—any more than `∃x (“x contains three letters”)` makes sense across quotation marks.\n\nQuine reinforces this technical objection with the **Bernard J. Ortcutt** puzzle. Ralph observes a suspicious man in a brown hat and believes him a spy; later he observes a respected gray-haired citizen at the beach—in fact, the same Ortcutt—and believes him *not* to be a spy. If we allow unconstrained exportation from *de dicto* to *de re* (`B(r, Fa) → ∃x B(r, Fx)`), we must attribute to rational Ralph both `B(r, Spy(Ortcutt))` and `B(r, ¬Spy(Ortcutt))`. Worse still, someone who merely believes the triviality *“there are spies”* or *“the shortest spy is a spy”* would risk acquiring *de re* beliefs about total strangers. Quine’s proposed fix—recasting relational belief as a **triadic predicate** `Believes(Ralph, Ortcutt, z(z is a spy))`—forces us to quantify over **attributes/intensions**, which Quine rejects on ontological grounds for lacking extensional identity conditions.\n\n### 2. Kaplan’s Two-Stage Fregean Rescue (1968)\nIn “Quantifying In” (1968), David Kaplan rehabilitates *de re* quantification within a broadly Fregean representational framework. Crucially, Kaplan separates **modal** contexts from **epistemic/belief** contexts:\n\n- **Stage 1 (Modal Quantifying-In and Standard Names):** Quine famously worried about `∃x □(x > 7)` because `9 > 7` is necessary while *“the number of planets > 7”* is contingent. Kaplan answers by introducing **standard (necessary) names**—expressions such as the Arabic numeral `“9”` that denote the exact same object in every possible world (essentially rigid, non-contingent designators of mathematical objects). Quantifying into `□(...x...)` is intelligible because it amounts to saying there is an object `x` whose *standard name* `α` satisfies `□(⌜α > 7⌝)`.\n- **Stage 2 (Epistemic Quantifying-In and the Shortest Spy):** In belief contexts, however, standard names neither exist for ordinary contingent individuals like Ortcutt nor suffice to block absurd *de re* attributions. Consider Kaplan’s **Shortest Spy** argument: virtually every rational person believes *de dicto* that *the shortest spy is a spy* (`B(r, Spy(ιx Sx))`). If **Unrestricted Exportation** held (`B(r, F(t)) → ∃x (x = t ∧ B(r, Fx))`), then Ralph would automatically hold a *de re* belief *of* whichever stranger happens to be the shortest spy! Intuitively, Ralph has no *de re* belief about that stranger at all—otherwise counter-intelligence could locate spies merely by exporting trivial tautologies.\n\n### 3. The Representation Relation `R(α, x, a)`\nTo make quantifying into belief contexts intelligible while blocking the shortest-spy overgeneration, Kaplan defines `∃x B(a, Fx)` via existential quantification over an internal mental name or representation `α` (an expression in `a`’s conceptual repertoire) that stands in a special three-part **representation relation `R(α, x, a)`** (“`α` represents `x` to `a`”):\n`∃α [R(α, x, a) ∧ B(a, ⌜α is F⌝)]`.\n\nFor `α` to satisfy `R(α, x, a)`, three jointly necessary conditions must hold:\n1. **Denotation (Semantic Condition):** `α` must actually denote `x`. (Hallucinatory names like “Pegasus” or “Santa” denote nothing and therefore cannot ground *de re* beliefs about external things.)\n2. **Genetic “Of”-ness (Causal/External Condition):** `x` must play the appropriate causal-historical role in `a`’s acquisition of `α`. Kaplan illustrates this with photographs: a photo of identical twin A looks qualitatively indistinguishable from twin B, yet it is a picture **of** twin A because light from twin A caused the image. Similarly, a mental name `α` is *of* `x` only if `x` caused the mental file—immediately disqualifying descriptive accidents like *“the shortest spy”* or *“the first child born in the 22nd century,”* which denote their target purely by descriptive satisfaction without any causal link.\n3. **Vividness (Cognitive/Internal Condition):** `α` must be **vivid** for `a`—meaning it occupies a rich, image-like, central, and interconnected dossier in `a`’s cognitive life (the internal analogue of acquaintance, independent of whether `α` even denotes anything real!). A vivid mental file of a friend differs sharply from a thin, bare label learned second-hand.\n\n**How Kaplan Solves Ortcutt:** Because `R(α, x, a)` relativizes *de re* belief to *representations* `α`, Ralph’s mind suffers no contradiction. Ralph holds `B(Ralph, ⌜α₁ is a spy⌝)` using `α₁` (his vivid, causally anchored brown-hat representation of Ortcutt), and `B(Ralph, ⌜α₂ is not a spy⌝)` using `α₂` (his distinct vivid, causally anchored beach representation of Ortcutt). Both `α₁` and `α₂` represent Ortcutt to Ralph (`R(α₁, Ortcutt, Ralph)` and `R(α₂, Ortcutt, Ralph)`), cleanly explaining how a rational thinker can hold opposite beliefs *of* one person without endorsing `p ∧ ¬p`.\n\n### 4. Critical Evaluation and Remaining Vulnerabilities\nDespite its brilliance, Kaplan’s account faces three major challenges:\n- **Vagueness of Vividness:** Kaplan himself candidly admits that **vividness is a matter of degree**. How rich must my mental file of Aristotle, a briefly glimpsed passerby, or a minor historical figure be to cross the threshold from *de dicto* to *de re*? This makes truth conditions for *de re* reports contextually shifting and imprecise—ironically echoing Quine’s complaint that relational belief lacks sharp boundaries.\n- **Kripke’s (2011) Attack on Acquaintance Restrictions:** In “Unrestricted Exportation and Some Morals for the Philosophy of Language,” Saul Kripke questions whether ordinary English *believes-of* reports really obey Kaplan’s causal/vividness barriers. If a newspaper announces *“The winner of the lottery won $10 million,”* speakers often report *“She believes of the winner (John) that he won $10 million,”* even absent vivid acquaintance. Kripke suggests that the strangeness of *“Ralph believes of Ortcutt that he is a spy”* (in the shortest-spy case) may be **pragmatic**—misleadingly omitting the descriptive guise—rather than a semantic falsehood.\n- **Non-Descriptive Direct Reference:** Subsequent Direct Reference theorists argue that ordinary proper names function rigidly without Fregean descriptive senses, shifting focus from Kaplan’s Fregean `α`-representations toward singular propositions paired with pragmatic guises.\n\n### Conclusion\nKaplan (1968) remains the gold-standard Fregean defense of quantifying in. By uniting semantic denotation, external causal *‘of’-ness*, and internal *vividness* in `R(α, x, a)`, Kaplan defeats Quine’s Ortcutt paradox and blocks trivial exportation—even as his reliance on degree-vague vividness and acquaintance sets the stage for Kripke’s (1979, 2011) radical interventions.',
        simpleAnswerHi:
          'इस लंबे उत्तर को चार साफ हिस्सों में बांटें। पहले हिस्से में Quine (1956) की चुनौती रखें: notional (de dicto) बनाम relational (de re) scope का फर्क, belief opacity की quotation से तुलना, Ortcutt की विरोधाभासी पहेली, और triadic predicate का प्रस्ताव। दूसरे हिस्से में Kaplan (1968) का दो-चरणीय बचाव समझाएं: पहले modal logic में ’standard names’ (जैसे ’9’) से necessity वाली पहेली का हल, और फिर epistemic belief में ’shortest spy’ उदाहरण के जरिए unrestricted exportation पर रोक। तीसरे हिस्से में Kaplan के R(α, x, a) की तीनों शर्तें विस्तार से लिखें — Denotation (semantic), Genetic ’of’-ness (causal/तस्वीर जैसा रिश्ता), और Vividness (दिमाग में गहरा और स्पष्ट होना)। चौथे हिस्से में इसकी कमियां दिखाएं — जैसे vividness की अस्पष्टता, सीमावर्ती मामले, और Kripke (2011) की pragmatic चुनौती कि शायद आम भाषा में acquaintance की semantic बाधा जरूरी ही न हो। अंत में Quine और Kaplan दोनों की दार्शनिक देन का निष्कर्ष दें।',
        examinerNote:
          'Ensure balanced coverage of BOTH Quine (1956) and Kaplan (1968), explicitly naming all three conditions of `R(α, x, a)` and evaluating Kripke’s (2011) pragmatic pushback.',
        sourceAnchor: 'Quine (1956), pp. 177–187; Kaplan (1968), pp. 178–214; Kripke (2011).',
      },
      {
        id: 'qa_u3_short',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain why Kripke’s **Paderewski** case in “A Puzzle About Belief” (1979) is dialectically stronger than the **Pierre** (*Londres/London*) case.',
        questionHi:
          'समझाएं कि Kripke के ’A Puzzle About Belief’ (1979) में **Paderewski** केस, **Pierre** (*Londres/London*) केस से तार्किक रूप से ज्यादा मजबूत क्यों है।',
        keyTermsToInclude: [
          'Disquotational Principle (DP)',
          'Principle of Translation (PT)',
          'Pierre',
          'Paderewski',
          'Direct Reference / Millianism',
        ],
        answerOutline: [
          'Recap how Pierre’s paradox uses BOTH DP and PT (*Londres* ↔ *London*).',
          'Show how an objector might escape Pierre by challenging PT or claiming French/English idiolect mismatch.',
          'Explain Peter’s Paderewski case: one monolingual English name, triggering `B(p) ∧ B(¬p)` via DP *alone*.',
          'State the moral: attitude paradoxes do not depend on translation or two distinct co-referential names.',
        ],
        modelAnswer:
          'In “A Puzzle About Belief” (1979), Saul Kripke first constructs the **Pierre** puzzle using two minimal rules: the **Disquotational Principle (DP)** (sincere reflective assent to `“p”` warrants attributing belief that `p`) and the **Principle of Translation (PT)** (faithful translation preserves truth). Pierre assents in French to *“Londres est jolie”* and later, living in an unattractive part of London without realizing `London = Londres`, assents in English to *“London is not pretty.”* Applying DP and PT forces us to say Pierre believes both `p` and `¬p`.\n\nHowever, a critic might try to rescue ordinary belief attribution by blaming **PT**—claiming that Pierre’s French *“Londres”* and English *“London”* cannot safely be translated into each other because they carry different subjective associations. Kripke’s **Paderewski** case closes that escape route completely. Peter, a monolingual English speaker, hears of Ignacy Jan Paderewski as a brilliant pianist and assents to *“Paderewski had musical talent.”* Later, hearing of Paderewski as Polish prime minister and assuming politicians lack musicality, he assents to *“Paderewski had no musical talent.”* Using **DP alone**—with **zero translation** and **zero substitution of two distinct names**—we still derive `B(Peter, p) ∧ B(Peter, ¬p)` for a wholly rational thinker. Thus, neither translation nor Direct Reference’s substitution of distinct names is the sole culprit behind belief paradoxes.',
        simpleAnswerHi:
          'Pierre की पहेली में Kripke को दो नियम इस्तेमाल करने पड़ते हैं — Disquotational Principle (DP) और Principle of Translation (PT), ताकि फ्रेंच ’Londres est jolie’ को अंग्रेजी ’London is pretty’ से जोड़ा जा सके। इसलिए कोई आलोचक PT पर सवाल उठाकर या फ्रेंच-अंग्रेजी के निजी अर्थों में फर्क बताकर Pierre केस से बचने की कोशिश कर सकता है। लेकिन Paderewski केस में Peter केवल अंग्रेजी बोलता है और एक ही public नाम ’Paderewski’ को संगीत और राजनीति के दो अलग संदर्भों में सुनकर विरोधाभासी beliefs जताता है, जिससे **बिना किसी अनुवाद (zero PT)** और **बिना दो अलग नामों के substitution के** केवल DP से ही B(p) ∧ B(¬p) निकल आता है। यही बात Paderewski केस को ज्यादा मजबूत बनाती है क्योंकि यह साबित करता है कि पहेली अनुवाद या Millian substitution की गलती नहीं है।',
        examinerNote:
          'Key point: Paderewski eliminates *both* PT (translation) and two-name substitution (*Hesperus/Phosphorus*), leaving DP alone.',
        sourceAnchor: 'Kripke (1979), “A Puzzle About Belief,” pp. 265–269.',
      },
      {
        id: 'qa_u3_med',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'Analyze Kripke’s (2011) discussion of **Unrestricted Exportation** and explain its philosophical morals regarding *de re* belief and the semantics–pragmatics boundary.',
        questionHi:
          'Kripke (2011) की **Unrestricted Exportation** पर चर्चा का विश्लेषण करें और *de re* belief तथा semantics–pragmatics की सीमा के बारे में इसके दार्शनिक सबक समझाएं।',
        keyTermsToInclude: [
          'Unrestricted Exportation',
          'De dicto vs. de re',
          'Shortest spy',
          'Acquaintance / Vividness',
          'Semantics vs. pragmatics',
          'Guise omission',
        ],
        answerOutline: [
          'Define Exportation (`B(a, F(t)) → B(a, of t, F)`) and review why Quine (1956) and Kaplan (1968) restricted it (*shortest spy*).',
          'Present Kripke’s (2011) challenge to acquaintance/vividness conditions in ordinary *believes-of* reports.',
          'Explain the semantic vs. pragmatic diagnosis: why unrestricted exportation may be *semantically* defensible while omitting the guise is *pragmatically* misleading.',
          'Connect these morals to Direct Reference and Frege’s Puzzle.',
        ],
        modelAnswer:
          'The **Exportation Principle** licenses moving from an internal *de dicto* belief report (“Ralph believes that `t` is `F`”) to an external *de re* report (“Ralph believes *of* `t` that it is `F`” / `∃x (x = t ∧ B(r, Fx))`). Following Quine (1956), David Kaplan (1968) argued forcefully that exportation must be **severely restricted**: if we could export freely from “Ralph believes that *the shortest spy* is a spy,” we would absurdly conclude that Ralph holds a *de re* belief *of* Ortcutt (the actual shortest spy) despite having zero causal or cognitive contact with him. Hence Kaplan restricted exportation via **genetic ‘of’-ness** and **vividness**.\n\nIn “Unrestricted Exportation and Some Morals for the Philosophy of Language” (2011), Saul Kripke subjects this orthodoxy to rigorous scrutiny. First, Kripke questions whether ordinary English *believes-of* attributions actually enforce Kaplanian vividness or Russellian acquaintance thresholds. Speakers routinely issue unproblematic *de re* reports about distant historical figures, unknown lottery winners, or future individuals (*“She believes of whoever wrote this anonymous manuscript—who turns out to be Maya—that she is brilliant”*), where vivid perceptual acquaintance is absent. Trying to draw a sharp semantic line between “acquainted enough for *de re*” and “mere descriptive *de dicto*” proves arbitrary and unstable.\n\nSecond, Kripke explores the radical possibility of **Unrestricted Exportation**—and draws deep morals about the **semantics–pragmatics boundary**. Suppose that semantically, whenever `t` denotes `x` and `A` believes `t` is `F`, `A` truly stands in a *believes-of* relation to `x` (`B(A, of x, F)`). Why, then, does reporting *“Ralph believes of Ortcutt that he is a spy”* sound bizarre or false when Ralph only believes *“the shortest spy is a spy”*? Kripke diagnoses this as a **pragmatic** defect, not a semantic falsity! In conversation, dropping the descriptive guise (*“under the description ‘the shortest spy’”*) violates Gricean expectations of relevance and informativeness: listeners naturally assume a bare *believes-of* report tracks normal, non-trivial acquaintance. Once the reporter explicitly restores the guise (*“Ralph believes of Ortcutt—namely, qua whoever is the shortest spy—that he is a spy”*), the intuitive discomfort largely evaporates.\n\n**Philosophical Moral:** Just as Kripke (1979) and Neo-Russellians argue that substitution resistance in Frege’s Puzzle reflects pragmatic conveyance of guises rather than semantic falsity, Kripke (2011) reveals that the celebrated *de re* / *de dicto* acquaintance barrier may itself be a pragmatic phenomenon governing *how* conversational contexts require us to report guises, rather than a deep metaphysical or epistemic divide built into the truth-conditional semantics of belief.',
        simpleAnswerHi:
          'पहले Exportation नियम (B(a, F(t)) → ∃x (x = t ∧ B(a, Fx))) की परिभाषा दें और बताएं कि Quine (1956) व Kaplan (1968) ने ’shortest spy’ जैसी अजीब रिपोर्ट रोकने के लिए इस पर vividness और acquaintance की सख्त सीमाएं क्यों लगाईं। फिर Kripke (2011) की चुनौती समझाएं: वे दिखाते हैं कि आम अंग्रेजी के ’believes of’ वाक्यों में कई बार acquaintance के बिना भी exportation स्वाभाविक लग सकता है। Kripke का मुख्य दार्शनिक सबक semantics और pragmatics के बंटवारे को लेकर है — शायद unrestricted exportation **semantically** सही हो, और ’shortest spy’ के बारे में de re रिपोर्ट का अजीब लगना केवल एक **pragmatic** नियम टूटने (जरूरी guise छिपाने) की वजह से हो। अंत में इसे Direct Reference और Frege’s Puzzle के व्यापक संदर्भ से जोड़ें।',
        examinerNote:
          'Emphasize Kripke’s shift from *semantic acquaintance barriers* (Kaplan) to *pragmatic norms on omitting guises* in natural language.',
        sourceAnchor: 'Kripke (2011), “Unrestricted Exportation and Some Morals for the Philosophy of Language,” *Philosophical Troubles*, Vol. I.',
      },
      {
        id: 'qa_u4_short',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain David Lewis’s (1979) **Two Gods** thought experiment and state what it is designed to prove about the objects of belief.',
        questionHi:
          'David Lewis (1979) के **Two Gods** thought experiment को समझाएं और बताएं कि यह belief के विषयों के बारे में क्या साबित करने के लिए बनाया गया है।',
        keyTermsToInclude: [
          'Two Gods',
          'De dicto omniscience',
          'Self-locating / de se ignorance',
          'Centred worlds',
          'Self-ascription of properties',
        ],
        answerOutline: [
          'Describe the Two Gods setup (same world `w`, tallest mountain/manna vs. coldest mountain/thunderbolts).',
          'Note that both gods know *every* true proposition about which possible world is actual (*de dicto* omniscience).',
          'Identify what each lacks: knowing *which* god he himself is (*de se* self-location).',
          'State Lewis’s conclusion: belief objects are **properties** (sets of centred worlds), not uncentred propositions.',
        ],
        modelAnswer:
          'In “Attitudes De Dicto and De Se” (1979), David Lewis imagines **two omniscient gods** inhabiting a single possible world `w`. One god lives atop the tallest mountain and throws down manna; the other lives atop the coldest mountain and throws down thunderbolts. Neither god is ignorant of any objective, third-personal truth: both know **every true *de dicto* proposition** about `w`—which mountains exist, what each god throws, and every physical and mental fact in the universe.\n\nYet Lewis points out a striking epistemic gap: neither god knows **which of the two gods he himself is**! The god on the tallest mountain does not know *“I live on the tallest mountain”* or *“I throw manna.”* If traditional propositionalism were true—identifying the objects of belief with **propositions** modeled as sets of uncentred possible worlds—then knowing every true proposition about `w` would leave nothing left to learn. The Two Gods prove that **all *de dicto* knowledge together fails to capture irreducibly *de se* (self-locating) knowledge**. Consequently, Lewis concludes that the objects of attitudes are **properties** (formally, sets of **centred worlds** `⟨w, t, x⟩`), and that believing consists in **self-ascribing** a property rather than merely endorsing an uncentred proposition.',
        simpleAnswerHi:
          'Lewis (1979) एक ही possible world w में रहने वाले दो सर्वज्ञ देवताओं की कल्पना करते हैं: एक सबसे ऊंचे पहाड़ पर बैठकर manna गिराता है और दूसरा सबसे ठंडे पहाड़ पर बैठकर बिजली (thunderbolts) गिराता है। दोनों देवता हर objective और third-personal सच जानते हैं — यानी उन्हें इस बारे में हर true de dicto proposition पता है कि कौन-सा possible world वास्तविक है। फिर भी दोनों में एक अहम अनभिज्ञता है: कोई भी देवता यह नहीं जानता कि वह खुद कौन-सा देवता है (self-locating *de se* ज्ञान)। चूंकि दोनों एक ही uncentred world w में रहते हैं, इसलिए uncentred possible worlds का कोई भी सेट उन्हें अलग नहीं कर सकता; इससे Lewis साबित करते हैं कि belief का विषय uncentred propositions नहीं, बल्कि **properties** (centred worlds के sets) हैं जिन्हें हम खुद पर self-ascribe करते हैं।',
        examinerNote:
          'Ensure the student clearly states *why* uncentred possible worlds cannot separate the two gods (they inhabit the *same* world `w`).',
        sourceAnchor: 'Lewis (1979), “Attitudes De Dicto and De Se,” pp. 520–521.',
      },
      {
        id: 'qa_u4_long',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question: 'Evaluate the debate between David Lewis (1979) and Ofra Magidor (2015) on *de se* attitudes. Does Lewis’s centred-world model demonstrate that *de se* attitudes are irreducible, or is Magidor right that the *de se* is a philosophical “myth”?',
        questionHi:
          '*De se* attitudes पर David Lewis (1979) और Ofra Magidor (2015) की बहस का मूल्यांकन करें। क्या Lewis का centred-world मॉडल साबित करता है कि *de se* attitudes irreducible हैं, या Magidor सही कहती हैं कि *de se* एक दार्शनिक ’myth’ है?',
        keyTermsToInclude: [
          'Two Gods',
          'Heimson and Hume',
          'Centred worlds ⟨w, t, x⟩',
          'Self-ascription of properties',
          'Inhabitation property',
          'Acquaintance relation',
          'Myth of the De Se',
          'Parity argument (de hoc vs. de se)',
          'First-person guise',
        ],
        answerOutline: [
          'Introduction: Frame the shift from *de dicto* / *de re* to *de se* and the Lewis–Magidor clash.',
          'Section 1 (Lewis 1979): Present the three arguments against propositionalism (Two Gods, Lingens/Bear, Heimson–Hume).',
          'Section 2 (Lewis’s Formal Architecture): Explain centred worlds `⟨w, t, x⟩`, self-ascription of properties, reduction of *de dicto* (inhabitation properties), and reduction of *de re* (acquaintance relations).',
          'Section 3 (Magidor 2015): Present Magidor’s four-pronged critique—(i) Two Gods / Fregean guise ignorance, (ii) action explanation without *de se*, (iii) parity with *de hoc* demonstratives in belief sharing, (iv) `PRO` / linguistic reports.',
          'Section 4 (Critical Adjudication): Assess whether Magidor’s “first-person guise” genuinely eliminates the *de se* or smuggles it back in.',
          'Conclusion: Balanced synthesis of what survives in each account.',
        ],
        modelAnswer:
          '### 1. From Propositionalism to *De Se* Exceptionalism\nFor decades, standard possible-worlds semantics modeled the object of belief as a **proposition**—a set of uncentred possible worlds separating worlds where the belief is true from worlds where it is false. In “Attitudes De Dicto and De Se” (1979), David Lewis mounts a revolutionary challenge to this picture, arguing that first-personal, self-locating (**de se**) attitudes break traditional propositionalism and require rebuilding all attitude semantics around **properties** and **centred worlds**. Over three decades later, Ofra Magidor’s “The Myth of the De Se” (2015) directly challenges this orthodoxy, contending that *de se* attitudes form no irreducible semantic or metaphysical kind.\n\n### 2. Lewis’s Case for Irreducible *De Se* Attitudes (1979)\nLewis deploys three classic cases to show that *de dicto* propositions—and even standard *de re* beliefs—leave out essential *de se* content:\n1. **The Two Gods:** Two gods inhabit the same world `w` (one on the tallest mountain throwing manna, the other on the coldest mountain throwing thunderbolts). Both know *every* true proposition about `w`, yet neither knows *which* god he himself is. Uncentred propositions cannot capture this self-locating ignorance because both gods live in the exact same world `w`.\n2. **Lingens & Action Cases:** An amnesiac like Rudolf Lingens can read a complete biography of himself and a complete map of Stanford’s library yet still not know *“I am Rudolf Lingens”* or *“I am in aisle five.”* Likewise, seeing oneself on a monitor and thinking *“That person’s pants are on fire”* (a *de re* belief about oneself!) fails to trigger the action motivated by *“My pants are on fire”* (*de se*).\n3. **Heimson and Hume:** Mad Heimson believes *“I am David Hume,”* just as Hume himself believed *“I am David Hume.”* Both appear to hold the same cognitive attitude, yet they cannot share a *de dicto* proposition (Hume’s is true, Heimson’s is false, and Heimson is not believing a necessary falsehood).\n\n**Lewis’s Centred-World Solution:** Lewis replaces propositions with **properties**, formally modeled as sets of **centred worlds** `⟨w, t, x⟩` (a world `w` anchored on an individual `x` at time `t`). Believing is **self-ascribing a property**: locating oneself among centred worlds. In this remarkably unified framework:\n- Heimson and Hume self-ascribe the **exact same property** (*being David Hume*: `{⟨w, x⟩ : x = Hume in w}`), true of Hume and false of Heimson.\n- **De dicto reduces to *de se***: every uncentred proposition `P` corresponds to the **inhabitation property** `{⟨w, x⟩ : w ∈ P}`—inhabiting a `P`-world.\n- **De re reduces to *de se***: `x` believes *de re* of `y` that `y` is `F` iff `x` bears a unique **acquaintance relation `R`** to `y` and self-ascribes *bearing `R` to a unique individual who is `F`*. Thus all attitudes become *de se* self-ascriptions.\n\n### 3. Magidor’s Critique: “The Myth of the De Se” (2015)\nIn “The Myth of the De Se” (2015), Ofra Magidor denies neither that people have first-person thoughts nor that “I” is an indexical. Rather, she attacks **de se exceptionalism**—the claim that *de se* attitudes constitute a sui generis category that refutes propositionalism. She systematically dismantles the four main pillars of the Lewis–Perry orthodoxy:\n\n1. **Refuting the Ignorance Argument (Two Gods / Lingens):** Why does the tallest-mountain god seem ignorant despite knowing “all non-*de-se* propositions”? Magidor spots a fatal dilemma. If propositions are coarse-grained sets of worlds, the god already knows `g₁` throws manna—so his ignorance of *“I am `g₁`”* is simply ignorance of an identification connecting two modes of presentation (`this perceiver = g₁`). Under fine-grained Fregean or structured *de re* propositions, the god **does** lack non-*de-se* propositions (such as *that `g₁` is on the tallest mountain* grasped under a perceptual guise). The Two Gods puzzle is structurally identical to Frege’s Puzzle (*Hesperus = Phosphorus*), not a uniquely *de se* phenomenon.\n2. **Refuting the Action-Explanation Argument:** Does rational action require *de se* belief? Magidor argues that **non-indexical *de re* beliefs** (or standard propositions grasped under a first-person guise) explain action perfectly well when paired with normal desires—and conversely, *de se* beliefs neither guarantee action (if an agent has abnormal desires or dissociative beliefs) nor outperform ordinary demonstrative beliefs (*“This body is being attacked by a bear”*).\n3. **Refuting Belief-Sharing & Parity with *De Hoc* Demonstratives (Heimson–Hume):** Magidor deploys a powerful **parity argument**. Two speakers in different rooms pointing at different men and saying *“That man is a spy”* (*de hoc*) share a cognitive character/functional role while expressing propositions with opposite truth values—just like Heimson and Hume! Yet theorists do not abandon propositions for *de hoc* demonstratives; they simply distinguish **semantic content** (truth-evaluable propositions) from **cognitive character/guise**. Treating “I” differently is an unmotivated double standard.\n4. **Linguistic Evidence (`PRO`):** Even seemingly obligatory *de se* constructions like *“John hopes [PRO to win]”* can be analyzed as ordinary *de re* attitudes about John held under a **self-acquaintance or first-person mode of presentation** inside standard propositional semantics.\n\n### 4. Critical Adjudication\nWho wins this debate? **Magidor’s critique scores decisive hits** against hasty *Two Gods* and *Heimson–Hume* arguments: she convincingly shows that coarse-grained possible-worlds semantics—not propositionalism *per se*—was the real source of Lewis’s paradoxes, and her *de hoc* parity argument exposes genuine over-inflation in centred-world semantics. Furthermore, Lewis’s own reduction of *de re* to *de se* inherits all the problems of Kaplanian **acquaintance** highlighted by Kripke (2011): we hold *de re* beliefs about unacquainted objects without rich acquaintance relations.\n\nYet **defenders of the *de se*** retain a formidable reply: does Magidor’s appeal to a **“first-person guise”** inside propositionalism secretly **re-import the *de se*** under a new label? After all, what makes a *first-person* mode of presentation uniquely immune to error through misidentification and intimately tied to agency if not its irreducibly self-locating role? Magidor counters that “I” is simply one indexical guise alongside “here,” “now,” and “this,” requiring no centred-world ontology.\n\n### Conclusion\nLewis (1979) transformed philosophy of mind and semantics by uniting *de dicto*, *de re*, and *de se* under property self-ascription over centred worlds. Magidor (2015) forces a profound reassessment: once we replace coarse-grained world-sets with fine-grained Fregean or structured *de re* propositions, the alleged rupture between third-personal propositions and first-personal thought largely dissolves—leaving the debate focused on whether “first-person guises” are merely one indexical tool among many or remain cognitively sui generis.',
        simpleAnswerHi:
          'इस 20 अंकों के उत्तर को संतुलित और व्यवस्थित ढंग से चार भागों में लिखें। पहले भाग में Lewis (1979) के propositionalism के खिलाफ तीन मुख्य तर्क रखें: Two Gods (uncentred propositions की कमी), Lingens/Bear केस (action motivation के लिए ’I’ की जरूरत), और Heimson–Hume (समान मानसिक अवस्था पर अलग truth values)। दूसरे भाग में Lewis का formal ढांचा स्पष्ट करें — centred worlds ⟨w, t, x⟩, properties का self-ascription, inhabitation property के जरिए de dicto को de se में बदलना, और acquaintance के जरिए de re को समझाना। तीसरे भाग में Magidor (2015) का चार-सूत्रीय जवाब दें: Two Gods में सामान्य Fregean/guise अनभिज्ञता, बिना centred worlds के action explanation, Heimson–Hume की आम demonstratives (’that’) से parity, और भाषायी आंकड़ों (PRO) का साधारण विश्लेषण। चौथे भाग में आलोचनात्मक फैसला करें कि क्या Magidor का ’first-person guise’ सचमुच de se को खत्म करता है या उसे पिछले दरवाजे से वापस ले आता है, और दोनों पक्षों के मजबूत बिंदुओं को मिलाकर निष्कर्ष लिखें।',
        examinerNote:
          'Top-band essays must give full, fair exposition to BOTH Lewis’s formal centred-world reductions (*de dicto* via inhabitation, *de re* via acquaintance) AND Magidor’s four counter-arguments (especially the *de hoc* parity test and the “smuggling the *de se* back in” rejoinder).',
        sourceAnchor: 'Lewis (1979), pp. 513–543; Magidor (2015), pp. 249–283.',
      },
    ],
  },
};

export default suite;
