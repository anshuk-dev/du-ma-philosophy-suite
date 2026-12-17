import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dsc_3',
  code: 'DSC 3',
  semester: 1,
  title: 'Logic',
  guideWords: 'VALIDITY — DEDUCTION — KRIPKE',
  orientation: {
    simpleOverview:
      'Why does a detective know an argument is airtight before checking all the facts, while another argument sounds smooth yet hides a trick? Formal logic teaches us to strip away distracting wording and inspect the pure skeleton of reasoning. In this course, we start with truth-functional logic: turning everyday sentences into symbols for ’and,’ ’or,’ and ’if-then’ and testing arguments with truth tables. Next, we learn natural deduction—step-by-step proofs using clear rules and quantifiers like ’all’ and ’some.’ Then we explore modal logic, adding ’necessarily’ and ’possibly’ through possible worlds. Finally, we compare neat formal symbols with nuanced human conversation.',
    simpleOverviewHi:
      'एक जासूस सारे सबूत जांचने से पहले ही कैसे जान लेता है कि कोई दलील पक्की है, जबकि दूसरी सुनने में चिकनी लगने पर भी खोखली है? **Formal Logic** हमें वाक्यों के भारी शब्दों को हटाकर तर्क का असली ढांचा देखना सिखाती है। इस course की चार units में हम पहले truth-functional logic सीखते हैं—यानी ’and’, ’or’, ’if-then’ को प्रतीकों में बदलकर truth tables से जांचना। फिर **Natural Deduction** में 18 नियमों और quantifiers (’all’, ’some’) से step-by-step proofs बनाते हैं, **Modal Logic** में ’necessarily’ (□) और ’possibly’ (◇) को possible worlds से समझते हैं, और अंत में औपचारिक संकेतों की तुलना रोजमर्रा की बातचीत से करते हैं।',
    whatIsIt:
      'What is Formal & Philosophical Logic? At its core, logic is the systematic study of valid inference—determining when a conclusion is guaranteed to be true whenever its premises are true, purely in virtue of form rather than empirical guesswork. This paper builds the full logical toolkit in four progressive movements: translating ordinary claims into truth-functional formulas and testing them mechanically with truth tables (Hurley Ch. 6); deriving theorems and conclusions step-by-step inside propositional and predicate natural deduction systems (Hurley Ch. 7–8); expanding classical extensional logic with necessity and possibility across Kripke possible-world frames (Priest Ch. 2–3); and resolving the subtle tensions between austere formal notation and living human conversation, restricted quantifiers, definite descriptions, and proper names (Grice 1989; Borg & Lepore 2001).',
    whyItMatters:
      'Every branch of philosophy—metaphysics, epistemology, ethics, philosophy of mind, and philosophy of language—relies on the difference between an argument that merely sounds persuasive and one whose conclusion follows necessarily from its premises. Without formal logic, modal claims ("might have been", "must be"), quantifier scope ambiguities ("everybody loves somebody"), and conversational implications blur into fallacies. Mastering DSC 3 equips you both with mechanical proof-checking fluency and with the semantic machinery behind analytic philosophy, formal linguistics, and automated reasoning.',
    unitArc:
      'Unit 1 establishes the semantic foundation of propositional logic—truth-functional connectives, well-formed formulas, and exhaustive/indirect truth tables. Unit 2 shifts from semantics to syntax, replacing brute-force truth tables with Patrick Hurley’s 18-rule natural deduction calculus, Conditional and Indirect Proof, and full first-order quantification with identity. Unit 3 breaks free of purely truth-functional operators by introducing Graham Priest’s possible-world Kripke semantics, modal tableaux, and the hierarchy of normal modal logics (`K, D, T, B, S4, S5`). Unit 4 turns the mirror back onto natural language, deploying H. P. Grice’s conversational implicature and Borg & Lepore’s account of restricted quantification, Russellian descriptions, and Kripkean rigid designation to explain why natural language appears to diverge from formal logic—and where classical logic genuinely needs enrichment.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Logical Vocabulary & Truth Conditions',
        competency:
          'Distinguish validity from soundness, parse the five truth-functional connectives (`~`, `·`, `∨`, `⊃`, `≡`), define basic modal operators (`□`, `◇`), and identify Grice’s Cooperative Principle.',
        diagnosticCheck:
          'Can you give an example of a valid argument with false premises and a false conclusion, and state the single row that makes `P ⊃ Q` false?',
      },
      {
        tier: 'Intermediate',
        focus: 'Tables, 18-Rule Proofs & Modal Models',
        competency:
          'Construct direct/indirect truth tables, derive theorems using Hurley’s 18 rules plus `CP`/`IP`, evaluate Kripke models `⟨W, R, ν⟩`, and separate conversational implicatures from logical entailment.',
        diagnosticCheck:
          'Can you translate `"A only if B"` vs `"A unless B"`, execute a Conditional Proof, and test `□P` at a world in a 3-world Kripke model?',
      },
      {
        tier: 'Advanced',
        focus: 'Predicate Restrictions, Frame Correspondence & Descriptions',
        competency:
          'Enforce `UI, UG, EI, EG` constraints with identity (`=`), map accessibility conditions (`ρ, σ, τ, η`) to axioms (`T, B, 4, D`), and analyze scope ambiguities in Russellian definite descriptions and generalized quantifiers.',
        diagnosticCheck:
          'Can you spot an illegal `UG` over an `EI`-instantiated term, build a `T` countermodel to `□P ⊃ □□P`, and formalize primary vs secondary scope for `"The King of France is not bald"`?',
      },
      {
        tier: 'Expert',
        focus: 'Metatheory, Non-Classical Critiques & Direct Reference',
        competency:
          'Detect multi-branch indirect-table traps, prove zero-premise tautologies and compare intuitionistic rejections of `IP`, critique Lewisian modal realism vs ersatzism, and synthesize Kripke’s modal/semantic arguments against descriptivism.',
        diagnosticCheck:
          'Can you prove Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` with `CP`+`IP`, show why `◇□P ⊃ □P` succeeds in `S5` yet fails in `S4`, and prove why `"Most F are G"` escapes first-order logic?',
      },
    ],
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Basic Concepts',
      whatThisUnitCovers:
        'Grounded in Patrick Hurley’s *A Concise Introduction to Logic* (12th ed., Chapter 6), this unit introduces the building blocks of deductive propositional logic: truth-apt statements, validity versus soundness, the five truth-functional connectives (`~`, `·`, `∨`, `⊃`, `≡` / `¬, ∧, ∨, →, ↔`), compound formula parsing, complete truth tables for statement classification and pairwise logical relations, and full as well as indirect (short) truth tables for evaluating argument validity.',
      simpleIntro:
        'Suppose someone says, ’Either the train was late or my watch stopped; the train was on time, so my watch stopped.’ Notice you don’t need to know anything about trains or watches to see why that conclusion must follow if the premises are true! That guarantee is deductive validity. In this unit, you learn to separate valid structure from true facts (soundness), translate English words like ’and,’ ’or,’ ’not,’ and ’if...then’ into exact truth-functional symbols, and build truth tables that mechanically test whether any argument is bulletproof or flawed.',
      simpleIntroHi:
        'मान लीजिए कोई कहता है, ’या तो ट्रेन लेट थी या मेरी घड़ी बंद हो गई; ट्रेन तो समय पर थी, इसलिए मेरी घड़ी बंद हो गई।’ गौर कीजिए कि यह बात सच मानने के लिए आपको ट्रेन या घड़ी के बारे में कुछ जानने की ज़रूरत नहीं—तर्क का ढांचा ही इसे पक्का कर देता है! इसी गारंटी को **deductive validity** कहते हैं। इस unit में आप valid ढांचे को सच्चे तथ्यों (**soundness**) से अलग करना, अंग्रेजी शब्दों को exact logical symbols में बदलना, और **truth tables** से किसी भी तर्क की जांच करना सीखते हैं।',
      readingGuides: [
        {
          citation: 'Patrick Hurley (2014) — A Concise Introduction to Logic (12th Ed., Ch. 6)',
          simpleTakeaway:
            'Hurley shows step by step how to turn messy English sentences into clean logical formulas using five basic connectors (¬, ∧, ∨, →, ↔). With truth tables, you never have to guess whether an argument works—you simply check every possible true/false combination. If even one row makes all premises true and the conclusion false, the argument fails.',
          deepInsight:
            'Chapter 6 establishes classical bivalent propositional semantics, distinguishing deductive validity (truth-preservation across all valuations) from soundness and classifying formulas into tautologies, contradictions, and contingencies. Hurley’s indirect truth-table method anticipates semantic proof search by hunting directly for countermodels (assignments making premises true and conclusion false) rather than enumerating all 2ⁿ rows.',
          simpleTakeawayHi:
            'Hurley आसान कदमों में सिखाते हैं कि पेचीदा अंग्रेजी वाक्यों को पाँच बुनियादी चिह्नों (`¬, ∧, ∨, →, ↔`) से साफ logical formulas में कैसे बदलें। **Truth tables** की मदद से आपको कभी अंदाज़ा नहीं लगाना पड़ता—आप हर संभव True/False जोड़ को जांच सकते हैं। अगर एक भी लाइन में सारे premises True हों और conclusion False आ जाए, तो तर्क तुरंत फेल हो जाता है।',
          deepInsightHi:
            'Chapter 6 classical bivalent propositional semantics की नींव रखता है, जहाँ **deductive validity** (सभी valuations में सच बने रहना) को **soundness** से अलग किया जाता है और वाक्यों को tautology, contradiction व contingency में बांटा जाता है। Hurley का **indirect truth-table** तरीका सीधे countermodel खोजने की ओर जाता है ताकि सभी `2ⁿ` rows न लिखनी पड़ें।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Propositions, Deductive Validity, and Soundness',
          tier: 'Basic',
          simpleBasicsHi:
            'एक **proposition** वह साफ वाक्य है जो या तो सच (True) हो या झूठ (False)। किसी तर्क को **valid** तब कहते हैं जब यह नामुमकिन हो कि उसके सारे premises सच हों और फिर भी उसका conclusion झूठ निकल आए। इसे एक सीलबंद पाइप की तरह समझिए: **Validity** सिर्फ पाइप के जोड़ों की मजबूती जांचती है, जबकि **Soundness** देखती है कि पाइप मजबूत होने के साथ-साथ उसमें सच का साफ पानी (true premises) भी बह रहा हो।',
          simpleDeepHi:
            'Hurley (Ch. 1 & 6.4) में validity पूरी तरह formal और semantic है: तर्क `P₁, ..., Pₙ ⊢ C` तभी valid है जब कोई भी valuation हर `Pᵢ` को `T` और `C` को `F` न दे सके। ध्यान रहे कि एक तर्क बिल्कुल झूठे premises और झूठे conclusion के साथ भी **valid** हो सकता है—बस वह **sound** नहीं होगा; सिर्फ ’True premises + False conclusion’ का मिलना ही तर्क को invalid साबित करता है।',
          layer1_whatIsIt:
            'A proposition (or statement) is a declarative sentence that is determinately either true or false. An argument is deductively valid if and only if it is impossible for all of its premises to be true while its conclusion is false; an argument is sound if and only if it is both valid and all of its premises are actually true.',
          layer2_whyItMattersAndAnalogy:
            'Think of a valid argument as a sealed watertight pipe and actual truth as clean water. Validity checks only the pipe’s structural joints—guaranteeing that if true premises enter at the top, a true conclusion must exit at the bottom. Soundness checks both the joints and whether the input water is actually clean. Confusing pipe integrity with water purity is the most frequent beginner mistake in philosophy.',
          layer3_deepMechanism:
            'In Hurley (Ch. 1 & Ch. 6.4), validity is purely semantic and formal: an argument `P₁, ..., Pₙ ⊢ C` is valid iff no valuation assigns `T` to every `Pᵢ` and `F` to `C`. This partitions all argument evaluations into four possible premise-conclusion truth combinations: (1) true premises + true conclusion (compatible with both valid and invalid forms), (2) false premises + true conclusion (compatible with both valid and invalid forms), (3) false premises + false conclusion (compatible with both valid and invalid forms), and (4) true premises + false conclusion (possible ONLY for invalid arguments). Soundness adds the material condition that every `Pᵢ` is actually true, which by validity forces `C` to be actually true.',
          layer4_dialecticalObjections:
            'Relevance and paraconsistent logicians object that classical validity produces "paradoxes of strict/material implication": any argument with contradictory premises (`P, ~P ⊢ Q`, Principle of Explosion) or a tautological conclusion (`P ⊢ Q ∨ ~Q`) is classically valid because it is impossible to make all premises true and the conclusion false, even when `P` and `Q` have zero topical connection. Classical logicians reply that formal logic tracks *necessary truth-preservation* across interpretations, leaving topical relevance to pragmatics or specialized relevance logics.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Never infer invalidity from a false premise or a false conclusion! *"All spiders have eight legs; all eight-legged creatures have wings; therefore all spiders have wings"* has a false second premise and a false conclusion, yet it is **100% deductively valid** (and unsound). Conversely, *"All dogs are animals; all cats are animals; therefore all cats are dogs"* has two true premises and a false conclusion—proving it immediately **invalid**!',
          primarySource: 'Hurley (2014), A Concise Introduction to Logic, 12th ed., Ch. 1 & Ch. 6.4',
          recallAnchor: 'Valid = no [All T premises + F conclusion] row; Sound = Valid + All T premises.',
        },
        {
          id: 'u1_c2',
          name: 'The Five Truth-Functional Connectives and Main Operators',
          tier: 'Intermediate',
          simpleBasicsHi:
            'जब किसी बड़े वाक्य का सच या झूठ उसके छोटे हिस्सों के सच-झूठ पर निर्भर हो, तो उसे **truth-functional** कहते हैं। इसके लिए पाँच मुख्य चिह्न हैं: negation (`~`), conjunction (`·`), inclusive disjunction (`∨`), conditional (`⊃`), और biconditional (`≡`)। रोजमर्रा की भाषा में ’If you study, you pass’ और ’Only if you study, you pass’ बहुत एक जैसे लगते हैं, पर प्रतीक इनका तीर (`⊃`) बिल्कुल उलट देते हैं।',
          simpleDeepHi:
            'Hurley (Ch. 6.1–6.2) में सबसे बारीक नियम conditional (`p ⊃ q`) का है: यह केवल एक ही हालत में `F` होता है—जब antecedent `p` तो `T` हो पर consequent `q` `F` हो। इसी तरह translation में ’Q if P’ बनता है `P ⊃ Q`, जबकि ’P only if Q’ बनता है `P ⊃ Q` और ’P unless Q’ का मतलब `~Q ⊃ P` (या `P ∨ Q`) होता है; हर सूत्र की पहचान उसके **main operator** से होती है।',
          layer1_whatIsIt:
            'A compound proposition is truth-functional when its truth value depends solely on the truth values of its atomic components. Hurley formalizes five truth-functional operators: negation (`~` or `¬`), conjunction (`·` or `∧`), inclusive disjunction (`∨`), material conditional (`⊃` or `→`), and material biconditional (`≡` or `↔`), organized unambiguously by parentheses to isolate one main operator.',
          layer2_whyItMattersAndAnalogy:
            'Ordinary English is syntactically slippery: *"Not both A and B"* means something very different from *"Both A and B are not"*, and *"You will pass only if you study"* reverses the arrow compared to *"You will pass if you study"*. Formal operators work like unambiguous arithmetic brackets: once you locate the main operator, you know the exact top-level claim being asserted.',
          layer3_deepMechanism:
            'Each connective defines a fixed truth-function (Hurley Ch. 6.1–6.2): (1) `~p` reverses `p`’s value; (2) `p · q` is `T` iff both `p` and `q` are `T`; (3) `p ∨ q` (inclusive "or") is `F` iff both `p` and `q` are `F`; (4) `p ⊃ q` is `F` iff antecedent `p` is `T` and consequent `q` is `F` (capturing `p` as a sufficient condition for `q`, and `q` as a necessary condition for `p`); (5) `p ≡ q` is `T` iff `p` and `q` have identical truth values. In well-formed formulas (WFFs), the main operator is the operator with the widest scope—the last operation evaluated once inner parentheses are resolved.',
          layer4_dialecticalObjections:
            'Intensional and ordinary-language critics point out two major gaps: first, material implication `p ⊃ q` evaluates to `T` whenever `p` is `F` or `q` is `T` (so *"If the moon is made of cheese, 2+2=4"* is truth-functionally `T` despite lacking causal or conceptual relevance); second, connectives like *"because"*, *"before"*, and *"Smith believes that..."* are non-truth-functional. Unit 3 addresses causal/modal necessity via strict implication, while Unit 4 deploys Gricean pragmatics to defend `⊃` and `∨`.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Three high-frequency translation traps in Hurley 6.1: (1) **`p only if q`** translates as `p ⊃ q` (NOT `q ⊃ p`), because `q` is a necessary condition for `p`; (2) **`p unless q`** translates as `~q ⊃ p` (or `p ∨ q`), never `p ⊃ ~q`; (3) **`Not both A and B`** is `~(A · B)`, whereas **`Neither A nor B`** is `~(A ∨ B)` (equivalent to `~A · ~B`). Always check whether a tilde sits *outside* or *inside* parentheses!',
          primarySource: 'Hurley (2014), Ch. 6.1–6.2 (Symbols, Translation & Truth Functions)',
          recallAnchor: 'If Q then Q⊃P; Only if Q then P⊃Q; Unless Q then ~Q⊃P (or P∨Q); False ⊃ only at T⊃F.',
        },
        {
          id: 'u1_c3',
          name: 'Truth Tables for Statement Classification and Logical Relations',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Truth tables** किसी बड़े तर्क का X-ray करने जैसा है। जब वाक्य में `n` अलग-अलग अक्षर हों, तो `2ⁿ` पंक्तियों में हर संभव True/False की स्थिति लिखकर हम जांचते हैं कि वाक्य हमेशा सच है (**tautology**), हमेशा झूठ है (**contradiction**), या कभी सच और कभी झूठ (**contingent**)। इससे दो वाक्यों के बीच का रिश्ता—जैसे क्या वे एक जैसे हैं (**logically equivalent**) या उल्टे—साफ दिख जाता है।',
          simpleDeepHi:
            'Hurley (Ch. 6.3) के मुताबिक, किसी वाक्य के **main operator column** में सारे `T` हों तो **tautologous**, सारे `F` हों तो **self-contradictory**, और मिले-जुले हों तो **contingent** होता है। दो वाक्यों की तुलना में ध्यान रखें: **Contradictory** वे हैं जो हर row में ठीक उल्टे मान लें, जबकि **Inconsistent** वे हैं जो किसी भी एक row में एक साथ `T` न हो सकें (चाहे कभी दोनों एक साथ `F` हों)।',
          layer1_whatIsIt:
            'Truth tables systematically enumerate all `2ⁿ` possible truth-value assignments across `n` distinct atomic letters to classify single statements (tautologous, self-contradictory, or contingent) and compare pairs of statements (logically equivalent, contradictory, consistent, or inconsistent).',
          layer2_whyItMattersAndAnalogy:
            'A truth table is an exhaustive diagnostic X-ray. Rather than guessing whether a sprawling claim like `[(P ⊃ Q) ⊃ P] ⊃ P` holds by coincidence or necessity, the truth table inspects every conceivable truth-functional world (`2ⁿ` rows) and delivers a decisive verdict from the column beneath the main operator.',
          layer3_deepMechanism:
            'For a single statement (Hurley Ch. 6.3): write `2ⁿ` rows alternating `T/F` cleanly across the atomic guide columns, compute subformulas inside-out, and inspect the **main operator column**: (1) All `T` = **tautologous** (logically true, e.g., `P ∨ ~P`); (2) All `F` = **self-contradictory** (logically false, e.g., `P · ~P`); (3) At least one `T` and one `F` = **contingent**. Comparing two formulas `A` and `B` across the same guide columns: (a) **Logically equivalent** iff `A` and `B` share identical truth values on every row; (b) **Contradictory** iff `A` and `B` have opposite truth values on every row; (c) **Consistent** iff there is at least one row where both `A` and `B` are `T`; (d) **Inconsistent** iff there is no row where both `A` and `B` are `T`.',
          layer4_dialecticalObjections:
            'Computational and expressive objections highlight two limits: first, exponential scaling (`n = 20` requires `1,048,576` rows) makes full truth tables intractable for complex proofs, motivating Unit 2’s natural deduction; second, propositional truth tables are blind to sub-atomic quantifier structure, misclassifying `"All humans are mortal; Socrates is human ⊢ Socrates is mortal"` (`A, B ⊢ C`) as contingent/invalid until predicate logic unpacks internal predicates.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: **Inconsistent ≠ Contradictory!** Two statements are *inconsistent* (contraries) whenever they cannot both be true (`P · Q` and `~P · Q` never share a `T` row), even if they can both be **false** (when `Q = F`). Two statements are *contradictory* only if they have opposite truth values in *every single row* (meaning they can neither both be true nor both be false, e.g. `P` and `~P`). Also note: *every* tautology is logically equivalent to every other tautology, and every self-contradiction is logically equivalent to every other self-contradiction!',
          primarySource: 'Hurley (2014), Ch. 6.3 (Truth Tables for Propositions)',
          recallAnchor: 'Main column: All T = tautology, All F = contradiction, Mixed = contingent; Contradictory = opposite on ALL rows, Inconsistent = never both T.',
        },
        {
          id: 'u1_c4',
          name: 'Direct and Indirect Truth Tables for Argument Validity',
          tier: 'Expert',
          simpleBasicsHi:
            'अगर किसी तर्क में 6 अक्षर हों, तो **direct truth table** में `2⁶ = 64` पंक्तियाँ बनानी पड़ेंगी—जो किसी ताले के सारे नंबर आजमाने जैसा है। **Indirect (short) truth table** स्मार्ट रास्ता अपनाता है: वह सीधे मान लेता है कि सारे premises `T` हैं और conclusion `F` है, और उल्टा हिसाब लगाकर देखता है कि क्या कोई ऐसी संभव स्थिति बन सकती है। अगर कोशिश करने पर contradiction आ जाए, तो तर्क पक्का valid है!',
          simpleDeepHi:
            'Hurley (Ch. 6.5) के इस चार-चरणीय तरीके में हम पहले forced values भरते हैं (जैसे अगर `A ⊃ B` को `F` माना है, तो `A` पक्का `T` और `B` पक्का `F` होगा)। अगर कोई भी एक खुली branch बिना किसी contradiction के पूरी हो जाए, तो counterexample मिल गया और तर्क **invalid** है; और अगर हर संभव branch किसी contradiction पर अटक जाए, तो तर्क **valid** साबित हो जाता है।',
          layer1_whatIsIt:
            'A direct truth table tests argument validity by inspecting all `2ⁿ` rows for any counterexample row where every premise is `T` and the conclusion is `F`; the indirect (short) truth table flips this around, assuming `T` for all premises and `F` for the conclusion and attempting to deduce a consistent atomic assignment backwards.',
          layer2_whyItMattersAndAnalogy:
            'If a 6-variable argument has `2⁶ = 64` truth-table rows, checking all 64 rows is like testing every combination on a padlock. The indirect truth table tries to force the padlock directly into its single "unlocked/invalid" state (`Premises = T, Conclusion = F`): if any combination lets all pins click cleanly, the argument is invalid; if every possible path snaps a pin into contradiction, validity is proved.',
          layer3_deepMechanism:
            'Hurley’s indirect truth-table algorithm (Ch. 6.5) runs in four strict phases: (1) Write premises and conclusion horizontally; assign `T` under every premise’s main operator and `F` under the conclusion’s main operator; (2) Propagate uniquely forced values (e.g., if `A ⊃ B` is `F`, force `A = T` and `B = F`; if `A · B` is `T`, force `A = T` and `B = T`; if `A ∨ B` is `F`, force `A = F` and `B = F`); (3) Whenever a line offers **multiple ways** to satisfy an operator (e.g., `P ∨ Q = T`, `P ⊃ Q = T`, `P · Q = F`, or `P ≡ Q = T/F`), split into exhaustive sub-rows and trace *every* branch; (4) If at least one branch yields a contradiction-free assignment to every letter, the argument is **invalid** (that row is a counterexample); if *every* exhaustive branch ends in an atomic contradiction (`X = T` and `X = F`), the argument is **valid**.',
          layer4_dialecticalObjections:
            'Complexity theorists note that deciding propositional validity via truth-table or indirect branching is `co-NP`-complete: in the worst case, a long chain of disjunction premises (`P₁ ∨ Q₁`, ..., `Pₙ ∨ Qₙ`) forces `2ⁿ` indirect branches, matching the size of a full table. Yet for structured exam arguments with forcing conditionals and negations, indirect tables remain far faster than full tables while staying purely semantic.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield (The Premature Validity Fallacy): Suppose an argument is `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`. Setting `S = F` forces `R = F` and `P = F`. If a student arbitrarily guesses `P = T` first to satisfy `P ∨ Q = T`, they hit a contradiction (`P = T` vs `P = F`) and falsely declare the argument valid! Because `P ∨ Q = T` has a second branch (`P = F, Q = T`), checking that branch yields a valid counterexample (`P = F, Q = T, R = F, S = F`), proving the argument **invalid**. Conversely, if premises alone contradict (`P · ~P ⊢ Q`) or the conclusion is tautological (`P ⊢ Q ∨ ~Q`), contradiction appears immediately and proves validity.',
          primarySource: 'Hurley (2014), Ch. 6.4–6.5 (Truth Tables for Arguments & Indirect Truth Tables)',
          recallAnchor: 'Force Premises=T & Conclusion=F: 1 open branch ⇒ Invalid; ALL branches contradict ⇒ Valid.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'Indirect Truth-Table Proof of Mixed Conditional-Disjunctive Validity',
          proponent: 'Patrick J. Hurley (Classical Truth-Functional Semantics)',
          sourceWork: 'A Concise Introduction to Logic (12th ed.), Ch. 6.5',
          premises: [
            'Premise 1: `P ⊃ (Q · R)` is assigned `T` (attempting to construct a counterexample).',
            'Premise 2: `~R ∨ S` is assigned `T`.',
            'Premise 3: `~S` is assigned `T`.',
            'Supposed Failure of Conclusion: `~P` is assigned `F`.',
          ],
          bridgeRule:
            'Deterministic truth-value propagation: `~P = F` forces `P = T`; `~S = T` forces `S = F`; in Premise 2 (`~R ∨ S = T` with `S = F`), `~R` must be `T`, forcing `R = F`; in Premise 1 (`P ⊃ (Q · R) = T` with `P = T`), `Q · R` must be `T`, forcing both `Q = T` and `R = T`.',
          conclusion:
            'Contradiction (`R = F` and `R = T`) on the unique forced path; therefore no counterexample row exists and `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P` is deductively valid.',
          classicObjection:
            'A relevance critic notes that `Q` plays almost no material role and asks whether truth-table consistency really explains *why* the conclusion follows.',
          counterReply:
            'Truth-table semantics defines validity purely as impossibility of truth-value counterexamples; the step-by-step natural deduction proof in Unit 2 supplies the explanatory syntactic bridge (`Simp`, `DS`, `MT`).',
          simpleSummaryHi:
            'तर्क को गलत साबित करने की कोशिश में हम तीनो premises को `T` और निष्कर्ष `~P` को `F` मान लेते हैं। अब `~P = F` से `P = T` पक्का हो जाता है और `~S = T` से `S = F`; इससे दूसरे premise (`~R ∨ S = T`) में `~R = T` यानी `R = F` मजबूरन तय हो जाता है—जबकि पहले premise (`P ⊃ (Q · R) = T` जहां `P = T`) से `R = T` आ रहा है। एक ही रास्ते पर `R = F` और `R = T` का सीधा टकराव दिखाता है कि कोई counterexample संभव नहीं है, इसलिए argument पक्का valid है (भले ही `Q` की भूमिका मामूली दिखे, truth-table validity सिर्फ counterexample के न होने से तय होती है)।',
        },
        {
          id: 'u1_arg2',
          title: 'Exposing Conditional Fallacy via Indirect Counterexample',
          proponent: 'Patrick J. Hurley (Form Refutation)',
          sourceWork: 'A Concise Introduction to Logic (12th ed.), Ch. 6.5–6.6',
          premises: [
            'Premise 1: `P ⊃ (Q ∨ R)` is assigned `T`.',
            'Premise 2: `~Q` is assigned `T` (forcing `Q = F`).',
            'Premise 3: `R` is assigned `T` (forcing `R = T`).',
            'Supposed Failure of Conclusion: `P` is assigned `F`.',
          ],
          bridgeRule:
            'Evaluate Premise 1 under `P = F, Q = F, R = T`: first compute `Q ∨ R = F ∨ T = T`; then `P ⊃ (Q ∨ R) = F ⊃ T = T`.',
          conclusion:
            'Consistent counterexample valuation (`P = F, Q = F, R = T`) makes all three premises `T` and conclusion `P = F`; therefore the argument commits a disguised fallacy of affirming the consequent and is invalid.',
          classicObjection:
            'Students often read *"If `P`, then `Q` or `R`"* as biconditional (*"if and only if"*), insisting that `R = T` together with `~Q` should establish `P`.',
          counterReply:
            'In classical logic, `P ⊃ (Q ∨ R)` states only that `P` is sufficient for `Q ∨ R`, leaving open that `R` holds independently while `P` is false (`F ⊃ T = T`).',
          simpleSummaryHi:
            'तीनों premises को `T` और निष्कर्ष `P` को `F` रखकर हम देखते हैं कि `~Q = T` से `Q = F` और `R = T` से पहले premise `P ⊃ (Q ∨ R)` का मान `F ⊃ (F ∨ T)` यानी `F ⊃ T = T` आ जाता है। इसका मतलब एक ऐसा consistent row (`P = F, Q = F, R = T`) मिल गया जहां सारे premises सच हैं पर निष्कर्ष झूठा है—इसलिए argument invalid है और consequent को सच मानने वाली छिपी गलती करता है। कई छात्र `P ⊃ (Q ∨ R)` को ‘if and only if’ समझ लेते हैं, जबकि classical logic में `P` के झूठे रहते हुए भी `R` अकेले सच हो सकता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Truth-Functional Proposition',
          tradition: 'Classical Propositional Logic',
          literalMeaning: 'Compound claim whose truth is a mathematical function of its parts',
          technicalMeaning:
            'A compound statement whose truth value (`T` or `F`) is completely determined once the truth values of its atomic component propositions are fixed.',
          simpleMeaningHi:
            'ऐसा संयुक्त कथन जिसका सच या झूठ (`T` या `F`) उसके अंदर के छोटे atomic कथनों के truth values तय होते ही पूरी तरह तय हो जाता है। इसके उलट ‘मानता है कि P’ या `□P` जैसे intensional संदर्भ केवल अंदर के सच-झूठ से तय नहीं होते।',
          contrastTerm: 'Intensional / Non-truth-functional context (e.g., `□P`, "believes that `P`")',
          sourceAnchor: 'Hurley (2014), Ch. 6.2',
        },
        {
          term: 'Tautology',
          transliteration: 'tauto-logia (saying the same)',
          tradition: 'Propositional Semantics',
          literalMeaning: 'Self-same statement true under all interpretations',
          technicalMeaning:
            'A compound proposition whose main-operator column in a complete truth table contains exclusively `T` across every one of its `2ⁿ` truth-value assignments.',
          simpleMeaningHi:
            'ऐसा संयुक्त कथन जिसके पूरे truth table में मुख्य संकारक (*main operator*) के स्तंभ में हर एक `2ⁿ` पंक्ति पर केवल `T` आता है। इसका फर्क हमेशा `F` रहने वाले self-contradiction और मिले-जुले `T/F` वाले contingent कथन से है।',
          contrastTerm: 'Self-contradiction (all `F`) and Contingent statement (mixed `T` and `F`)',
          sourceAnchor: 'Hurley (2014), Ch. 6.3',
        },
        {
          term: 'Deductive Validity',
          tradition: 'Classical Logic',
          literalMeaning: 'Strength of inferential consequence',
          technicalMeaning:
            'Semantic property of an argument wherein it is logically impossible for all premises to be true while the conclusion is simultaneously false (equivalently, no counterexample row exists).',
          simpleMeaningHi:
            'किसी argument का वह तार्किक गुण जिसमें यह असंभव हो कि सारे premises सच हों और निष्कर्ष एक साथ झूठा हो (यानी कोई counterexample row न हो)। जब validity के साथ सारे premises असल में सच भी हों, तब उसे soundness कहते हैं।',
          contrastTerm: 'Soundness (validity plus actual truth of all premises)',
          sourceAnchor: 'Hurley (2014), Ch. 1 & Ch. 6.4',
        },
        {
          term: 'Material Implication (`⊃`)',
          tradition: 'Frege–Russell–Hurley Tradition',
          literalMeaning: 'Truth-functional conditional',
          technicalMeaning:
            'Binary truth-functional connective `p ⊃ q` (false exclusively when `p = T` and `q = F`), equivalent to `~p ∨ q`, expressing that `p` is a sufficient condition for `q` and `q` is a necessary condition for `p`.',
          simpleMeaningHi:
            'दो कथनों को जोड़ने वाला truth-functional संकेत `p ⊃ q` (जो केवल `p = T` और `q = F` होने पर ही झूठा होता है), और `~p ∨ q` के बराबर है—यानी `p`, `q` के लिए पर्याप्त शर्त और `q`, `p` के लिए ज़रूरी शर्त है। यह `□(p ⊃ q)` या कारण-संबंधी शर्त से अलग है।',
          contrastTerm: 'Strict Implication (`□(p ⊃ q)`) or Causal/Subjunctive Conditional',
          sourceAnchor: 'Hurley (2014), Ch. 6.2',
        },
        {
          term: 'Inconsistent Statements',
          tradition: 'Propositional Semantics',
          literalMeaning: 'Mutually incompatible claims',
          technicalMeaning:
            'Two or more propositions for which there exists no row in their joint truth table where every proposition is simultaneously true (`T`), though all may be simultaneously false (`F`).',
          simpleMeaningHi:
            'दो या अधिक ऐसे कथन जिनके संयुक्त truth table में ऐसी कोई भी पंक्ति नहीं मिलती जहां सब एक साथ सच (`T`) हों, हालांकि सब एक साथ झूठे (`F`) हो सकते हैं। वहीं contradictory कथनों में हर पंक्ति पर दोनों के मान ठीक उलटे होते हैं।',
          contrastTerm: 'Contradictory Statements (opposite truth value on every single row)',
          sourceAnchor: 'Hurley (2014), Ch. 6.3',
        },
      ],
    },
    {
      unitNumber: 2,
      unitTitle: 'Natural Deduction Systems',
      whatThisUnitCovers:
        'Grounded in Patrick Hurley’s *A Concise Introduction to Logic* (12th ed., Chapters 7 and 8), this unit moves from truth tables to syntactic proof construction: the 18 propositional rules (8 Rules of Implication, 10 Rules of Replacement), Conditional Proof (`CP`), Indirect Proof (`IP`), zero-premise proofs of logical truths, and first-order Predicate Logic (`∀, ∃`) including Change of Quantifier (`CQ`), `UI, UG, EI, EG` restrictions, relational predicates, and identity (`=`).',
      simpleIntro:
        'Truth tables work nicely when an argument has two or three simple ideas, but what if it has ten—requiring over a thousand rows—or talks about ’every student’ and ’some book’? That is where natural deduction shines! Think of it like solving a puzzle or playing chess with eighteen trusted moves: starting from given premises, you unlock new lines step by step until you reach the conclusion. In this unit, you also learn conditional and indirect proofs (’suppose the opposite and watch it crash!’), plus quantifier rules for ’for all’ (∀), ’there exists’ (∃), and identity (=).',
      simpleIntroHi:
        'Truth tables दो-तीन वाक्यों के लिए ठीक हैं, पर क्या हो अगर तर्क में दस बातें हों—जिनकी हजार से ज्यादा rows बनेंगी—या उसमें ’every student’ और ’some book’ जैसे शब्द आ जाएं? यहीं **Natural Deduction** काम आती है! इसे शतरंज की 18 पक्की चालों की तरह समझिए: दिए गए premises से शुरू करके आप एक-एक कदम चलते हुए conclusion तक पहुँचते हैं। इस unit में आप **Conditional Proof**, **Indirect Proof** (’उल्टा मानकर टकराव दिखाना’), और **quantifiers (`∀, ∃`)** व **identity (`=`)** के नियम सीखेंगे।',
      readingGuides: [
        {
          citation: 'Patrick Hurley (2014) — A Concise Introduction to Logic (12th Ed., Chs. 7–8)',
          simpleTakeaway:
            'Chapter 7 gives you a toolkit of 18 reliable inference and replacement rules, plus smart strategies like Conditional Proof (assume ’if X’ to prove ’then Y’) and Indirect Proof (assume the opposite and derive a contradiction). Chapter 8 adds quantifiers so you can prove arguments involving ’everyone,’ ’someone,’ relationships like ’loves,’ and identity (’the author of Hamlet is Shakespeare’).',
          deepInsight:
            'Hurley Chapters 7–8 present a syntactic natural deduction calculus covering propositional logic and first-order predicate logic with identity (=). Mastering quantifier instantiation and generalization restrictions (UI, UG, EI, EG) exposes the formal machinery behind variable binding, quantifier-scope ambiguities, and relational predicates—bridging syntactic derivability (⊢) with semantic validity (⊨).',
          simpleTakeawayHi:
            'Chapter 7 आपको तर्क सिद्ध करने के लिए 18 भरोसेमंद rules का toolkit देता है, साथ में **Conditional Proof** (मान लें `X` सच है और `Y` निकालें) और **Indirect Proof** (उल्टा मानकर contradiction दिखाएं) जैसी स्मार्ट चालें सिखाता है। Chapter 8 इसमें quantifiers जोड़ता है ताकि आप ’हर कोई’, ’कोई एक’, रिश्तों (’loves’) और बराबरी (’Hamlet के लेखक Shakespeare हैं’) वाले तर्क भी हल कर सकें।',
          deepInsightHi:
            'Hurley Chapters 7–8 identity (`=`) सहित propositional और first-order predicate logic का एक syntactic **natural deduction** calculus पेश करते हैं। Quantifier rules (**UI, UG, EI, EG**) की पाबंदियों को समझने से variable binding, quantifier-scope की पेचीदगी और relational predicates साफ होते हैं, जो syntactic derivability (**⊢**) को semantic validity (**⊨**) से जोड़ते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'The 18 Rules: Rules of Implication vs. Rules of Replacement',
          tier: 'Basic',
          simpleBasicsHi:
            'Natural deduction में 18 नियमों के दो साफ समूह हैं: पहले **8 Rules of Implication** (`MP, MT, HS, DS, CD, Simp, Conj, Add`), जो एकतरफा हैं और सिर्फ पूरी लाइन पर ही लागू होते हैं—जैसे एक-तरफ चलने वाला एस्केलेटर। दूसरे **10 Rules of Replacement** (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`), जो दो-तरफा हैं और किसी सूत्र के अंदर के छोटे हिस्से को भी बदल सकते हैं।',
          simpleDeepHi:
            'Hurley (Ch. 7.1–7.4) में फर्क बहुत सख्त है: आप किसी सूत्र के अंदर छिपे हिस्से पर `Modus Ponens (MP)` या `Simplification (Simp)` नहीं लगा सकते, क्योंकि implication rules एक-तरफा हैं और सिर्फ पूरे main operator पर चलते हैं। वहीं **Replacement rules** logical equivalence (`::`) बताते हैं, इसलिए उन्हें सूत्र के किसी भी subformula के अंदर बेझिझक दोनों दिशाओं में लगाया जा सकता है।',
          layer1_whatIsIt:
            'Natural deduction proves an argument valid by deriving its conclusion line-by-line from premises using 18 truth-preserving rules: 8 one-way Rules of Implication (`MP, MT, HS, DS, CD, Simp, Conj, Add`) that apply strictly to whole lines, and 10 two-way Rules of Replacement (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) that substitute logically equivalent subformulas anywhere inside a line.',
          layer2_whyItMattersAndAnalogy:
            'If truth tables check every brick in a building one by one, natural deduction walks cleanly from ground floor to roof along certified steps. Rules of Implication are one-way escalators (you cannot run `Modus Ponens` backward or inside a room), whereas Rules of Replacement are reversible two-way hinges allowing you to rewrite an inner clause like `~(P · Q)` as `~P ∨ ~Q` even inside the antecedent of a conditional.',
          layer3_deepMechanism:
            'Hurley (Ch. 7.1–7.4) splits the 18 rules into four quartiles: Implication I (`MP`: `p⊃q, p ⊢ q`; `MT`: `p⊃q, ~q ⊢ ~p`; `HS`: `p⊃q, q⊃r ⊢ p⊃r`; `DS`: `p∨q, ~p ⊢ q`); Implication II (`CD`: `(p⊃q)·(r⊃s), p∨r ⊢ q∨s`; `Simp`: `p·q ⊢ p`; `Conj`: `p, q ⊢ p·q`; `Add`: `p ⊢ p∨q`); Replacement I (`DM`, `Comm`, `Assoc`, `Dist`, `DN`); Replacement II (`Trans`: `(p⊃q) :: (~q⊃~p)`; `Impl`: `(p⊃q) :: (~p∨q)`; `Equiv`: `(p≡q) :: [(p⊃q)·(q⊃p)]` and `[(p·q)∨(~p·~q)]`; `Exp`: `[(p·q)⊃r] :: [p⊃(q⊃r)]`; `Taut`: `p :: (p∨p)` and `p :: (p·p)`). In Hurley’s strict formatting, `Simp` extracts only the left conjunct (`Comm` swaps the right conjunct first), and `DS` cancels only the left disjunct (`Comm` swaps the right disjunct first if needed—or `Comm` ensures uniform exact matching).',
          layer4_dialecticalObjections:
            'Metatheorists note that Hurley’s 18-rule Hilbert-style natural deduction system is deliberately redundant (e.g., `MT` and `HS` and `CD` are derivable from `MP`, `Impl`, `DN`, and `CP`, and `Add`+`Impl` already derive `DS`!). Why keep 18 rules instead of Gentzen’s minimal introduction/elimination pairs? Because intermediate theorems match natural human deductive patterns and prevent tedious boilerplate derivations.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: **Never apply a Rule of Implication to a subformula!** For example, deriving `A ⊃ C` from `(A · B) ⊃ C` by citing "`Simp` on antecedent" is a catastrophic fallacy: `[(A · B) ⊃ C]` is actually *weaker* than `A ⊃ C` (if `A=T, B=F, C=F`, `(A · B) ⊃ C` is `T` while `A ⊃ C` is `F`!). Only **Rules of Replacement** (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) may operate inside subformulas!',
          primarySource: 'Hurley (2014), Ch. 7.1–7.4 (Rules of Implication & Replacement)',
          recallAnchor: '8 Implication = whole lines only, 1-way; 10 Replacement = any subformula, 2-way.',
        },
        {
          id: 'u2_c2',
          name: 'Conditional Proof (CP), Indirect Proof (IP), and Logical Truths',
          tier: 'Intermediate',
          simpleBasicsHi:
            'कई बार सीधे premises से निष्कर्ष निकालना कठिन होता है, तब **Conditional Proof (CP)** और **Indirect Proof (IP)** काम आते हैं। इन्हें एक temporary sandbox समझिए: `CP` में आपको `A ⊃ C` सिद्ध करना हो, तो आप कुछ देर के लिए `A` मानकर `C` निकाल लेते हैं और बॉक्स बंद करके `A ⊃ C` लिख देते हैं। `IP` में आप लक्ष्य `~C` मानकर एक टकराव (`p · ~p`) दिखा देते हैं, जिससे `C` पक्का सच सिद्ध हो जाता है।',
          simpleDeepHi:
            'Hurley (Ch. 7.5–7.7) के scope नियम बहुत साफ हैं: किसी भी indented subproof के अंदर आप बाहरी lines या premises को इस्तेमाल कर सकते हैं, लेकिन एक बार subproof बंद (**discharge**) हो जाए, तो उसके अंदर की किसी लाइन को बाहर दुबारा इस्तेमाल नहीं किया जा सकता। खास बात यह है कि बिना किसी premise के भी सिर्फ `CP` या `IP` से **tautologies / logical truths** सिद्ध किए जा सकते हैं।',
          layer1_whatIsIt:
            'Conditional Proof (`CP`) temporarily assumes the antecedent `A` inside an indented subproof to derive `C`, discharging the subproof to write `A ⊃ C` on the main line. Indirect Proof (`IP`, *reductio ad absurdum*) assumes the negation `~C` of the target conclusion, derives an explicit contradiction `p · ~p`, and discharges the subproof to assert `C` (via `~~C` + `DN`).',
          layer2_whyItMattersAndAnalogy:
            'Think of `CP` and `IP` as temporary legal immunity inside an indented "sandbox": you are allowed to suppose *"Suppose for argument’s sake that `A` is true"* while inside the indented box. The moment you exit the box, the assumption `A` is erased—leaving behind only the conditional guarantee `A ⊃ C` (for `CP`) or the refuted falsehood `~~C` (for `IP`).',
          layer3_deepMechanism:
            'Hurley (Ch. 7.5–7.7) prescribes strict scope rules: (1) Any proof targeting a conditional `A ⊃ C` (or formula equivalent via `Impl`/`Trans`/`Equiv`) can open an `ACP` line `A`, derive `C` using premises, outer lines, and rules, and discharge to `A ⊃ C` citing the entire indented range `m–n, CP`; (2) `AIP` can prove *any* formula `C` by assuming `~C`, deriving `p · ~p`, discharging to `~~C` (or `C`) via `m–n, IP`, and applying `DN` if needed; (3) **Zero-premise tautology proofs** (Ch. 7.7) begin directly at line 1 with `ACP` or `AIP` because a logical truth follows from the empty set of premises (`⊢ T`), discharging every assumption until the final line rests on zero open hypotheses.',
          layer4_dialecticalObjections:
            'Intuitionist logicians (L. E. J. Brouwer, Arend Heyting) challenge classical `IP`: showing that `~C` entails a contradiction proves `~(~C)` (that `C` cannot be refuted), NOT a constructive witness for `C` (`~~C ⊢ C` fails intuitionistically!). Consequently, classical tautologies proved via `IP`—such as Law of Excluded Middle `P ∨ ~P` and Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P`—fail in intuitionistic logic, even though `CP` and `~P ⊢ ⊥ ⇒ ⊢ ~P` remain constructively valid.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: **Never cite a line inside a discharged subproof after leaving that subproof!** Lines inside lines `m–n` are valid *only* while that box remains open (though inner nested boxes may cite outer still-open boxes). Also remember: `CP` can only discharge a conditional `A ⊃ C`, whereas `IP` can prove *any* conclusion shape (conjunctions, disjunctions, atomic letters).',
          primarySource: 'Hurley (2014), Ch. 7.5–7.7 (CP, IP, and Proving Logical Truths)',
          recallAnchor: 'CP: assume A ⊢ C ⇒ A ⊃ C; IP: assume ~C ⊢ p·~p ⇒ C; never cite inside closed boxes.',
        },
        {
          id: 'u2_c3',
          name: 'Quantifiers, Categorical Translations, and the Four Quantifier Rules',
          tier: 'Advanced',
          simpleBasicsHi:
            'जब बात ’सभी इंसान’ (`∀x`) या ’कुछ किताबें’ (`∃x`) की हो, तो साधारण वाक्य कम पड़ते हैं और **Predicate logic** आता है। मान लीजिए `∀x Fx` एक सार्वजनिक नियम है, तो आप इसे किसी पर भी (**UI**) लगा सकते हैं। लेकिन `∃x Fx` एक बंद लिफाफा है जिसमें किसी एक अनजान गवाह का नाम है: **EI** से आप उसे एक बिल्कुल नया कोड-नाम दे सकते हैं, पर उसी नाम से सबके लिए नियम (**UG**) नहीं बना सकते!',
          simpleDeepHi:
            'Hurley (Ch. 8.1–8.4) में Aristotelian वर्ग इस तरह लिखा जाता है: **A** = `∀x (Sx ⊃ Px)`, **E** = `∀x (Sx ⊃ ~Px)`, **I** = `∃x (Sx · Px)`, **O** = `∃x (Sx · ~Px)`। नियमों में दो सोने जैसे नियम हैं: (1) **EI** को हमेशा **UI** से पहले करें और सिर्फ एक बिल्कुल नए नाम (fresh constant) पर लगाएं; (2) **UG** सिर्फ किसी ऐसे arbitrary free variable `y` पर लगे जो किसी `EI` या खुले assumption से बंधा न हो।',
          layer1_whatIsIt:
            'Predicate logic decomposes atomic propositions into individual constants (`a, b, ...`), variables (`x, y, ...`), predicates (`Fx`), and universal (`∀x`) or existential (`∃x`) quantifiers. Proofs operate by Change of Quantifier (`CQ`) plus four inference rules—Universal Instantiation (`UI`), Universal Generalization (`UG`), Existential Instantiation (`EI`), and Existential Generalization (`EG`)—strictly bounded against illicit generalization and variable capture.',
          layer2_whyItMattersAndAnalogy:
            'If `∀x Fx` is a public rulebook applying to *every* citizen in the universe, `UI` lets you apply it to anyone (`Fa` or arbitrary `Fy`). By contrast, `∃x Fx` is a locked envelope holding *one unnamed witness*: `EI` lets you assign that witness a fresh code-name `c` that no one else already holds, whereas `UG` lets you stamp a rule as "true for all" *only* if your reasoning used a genuinely arbitrary name `y` rather than a lucky `EI` pick or open assumption.',
          layer3_deepMechanism:
            'In Hurley (Ch. 8.1–8.4): (1) The Aristotelian Square translates as: **A** (`All S are P`): `∀x (Sx ⊃ Px)`; **E** (`No S are P`): `∀x (Sx ⊃ ~Px)`; **I** (`Some S are P`): `∃x (Sx · Px)`; **O** (`Some S are not P`): `∃x (Sx · ~Px)`. (2) **Change of Quantifier (`CQ`)**: `~∀x Fx :: ∃x ~Fx`, `~∃x Fx :: ∀x ~Fx`, `∀x Fx :: ~∃x ~Fx`, `∃x Fx :: ~∀x ~Fx`. (3) **Exact Rule Restrictions**: `UI` instantiates `∀x Φx` to any constant `a` or free variable `y` (provided no free occurrence falls under another quantifier’s binding); `EI` instantiates `∃x Φx` to a **brand-new constant `c`** not occurring in any earlier line (premises or proof lines) and not appearing in the conclusion; `EG` generalizes any constant `a` or free variable `y` to `∃x Φx`; `UG` generalizes ONLY a **variable `y`** (never a constant `a`!) to `∀x Φx`, and `y` must NOT occur free in an undischarged `ACP`/`AIP` assumption or carry an `EI` dependency.',
          layer4_dialecticalObjections:
            'Traditional Aristotelian logicians object to modern predicate translations on **existential import**: under Boolean/Fregean interpretation, `"All unicorns are immortal"` (`∀x (Ux ⊃ Ix)`) is vacuously true if no unicorns exist, so subalternation (`All S are P ⊢ Some S are P`) fails unless an existential premise `∃x Sx` is explicitly supplied. Modern logicians treat this as a feature rather than a bug: universal laws of physics (`All frictionless planes...`) hold vacuously without assuming actual instances.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Three classic Chapter 8 errors: (1) Translating `"All S are P"` with `·` (`∀x (Sx · Px)` asserts everything in the universe is `S` and `P`!) or `"Some S are P"` with `⊃` (`∃x (Sx ⊃ Px)` becomes true if just one rock is not `S`!); (2) Applying `UI` *before* `EI`: from `∀x (Ax ⊃ Bx)` and `∃x Ax`, always execute `EI` FIRST (`Aa`), then `UI` (`Aa ⊃ Ba`), never `UI` to `a` first; (3) Applying `UG` to an `EI`-introduced name (turning *"Someone is mortal"* into *"Everyone is mortal"*!).',
          primarySource: 'Hurley (2014), Ch. 8.1–8.4 (Predicate Translation, CQ & Quantifier Restrictions)',
          recallAnchor: 'A=∀(⊃), I=∃(·); EI before UI on a fresh constant; UG only on arbitrary free variable y.',
        },
        {
          id: 'u2_c4',
          name: 'Relational Predicates, Quantifier Scope, and Identity (=)',
          tier: 'Expert',
          simpleBasicsHi:
            'जब दो चीज़ों के बीच रिश्ता दिखाना हो (`Rxy`—जैसे ’x, y से प्यार करता है’), तो **quantifiers का क्रम** बहुत मायने रखता है। फर्क देखिए: ’हर किसी की एक माँ है’ (`∀x ∃y Myx`) बिल्कुल सच है, पर ’कोई एक ही महा-माँ है जो सबकी माँ है’ (`∃y ∀x Myx`) बिल्कुल झूठ है! साथ ही, `=` (identity) का चिह्न बताता है कि दो नाम एक ही व्यक्ति के हैं (जैसे ’The author of Hamlet’)।',
          simpleDeepHi:
            'Hurley (Ch. 8.5–8.6) में `∃y ∀x Rxy ⊢ ∀x ∃y Rxy` valid है, लेकिन इसका उल्टा invalid है (**quantifier-shift fallacy**)। साथ ही `∀x ∃y Rxy` से `UI` करते समय `x` की जगह `y` नहीं रख सकते वरना अंदर वाला `∃y` उसे पकड़ लेगा (**variable capture**)। अंत में Russell की तर्ज पर ’The F is G’ को `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)` लिखा जाता है, और **identity** में **Indiscernibility of Identicals** (substitution) लागू होता है।',
          layer1_whatIsIt:
            'Relational predicate logic extends monadic properties to multi-place relations (`Rxy`), where nested quantifier order (`∀x ∃y Rxy` vs `∃y ∀x Rxy`) dramatically alters truth conditions, and introduces the logical identity symbol `=` governed by reflexivity, symmetry, and the substitution of identicals (Indiscernibility of Identicals).',
          layer2_whyItMattersAndAnalogy:
            'Consider the difference between *"Everyone has a mother"* (`∀x ∃y Myx`—true) and *"There is one super-mother who is the mother of everyone"* (`∃y ∀x Myx`—false!). Swapping `∀x` and `∃y` shifts the universe from individualized matches to a single universal constant. Identity `=` then lets logic count exact numbers (*"at least two"*, *"at most one"*, *"exactly one"*) and bridge distinct names for the same thing.',
          layer3_deepMechanism:
            'Hurley (Ch. 8.5–8.6) formalizes two key mechanisms: (1) **Overlapping Quantifiers & Variable Capture**: when instantiating `∀x ∃y Rxy` via `UI`, `x` may become `a` (`∃y Ray`) or a fresh variable `z` (`∃y Rzy`), NEVER `y` (`∃y Ryy`), because the inner `∃y` would capture the variable (`"everyone loves someone"` is not `"everyone loves themselves"`). Moreover, `∃y ∀x Rxy ⊢ ∀x ∃y Rxy` is valid (`EI` to `∀x Rxa`, `UI` to `Rza`, `EG` to `∃y Rzy`, `UG` to `∀x ∃y Rxy`), whereas the converse `∀x ∃y Rxy ⊢ ∃y ∀x Rxy` (quantifier-shift fallacy) is blocked because `EI` after `UI` introduces a constant `a` that `UG` cannot generalize and whose variable `z` cannot follow an `a` bound inside `∃`! (2) **Identity Rules (`Id`)**: reflexivity (`⊢ a = a`), symmetry (`a = b ⊢ b = a`), and substitution (`a = b, Φ(a) ⊢ Φ(b)` for any subset of occurrences of `a`). Numerical constructions: "at least two `F`": `∃x ∃y (Fx · Fy · x ≠ y)`; "at most one `F`": `∀x ∀y ((Fx · Fy) ⊃ x = y)`; "exactly one `F`": `∃x (Fx · ∀y (Fy ⊃ x = y))`.',
          layer4_dialecticalObjections:
            'W. V. O. Quine famously warned that Leibniz’s Law (`a = b ⊃ (Fa ≡ Fb)`) breaks inside **referentially opaque** contexts (modalities, quotation, propositional attitudes): `"Cicero = Tully"` and `"Jones believes Cicero was Roman"` are true, yet substituting `"Tully"` may make `"Jones believes Tully was Roman"` false! This tension directly motivates modal distinctions (`de dicto` vs `de re`, Unit 3) and semantic/pragmatic analysis of names (`Unit 4`).',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Notice that `"at most one F"` (`∀x ∀y ((Fx · Fy) ⊃ x = y)`) is **true** when *zero* things are `F`! To assert `"there is a unique F"` (Russellian definite description `"The F"`), you MUST combine existence + uniqueness: `∃x (Fx · ∀y (Fy ⊃ x = y))`. Never omit the `∃x` existential anchor when translating `"exactly one"` or `"the"`!',
          primarySource: 'Hurley (2014), Ch. 8.5–8.6 (Relational Predicates & Identity)',
          recallAnchor: '∃y∀x ⊢ ∀x∃y (valid), converse invalid (quantifier-shift); "The F" = ∃x(Fx · ∀y(Fy ⊃ y=x)).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Zero-Premise Natural Deduction Proof of Peirce’s Law',
          proponent: 'C. S. Peirce / Patrick J. Hurley (Classical Propositional Calculus)',
          sourceWork: 'A Concise Introduction to Logic (12th ed.), Ch. 7.5–7.7',
          premises: [
            'Line 1 (ACP): `(P ⊃ Q) ⊃ P` — Begin conditional subproof with zero outer premises.',
            'Line 2 (AIP): `~P` — Begin nested indirect subproof assuming the denial of `P`.',
            'Line 3 (2, Add): `~P ∨ Q` — Add arbitrary disjunct `Q`.',
            'Line 4 (3, Impl): `P ⊃ Q` — Convert disjunction to material conditional.',
            'Line 5 (1, 4, MP): `P` — Detach `P` from Line 1 using Line 4.',
            'Line 6 (5, 2, Conj): `P · ~P` — Explicit contradiction inside the `AIP` box.',
          ],
          bridgeRule:
            'Line 7 (2–6, IP): `~~P`; Line 8 (7, DN): `P`; Line 9 (1–8, CP): `((P ⊃ Q) ⊃ P) ⊃ P`. Discharging the nested `IP` box and outer `CP` box leaves the theorem proved from zero premises.',
          conclusion:
            '`⊢ ((P ⊃ Q) ⊃ P) ⊃ P` — Peirce’s Law is a classical theorem of propositional natural deduction.',
          classicObjection:
            'Intuitionistic logicians (Heyting, Brouwer) point out that Peirce’s Law cannot be proved constructively without `DN` (`~~P ⊢ P`) at Line 8; since `~P` leading to contradiction only yields `~~P`, rejecting classical Double Negation Elimination blocks Peirce’s Law.',
          counterReply:
            'Classical two-valued natural deduction accepts bivalence (`P` or `~P`), under which refuting `~P` directly establishes `P`, preserving full completeness with respect to two-valued truth tables.',
          simpleSummaryHi:
            'Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` को बिना किसी बाहरी premise के साबित करने के लिए पहले `(P ⊃ Q) ⊃ P` को `ACP` से मानकर एक अंदरूनी indirect subproof (`AIP`) में `~P` मान लेते हैं। `~P` से `Add` द्वारा `~P ∨ Q` और `Impl` द्वारा `P ⊃ Q` मिलता है, जिससे पहली मान ली गई शर्त से `MP` लगाकर `P` निकलता है—जो `~P` के साथ `P · ~P` का विरोधाभास बना देता है। इस पर `IP` से `~~P` और फिर `DN` से `P` मिल जाता है, और बाहर `CP` बंद करते ही यह theorem सिद्ध हो जाता है (ध्यान रहे, intuitionist तर्कशास्त्री `DN` न मानने के कारण इसे constructive नहीं मानते, पर classical दो-मूल्य वाले logic में यह पूरी तरह मान्य है)।',
        },
        {
          id: 'u2_arg2',
          title: 'Relational Predicate Derivation Enforcing EI-First and Identity Substitution',
          proponent: 'Patrick J. Hurley (First-Order Predicate Logic with Identity)',
          sourceWork: 'A Concise Introduction to Logic (12th ed.), Ch. 8.4–8.6',
          premises: [
            'Line 1 (Premise): `∃x (Fx · ∀y (Gy ⊃ Rxy))` — Something is `F` and bears `R` to every `G`.',
            'Line 2 (Premise): `Ga` — Individual `a` is `G`.',
            'Line 3 (Premise): `∀z (Fz ⊃ z = b)` — Every `F` is identical to `b`.',
            'Line 4 (1, EI): `Fc · ∀y (Gy ⊃ Rcy)` — Instantiate `∃x` first using fresh constant `c` (since `a` and `b` already appear).',
            'Line 5–9: `Fc` (4, Simp); `∀y (Gy ⊃ Rcy) · Fc` (4, Comm); `∀y (Gy ⊃ Rcy)` (6, Simp); `Fc ⊃ c = b` (3, UI); `c = b` (8, 5, MP).',
            'Line 10–11: `Ga ⊃ Rca` (7, UI on `y` to `a`); `Rca` (10, 2, MP).',
          ],
          bridgeRule:
            'Line 12 (11, 9, Id): Substitute `b` for `c` in `Rca` using the derived identity `c = b`.',
          conclusion:
            '`Rba` — Therefore `b` bears relation `R` to `a`.',
          classicObjection:
            'A student who instantiates Premise 3 (`∀z (Fz ⊃ z = b)`) first using constant `b` (`Fb ⊃ b = b`) or `a` (`Fa ⊃ a = b`) gets stuck, or illegally attempts `EI` using constant `b` already present in Line 3.',
          counterReply:
            'Enforcing `EI`-before-`UI` on a brand-new constant `c` preserves arbitrary witness independence while allowing `UI` on Premise 3 to bind `z` to `c` and unlock `c = b`.',
          simpleSummaryHi:
            'इस relational predicate proof में सबसे पहले पहले premise `∃x (Fx · ∀y (Gy ⊃ Rxy))` पर `EI` लगाकर बिल्कुल नया constant `c` लेना ज़रूरी है (`Fc · ∀y (Gy ⊃ Rcy)`), क्योंकि `a` और `b` पहले से सवाल में आ चुके हैं। फिर `Simp` से `Fc` और `∀y (Gy ⊃ Rcy)` अलग करके तीसरे premise पर `UI` से `z` की जगह `c` रखने पर `c = b` सिद्ध होता है, और `y` को `a` पर खोलकर `Ga` की मदद से `Rca` मिलता है। अंत में `c = b` का Identity नियम लगाकर `Rca` से `Rba` निकल आता है—अगर कोई गलती से `UI` पहले कर दे या पुराना constant ले ले, तो proof अटक जाएगा या नियम टूटेगा।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Rules of Implication',
          tradition: 'Hurley Natural Deduction',
          literalMeaning: 'One-directional valid inferential rules',
          technicalMeaning:
            'Eight unidirectional valid argument forms (`MP, MT, HS, DS, CD, Simp, Conj, Add`) that may be applied solely to whole lines of a proof, never to internal subformulas.',
          simpleMeaningHi:
            'एकतरफा चलने वाले वे आठ वैध नियम (`MP, MT, HS, DS, CD, Simp, Conj, Add`) जिन्हें हमेशा proof की पूरी-की-पूरी पंक्ति पर ही लगाया जा सकता है, किसी पंक्ति के अंदर के छोटे हिस्से (*subformula*) पर नहीं।',
          contrastTerm: 'Rules of Replacement (bidirectional equivalences usable on subformulas)',
          sourceAnchor: 'Hurley (2014), Ch. 7.1–7.2',
        },
        {
          term: 'Rules of Replacement',
          tradition: 'Hurley Natural Deduction',
          literalMeaning: 'Bidirectional logical equivalences',
          technicalMeaning:
            'Ten pairs of logically equivalent expressions (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) allowing mutual substitution either across whole lines or inside nested subformulas.',
          simpleMeaningHi:
            'दोतरफा चलने वाले दस तार्किक समतुल्य नियम (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) जिनकी मदद से आपस में बदलाव पूरी पंक्ति पर भी और किसी बड़े सूत्र के अंदर के हिस्से में भी किए जा सकते हैं।',
          contrastTerm: 'Rules of Implication',
          sourceAnchor: 'Hurley (2014), Ch. 7.3–7.4',
        },
        {
          term: 'Conditional Proof (CP)',
          tradition: 'Natural Deduction (Jaśkowski / Gentzen / Hurley)',
          literalMeaning: 'Hypothetical discharge of antecedent to consequent',
          technicalMeaning:
            'Proof strategy assuming an indented antecedent `A` (`ACP`), deriving `C`, and discharging the subproof block to infer `A ⊃ C` on the parent scope level.',
          simpleMeaningHi:
            'किसी शर्त `A ⊃ C` को साबित करने की वह तकनीक जिसमें अंदर एक बॉक्स बनाकर अस्थायी रूप से `A` मान लिया जाता है (`ACP`), फिर `C` निकालकर उस बॉक्स को बंद करते हुए बाहर `A ⊃ C` लिख दिया जाता है। यह विरोधाभास से साबित करने वाले `IP` से अलग है।',
          contrastTerm: 'Indirect Proof (`IP` / *reductio ad absurdum*)',
          sourceAnchor: 'Hurley (2014), Ch. 7.5',
        },
        {
          term: 'Existential Instantiation (EI)',
          tradition: 'Predicate Natural Deduction',
          literalMeaning: 'Naming an anonymous existential witness',
          technicalMeaning:
            'Rule dropping `∃x Φx` to `Φc`, strictly restricted so the instantial constant `c` is completely fresh (never used in any prior line or the conclusion), preventing false identification with known individuals.',
          simpleMeaningHi:
            '`∃x Φx` से `Φc` उतारने का नियम, जिसमें शर्त यह है कि नया नाम `c` पहले से किसी लाइन या निष्कर्ष में न आया हो, ताकि किसी अनजान सदस्य को गलती से पहले से ज्ञात व्यक्ति न मान लिया जाए। इसके विपरीत `UI` किसी भी नाम पर लागू हो सकता है।',
          contrastTerm: 'Universal Instantiation (`UI`, unrestricted to any constant or free variable)',
          sourceAnchor: 'Hurley (2014), Ch. 8.2 & 8.4',
        },
        {
          term: 'Universal Generalization (UG)',
          tradition: 'Predicate Natural Deduction',
          literalMeaning: 'Inferring from an arbitrary individual to all individuals',
          technicalMeaning:
            'Rule generalizing `Φy` to `∀x Φx`, restricted strictly to an arbitrary variable `y` (never a constant, never dependent on `EI`, and never free in an undischarged `ACP`/`AIP` line).',
          simpleMeaningHi:
            'किसी मनचाहे प्रतिनिधि चर `y` के लिए सिद्ध `Φy` से सबके लिए `∀x Φx` निकालने का नियम, बशर्ते `y` कोई निश्चित नाम न हो, `EI` से न निकला हो और किसी खुली मानी हुई शर्त (`ACP/AIP`) में न फंसा हो। यह `EG` के विपरीत है।',
          contrastTerm: 'Existential Generalization (`EG`)',
          sourceAnchor: 'Hurley (2014), Ch. 8.2 & 8.4',
        },
      ],
    },
    {
      unitNumber: 3,
      unitTitle: 'Modal Logic',
      whatThisUnitCovers:
        'Grounded in Graham Priest’s *An Introduction to Non-Classical Logic* (2001, Chapters 2 and 3), this unit extends classical logic with the modal operators `□` (necessity) and `◇` (possibility), builds Kripke possible-world interpretations `⟨W, R, ν⟩`, introduces semantic tableaux for basic normal modal logic `K`, classifies extensions (`D, T, B, S4, S5`) via relational frame conditions (`η, ρ, σ, τ, Euclidean`), and explores philosophical interpretations of possible worlds across alethic, epistemic, deontic, and ontological debates.',
      simpleIntro:
        'It happens to be true that there are eight planets in our solar system, yet things could easily have turned out differently. By contrast, 2 + 2 = 4 could never have been false in any imaginable world! Ordinary logic cannot easily capture that difference between possible truth and necessary truth. Modal logic solves this by adding two small operators: a box (□) for ’necessarily’ and a diamond (◇) for ’possibly.’ Using Saul Kripke’s idea of ’possible worlds’ linked by accessibility paths, this unit shows how changing those links creates an entire family of modal logics (K, D, T, B, S4, S5).',
      simpleIntroHi:
        'यह सच है कि हमारे सौर मंडल में आठ ग्रह हैं, लेकिन दुनिया आसानी से कुछ अलग भी हो सकती थी; इसके उलट `2 + 2 = 4` किसी भी कल्पित दुनिया में झूठ नहीं हो सकता! साधारण तर्क इस फर्क को नहीं पकड़ पाता। **Modal Logic** इसके लिए दो छोटे चिह्न जोड़ता है: ’necessarily’ के लिए बॉक्स (`□`) और ’possibly’ के लिए हीरा (`◇`)। Saul Kripke के **possible worlds** के नक्शे से हम देखते हैं कि दुनियाएं आपस में कैसे जुड़ती हैं—और जुड़ने के नियम बदलने से **K, D, T, B, S4, S5** जैसे अलग-अलग modal logics बनते हैं।',
      readingGuides: [
        {
          citation: 'Graham Priest (2001) — An Introduction to Non-Classical Logic (Chs. 2–3)',
          simpleTakeaway:
            'Priest introduces Kripke’s brilliant picture: ’necessarily true’ means true in every reachable possible world, while ’possibly true’ means true in at least one. Using clear tree-diagrams (tableaux), he shows how tweaking simple rules about how worlds ’see’ each other—like whether a world sees itself—changes which modal arguments count as valid, and applies this to knowledge or duty.',
          deepInsight:
            'Priest Chapters 2–3 develop normal modal logic K via Kripke relational frames (W, R) and semantic tableaux, demonstrating how frame constraints on accessibility R (seriality, reflexivity, symmetry, transitivity) correspond directly to the axiom hierarchy D, T, B, S4, and S5. He also explores non-alethic modalities (epistemic, deontic) and debates between modal realism and ersatzism.',
          simpleTakeawayHi:
            'Priest Kripke की शानदार तस्वीर समझाते हैं: ’necessarily true’ का मतलब है हर उस दुनिया में सच होना जहाँ यहाँ से पहुँचा जा सके, और ’possibly true’ का मतलब है कम से कम एक ऐसी दुनिया में सच होना। साफ tree-diagrams (**tableaux**) से वे दिखाते हैं कि अगर दुनियाएं खुद को देख सकें या एक-दूसरे तक रास्ता बना सकें, तो कौन से तर्क सही होंगे—और यही नियम ज्ञान व कर्तव्य पर भी लागू होते हैं।',
          deepInsightHi:
            'Priest Chapters 2–3 Kripke relational frames `⟨W, R⟩` और semantic tableaux के ज़रिए normal modal logic **K** बनाते हैं और दिखाते हैं कि accessibility `R` पर शर्तें (seriality, reflexivity, symmetry, transitivity) सीधे **D, T, B, S4, S5** axioms से जुड़ती हैं। साथ ही वे epistemic/deontic modalities और **modal realism** बनाम **ersatzism** की बहस भी रखते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Modal Operators (□, ◇) and Kripke Possible-World Semantics',
          tier: 'Basic',
          simpleBasicsHi:
            'Modal logic में `□A` (’it is necessary that A’) और `◇A` (’it is possible that A’) सिर्फ आज की दुनिया देखकर तय नहीं हो सकते। **Kripke semantics** को एक एयरलाइन रूट मैप समझिए: अलग-अलग शहर **possible worlds (`W`)** हैं और फ्लाइट के एकतरफा रास्ते **accessibility relation (`R`)** हैं। `□A` तब सच होगा जब यहाँ से जाने वाली *हर* फ्लाइट वाले शहर में `A` सच हो, और `◇A` तब जब *कम से कम एक* ऐसे शहर में `A` सच हो।',
          simpleDeepHi:
            'Priest (2001, Ch. 2) के अनुसार, एक **K-interpretation** `⟨W, R, ν⟩` होता है जहाँ `wRw′` का मतलब है दुनिया `w` से `w′` accessible है। ध्यान रहे कि एक dead-end दुनिया (जहाँ से आगे कोई दुनिया accessible न हो) पर `□A` **vacuously true** हो जाता है और `◇A` **vacuously false** हो जाता है, और दोहरे नियम से `◇A ≡ ¬□¬A` हमेशा काम करता है।',
          layer1_whatIsIt:
            'Modal logic adds non-truth-functional operators `□` ("it is necessary that") and `◇` ("it is possible that") to classical logic. Because truth at the actual world alone cannot determine what *must* or *could* be the case, Kripke semantics evaluates formulas at a set of possible worlds `W` linked by an accessibility relation `R` inside an interpretation `I = ⟨W, R, ν⟩`.',
          layer2_whyItMattersAndAnalogy:
            'Think of possible worlds as cities on an airline route map (`W`) connected by one-way flights (`R`). Truth-functional logic checks only what is happening inside your current airport (`w₀`). Modal logic checks the flight map: `□A` is true at `w₀` iff `A` holds at *every* city you can fly to directly from `w₀`; `◇A` is true at `w₀` iff `A` holds at *at least one* destination reachable from `w₀`.',
          layer3_deepMechanism:
            'In Priest (2001, Ch. 2), a `K`-interpretation is a triple `⟨W, R, ν⟩` where `W` is a non-empty set of worlds, `R` is a binary relation on `W × W` (`wRw′` reads "`w′` is accessible from `w`"), and `ν_w(p) ∈ {1, 0}` assigns truth values to propositional parameters at each world `w ∈ W`. Boolean connectives evaluate locally at `w`, while modal clauses quantify over `R`-accessible worlds: `ν_w(□A) = 1` iff for every `w′ ∈ W` with `wRw′`, `ν_{w′}(A) = 1`; and `ν_w(◇A) = 1` iff for some `w′ ∈ W` with `wRw′`, `ν_{w′}(A) = 1`. Consequently, `◇A` is semantically equivalent to `~□~A` and `□A` to `~◇~A`. An argument is valid in `K` (`⊨_K`) iff no world `w` in any Kripke interpretation makes all premises true and the conclusion false.',
          layer4_dialecticalObjections:
            'W. V. O. Quine objected early on that modal operators create referentially opaque contexts violating extensional substitutivity (`"9 = the number of planets"` yet `□(9 > 7)` is true while `□(the number of planets > 7)` appears false), accusing modal logic of committing us to unintelligible "Aristotelian essentialism". Kripke’s possible-worlds model theory rescued modal logic by giving it rigorous set-theoretic truth conditions, later paired with rigid designation (Unit 4) to solve Quine’s opacity puzzle.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield (The Dead-End / Vacuous Necessity Trap): In basic modal logic `K`, `R` is completely unconstrained—so a world `w` can have **zero accessible worlds** (`¬∃w′ wRw′`). At a dead-end world `w`, *"every accessible world satisfies `A`"* is **vacuously TRUE** (`ν_w(□A) = 1`, even for `□(P · ~P)`!), while *"some accessible world satisfies `A`"* is **vacuously FALSE** (`ν_w(◇A) = 0`)! That is why neither `□A ⊃ A` (`T`) nor `□A ⊃ ◇A` (`D`) is valid in `K`.',
          primarySource: 'Priest (2001), An Introduction to Non-Classical Logic, Ch. 2 (Basic Modal Logic)',
          recallAnchor: 'I = ⟨W, R, ν⟩; □ = ∀ accessible w′, ◇ = ∃ accessible w′; dead-end worlds make □A vacuously T and ◇A vacuously F.',
        },
        {
          id: 'u3_c2',
          name: 'Basic Normal Modal Logic K and Semantic Tableaux',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**K** (Saul Kripke के नाम पर) सबसे बुनियादी normal modal logic है जिसमें दुनियाओं के रास्तों पर कोई अलग पाबंदी नहीं होती। अनगिनत नक्शे बनाकर चेक करने के बजाय, Priest **semantic tableaux** (tree method) सिखाते हैं—जो मान लेता है कि दुनिया `0` पर premises सच और conclusion झूठ है, और फिर नियम लगाकर देखता है कि कहीं कोई contradiction मिलता है या नहीं।',
          simpleDeepHi:
            '**K** system Distribution Axiom `□(A ⊃ B) ⊃ (□A ⊃ □B)` और Necessitation Rule (`⊨ A ⇒ ⊨ □A`) दोनों को मानता है। इसके **tableau** में `◇A, i` या `¬□A, i` खुलने पर एक **नई दुनिया** `j` (`i r j`) बनानी होती है, जबकि `□A, i` पहले से मौजूद किसी भी accessible `j` पर लागू होता है। खास ध्यान: कोई branch तभी बंद (**close**) होती है जब `A, i` और `¬A, i` **एक ही दुनिया `i`** पर मिलें!',
          layer1_whatIsIt:
            '`K` (named after Saul Kripke) is the minimal normal modal logic valid across *all* Kripke interpretations without frame restrictions. It validates the Distribution Axiom `□(A ⊃ B) ⊃ (□A ⊃ □B)` and preserves tautologies under the Necessitation Rule (`⊨ A ⇒ ⊨ □A`), tested algorithmically via Priest’s world-indexed semantic tableaux.',
          layer2_whyItMattersAndAnalogy:
            'Instead of guessing infinite Kripke graphs by trial and error, Priest’s modal tableau acts like an automated countermodel builder: it assumes all premises hold and the conclusion fails at world `0`, then applies mechanical branching rules to trace worlds `i r j`. If every branch hits a contradiction at the same world, no countermodel exists (`valid`); if even one finished branch stays open, you can read the exact countermodel directly off that branch.',
          layer3_deepMechanism:
            'In Priest (2001, Ch. 2), tableau nodes pair formulas with world indices (`A, i` or `¬A, i`) alongside accessibility assertions (`i r j`): (1) Start with `A, 0` for each premise and `¬C, 0` for the negated conclusion; (2) Apply standard propositional branching rules within each fixed world `i`; (3) **`(□)` rule**: whenever `□A, i` AND `i r j` appear on a branch, add `A, j`; (4) **`(◇)` rule**: whenever `◇A, i` appears, introduce a **brand-new** world `j` not yet on the branch, adding `i r j` and `A, j`; (5) Negated modalities convert via `(¬□)` (`¬□A, i` → `◇¬A, i`) and `(¬◇)` (`¬◇A, i` → `□¬A, i`). A branch closes iff for some formula `A` and the **same** world `i`, both `A, i` and `¬A, i` appear on the branch. Any completed open branch defines a countermodel `W = {worlds on branch}`, `R = {pairs i r j on branch}`, and `ν_i(p) = 1` iff `p, i` appears on the branch.',
          layer4_dialecticalObjections:
            'Normal modal logics all satisfy Necessitation (`if ⊢ A, then ⊢ □A`) and Closure under Logical Consequence (`□A, □(A ⊃ B) ⊢ □B`), generating "logical omniscience" when applied to epistemic logic (`"if an agent knows A and A logically entails B, the agent knows B"`). Non-normal modal logics (like `S0.5`, `C2`, or Priest’s impossible-worlds systems in later chapters) drop Necessitation or Distribution at non-normal worlds to block logical omniscience.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Two common tableau blunders: (1) **Cross-world closure**: seeing `P, 0` and `¬P, 1` on a branch does NOT close the branch! Contradiction must occur at the **exact same world** (`P, 1` and `¬P, 1`); (2) **Reusing a world for `(◇)`**: `◇A, 0` requires a **new** world `j` (`0 r j`, `A, j`)—pointing `◇A` to an already existing world `1` where `□B` was checked misses potential countermodels! Also never confuse the valid rule `⊨ A ⇒ ⊨ □A` (Necessitation) with the modal fallacy `A ⊃ □A`!',
          primarySource: 'Priest (2001), Ch. 2 (Tableaux for K & Countermodel Extraction)',
          recallAnchor: 'K validates □(A⊃B)⊃(□A⊃□B) and ⊨A ⇒ ⊨□A; (◇) spawns fresh world j; close ONLY at same world i.',
        },
        {
          id: 'u3_c3',
          name: 'Normal Modal Logics: Frame Constraints and Axiom Hierarchy (D, T, B, S4, S5)',
          tier: 'Advanced',
          simpleBasicsHi:
            'अलग-अलग दार्शनिक ज़रूरतों के हिसाब से हम दुनियाओं के जुड़ने (`R`) पर नियम जोड़ते हैं। जैसे नैतिक कर्तव्य (**deontic**) में ’जो होना चाहिए (`□A`), वह असल में होता ही है (`A`)’ सच नहीं होता क्योंकि लोग नियम तोड़ते हैं, इसलिए वहाँ **T** फेल हो जाता है और हम सिर्फ **D** चुनते हैं। ऐसे ही रास्तों की ज्योमेट्री बदलने से **D, T, B, S4** और **S5** बनते हैं।',
          simpleDeepHi:
            'Priest (Ch. 3) के पांच प्रमुख मेल ये हैं: **Seriality (`η`)** (`∀w ∃w′ wRw′`) से **D** (`□A ⊃ ◇A`); **Reflexivity (`ρ`)** (`∀w wRw`) से **T** (`□A ⊃ A`); **Symmetry (`σ`)** जोड़ने से **B** (`A ⊃ □◇A`); **Transitivity (`τ`)** जोड़ने से **S4** (`□A ⊃ □□A`); और तीनों (`ρ + σ + τ`) या equivalence relation से सबसे मजबूत **S5** (`◇A ⊃ □◇A`) बनता है।',
          layer1_whatIsIt:
            'Normal modal logics stronger than `K` arise by restricting the accessibility relation `R` on a Kripke frame `⟨W, R⟩`—such as seriality (`η`), reflexivity (`ρ`), symmetry (`σ`), transitivity (`τ`), or Euclideanism. Each structural constraint on `R` enforces a specific modal axiom schema (`D, T, B, 4, 5`) and adds a corresponding tableau rule.',
          layer2_whyItMattersAndAnalogy:
            'Different philosophical notions of necessity demand different accessibility geometries. For moral obligation (*deontic* `□`), you don’t get `□A ⊃ A` because people violate moral duties (`T` fails), so you require only that an ideal world exists (`seriality η` → `D`). For metaphysical necessity (`S5`), every possible world is equally accessible from every other (`equivalence relation`), erasing nested uncertainty (`◇□A ⊃ □A`).',
          layer3_deepMechanism:
            'Priest (2001, Ch. 3) maps frame constraints (`K` extensions) systematically: (1) **Seriality (`η`: `∀w ∃w′ wRw′`)** yields system **`D`** (`Kη`), validating `D: □A ⊃ ◇A` (tableau: if `i` has no `i r j`, introduce new `j` with `i r j`); (2) **Reflexivity (`ρ`: `∀w wRw`)** yields system **`T`** (`Kρ`), validating `T: □A ⊃ A` (tableau: add `i r i` for every world `i`); (3) **Symmetry (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`)** validates `B: A ⊃ □◇A` (with `ρ` yields **`B` = `Kρσ`**; tableau: from `i r j`, add `j r i`); (4) **Transitivity (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`)** validates `4: □A ⊃ □□A` (with `ρ` yields **`S4` = `Kρτ`**; tableau: from `i r j` and `j r k`, add `i r k`); (5) **Euclidean (`∀w∀w′∀w′′ ((wRw′ ∧ wRw′′) ⊃ w′Rw′′)`)** validates `5: ◇A ⊃ □◇A`; combining `ρ + σ + τ` (or `ρ + Euclidean`) makes `R` an **equivalence relation**, yielding **`S5` (`Kρστ`)**, where `S5` tableaux simplify because `R` acts universally across every world on a branch (`□A, i` triggers `A, j` for *every* world `j` on the branch!).',
          layer4_dialecticalObjections:
            'Because `S4` (`□A ⊃ □□A`) and `S5` (`◇A ⊃ □◇A`) are widely regarded as characterizing logical/metaphysical necessity, Hugh Chandler and Nathan Salmon challenged `S4` using **essentialism of origins**: if table `T` could have been made from slightly shifted wood `M₁`, and from `M₁` could have been made from `M₂`, transitivity (`S4`) forces `T` could have been made from completely different wood `Mₙ`—showing that metaphysical accessibility for material origin may be reflexive and symmetric (`B`) without being transitive (`S4`)!',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Keep the inclusion lattice crystal clear: `K ⊂ D ⊂ T ⊂ S4 ⊂ S5`, and `T ⊂ B ⊂ S5` (while `S4` and `B` are **incomparable**—`B` validates `A ⊃ □◇A` without `□A ⊃ □□A`, whereas `S4` validates `□A ⊃ □□A` without `A ⊃ □◇A`!). Also remember: in `S5`, adding `ρ` + `5` automatically entails `σ` and `τ`; whereas `K45` (transitive + Euclidean without `ρ`) does *not* validate `T` (`□A ⊃ A`).',
          primarySource: 'Priest (2001), Ch. 3 (Normal Modal Logics: Kρ, Kσ, Kτ, Kη, S4, S5)',
          recallAnchor: 'η↔D (□A⊃◇A), ρ↔T (□A⊃A), σ↔B (A⊃□◇A), τ↔4 (□A⊃□□A), ρ+σ+τ = S5 (◇A⊃□◇A).',
        },
        {
          id: 'u3_c4',
          name: 'Interpreting Possible Worlds: Non-Alethic Modalities & Ontological Realism vs. Ersatzism',
          tier: 'Expert',
          simpleBasicsHi:
            'एक Kripke नक्शा खाली संगीत की धुन जैसा है—उसे अलग-अलग साज पर बजाया जा सकता है। यही ढांचा **alethic** (तार्किक अनिवार्यता, `S5`), **deontic** (नैतिक कर्तव्य, `D`), **epistemic** (ज्ञान, `T` या `S4`), और **temporal** (समय) के लिए काम आता है। बड़ा दार्शनिक सवाल यह भी है कि ये ’possible worlds’ आखिर हैं क्या: क्या David Lewis की तरह ये सचमुच अलग ब्रह्मांड हैं (**Modal Realism**), या हमारी दुनिया में बने अमूर्त नक्शे (**Ersatzism**)?',
          simpleDeepHi:
            'Deontic logic में `OA ⊃ A` (`T`) छोड़कर `OA ⊃ PA` (`D`, ought implies permissible) रखा जाता है; Epistemic logic में ज्ञान के लिए `KA ⊃ A` (`T`) जरूरी है, पर `S4` (`KK`) और `S5` पर बहस रहती है। Ontology में **David Lewis** concrete worlds मानकर modality को ही खत्म करना चाहते हैं, जबकि **Ersatzism** (actualism) इन्हें कहानियों या sets of propositions की तरह मानता है पर इसके लिए primitive consistency माननी पड़ती है।',
          layer1_whatIsIt:
            'Interpreting possible worlds has two philosophical dimensions: (1) specifying *what kind of modality* `□` and `R` model (alethic/metaphysical, epistemic, deontic, or temporal); and (2) deciding the *ontological status* of possible worlds themselves—whether they are concrete physical universes (David Lewis’s Modal Realism), abstract actualist constructions (Ersatzism), or useful fictions (Modal Fictionalism).',
          layer2_whyItMattersAndAnalogy:
            'A Kripke frame `⟨W, R⟩` is like sheet music without naming the instrument. Played as **alethic** necessity, `R` tracks metaphysical consistency; played as **deontic** obligation, `R` points only to morally ideal worlds (which is why `□A ⊃ A` fails: our actual world isn’t guaranteed to be morally ideal!). Meanwhile, the ontological debate asks whether those other worlds actually *exist* out there like distant galaxies, or exist only as unactualized recipes inside *this* world.',
          layer3_deepMechanism:
            'Across domain interpretations (Priest Ch. 2–3): (a) **Alethic**: `□A` = metaphysically/logically necessary (`S5` standard); (b) **Deontic**: `OA` = obligatory, `PA` = permitted, requires `D` (`OA ⊃ PA`, "ought implies permissible") and rejects `T` (`OA ⊃ A` is false); (c) **Epistemic**: `K_a A` = agent `a` knows `A`, validates `T` (factivity: knowing `A` implies `A` is true), while `4` (`K_a A ⊃ K_a K_a A`, KK-thesis) and `5` (`~K_a A ⊃ K_a ~K_a A`, negative introspection) remain hotly contested; (d) **Temporal**: `GA` = "always in the future", `HA` = "always in the past", requiring non-symmetric ordering. On ontology (surveyed in Priest Ch. 2 & Melia 2014): **Concrete Modal Realism** (David Lewis) holds that all possible worlds are concrete spatiotemporal universes causally isolated from ours, treating `"actual"` as an indexical (*like "here"*) to eliminate primitive modality entirely. **Actualist Ersatzism** (Robert Adams, Alvin Plantinga, Robert Stalnaker) keeps only one concrete universe and identifies other worlds with abstract maximal consistent sets of propositions or uninstantiated states of affairs. **Modal Fictionalism** (Gideon Rosen) treats talk of worlds as literally false yet pragmatically true *"according to the fiction of possible worlds"*.',
          layer4_dialecticalObjections:
            'Both major ontological camps face severe counter-objections: Lewis’s Concrete Realism draws the **"Incredulous Stare"** plus Kripke’s **Humphrey Objection** (analyzing *"Humphrey could have won"* via a distinct *counterpart* winning in another world makes Humphrey care about someone else’s victory, not his own!). Conversely, Actualist Ersatzism avoids Lewis’s extravagant ontology only at the cost of **circularity / primitive modality**: defining a world as a *"maximally consistent set of propositions"* presupposes what *"consistent"* (possible!) means!',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Never assume `S5` is universally "correct" regardless of subject matter, and never confuse *logical* accessibility (every classical truth-preserving world) with *epistemic* accessibility (worlds compatible with an agent’s current evidence) or *physical/nomological* accessibility (worlds sharing our laws of nature—which falsifies `□A` for things that are merely logically possible!).',
          primarySource: 'Priest (2001), Ch. 2–3; cf. Melia (2014), Modality (Suggested Reading)',
          recallAnchor: 'Deontic drops T for D; Epistemic keeps T, debates 4/5; Lewis trades ontology to eliminate primitive modality, Ersatzism keeps actualism via primitive consistency.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Modal Tableau Validity Proof of Distribution Axiom K',
          proponent: 'Graham Priest (Normal Modal Tableau Calculus)',
          sourceWork: 'An Introduction to Non-Classical Logic (2001), Ch. 2',
          premises: [
            'Root (`0`): `¬(□(P ⊃ Q) ⊃ (□P ⊃ □Q)), 0` — Assume the Distribution schema fails at world `0`.',
            'Decompose conditional at `0`: `□(P ⊃ Q), 0` and `¬(□P ⊃ □Q), 0`; decompose inner conditional: `□P, 0` and `¬□Q, 0`.',
            'Apply `(¬□)` and `(◇)` to `¬□Q, 0`: convert to `◇¬Q, 0`, introduce new world `1` with `0 r 1` and `¬Q, 1`.',
            'Apply `(□)` to both `□(P ⊃ Q), 0` and `□P, 0` along `0 r 1`: add `P ⊃ Q, 1` and `P, 1`.',
          ],
          bridgeRule:
            'Branch propositional conditional `P ⊃ Q, 1` at world `1`: Left branch adds `¬P, 1` (closes immediately with `P, 1`); Right branch adds `Q, 1` (closes immediately with `¬Q, 1`).',
          conclusion:
            'All branches close at world `1`; therefore `⊨_K □(P ⊃ Q) ⊃ (□P ⊃ □Q)` is valid in every Kripke frame.',
          classicObjection:
            'If `□` represents an actual human agent’s belief or knowledge, `K` forces logical omniscience—claiming anyone who knows `P` and knows `P ⊃ Q` automatically knows `Q`.',
          counterReply:
            'In epistemic interpretations, `K` models *idealized implicit deductive closure* rather than psychological explicit computation; modeling bounded agents requires non-normal (neighborhood or impossible-world) semantics.',
          simpleSummaryHi:
            'Modal semantic tableau से Distribution Axiom K (`□(P ⊃ Q) ⊃ (□P ⊃ □Q)`) को जांचने के लिए हम जड़ world `0` पर इसका निषेध `¬(□(P ⊃ Q) ⊃ (□P ⊃ □Q)), 0` रखकर देखते हैं। बाहरी और भीतरी शर्तों को खोलने पर world `0` में `□(P ⊃ Q)`, `□P` और `¬□Q` आते हैं; `(¬□)` व `(◇)` नियमों से `0 r 1` रिश्ता बनकर नए world `1` पर `¬Q, 1` उतरता है और दोनों `□` नियम world `1` पर `P ⊃ Q, 1` व `P, 1` दे देते हैं। अंत में `P ⊃ Q, 1` दो शाखाओं (`¬P, 1` और `Q, 1`) में बंटता है और दोनों ही world `1` में बंद हो जाती हैं, जिससे साबित होता है कि Axiom K हर Kripke frame में valid है (भले ही epistemic logic में यह आदर्श logical omniscience मानता हो)।',
        },
        {
          id: 'u3_arg2',
          title: 'Kripke Countermodel Refuting `□P ⊃ □□P` in System T (Kρ)',
          proponent: 'Graham Priest (Frame Correspondence Analysis)',
          sourceWork: 'An Introduction to Non-Classical Logic (2001), Ch. 3',
          premises: [
            'Define reflexive frame `W = {w₀, w₁, w₂}` with `R = {(w₀,w₀), (w₀,w₁), (w₁,w₁), (w₁,w₂), (w₂,w₂)}` (note: `w₀ R w₁` and `w₁ R w₂`, yet NOT `w₀ R w₂`).',
            'Assign valuation `ν_{w₀}(P) = 1`, `ν_{w₁}(P) = 1`, `ν_{w₂}(P) = 0`.',
            'Evaluate `□P` at `w₀`: worlds accessible from `w₀` are `w₀` and `w₁`; `P` is `1` at both, so `ν_{w₀}(□P) = 1`.',
            'Evaluate `□P` at `w₁`: `w₁ R w₂` and `ν_{w₂}(P) = 0`, so `ν_{w₁}(□P) = 0`.',
          ],
          bridgeRule:
            'Evaluate `□□P` at `w₀`: since `w₀ R w₁` and `ν_{w₁}(□P) = 0`, it is false that `□P` holds at every world accessible from `w₀`.',
          conclusion:
            '`ν_{w₀}(□P ⊃ □□P) = (1 ⊃ 0) = 0` inside a valid reflexive `T`-interpretation (`Kρ`); hence Axiom `4` (`□A ⊃ □□A`) is NOT valid in `T` and specifically requires transitivity (`τ`).',
          classicObjection:
            'Metaphysicians often feel that whatever is *necessary* could not merely *happen* to be necessary—how could `□P` be contingent (`◇~□P`)?',
          counterReply:
            'That intuition reflects **metaphysical** necessity (`S4`/`S5`), whereas non-transitive interpretations (e.g., physical similarity across worlds, epistemic certainty without second-order self-transparency, or Salmon’s tolerance of origins) legitimately falsify `4`.',
          simpleSummaryHi:
            'यह दिखाने के लिए कि `□P ⊃ □□P` (Axiom 4) केवल reflexive system T (`Kρ`) में valid नहीं है, हम तीन worlds `W = {w₀, w₁, w₂}` लेते हैं जहां हर world खुद तक तो पहुंचता है पर `w₀ R w₁` और `w₁ R w₂` होने के बावजूद `w₀ R w₂` नहीं है (यानी transitivity नहीं है)। अब `w₀` और `w₁` पर `P = 1` और `w₂` पर `P = 0` रखने से `w₀` से दिखने वाले दोनों worlds (`w₀, w₁`) पर `P` सच होने के कारण `w₀` पर `□P = 1` होता है, पर `w₁` से `w₂` दिखने के कारण `w₁` पर `□P = 0` हो जाता है। नतीजतन `w₀` पर `□□P = 0` निकलता है और `□P ⊃ □□P` गलत (`1 ⊃ 0 = 0`) हो जाता है—यानी Axiom 4 के लिए transitivity (`τ`) लाज़मी है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Kripke Frame `⟨W, R⟩`',
          tradition: 'Modal Model Theory',
          literalMeaning: 'Ordered pair of possible worlds and reachability graph',
          technicalMeaning:
            'Skeleton structure consisting of a non-empty domain of worlds `W` and a binary accessibility relation `R ⊆ W × W`, prior to assigning specific atomic truth values `ν`.',
          simpleMeaningHi:
            'संभावित दुनियाओं के एक गैर-खाली समूह `W` और उनके बीच पहुंच के संबंध `R ⊆ W × W` का बुनियादी ढांचा, जिसमें अभी किसी कथन के सच-झूठ (`ν`) का मान नहीं भरा गया हो। जब इसमें `ν` जुड़ जाता है तो वह Kripke Model बन जाता है।',
          contrastTerm: 'Kripke Interpretation/Model `⟨W, R, ν⟩` (adds truth valuation `ν`)',
          sourceAnchor: 'Priest (2001), Ch. 2',
        },
        {
          term: 'Accessibility Relation (`R`)',
          tradition: 'Possible-Worlds Semantics',
          literalMeaning: 'Directed link `wRw′` ("`w′` is possible relative to `w`")',
          technicalMeaning:
            'Binary relation over `W` governing which worlds count in evaluating `□A` and `◇A` at `w`; structural axioms on `R` (`ρ, σ, τ, η`) generate distinct modal logics (`T, B, S4, D, S5`).',
          simpleMeaningHi:
            'यह नियम कि किसी दुनिया `w` से कौन-सी दूसरी दुनिया `w′` देखी जा सकती है (`wRw′`), जिसके आधार पर `□A` और `◇A` का मान तय होता है। `R` पर लगी अलग-अलग शर्तें (`ρ, σ, τ, η`) ही `T, B, S4, D, S5` जैसे modal तंत्र बनाती हैं।',
          contrastTerm: 'Universal Relation (`W × W`, characteristic of `S5`)',
          sourceAnchor: 'Priest (2001), Ch. 2–3',
        },
        {
          term: 'Normal Modal Logic (`K`)',
          tradition: 'Modal Proof & Model Theory',
          literalMeaning: 'Base Kripke modal system',
          technicalMeaning:
            'Weakest normal modal logic containing all classical tautologies, Distribution Axiom `K` (`□(A ⊃ B) ⊃ (□A ⊃ □B)`), Modus Ponens, and Necessitation (`⊢ A ⇒ ⊢ □A`), valid over unrestricted frames.',
          simpleMeaningHi:
            'सबसे बुनियादी सामान्य modal logic जिसमें सभी शास्त्रीय tautologies, Distribution Axiom K (`□(A ⊃ B) ⊃ (□A ⊃ □B)`), Modus Ponens और Necessitation शामिल होते हैं, और `R` पर कोई पाबंदी नहीं होती।',
          contrastTerm: 'Non-Normal Modal Logics (e.g., `S0.5`, `C2` lacking full Necessitation)',
          sourceAnchor: 'Priest (2001), Ch. 2–3',
        },
        {
          term: 'Modal Semantic Tableau',
          tradition: 'Priest Proof Theory',
          literalMeaning: 'World-indexed branching truth tree',
          technicalMeaning:
            'Systematic refutation procedure tracking world-tagged formulas (`A, i`) and accessibility arrows (`i r j`), testing validity by exhausting branches for same-world contradictions.',
          simpleMeaningHi:
            'दुनिया-क्रमांक के साथ सूत्रों (`A, i`) और पहुंच-तीरों (`i r j`) को शाखाओं में फैलाकर तार्किक वैधता परखने की व्यवस्थित विधि, जिसमें एक ही दुनिया में विरोधाभास आने पर शाखा बंद हो जाती है।',
          contrastTerm: 'Hilbert-style Axiomatic Modal Deduction',
          sourceAnchor: 'Priest (2001), Ch. 2–3',
        },
        {
          term: 'Alethic vs. Deontic Modality',
          transliteration: 'alētheia (truth) / deon (duty)',
          tradition: 'Philosophical Logic',
          literalMeaning: 'Truth-necessity vs. moral obligation',
          technicalMeaning:
            'Alethic logic treats `□` as logical/metaphysical necessity (`S4`/`S5`, validating `T: □A ⊃ A`); deontic logic treats `□` (`O`) as obligation, rejecting `T` in favor of `D: OA ⊃ PA`.',
          simpleMeaningHi:
            'Alethic modality में `□` का मतलब तार्किक/सत्तात्मक अनिवार्यता होता है (जो `T: □A ⊃ A` मानती है), जबकि Deontic modality में `□` का मतलब नैतिक कर्तव्य (`O`) होता है—जो `T` को छोड़कर `D: OA ⊃ PA` अपनाती है।',
          contrastTerm: 'Epistemic Modality ("agent knows that") & Temporal Modality ("always will be")',
          sourceAnchor: 'Priest (2001), Ch. 2–3',
        },
      ],
    },
    {
      unitNumber: 4,
      unitTitle: 'Formal Language and Natural Language',
      whatThisUnitCovers:
        'Grounded in H. P. Grice’s *"Logic and Conversation"* (*Studies in the Way of Words*, 1989, pp. 22–40) and Emma Borg & Ernie Lepore’s *"Symbolic Logic and Natural Language"* (2001), this unit examines the gap between classical formal symbols and living speech: separating truth-conditional implication from conversational implicature under the Cooperative Principle, upgrading unary unrestricted quantifiers to restricted and generalized quantifiers (`most`, domain restriction), and adjudicating between Russell’s Theory of Definite Descriptions and Kripke’s rigid-designation critique of descriptivism.',
      simpleIntro:
        'If a friend texts, ’I ate some of the cookies,’ you naturally assume they didn’t eat all of them—even though logically, ’all’ includes ’some’! Why does everyday speech routinely mean more than literal logic says? In this final unit, we examine the rocky bridge between clean symbols and living human language. First, Paul Grice explains how unspoken rules of helpful conversation create ’implicatures.’ Then we tackle tricky phrases like ’the present King of France’ (Bertrand Russell’s famous puzzle) and ask whether ordinary names like ’Aristotle’ act like hidden descriptions or point directly to the person across possible worlds (Saul Kripke).',
      simpleIntroHi:
        'अगर कोई दोस्त मैसेज करे, ’मैंने कुछ कुकीज़ खाईं,’ तो आप तुरंत समझ जाते हैं कि उसने सारी नहीं खाईं—भले ही logic में ’all’ के अंदर ’some’ आता है! आखिर बोलचाल की भाषा साफ प्रतीकों से ज्यादा मतलब क्यों निकाल लेती है? इस आखिरी unit में हम symbols और इंसान की ज़िंदा भाषा का पुल देखते हैं। **Paul Grice** बताते हैं कि बातचीत के अनकहे नियम कैसे **implicature** पैदा करते हैं; फिर **Bertrand Russell** ’the present King of France’ की पहेली सुलझाते हैं और **Saul Kripke** दिखाते हैं कि असली नाम descriptions से कैसे अलग होते हैं।',
      readingGuides: [
        {
          citation: 'H. P. Grice (1989) ’Logic and Conversation’ & E. Borg & E. Lepore (2001) ’Symbolic Logic and Natural Language’',
          simpleTakeaway:
            'Grice rescues formal logic from looking broken by separating what words literally say from what speakers politely imply—like writing a glowing recommendation letter that only praises neat handwriting to hint the candidate lacks talent! Borg and Lepore then show how logicians handle tricky English phrases like ’most’ and ’the King of France’ by uncovering their hidden structure.',
          deepInsight:
            'Grice’s Cooperative Principle and conversational maxims (Quantity, Quality, Relation, Manner) explain conversational implicatures as pragmatic overlays preserving classical truth-functional semantics. Borg and Lepore complement this by surveying generalized quantifiers, restricted quantification, Russell’s Theory of Descriptions (eliminating non-referring terms via existential quantification and scope), and the descriptivism versus Kripkean rigid-designation debate on proper names.',
          simpleTakeawayHi:
            'Grice यह अलग करके औपचारिक तर्क को बचा लेते हैं कि शब्द शाब्दिक रूप से क्या कहते हैं और बोलने वाला इशारे में क्या समझाना चाहता है—जैसे किसी सिफारिश पत्र में सिर्फ साफ लिखावट की तारीफ करके यह जताना कि उम्मीदवार काबिल नहीं है! फिर Borg और Lepore दिखाते हैं कि logicians ’most’ और ’the King of France’ जैसे पेचीदा शब्दों का छिपा ढांचा कैसे साफ करते हैं।',
          deepInsightHi:
            'Grice का **Cooperative Principle** और बातचीत के चार maxims (**Quantity, Quality, Relation, Manner**) **conversational implicature** को एक pragmatic परत की तरह समझाते हैं जिससे classical semantics सुरक्षित रहती है। Borg और Lepore **generalized quantifiers**, **restricted quantification**, Russell की **Theory of Descriptions**, और **descriptivism** बनाम Kripkean **rigid designation** का पूरा विश्लेषण देते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Truth-Functional Implication vs. Gricean Conversational Implicature',
          tier: 'Basic',
          simpleBasicsHi:
            'जो वाक्य शाब्दिक रूप से कहता है और जो बोलने वाला मकसद से जताता है (**conversational implicature**), दोनों में बड़ा फर्क है। मान लीजिए कोई प्रोफेसर सिफारिश में बस इतना लिखे: ’X की लिखावट सुंदर है और वह समय पर आता है।’ सच में कोई बुराई नहीं लिखी, फिर भी पढ़ने वाला समझ जाता है कि X विषय में कमजोर है—क्योंकि **Grice** के अनुसार बातचीत में हम मानकर चलते हैं कि सामने वाला जरूरत भर की पूरी जानकारी (**Quantity**) दे रहा है।',
          simpleDeepHi:
            'Grice (1989) **Modified Occam’s Razor** से formalists और informalists की जंग सुलझाते हैं: ’and’, ’or’, ’some’ के अलग-अलग मतलब बनाने की ज़रूरत नहीं। बातचीत चार maxims (**Quantity, Quality, Relation, Manner**) से चलती है; इनके सहारे निकलने वाला **conversational implicature** हमेशा **calculable** और **cancellable** (’मैंने कुछ खाईं, दरअसल सारी ही खा लीं!’) होता है, जो इसे logical entailment से अलग करता है।',
          layer1_whatIsIt:
            'What a sentence literally *says* (its classical truth-conditional semantics and logical implications) differs sharply from what a speaker *implicates* by uttering it in a cooperative exchange. Grice’s theory of conversational implicature saves classical logical constants (`·`, `∨`, `⊃`, `∀`, `∃`) by explaining ordinary-language divergences as pragmatic inferences drawn from the Cooperative Principle and its four maxims.',
          layer2_whyItMattersAndAnalogy:
            'Consider a philosophy professor writing a job reference: *"Mr. X has excellent handwriting and punctual attendance."* Literally, nothing negative was said. Yet any committee reads *"Mr. X is weak at philosophy"*! Why? Not because *"punctual attendance"* secretly means *"bad philosopher"* in English dictionary semantics, but because omitting substantive praise blatantly flouts the expectation to provide adequate information.',
          layer3_deepMechanism:
            'Grice (1989, pp. 22–40) first diagnoses the clash between **Formalists** (who dismiss natural language as sloppy) and **Informalists** (who think *"and"*, *"or"*, *"if...then"*, *"some"* have richer non-classical meanings). Invoking Modified Occam’s Razor (*"Senses are not to be multiplied beyond necessity"*), Grice attributes extra communicative content—such as temporal sequence in *"took off his trousers and got into bed"*, exclusivity in *"tea or coffee"*, or *"not all"* in *"some students passed"*—to **conversational implicature**. Speakers implicitly follow the **Cooperative Principle**, unpacked via four Kantian maxim categories: (1) **Quantity** (be as informative as required; not more informative than required); (2) **Quality** (do not say what you believe false or lack adequate evidence for); (3) **Relation** (be relevant); (4) **Manner** (be perspicuous: avoid obscurity, ambiguity, prolixity; be orderly). Implicatures arise via normal adherence (e.g., *"I am out of petrol"* — *"There is a garage round the corner"*), maxim clashes, or blatant **flouting** (metaphor, irony, tautologies like *"War is war"*).',
          layer4_dialecticalObjections:
            'Post-Gricean pragmatists (Dan Sperber & Deirdre Wilson’s Relevance Theory; Robyn Carston; François Recanati) challenge Grice’s sharp division between literal semantics ("what is said") and pragmatic implicature. In *"It will take time to fix this"* or *"I’ve eaten breakfast"* (= *today*), pragmatic enrichment enters *before* truth conditions can even be evaluated—suggesting that bare classical logic alone underdetermines what is literally said.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Distinguish three notions that students constantly blend together: (1) **Logical entailment** (`P · Q ⊨ P`) is semantic and *non-cancellable*; (2) **Conventional implicature** (*"She is poor **but** honest"*) is attached conventionally to specific words (*but*, *therefore*) and is *detachable* yet *not cancellable* without oddity; (3) **Conversational implicature** (*"Some passed"* +> *"Not all passed"*) satisfies Grice’s five tests—above all **cancellability** (*"Some students passed—in fact, all of them did"* is completely consistent!) and **non-detachability** (except Manner implicatures).',
          primarySource: 'Grice (1989), "Logic and Conversation", Studies in the Way of Words, pp. 22–40',
          recallAnchor: 'Cooperative Principle = Quantity, Quality, Relation, Manner; Conversational implicature = cancellable, calculable, non-conventional.',
        },
        {
          id: 'u4_c2',
          name: 'Restricted Quantification and Generalized Quantifiers',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Standard logic में हम पूरी दुनिया के बारे में ’सभी’ (`∀x`) या ’कोई’ (`∃x`) कहते हैं। लेकिन जब आप फ्रिज खोलकर कहते हैं, ’सारा दूध खत्म हो गया,’ तो आपका मतलब दुनिया की हर डेयरी से नहीं, बल्कि सिर्फ उस फ्रिज से है (**restricted quantification**)! इसी तरह ’ज्यादातर छात्र पास हुए’ (**Most**) जैसे वाक्य पुराने `∀` और `∃` से लिखे ही नहीं जा सकते, इसलिए **generalized quantifiers** की ज़रूरत पड़ती है।',
          simpleDeepHi:
            'Borg & Lepore (2001) दिखाते हैं कि English में `[Every dog] [barks]` एक binary quantifier `Q(A, B)` है जो noun-phrase restrictor `A` और verb-phrase scope `B` को जोड़ता है। इससे दो समस्याएं हल होती हैं: contextual domain restriction ठीक बैठता है, और ’most’ जैसे गैर-FOL determiners को set-theoretic शर्त `|A ∩ B| > |A - B|` से समझा जा सकता है, जो हमेशा **conservativity** (`Q(A, B) ≡ Q(A, A ∩ B)`) मानती है।',
          layer1_whatIsIt:
            'Standard first-order logic uses unary, domain-wide quantifiers (`∀x`, `∃x`) paired awkwardly with truth-functional connectives (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`). Natural language instead uses **restricted** and **generalized quantifiers**—binary operators `Q(A, B)` linking a noun-phrase restrictor `A` and verb-phrase scope `B`, enabling contextual domain restriction and non-first-orderizable determiners such as *"most"*.',
          layer2_whyItMattersAndAnalogy:
            'When you open the fridge and say *"Every beer is gone"*, you are not making a false sweeping claim about every brewery on Earth—your quantifier is contextually *restricted* to the fridge. Worse yet, when you say *"Most students passed"*, classical `∀` and `∃` have no syntax at all to say *"more passed than failed"*: first-order logic literally cannot count proportions.',
          layer3_deepMechanism:
            'Borg & Lepore (2001) highlight three major departures between FOL syntax and natural-language determiners (`every, some, no, most, at least three`): (1) **Syntactic Mismatch**: English groups determiner + noun (`[Every dog] [barks]`) as a restricted quantifier `[∀x : Dx] Bx`, whereas classical FOL forces `∀x (Dx ⊃ Bx)` with `⊃` for universals and `·` for existentials (`∃x (Dx · Bx)`); (2) **Context-Sensitivity**: quantifiers carry tacit contextual restrictions (`∀x (Dx · Cx ⊃ Bx)`); (3) **Expressive Incompleteness of FOL** (Mostowski / Lindström / Barwise & Cooper): proportional quantifiers like **`Most F are G`** (`card(F ∩ G) > card(F − G)`) or *"finitely many"* are **provably inexpressible** in pure first-order logic! Binary **generalized quantifier theory** models any determiner `Q` as a relation between two subsets `A, B ⊆ D`, obeying **conservativity** (`Q(A, B) ⇔ Q(A, A ∩ B)`): checking *"Most dogs bark"* requires inspecting only the dogs (`A`), never non-dogs.',
          layer4_dialecticalObjections:
            'While generalized quantifier theory brilliantly captures proportional determiners like `"most"` and `"more than half"`, critics debate how contextual domain restriction enters Logical Form: semanticists like Jason Stanley & Zoltán Gendler Szabó posit hidden syntactic domain variables inside noun phrases, whereas contextualists (Recanati) treat domain narrowing as purely pragmatic—returning us to Grice’s boundary dispute.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Never attempt to symbolize `"Most F are G"` in first-order predicate logic! Neither `∃x (Fx · Gx)` (too weak: satisfied by 1 out of 100) nor `∀x (Fx ⊃ Gx)` (too strong: requires 100%) nor any finite boolean combination captures proportionality. Also verify **conservativity**: `"Only F are G"` (*"Only citizens may vote"*) is NOT conservative in the first argument (`Only(F, G)` depends on non-F things that are `G`!), which explains why `"only"` behaves syntactically as a focus adverb rather than a standard conservative determiner!',
          primarySource: 'Borg & Lepore (2001), "Symbolic Logic and Natural Language", § Quantifiers',
          recallAnchor: 'Unrestricted FOL fails context restriction & "most" (provably non-FOL); binary Q(A, B) obeys conservativity Q(A, B) ≡ Q(A, A ∩ B).',
        },
        {
          id: 'u4_c3',
          name: 'Russell’s Theory of Definite Descriptions and Scope Ambiguity',
          tier: 'Advanced',
          simpleBasicsHi:
            'अगर ’The present King of France’ किसी असली इंसान के नाम जैसा होता, तो ’फ्रांस का मौजूदा राजा गंजा है’ कहने के लिए हमें Meinong की तरह किसी काल्पनिक राजा का अस्तित्व मानना पड़ता! **Bertrand Russell** अपनी **Theory of Descriptions** (1905) से इस पहेली को सुलझाते हैं: वे कहते हैं यह कोई नाम नहीं, बल्कि तीन दावों का एक वाक्य है—(1) कोई ऐसा है, (2) वह अकेला है, और (3) वह गंजा है। चूंकि कोई राजा है ही नहीं, पूरा वाक्य सीधे झूठा साबित हो जाता है।',
          simpleDeepHi:
            'Russell का सूत्र `∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` तीन मुश्किलें हल करता है: ’King of France does not exist’ अब `~∃x (...)` बनकर साफ सच हो जाता है। और ’The King of France is *not* bald’ में **scope ambiguity** दिखती है: **wide scope** (`~∃x...`) लगाने पर वाक्य सच होगा, जबकि **narrow scope** (`∃x... ~Bx`) लगाने पर वाक्य झूठा साबित होगा।',
          layer1_whatIsIt:
            'Bertrand Russell’s Theory of Descriptions (*On Denoting*, 1905) analyzes definite descriptions (*"the `F` is `G`"*) not as singular referring names, but as complex quantified phrases asserting existence, uniqueness, and predication: `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`. This makes descriptions "incomplete symbols" that vanish upon logical paraphrase and exposes primary- vs secondary-occurrence scope ambiguities under negation and modal verbs.',
          layer2_whyItMattersAndAnalogy:
            'If *"the present King of France"* worked like a proper name pointing to an object in reality, *"The present King of France is bald"* would seem meaningless—or force us into Meinong’s bloated ontology of shadowy non-existent kings! Russell dissolves the mystery by rewriting the sentence as a hidden existence census: *"There exists a unique person currently reigning as King of France, and he is bald"*—which is grammatically meaningful and plainly **false**.',
          layer3_deepMechanism:
            'Borg & Lepore (2001) explain Russell’s solution to three puzzles via the tripartite logical form `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`: (1) **Negative Existentials & Empty Descriptions**: `"The King of France does not exist"` becomes `~∃x (Kx · ∀y (Ky ⊃ y = x))`—meaningful and **true** without positing non-existent beings; (2) **Law of Excluded Middle & Scope Ambiguity**: `"The present King of France is not bald"` is ambiguous between **primary occurrence** (wide scope: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` — **FALSE**, asserting there is a non-bald king) and **secondary occurrence** (narrow scope: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` — **TRUE**, denying there is a bald king); (3) **Opaque Substitutivity**: *"George IV wished to know whether Scott was the author of Waverley"* receives secondary occurrence inside belief, preventing trivial identity *"Scott = Scott"*.',
          layer4_dialecticalObjections:
            'Two landmark challenges confront Russell: (1) **P. F. Strawson ("On Referring", 1950)** argued Russell conflates *sentences* with *uses of sentences*: empty descriptions suffer **presupposition failure**, yielding neither truth nor falsity (truth-value gap) rather than plain falsity; (2) **Keith Donnellan (1966)** split descriptions into **attributive** (*"Smith’s murderer is insane"*—whoever did it) and **referential** (*"The man drinking a martini is happy"*—successfully picking out a specific person at a party even if his glass actually holds water!).',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: Never drop the **uniqueness clause** `∀y (Fy ⊃ y = x)` when symbolizing a definite description—`∃x (Fx · Gx)` translates only the *indefinite* description (*"A `F` is `G`"*). Equally crucial: on `"The King of France is not bald"`, always show BOTH primary (false) and secondary (true) scopes, explaining how Russell rescues the Law of Excluded Middle (`P ∨ ~P`) via the secondary-scope reading!',
          primarySource: 'Borg & Lepore (2001), § Names and Descriptions; Russell (1905/1919)',
          recallAnchor: '"The F is G" = ∃x(Fx · ∀y(Fy ⊃ y=x) · Gx); "The F is not G" splits into wide (false if empty) vs narrow (true if empty).',
        },
        {
          id: 'u4_c4',
          name: 'Proper Names vs. Descriptions: Descriptivism and Kripkean Rigid Designation',
          tier: 'Expert',
          simpleBasicsHi:
            'Frege और Russell मानते थे कि ’Aristotle’ जैसे नाम भी असल में छिपे हुए descriptions हैं (जैसे ’सिकंदर के गुरु’)। **Saul Kripke** इसे काटते हुए कहते हैं कि descriptions किसी job title (’भारत के राष्ट्रपति’) जैसे होते हैं जो अलग-अलग कल्पित दुनियाओं में बदल सकते हैं, लेकिन नाम एक पक्के बारकोड (**rigid designator**) जैसा होता है—हर संभव दुनिया में ’Aristotle’ उसी एक इंसान की ओर इशारा करता है, चाहे वह शिक्षक बना हो या न बना हो!',
          simpleDeepHi:
            'Kripke के तीन बड़े तर्क हैं: (1) **Modal argument**: ’Aristotle हो सकता है सिकंदर को न पढ़ाते’ सच है, जो बताता है नाम description का समानार्थी नहीं है; (2) **Epistemic / Semantic arguments**: किसी को सिर्फ ’Gödel’ के बारे में गलत बात भी पता हो (कि उसने theorem चुराया), फिर भी उसका शब्द असली Gödel तक पहुँचता है। इसलिए संदर्भ (reference) किसी **causal-historical chain** से जुड़ता है, और `Hesperus = Phosphorus` जैसे सच **necessary a posteriori** होते हैं।',
          layer1_whatIsIt:
            'Frege-Russell Descriptivism treats ordinary proper names (*"Aristotle"*, *"Hesperus"*) as disguised definite descriptions whose sense fixes reference. Saul Kripke (*Naming and Necessity*) refutes descriptivism by showing that proper names are **rigid designators**—terms referring directly to the same individual across all counterfactual possible worlds where that individual exists—whereas ordinary descriptions designate *non-rigidly*.',
          layer2_whyItMattersAndAnalogy:
            'Think of a definite description like `"the President of India"` as a *job title*: in a parallel world where someone else won the election, the job title picks out a different person. A proper name like `"Aristotle"` works like a permanent barcode stamped at baptism: even in a counterfactual world where Aristotle never studied philosophy or taught Alexander the Great, `"Aristotle"` still tracks that exact individual, not whoever happened to teach Alexander!',
          layer3_deepMechanism:
            'Borg & Lepore (2001) synthesize Kripke’s three-pronged refutation of descriptivism: (1) **Modal Argument**: Suppose `"Aristotle"` meant `"the teacher of Alexander"`. Since `"Aristotle might not have taught Alexander"` is true (`◇~(Aristotle = the teacher)`), yet `"Aristotle might not have been Aristotle"` (`◇~(a = a)`) is impossible by necessity of identity, the name and description diverge in modal profile—names are **rigid designators**, descriptions are **non-rigid**; (2) **Semantic / Error & Ignorance Argument (Gödel–Schmidt)**: Even if every speaker only knows `"Gödel"` as *"the discoverer of incompleteness"*, if an unknown scholar named Schmidt actually proved the theorem and Gödel stole it, our uses of `"Gödel"` still refer to Gödel—not Schmidt! Reference flows through a **causal-historical chain** back to an initial naming ceremony, not descriptive satisfaction; (3) **Epistemic Argument**: `"Hesperus is Phosphorus"` is **a posteriori** (an empirical astronomical discovery) yet **metaphysically necessary** (since `a = b ⊃ □(a = b)` for rigid designators), shattering the Kantian equation of necessity with *a priority*.',
          layer4_dialecticalObjections:
            'Sophisticated descriptivists attempt two repairs: (a) **Rigidified Descriptions** (*"the actual teacher of Alexander"* or `"dthat[the teacher of Alexander]"`), which hold reference fixed across counterfactual worlds via indexical evaluation at the actual world; and (b) **Causal Descriptivism** (Searle, Lewis, Jackson), building the causal-historical chain itself into the speaker’s descriptive cluster. Kripkeans reply that rigidified descriptions still mispredict epistemic/semantic intuitions (if Schmidt proved the theorem in the *actual* world, *"the actual prover"* still picks Schmidt, not Gödel!) and that causal-descriptivism relies tacitly on the causal theory rather than replacing it.',
          layer5_expertFrontierAndTrap:
            'Exam Trap Shield: **Rigid designation does NOT mean necessary existence!** Kripke carefully clarifies (often misread in exams) that a **rigid designator** (weak/persistent rigidity) picks out the same object `x` in every possible world *in which `x` exists*—it does not force Aristotle to exist in every possible world! Similarly, `"the square root of 49"` is a rigid mathematical description (`7` in all worlds), showing that *accidental* contingent descriptions—not all descriptions—are non-rigid.',
          primarySource: 'Borg & Lepore (2001), "Symbolic Logic and Natural Language", § Names & Descriptions',
          recallAnchor: 'Names = rigid designators (causal chain, necessary a posteriori a=b); Descriptions = non-rigid (unless mathematical/actualized).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Grice’s Cooperative Defense of Truth-Functional Connectives and Quantifiers',
          proponent: 'H. P. Grice',
          sourceWork: '"Logic and Conversation", Studies in the Way of Words (1989), pp. 22–40',
          premises: [
            'Premise 1 (Observational Phenomenon): Natural-language expressions like `"and"`, `"or"`, `"if...then"`, and `"some"` regularly convey temporal order, exclusivity, causal relevance, or `"not all"`—far exceeding classical truth-functional definitions.',
            'Premise 2 (Modified Occam’s Razor): Semantic senses should not be multiplied beyond necessity whenever a uniform pragmatic explanation accounts for the extra communicative force.',
            'Premise 3 (Cooperative Principle & Quantity/Manner Maxims): Rational conversationalists assume speakers follow Quantity (give sufficient information) and Manner (be orderly); thus asserting weak `"some"` when `"all"` is stronger implicates `"not all"`, and listing events `"A and B"` implicates sequence.',
            'Premise 4 (Cancellability Diagnostic): These extra inferences vanish smoothly when explicitly denied (*"Some passed—indeed all did"*) without self-contradiction, proving they are not part of semantic entailment.',
          ],
          bridgeRule:
            'By Modified Occam’s Razor + Cancellability, divide communicative meaning into invariant classical truth-conditional semantics (what is *said*) and calculable conversational implicature (what is *implicated*).',
          conclusion:
            'Classical truth-functional logic (`·`, `∨`, `⊃`, `∃`) accurately models the core literal semantics of English connectives and quantifiers without needing bespoke multi-sense dictionaries.',
          classicObjection:
            'Embedded pragmatic cases (Cohen / Carston): *"If John got married and had a child, vs. if John had a child and got married, his parents would react differently"*—here temporal order seems to fall *inside* the truth-conditional antecedent of `"if"`.',
          counterReply:
            'Griceans reply either via generalized implicatures triggered at local sub-clauses or by distinguishing pragmatic enrichment of temporal reference from a lexical multiplication of meanings of `"and"`.',
          simpleSummaryHi:
            'रोज़मर्रा की बातचीत में ‘and’, ‘or’, ‘if...then’ और ‘some’ अक्सर समय का क्रम या ‘सब नहीं’ जैसा अतिरिक्त मतलब देते दिखते हैं, पर Grice के Modified Occam’s Razor के हिसाब से शब्दकोश में इनके लिए नए-नए अर्थ बढ़ाने की ज़रूरत नहीं है। बातचीत करने वाले लोग Cooperative Principle और Quantity-Manner जैसे maxims का पालन मानकर चलते हैं, जिससे वक्ता के कहे शाब्दिक अर्थ के ऊपर ये अतिरिक्त संदेश (conversational implicatures) अपने आप निकल आते हैं—और ‘कुछ पास हुए, बल्कि सभी पास हुए’ कहकर इन्हें बिना किसी विरोधाभास के रद्द भी (*cancellability*) किया जा सकता है। भले ही embedded वाक्यों में कुछ बारीकियां हों, पर मुख्य रूप से यह classical truth-functional logic की सार्थकता को बचा लेता है।',
        },
        {
          id: 'u4_arg2',
          title: 'Kripke’s Modal & Semantic Refutation of Descriptivism and Necessity of Identity',
          proponent: 'Saul Kripke (surveyed by Emma Borg & Ernie Lepore)',
          sourceWork: '"Symbolic Logic and Natural Language" (2001), § Names & Descriptions',
          premises: [
            'Premise 1 (Descriptivist Hypothesis): Suppose ordinary proper name `N` is synonymous with a definite description `"the F"` (e.g., `"Aristotle"` = `"the last great philosopher of antiquity"` or `"the teacher of Alexander"`).',
            'Premise 2 (Modal Intuition): `"Aristotle might not have been the teacher of Alexander"` is intuitively true (`◇~(a = ιx Fx)`), whereas `"Aristotle might not have been Aristotle"` is false (`~◇~(a = a)`), since `∀x □(x = x)` holds by Necessitation on Identity.',
            'Premise 3 (Necessity of Identity): For any genuinely rigid designators `a` and `b`, if `a = b` holds actually, then by Indiscernibility of Identicals applied to the modal property `λx □(a = x)` and `□(a = a)`, it follows that `□(a = b)`.',
            'Premise 4 (Gödel–Schmidt Counterexample): If Schmidt rather than Gödel secretly proved the incompleteness theorem, `"Gödel"` still refers to Gödel, falsifying satisfaction-based reference.',
          ],
          bridgeRule:
            'Modus Tollens on Premise 1 via divergent modal behavior (Premise 2) and divergent counterfactual/actual satisfaction (Premise 4), coupled with Premise 3.',
          conclusion:
            'Proper names are NOT disguised definite descriptions; names are rigid designators governed by causal-historical reference, rendering true identities like `"Hesperus is Phosphorus"` both metaphysically necessary and *a posteriori*.',
          classicObjection:
            'Descriptivists defend the equivalence by rigidifying descriptions with `"actually"` (*"the actual teacher of Alexander"*), matching the modal profile across counterfactual worlds.',
          counterReply:
            'Rigidified descriptions still fail the semantic/epistemic Gödel–Schmidt test (since in the actual world Schmidt satisfies `"the actual prover"`, yet `"Gödel"` still names Gödel!) and falsely import indexical reference to the actual world into the meaning of ordinary names.',
          simpleSummaryHi:
            'Descriptivism मानता है कि ‘Aristotle’ जैसे नाम किसी निश्चित विवरण (‘सिकंदर का गुरु’) के ही बराबर हैं, पर Kripke दिखाते हैं कि ‘Aristotle शायद सिकंदर का गुरु न बनता’ सच है जबकि ‘Aristotle शायद Aristotle न होता’ झूठा है—और दो असली rigid designators के बीच ‘Hesperus = Phosphorus’ जैसी सच्चाई हर संभव दुनिया में ज़रूरी (*necessary*) होती है। साथ ही Gödel–Schmidt उदाहरण दिखाता है कि अगर थ्योरम असल में Schmidt ने साबित की होती, तब भी ‘Gödel’ नाम Gödel को ही बताता, न कि ‘थ्योरम साबित करने वाले’ Schmidt को (और ‘actual’ जोड़कर विवरण को rigid बनाने से भी यह समस्या नहीं सुलझती)—यानी नाम केवल causal-historical कड़ी से जुड़ने वाले rigid designators हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Conversational Implicature',
          tradition: 'Gricean Pragmatics',
          literalMeaning: 'Unstated message inferred from cooperative speech',
          technicalMeaning:
            'Non-truth-conditional proposition conveyed by a speaker’s utterance in virtue of presupposing adherence to (or recognizing deliberate flouting of) the Cooperative Principle and conversational maxims; characteristically cancellable and calculable.',
          simpleMeaningHi:
            'बातचीत में Cooperative Principle और maxims के पालन (या जानबूझकर तोड़ने) के अनुमान से वक्ता के शब्दों के पीछे छिपा वह संदेश जो सीधे सत्य-शर्तों का हिस्सा नहीं होता, और जिसे बिना विरोधाभास के रद्द भी किया जा सकता है। यह ‘but’ जैसे शब्दों में जुड़े conventional implicature से अलग है।',
          contrastTerm: 'Conventional Implicature (encoded in word meaning like "but") and Logical Entailment',
          sourceAnchor: 'Grice (1989), pp. 24–40',
        },
        {
          term: 'Flouting a Maxim',
          tradition: 'Gricean Pragmatics',
          literalMeaning: 'Blatant, overt violation meant to be noticed',
          technicalMeaning:
            'Exploiting a conversational maxim overtly—as in tautologies (*"War is war"*), irony, metaphor, or faint praise—so the hearer searches for an alternative cooperative implicature reconciling the utterance.',
          simpleMeaningHi:
            'किसी बातचीत के नियम को चुपके से झूठ बोलकर तोड़ने के बजाय खुलेआम इस तरह तोड़ना कि सुनने वाले को साफ दिखे (जैसे ‘युद्ध तो युद्ध है’ या व्यंग्य), ताकि वह उसके पीछे छिपा सही मतलब खुद पकड़ ले।',
          contrastTerm: 'Quiet/Covert Violation (deception/lying) and Opting Out',
          sourceAnchor: 'Grice (1989), pp. 30–37',
        },
        {
          term: 'Generalized Quantifier',
          tradition: 'Formal Semantics / Philosophy of Language',
          literalMeaning: 'Binary relation between sets of individuals',
          technicalMeaning:
            'Semantic interpretation of natural-language determiners (`every, some, most, no`) as second-order relations `Q(A, B)` between a restrictor set `A` and scope set `B`, capturing proportional determiners like `"most"` beyond FOL.',
          simpleMeaningHi:
            '‘every’, ‘some’, ‘most’ जैसे शब्दों को किसी एक अकेले variable वाले `∀x`/`∃x` के बजाय दो समुच्चयों `A` और `B` के बीच के संबंध `Q(A, B)` के रूप में समझना—जिससे ‘most’ जैसे आनुपातिक शब्द भी सही ढंग से पकड़े जा सकें।',
          contrastTerm: 'Unrestricted Unary First-Order Quantifiers (`∀x`, `∃x`)',
          sourceAnchor: 'Borg & Lepore (2001), § Quantifiers',
        },
        {
          term: 'Definite Description',
          tradition: 'Russellian Logical Analysis',
          literalMeaning: 'Singular phrase of the form "the F"',
          technicalMeaning:
            'An incomplete symbol `ιx Fx` eliminated in logical form into a conjunction asserting existence, uniqueness, and predication (`∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`), revealing primary/secondary scope ambiguities.',
          simpleMeaningHi:
            'Russell के अनुसार ‘the F’ जैसा पद अपने आप में कोई सीधा नाम नहीं बल्कि एक अधूरा प्रतीक है जिसे अस्तित्व, अद्वितीयता और गुण के योग (`∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`) में खोलकर scope के भ्रम दूर किए जाते हैं।',
          contrastTerm: 'Logically Proper Name (direct acquaintance referent)',
          sourceAnchor: 'Borg & Lepore (2001), § Names & Descriptions; Russell (1905)',
        },
        {
          term: 'Rigid Designator',
          tradition: 'Kripkean Direct Reference Theory',
          literalMeaning: 'Term locked to one individual across possible worlds',
          technicalMeaning:
            'An expression (such as an ordinary proper name) that designates the exact same individual in every possible world in which that individual exists, contrasting with non-rigid contingent descriptions.',
          simpleMeaningHi:
            'ऐसा शब्द (जैसे कोई असली व्यक्तिवाचक नाम) जो हर उस संभावित दुनिया में ठीक उसी एक व्यक्ति को दिखाता है जहां वह व्यक्ति मौजूद हो—जबकि ‘दौड़ जीतने वाला’ जैसे विवरण अलग-अलग दुनिया में अलग लोगों पर लागू हो सकते हैं।',
          contrastTerm: 'Accidental / Non-Rigid Designator (e.g., "the winner of the race")',
          sourceAnchor: 'Borg & Lepore (2001), § Names & Descriptions',
        },
      ],
    },
  ],
  assessments: {
    mcqs: [
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Deductive Validity and Premise-Conclusion Truth Values',
        sourceAnchor: 'Hurley (2014), Ch. 1 & Ch. 6.4',
        stem: 'Which of the following combinations of truth values is strictly **impossible** for a deductively valid argument?',
        stemHi: 'एक deductively valid argument के लिए नीचे दिए गए सत्य-मूल्यों का कौन-सा संयोजन बिल्कुल **असंभव** है?',
        options: [
          'All premises false, and a true conclusion.',
          'All premises false, and a false conclusion.',
          'All premises true, and a false conclusion.',
          'At least one premise false, and a true conclusion.',
        ],
        optionsHi: [
          'सारे premises झूठे, और निष्कर्ष सच',
          'सारे premises झूठे, और निष्कर्ष झूठा',
          'सारे premises सच, और निष्कर्ष झूठा',
          'कम से कम एक premise झूठा, और निष्कर्ष सच',
        ],
        correctIndex: 2,
        correctExplanation:
          'By definition in Hurley (Ch. 1 & Ch. 6.4), a deductively valid argument guarantees truth preservation: it is logically impossible for all premises to be true while the conclusion is simultaneously false.',
        teachingTakeaway:
          'Validity forbids only [All T premises → F conclusion]; valid arguments can have false premises with either a true or a false conclusion.',
        explanationHi:
          'Hurley (Ch. 1 व 6.4) के अनुसार deductive validity का मतलब ही यही है कि ऐसा कभी नहीं हो सकता कि सारे premises सच (`T`) हों और फिर भी निष्कर्ष झूठा (`F`) हो जाए। बाकी तीनों स्थितियां एक valid argument में आराम से हो सकती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'False-Premise Fallacy',
            whyTempting: 'Students often assume false inputs destroy validity.',
            refutation:
              '"All dogs have wings; all winged things bark; ⊢ all dogs bark" is valid despite false premises and a true conclusion.',
          },
          1: {
            trapName: 'Soundness Conflation',
            whyTempting: 'False conclusions look logically defective at first glance.',
            refutation:
              '"All cats are reptiles; all reptiles are birds; ⊢ all cats are birds" is deductively valid (unsound) with false premises and a false conclusion.',
          },
          3: {
            trapName: 'Partial-Truth Misconception',
            whyTempting: 'Feels intuitive that a true conclusion requires wholly true premises.',
            refutation:
              'Modus Ponens with one false premise ("If 2+2=5, then Paris is in France; 2+2=5; ⊢ Paris is in France") is valid with one false premise and a true conclusion.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Symbolizing "Only If", "Unless", and "Not Both"',
        sourceAnchor: 'Hurley (2014), Ch. 6.1',
        stem: 'Let `P` = "The argument is valid", `Q` = "The premises are true", and `R` = "The conclusion is true". Which symbolization accurately translates: *"The argument is sound only if it is not the case that both the premises are true and the conclusion is false, unless a miracle occurs (`M`)"* (taking *"sound"* as `P · Q`)?',
        stemHi: 'मान लें `P` = ‘Argument valid है’, `Q` = ‘Premises सच हैं’, और `R` = ‘निष्कर्ष सच है’। इस वाक्य का सही प्रतीकात्मक अनुवाद कौन-सा है (जहां ‘sound’ का मतलब `P · Q` लें): *“Argument sound केवल तभी है जब यह मामला न हो कि premises सच हों और निष्कर्ष झूठा हो, जब तक कि कोई चमत्कार (`M`) न हो जाए”*?',
        options: [
          '`~M ⊃ [(P · Q) ⊃ ~(Q · ~R)]`',
          '`[(Q · ~R) ⊃ ~(P · Q)] ⊃ M`',
          '`~M ⊃ [~(Q · ~R) ⊃ (P · Q)]`',
          '`~M ⊃ [(P · Q) ⊃ (~Q · ~~R)]`',
        ],
        optionsHi: [
          'प्रतीकात्मक अनुवाद: `~M ⊃ [(P · Q) ⊃ ~(Q · ~R)]`',
          'प्रतीकात्मक अनुवाद: `[(Q · ~R) ⊃ ~(P · Q)] ⊃ M`',
          'प्रतीकात्मक अनुवाद: `~M ⊃ [~(Q · ~R) ⊃ (P · Q)]`',
          'प्रतीकात्मक अनुवाद: `~M ⊃ [(P · Q) ⊃ (~Q · ~~R)]`',
        ],
        correctIndex: 0,
        correctExplanation:
          'In Hurley Ch. 6.1, "`A` unless `M`" translates as `~M ⊃ A` (or `A ∨ M`); "`X` only if `Y`" translates as `X ⊃ Y` (NOT `Y ⊃ X`); and *"not both `Q` and not-`R`"* translates as `~(Q · ~R)`. Combining these gives `~M ⊃ [(P · Q) ⊃ ~(Q · ~R)]`.',
        teachingTakeaway:
          'Anchor translation step-by-step: "unless M" → "~M ⊃ (...)"; "A only if B" → "A ⊃ B"; "not both X and Y" → "~(X · Y)".',
        explanationHi:
          'Hurley Ch. 6.1 के नियम के अनुसार ‘`A` unless `M`’ का रूप `~M ⊃ A` होता है, ‘`X` only if `Y`’ हमेशा `X ⊃ Y` बनता है, और ‘दोनों `Q` और `~R` नहीं’ का रूप `~(Q · ~R)` होता है। इन तीनों को जोड़ने पर ठीक पहला विकल्प प्राप्त होता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Misplaced "Unless" Arrow',
            whyTempting: 'Places `M` at the consequent without negating it.',
            refutation:
              '`A ⊃ M` says "`A` implies a miracle", reversing "`A` unless `M`" (`~M ⊃ A`).',
          },
          2: {
            trapName: '"Only If" Reversal Trap',
            whyTempting: 'Confuses `"X only if Y"` with `"X if Y"` (`Y ⊃ X`).',
            refutation:
              '"Only if" always introduces the **necessary condition** (consequent), never the sufficient condition (antecedent).',
          },
          3: {
            trapName: 'Quantifier/Negation Distribution Error',
            whyTempting: 'Distributes the external tilde directly onto `Q` and `~R` without flipping `·` to `∨`.',
            refutation:
              'By De Morgan’s Rule, `~(Q · ~R)` equals `~Q ∨ R`, NOT `~Q · ~~R` ("both not Q and R").',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Main Operator & Truth-Value Computation',
        sourceAnchor: 'Hurley (2014), Ch. 6.2',
        stem: 'Given atomic truth values `A = T`, `B = F`, `C = T`, `D = F`, what is the **main operator** and overall **truth value** of the compound proposition `~(A ⊃ B) ≡ [(C · ~D) ∨ ~A]`?',
        stemHi: 'यदि `A = T`, `B = F`, `C = T`, `D = F` दिए गए हों, तो संयुक्त कथन `~(A ⊃ B) ≡ [(C · ~D) ∨ ~A]` का **मुख्य संकारक** (*main operator*) और कुल **सत्य-मूल्य** क्या होगा?',
        options: [
          'Main operator `⊃`; truth value `False`.',
          'Main operator `∨`; truth value `True`.',
          'Main operator `≡`; truth value `False`.',
          'Main operator `≡`; truth value `True`.',
        ],
        optionsHi: [
          'मुख्य संकारक `⊃`; सत्य-मूल्य `False`',
          'मुख्य संकारक `∨`; सत्य-मूल्य `True`',
          'मुख्य संकारक `≡`; सत्य-मूल्य `False`',
          'मुख्य संकारक `≡`; सत्य-मूल्य `True`',
        ],
        correctIndex: 3,
        correctExplanation:
          'The main operator linking both major bracketed sides is `≡`. Evaluating left side: `A ⊃ B = T ⊃ F = F`, so `~(A ⊃ B) = T`. Evaluating right side: `C · ~D = T · T = T`, so `(C · ~D) ∨ ~A = T ∨ F = T`. Finally, `T ≡ T = T` (`True`).',
        teachingTakeaway:
          'Evaluate innermost parentheses first, identify the widest-scope operator outside all brackets, and remember `T ≡ T` and `F ≡ F` both evaluate to `T`.',
        explanationHi:
          'दोनों बड़े कोष्ठकों को जोड़ने वाला मुख्य संकारक `≡` है। बाईं ओर `A ⊃ B = T ⊃ F = F` होने से `~(A ⊃ B) = T` मिलता है, और दाईं ओर `C · ~D = T · T = T` होने से `T ∨ F = T` मिलता है; अंत में `T ≡ T = T` (`True`) आता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Inner-Operator Confusion',
            whyTempting: 'Fixates on `A ⊃ B = F` inside the first parenthesis.',
            refutation:
              '`⊃` sits inside `~(...)`, which itself sits left of the top-level biconditional `≡`.',
          },
          1: {
            trapName: 'Right-Side Bias',
            whyTempting: 'Treats `∨` inside the square brackets as the main connective.',
            refutation:
              'Square brackets enclose `[(C · ~D) ∨ ~A]`, making `∨` subordinate to `≡`.',
          },
          2: {
            trapName: 'Negation-Drop Error',
            whyTempting: 'Forgets to apply the outer tilde to `A ⊃ B = F`, computing `F ≡ T = F`.',
            refutation:
              'Since `A ⊃ B = F`, `~(A ⊃ B)` flips to `T`, matching the right side `T` to yield `T ≡ T = T`.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Tautologies, Contradictions, Contradictories & Inconsistency',
        sourceAnchor: 'Hurley (2014), Ch. 6.3',
        stem: 'Examine the following three claims about propositional truth tables: **(I)** Every pair of tautologies is logically equivalent; **(II)** Two statements that cannot both be true (`P · Q` and `~P · Q`) are necessarily contradictory; **(III)** If a single statement is false on every row, its negation is a tautology. Which of (I), (II), and (III) are correct?',
        stemHi: 'Truth tables से जुड़े इन तीन दावों की जांच करें: **(I)** दो भी tautologies आपस में हमेशा तार्किक रूप से समतुल्य (*logically equivalent*) होते हैं; **(II)** जो दो कथन एक साथ सच न हो सकें (`P · Q` और `~P · Q`) वे हमेशा परस्पर विरोधी (*contradictory*) होते हैं; **(III)** अगर कोई एकल कथन हर पंक्ति पर झूठा हो, तो उसका निषेध एक tautology होता है। इनमें से कौन-से सही हैं?',
        options: [
          'Only (I) and (II)',
          'Only (I) and (III)',
          'Only (II) and (III)',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (I) और (III)',
          'केवल (II) और (III)',
          '(I), (II) और (III) सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) is true because any two tautologies share `T` on every truth-table row, giving identical columns. (III) is true because flipping an all-`F` column produces an all-`T` column. (II) is false because `P · Q` and `~P · Q` are *inconsistent* (never both `T`) yet NOT *contradictory*: when `Q = F`, both are `F`!',
        teachingTakeaway:
          'Contradictory pairs must have opposite truth values in EVERY row; inconsistent pairs only lack a shared T row (and may share F rows).',
        explanationHi:
          '(I) सही है क्योंकि हर tautology के स्तंभ में केवल `T` होता है, और (III) सही है क्योंकि सारे `F` का उलटा सारे `T` बन जाता है। (II) गलत है क्योंकि `P · Q` और `~P · Q` केवल *inconsistent* हैं (जब `Q = F` हो तो दोनों एक साथ झूठे हो सकते हैं), जबकि *contradictory* होने के लिए हर पंक्ति पर विपरीत मान होना ज़रूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Contrary-Contradictory Collapse',
            whyTempting: 'Ordinary English often uses "contradictory" loosely for "incompatible".',
            refutation:
              'In formal logic (Hurley 6.3), `P · Q` and `~P · Q` are both `F` whenever `Q = F`, so they are inconsistent *contraries*, not contradictories.',
          },
          2: {
            trapName: 'Content-Sensitivity Illusion',
            whyTempting: 'Feels strange that `P ∨ ~P` and `Q ∨ ~Q` are "equivalent" despite different letters.',
            refutation:
              'Logical equivalence in propositional semantics depends purely on identical truth-table columns across the joint variables (`P, Q`)—both columns are uniformly `T`.',
          },
          3: {
            trapName: 'Unqualified Blanket Approval',
            whyTempting: 'All three sound plausible to someone memorizing table terminology quickly.',
            refutation:
              'Statement (II) directly violates Hurley’s sharp distinction between *inconsistent* and *contradictory*.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Branching Protocol in Indirect Truth Tables',
        sourceAnchor: 'Hurley (2014), Ch. 6.5',
        stem: 'Consider Assertion [A] and Reason [R]: **[A]** In an indirect truth table, hitting a contradiction along the first truth-value branch does NOT immediately prove the argument valid. **[R]** Whenever a compound premise assigned `T` (such as `P ∨ Q`) or a conclusion assigned `F` (such as `P · Q`) admits multiple truth-value combinations, a counterexample might still succeed along an unexplored alternative branch.',
        stemHi: 'Assertion [A] और Reason [R] पर विचार करें: **[A]** Indirect truth table में पहली ही शाखा पर विरोधाभास मिल जाने से argument तुरंत valid साबित नहीं हो जाता। **[R]** जब भी `P ∨ Q` को `T` या `P · Q` को `F` मानने जैसी स्थिति में कई संभावित संयोजन खुलते हैं, तो किसी दूसरी बिना जांची शाखा पर counterexample सफल हो सकता है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Validity requires that **no** consistent assignment makes all premises `T` and the conclusion `F`. Because operators like `P ∨ Q = T`, `P ⊃ Q = T`, `P · Q = F`, and `P ≡ Q = T/F` split into multiple alternative assignments, one failed branch never rules out validity until *every* branch fails.',
        teachingTakeaway:
          'In an indirect truth table, one contradiction proves that *branch* impossible; only exhausting ALL branches proves the argument valid.',
        explanationHi:
          'Validity के लिए ज़रूरी है कि *कोई भी* संभावित रास्ता counterexample न बना पाए। जब `P ∨ Q = T` या `P ⊃ Q = T` में एक से ज़्यादा विकल्प हों, तो एक शाखा पर विरोधाभास केवल उसी शाखा को बंद करता है—सभी शाखाओं की जांच पूरी किए बिना validity घोषित नहीं की जा सकती।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Explanation Trap',
            whyTempting: 'Fails to see that multi-branch semantics *explains* why single-branch contradictions are inconclusive.',
            refutation:
              '[R] states the exact logical reason why [A] holds: multi-way satisfaction creates alternative rows where a counterexample can hide.',
          },
          2: {
            trapName: 'Single-Path Sufficiency Error',
            whyTempting: 'Treats every indirect test as deterministic like `P · Q = T`.',
            refutation:
              'Non-deterministic operators (`∨ = T`, `⊃ = T`, `· = F`, `≡`) genuinely admit multiple sub-assignments, making [R] strictly true.',
          },
          3: {
            trapName: 'Premature Validity Fallacy',
            whyTempting: 'Assumes one contradiction anywhere in an indirect table settles validity.',
            refutation:
              'If one contradiction settled validity, valid-looking tests of invalid disjunctive arguments (`P ∨ Q, P ⊃ R ⊢ R`) would wrongly pass whenever `P = T` is tried first.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Multi-Branch Indirect Truth-Table Test',
        sourceAnchor: 'Hurley (2014), Ch. 6.5',
        stem: 'Apply the indirect truth-table method to test the argument: `1. P ∨ Q`, `2. P ⊃ R`, `3. R ⊃ S ⊢ S`. Which diagnostic verdict is correct?',
        stemHi: 'Indirect truth-table विधि से इस argument की जांच करें: `1. P ∨ Q`, `2. P ⊃ R`, `3. R ⊃ S ⊢ S`। सही निष्कर्ष कौन-सा है?',
        options: [
          'Valid: forcing `S = F` contradicts `P ∨ Q = T` on every branch.',
          'Valid: `P = T` forces `R = T` and `S = T`, contradicting `S = F`.',
          'Invalid: although the `P = T` branch contradicts `S = F`, the branch `P = F, Q = T, R = F, S = F` satisfies all premises with a false conclusion.',
          'Invalid: only because `Q` does not appear in Premises 2 or 3, regardless of truth values.',
        ],
        optionsHi: [
          'Valid: `S = F` रखने से हर शाखा पर `P ∨ Q = T` से टकराव होता है',
          'Valid: `P = T` रखने से `R = T` और `S = T` आकर `S = F` से टकराते हैं',
          'Invalid: भले `P = T` वाली शाखा `S = F` से टकराती है, पर `P = F, Q = T, R = F, S = F` पर सारे premises `T` और निष्कर्ष `F` आता है',
          'Invalid: सिर्फ इसलिए क्योंकि `Q` दूसरे या तीसरे premise में नहीं आया है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Set conclusion `S = F`. Premise 3 (`R ⊃ S = T`) forces `R = F`. Premise 2 (`P ⊃ R = T`) with `R = F` forces `P = F`. Now Premise 1 (`P ∨ Q = T`) with `P = F` cleanly forces `Q = T`. Checking `P = F, Q = T, R = F, S = F`: `P ∨ Q = T`, `P ⊃ R = F ⊃ F = T`, `R ⊃ S = F ⊃ F = T`, and `S = F`—a complete counterexample proving invalidity!',
        teachingTakeaway:
          'Start indirect propagation with the most constrained lines (`S = F` → `R = F` → `P = F`) before guessing on `P ∨ Q = T`.',
        explanationHi:
          'निष्कर्ष `S = F` रखने पर तीसरे premise (`R ⊃ S = T`) से `R = F` और दूसरे (`P ⊃ R = T`) से `P = F` तय हो जाता है; फिर पहले premise (`P ∨ Q = T`) में `P = F` के साथ `Q = T` रखने पर पूरा counterexample तैयार हो जाता है और argument invalid साबित होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Disjunction Oversimplification',
            whyTempting: 'Assumes `P ∨ Q` needs `P = T` to work.',
            refutation:
              '`P ∨ Q` is equally true when `P = F` and `Q = T`, escaping the contradiction.',
          },
          1: {
            trapName: 'Premature Validity Fallacy',
            whyTempting: 'Tests only the `P = T` branch of `P ∨ Q = T` and stops at the contradiction.',
            refutation:
              'Finding a contradiction when `P = T` leaves the `P = F, Q = T` branch completely untouched—where no contradiction occurs!',
          },
          3: {
            trapName: 'Naive Topical Relevance Rule',
            whyTempting: 'Notices `Q` is absent from Premises 2–3 and jumps to a syntactic shortcut.',
            refutation:
              'Unused variables alone do not entail invalidity (compare `P · ~P ⊢ Q` or `P ∨ Q, ~Q, P ⊃ S ⊢ S`, which IS valid despite unused `Q` in `P ⊃ S`!).',
          },
        },
      },
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Implication Rules vs. Replacement Rules in Subformulas',
        sourceAnchor: 'Hurley (2014), Ch. 7.1–7.4',
        stem: 'Suppose line 1 of a proof is `~(A · B) ⊃ C`. Which next step is **permitted** under Hurley’s 18 rules of natural deduction?',
        stemHi: 'मान लें किसी proof की पहली पंक्ति `~(A · B) ⊃ C` है। Hurley के 18 प्राकृतिक निगमन नियमों के तहत अगला कौन-सा कदम **मान्य** है?',
        options: [
          'Deriving `~A ⊃ C` from line 1 by Simplification (`Simp`).',
          'Deriving `(~A ∨ ~B) ⊃ C` from line 1 by De Morgan’s Rule (`DM`).',
          'Deriving `C` from line 1 and `~A` by Modus Ponens (`MP`).',
          'Deriving `A · B` from line 1 and `~C` by Modus Tollens (`MT`) followed by Simplification.',
        ],
        optionsHi: [
          'पंक्ति 1 से Simplification (`Simp`) द्वारा `~A ⊃ C` निकालना',
          'पंक्ति 1 से De Morgan के नियम (`DM`) द्वारा `(~A ∨ ~B) ⊃ C` निकालना',
          'पंक्ति 1 और `~A` से Modus Ponens (`MP`) द्वारा `C` निकालना',
          'पंक्ति 1 और `~C` से Modus Tollens (`MT`) व `Simp` द्वारा `A · B` निकालना',
        ],
        correctIndex: 1,
        correctExplanation:
          'De Morgan’s Rule (`DM`) is one of the 10 Rules of Replacement (logical equivalences), which may freely transform subformulas inside larger lines—rewriting `~(A · B)` inside the antecedent as `(~A ∨ ~B)`.',
        teachingTakeaway:
          'Only Rules of Replacement (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) work inside subformulas; Rules of Implication require whole lines.',
        explanationHi:
          'De Morgan’s Rule (`DM`) उन 10 Rules of Replacement में शामिल है जिन्हें किसी सूत्र के अंदरूनी हिस्से (*subformula*) पर भी लागू किया जा सकता है—इसलिए `~(A · B)` को शर्त के पूर्ववर्ती में ही `(~A ∨ ~B)` बदला जा सकता है, जबकि `Simp` या `MP` केवल पूरी पंक्तियों पर चलते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Subformula Implication Fallacy',
            whyTempting: 'Looks like simplifying `~(A · B)` down to `~A`.',
            refutation:
              'Two fatal errors: `Simp` cannot operate inside a conditional’s antecedent, and `Simp` never applies to negated conjunctions `~(A · B)`.',
          },
          2: {
            trapName: 'Partial Antecedent Detachment',
            whyTempting: 'Uses `~A` as if it matched `~(A · B)`.',
            refutation:
              'While `~A ⊢ ~(A · B)` is true via `Add`+`DM` (`~A ∨ ~B` → `~(A · B)`), you cannot skip those steps and invoke `MP` directly on mismatched lines.',
          },
          3: {
            trapName: 'Missing Double Negation Step',
            whyTempting: 'Skips straight from `MT` (`~~(A · B)`) to `A · B`.',
            refutation:
              'Under `MT` on `~(A · B) ⊃ C` and `~C`, you obtain `~~(A · B)`, which first requires `DN` before `Simp`—and `Simp` gives `A`, not `A · B` without `DN`.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Translating "Only" and "Not Every" in Predicate Logic',
        sourceAnchor: 'Hurley (2014), Ch. 8.1',
        stem: 'Let `Fx` = "`x` is a philosopher" and `Lx` = "`x` studies formal logic". Which pair correctly symbolizes: **(1) "Only philosophers study formal logic"** and **(2) "Not every philosopher studies formal logic"**?',
        stemHi: 'मान लें `Fx` = ‘`x` दार्शनिक है’ और `Lx` = ‘`x` औपचारिक तर्कशास्त्र पढ़ता है’। **(1) ‘केवल दार्शनिक ही औपचारिक तर्कशास्त्र पढ़ते हैं’** और **(2) ‘हर दार्शनिक औपचारिक तर्कशास्त्र नहीं पढ़ता’** का सही प्रतीकात्मक रूप कौन-सा जोड़ा है?',
        options: [
          '(1) `∀x (Fx ⊃ Lx)` and (2) `∀x (Fx ⊃ ~Lx)`',
          '(1) `∀x (Lx ⊃ Fx)` and (2) `∀x ~(Fx ⊃ Lx)`',
          '(1) `∃x (Lx · Fx)` and (2) `∃x (Fx · ~Lx)`',
          '(1) `∀x (Lx ⊃ Fx)` and (2) `∃x (Fx · ~Lx)`',
        ],
        optionsHi: [
          '(1) `∀x (Fx ⊃ Lx)` और (2) `∀x (Fx ⊃ ~Lx)`',
          '(1) `∀x (Lx ⊃ Fx)` और (2) `∀x ~(Fx ⊃ Lx)`',
          '(1) `∃x (Lx · Fx)` और (2) `∃x (Fx · ~Lx)`',
          '(1) `∀x (Lx ⊃ Fx)` और (2) `∃x (Fx · ~Lx)`',
        ],
        correctIndex: 3,
        correctExplanation:
          '"Only `F`s are `L`s" means "All `L`s are `F`s" (`∀x (Lx ⊃ Fx)`—studying formal logic guarantees being a philosopher). "Not every `F` is `L`" is `~∀x (Fx ⊃ Lx)`, which by `CQ`, `Impl`, and `DM` transforms into the O-proposition `∃x (Fx · ~Lx)` ("Some philosopher does not study formal logic").',
        teachingTakeaway:
          '"Only S are P" flips to `∀x (Px ⊃ Sx)`; "Not every S is P" means `~∀x (Sx ⊃ Px)`, equivalent to `∃x (Sx · ~Px)`, NEVER `∀x (Sx ⊃ ~Px)`.',
        explanationHi:
          '‘Only F are L’ का मतलब होता है कि जो भी `L` है वह `F` ही होगा, यानी `∀x (Lx ⊃ Fx)`। और ‘Not every F is L’ का अर्थ `~∀x (Fx ⊃ Lx)` है, जो नियमों (`CQ`, `Impl`, `DM`) से बदलकर `∃x (Fx · ~Lx)` (कोई दार्शनिक ऐसा है जो तर्कशास्त्र नहीं पढ़ता) बन जाता है।',
        distractorAnalysis: {
          0: {
            trapName: '"Only" Inversion & Over-Negation',
            whyTempting: 'Reads "Only F are L" straight left-to-right and turns "Not every" into "No".',
            refutation:
              '`∀x (Fx ⊃ Lx)` means "All philosophers study logic", and `∀x (Fx ⊃ ~Lx)` means "NO philosopher studies logic" (too strong for "not every").',
          },
          1: {
            trapName: 'Quantifier-Scope Mismatch',
            whyTempting: 'Places `~` *after* `∀x` instead of *before* `∀x`.',
            refutation:
              '`∀x ~(Fx ⊃ Lx)` means "Every single thing in the universe is a non-logic-studying philosopher", whereas `~∀x (Fx ⊃ Lx)` means `∃x (Fx · ~Lx)`.',
          },
          2: {
            trapName: 'Existential Dilution of "Only"',
            whyTempting: 'Thinks "Only F are L" requires at least one `F` to be `L`.',
            refutation:
              '"Only `F` are `L`" is a universal exclusionary claim (`∀x (Lx ⊃ Fx)`), not an existential `∃x (Lx · Fx)`.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Scope Discipline in Conditional and Indirect Proof',
        sourceAnchor: 'Hurley (2014), Ch. 7.5–7.6',
        stem: 'Inspect this attempted proof from premise `1. A ⊃ (B ⊃ C)`: `2. A [ACP]`, `3. B ⊃ C [1, 2, MP]`, `4. A ⊃ (B ⊃ C) [2–3, CP? Wait—lines 5–6:]`, `4. A ⊃ C [2–3? No, suppose: 4. B [ACP], 5. C [3, 4, MP], 6. B ⊃ C [4–5, CP], 7. A ⊃ C [2–5, CP]]`. Which line commits a **fatal scope violation**?',
        stemHi: 'Premise `1. A ⊃ (B ⊃ C)` से शुरू हुए इस proof को देखें: `2. A [ACP]`, `3. B ⊃ C [1, 2, MP]`, `4. B [ACP]`, `5. C [3, 4, MP]`, `6. B ⊃ C [4–5, CP]`, `7. A ⊃ C [2–5, CP]`। किस पंक्ति में **गंभीर दायरे का उल्लंघन (*scope violation*)** हुआ है?',
        options: [
          'Line 7 (`A ⊃ C [2–5, CP]`): it improperly cites inside the already-discharged subproof `4–5` and ignores that `B` was an open assumption on line 5.',
          'Line 2 (`A [ACP]`): `ACP` is banned whenever `A` already appears in Premise 1.',
          'Line 4 (`B [ACP]`): nested Conditional Proofs are strictly forbidden in Hurley.',
          'Line 3 (`B ⊃ C [1, 2, MP]`): an `ACP` line cannot be combined with an outer premise via `MP`.',
        ],
        optionsHi: [
          'पंक्ति 7 (`A ⊃ C [2–5, CP]`): यह पहले ही बंद हो चुकी subproof `4–5` के अंदर की पंक्ति को ले रही है और भूल रही है कि पंक्ति 5 पर `B` की शर्त खुली थी',
          'पंक्ति 2 (`A [ACP]`): अगर `A` पहले से Premise 1 में हो तो `ACP` मना है',
          'पंक्ति 4 (`B [ACP]`): Hurley में एक `CP` के अंदर दूसरा `CP` बिल्कुल वर्जित है',
          'पंक्ति 3 (`B ⊃ C [1, 2, MP]`): बाहरी premise के साथ `ACP` लाइन पर `MP` नहीं लग सकता',
        ],
        correctIndex: 0,
        correctExplanation:
          'At line 6, subproof `4–5` discharges `B` to conclude `B ⊃ C` (which depends on `A`). Line 7 cannot cite line 5 (`C`) inside the closed box `4–5`, nor can `A` alone yield `C` unconditionally (`A ⊃ C` does not even follow from `A ⊃ (B ⊃ C)` without `B` as a premise!).',
        teachingTakeaway:
          'Once a subproof discharges (`m–n`), every line inside `m–n` is sealed off; the outer proof may cite only the discharged summary line (`B ⊃ C`), and can discharge only `A ⊃ (B ⊃ C)`.',
        explanationHi:
          'जब पंक्ति 6 पर `4–5` का बॉक्स बंद होकर `B ⊃ C` बाहर आ गया, तो उसके अंदर की पंक्ति `5` (`C`) बाहर इस्तेमाल के लिए सील हो गई। पंक्ति 7 पर केवल `A` को बंद करके `A ⊃ C` नहीं निकाला जा सकता क्योंकि `C` तो `B` पर भी निर्भर था।',
        distractorAnalysis: {
          1: {
            trapName: 'Imaginary ACP Restriction',
            whyTempting: 'Worries about circularity when assuming `A` from `A ⊃ ...`.',
            refutation:
              '`ACP` specifically assumes the antecedent of the target conditional—even if that letter appears in premises.',
          },
          2: {
            trapName: 'Anti-Nesting Myth',
            whyTempting: 'Thinks only one indentation level is allowed.',
            refutation:
              'Hurley explicitly teaches nested `CP` and `IP` subproofs (e.g., deriving `A ⊃ (B ⊃ C)` via nested `ACP`s) provided inner boxes discharge before outer boxes.',
          },
          3: {
            trapName: 'Isolation Fallacy',
            whyTempting: 'Assumes subproofs cannot access earlier main-proof lines.',
            refutation:
              'An open subproof may freely cite any undischarged earlier line above it in the main proof or outer open boxes.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Quantifier Rule Restrictions (EI, UI, UG, EG)',
        sourceAnchor: 'Hurley (2014), Ch. 8.2 & 8.4',
        stem: 'Evaluate these three predicate-proof moves: **(I)** From `1. ∃x Fx` and `2. ∀x (Fx ⊃ Gx)`, inferring `3. Fa [1, EI]`, `4. Fa ⊃ Ga [2, UI]`, `5. Ga [4, 3, MP]`, `6. ∃x Gx [5, EG]`; **(II)** From `1. ∀x ∃y Lxy`, inferring `2. ∃y Lyy [1, UI]`; **(III)** From `1. ∃x Fx`, inferring `2. Fa [1, EI]`, `3. ∀x Fx [2, UG]`. Which sequence(s) are **logically valid**?',
        stemHi: 'इन तीन predicate-proof प्रयासों को जांचें: **(I)** `1. ∃x Fx`, `2. ∀x (Fx ⊃ Gx)` से `3. Fa [1, EI]`, `4. Fa ⊃ Ga [2, UI]`, `5. Ga [4, 3, MP]`, `6. ∃x Gx [5, EG]`; **(II)** `1. ∀x ∃y Lxy` से `2. ∃y Lyy [1, UI]`; **(III)** `1. ∃x Fx` से `2. Fa [1, EI]`, `3. ∀x Fx [2, UG]`। इनमें से कौन-सा क्रम **तार्किक रूप से वैध** है?',
        options: [
          'Only (I) and (II)',
          'Only (II) and (III)',
          'Only (I)',
          'All three: (I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (II) और (III)',
          'केवल (I)',
          'तीनों (I), (II) और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          'Only (I) obeys every rule: `EI` runs first on fresh constant `a`, `UI` binds `x` to `a`, `MP` yields `Ga`, and `EG` generalizes `a` back to `∃x Gx`. Sequence (II) commits **variable capture** (`x` instantiated to `y` inside the scope of `∃y`, turning *"Everyone loves someone"* into *"There is someone who loves themself"*). Sequence (III) violates **`UG` restriction** twice (`a` is a constant, not an arbitrary variable, and originates from `EI`!).',
        teachingTakeaway:
          'Always run `EI` before `UI` on a fresh constant; never instantiate `UI` to a bound variable inside the formula; never apply `UG` to a constant or an `EI` witness.',
        explanationHi:
          'केवल (I) सारे नियमों का पालन करता है क्योंकि इसमें `EI` पहले नया नाम `a` लेकर चलता है और फिर `UI` आता है। (II) में ‘variable capture’ की गलती है (जहां `x` को बंद चर `y` में बदल दिया गया), और (III) में `EI` से मिले नाम `a` पर अवैध रूप से `UG` लगाया गया है।',
        distractorAnalysis: {
          0: {
            trapName: 'Variable Capture Blindspot',
            whyTempting: 'Since `UI` allows variables, substituting `y` for `x` looks harmless.',
            refutation:
              'Instantiating `∀x ∃y Lxy` to `y` causes `∃y` to capture the instantiated variable, illegally deriving `"someone loves themself"` from `"everyone loves someone"`.',
          },
          1: {
            trapName: 'Both Quantifier Pitfalls Missed',
            whyTempting: 'Conflates syntactic variable substitution with genuine universal arbitrariness.',
            refutation:
              'Both (II) (variable capture) and (III) (universalizing an existential witness) allow deriving falsehoods from truths.',
          },
          3: {
            trapName: 'Unrestricted Rule Myth',
            whyTempting: 'Treats `UI/UG/EI/EG` as mechanical symbol-swapping without semantic preconditions.',
            refutation:
              'Quantifier restrictions exist precisely to block unsound steps like (II) and (III).',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Relational Scope and Identity Cardinality Translations',
        sourceAnchor: 'Hurley (2014), Ch. 8.5–8.6',
        stem: 'Let `Px` = "`x` is a prime minister" and `Wx` = "`x` is wise". Which formula accurately expresses **"There is at most one wise prime minister"** (without requiring that one actually exists)?',
        stemHi: 'मान लें `Px` = ‘`x` प्रधानमंत्री है’ और `Wx` = ‘`x` बुद्धिमान है’। **‘अधिक से अधिक एक बुद्धिमान प्रधानमंत्री है’** (बिना यह ज़रूरी माने कि कोई है ही) को कौन-सा सूत्र सही दिखाता है?',
        options: [
          '`∃x ((Px · Wx) · ∀y ((Py · Wy) ⊃ y = x))`',
          '`∀x ∀y (((Px · Wx) · (Py · Wy)) ⊃ x = y)`',
          '`∃x ∃y ((Px · Wx) · (Py · Wy) · x ≠ y)`',
          '`∀x ((Px · Wx) ⊃ ~∃y (Py · Wy))`',
        ],
        optionsHi: [
          'सूत्र: `∃x ((Px · Wx) · ∀y ((Py · Wy) ⊃ y = x))`',
          'सूत्र: `∀x ∀y (((Px · Wx) · (Py · Wy)) ⊃ x = y)`',
          'सूत्र: `∃x ∃y ((Px · Wx) · (Py · Wy) · x ≠ y)`',
          'सूत्र: `∀x ((Px · Wx) ⊃ ~∃y (Py · Wy))`',
        ],
        correctIndex: 1,
        correctExplanation:
          '"At most one `F`" means that any two `F`s must be identical to each other (`∀x ∀y ((Fx · Fy) ⊃ x = y)`), allowing either zero or one `F`. Setting `Fx` = `Px · Wx` yields `∀x ∀y (((Px · Wx) · (Py · Wy)) ⊃ x = y)`.',
        teachingTakeaway:
          '"At least one" = `∃x Fx`; "At most one" = `∀x ∀y ((Fx · Fy) ⊃ x = y)`; "Exactly one" = both together (`∃x (Fx · ∀y (Fy ⊃ x = y))`).',
        explanationHi:
          '‘अधिक से अधिक एक’ (*at most one*) का मतलब है कि अगर कोई भी दो चीज़ें उस गुण वाली हों तो वे दोनों असल में एक ही होनी चाहिए (`∀x ∀y ((Fx · Fy) ⊃ x = y)`)—इससे शून्य या एक दोनों की गुंजाइश रहती है, जबकि पहला विकल्प ‘कम से कम एक’ भी जोड़कर ‘ठीक एक’ बना देता है।',
        distractorAnalysis: {
          0: {
            trapName: '"At Most One" vs "Exactly One" Swap',
            whyTempting: 'Both involve `∀y (Fy ⊃ x = y)` uniqueness.',
            refutation:
              'Option A adds `∃x (Px · Wx)`, asserting **exactly one** (at least one AND at most one), whereas "at most one" holds even if zero wise prime ministers exist!',
          },
          2: {
            trapName: '"At Least Two" Inversion',
            whyTempting: 'Uses inequality `x ≠ y` intuitively tied to counting.',
            refutation:
              '`∃x ∃y (Fx · Fy · x ≠ y)` translates **"at least two"** wise prime ministers—the exact negation of "at most one"!',
          },
          3: {
            trapName: 'Self-Contradictory Exclusion Trap',
            whyTempting: 'Tries to say "if `x` is wise, nobody else is".',
            refutation:
              'Omitting `y ≠ x` inside `~∃y (Py · Wy)` makes `x` contradict itself (`x` itself is a witness making `∃y (Py · Wy)` true!), forcing zero wise prime ministers rather than at most one.',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Zero-Premise Tautologies and Classical vs. Intuitionistic Indirect Proof',
        sourceAnchor: 'Hurley (2014), Ch. 7.6–7.7',
        stem: 'Consider Assertion [A] and Reason [R]: **[A]** Zero-premise proofs of classical logical truths such as Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` and `(P ⊃ Q) ∨ (Q ⊃ P)` depend essentially on classical Indirect Proof (`IP`) plus Double Negation Elimination (`~~A ⊢ A`). **[R]** Constructively assuming `~A` and deriving a contradiction directly establishes `~(~A)`, and classical `IP` alone relies on bivalence to drop the double negation to `A`.',
        stemHi: 'Assertion [A] और Reason [R] को देखें: **[A]** Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` और `(P ⊃ Q) ∨ (Q ⊃ P)` जैसे शास्त्रीय तार्किक सत्यों के बिना-premise वाले proofs मुख्य रूप से शास्त्रीय `IP` और Double Negation Elimination (`~~A ⊢ A`) पर निर्भर करते हैं। **[R]** किसी निष्कर्ष का निषेध `~A` मानकर विरोधाभास लाने से रचनात्मक रूप से केवल `~(~A)` सिद्ध होता है, जिसे `A` में बदलने के लिए शास्त्रीय द्वि-मूल्य नियम (`bivalence`) ज़रूरी है।',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Without premises, `CP` alone can prove intuitionistic tautologies like `P ⊃ (Q ⊃ P)`, whereas strictly classical tautologies like Peirce’s Law and `(P ⊃ Q) ∨ (Q ⊃ P)` fail in intuitionistic logic precisely because deriving a contradiction from `~A` proves only `~~A`, requiring classical Double Negation Elimination (`~~A ⊢ A`) to conclude `A`.',
        teachingTakeaway:
          'Proofs of purely constructive conditionals need only `CP`; classical theorems like `P ∨ ~P` and Peirce’s Law hinge on classical `IP` (`~~A ⊢ A`).',
        explanationHi:
          'केवल `CP` से रचनात्मक शर्तें तो साबित हो जाती हैं, पर Peirce’s Law और `P ∨ ~P` जैसे शास्त्रीय सूत्र intuitionistic logic में नहीं निकलते क्योंकि विरोधाभास से सीधे `~~A` मिलता है—और `~~A` से `A` पर आने वाला `DN` केवल शास्त्रीय द्विमूल्य व्यवस्था में ही चलता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Metatheoretic Link',
            whyTempting: 'Recognizes both facts independently without linking `~~A ⊢ A` to zero-premise classicality.',
            refutation:
              '[R] explicitly identifies the exact step (`~~A ⊢ A`) that separates classical `IP` proofs of Peirce’s Law from intuitionistic derivability.',
          },
          1: {
            trapName: 'Constructive Confusion',
            whyTempting: 'Thinks `~A ⊢ ⊥` proves `A` without `~~A`.',
            refutation:
              'In Hurley Ch. 7.6 and formal proof theory, deriving contradiction from `~A` literally proves `~(~A)`; collapsing `~~A` to `A` is an extra classical rule (`DN`).',
          },
          2: {
            trapName: 'CP Overestimation Error',
            whyTempting: 'Assumes `CP` alone can prove any conditional like `((P ⊃ Q) ⊃ P) ⊃ P`.',
            refutation:
              'Try proving Peirce’s Law using ONLY `CP` and positive rules without `IP`/`DN`/`EM`—it is provably impossible in intuitionistic propositional calculus!',
          },
        },
      },
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Vacuous Necessity in Basic Modal Logic K',
        sourceAnchor: 'Priest (2001), Ch. 2',
        stem: 'Why is the schema `□A ⊃ A` **invalid** in Priest’s basic normal modal logic `K`?',
        stemHi: 'Priest की बुनियादी सामान्य modal logic `K` में `□A ⊃ A` **अमान्य** क्यों है?',
        options: [
          'Because in `K`, a world `w` need not access itself (`w R w` may fail) and may even access zero worlds, allowing `□A` to be true at `w` while `A` is false at `w`.',
          'Because `□A` is defined in `K` as `~◇A`, making `□A ⊃ A` contradictory.',
          'Because Kripke interpretations prohibit `A` from ever being false at the actual world.',
          'Because `K` replaces classical material implication `⊃` with non-classical strict implication.',
        ],
        optionsHi: [
          'क्योंकि `K` में कोई दुनिया खुद तक पहुंचे (`w R w`) यह ज़रूरी नहीं है और हो सकता है वह किसी भी दुनिया तक न पहुंचे, जिससे वहां `□A` सच होने पर भी `A` झूठा रह सकता है',
          'क्योंकि `K` में `□A` की परिभाषा `~◇A` रखी गई है जिससे विरोधाभास आ जाता है',
          'क्योंकि Kripke मॉडल असल दुनिया में `A` को कभी झूठा होने ही नहीं देते',
          'क्योंकि `K` में शास्त्रीय `⊃` को बदलकर strict implication रख दिया जाता है',
        ],
        correctIndex: 0,
        correctExplanation:
          'In `K`, accessibility `R` has zero constraints. Take `W = {w₀}`, `R = ∅`, and `ν_{w₀}(P) = 0`: since `w₀` accesses zero worlds, every accessible world trivially satisfies `P`, so `ν_{w₀}(□P) = 1` while `ν_{w₀}(P) = 0`—falsifying `□P ⊃ P` (reflexivity `ρ` is required to validate `T`).',
        teachingTakeaway:
          'In `K`, `w` need not see itself (or anything at all); dead-end worlds make `□A` vacuously true and `◇A` vacuously false.',
        explanationHi:
          '`K` में पहुंच संबंध `R` पर कोई शर्त नहीं होती। अगर हम केवल एक दुनिया `W = {w₀}` लें जहां `R = ∅` और `P = 0` हो, तो `w₀` से कोई दुनिया न दिखने से `□P` खाली शर्त पर सच (`1`) हो जाएगा जबकि `P` खुद `0` है—इसलिए `□P ⊃ P` गलत हो जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Operator Definition Scramble',
            whyTempting: 'Recalls that `□` and `◇` are interdefinable via negation.',
            refutation:
              '`□A` is defined as `~◇~A` (double negation!), NOT `~◇A` (which means `□~A`, impossibility of `A`).',
          },
          2: {
            trapName: 'Actual-World Necessity Error',
            whyTempting: 'Confuses the actual world `w₀` with a logically necessary world.',
            refutation:
              'Atomic formulas can freely be `0` or `1` at `w₀` in any Kripke model.',
          },
          3: {
            trapName: 'Connective Misidentification',
            whyTempting: 'Assumes non-classical modal logic alters Boolean connectives.',
            refutation:
              'Normal modal logics (`K` through `S5`, Priest Ch. 2–3) preserve classical truth-functional semantics for `¬, ∧, ∨, ⊃, ≡` at every world.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Evaluating Formulas in a Concrete Kripke Model',
        sourceAnchor: 'Priest (2001), Ch. 2',
        stem: 'Consider the Kripke interpretation `M = ⟨W, R, ν⟩` with `W = {w₀, w₁, w₂}`, `R = {(w₀, w₁), (w₁, w₂)}`, and valuation `ν_{w₀}(P) = 0`, `ν_{w₁}(P) = 1`, `ν_{w₂}(P) = 0`. Which statement holds at world `w₀`?',
        stemHi: 'Kripke मॉडल `M = ⟨W, R, ν⟩` में `W = {w₀, w₁, w₂}`, `R = {(w₀, w₁), (w₁, w₂)}`, और `ν_{w₀}(P) = 0`, `ν_{w₁}(P) = 1`, `ν_{w₂}(P) = 0` है। दुनिया `w₀` पर कौन-सा कथन सच है?',
        options: [
          '`□P` is false at `w₀`, and `□□P` is true at `w₀`.',
          '`□P` is true at `w₀`, and `□◇P` is true at `w₀`.',
          '`□P` is true at `w₀`, while `P`, `□□P`, and `□◇P` are all false at `w₀`.',
          '`◇P` is false at `w₀`, and `◇◇~P` is false at `w₀`.',
        ],
        optionsHi: [
          '`w₀` पर `□P` झूठा है और `□□P` सच है',
          '`w₀` पर `□P` सच है और `□◇P` भी सच है',
          '`w₀` पर `□P` सच है, जबकि `P`, `□□P` और `□◇P` तीनों झूठे हैं',
          '`w₀` पर `◇P` झूठा है और `◇◇~P` भी झूठा है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Only `w₁` is accessible from `w₀`, and `ν_{w₁}(P) = 1`, so `□P` is **true** at `w₀`. However, `ν_{w₀}(P) = 0`; at `w₁`, only `w₂` is accessible and `ν_{w₂}(P) = 0`, making both `□P` and `◇P` **false** at `w₁`—hence both `□□P` and `□◇P` are **false** at `w₀`!',
        teachingTakeaway:
          'Check nested modal operators outside-in along exact directed `R`-edges: `□P` at `w₀` depends only on `w₁`, whereas `□□P` and `□◇P` at `w₀` step through `w₁` to `w₂`.',
        explanationHi:
          '`w₀` से केवल `w₁` दिखती है और वहां `P = 1` है, इसलिए `w₀` पर `□P` सच है। लेकिन `w₀` पर `P = 0` है, और `w₁` से केवल `w₂` दिखती है जहां `P = 0` है, जिससे `w₁` पर `□P` व `◇P` दोनों झूठे हो जाते हैं—इसलिए `w₀` पर `□□P` और `□◇P` दोनों झूठे निकलते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Reflexive Assumption Trap',
            whyTempting: 'Assumes `w₀` accesses itself because `P = 0` at `w₀`.',
            refutation:
              '`(w₀, w₀) ∉ R`, so `ν_{w₀}(P) = 0` does not falsify `□P` at `w₀`; meanwhile `w₂` (`P = 0`) falsifies `□□P` at `w₀`.',
          },
          1: {
            trapName: 'Transitive Shortcut Error',
            whyTempting: 'Reads `◇P` at `w₁` backward or treats `w₁` as seeing itself.',
            refutation:
              '`w₁` accesses ONLY `w₂`, where `P = 0`, so `◇P` is false at `w₁`, making `□◇P` false at `w₀`.',
          },
          3: {
            trapName: 'Negation & Reachability Flip',
            whyTempting: 'Confuses `w₀`’s own value `P = 0` with `w₁` and misreads the 2-step path to `w₂`.',
            refutation:
              '`w₀ R w₁` with `P = 1` makes `◇P` true at `w₀`, and `w₀ R w₁ R w₂` with `~P = 1` at `w₂` makes `◇◇~P` true at `w₀`.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Priest’s Modal Tableau Rules and Branch Closure',
        sourceAnchor: 'Priest (2001), Ch. 2',
        stem: 'Consider Assertion [A] and Reason [R] regarding Priest’s tableaux for `K`: **[A]** In expanding `◇A, i`, the tableau rule must introduce a brand-new world index `j` rather than reusing an existing world already on the branch. **[R]** Because `◇A, i` asserts only that *some* `i`-accessible world satisfies `A`, reusing an existing world `k` constrained by other formulas could artificially force a false contradiction and mark an invalid argument valid.',
        stemHi: '`K` के लिए Priest के modal tableaux पर Assertion [A] और Reason [R] देखें: **[A]** `◇A, i` को खोलते समय नियम के तहत शाखा पर मौजूद किसी पुरानी दुनिया के बजाय एक बिल्कुल नई दुनिया `j` बनानी चाहिए। **[R]** क्योंकि `◇A, i` केवल इतना बताता है कि `i` से दिखने वाली *कोई* दुनिया `A` रखती है; पुरानी दुनिया `k` लेने पर दूसरे सूत्रों से टकराकर झूठा विरोधाभास बन सकता है और गलत argument भी valid दिख सकता है।',
        options: [
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] सही है, पर [R] गलत है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, पर [R] सही है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Just like Existential Instantiation (`EI`) in predicate logic, `◇A, i` guarantees an `R`-witness for `A` without identifying it with previously named worlds. Reusing an existing world `k` (e.g., where `¬A, k` sits) would falsely close the branch and destroy soundness of the tableau!',
        teachingTakeaway:
          'Modal `(◇)` mirrors predicate `EI` (must pick a fresh world `j`), while `(□)` mirrors predicate `UI` (instantiates across every accessible `i r j`).',
        explanationHi:
          'जैसे predicate logic में `EI` हमेशा नया नाम चुनता है, वैसे ही modal tableau में `(◇)` हमेशा एक नया world index `j` बनाता है ताकि बिना ज़रूरत पुराने प्रतिबंधित worlds से टकराकर कोई open शाखा गलती से बंद न हो जाए।',
        distractorAnalysis: {
          0: {
            trapName: 'Arbitrary Naming Confusion',
            whyTempting: 'Forgets why soundness fails without fresh world generation.',
            refutation:
              'If you test `◇P, ◇~P ⊢ ◇(P · ~P)` and reuse the same world `1` for both `◇P, 0` and `◇~P, 0`, you would falsely prove the invalid argument valid!',
          },
          2: {
            trapName: 'Rule-vs-Rationale Split',
            whyTempting: 'Misses that soundness of existential instantiation directly drives the freshness requirement.',
            refutation:
              '[R] precisely explains why [A] is mandatory for tableau soundness.',
          },
          3: {
            trapName: 'Efficiency Shortcut Trap',
            whyTempting: 'Thinks reusing existing worlds keeps trees smaller harmlessly.',
            refutation:
              'Reusing worlds breaks soundness (making invalid arguments like `(◇P · ◇~P) ⊃ ◇(P · ~P)` wrongly close).',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Frame Conditions and Normal Modal Systems (D, T, B, S4, S5)',
        sourceAnchor: 'Priest (2001), Ch. 3',
        stem: 'Consider three claims about normal modal logics in Priest (Ch. 3): **(I)** Reflexivity (`ρ`) + Symmetry (`σ`) yields system `B`, which validates `A ⊃ □◇A` but does NOT validate `□A ⊃ □□A`; **(II)** Reflexivity (`ρ`) + Transitivity (`τ`) yields `S4`, which validates `□A ⊃ □□A` and `A ⊃ □◇A`; **(III)** Seriality (`η`: `∀w ∃w′ wRw′`) validates `□A ⊃ ◇A` (`D`). Which statements are true?',
        stemHi: 'Priest (Ch. 3) की सामान्य modal logics के बारे में तीन दावे देखें: **(I)** Reflexivity (`ρ`) + Symmetry (`σ`) से system `B` बनता है, जो `A ⊃ □◇A` को मानता है पर `□A ⊃ □□A` को नहीं; **(II)** Reflexivity (`ρ`) + Transitivity (`τ`) से `S4` बनता है, जो `□A ⊃ □□A` और `A ⊃ □◇A` दोनों को मानता है; **(III)** Seriality (`η`) Axiom `D` (`□A ⊃ ◇A`) को वैध बनाती है। कौन-से कथन सही हैं?',
        options: [
          'Only (I)',
          'Only (II) and (III)',
          '(I), (II), and (III)',
          'Only (I) and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II) और (III) सभी',
          'केवल (I) और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) is true: `B` (`Kρσ`) validates `A ⊃ □◇A`, yet non-transitive symmetric frames falsify `□A ⊃ □□A`. (III) is true: seriality ensures every world accesses at least one world, validating `□A ⊃ ◇A`. (II) is **false**: `S4` (`Kρτ`) validates `□A ⊃ □□A`, NOT `B` (`A ⊃ □◇A`), because `S4` lacks symmetry (e.g., `w₀ R w₁` with `P = 1` at `w₀` and `P = 0` at `w₁` where `w₁` only sees `w₁` falsifies `P ⊃ □◇P` at `w₀`)!',
        teachingTakeaway:
          'Remember: `S4` (`ρ+τ`) and `B` (`ρ+σ`) are independent extensions of `T`—neither contains the other; only combining all three (`ρ+σ+τ`) gives `S5`.',
        explanationHi:
          '(I) और (III) पूरी तरह सही हैं। (II) गलत है क्योंकि `S4` (`Kρτ`) में `A ⊃ □◇A` वैध नहीं होता (उसके लिए symmetry `σ` चाहिए)—`S4` और `B` दोनों `T` के दो अलग-अलग विस्तार हैं, और इन तीनों (`ρ+σ+τ`) को मिलाने पर ही `S5` बनता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Seriality Neglect',
            whyTempting: 'Overlooks `D` (`η`) when focusing solely on `T, S4, S5`.',
            refutation:
              'Priest Ch. 3 explicitly introduces seriality (`η`) and `D` (`□A ⊃ ◇A`) as the foundation for deontic logic.',
          },
          1: {
            trapName: 'S4–S5 Collapse Trap',
            whyTempting: 'Assumes `S4` already includes `B` (`A ⊃ □◇A`) just below `S5`.',
            refutation:
              'In `S4`, once you step forward from `w₀` to `w₁` where `~P` reigns irreversibly, `◇P` fails at `w₁`, falsifying `P ⊃ □◇P` at `w₀`.',
          },
          2: {
            trapName: 'Linear Hierarchy Illusion',
            whyTempting: 'Visualizes `K → D → T → B → S4 → S5` as one straight line.',
            refutation:
              '`B` and `S4` sit on parallel branches between `T` and `S5`, so `S4` does NOT validate `B`.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Non-Alethic Modalities: Deontic vs. Epistemic Logic',
        sourceAnchor: 'Priest (2001), Ch. 2–3',
        stem: 'Why does standard **Deontic Logic** (`O` = "it is obligatory that", `P` = "it is permitted that") drop Axiom `T` (`□A ⊃ A`) in favor of Axiom `D` (`□A ⊃ ◇A`), whereas **Epistemic Logic** (`K_a` = "agent `a` knows that") retains `T`?',
        stemHi: 'मानक **Deontic Logic** (`O` = ‘यह अनिवार्य कर्तव्य है’, `P` = ‘यह अनुमति है’) Axiom `T` (`□A ⊃ A`) छोड़कर Axiom `D` (`□A ⊃ ◇A`) क्यों अपनाती है, जबकि **Epistemic Logic** (`K_a` = ‘कर्ता `a` जानता है कि’) `T` को बनाए रखती है?',
        options: [
          'Human beings routinely fail to do what they ought to do (so `OA` does not entail `A`), yet consistent moral obligations require that what is obligatory is at least permissible (`OA ⊃ PA`); by contrast, knowledge is factive (`K_a A` entails `A` is true).',
          'Deontic logic evaluates only impossible worlds where contradictions are permitted, whereas epistemic logic requires `S5` symmetry.',
          'Because `OA ⊃ PA` implies `OA ⊃ A` once accessibility is serial.',
          'Because epistemic logic drops Distribution `K` while deontic logic retains `T` under a different name.',
        ],
        optionsHi: [
          'इंसान अक्सर अपने कर्तव्य निभाने में चूक जाते हैं (इसलिए `OA` से `A` सच होना नहीं निकलता), पर नैतिक नियमों की संगति के लिए जो अनिवार्य है उसकी अनुमति तो होनी ही चाहिए (`OA ⊃ PA`); जबकि ज्ञान तथ्यपरक होता है (जो जाना गया वह सच होगा ही)',
          'Deontic logic केवल असंभव दुनियाओं को देखती है जहां विरोधाभास भी मान्य होते हैं',
          'क्योंकि serial होने पर `OA ⊃ PA` से अपने आप `OA ⊃ A` निकल आता है',
          'क्योंकि epistemic logic Distribution `K` को छोड़ देती है जबकि deontic logic `T` को दूसरे नाम से रखती है',
        ],
        correctIndex: 0,
        correctExplanation:
          'If `□` reads *"it is obligatory that"*, then `□A ⊃ A` would falsely assert that whatever ought to happen actually happens! Rejecting reflexivity (`ρ`) in favor of seriality (`η`) validates `D: OA ⊃ PA` (*"ought implies permissible / no conflicting duties"*). Meanwhile, *"a knows `p`"* implies `p` is actually true (factivity), validating `T: K_a p ⊃ p`.',
        teachingTakeaway:
          'Match accessibility geometry to philosophical meaning: Knowledge (`K_a`) requires `T` (`ρ`); Obligation (`O`) rejects `T` and takes `D` (`η`).',
        explanationHi:
          'अगर कर्तव्य (`O`) में `T` रख दें तो मतलब होगा कि जो होना चाहिए वह असल में होता ही है, जो साफ गलत है—इसलिए वहां `ρ` हटाकर seriality (`η`) से `D: OA ⊃ PA` रखा जाता है। इसके उलट किसी बात को ‘जानने’ (`K_a`) का मतलब ही है कि वह बात सच है, इसलिए epistemic logic में `T` ज़रूरी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Non-Normal / S5 Overstatement',
            whyTempting: 'Mixes paraconsistent deontic dilemmas with standard normal deontic logic `KD`.',
            refutation:
              'Standard deontic logic `KD` operates over normal possible worlds, and epistemic logic strongly debates `4` and `5` (`S5` is rejected by externalists/fallibilists).',
          },
          2: {
            trapName: 'Seriality–Reflexivity Confusion',
            whyTempting: 'Conflates "some ideal world exists" with "this world is ideal".',
            refutation:
              'Seriality (`η`: `∃w′ wRw′`) guarantees a morally ideal accessible world `w′`, NOT that our imperfect actual world `w` is itself morally ideal (`wRw` fails)!',
          },
          3: {
            trapName: 'Axiom Swap Error',
            whyTempting: 'Recalls logical omniscience critiques of `K` in epistemic logic.',
            refutation:
              'Classical Hintikka-style epistemic logic in Priest Ch. 2–3 is a normal modal logic satisfying `K` and `T`, whereas deontic logic explicitly drops `T`.',
          },
        },
      },
      {
        id: 'u3_q6',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Ontological Status of Possible Worlds: Lewis vs. Actualist Ersatzism',
        sourceAnchor: 'Priest (2001), Ch. 2; Melia (2014), Modality',
        stem: 'What is the core philosophical trade-off dividing David Lewis’s **Concrete Modal Realism** from **Actualist Ersatzism** (e.g., Plantinga, Adams, Stalnaker) in interpreting possible-world semantics?',
        stemHi: 'संभव दुनियाओं की व्याख्या में David Lewis के **Concrete Modal Realism** और **Actualist Ersatzism** (Plantinga, Adams, Stalnaker) के बीच मुख्य दार्शनिक लेन-देन क्या है?',
        options: [
          'Lewis treats possible worlds as linguistic descriptions inside our brains, whereas Ersatzism treats them as physical parallel universes connected by wormholes.',
          'Both theories eliminate primitive modality equally, differing only over whether `S4` or `S5` holds.',
          'Lewis accepts an extravagant concrete ontology of causally isolated universes (treating "actual" as an indexical) in order to reduce modality non-circularly to quantification over worlds, whereas Ersatzism preserves a single concrete actual world at the cost of presupposing primitive modal notions like "consistency" or "possibility".',
          'Lewis restricts quantification exclusively to actual entities, whereas Ersatzism endorses Meinongian non-existent objects.',
        ],
        optionsHi: [
          'Lewis संभावित दुनियाओं को दिमाग के भीतर के वाक्य मानते हैं, जबकि Ersatzism उन्हें wormholes से जुड़े समानांतर भौतिक ब्रह्मांड मानता है',
          'दोनों सिद्धांत समान रूप से आदिम modality को खत्म कर देते हैं, फर्क बस `S4` और `S5` का है',
          'Lewis बिना किसी चक्रीय व्याख्या के modality को पूरी तरह घटाने के लिए अनगिनत असली भौतिक दुनियाओं की भारी-भरकम सत्ता स्वीकार करते हैं (जहां ‘actual’ सिर्फ ‘यहां’ जैसा एक indexical है), जबकि Ersatzism सिर्फ एक असली दुनिया बचाकर रखता है पर ‘संभावना’ या ‘संगति’ जैसी आदिम modal अवधारणाओं पर निर्भर रहता है',
          'Lewis केवल वास्तविक वस्तुओं तक सीमित रहते हैं जबकि Ersatzism गैर-मौजूद Meinongian वस्तुओं को मानता है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Lewis pays a massive ontological price—claiming infinitely many concrete spatiotemporal universes are just as real as ours, with `"actual"` acting like `"here"`—precisely to **eliminate primitive modality** (`◇P` reduces to `∃w P-at-w`). Actualist Ersatzers keep one concrete world and construct worlds out of abstract propositions or states of affairs, but defining a world as *"maximally consistent"* leaves primitive possibility unanalyzed.',
        teachingTakeaway:
          'Ontology vs. Ideology trade-off: Lewis buys ideological reduction (no primitive modality) with concrete pluriverse ontology; Ersatzism saves ontology by keeping primitive modal consistency.',
        explanationHi:
          'यह प्रसिद्ध ontology बनाम ideology का सौदा है: Lewis आदिम modal शब्दों को खत्म करने की कीमत अनगिनत ठोस समानांतर ब्रह्मांड मानकर चुकाते हैं, जबकि Ersatzism दुनियाओं को वास्तविक दुनिया के अंदर के अमूर्त विवरण या गुण मानकर सत्ता तो बचा लेता है पर ‘संगत होना’ जैसी आदिम modal समझ नहीं हटा पाता।',
        distractorAnalysis: {
          0: {
            trapName: 'Total Position Inversion',
            whyTempting: 'Flips the names "Realism" and "Ersatzism".',
            refutation:
              'Lewis’s *Realism* posits concrete isolated universes (never wormhole-connected!); *Ersatzism* builds abstract surrogates (propositions/sentences) inside our actual world.',
          },
          1: {
            trapName: 'Circularity Blindspot',
            whyTempting: 'Assumes set-theoretic maximal consistent sets eliminate modality just as well as concrete worlds.',
            refutation:
              '"Consistent" itself means *"could all be true together"*—a primitive modal concept!',
          },
          3: {
            trapName: 'Actualism Misattribution',
            whyTempting: 'Misreads Lewis’s "indexical actual" as actualism.',
            refutation:
              'Actualists (Ersatzers) hold that everything that exists is actual; Lewis specifically rejects actualism as chauvinistic, while Ersatzers reject Meinongian non-existent objects via abstract *existing* propositions.',
          },
        },
      },
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Grice’s Four Maxims and Flouting in "Logic and Conversation"',
        sourceAnchor: 'Grice (1989), Studies in the Way of Words, pp. 26–37',
        stem: 'In Grice’s *"Logic and Conversation"*, a referee writes a philosophy fellowship recommendation consisting solely of: *"Dear Sir, Mr. X’s command of English is excellent, and his attendance at tutorials has been regular. Yours, etc."* Which Gricean mechanism best explains why this conveys that Mr. X is weak at philosophy?',
        stemHi: 'Grice के *“Logic and Conversation”* में एक प्रोफेसर दर्शनशास्त्र की फेलोशिप के लिए सिफारिश पत्र में बस इतना लिखता है: *“प्रिय महोदय, श्री X की अंग्रेजी बहुत अच्छी है और वे ट्यूटोरियल में नियमित आते रहे हैं। भवदीय।”* कौन-सा Gricean तरीका बताता है कि इससे यह संदेश निकलता है कि श्री X दर्शनशास्त्र में कमजोर हैं?',
        options: [
          'Quiet violation of the Maxim of Quality (saying something known to be false).',
          'Conventional implicature encoded in the lexical meaning of *"and"*.',
          'Flouting the Maxim of Manner (being obscure and unorderly).',
          'Flouting the Maxim of Quantity (giving manifestly less information than required for a philosophy evaluation, while remaining cooperative).',
        ],
        optionsHi: [
          'Maxim of Quality का चुपचाप उल्लंघन (जानबूझकर झूठ बोलना)',
          '‘and’ शब्द के शाब्दिक अर्थ में जुड़ा Conventional implicature',
          'Maxim of Manner को खुलेआम तोड़ना (अस्पष्ट और बेतरतीब लिखना)',
          'Maxim of Quantity को खुलेआम तोड़ना (*flouting*—सहयोगी दिखते हुए भी दर्शनशास्त्र के मूल्यांकन के हिसाब से बहुत कम जानकारी देना)',
        ],
        correctIndex: 3,
        correctExplanation:
          'This is Grice’s own canonical example (1989, p. 33)! The referee cannot be opting out, is not violating Quality (assuming the praise is true), and clearly knows more about Mr. X’s philosophical ability. By blatantly giving **far less information than required** (flouting the first Maxim of Quantity), the referee signals a reluctance to state negative facts—implicating *"Mr. X is no good at philosophy"*.',
        teachingTakeaway:
          'Recognize Grice’s classic flouting signatures: tautologies ("War is war") and faint-praise references flout Quantity; irony/metaphor flout Quality; abrupt topic shifts flout Relation.',
        explanationHi:
          'यह Grice (1989, p. 33) का अपना क्लासिक उदाहरण है: सिफारिश करने वाला झूठ नहीं बोल रहा और सहयोग भी दिखा रहा है, पर दर्शनशास्त्र की काबिलियत पर जानबूझकर ज़रूरत से बहुत कम लिखकर (*flouting Quantity*) सुनने वाले को यह इशारा दे देता है कि उम्मीदवार इस विषय में कमजोर है।',
        distractorAnalysis: {
          0: {
            trapName: 'Violation vs. Flouting Confusion',
            whyTempting: 'Thinks damning with faint praise is deceptive like lying.',
            refutation:
              'What the referee literally writes is true (obeying Quality); the negative verdict comes from *omitting* expected philosophical evaluation—a blatant flout of Quantity.',
          },
          1: {
            trapName: 'Conventional–Conversational Swap',
            whyTempting: 'Sees the word "and" joining two clauses.',
            refutation:
              '"And" carries no conventional anti-philosophy implicature; the same letter with "moreover" or two separate sentences generates the exact same Quantity implicature.',
          },
          2: {
            trapName: 'Maxim Misattribution',
            whyTempting: 'Calls indirect hints "obscure".',
            refutation:
              'The prose is crystal clear, brief, and orderly (obeying Manner); what is missing is the **amount** of relevant philosophical information required (Quantity).',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Diagnostic Tests: Conversational Implicature vs. Conventional Implicature vs. Entailment',
        sourceAnchor: 'Grice (1989), pp. 25, 39–40',
        stem: 'Which diagnostic profile uniquely distinguishes a **generalized conversational implicature** (such as *"Some students passed"* +> *"Not all students passed"*) from a **conventional implicature** (such as *"She is poor **but** honest"* +> *"There is a contrast between poverty and honesty"*)?',
        stemHi: '**Generalized conversational implicature** (जैसे *“कुछ छात्र पास हुए”* +> *“सभी पास नहीं हुए”*) को **conventional implicature** (जैसे *“वह गरीब **लेकिन** ईमानदार है”* +> *“गरीबी और ईमानदारी में विरोधाभास है”*) से कौन-सा लक्षण अलग करता है?',
        options: [
          'Conversational implicatures are non-cancellable and detachable, whereas conventional implicatures are cancellable.',
          'Conversational implicatures are cancellable without logical contradiction and generally non-detachable, whereas conventional implicatures depend on specific lexical choices (detachable) and cannot be cancelled cleanly.',
          'Conversational implicatures alter the literal truth value of what is said, whereas conventional implicatures leave truth conditions unaffected.',
          'Only conventional implicatures can be calculated from the Cooperative Principle and conversational maxims.',
        ],
        optionsHi: [
          'Conversational implicatures रद्द नहीं हो सकते और शब्द बदलने पर हट जाते हैं, जबकि conventional रद्द हो जाते हैं',
          'Conversational implicatures बिना तार्किक विरोधाभास के रद्द हो सकते हैं (*cancellable*) और आम तौर पर शब्द बदलने से नहीं हटते (*non-detachable*), जबकि conventional implicatures खास शब्द (‘but’) पर टिके रहते हैं (*detachable*) और उन्हें आसानी से रद्द नहीं किया जा सकता',
          'Conversational implicatures कहे गए वाक्य का सच-झूठ बदल देते हैं जबकि conventional नहीं बदलते',
          'केवल conventional implicatures को ही Cooperative Principle से निकाला जा सकता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'In Grice (1989, pp. 39–40): (1) You can smoothly cancel *"Some students passed—in fact, all of them did"* without self-contradiction (**cancellable**), whereas *"She is poor but honest, though I imply no contrast"* sounds pragmatically incoherent; (2) Replacing *"but"* with *"and"* removes the contrast (**detachable**), whereas replacing *"some"* with *"a few"* or *"at least some"* preserves the scalar implicature (**non-detachable**).',
        teachingTakeaway:
          'Three-way test: Entailment = non-cancellable + truth-conditional; Conventional implicature = detachable + non-cancellable + non-truth-conditional; Conversational implicature = cancellable + calculable + (non-Manner) non-detachable.',
        explanationHi:
          'Grice (1989, pp. 39–40) में मुख्य कसौटी *cancellability* और *detachability* है: ‘कुछ छात्र पास हुए, असल में सभी हुए’ आसानी से कहा जा सकता है, पर ‘वह गरीब लेकिन ईमानदार है, हालांकि दोनों में कोई फर्क नहीं है’ कहना बेतुका लगता है और ‘but’ की जगह ‘and’ लगाते ही विरोध का भाव गायब हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Polarity Inversion',
            whyTempting: 'Mixes up the exact technical prefixes "non-cancellable" and "detachable".',
            refutation:
              'Conversational implicatures MUST be cancellable (`Some, indeed all`) and non-detachable (`say it differently, implicature remains`); conventional implicatures are the exact opposite.',
          },
          2: {
            trapName: 'Truth-Conditional Contamination',
            whyTempting: 'Thinks "Not all passed" makes "Some passed" false if all passed.',
            refutation:
              'Grice insists NEITHER conversational nor conventional implicature changes literal truth conditions of what is said: if all passed, *"Some passed"* remains literally TRUE!',
          },
          3: {
            trapName: 'Calculability Misassignment',
            whyTempting: 'Forgets what "conventional" means in Grice.',
            refutation:
              'Conventional implicatures arise from arbitrary word conventions (*but, therefore*), NOT maxims; **calculability** from the Cooperative Principle is the hallmark of *conversational* implicature!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Restricted Quantification and Non-First-Orderizable Determiners',
        sourceAnchor: 'Borg & Lepore (2001), "Symbolic Logic and Natural Language"',
        stem: 'Assess the following three claims from Borg & Lepore (2001) on natural-language quantifiers: **(I)** Unary first-order quantifiers (`∀x, ∃x`) force English determiners into asymmetric Boolean patterns (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`) that fail to capture the uniform binary constituency `[Det N] [VP]`; **(II)** The proportional determiner *"Most `F`s are `G`s"* can be translated into pure first-order predicate logic by combining `∀x` and `∃x`; **(III)** Everyday quantifier claims like *"Every student is seated"* rely on contextual domain restriction rather than ranging over the entire universe.',
        stemHi: 'प्राकृतिक भाषा के quantifiers पर Borg & Lepore (2001) के इन तीन दावों की जांच करें: **(I)** एकल first-order quantifiers (`∀x, ∃x`) अंग्रेजी determiners को अलग-अलग रूपों (`∀x (Fx ⊃ Gx)` बनाम `∃x (Fx · Gx)`) में तोड़ देते हैं और एक जैसी `[Det N] [VP]` संरचना नहीं पकड़ पाते; **(II)** ‘Most `F`s are `G`s’ को केवल `∀x` और `∃x` मिलाकर शुद्ध first-order predicate logic में लिखा जा सकता है; **(III)** ‘Every student is seated’ जैसे रोज़मर्रा के वाक्य पूरे ब्रह्मांड के बजाय संदर्भ से सीमित दायरे (*contextual domain restriction*) पर चलते हैं। कौन-से सही हैं?',
        options: [
          'Only (I) and (III)',
          'Only (I) and (II)',
          'Only (II) and (III)',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (III)',
          'केवल (I) और (II)',
          'केवल (II) और (III)',
          '(I), (II) और (III) सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          '(I) and (III) directly summarize Borg & Lepore’s core critique of standard FOL translation: English groups determiners with a noun-phrase restrictor (`[Q x : Fx] Gx`) and narrows domains contextually. Statement (II) is **false**: Barwise & Cooper / Mostowski proved that *"Most `F` are `G`"* (`card(F ∩ G) > card(F − G)`) is **provably non-first-orderizable**—no combination of `∀`, `∃`, and truth-functional connectives can express it!',
        teachingTakeaway:
          'Standard FOL cannot express proportional quantifiers ("most", "more than half") and obscures binary NP-VP structure plus contextual domain restriction.',
        explanationHi:
          '(I) और (III) सीधे Borg & Lepore की FOL आलोचना का सार हैं। कथन (II) गलत है क्योंकि Barwise & Cooper के प्रमाण के अनुसार ‘most’ (आधे से ज़्यादा) जैसे आनुपातिक determiners को शुद्ध first-order logic के सीमित `∀` और `∃` सूत्रों से व्यक्त ही नहीं किया जा सकता।',
        distractorAnalysis: {
          1: {
            trapName: 'First-Order Expressivity Myth',
            whyTempting: 'Assumes clever nested combinations of `∀` and `∃` can express almost any English quantifier.',
            refutation:
              'Compactness and Löwenheim–Skolem theorems (Barwise & Cooper 1981; Borg & Lepore 2001) prove `"most"` cannot be defined in pure first-order logic.',
          },
          2: {
            trapName: 'Syntax Blindspot',
            whyTempting: 'Treats `∀x (Fx ⊃ Gx)` and `∃x (Fx · Gx)` as fully faithful to English grammar.',
            refutation:
              'Unlike restricted `[∀x: Fx] Gx` and `[∃x: Fx] Gx`, unrestricted FOL switches connectives (`⊃` vs `·`) arbitrarily and disconnects `[Every F]` as a unified syntactic constituent.',
          },
          3: {
            trapName: 'Blanket Endorsement Trap',
            whyTempting: 'All three look like textbook observations unless (II) is checked carefully.',
            refutation:
              '(II) is explicitly refuted in Borg & Lepore (2001) using the non-first-orderizability of `"most"`.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Russell’s Theory of Descriptions & Scope Ambiguity',
        sourceAnchor: 'Borg & Lepore (2001), § Names and Descriptions; Russell (1905)',
        stem: 'Under Bertrand Russell’s Theory of Descriptions, how do the **primary occurrence** (wide scope) and **secondary occurrence** (narrow scope) readings of *"The present King of France (`K`) is not bald (`B`)"* differ in logical form and truth value?',
        stemHi: 'Bertrand Russell के Theory of Descriptions में *“फ्रांस का वर्तमान राजा (`K`) गंजा नहीं है (`B`)”* वाक्य के **primary occurrence** (wide scope) और **secondary occurrence** (narrow scope) पाठों में तार्किक रूप और सत्य-मूल्य का क्या फर्क है?',
        options: [
          'Primary: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (False); Secondary: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (True).',
          'Both primary and secondary readings evaluate to a truth-value gap (neither true nor false) because the presupposition fails.',
          'Primary: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (False); Secondary: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (True).',
          'Primary: `∃x (Kx · ~Bx)` (False); Secondary: `∀x (Kx ⊃ ~Bx)` (True).',
        ],
        optionsHi: [
          'Primary (मुख्य दायरा): `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (False); Secondary (गौण दायरा): `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (True)',
          'दोनों ही पाठ न सच होते हैं न झूठ (truth-value gap) क्योंकि पूर्वधारणा फेल हो जाती है',
          'Primary (मुख्य दायरा): `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (False); Secondary (गौण दायरा): `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (True)',
          'Primary (मुख्य दायरा): `∃x (Kx · ~Bx)` (False); Secondary (गौण दायरा): `∀x (Kx ⊃ ~Bx)` (True)',
        ],
        correctIndex: 2,
        correctExplanation:
          'In Russell’s analysis, **primary occurrence** puts the definite description widest (`∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)`), asserting there *exists* a unique King of France who is non-bald—which is **FALSE**. **Secondary occurrence** puts negation widest (`~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)`), denying that there is a unique King of France who is bald—which is **TRUE** and saves the Law of Excluded Middle!',
        teachingTakeaway:
          'Wide scope (`∃x ... ~Bx`) puts `~` inside predication (false when empty); narrow scope (`~∃x ... Bx`) puts `~` outside the entire existential claim (true when empty).',
        explanationHi:
          'Russell में **primary occurrence** में ‘राजा’ वाला अस्तित्व-दावा सबसे बाहर रहता है (`∃x ... · ~Bx`), जो दावा करता है कि ऐसा एक राजा मौजूद है जो गंजा नहीं है—जो **False** है। **Secondary occurrence** में निषेध `~` सबसे बाहर आता है (`~∃x ... · Bx`), जिसका मतलब है कि ‘ऐसा कोई गंजा राजा मौजूद नहीं है’—जो **True** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Primary–Secondary Label Swap',
            whyTempting: 'Gets both formulas right but swaps which is primary vs secondary and flips truth values.',
            refutation:
              '"Primary occurrence" means the description has *widest* scope (`∃x` outermost); with no King of France, `∃x ... ~Bx` is FALSE and `~∃x ... Bx` is TRUE.',
          },
          1: {
            trapName: 'Strawson-for-Russell Confusion',
            whyTempting: 'Substitutes Strawson’s 1950 presupposition theory for Russell’s 1905 quantificational analysis.',
            refutation:
              'Strawson proposed truth-value gaps *against* Russell; Russell preserves classical bivalence (`True`/`False`) precisely via the primary/secondary scope split!',
          },
          3: {
            trapName: 'Dropped Uniqueness & Existential Collapse',
            whyTempting: 'Drops the `∀y (Ky ⊃ y = x)` clause.',
            refutation:
              '`∃x (Kx · ~Bx)` translates *"A King of France is not bald"* (indefinite), and `∀x (Kx ⊃ ~Bx)` omits both existence and uniqueness.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Kripke’s Modal & Semantic Refutation of Descriptivism',
        sourceAnchor: 'Borg & Lepore (2001), § Names & Descriptions',
        stem: 'Consider Assertion [A] and Reason [R]: **[A]** According to Kripke (as surveyed by Borg & Lepore 2001), the proper name `"Aristotle"` cannot be synonymous with the definite description `"the teacher of Alexander the Great"`. **[R]** Because `"Aristotle"` is a rigid designator picking out the same individual across counterfactual worlds whereas `"the teacher of Alexander the Great"` is non-rigid, `"Aristotle might not have been the teacher of Alexander"` is true while `"Aristotle might not have been Aristotle"` is false.',
        stemHi: 'Assertion [A] और Reason [R] को देखें: **[A]** Kripke (Borg & Lepore 2001) के अनुसार व्यक्तिवाचक नाम ‘Aristotle’ का अर्थ ‘सिकंदर महान का गुरु’ जैसे निश्चित विवरण के समान नहीं हो सकता। **[R]** क्योंकि ‘Aristotle’ एक rigid designator है जो हर संभावित दुनिया में उसी व्यक्ति को दिखाता है जबकि ‘सिकंदर का गुरु’ non-rigid है, इसलिए ‘Aristotle शायद सिकंदर का गुरु न बनता’ सच है जबकि ‘Aristotle शायद Aristotle न होता’ झूठा है।',
        options: [
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, पर [R] गलत है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, पर [R] सही है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
        ],
        correctIndex: 3,
        correctExplanation:
          'This is Kripke’s Modal Argument against Frege–Russell descriptivism: if `"Aristotle"` meant `"the teacher of Alexander"`, then substituting synonyms inside the modal sentence `"Aristotle might not have been Aristotle"` (`◇~(a = a)`, false) would yield `"Aristotle might not have been the teacher of Alexander"` (`◇~(a = ιx Tx)`, intuitively true!). Their divergent modal profiles refute synonymy.',
        teachingTakeaway:
          'Rigid designators preserve reference across counterfactual worlds (`□(a = a)`); contingent descriptions vary across worlds (`◇(a ≠ the F)`), refuting descriptivism by substitutivity.',
        explanationHi:
          'यह Frege–Russell के descriptivism के खिलाफ Kripke का मशहूर Modal Argument है: अगर दोनों पर्यायवाची होते, तो modal संदर्भ में एक की जगह दूसरा रखने से वाक्य का सच-झूठ नहीं बदलना चाहिए था—पर एक सच और दूसरा झूठा निकलता है, जिससे दोनों का समानार्थक होना खारिज हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Rigidification Overreach',
            whyTempting: 'Claims "Aristotle might not have been the teacher" is false if read as "actual teacher".',
            refutation:
              'Unrigidified `"the teacher of Alexander"` is plainly non-rigid (e.g., Isocrates could have taken the job), making [R] strictly true.',
          },
          1: {
            trapName: 'Causal vs. Modal Divorce',
            whyTempting: 'Thinks only the Gödel-Schmidt semantic argument proves [A].',
            refutation:
              'In *Naming and Necessity* and Borg & Lepore (2001), the modal rigidity divergence in [R] is literally Kripke’s primary modal proof of [A].',
          },
          2: {
            trapName: 'Descriptivist Inertia',
            whyTempting: 'Holds that `"Aristotle"` still means a cluster of famous deeds.',
            refutation:
              'Even a cluster like `"the philosopher born in Stagira who taught Alexander and wrote Metaphysics"` might not have been satisfied by Aristotle had he died in infancy—yet Aristotle would still have been Aristotle!',
          },
        },
      },
      {
        id: 'u4_q6',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Conservativity of Generalized Quantifiers & Rigidified Descriptions',
        sourceAnchor: 'Borg & Lepore (2001), § Quantifiers & § Names',
        stem: 'Which advanced semantic insight accurately bridges **generalized quantifier theory** and **post-Kripkean descriptivism** as analyzed in Unit 4?',
        stemHi: 'Unit 4 में **generalized quantifier theory** और **post-Kripkean descriptivism** को जोड़ने वाली कौन-सी बारीक दार्शनिक समझ सही है?',
        options: [
          'Every English determiner—including `"only"`—is conservative (`Q(A, B) ≡ Q(A, A ∩ B)`), and rigidified descriptions (`"the actual teacher of Alexander"`) succeed in refuting Kripke’s Gödel–Schmidt counterexample.',
          'Standard generalized determiners (`every, some, most`) obey conservativity (`Q(A, B) ≡ Q(A, A ∩ B)`), whereas `"only"` fails conservativity; similarly, rigidifying descriptions (`"the actual F"`) mimics names’ modal profile yet still fails Kripke’s semantic Gödel–Schmidt test because whoever satisfies `"actual F"` in fact may not be the name’s causal referent.',
          'Generalized quantifiers eliminate the need for possible worlds, and rigid designators must refer to necessarily existing mathematical entities.',
          'Conservativity means `"Most F are G"` reduces to `∀x (Fx ⊃ Gx)`, while causal descriptivism proves `"Hesperus = Phosphorus"` is analytic *a priori*.',
        ],
        optionsHi: [
          '‘only’ समेत हर अंग्रेजी determiner conservative होता है (`Q(A, B) ≡ Q(A, A ∩ B)`), और ‘the actual teacher of Alexander’ जैसे rigidified विवरण Kripke के Gödel–Schmidt उदाहरण को हरा देते हैं',
          'सामान्य determiners (`every, some, most`) conservativity नियम मानते हैं जबकि ‘only’ इसमें फेल हो जाता है; इसी तरह ‘the actual F’ जैसा rigidified विवरण नामों के modal व्यवहार की नकल तो कर लेता है पर Kripke की वास्तविक दुनिया वाली Gödel–Schmidt कसौटी पर फिर भी हार जाता है क्योंकि जो सच में ‘actual F’ हो वह ज़रूरी नहीं कि नाम का मूल कारण-संदर्भ हो',
          'Generalized quantifiers संभावित दुनियाओं की ज़रूरत खत्म कर देते हैं, और rigid designators केवल गणितीय वस्तुओं पर लागू होते हैं',
          'Conservativity का मतलब है कि ‘Most F are G’ घटकर `∀x (Fx ⊃ Gx)` बन जाता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Two sharp expert nuances combined cleanly: (1) Determiners like `every`, `some`, `no`, `most` satisfy conservativity (`"Every/Most dogs bark"` evaluates solely inside `dogs`, `A ∩ B`), whereas `"Only citizens vote"` (`Only(A, B)`) depends on *non*-`A` voters (`B ⊈ A`) and fails conservativity; (2) Inserting `"actual"` makes `"the actual prover of incompleteness"` rigid across counterfactual worlds, yet in the actual world where Schmidt secretly proved it, `"the actual prover"` still picks Schmidt instead of Gödel!',
        teachingTakeaway:
          'Conservativity separates true determiners (`every, most`) from focus particles (`only`); rigidifying (`"actual F"`) rescues modal behavior while still failing Kripke’s epistemic/semantic argument.',
        explanationHi:
          'यह दो उन्नत बारीकियों को जोड़ता है: (1) `every, some, most` केवल `A` और `A ∩ B` पर निर्भर करते हैं (conservative), जबकि ‘Only citizens vote’ में गैर-नागरिक भी जांचने पड़ते हैं; (2) ‘the actual prover’ जोड़ने से modal फर्क भले छुप जाए, पर अगर वास्तविक दुनिया में Schmidt ने प्रमेय सिद्ध की हो तो ‘Gödel’ फिर भी Gödel को ही बताएगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Double Expert Mirage',
            whyTempting: 'Sounds sophisticated, combining two real technical terms.',
            refutation:
              '`"Only"` notoriously violates conservativity (`Only(F, G)` requires inspecting non-`F` objects), and `"actual F"` fails Gödel–Schmidt when actual speakers hold a false belief.',
          },
          2: {
            trapName: 'Necessitism Conflation',
            whyTempting: 'Confuses "same individual in every world where it exists" with "exists in every world".',
            refutation:
              'Kripke explicitly denies that rigid designation entails necessary existence; moreover, generalized quantifiers operate inside intensional semantics rather than replacing modal logic.',
          },
          3: {
            trapName: 'Category Collapse',
            whyTempting: 'Mixes together reductionism and *a priori* analyticity.',
            refutation:
              '`"Most"` never reduces to `∀`, and `"Hesperus = Phosphorus"` is Kripke’s paradigm case of the **necessary *a posteriori***, NOT *a priori*!',
          },
        },
      },
    ],
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Matching: Propositional Translations & Truth-Table Relations',
        instruction:
          'Match each symbolic form or truth-table relation in Column A with its exact logical characterization in Column B.',
        instructionHi:
          'Column A के हर प्रतीकात्मक रूप या truth-table संबंध को Column B में उसकी सटीक तार्किक पहचान से मिलाएं।',
        columnAHeader: 'Form / Logical Concept',
        columnBHeader: 'Exact Semantic Meaning',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: '`~A · ~B`',
            right: 'Neither A nor B (joint denial, equivalent to `~(A ∨ B)`)',
            rationale:
              'By De Morgan’s equivalence, denying an inclusive disjunction `~(A ∨ B)` entails both `~A` and `~B` are true.',
            rationaleHi:
              'De Morgan के नियम से `~(A ∨ B)` यानी न A और न B का मतलब दोनों का झूठा होना (`~A · ~B`) होता है।',
          },
          {
            id: 'u1_m1_p2',
            left: '`~(A · B)`',
            right: 'Not both A and B (compatible with one conjunct being true)',
            rationale:
              'Equivalent to `~A ∨ ~B`; unlike `~A · ~B`, it remains true when `A` is true and `B` is false.',
            rationaleHi:
              '`~(A · B)` का मतलब `~A ∨ ~B` है—यानी दोनों एक साथ सच नहीं हैं, पर एक अकेला सच हो सकता है।',
          },
          {
            id: 'u1_m1_p3',
            left: '`A only if B`',
            right: 'Material conditional `A ⊃ B` (`A` sufficient, `B` necessary)',
            rationale:
              'In Hurley Ch. 6.1, `"only if"` introduces the necessary condition (consequent `B`), distinguishing it from `"A if B"` (`B ⊃ A`).',
            rationaleHi:
              'Hurley Ch. 6.1 में ‘`A` only if `B`’ में `B` आवश्यक शर्त (consequent) बनता है (`A ⊃ B`), जबकि ‘`A` if `B`’ का रूप `B ⊃ A` होता है।',
          },
          {
            id: 'u1_m1_p4',
            left: 'Contradictory statements',
            right: 'Opposite truth values on every row of the joint truth table',
            rationale:
              'Contradictories (`P` and `~P`) can neither be simultaneously true nor simultaneously false.',
            rationaleHi:
              'Contradictory कथनों (`P` और `~P`) का हर पंक्ति पर मान उल्टा होता है—न दोनों एक साथ सच न दोनों एक साथ झूठे।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Inconsistent statements',
            right: 'Never both true on any row, though both may be false',
            rationale:
              'Inconsistency (`P · Q` and `~P · Q`) forbids any joint `T` row while allowing joint `F` rows (contraries).',
            rationaleHi:
              'Inconsistent कथन (`P · Q` और `~P · Q`) कभी एक साथ सच नहीं हो सकते, भले एक साथ झूठे हो जाएं।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Matching: Natural Deduction Rules & Quantifier Constraints',
        instruction:
          'Match each proof mechanism in Column A with its exact operational constraint in Hurley (Chapters 7–8).',
        instructionHi:
          'Column A की हर proof तकनीक को Column B में Hurley (अध्याय 7–8) के उसके सटीक नियम और सीमा से मिलाएं।',
        columnAHeader: 'Deduction Rule / Strategy',
        columnBHeader: 'Permitted Scope & Restriction',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Rules of Implication (`MP, MT, HS, DS, Simp`)',
            right: 'Valid one-way inferences applicable solely to whole proof lines',
            rationale:
              'Applying `Simp` or `MP` inside a conditional’s antecedent or subformula is invalid in natural deduction.',
            rationaleHi:
              'Rules of Implication एकतरफा वैध तर्क हैं जिन्हें केवल पूरी पंक्ति पर ही लगाया जा सकता है, किसी subformula के अंदर नहीं।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Rules of Replacement (`DM, Impl, Trans, Exp`)',
            right: 'Two-way logical equivalences usable on whole lines or subformulas',
            rationale:
              'Because replaced expressions share identical truth tables, substituting them inside compound lines always preserves truth.',
            rationaleHi:
              'Rules of Replacement दोतरफा समतुल्यताएं हैं जिनकी सत्य-सारणी एक जैसी होने से इन्हें पंक्ति के अंदरूनी हिस्सों पर भी लगाया जा सकता है।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Existential Instantiation (`EI`)',
            right: 'Must introduce a fresh constant absent from all prior lines and conclusion',
            rationale:
              'Prevents illicitly identifying an arbitrary existential witness with an individual already named in the premises.',
            rationaleHi:
              '`EI` के लिए बिल्कुल नया नाम चुनना ज़रूरी है ताकि किसी अनजान सदस्य को पहले से ज्ञात व्यक्ति न मान लिया जाए।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Universal Generalization (`UG`)',
            right: 'Valid only on an arbitrary variable free of EI or open-assumption ties',
            rationale:
              'Blocks jumping from a specific constant (`Fa`) or an existential instantial parameter to a universal generalization (`∀x Fx`).',
            rationaleHi:
              '`UG` केवल ऐसे स्वतंत्र चर पर लागू होता है जो किसी खास नाम या `EI` से बंधा न हो, वरना एक उदाहरण से सबके लिए गलत निष्कर्ष निकल आएगा।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Conditional Proof (`CP`)',
            right: 'Discharges an indented assumption `A` and derived `C` as `A ⊃ C`',
            rationale:
              'Closes the hypothetical box `m–n` so inner lines cannot be cited outside while exporting the conditional guarantee.',
            rationaleHi:
              '`CP` मानी गई शर्त `A` से `C` निकालकर पूरे उप-बॉक्स को बंद करता है और बाहर `A ⊃ C` देता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Matching: Kripke Frame Constraints & Normal Modal Systems',
        instruction:
          'Match each accessibility relation property in Column A with its corresponding modal axiom and system in Priest (Chapter 3).',
        instructionHi:
          'Column A में दिए गए accessibility relation के गुण को Column B में Priest (अध्याय 3) के उसके सही modal axiom और system से मिलाएं।',
        columnAHeader: 'Accessibility Constraint (`R`)',
        columnBHeader: 'Validated Schema & Modal System',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Serial (`η`: `∀w ∃w′ wRw′`)',
            right: 'Schema `D`: `□A ⊃ ◇A` (Deontic system `KD`)',
            rationale:
              'Every world sees at least one ideal/possible world, preventing vacuous truth of `□A` when `◇A` is false.',
            rationaleHi:
              'Seriality (`η`) सुनिश्चित करती है कि हर दुनिया कम से कम एक दुनिया को देखे, जिससे `□A ⊃ ◇A` (Deontic `KD`) वैध होता है।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Reflexive (`ρ`: `∀w wRw`)',
            right: 'Schema `T`: `□A ⊃ A` (System `T` / Epistemic factivity)',
            rationale:
              'Since each world sees itself, whatever holds at all accessible worlds must hold at the world itself.',
            rationaleHi:
              'Reflexivity (`ρ`) का मतलब हर दुनिया खुद को देखती है, इसलिए जो हर दिखने वाली दुनिया में सच है वह खुद यहां भी सच होगा (`T: □A ⊃ A`)।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Symmetric (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`)',
            right: 'Schema `B`: `A ⊃ □◇A` (with `ρ` yields System `B`)',
            rationale:
              'Every world `w′` reachable from `w` can look back at `w`, validating that actual truth is necessarily possible.',
            rationaleHi:
              'Symmetry (`σ`) से `w` से दिखने वाली दुनिया `w′` वापस `w` को देख पाती है, जिससे वास्तविक सच का ज़रूरी रूप से संभव होना (`B: A ⊃ □◇A`) सिद्ध होता है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Transitive (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`)',
            right: 'Schema `4`: `□A ⊃ □□A` (with `ρ` yields System `S4`)',
            rationale:
              'Two-step accessibility collapses into one-step reachability, making necessary truths necessarily necessary.',
            rationaleHi:
              'Transitivity (`τ`) दो कदमों की पहुंच को एक कदम में ले आती है, जिससे `4: □A ⊃ □□A` (और `ρ` के साथ `S4`) वैध होता है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Equivalence relation (`ρ + σ + τ`)',
            right: 'Schema `5`: `◇A ⊃ □◇A` (System `S5` / Universal frames)',
            rationale:
              'Reflexivity, symmetry, and transitivity partition worlds into equivalence classes where every world accesses every world in its cluster.',
            rationaleHi:
              '`ρ + σ + τ` का मेल दुनियाओं को ऐसे समूहों में बांट देता है जहां हर दुनिया अपने समूह की हर दुनिया को देखती है, जिससे `S5` (`◇A ⊃ □◇A`) बनता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Matching: Pragmatics, Generalized Quantifiers & Theories of Reference',
        instruction:
          'Match each concept from Grice (1989) or Borg & Lepore (2001) in Column A with its precise analytical feature in Column B.',
        instructionHi:
          'Column A में Grice (1989) या Borg & Lepore (2001) की हर अवधारणा को Column B में उसके सही विश्लेषणात्मक लक्षण से मिलाएं।',
        columnAHeader: 'Semantic / Pragmatic Concept',
        columnBHeader: 'Diagnostic / Theoretical Role',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Flouting Quantity Maxim',
            right: 'Tautologies ("War is war") or sparse recommendation letters',
            rationale:
              'Saying conspicuously too little triggers the hearer to recover an unstated informative implicature.',
            rationaleHi:
              'जानबूझकर बहुत कम या बेकार-सी स्पष्ट बात (‘युद्ध तो युद्ध है’) कहकर Quantity maxim तोड़ने से श्रोता छिपा अर्थ निकाल लेता है।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Cancellability Test',
            right: 'Separates conversational implicatures from entailments and "but"',
            rationale:
              'Conversational implicatures ("Some, in fact all") cancel smoothly without self-contradiction, unlike entailments or conventional implicatures.',
            rationaleHi:
              '‘कुछ, असल में सभी’ की तरह बिना विरोधाभास के रद्द होने का गुण conversational implicature को entailment और ‘but’ से अलग करता है।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Generalized Quantifier (`Most F are G`)',
            right: 'Binary relation `card(F ∩ G) > card(F − G)` beyond pure FOL',
            rationale:
              'Proportionality cannot be formulated with finite `∀` and `∃` clauses, requiring binary set-relational semantics.',
            rationaleHi:
              '‘Most F are G’ जैसे अनुपात दिखाने वाले शब्द सीमित `∀`/`∃` से नहीं लिखे जा सकते, उनके लिए दो समुच्चयों का संबंध चाहिए।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Russellian Definite Description',
            right: 'Incomplete symbol analyzed into existence, uniqueness, and predication',
            rationale:
              'Eliminates empty referring terms ("the King of France") via `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`, exposing scope ambiguities.',
            rationaleHi:
              'Russell का विश्लेषण खाली नामों (‘फ्रांस का राजा’) को `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)` में खोलकर scope का अंतर साफ कर देता है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Kripkean Rigid Designator',
            right: 'Picks out the identical individual across every world where it exists',
            rationale:
              'Explains why `a = b ⊃ □(a = b)` holds for proper names ("Hesperus = Phosphorus") despite failing for contingent descriptions.',
            rationaleHi:
              'Kripke का rigid designator हर दुनिया में एक ही व्यक्ति पकड़ता है, जिससे ‘Hesperus = Phosphorus’ जैसी पहचान ज़रूरी (`□(a = b)`) बनती है।',
          },
        ],
      },
    ],
    writtenQAs: [
      {
        id: 'u1_qa_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish clearly between deductive validity and soundness in Hurley (Chapter 6), illustrating every possible truth-value combination of premises and conclusion for valid and invalid arguments.',
        questionHi:
          'Hurley (अध्याय 6) में deductive validity और soundness के बीच साफ अंतर बताएं, और valid तथा invalid arguments के लिए premises और निष्कर्ष के सत्य-मूल्यों के हर संभावित संयोजन को उदाहरण से समझाएं।',
        keyTermsToInclude: [
          'Deductive validity',
          'Soundness',
          'Counterexample row',
          'Truth preservation',
          'Material truth vs. formal structure',
        ],
        answerOutline: [
          'Define deductive validity strictly in terms of truth preservation (impossibility of all-true premises with false conclusion).',
          'Define soundness as validity plus actual truth of all premises.',
          'List all four premise-conclusion combinations and mark which allow validity vs. invalidity.',
          'Give crisp concrete examples showing valid arguments with false premises/conclusion and invalid arguments with all true propositions.',
        ],
        modelAnswer:
          'In Patrick Hurley’s *A Concise Introduction to Logic* (Ch. 1 & Ch. 6.4), **deductive validity** is a purely formal, structural property of an argument: an argument is valid if and only if it is impossible for all of its premises to be true while its conclusion is simultaneously false. **Soundness** adds an extra-logical material requirement: an argument is sound if and only if it is both deductively valid *and* all of its premises are actually true (which thereby guarantees the conclusion is actually true).\n\nBecause validity restricts only one combination, examining all four truth-value patterns clarifies how truth and validity remain independent: (1) **True premises, True conclusion** — compatible with both valid (`All dogs are mammals; Fido is a dog ⊢ Fido is a mammal`) and invalid forms (`All dogs are mammals; Fido is a mammal ⊢ Fido has four legs`); (2) **False premises, False conclusion** — compatible with valid (`All spiders have 8 legs; all 8-legged creatures fly ⊢ all spiders fly`) and invalid forms; (3) **False premises, True conclusion** — compatible with valid (`All cats have wings; all winged creatures purr ⊢ all cats purr`) and invalid forms; (4) **All true premises, False conclusion** — **strictly impossible** for any valid argument, immediately diagnosing invalidity (`All dogs are animals; all cats are animals ⊢ all cats are dogs`). Thus, truth belongs to single propositions, whereas validity and soundness belong exclusively to whole arguments.',
        simpleAnswerHi:
          '1. **Validity बनाम Soundness:** **Deductive validity** एक शुद्ध आकारगत (*structural*) गुण है—कोई argument तब valid होता है जब उसके सारे premises सच रहते हुए निष्कर्ष का झूठा होना असंभव हो। **Soundness** में एक अतिरिक्त शर्त जुड़ती है: argument valid भी हो और उसके सारे premises असल में *सच* भी हों।\n2. **चारों संयोजन:** कुल चार में से तीन संयोजन—(1) सच premises → सच निष्कर्ष, (2) झूठे premises → सच निष्कर्ष, और (3) झूठे premises → झूठा निष्कर्ष—valid और invalid दोनों arguments में हो सकते हैं। केवल चौथा संयोजन (**सारे premises सच और निष्कर्ष झूठा**) किसी valid argument में *असंभव* है (और यही invalid को पहचानता है)।\n3. **परीक्षा के लिए टिप:** झूठे premises और झूठे निष्कर्ष वाले valid argument का एक छोटा ठोस उदाहरण (जैसे ‘सारे पक्षी स्तनधारी हैं; सारी बिल्लियां पक्षी हैं ⊢ सारी बिल्लियां स्तनधारी हैं’) ज़रूर लिखें।',
        examinerNote:
          'DU examiners routinely award full marks only when candidates prove they know a valid argument can have false premises AND a false conclusion, distinguishing the sole impossible row (T premises + F conclusion).',
        sourceAnchor: 'Hurley (2014), Ch. 1 & Ch. 6.4',
      },
      {
        id: 'u1_qa_medium',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Explain the mechanics of the indirect (short) truth-table method (Hurley Ch. 6.5), and execute complete step-by-step tests on: (a) `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P`, and (b) `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`, showing how premature stopping on one branch causes error.',
        questionHi:
          'Indirect (short) truth-table विधि (Hurley Ch. 6.5) की कार्यप्रणाली समझाएं, और (a) `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P` तथा (b) `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S` की कदम-दर-कदम जांच करके दिखाएं कि एक शाखा पर रुक जाने से गलती कैसे होती है।',
        keyTermsToInclude: [
          'Indirect truth table',
          'Counterexample forcing',
          'Exhaustive branching',
          'Premature validity fallacy',
          'Atomic contradiction',
        ],
        answerOutline: [
          'State the core principle: assume Premises = T and Conclusion = F to search backwards for a counterexample.',
          'Trace (a) deterministically to a forced contradiction on R, establishing validity.',
          'Trace (b) across its branching premise P ∨ Q = T, contrasting the failed P = T branch with the successful counterexample branch P = F, Q = T, R = F, S = F.',
          'Conclude with Hurley’s rule on exhaustive branch checking.',
        ],
        modelAnswer:
          'A complete truth table for an argument with `n` atomic letters requires checking all `2ⁿ` rows. Hurley’s **indirect (short) truth-table method** (Ch. 6.5) shortcuts this combinatorial search by testing directly whether the defining counterexample row of invalidity exists: namely, an assignment that makes **every premise `T`** and the **conclusion `F`**.\n\n**Algorithm:** (1) Write the premises and conclusion in one row, placing `T` beneath every premise’s main operator and `F` beneath the conclusion’s main operator. (2) Propagate forced truth values backward (e.g., `X ⊃ Y = F` forces `X = T, Y = F`; `X · Y = T` forces `X = T, Y = T`; `X ∨ Y = F` forces `X = F, Y = F`). (3) Whenever a line splits into multiple valid assignments (such as `X ∨ Y = T`, `X ⊃ Y = T`, or `X · Y = F`), test *every* distinct branch. (4) Finding even one contradiction-free row proves **invalidity**; proving **validity** requires that *every* exhaustive branch ends in an explicit atomic contradiction (`X = T` and `X = F`).\n\n**(a) Testing `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P`:**\n\nAssign `T` to all three premises and `F` to `~P`. First, `~P = F` uniquely forces `P = T`. Next, `~S = T` uniquely forces `S = F`. In Premise 2 (`~R ∨ S = T`), since `S = F`, the left disjunct `~R` must be `T`, forcing `R = F`. Finally, in Premise 1 (`P ⊃ (Q · R) = T`), since `P = T`, the consequent `Q · R` must be `T`, forcing both `Q = T` and `R = T`. This yields a direct contradiction (`R = F` and `R = T`) along the sole deterministic path without branching. Hence no counterexample exists and the argument is **valid**.\n\n**(b) Testing `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`:**\n\nAssign `T` to `P ∨ Q`, `P ⊃ R`, `R ⊃ S`, and `F` to `S`. Notice Premise 1 (`P ∨ Q = T`) admits three ways to be true (`T/F`, `F/T`, `T/T`), whereas `S = F` constrains the chain backward! If a student prematurely guesses `P = T` first on `P ∨ Q = T`, then `P ⊃ R = T` forces `R = T`, and `R ⊃ S = T` forces `S = T`, contradicting `S = F`. Stopping here commits the **premature validity fallacy**! Instead, propagating from `S = F` first forces `R = F` (via `R ⊃ S = T`), which forces `P = F` (via `P ⊃ R = T`). Checking the remaining branch of `P ∨ Q = T` with `P = F` forces `Q = T`. Plugging in `(P=F, Q=T, R=F, S=F)` evaluates `P ∨ Q = T`, `P ⊃ R = F ⊃ F = T`, `R ⊃ S = F ⊃ F = T`, and `S = F`. Because a contradiction-free row exists, the argument is **invalid**.',
        simpleAnswerHi:
          '1. **मूल तरीका:** पूरी `2ⁿ` पंक्तियां बनाने के बजाय हम सीधे यह जांचते हैं कि क्या कोई ऐसा row बन सकता है जिसमें **सारे premises `T`** हों और **निष्कर्ष `F`** हो। पहले सबसे बंधी हुई शर्तों (`⊃` का `F` होना, अकेले अक्षर, `·` का `T` होना) से उलटे मान भरते हैं।\n2. **भाग (a) की जांच:** `~P = F` से `P = T` और `~S = T` से `S = F` तय होता है; `~R ∨ S = T` से `R = F` मिलता है जबकि पहले premise `P ⊃ (Q · R) = T` से `R = T` आता है। इकलौते तय रास्ते पर विरोधाभास (`R = F` व `R = T`) आने से argument **valid** सिद्ध होता है।\n3. **भाग (b) और शाखा-सावधानी:** `S = F` से `R = F` और `P = F` तय होता है; अब `P ∨ Q = T` की दो संभावनाओं में `P = T` वाली शाखा तो फेल होती है, पर दूसरी शाखा (`P = F, Q = T, R = F, S = F`) सारे premises को `T` और निष्कर्ष को `F` रख लेती है—इसलिए केवल पहली शाखा पर न रुकें, वरना invalid argument को गलती से valid मान बैठेंगे।',
        examinerNote:
          'Always compute backwards from the most restrictive constraints (`F` conditionals, `T` conjunctions, single letters) before expanding `∨ = T` or `⊃ = T` branches—and explicitly verify the surviving counterexample row against all premises.',
        sourceAnchor: 'Hurley (2014), Ch. 6.5',
      },
      {
        id: 'u1_qa_long',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Give a comprehensive critical exposition of propositional logic in Hurley (Chapter 6): analyze the five truth-functional connectives, resolve major English-to-symbolic translation ambiguities, explain how truth tables classify individual propositions and pairwise logical relations, and evaluate the theoretical limits of truth-table semantics.',
        questionHi:
          'Hurley (अध्याय 6) में propositional logic का विस्तृत और आलोचनात्मक वर्णन करें: पांचों truth-functional संकारकों का विश्लेषण, अंग्रेजी-से-प्रतीकात्मक अनुवाद की मुख्य उलझनों का समाधान, truth tables से कथनों व संबंधों का वर्गीकरण, और truth-table semantics की सैद्धांतिक सीमाओं का मूल्यांकन करें।',
        keyTermsToInclude: [
          'Truth-functionality',
          'Main operator',
          'Necessary vs. sufficient conditions',
          'Tautology / Self-contradiction / Contingency',
          'Logical equivalence / Contradictory / Inconsistent',
          'Expressive limits of propositional logic',
        ],
        answerOutline: [
          'Define truth-functionality and Hurley’s five operators alongside standard modern symbols.',
          'Systematic guide to English translation hazards ("if" vs "only if", "unless", "not both" vs "neither-nor", parentheses scoping).',
          'Statement classification via main-operator columns and pairwise truth-table relations (highlighting contradictory vs. inconsistent contraries).',
          'Evaluate computational scaling and semantic blindness to predicate/modal structure (bridging to Units 2–4).',
        ],
        modelAnswer:
          'Patrick Hurley’s Chapter 6 lays the semantic architecture of modern classical logic by reducing complex reasoning to **truth-functional compound propositions**. A compound statement is truth-functional if and only if its truth value (`T` or `F`) is uniquely determined by the truth values of its constituent atomic statements—a design principle that turns logical evaluation into an exact algebraic procedure while also marking the boundary where intensional, quantificational, and pragmatic logics must take over.\n\n**1. The Five Truth-Functional Operators and Syntax:** Hurley uses Peano–Russell notation (`~`, `·`, `∨`, `⊃`, `≡`), corresponding directly to modern standard symbols (`¬`, `∧`, `∨`, `→`, `↔`). **Negation (`~p`)** reverses truth value (`T` becomes `F`, `F` becomes `T`). **Conjunction (`p · q`)** is true exclusively when both conjuncts are true. **Inclusive Disjunction (`p ∨ q`)** is false exclusively when both disjuncts are false (capturing the minimal "at least one" core, leaving exclusive readings like *"soup or salad"* to conversational pragmatics). **Material Conditional (`p ⊃ q`)** is false exclusively when antecedent `p` is true and consequent `q` is false—equivalently `~p ∨ q`. **Material Biconditional (`p ≡ q`)** is true iff `p` and `q` share identical truth values (`(p ⊃ q) · (q ⊃ p)`). In well-formed formulas (WFFs), parentheses, brackets, and braces enforce unique hierarchical grouping so every complex statement possesses a single **main operator** governing its overall truth value.\n\n**2. Navigating Natural-Language Translation Traps:** Translating English into truth-functional syntax fails most often at four idioms. First, **sufficient versus necessary conditions**: *"A if B"* places `B` as antecedent (`B ⊃ A`), whereas **"A only if B"** makes `B` a necessary condition—forcing **`A ⊃ B`** (because if `A` holds, `B` cannot fail!). Both combine into *"A if and only if B"* (`A ≡ B`). Second, **"A unless B"** translates cleanly as `~B ⊃ A` (equivalently `A ∨ B`), since only the falsity of `B` forces `A` (never `A ⊃ ~B`, unless *"only if not"* is meant). Third, **scope of negation**: *"Not both A and B"* negates the conjunction as `~(A · B)` (true when at least one conjunct is false), whereas *"Neither A nor B"* (or *"Both A and B are not"*) translates as `~(A ∨ B)` or `~A · ~B` (false whenever either holds). Fourth, **grouping cues**: phrases like *"If A, then B and C"* (`A ⊃ (B · C)`) differ sharply from *"If A then B, and C"* (`(A ⊃ B) · C`), marked by punctuation and *"both...and"* / *"either...or"* pairs.\n\n**3. Truth Tables for Single Statements and Pairwise Relations:** For a formula with `n` distinct propositional variables, a complete truth table constructs `2ⁿ` rows enumerating every possible assignment (`TT, TF, FT, FF` for two variables; eight rows for three). Inspecting the **main-operator column** yields a tripartition of single statements (Hurley 6.3): (a) **Tautologous (Logically True)** — all `T` across every row (e.g., `P ∨ ~P`, `[(P ⊃ Q) ⊃ P] ⊃ P`); (b) **Self-Contradictory (Logically False)** — all `F` across every row (e.g., `P · ~P`); (c) **Contingent** — at least one `T` and one `F` (its truth depends on empirical facts, e.g., `P ⊃ Q`).\n\nComparing two statements `Φ` and `Ψ` over identical atomic guide columns defines four relational properties: (i) **Logically Equivalent** iff `Φ` and `Ψ` display identical values on every row (meaning `Φ ≡ Ψ` is a tautology, and any two tautologies are equivalent); (ii) **Contradictory** iff `Φ` and `Ψ` display strictly opposite values on *every* row (`Φ ≡ ~Ψ` is a tautology; they can neither both be true nor both be false); (iii) **Consistent** iff there exists *at least one* row where both `Φ` and `Ψ` are `T` (note: tautologies are consistent with everything except self-contradictions); (iv) **Inconsistent** iff there is *no* row where both are `T`. A critical exam distinction separates **contradictories** from **inconsistent contraries**: across the four rows for `P` and `Q`, `P · Q` is `T` solely on row 1 (`TT`) while `~P · Q` is `T` solely on row 3 (`FT`). Because no row makes both `T`, they are *inconsistent*, yet because rows 2 and 4 (`TF, FF`) make both `F`, they are *not contradictory*!\n\n**4. Argument Forms, Fallacies, and Critical Limits (Bridging DSC 3):** When applied to entire arguments (Hurley 6.4–6.6), truth tables verify valid forms such as **Modus Ponens** (`p ⊃ q, p ⊢ q`), **Modus Tollens** (`p ⊃ q, ~q ⊢ ~p`), **Pure Hypothetical Syllogism**, and **Disjunctive Syllogism**, while exposing classic formal fallacies via explicit counterexample rows: **Affirming the Consequent** (`p ⊃ q, q ⊢ p` fails on row `p=F, q=T`) and **Denying the Antecedent** (`p ⊃ q, ~p ⊢ ~q` fails identically on row `p=F, q=T`).\n\nDespite providing a mechanical decision procedure for propositional validity, truth-table semantics confronts three structural boundaries that motivate the remainder of DSC 3. First, **combinatorial explosion**: `2ⁿ` rows render direct tables practically unworkable beyond five or six variables, motivating indirect tables and natural deduction (Unit 2). Second, **sub-atomic opacity**: truth tables treat atomic sentences as indivisible black boxes, rendering valid syllogisms like *"All humans are mortal; Socrates is human ⊢ Socrates is mortal"* (`A, B ⊢ C`) truth-functionally invalid until predicate quantification (`∀, ∃`) unlocks internal structure (Unit 2). Third, **paradoxes of material implication and intensionality**: because `p ⊃ q` is true whenever `p` is false (`~p ⊢ p ⊃ q`) or `q` is true (`q ⊢ p ⊃ q`), material implication omits modal necessity (`□(p ⊃ q)`, Unit 3) and conversational relevance (Grice’s Quantity/Relation maxims, Unit 4). Truth-table logic thus provides the indispensable semantic backbone of classical reasoning, even as it reveals exactly why deduction, modality, and pragmatics are required to complete the philosophical toolkit.',
        simpleAnswerHi:
          '1. **सत्य-फलनीयता और पांच संकारक:** Hurley में पांच मूल संकारक—negation (`~`), conjunction (`·`), inclusive disjunction (`∨`), material implication (`⊃`) और biconditional (`≡`)—इस नियम पर चलते हैं कि पूरे वाक्य का मान अंदर के भागों से तय होता है।\n2. **अनुवाद की बारीकियां और वर्गीकरण:** ‘if’ (`B ⊃ A`) बनाम ‘only if’ (`A ⊃ B`), ‘unless’ (`~M ⊃ A`), ‘not both’ (`~(A · B)`) बनाम ‘neither-nor’ (`~A · ~B`), और सही कोष्ठक पहचानना ज़रूरी है। Truth tables से एकल कथन (tautology, self-contradictory, contingent) और जोड़ियों के संबंध (logically equivalent, contradictory, consistent, inconsistent—जहां `P · Q` और `~P · Q` दिखाते हैं कि inconsistent जोड़ी हमेशा contradictory नहीं होती) तय होते हैं।\n3. **सैद्धांतिक सीमाएं:** `2ⁿ` पंक्तियों की तेज़ बढ़ोतरी के साथ-साथ यह प्रणाली *material implication* के विरोधाभासों और वाक्य के अंदर की predicate, modal या pragmatic संरचना को देख पाने में असमर्थ रहती है—यहीं से Units 2–4 की ज़रूरत पैदा होती है।',
        examinerNote:
          'For a 20-mark DU essay, verify every connective symbol, contrast contradictory vs. inconsistent pairs with a concrete counterexample (`P·Q` and `~P·Q`), and explicitly connect Chapter 6’s limits to predicate logic, modal logic, and Grice.',
        sourceAnchor: 'Hurley (2014), Ch. 6.1–6.6',
      },
      {
        id: 'u2_qa_short',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish Rules of Implication from Rules of Replacement in Hurley’s 18-rule natural deduction system (Chapter 7), and demonstrate with a truth-value counterexample why applying `Simp` or `MP` inside a subformula is invalid.',
        questionHi:
          'Hurley के 18-नियम प्राकृतिक निगमन तंत्र (अध्याय 7) में Rules of Implication और Rules of Replacement में अंतर बताएं, और सत्य-मूल्य के counterexample से दिखाएं कि किसी subformula के अंदर `Simp` या `MP` लगाना क्यों अमान्य है।',
        keyTermsToInclude: [
          'Rules of Implication',
          'Rules of Replacement',
          'Subformula restriction',
          'Whole-line application',
          'Monotonicity reversal',
        ],
        answerOutline: [
          'Contrast the 8 unidirectional Rules of Implication (whole lines only) with the 10 bidirectional Rules of Replacement (whole lines or subformulas).',
          'Give a permitted subformula rewrite (e.g., DM or Impl inside a conditional antecedent).',
          'Provide a concrete counterexample disproving `(A · B) ⊃ C ⊢ A ⊃ C` (illegitimate subformula Simplification).',
        ],
        modelAnswer:
          'In Hurley’s Chapter 7 natural deduction calculus, the 18 inference rules divide sharply into two classes. The **8 Rules of Implication** (`MP, MT, HS, DS, CD, Simp, Conj, Add`) are *one-way* valid argument forms whose premises imply a conclusion without being equivalent to it (for instance, `P` implies `P ∨ Q` by `Add`, not conversely). Because they are not truth-preserving equivalences, Rules of Implication may apply **strictly to whole, freestanding lines**, never to component subformulas nested inside larger expressions.\n\nBy contrast, the **10 Rules of Replacement** (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) are *two-way logical equivalences* (`::`): replacing any subformula with a logically equivalent partner preserves the exact truth value of the surrounding formula under every assignment. Thus, from `~(A · B) ⊃ C`, `DM` legitimately yields `(~A ∨ ~B) ⊃ C`.\n\nAttempting to apply `Simp` inside a subformula produces an invalid leap. Consider inferring `A ⊃ C` from `(A · B) ⊃ C` by "simplifying" `A · B` to `A`: set `A = T, B = F, C = F`. Then `(A · B) ⊃ C` evaluates to `(T · F) ⊃ F = F ⊃ F = T`, whereas `A ⊃ C` evaluates to `T ⊃ F = F`! Strengthening an antecedent inside `⊃` reverses logical strength, confirming why Rules of Implication must remain strictly whole-line operations.',
        simpleAnswerHi:
          '1. **दोनों वर्गों का फर्क:** आठ **Rules of Implication** (`MP, MT, HS, DS, CD, Simp, Conj, Add`) एकतरफा तर्क हैं जो केवल पूरी-की-पूरी पंक्ति पर लागू होते हैं; जबकि दस **Rules of Replacement** (`DM, Comm, Assoc` आदि) दोतरफा तार्किक समतुल्यताएं हैं जिन्हें पूरी पंक्ति या उसके अंदर के किसी छोटे हिस्से (*subformula*) पर भी लगाया जा सकता है।\n2. **अनुमत बनाम अमान्य उपयोग:** `~(A · B) ⊃ C` के अंदर `DM` से `(~A ∨ ~B) ⊃ C` निकालना वैध है, पर `(A · B) ⊃ C` से अंदरूनी `Simp` लगाकर `A ⊃ C` निकालना बिल्कुल गलत है।\n3. **ठोस Counterexample:** यदि `A = T, B = F, C = F` रखें, तो `(A · B) ⊃ C` (`F ⊃ F`) का मान **True** होगा, जबकि `A ⊃ C` (`T ⊃ F`) **False** हो जाएगा—यही साबित करता है कि subformula पर `Simp` लगाना सत्य-रक्षा नहीं करता।',
        examinerNote:
          'Showing the explicit counterexample (`A=T, B=F, C=F` making `(A·B)⊃C` true and `A⊃C` false) proves *why* Hurley bans subformula implication, elevating your answer above mere rule memorization.',
        sourceAnchor: 'Hurley (2014), Ch. 7.1–7.4',
      },
      {
        id: 'u2_qa_medium',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Construct complete natural deduction proofs using Conditional Proof (`CP`) and Indirect Proof (`IP`) for: (a) `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`, and (b) the zero-premise tautology `⊢ (P ⊃ Q) ∨ (Q ⊃ P)`, explaining subproof discharge rules clearly.',
        questionHi:
          'Conditional Proof (`CP`) और Indirect Proof (`IP`) से संपूर्ण प्राकृतिक निगमन प्रमाण बनाएं: (a) `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`, और (b) बिना premise वाला tautology `⊢ (P ⊃ Q) ∨ (Q ⊃ P)`, और subproof बंद करने के नियमों को स्पष्ट करें।',
        keyTermsToInclude: [
          'Conditional Proof (CP)',
          'Indirect Proof (IP)',
          'ACP / AIP',
          'Discharged subproof scope',
          'Zero-premise logical truth',
        ],
        answerOutline: [
          'Explain scope-box opening (`ACP`/`AIP`) and sealing upon discharge (`CP`/`IP`).',
          'Present full 6-line `CP` derivation for `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`.',
          'Present full 16-line `IP` zero-premise derivation for `⊢ (P ⊃ Q) ∨ (Q ⊃ P)` using `DM`, `Impl`, `Simp`, `Comm`, `Conj`, `IP`, `DN`.',
          'Note briefly why `(P ⊃ Q) ∨ (Q ⊃ P)` depends on classical `IP`/`DN`.',
        ],
        modelAnswer:
          'Conditional Proof (`CP`) and Indirect Proof (`IP`) extend Hurley’s 18-rule system by introducing temporary indented assumptions (`ACP`, `AIP`) inside strictly scoped subproofs. Whenever you aim to derive a conditional `A ⊃ C` (or a formula convertible into one via `Impl` or `Trans`), `CP` lets you assume `A` provisionally inside an indented box, derive `C` using outer premises, earlier accessible lines, and the 18 rules, and then discharge the entire block onto the main line as `A ⊃ C`. By contrast, `IP` (*reductio ad absurdum*) can prove *any* target formula `C`: assume its negation `~C`, deduce an explicit contradiction (`p · ~p`), discharge the subproof to write `~~C`, and apply `DN` to obtain `C`. Critically, once lines `m–n` discharge, the subproof box seals shut: no subsequent step outside that box may ever cite any line inside lines `m–n`.\n\n**Proof (a): `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`**\n\nSince the main operator of the conclusion is `⊃`, `CP` provides the cleanest six-line strategy by assuming `A` and extracting `C` via two applications of Modus Ponens:\n\n`1. A ⊃ (B ⊃ C)` [Premise]\n\n`2. B` [Premise]\n\n`3.   A` [ACP — indented assumption of target antecedent]\n\n`4.   B ⊃ C` [1, 3, MP]\n\n`5.   C` [4, 2, MP — cites outer premise 2 legitimately]\n\n`6. A ⊃ C` [3–5, CP — discharges lines 3–5 cleanly]\n\nNotice how Line 5 safely imports outer Premise 2 inside the open `ACP` scope, while Line 6 seals lines 3–5 so `A` and `C` never stand as categorical truths on the main line.\n\n**Proof (b): Zero-Premise Tautology `⊢ (P ⊃ Q) ∨ (Q ⊃ P)` (Dummett’s Linearity Schema)**\n\nBecause logical truths hold from zero premises (Hurley Ch. 7.7), Line 1 opens immediately with an Indirect Proof assumption (`AIP`), negating the whole disjunction and deriving an explicit contradiction by Line 14 before discharging completely by Line 16:\n\n`1.   ~[(P ⊃ Q) ∨ (Q ⊃ P)]` [AIP — indented assumption]\n\n`2.   ~(P ⊃ Q) · ~(Q ⊃ P)` [1, DM]\n\n`3.   ~(P ⊃ Q)` [2, Simp]\n\n`4.   ~(~P ∨ Q)` [3, Impl — replacement inside negation]\n\n`5.   ~~P · ~Q` [4, DM]\n\n`6.   ~Q · ~~P` [5, Comm]\n\n`7.   ~Q` [6, Simp]\n\n`8.   ~(Q ⊃ P) · ~(P ⊃ Q)` [2, Comm]\n\n`9.   ~(Q ⊃ P)` [8, Simp]\n\n`10.  ~(~Q ∨ P)` [9, Impl]\n\n`11.  ~~Q · ~P` [10, DM]\n\n`12.  ~~Q` [11, Simp]\n\n`13.  Q` [12, DN]\n\n`14.  Q · ~Q` [13, 7, Conj — explicit contradiction inside AIP]\n\n`15. ~~[(P ⊃ Q) ∨ (Q ⊃ P)]` [1–14, IP — discharges lines 1–14]\n\n`16. (P ⊃ Q) ∨ (Q ⊃ P)` [15, DN]\n\n**Dialectical Insight:** Notice that Line 16 relies essentially on classical Double Negation Elimination (`~~A ⊢ A`) and `Impl`, illuminating why classical logic proves `(P ⊃ Q) ∨ (Q ⊃ P)` as a theorem whereas intuitionistic logic rejects it.',
        simpleAnswerHi:
          '1. **Subproof और Discharge का नियम:** `ACP` या `AIP` से एक अंदरूनी दायरा (*box*) खोला जाता है। जब `CP` या `IP` से उसे बंद करके बाहर `A ⊃ C` या `~A` उतारा जाता है, तो उस बॉक्स की सभी अंदरूनी पंक्तियां बाहर से इस्तेमाल के लिए सील हो जाती हैं।\n2. **भाग (a) और (b) की रूपरेखा:** (a) में `A` को `ACP` मानकर पहले premise से `B ⊃ C`, फिर `B` से `C` निकालकर `A ⊃ C` बाहर आता है (6 पंक्तियों में)। (b) में `~[(P ⊃ Q) ∨ (Q ⊃ P)]` को `AIP` मानकर `DM` से दोनों निषेधों का conjunction मिलता है; दोनों ओर से `Simp` (दायां हिस्सा निकालने के लिए पहले `Comm` ज़रूरी है!) और `Impl/DM` खोलकर `P · ~P` का विरोधाभास निकलता है, जिससे `IP` और `DN` द्वारा निष्कर्ष सिद्ध होता है।\n3. **दार्शनिक नोट:** ध्यान रखें कि `(P ⊃ Q) ∨ (Q ⊃ P)` का यह proof शास्त्रीय `IP` और `DN` पर टिका है और परीक्षा में पंक्ति-संख्या व `Comm + Simp` का क्रम बिल्कुल साफ लिखें।',
        examinerNote:
          'Verify every line index! In `Simp`, strictly extract only the *left* conjunct (`Comm` first when extracting the right conjunct, as shown on lines 6 and 8) to satisfy Hurley’s strictest grading conventions.',
        sourceAnchor: 'Hurley (2014), Ch. 7.5–7.7',
      },
      {
        id: 'u2_qa_long',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Analyze natural deduction in first-order predicate logic (Hurley Chapter 8): explain universal vs. existential translation patterns, justify the exact operational restrictions on `UI`, `UG`, `EI`, and `EG` (including variable capture and quantifier ordering), and construct a complete formal proof involving relational predicates and identity (`=`).',
        questionHi:
          'First-order predicate logic (Hurley अध्याय 8) में प्राकृतिक निगमन का विश्लेषण करें: सार्वभौम बनाम अस्तित्ववाचक अनुवाद नियम, `UI`, `UG`, `EI`, और `EG` की पाबंदियों (variable capture व quantifier के क्रम समेत) को उचित ठहराएं, और संबंधवाचक predicates तथा पहचान (`=`) वाला एक पूरा औपचारिक proof बनाएं।',
        keyTermsToInclude: [
          'Predicate translation (A/E/I/O)',
          'Change of Quantifier (CQ)',
          'EI freshness restriction',
          'UG arbitrariness restriction',
          'Variable capture',
          'Identity substitution (Id)',
        ],
        answerOutline: [
          'Explain why propositional logic fails on sub-atomic arguments and give the A/E/I/O translation rules plus existential-import caveats.',
          'State Change of Quantifier (`CQ`) and detail all four quantifier rules (`UI, UG, EI, EG`) with exact failure counterexamples for violations.',
          'Analyze overlapping relational quantifiers (`∀x ∃y Rxy` vs `∃y ∀x Rxy`) and variable capture.',
          'Work a full 12-line proof combining relational predicates, `EI`-before-`UI` ordering, and Identity substitution (`=`).',
        ],
        modelAnswer:
          'Propositional natural deduction cannot validate even Aristotle’s simplest syllogism (*"All humans are mortal; Socrates is human ⊢ Socrates is mortal"*), because it treats each sentence as an unanalyzed atomic letter. Hurley’s Chapter 8 opens up internal predicate structure—individual constants (`a, b, c`), variables (`x, y, z`), monadic/relational predicates (`Fx, Rxy`), universal/existential quantifiers (`∀x, ∃x`), and identity (`=`)—while extending the 18 propositional rules with rigorous quantifier and identity rules.\n\n**1. Categorical Translations and Change of Quantifier (`CQ`):** Modern predicate logic renders the four Aristotelian categoricals using asymmetrical connectives: **A** (`All S are P`) = `∀x (Sx ⊃ Px)`; **E** (`No S are P`) = `∀x (Sx ⊃ ~Px)`; **I** (`Some S are P`) = `∃x (Sx · Px)`; **O** (`Some S are not P`) = `∃x (Sx · ~Px)`. Switching these connectives produces severe errors: `∀x (Sx · Px)` claims *everything in the universe* is both `S` and `P`, while `∃x (Sx ⊃ Px)` holds vacuously whenever *any single non-`S` object* exists (`~Sa` makes `Sa ⊃ Pa` true!). Unlike Aristotelian logic, `∀x (Sx ⊃ Px)` lacks existential import (`All unicorns are immortal` is vacuously true without implying `∃x Ux`). Four **Change of Quantifier (`CQ`)** equivalences bridge negations and quantifiers inside subformulas: `~∀x Fx :: ∃x ~Fx`, `~∃x Fx :: ∀x ~Fx`, `∀x Fx :: ~∃x ~Fx`, and `∃x Fx :: ~∀x ~Fx`—allowing natural deduction rules to push negations inward so `UI` or `EI` can unlock main quantifiers.\n\n**2. The Four Quantifier Rules and Why Their Restrictions Matter:** Dropping and re-attaching quantifiers requires strict safeguards to preserve truth across models:\n\n(i) **Universal Instantiation (`UI`)**: From `∀x Φx`, infer `Φa` or `Φy`. Because a universal law covers *every* individual, `UI` applies freely to any constant or variable—subject to **no variable capture**: from `∀x ∃y Lxy` (*"Everyone loves someone"*), instantiating `x` to `y` (`∃y Lyy`, *"Someone loves themself"*) is forbidden because `∃y` captures the substituted `y`.\n\n(ii) **Existential Instantiation (`EI`)**: From `∃x Φx`, infer `Φc`. Because an existential premise asserts only *some* unnamed witness without identifying which known individual it is, **`c` must be a brand-new constant** that has NOT appeared anywhere earlier in the proof (including premises and earlier `ACP`/`AIP` assumptions) and does not appear in the conclusion. Violating this turns *"Someone is mortal (`∃x Mx`) and Socrates is human (`Hs`)"* into *"Socrates is mortal (`Ms`)"*! Similarly, from `∃x Fx` and `∃x ~Fx`, reusing the same constant `a` would falsely deduce the contradiction `Fa · ~Fa`! Consequently, **`EI` must always precede `UI`** when both target the same witness: from `∃x Fx` and `∀x (Fx ⊃ Gx)`, run `EI` to fresh `a` (`Fa`) *first*, then `UI` to `a` (`Fa ⊃ Ga`).\n\n(iii) **Existential Generalization (`EG`)**: From `Φa` or `Φy`, infer `∃x Φx` (again avoiding variable capture if generalizing into a bound variable’s scope—for instance, replacing only one or all occurrences of a constant cleanly without colliding with existing bound variables).\n\n(iv) **Universal Generalization (`UG`)**: From `Φy`, infer `∀x Φx`. `UG` is the strictest rule: you may generalize **ONLY from a genuinely arbitrary variable `y`**—NEVER from a specific constant `a` (`Fa ⊢ ∀x Fx` commits hasty generalization), NEVER from an `EI`-introduced parameter, and NEVER if `y` occurs free inside any undischarged `ACP`/`AIP` assumption (since assuming `Fy` to prove `Gy` only supports `∀x (Fx ⊃ Gx)` *after* discharging `CP`!).\n\n**3. Relational Scope and Identity (`=`):** Multi-place predicates expose scope asymmetries: `∃y ∀x Rxy` (*"Someone is loved by everyone"*) strictly entails `∀x ∃y Rxy` (*"Everyone loves someone"*), because picking `EI` first (`∀x Rxa`) then `UI` (`Rza`), `EG` (`∃y Rzy`), and `UG` (`∀x ∃y Rxy`) uses a genuine arbitrary `z`! By contrast, the converse quantifier-shift (`∀x ∃y Rxy ⊢ ∃y ∀x Rxy`) fails because `UI` followed by `EI` ties the existential witness to a specific individual `z`, blocking `UG` over `z` inside the existential scope. Identity adds reflexivity (`⊢ a = a`), symmetry (`a = b ⊢ b = a`), and **Indiscernibility of Identicals (`Id`)**: from `a = b` and `Φ(a)`, infer `Φ(b)` (at one or more occurrences). Together, identity and quantifiers express exact numerical claims (Hurley 8.6): "at least two `F`" (`∃x ∃y (Fx · Fy · x ≠ y)`), "at most one `F`" (`∀x ∀y ((Fx · Fy) ⊃ x = y)`), and Russellian uniqueness "exactly one `F`" (`∃x (Fx · ∀y (Fy ⊃ y = x))`).\n\n**4. Worked Relational & Identity Derivation:**\n\nProve: `1. ∀x (Px ⊃ ∃y (Qy · Rxy))`, `2. Pa`, `3. ∀z (Qz ⊃ z = b) ⊢ Rab`\n\n`1. ∀x (Px ⊃ ∃y (Qy · Rxy))` [Premise]\n\n`2. Pa` [Premise]\n\n`3. ∀z (Qz ⊃ z = b)` [Premise]\n\n`4. Pa ⊃ ∃y (Qy · Ray)` [1, UI (`x` → `a`)]\n\n`5. ∃y (Qy · Ray)` [4, 2, MP]\n\n`6. Qc · Rac` [5, EI — fresh constant `c` absent from lines 1–5 and conclusion `Rab`]\n\n`7. Qc` [6, Simp]\n\n`8. Rac · Qc` [6, Comm]\n\n`9. Rac` [8, Simp]\n\n`10. Qc ⊃ c = b` [3, UI (`z` → `c`)]\n\n`11. c = b` [10, 7, MP]\n\n`12. Rab` [9, 11, Id — substituting `b` for `c`]\n\nEvery rule restriction holds cleanly: `UI` safely targets `a` on Line 4 without capture, `EI` introduces fresh `c` on Line 6 (avoiding `a` and `b`) before Line 10’s `UI` binds `z` to `c`, `Comm` precedes `Simp` on Line 8, and `Id` lawfully substitutes `b` for `c` to establish `Rab`. Together with the 18 propositional rules and `CP`/`IP`, these quantifier and identity safeguards render first-order natural deduction both sound and complete relative to standard Tarskian model semantics.',
        simpleAnswerHi:
          '1. **अनुवाद और Quantifier नियम:** जब तर्क वाक्य के अंदर की संरचना पर टिका हो तो propositional logic नाकाम रहता है। `A/E/I/O` वाक्यों का सही अनुवाद (जैसे `∀x (Sx ⊃ Px)` बनाम `∃x (Sx · Px)`), `CQ` और चारों नियम (`UI, UG, EI, EG`) सावधानी मांगते हैं: `EI` हमेशा एक बिल्कुल नए constant पर और `UI` से पहले होना चाहिए; `UI` को किसी बंधे हुए चर में बदलना (*variable capture*) मना है; और `UG` कभी किसी constant या `EI` वाले नाम पर नहीं लगाया जा सकता।\n2. **संबंधों का क्रम:** `∀x ∃y Rxy` (हर किसी के लिए कोई) और `∃y ∀x Rxy` (कोई एक जो सबके लिए हो) के बीच भारी तार्किक फर्क होता है।\n3. **संबंध और Identity वाला Proof:** `∃x (Fx · ∀y (Gy ⊃ Rxy)), Ga, ∀z (Fz ⊃ z = b) ⊢ Rba` में पहले `∃x` पर `EI` से नया नाम `c` लेकर `Fc` और `∀y (Gy ⊃ Rcy)` उतारें, फिर `UI` से `c = b` व `Rca` निकालें और Identity के नियम से `Rba` सिद्ध करें—यही `EI`-before-`UI` और `=` की सबसे साफ परीक्षा-प्रस्तुति है।',
        examinerNote:
          'Notice how Line 6 picks fresh `c` (avoiding `a` and `b` already present in Premises 2 and 3!) and Line 10 applies `UI` *after* `EI`. Explicitly highlighting these two points secures top-band marks.',
        sourceAnchor: 'Hurley (2014), Ch. 8.1–8.6',
      },
      {
        id: 'u3_qa_short',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Define a Kripke interpretation `⟨W, R, ν⟩` in Graham Priest’s *An Introduction to Non-Classical Logic* (Chapter 2), state the semantic clauses for `□A` and `◇A`, and explain why neither `□A ⊃ A` nor `□A ⊃ ◇A` is valid in `K`.',
        questionHi:
          'Graham Priest की *An Introduction to Non-Classical Logic* (अध्याय 2) में Kripke interpretation `⟨W, R, ν⟩` को परिभाषित करें, `□A` और `◇A` के सत्य-नियम लिखें, और समझाएं कि `K` में न तो `□A ⊃ A` और न ही `□A ⊃ ◇A` वैध है।',
        keyTermsToInclude: [
          'Kripke interpretation ⟨W, R, ν⟩',
          'Accessibility relation R',
          'Vacuous truth',
          'Dead-end world',
          'Basic modal logic K',
        ],
        answerOutline: [
          'Define W (worlds), R (accessibility relation), and ν (world-indexed atomic valuation).',
          'State exact truth clauses for □A and ◇A at world w.',
          'Construct the single-world dead-end countermodel (W={w₀}, R=∅, ν_{w₀}(P)=0) refuting both `□P ⊃ P` and `□P ⊃ ◇P` in `K`.',
        ],
        modelAnswer:
          'In Graham Priest’s *An Introduction to Non-Classical Logic* (Ch. 2), a `K`-interpretation is an ordered triple `I = ⟨W, R, ν⟩`, where `W` is a non-empty set of possible worlds, `R` is a binary accessibility relation on `W × W` (`wRw′` means world `w′` is accessible from `w`), and `ν` assigns a classical truth value `ν_w(p) ∈ {1, 0}` to each propositional variable `p` at each world `w ∈ W`. Boolean connectives behave truth-functionally at each fixed world `w`, while the modal operators quantify over `R`-accessible worlds:\n\n- `ν_w(□A) = 1` iff for **every** `w′ ∈ W` such that `wRw′`, `ν_{w′}(A) = 1`.\n\n- `ν_w(◇A) = 1` iff there exists **at least one** `w′ ∈ W` such that `wRw′` and `ν_{w′}(A) = 1`.\n\nBecause basic modal logic `K` places **no constraints** on `R`, a world `w₀` need not access itself (`w₀Rw₀` may fail) and may access *zero* worlds (`R = ∅`, a dead-end world). Consider the 1-world model `W = {w₀}`, `R = ∅`, `ν_{w₀}(P) = 0`. Since there is no `w′` with `w₀Rw′`, the universal quantifier *"for every `w′` accessible from `w₀`, `P` holds"* is **vacuously true** (`ν_{w₀}(□P) = 1`), whereas *"there exists `w′` accessible from `w₀`..."* is **vacuously false** (`ν_{w₀}(◇P) = 0`), and `ν_{w₀}(P) = 0`. Thus both `□P ⊃ P` (`T`) and `□P ⊃ ◇P` (`D`) evaluate to `1 ⊃ 0 = 0` at `w₀`, proving both invalid in `K`.',
        simpleAnswerHi:
          '1. **Kripke Interpretation और सत्य-नियम:** एक `K`-interpretation `I = ⟨W, R, ν⟩` है, जहां `W` संभावित दुनियाओं का गैर-खाली सेट है, `R` दुनियाओं के बीच पहुंच का संबंध (`wRw′`) है, और `ν_w(p) ∈ {1, 0}` हर दुनिया में आधार कथनों को सच या झूठ मान देता है। किसी दुनिया `w` पर `□A` सच है iff `w` से दिखने वाली *हर* दुनिया `w′` पर `A` सच हो; और `◇A` सच है iff *कम से कम एक* ऐसी दुनिया `w′` पर `A` सच हो।\n2. **एक ही दुनिया का Countermodel:** `W = {w₀}`, `R = ∅` (कोई दुनिया नहीं दिखती) और `ν_{w₀}(P) = 0` लेने पर `w₀` से दिखने वाली शून्य दुनियाओं पर खाली शर्त (*vacuous truth*) से `□P` सच (`1`) हो जाता है जबकि `P = 0` और `◇P = 0` रहते हैं—जिससे एक साथ `□P ⊃ P` (`T`) और `□P ⊃ ◇P` (`D`) दोनों खारिज हो जाते हैं।',
        examinerNote:
          'Providing the minimal 1-world dead-end countermodel (`W={w₀}, R=∅, ν_{w₀}(P)=0`) cleanly refutes BOTH `T` and `D` simultaneously and shows mastery of vacuous universal quantification.',
        sourceAnchor: 'Priest (2001), Ch. 2',
      },
      {
        id: 'u3_qa_medium',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Using Graham Priest’s modal semantic tableaux (Chapters 2–3), test: (a) `□(P ⊃ Q), □P ⊢ □Q` in `K`, and (b) `⊢ ◇□P ⊃ □P` first in `K`/`S4` and then in `S5`, extracting an explicit Kripke countermodel where the tableau remains open.',
        questionHi:
          'Graham Priest के modal semantic tableaux (अध्याय 2–3) की मदद से जांचें: (a) `K` में `□(P ⊃ Q), □P ⊢ □Q`, और (b) `⊢ ◇□P ⊃ □P` पहले `K`/`S4` में और फिर `S5` में—और जहां tableau खुला रहे वहां से स्पष्ट Kripke countermodel निकालें।',
        keyTermsToInclude: [
          'World-indexed tableau (A, i)',
          'Accessibility lines (i r j)',
          'Fresh-world (◇) rule',
          'Open branch countermodel',
          'S5 equivalence relation',
        ],
        answerOutline: [
          'State Priest’s tableau rules `(□)`, `(◇)`, `(¬□)`, and same-world closure.',
          'Execute closed `K` tableau for (a) `□(P ⊃ Q), □P ⊢ □Q`.',
          'Execute `K` tableau for (b) `◇□P ⊃ □P` showing it stays open, and read off the 3-world Kripke countermodel (checking it holds even in `T`/`S4`).',
          'Show how `S5` symmetry + transitivity (`2 r 1`) closes the branch.',
        ],
        modelAnswer:
          'In Priest’s modal tableau calculus (Ch. 2–3), lines pair formulas with world indices (`A, i` for true at `i`; `¬A, i` for false at `i`) and record accessibility links `i r j`. `(□)` instantiates `□A, i` to `A, j` whenever `i r j` exists on the branch; `(◇)` converts `◇A, i` into `i r j` and `A, j` for a **brand-new** world `j`; `(¬□)` converts `¬□A, i` into `◇¬A, i`. A branch closes iff `A, i` and `¬A, i` appear at the **same** world `i`.\n\n**Test (a): `□(P ⊃ Q), □P ⊢ □Q` in `K`**\n\n1. `□(P ⊃ Q), 0` [Premise 1]\n\n2. `□P, 0` [Premise 2]\n\n3. `¬□Q, 0` [Negated conclusion]\n\n4. `◇¬Q, 0` [3, `(¬□)`]\n\n5. `0 r 1` and `¬Q, 1` [4, `(◇)` — fresh world `1`]\n\n6. `P ⊃ Q, 1` [1, 5, `(□)`]\n\n7. `P, 1` [2, 5, `(□)`]\n\n8. Branching on `P ⊃ Q, 1`: Left branch adds `¬P, 1` (closes immediately against `P, 1` on Line 7); Right branch adds `Q, 1` (closes immediately against `¬Q, 1` on Line 5).\n\nSince every branch closes at world `1`, `□(P ⊃ Q), □P ⊢_K □Q` is **valid in `K`**.\n\n**Test (b): `⊢ ◇□P ⊃ □P` in `K` vs. `S5`**\n\n1. `¬(◇□P ⊃ □P), 0` [Negated target]\n\n2. `◇□P, 0` and `¬□P, 0` [1, negated conditional]\n\n3. `◇¬P, 0` [2, `(¬□)`]\n\n4. `0 r 1` and `¬P, 1` [3, `(◇)` — fresh world `1`]\n\n5. `0 r 2` and `□P, 2` [2, `(◇)` — must introduce **fresh** world `2`, distinct from `1`!]\n\n**Verdict in `K` (and `T` / `S4`):** In `K`, no arrow leaves world `2` (`2 r ...` is absent), so `□P, 2` cannot trigger any closure against `¬P, 1`. The branch stays **open**! Reading off the Kripke countermodel directly from the open branch: `W = {w₀, w₁, w₂}`, `R = {(w₀, w₁), (w₀, w₂)}`, `ν_{w₁}(P) = 0` (assigning `ν_{w₂}(P) = 1` or `0`—even with reflexive loops `0 r 0, 1 r 1, 2 r 2` and `ν_{w₂}(P) = 1` for `T`/`S4`!). Let us verify: at `w₂`, `P = 1` (and `w₂` sees only itself in `T`/`S4`, or nothing in `K`), so `□P` holds at `w₂`; hence `◇□P` holds at `w₀` via `w₀ R w₂`. Yet `w₀ R w₁` and `ν_{w₁}(P) = 0`, so `□P` is false at `w₀`, falsifying `◇□P ⊃ □P` in `K`, `T`, and `S4`!\n\n**Verdict in `S5` (`Kρστ`):** Under `S5` symmetry (`σ`) and transitivity (`τ`), `0 r 2` implies `2 r 0`, and `2 r 0` combined with `0 r 1` implies **`2 r 1`** (or directly in universal `S5`, `□P, 2` applies to every world `0, 1, 2`). Applying `(□)` to `□P, 2` along `2 r 1` adds `P, 1`, which closes immediately against `¬P, 1` on Line 4. Thus `◇□P ⊃ □P` (the contrapositive of Axiom `5`) is **valid in `S5`**.',
        simpleAnswerHi:
          '1. **Tableau के नियम और भाग (a):** नियम `(□)` हर `i r j` पर `A, j` जोड़ता है, `(◇)` एक *नया* `j` बनाकर `i r j` व `A, j` लिखता है, और `(¬□)` से `◇¬A, i` बनता है। भाग (a) में `0` पर `¬□Q` से `0 r 1` और `¬Q, 1` खुलता है, फिर दोनों `□` विश्व `1` पर उतरकर शाखा को बंद कर देते हैं (valid)।\n2. **भाग (b) — `K/S4` में खुला रहना:** `0` पर `◇□P` और `¬□P` उतारने पर `¬□P` से `0 r 1` (`¬P, 1`) बनता है, और `◇□P` के लिए ज़रूरी तौर पर एक *दूसरी* नई दुनिया `2` (`0 r 2`, `□P, 2`) खोलनी पड़ती है (वरना गलत बंद हो जाएगा)। `K` और `S4` में `2` से `1` तक पहुंच न होने से यह शाखा खुली रहती है, जिससे 3-दुनिया का countermodel (`0 R 1, 0 R 2`, `P` केवल `2` पर सच) निकलता है।\n3. **`S5` में बंद होना:** `S5` में symmetry (`0 r 1` से `1 r 0`) और transitivity (`2 r 0` व `0 r 1` से `2 r 1`) जुड़ते ही `□P, 2` से `P, 1` उतर आता है और शाखा `¬P, 1` से टकराकर बंद हो जाती है।',
        examinerNote:
          'Explicitly note on Line 5 why `◇□P, 0` MUST introduce a *new* world `2` rather than reusing world `1`, and show how `S5` bridges `0 r 2` + `0 r 1` to `2 r 1` to close against `¬P, 1`.',
        sourceAnchor: 'Priest (2001), Ch. 2–3',
      },
      {
        id: 'u3_qa_long',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine the hierarchy of Normal Modal Logics (`K, D, T, B, S4, S5`) in Graham Priest’s *An Introduction to Non-Classical Logic* (Chapters 2–3), detailing how accessibility constraints govern modal theorems and evaluating philosophical interpretations of possible worlds across non-alethic modalities and ontological debates (Lewisian Realism vs. Actualist Ersatzism).',
        questionHi:
          'Graham Priest की *An Introduction to Non-Classical Logic* (अध्याय 2–3) में सामान्य modal logics (`K, D, T, B, S4, S5`) की श्रेणी का आलोचनात्मक परीक्षण करें—यह दिखाते हुए कि पहुंच की शर्तें modal सिद्धांतों को कैसे तय करती हैं, और गैर-alethic उपयोगों तथा Lewisian Realism बनाम Actualist Ersatzism की बहस का मूल्यांकन करें।',
        keyTermsToInclude: [
          'Kripke frame ⟨W, R⟩',
          'Seriality (η / D), Reflexivity (ρ / T), Symmetry (σ / B), Transitivity (τ / 4)',
          'System S5 (equivalence relation)',
          'Alethic / Epistemic / Deontic modalities',
          'Concrete Modal Realism vs. Ersatzism',
          'Primitive modality circularity & Humphrey objection',
        ],
        answerOutline: [
          'Introduce normal modal logic K (Distribution axiom + Necessitation) and frame-based extension methodology.',
          'Systematically map all 5 frame properties (`η, ρ, σ, τ, Euclidean`) to axioms (`D, T, B, 4, 5`) and inclusion lattice (`K ⊂ D ⊂ T ⊂ B/S4 ⊂ S5`).',
          'Evaluate non-alethic applications (Deontic drops T for D; Epistemic keeps T, disputes 4/5; Temporal asymmetries).',
          'Synthesize the metaphysical debate over possible worlds: Lewis’s concrete modal realism vs. Plantinga/Adams/Stalnaker ersatzism vs. modal fictionalism.',
        ],
        modelAnswer:
          'In *An Introduction to Non-Classical Logic* (2001, Chapters 2–3), Graham Priest demonstrates how possible-world semantics transforms modal philosophy from vague intuition into precise model theory. Rather than altering the meaning of classical truth-functional operators, normal modal logics evaluate `□` (*necessity*) and `◇` (*possibility*) over a **Kripke frame `⟨W, R⟩`**—a non-empty set of worlds `W` ordered by an accessibility relation `R`—where varying structural constraints on `R` systematically generate distinct modal systems.\n\n**1. Base System `K` and Frame Correspondence Hierarchy:** **System `K`** imposes zero restrictions on `R`, validating only formulas true across *all* Kripke frames. It characterizes normality via **Distribution (`K`: `□(A ⊃ B) ⊃ (□A ⊃ □B)`)** and the **Necessitation Rule (`⊨ A ⇒ ⊨ □A`)**, while semantic tableaux test validity by pairing formulas with world indices (`A, i`) and accessibility arrows (`i r j`), spawning fresh worlds for `(◇)` and closing solely on same-world contradictions. Extending `K` by constraining `R` adds exact characteristic axioms and corresponding tableau closure rules (Priest Ch. 3):\n\n- **Seriality (`η`: `∀w ∃w′ wRw′`) → System `D` (`Kη`)**: Ensuring every world accesses at least one world prevents vacuous necessity at dead-end worlds, validating **`D`: `□A ⊃ ◇A`**.\n\n- **Reflexivity (`ρ`: `∀w wRw`) → System `T` (`Kρ`)**: Because every world accesses itself, necessity entails actuality, validating **`T`: `□A ⊃ A`** (and hence `D`, since `ρ` entails `η`).\n\n- **Symmetry (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`) → System `B` (`Kρσ`)**: Adding symmetry to `T` means any reachable world can look back to the original world, validating Brouwer’s schema **`B`: `A ⊃ □◇A`**.\n\n- **Transitivity (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`) → System `S4` (`Kρτ`)**: Adding transitivity to `T` collapses two-step reachability, validating **`4`: `□A ⊃ □□A`** (so necessity cannot be contingent).\n\n- **Equivalence Relation (`ρ + σ + τ`, or `ρ + Euclidean`) → System `S5` (`Kρστ`)**: Combining reflexivity, symmetry, and transitivity (equivalently adding Euclidean condition `5`: `◇A ⊃ □◇A` to `T`) turns `R` into a universal partition across connected clusters, collapsing all iterated modalities down to a single modal operator (`◇□P ⊃ □P` holds in `S5` yet fails in `S4`).\n\nCrucially, `S4` and `B` remain incomparable extensions of `T`. In a reflexive, transitive, non-symmetric frame (`w₀ R w₁` with `w₁` seeing only itself, `P = 1` at `w₀`, `P = 0` at `w₁`), `S4` falsifies `P ⊃ □◇P` (`B`). Conversely, in a reflexive, symmetric, non-transitive frame (`w₀ ↔ w₁ ↔ w₂` without `w₀ R w₂`, `P = 1` at `w₀, w₁` and `P = 0` at `w₂`), `B` falsifies `□P ⊃ □□P` (`4`). Only `S5` unifies both branches.\n\n**2. Non-Alethic Interpretations: Why One Modal Logic Cannot Rule All Domains:** Priest emphasizes that no single axiom set suits every philosophical use of `□`. Under **alethic (metaphysical/logical) modality**, `T` holds automatically (what is logically necessary cannot be false) and `S5` is standard—though Hugh Chandler and Nathan Salmon challenged `S4` using material-origin Sorites arguments suggesting `w₀Rw₁Rw₂` need not preserve origin across chains (`B` without `S4`). By contrast, under **deontic logic** (`OA` = *"it is obligatory that `A`"*, `PA` = *"it is permitted that `A`"*), **Axiom `T` (`OA ⊃ A`) must be rejected** because human agents routinely violate moral duties! Instead, deontic logic drops back to **`KD` (`D`: `OA ⊃ PA`)**, demanding only seriality so morally ideal accessible worlds exist without requiring the actual world to be ideal. Under **epistemic logic** (`K_a A` = *"agent `a` knows `A`"*), factivity validates **`T` (`K_a A ⊃ A`)**, yet **`4` (`K_a A ⊃ K_a K_a A`, the KK-principle)** and **`5` (`~K_a A ⊃ K_a ~K_a A`, negative introspection)** trigger intense debate between internalists and externalists—while `K` itself already presupposes idealized logical omniscience. **Temporal logic** distinguishes future (`G`: *"always will be"*) and past (`H`: *"always was"*), breaking symmetry (`σ`) completely and separating deterministic linear time from branching futures.\n\n**3. Metaphysical Interpretations of Possible Worlds:** Beyond domain applications lies the ontological question: *what are the elements of `W`?* Three principal frameworks compete (surveyed across Priest Ch. 2 and Melia 2014). First, **David Lewis’s Concrete Modal Realism** takes possible worlds literally as real, causally and spatiotemporally isolated concrete universes on a par with ours; `"actual"` functions purely as an indexical like `"here"` or `"now"`. Lewis’s bold payoff is **ideological reduction**: modality disappears completely into ordinary first-order quantification over concrete worlds (`◇P` simply means `∃w (P holds at w)`). Critics respond with the **"Incredulous Stare"** and Kripke’s **Humphrey Objection** (analyzing *"Humphrey could have won"* via a distinct *counterpart* winning in another universe changes the subject from Humphrey himself to someone else).\n\nSecond, **Actualist Ersatzism** (Robert Adams, Alvin Plantinga, Robert Stalnaker) preserves common-sense ontology—only *one* concrete universe exists—while constructing "worlds" out of abstract entities residing inside the actual world (maximal consistent sets of propositions, world-stories, or uninstantiated states of affairs). Yet Ersatzism pays a heavy ideological price: defining a world as *"maximally consistent"* presupposes **primitive modality** (what it means for propositions to be *jointly possible*), making Kripke semantics non-reductive! Third, **Modal Fictionalism** (Gideon Rosen) preserves actualism without committing to abstract worlds by treating modal discourse as true *"according to the useful fiction of concrete worlds"*, though fictionalism inherits tricky consistency worries when unpacking *"according to the fiction"* modally.\n\nUltimately, Priest’s Ch. 2–3 framework shows why modal logic is both mathematically unified and philosophically plural: Kripke frames clarify the exact deductive commitments of any modal concept—whether logical necessity, moral duty, epistemic certainty, or temporal order—forcing metaphysicians, ethicists, and epistemologists to state transparently which accessibility rules and ontological prices they are willing to pay.',
        simpleAnswerHi:
          '1. **Frame शर्तों और Modal प्रणाली का क्रम:** आधार प्रणाली `K` से शुरू होकर पांच ज्यामितीय गुण अलग-अलग axioms तय करते हैं—Seriality (`η` → `D`), Reflexivity (`ρ` → `T`), Symmetry (`σ` → `B`), Transitivity (`τ` → `4`), और सभी का मेल (`ρ+σ+τ` → `S5`, जहां `S4` और `B` आपस में किसी एक में नहीं समाते)।\n2. **गैर-Alethic अनुप्रयोग:** Deontic logic में इंसान के कर्तव्य चूकने के कारण `T` को छोड़कर `D` (`OA ⊃ PA`) रखा जाता है; Epistemic logic ज्ञान के तथ्यपरक होने से `T` तो रखती है पर `4/5` (KK-principle) पर बहस करती है; और समय वाले तर्क में अतीत-भविष्य की असमानता काम करती है।\n3. **संभव दुनियाओं की सत्तामीमांसा:** David Lewis अनेक वास्तविक भौतिक दुनियाओं को मानकर modality को पूरी तरह घटा देते हैं (`ontology` की कीमत पर `ideology` की बचत), जबकि Plantinga/Adams/Stalnaker जैसे Actualist Ersatzists एक ही असली दुनिया रखते हैं पर ‘संगत/संभव होना’ जैसी आदिम modal समझ नहीं छोड़ पाते।',
        examinerNote:
          'A premier 20-mark DU answer balances technical precision (exact symbols `η, ρ, σ, τ`, `S4` vs `B` incomparability, `D` in deontic logic) with philosophical evaluation (Lewis’s reduction vs. Humphrey/Incredulous Stare, Ersatzism’s primitive-modality circle).',
        sourceAnchor: 'Priest (2001), Ch. 2–3; Melia (2014), Modality',
      },
      {
        id: 'u4_qa_short',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain H. P. Grice’s Cooperative Principle and its four categories of maxims (*"Logic and Conversation"*, pp. 26–37), illustrating with an example how **flouting** a maxim generates a conversational implicature.',
        questionHi:
          'H. P. Grice के Cooperative Principle और उनके चार maxim वर्गों (*“Logic and Conversation”*, pp. 26–37) को समझाएं, और एक उदाहरण से दिखाएं कि किसी maxim को **flout** करने से conversational implicature कैसे निकलता है।',
        keyTermsToInclude: [
          'Cooperative Principle',
          'Quantity / Quality / Relation / Manner',
          'Flouting',
          'Conversational implicature',
          'Grice (1989)',
        ],
        answerOutline: [
          'State Grice’s Cooperative Principle accurately.',
          'List all four Kantian maxim categories with their core sub-maxims.',
          'Contrast covert violation with blatant flouting and walk through one canonical Gricean example (e.g., recommendation letter / tautology / petrol exchange).',
        ],
        modelAnswer:
          'In *"Logic and Conversation"* (*Studies in the Way of Words*, 1989, pp. 26–37), H. P. Grice argues that rational conversation obeys a tacit norm—the **Cooperative Principle**: *"Make your conversational contribution such as is required, at the stage at which it occurs, by the accepted purpose or direction of the talk exchange in which you are engaged."* Four Kantian maxim categories unpack this principle:\n\n1. **Quantity:** Be as informative as required (and no more informative than required).\n\n2. **Quality:** Try to make your contribution true (say neither what you believe false nor what lacks adequate evidence).\n\n3. **Relation:** Be relevant.\n\n4. **Manner:** Be perspicuous (avoid obscurity and ambiguity; be brief and orderly).\n\nConversational implicatures arise both from straightforward adherence (*"I am out of petrol"* — *"There is a garage round the corner"*, implicating it is open) and from **flouting** a maxim—blatantly violating it on the literal surface so the hearer infers a cooperative non-literal point. For example, a philosophy reference saying only *"Mr. X’s command of English is excellent and his attendance has been regular"* blatantly flouts **Quantity** (giving far too little philosophical assessment). Assuming the referee remains cooperative yet truthful, the reader infers the **conversational implicature**: *"Mr. X is no good at philosophy."* Similarly, tautologies like *"War is war"* flout Quantity to highlight an unstated truism.',
        simpleAnswerHi:
          '1. **Cooperative Principle:** Grice (1989) के अनुसार हर तार्किक बातचीत इस अनकहे नियम पर चलती है कि आप बातचीत के उस मोड़ पर अपने योगदान को उसके साझा उद्देश्य के अनुरूप रखें।\n2. **चार कांटियन वर्ग:** (1) **Quantity** (न कम न ज़्यादा, ठीक ज़रूरत भर सूचना दें), (2) **Quality** (सच बोलें, बिना सबूत के दावा न करें), (3) **Relation** (प्रासंगिक रहें), और (4) **Manner** (साफ, संक्षिप्त और क्रम से बोलें)।\n3. **Flouting बनाम चुपके उल्लंघन:** झूठ बोलना नियम को चुपके से तोड़ना है, जबकि **flouting** में नियम को खुलेआम तोड़ा जाता है ताकि श्रोता छिपा अर्थ समझे—जैसे दर्शनशास्त्र की सिफारिश में सिर्फ अच्छी अंग्रेजी और नियमित उपस्थिति लिखना (Quantity का flouting) बताता है कि छात्र दर्शनशास्त्र में कमजोर है।',
        examinerNote:
          'Keep the contrast between **flouting** (overt, meant to be noticed) and **quiet violation** (deceptive lying) crisp, and name the exact maxim flouted in your example.',
        sourceAnchor: 'Grice (1989), pp. 26–37',
      },
      {
        id: 'u4_qa_medium',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Explain why standard first-order predicate logic struggles to formalize natural-language quantification such as *"Every bottle is empty"* and *"Most philosophers drink coffee"*, drawing on Borg and Lepore (2001) on **restricted quantification** and **generalized quantifiers**.',
        questionHi:
          'Borg और Lepore (2001) के **restricted quantification** और **generalized quantifiers** के आधार पर समझाएं कि मानक first-order predicate logic *“Every bottle is empty”* और *“Most philosophers drink coffee”* जैसे प्राकृतिक भाषा के वाक्यों को ढालने में क्यों संघर्ष करती है।',
        keyTermsToInclude: [
          'Unrestricted unary quantifiers',
          'Restricted quantification',
          'Domain restriction',
          'Generalized quantifiers',
          'Non-first-orderizability of "most"',
          'Conservativity',
        ],
        answerOutline: [
          'Contrast English binary NP-VP structure with FOL’s unary unrestricted syntax (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`).',
          'Explain contextual domain restriction for ordinary quantifiers ("Every bottle is empty").',
          'Prove why proportional determiners like `"most"` cannot be expressed in pure first-order logic.',
          'Present binary generalized quantifiers `Q(A, B)` and the conservativity property.',
        ],
        modelAnswer:
          'Standard first-order predicate logic (FOL) analyzes quantifiers using two **unary, domain-wide operators**—`∀x` (*for every object in the universe*) and `∃x` (*for at least one object in the universe*). As Emma Borg and Ernie Lepore explain in *"Symbolic Logic and Natural Language"* (2001), this regimentation creates three acute mismatches with natural-language quantification.\n\n**1. Syntactic Asymmetry:** English groups determiners directly with common nouns as syntactic constituents (`[Every dog] [barks]`, `[Some dog] [barks]`). Yet standard FOL dissolves that constituent completely, switching connectives depending on the quantifier: universals demand a material conditional (`∀x (Dx ⊃ Bx)`), whereas existentials demand a conjunction (`∃x (Dx · Bx)`). Worse, vacuous cases make `∀x (Ux ⊃ Bx)` (*"Every unicorn barks"*) trivially true whenever zero unicorns exist, diverging from ordinary presuppositional intuitions.\n\n**2. Contextual Domain Restriction:** Suppose someone opens a refrigerator and states *"Every bottle is empty."* Taken strictly as an unrestricted FOL quantifier ranging over the entire cosmos (`∀x (Bx ⊃ Ex)`), that claim would be blatantly false due to full bottles sitting in stores worldwide! Natural-language quantifiers therefore rely on **restricted quantification**—implicitly narrowing the evaluation domain (`[∀x : Bx · Rx] Ex`) to contextually relevant bottles (`R`). Scholars debate whether this restriction sits inside syntactic Logical Form as a hidden indexical variable (Stanley & Szabó) or arises pragmatically via Gricean free enrichment.\n\n**3. Expressive Incompleteness and Generalized Quantifiers (`Most`):** Most decisively, pure FOL cannot even *translate* common natural-language determiners such as **`"Most"`**, `"More than half"`, or `"Finitely many"`. Consider *"Most philosophers drink coffee"*: neither `∀x (Px ⊃ Cx)` (too strong: requires 100%) nor `∃x (Px · Cx)` (too weak: satisfied by a single coffee-drinking philosopher) works, and standard metalogical theorems (Mostowski 1957; Barwise & Cooper 1981) prove that cardinality comparison `card(P ∩ C) > card(P − C)` is **provably inexpressible** by any finite first-order formula using `∀`, `∃`, and truth-functional connectives!\n\n**The Solution — Binary Generalized Quantifiers:** Following Mostowski and Barwise & Cooper, Borg & Lepore model natural-language determiners uniformly as **binary generalized quantifiers `Q(A, B)`** relating two subsets of the domain: the **restrictor set `A`** (noun phrase) and the **nuclear scope `B`** (verb phrase). Thus `Every(A, B)` holds iff `A ⊆ B`; `Some(A, B)` holds iff `A ∩ B ≠ ∅`; `No(A, B)` holds iff `A ∩ B = ∅`; and `Most(A, B)` holds iff `card(A ∩ B) > card(A − B)`. Moreover, genuine determiners satisfy **conservativity** (`Q(A, B) ≡ Q(A, A ∩ B)`): evaluating *"Most philosophers drink coffee"* requires examining *only* philosophers (`A`), explaining both grammatical unity and natural cognitive efficiency.',
        simpleAnswerHi:
          '1. **Unary बनाम Binary संरचना:** मानक FOL में केवल पूरे ब्रह्मांड पर चलने वाले दो एकल चिह्न `∀x` और `∃x` हैं, जो अंग्रेजी के एक जैसे `[Det N] [VP]` ढांचे को ‘सभी’ के लिए `⊃` और ‘कुछ’ के लिए `·` जैसी दो अलग-अलग बनावटों में तोड़ देते हैं।\n2. **संदर्भ से सीमित दायरा:** ‘Every bottle is empty’ पूरे ब्रह्मांड की बोतलों के बजाय उस कमरे या फ्रिज की बोतलों की बात करता है, जिसे बिना संदर्भ-सीमा (*contextual domain restriction*) के FOL सीधे नहीं पकड़ पाता।\n3. **‘Most’ और Generalized Quantifiers:** आनुपातिक शब्द ‘most’ (`card(F ∩ G) > card(F − G)`) को सीमित `∀` और `∃` सूत्रों में बदला ही नहीं जा सकता। इसलिए `Q(A, B)` जैसे द्वि-स्तरीय समुच्चय-संबंध और उनका *conservativity* नियम (`Q(A, B) ≡ Q(A, A ∩ B)`) प्राकृतिक भाषा का सही मॉडल देते हैं।',
        examinerNote:
          'Be sure to mention ALL three issues from Borg & Lepore (unary vs binary syntax, contextual domain restriction, and non-first-orderizability of `"most"`), plus conservativity (`Q(A, B) ≡ Q(A, A ∩ B)`).',
        sourceAnchor: 'Borg & Lepore (2001), "Symbolic Logic and Natural Language"',
      },
      {
        id: 'u4_qa_long',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the debate over **Names and Definite Descriptions** from Frege and Russell to Kripke (drawing on Borg & Lepore 2001 and Grice 1989): reconstruct Russell’s Theory of Descriptions with scope ambiguity, assess Strawson’s and Donnellan’s pragmatic critiques, and examine Kripke’s modal, semantic, and epistemic arguments for rigid designation.',
        questionHi:
          'Frege और Russell से लेकर Kripke तक **Names और Definite Descriptions** की बहस (Borg & Lepore 2001 तथा Grice 1989 के आधार पर) का आलोचनात्मक मूल्यांकन करें: Russell का विवरण सिद्धांत व scope ambiguity, Strawson व Donnellan की व्यावहारिक आलोचना, और rigid designation के लिए Kripke के modal, semantic व epistemic तर्कों का परीक्षण करें।',
        keyTermsToInclude: [
          'Theory of Descriptions',
          'Incomplete symbol',
          'Primary vs. secondary occurrence',
          'Presupposition (Strawson) / Referential-Attributive (Donnellan)',
          'Descriptivism',
          'Rigid designator',
          'Necessary a posteriori',
          'Causal-historical chain',
        ],
        answerOutline: [
          'Frame the core problem: why names and definite descriptions look deceptively similar in subject-predicate grammar ("Scott is human" vs. "The author of Waverley is human").',
          'Present Russell’s tripartite quantificational analysis (`∃x (Fx · ∀y(Fy ⊃ y=x) · Gx)`), solving empty terms, negative existentials, identity puzzles, and primary/secondary negation scope.',
          'Evaluate Strawson’s presupposition failure and Donnellan’s referential vs. attributive distinction (showing Gricean pragmatic counter-replies).',
          'Reconstruct Kripke’s three arguments against Frege-Russell Descriptivism (Modal rigidity, Semantic Gödel–Schmidt, Epistemic Hesperus–Phosphorus) and assess rigidified-description replies.',
        ],
        modelAnswer:
          'In surface English grammar, proper names (*"Scott"*, *"Aristotle"*) and definite descriptions (*"the author of Waverley"*, *"the present King of France"*) occupy identical subject slots. A central triumph of twentieth-century philosophical logic—surveyed by Emma Borg and Ernie Lepore in *"Symbolic Logic and Natural Language"* (2001)—lies in exposing their radically different logical structures.\n\n**1. Russell’s Theory of Definite Descriptions (1905):** Before Russell, naive reference theories treated definite descriptions as singular names denoting objects—creating three severe paradoxes: (a) **Empty Descriptions**: if *"the present King of France"* has no referent, why is *"The present King of France is bald"* meaningful, and must we invoke Meinong’s bloated ontology of subsistent non-existent kings? (b) **Negative Existentials**: saying *"The round square does not exist"* seems either meaningless or self-contradictory if `"the round square"` must refer in order to be denied existence; (c) **Substitutivity in Belief Contexts**: George IV wished to know whether Scott was the author of *Waverley*, yet he surely was not asking whether Scott was Scott! \n\nRussell solved all three puzzles by declaring definite descriptions **incomplete symbols** having no independent meaning in isolation, disappearing entirely when unpacked into quantifiers and identity: *"The `F` is `G`"* translates as **`∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`**—asserting (1) existence (`∃x Fx`), (2) uniqueness (`∀y (Fy ⊃ y = x)`), and (3) predication (`Gx`). Because there is no King of France, *"The present King of France is bald"* is meaningful yet straightforwardly **false** (no Meinongian objects needed!), and *"The round square does not exist"* becomes the true negated existential `~∃x (Rx · ∀y (Ry ⊃ y = x))`.\n\nCrucially, Russell resolves apparent failures of the Law of Excluded Middle via **scope ambiguity** between **primary occurrence** (wide scope) and **secondary occurrence** (narrow scope). *"The present King of France is not bald"* splits into: (i) **Primary**: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` — **FALSE** (asserting there exists a non-bald king); and (ii) **Secondary**: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` — **TRUE** (denying there exists a bald king). Likewise, George IV’s curiosity takes secondary scope outside his knowledge puzzle, dissolving trivial identity.\n\n**2. Pragmatic Critiques — Strawson, Donnellan, and the Gricean Defense:** Two major objections challenge Russell’s purely semantic account. First, **P. F. Strawson ("On Referring", 1950)** charged Russell with confusing *sentences* with *uses of sentences*: when someone utters *"The King of France is wise"*, existence is **presupposed**, not asserted—yielding a **truth-value gap** (neither true nor false) when no king exists. Second, **Keith Donnellan (1966)** separated **attributive uses** (*"Smith’s murderer is insane"*—referring to whoever fits the description) from **referential uses** (*"The man drinking a martini is happy"*—successfully picking out a specific guest at a party even if his glass holds plain water!). Pro-Russellians (including Kripke and Gricean defenders) reply via Grice’s **semantics/pragmatics divide** and **Modified Occam’s Razor** (Unit 4.1): semantically, the proposition strictly *expressed* by `"The man drinking a martini is happy"` remains Russellian and false if the glass holds water, while the speaker successfully *speaker-refers* and **conversationally implicates** a true singular proposition about that guest via Quantity and Relation!\n\n**3. Descriptivism About Proper Names and Kripke’s Refutation:** While Russell eliminated definite descriptions into quantifiers, both Frege and Russell treated ordinary proper names (*"Aristotle"*, *"Hesperus"*) as **disguised definite descriptions** (leaving only bare demonstratives `"this"`/`"that"` as logically proper names, while John Searle softened the view into *cluster descriptivism* requiring only a weighted disjunction of descriptions). In *Naming and Necessity* (examined in Borg & Lepore 2001), **Saul Kripke** demolished both single-description and cluster descriptivism via three decisive arguments:\n\n- **The Modal Argument (Rigid Designation):** If `"Aristotle"` meant `"the teacher of Alexander the Great"` (or even a cluster like *"the Stagira-born philosopher who taught Alexander and wrote Metaphysics"*), then `"Aristotle might not have taught Alexander"` would turn an empirical contingency into a contradiction against `"Aristotle might not have been Aristotle"`. Proper names are **rigid designators**: they pick out the *exact same individual* across every counterfactual possible world in which that individual exists (without thereby claiming Aristotle exists necessarily). Ordinary contingent descriptions are **non-rigid** (someone else could have taught Alexander).\n\n- **The Semantic Argument (Ignorance and Error):** Speakers successfully refer to `"Feynman"` knowing no unique description separating Feynman from Gell-Mann (*ignorance*), and refer to `"Gödel"` even if every speaker believes *"Gödel proved the incompleteness of arithmetic"* when a man named Schmidt actually wrote the proof and Gödel stole it (*error*): `"Gödel"` still refers to Gödel, never Schmidt! Reference passes through a **causal-historical chain** rooted in an initial naming baptism, not descriptive satisfaction.\n\n- **The Epistemic Argument (Necessary *a posteriori*):** Under rigid designation, if `a = b` holds actually, then `□(a = b)` holds necessarily (since `∀x □(x = x)` plus Indiscernibility of Identicals transfers across rigid names). Thus `"Hesperus is Phosphorus"` is **metaphysically necessary** yet **empirically *a posteriori***, overturning descriptivist assumptions that necessity aligns with *a priority*.\n\n**4. Descriptivist Counter-Moves and Verdict:** Sophisticated descriptivists attempt **rigidified descriptions** (*"the actual teacher of Alexander"*), locking reference across counterfactual worlds to whoever actually holds the title, or **causal descriptivism** (identifying `"N"` with `"the person standing at the origin of our causal chain for `N`"`). Yet Borg & Lepore note that rigidified descriptions still collapse before the **Gödel–Schmidt** semantic test (in the *actual* world, Schmidt satisfies *"the actual prover"*, yet our name `"Gödel"` still names Gödel!), while causal descriptivism tacitly presupposes Kripke’s causal theory rather than replacing it. Together, Grice’s pragmatics, generalized quantifiers, Russell’s logical paraphrase, and Kripke’s direct reference show that formal logic illuminates natural language not by replacing it blindly, but by teasing apart semantic truth conditions, quantifier domains, conversational implicatures, and causal reference.',
        simpleAnswerHi:
          '1. **Russell का सिद्धांत और Scope Ambiguity:** सतही व्याकरण में नाम और ‘the F’ एक जैसे दिखते हैं, पर Russell ‘the F is G’ को एक अधूरा प्रतीक मानकर `∃x (Fx · ∀y(Fy ⊃ y=x) · Gx)` में बदलते हैं—जिससे खाली शब्दों की समस्या हल होती है और ‘फ्रांस का राजा गंजा नहीं है’ में primary (`False`) बनाम secondary (`True`) scope का फर्क साफ होता है।\n2. **Strawson और Donnellan की आलोचना तथा Gricean बचाव:** Strawson पूर्वधारणा टूटने पर वाक्य को सत्य-शून्य बताते हैं और Donnellan referential बनाम attributive इस्तेमाल अलग करते हैं, पर Grice के *conversational implicature* के ज़रिए Russell के semantic विश्लेषण का बचाव किया जाता है कि संदर्भ का इशारा pragmatic बात है।\n3. **Kripke का अंतिम प्रहार:** Kripke तीन तर्कों से Frege–Russell descriptivism को तोड़ते हैं—**Modal** (‘Aristotle’ rigid designator है जबकि ‘सिकंदर का गुरु’ नहीं), **Semantic** (Gödel–Schmidt उदाहरण दिखाता है कि नाम तथ्य से नहीं बल्कि causal-historical कड़ी से जुड़ता है), और **Epistemic** (‘Hesperus = Phosphorus’ *necessary a posteriori* है)—जिसने आधुनिक भाषा-दर्शन की दिशा बदल दी।',
        examinerNote:
          'This flagship essay weaves together ALL three Unit 4 topics cleanly: Russell’s quantificational elimination + scope ambiguity, Gricean pragmatics defending Russell against Strawson/Donnellan, and Kripke’s rigid-designation refutation of descriptivism (with the `"actual F"` rebuttal).',
        sourceAnchor: 'Grice (1989), pp. 22–40; Borg & Lepore (2001)',
      },
    ],
  },
};

export default suite;
