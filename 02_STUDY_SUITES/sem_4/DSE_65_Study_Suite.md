# DSE 65: On Conditionals
**DU M.A. Philosophy · Semester 4** · *Guide Words: Truth-Functional Implication, Pragmatic Assertibility, Possible Worlds, and Suppositional Theory*

---

## 1. Orientation: What Is This Philosophy?

### In Simple English (Before Any Jargon)

Everyday speech runs on "if" sentences: "If it rains, the match is cancelled," or "If Oswald hadn’t shot Kennedy, someone else would have." They seem totally ordinary until logic tries to pin down when an "if... then" statement is true! Standard logic treats "If A, then B" as true whenever A is false—meaning "If the moon is made of cheese, then 2+2=5" comes out logically true! Clearly something goes badly wrong when formal logic meets natural conversation. Across four units, this course tests four big attempts to make sense of conditionals: Paul Grice’s conversational rules, Frank Jackson’s probability-based assertibility, Robert Stalnaker’s possible-world scenarios, and Dorothy Edgington’s bold claim that conditionals aren’t really true or false at all—they express hypothetical degrees of confidence.

DSE 65 investigates one of the most persistent puzzles in philosophy of language and philosophical logic: what do ordinary conditional sentences of the form “If A, then B” mean, and under what conditions are they true, assertible, or rationally credible? Classical propositional logic identifies “if... then...” with the truth-functional material conditional (A ⊃ B, equivalent to ¬A ∨ B). Yet natural-language reasoning immediately resists this identification: we do not ordinarily accept “If the moon is made of green cheese, then Caesar crossed the Rubicon” simply because its antecedent is false, nor do we treat “If Oswald didn’t kill Kennedy, someone else did” and “If Oswald hadn’t killed Kennedy, someone else would have” as interchangeable. Across post-1950s analytic philosophy, four rival research programmes emerged to resolve this tension—ordinary-language critique and Gricean pragmatics, probabilistic assertibility defenses of the material hook, possible-world semantics for indicative and counterfactual conditionals, and non-truth-conditional suppositional theories.

### Why It Matters
Conditionals sit at the nerve centre of human rationality. Every scientific law, legal rule, causal explanation, moral deliberation, and Bayesian belief update depends on hypothetical reasoning. Resolving the puzzle of conditionals also tests the boundary between semantics (what a sentence literally states as its truth-conditions) and pragmatics (what a speaker conveys or is warranted in asserting in context). If indicative conditionals turn out to lack truth-conditions altogether—as suppositional expressivists contend—then standard truth-conditional semantics faces a deep challenge whenever conditionals are negated, conjoined, disjoined, or quantified over.

### How the 4 Units Connect
The four units trace a continuous post-1950s dialectical progression. Unit 1 opens with the classical truth-functional hook (A ⊃ B), its notorious paradoxes of material implication, P. F. Strawson’s ordinary-language rejection of the hook, M. Clark’s defence of truth-functional conditionals, and H. P. Grice’s pragmatic rescue via conversational implicature. Unit 2 asks whether Grice’s rescue suffices: Frank Jackson replaces cancellable conversational implicatures with a conventional assertibility condition tied to robustness and conditional probability Pr(B | A), K. A. Appiah challenges Jackson’s pairing of material truth-conditions with probabilistic assertibility, and Adam Rieger mounts a fresh defense of the “simple” material theory. Unit 3 shifts from the material hook to intensional semantics: Robert Stalnaker unifies indicative and counterfactual conditionals via a selection function f(A, w) while separating them pragmatically through the conversational context set, and Kai von Fintel surveys subjunctive/counterfactual semantics, modal horizons, and “fake” past-tense morphology. Unit 4 asks whether conditionals have truth-conditions at all: Dorothy Edgington develops the non-truth-conditional suppositional theory grounded in conditional probability, and Max Kölbel presses the Frege–Geach challenge of conjunctions and quantified compounds of conditionals.

### Basic-to-Expert Progression Ladder

| Tier | Core Focus | Competency Target | Diagnostic Check |
|---|---|---|---|
| **Basic** | Truth-tables, material paradoxes, and intuitive indicative vs. subjunctive contrasts | Distinguish the truth-table of A ⊃ B from everyday conditional usage, state the false-antecedent and true-consequent paradoxes, and recognize the difference between indicative and counterfactual conditionals. | Can you explain why ¬A ⊢ A ⊃ B and B ⊢ A ⊃ B hold classically yet strike ordinary speakers as bizarre? |
| **Intermediate** | Semantics–pragmatics splits, assertibility conditions, and selection functions | Reconstruct Grice’s Maxim of Quantity explanation, Jackson’s robustness criterion Pr(B | A), Stalnaker’s selection function f(A, w) plus context set, and Edgington’s suppositional Equation. | Can you explain why Pr(A ⊃ B) can approach 1 when Pr(A) is near 0 even though Pr(B | A) is near 0? |
| **Advanced** | Cross-theory polemics, cancellability tests, and counterfactual morphology | Evaluate Jackson’s non-cancellability objection to Grice, Appiah’s critique of Jackson’s Equivalence Thesis, Stalnaker’s account of “reasonable inference” vs. validity, and von Fintel’s analysis of fake past tense. | Can you show why Stalnaker treats “A ∨ B, therefore if ¬A then B” as a reasonable inference without making it semantically valid? |
| **Expert** | Meta-semantic minimalism, Lewisian triviality pressures, and embedding puzzles | Assess Rieger’s simplicity defense against intensional alternatives, trace how triviality pressures motivate Edgington’s non-truth-conditionalism, and reconstruct Kölbel’s critique of Edgington on conjunctions and quantified conditionals. | Can you articulate why Kölbel thinks quantified conditionals (e.g., “Every student passed if they studied”) pose a deeper problem for Edgington than negated or disjoined conditionals? |

---

## 2. Unit-Wise 5-Layer Concepts, Arguments & Lexicon

### Unit 1: Conditionals and Natural Language

#### Start Here — In Simple English (Basics)
In your first logic class, you learn a surprising rule for "If A, then B": it is false ONLY when A is true and B is false, and automatically true whenever A is false! That creates wild paradoxes—it makes "If I am a billionaire, then pigs fly" sound true just because I am not a billionaire. Can we fix this gap between textbook logic and normal English? P. F. Strawson thinks the textbook rule simply misses how real people argue. Paul Grice replies with a clever defense: the textbook rule IS right, and we just sound weird saying "If A, then B" when we already know A is false because it breaks everyday rules of helpful conversation.

Examines the classical truth-functional analysis of “If P, then Q” as material implication (P ⊃ Q), the paradoxes of material implication, P. F. Strawson’s ordinary-language critique (1952, pp. 78–90), M. Clark’s defence of truth-functional factual conditionals in “Ifs and hooks” (1971), and H. P. Grice’s pragmatic defence of the material conditional via conversational implicature (1989, pp. 22–40 & 58–85).

#### Essential Readings — Simple-to-Deep Takeaways

- **Strawson, P. F. (1952). Truth Functional Constants and Ordinary Words (Introduction to Logical Theory).**
  - *In Simple English:* P. F. Strawson warns against forcing crisp courtroom logic symbols onto messy everyday English words. When we say "If it rains, the streets get wet," we mean there is a genuine connection or reason linking rain to wetness—not merely that "it isn’t raining" happens to be a fact in the universe.
  - *Deeper Philosophical Point:* Strawson critiques truth-functional reductionism by arguing that ordinary indicative "if" requires a non-truth-functional ground or inferential link between antecedent and consequent. Treating "if" as the material conditional (A ⊃ B) collapses crucial semantic distinctions and generates the paradoxes of material implication.
- **Grice, H. P. (1989). Logic and Conversation & Indicative Conditionals (Studies in the Way of Words).**
  - *In Simple English:* Paul Grice defends textbook logic using conversational etiquette! Suppose I know my keys are in my pocket, yet I tell you, "If my keys aren’t in my pocket, they’re on Mars." Technically true, says Grice—just terribly misleading, because helpful speakers shouldn’t give weaker, confusing hints when they already know the stronger direct truth.
  - *Deeper Philosophical Point:* Grice separates semantic truth-conditions (identifying "if" with A ⊃ B) from pragmatic conversational implicature governed by the Cooperative Principle and Maxim of Quantity. His "Indirectness Condition" explains why asserting "If A, B" implicates non-truth-functional evidence connecting A and B without changing the underlying truth-table semantics.
- **Clark, M. (1971). Ifs and Hooks.**
  - *In Simple English:* Wait—can Grice’s politeness rules really rescue the textbook "hook" symbol (A ⊃ B)? Michael Clark argues no! Even when a speaker follows every rule of honesty and helpfulness, calling "If Germany wins the World Cup, the sun will vanish" true just because Germany lost still clashes deeply with what English speakers actually mean.
  - *Deeper Philosophical Point:* Clark challenges Grice’s pragmatic rescue of the material conditional by testing embedded contexts, negations, and unasserted beliefs. He shows that speakers reject paradoxical material conditionals as genuinely false—not merely conversationally odd—even in private thought where Cooperative-Principle maxims of assertion do not apply.

#### The Truth-Functional Account (A ⊃ B) and Ordinary Usage `[Basic]`
*Primary Source:* Strawson, P. F. (1952), Introduction to Logical Theory, pp. 78–90; Clark, M. (1971), “Ifs and hooks”, Analysis 32(2), 33–39.

- **Layer 1 — What Is It?** On the truth-functional account of conditionals, an indicative sentence “If A, then B” has the exact same truth-conditions as the classical material conditional A ⊃ B (equivalently ¬(A ∧ ¬B) or ¬A ∨ B). It is false when A is true and B is false, and true in the remaining three truth-value combinations.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Truth-functionality makes logic extraordinarily tractable: just as the truth of “A ∧ B” is completely determined by the truth-values of A and B, knowing the truth-values of antecedent and consequent would automatically settle the conditional. Think of A ⊃ B as a minimum legal compliance check (“No case where A is on and B is off”): if the alarm switch A is off, the rule “no A without B” is trivially unbroken.
- **Layer 3 — Deep Operational Mechanism:** In P. F. Strawson’s Introduction to Logical Theory (1952, pp. 78–90), the truth-functional constants (¬, ∧, ∨, ⊃) are systematically compared with their ordinary-language counterparts (“not”, “and”, “or”, “if... then...”). Strawson grants that asserting “If A, then B” commits the speaker to ruling out A ∧ ¬B—which matches the sole falsity row of A ⊃ B. However, he argues that ordinary uses of “if” carry further preconditions: typically, the speaker does not already know A to be false or B to be true, and relies on a non-accidental ground or connection (causal, inferential, or rule-governed) linking A to B. M. Clark (1971, “Ifs and hooks”) scrutinizes this ordinary-language orthodoxy, distinguishing variable or lawlike conditionals from non-variable factual conditionals and defending the coherence of truth-functional evaluation in factual contexts where no extra modal connection is demanded.
- **Layer 4 — Dialectical Objections & Replies:** Strawson’s critique initiates the central anti-materialist tradition: if A ⊃ B were the full meaning of “if”, knowing ¬A would entitle us to assert “If A, then B”, whereas in ordinary speech discovering ¬A often renders an indicative conditional inappropriate or shifts us to a counterfactual. Conversely, defenders of the hook—first Clark (1971) on factual conditionals and later Grice (1989) via pragmatics—warn against confusing conditions for appropriate utterance or epistemic grounding with semantic truth-conditions.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Do not claim Strawson says “If A, then B” can be true when A is true and B is false. Strawson agrees that A ∧ ¬B falsifies “If A, then B”; his disagreement concerns the other three rows—specifically whether ¬A or B alone suffices for the truth of an ordinary conditional, and whether truth-value gaps or inappropriateness arise when no connection holds between A and B.
- **Recall Anchor:** Hook A ⊃ B = ¬(A ∧ ¬B): agrees on falsity (T/F → F), clashes with ordinary intuition on ¬A and B rows.

#### Paradoxes of Material Implication and “Ifs and Hooks” `[Intermediate]`
*Primary Source:* Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39; Grice (1989), pp. 58–85.

- **Layer 1 — What Is It?** The paradoxes of material implication are classically valid inferences involving A ⊃ B that sound absurd or invalid when translated into ordinary English “If A, then B” sentences—most famously, inferring “If A, then B” solely from ¬A, or solely from B.
- **Layer 2 — Why It Matters & Intuitive Analogy:** If a doctor says, “Since the patient didn’t take the poison (¬A), it follows that if she took the poison, she turned invisible (A ⊃ B),” everyone rejects the reasoning. The paradoxes are the primary empirical data driving every rival theory of conditionals—pragmatic, possible-world, and suppositional alike.
- **Layer 3 — Deep Operational Mechanism:** Four canonical anomalies arise from A ⊃ B ≡ ¬A ∨ B: (1) False antecedent: ¬A ⊢ A ⊃ B; (2) True consequent: B ⊢ A ⊃ B; (3) Disjunction-to-conditional: ¬A ∨ B ⊢ A ⊃ B; (4) Negated conditional equivalence: ¬(A ⊃ B) ⊢ A ∧ ¬B. Why do these trouble natural language? Take (4): if someone says “It is not the case that if you strike the match, it will light,” they normally mean striking the match does not ensure lighting—not that you definitely struck the match and it failed to light! In “Ifs and hooks” (1971), Michael Clark examines standard anti-hook arguments resting on negated conditionals, true-consequent cases, and false-antecedent cases, arguing that for singular factual conditionals the ordinary-language reluctance to assign truth does not automatically refute truth-functional semantics once epistemic uncertainty and conversational context are separated from truth-value.
- **Layer 4 — Dialectical Objections & Replies:** Anti-materialists object that paradoxes cannot all be dismissed as isolated conversational quirks: negated conditionals, antecedent strengthening (A ⊃ B ⊢ (A ∧ C) ⊃ B), and contraposition failures appear systematically inside valid and invalid patterns of ordinary reasoning. Moreover, when two speakers disagree over “If A, then B” and “If A, then ¬B”, the material account implies that whenever A is false, both speakers said something true—an uncomfortable result for truth-functionalists.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Subtle distinction: The “paradoxes of material implication” are NOT logical contradictions inside classical logic; they are semantically valid classical theorems (¬A ⊨ A ⊃ B and B ⊨ A ⊃ B) that clash with natural-language inferential intuition. Also remember that ¬(A ⊃ B) ⊢ A ∧ ¬B implies that denying a material conditional entails affirming its antecedent A—a key diagnostic test in Unit 1 and Unit 4.
- **Recall Anchor:** Four material anomalies: ¬A ⊢ A ⊃ B, B ⊢ A ⊃ B, ¬(A ⊃ B) ⊢ A ∧ ¬B, and joint truth of A ⊃ B and A ⊃ ¬B when ¬A.

#### Gricean Conversational Implicature and the Indirectness Condition `[Advanced]`
*Primary Source:* Grice, H. P. (1989), “Logic and conversation” (pp. 22–40) and “Indicative conditionals” (pp. 58–85), Studies in the Way of Words.

- **Layer 1 — What Is It?** H. P. Grice defends the truth-functional meaning of “if” by separating what a conditional literally says (A ⊃ B) from what uttering it conversationally implicates under rational rules of communication (most notably, that the speaker lacks sufficient grounds to assert ¬A or B outright and has a non-truth-functional ground connecting A to B).
- **Layer 2 — Why It Matters & Intuitive Analogy:** Suppose someone asks where Priya is and you reply, “Either she is in the library or she is in the café,” when you actually watched her walk into the library. Your disjunction is literally true, yet misleading because you withheld stronger, equally concise information. Grice treats paradoxical material conditionals in the exact same way: literally true, pragmatically defective.
- **Layer 3 — Deep Operational Mechanism:** In “Logic and conversation” (Grice 1989, pp. 22–40), Grice formulates the Cooperative Principle and four maxims: Quantity (be as informative as required), Quality (be truthful and have adequate evidence), Relation (be relevant), and Manner (be perspicuous). In “Indicative conditionals” (Grice 1989, pp. 58–85), he applies this apparatus to A ⊃ B: Step 1 (Quantity + Quality): A speaker who already knows ¬A or knows B can make a stronger, more informative statement (“¬A” or “B”) using fewer or no more words; asserting “If A, then B” instead violates Quantity and misleads the hearer into thinking the speaker does not know whether A or B holds. Step 2 (Indirectness Condition): Because a speaker normally cannot rule out A ∧ ¬B without knowing ¬A or B unless they possess some non-truth-functional inferential bridge from A to B, uttering “If A, then B” conversationally implicates the existence of such a non-truth-functional ground (the Indirectness Condition). Step 3 (Tests): Unlike semantic entailments, conversational implicatures are cancellable (“If the key is in the box, it’s in the garden—though in fact I know it isn’t in the box”) and non-detachable (any logically equivalent way of saying ¬A ∨ B carries similar Quantity pressure).
- **Layer 4 — Dialectical Objections & Replies:** Grice’s pragmatic defense faces two sharp objections (which motivate Units 2 and 4). First, Frank Jackson (1979) objects that the unassertibility of “If the sun explodes tomorrow, I’ll win the lottery” does NOT disappear even if you try to cancel it, and that conditional assertion tracks Pr(B | A) rather than Pr(A ⊃ B). Second, if “or” and “if... then...” had the same truth-conditions as ¬A ∨ B, it remains puzzling why negations of conditionals behave completely differently from negations of disjunctions.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Do NOT collapse Grice’s “Indirectness Condition” into a semantic truth-condition. For Grice, the non-truth-functional ground (from A to B) is conversationally implicated, NOT part of what is said. If the speaker turns out to have no such ground—say, because ¬A simply happened to be true—the conditional sentence is still semantically true on Grice’s view, though pragmatically unwarranted or misleading.
- **Recall Anchor:** Grice splits Semantics (what is said = A ⊃ B) from Pragmatics (Quantity + Indirectness Condition; cancellable & non-detachable).

#### Argument Reconstructions (Unit 1)

##### Strawson’s Non-Truth-Functional Critique of the Hook (*P. F. Strawson*, Introduction to Logical Theory (1952), pp. 78–90)
1. P1: If ordinary “If A, then B” were synonymous with the truth-functional hook A ⊃ B, then establishing ¬A alone or B alone would be sufficient to establish the truth of “If A, then B”.
2. P2: In primary ordinary-language usage, speakers refuse to accept “If A, then B” as established merely because ¬A or B holds; they require a grounding connection (causal, logical, or rule-based) whereby A would provide a reason for B.
3. P3: When A is known to be false, speakers do not evaluate the indicative conditional as trivially true, but either withhold endorsement or shift to a counterfactual construction.
- **Bridge Inference:** Difference in truth-evaluative and grounding criteria between expressions entails non-identity of logical meaning (Leibniz-style semantic divergence).
- **Conclusion (⊢):** Therefore, the ordinary indicative “if... then...” is not identical in meaning to the truth-functional material conditional A ⊃ B.
- **Classic Objection:** Grice (1989) and Clark (1971) reply that Strawson mistakes conditions of warranted utterance or conversational appropriateness for semantic truth-conditions: we refuse to utter “If A, then B” upon knowing ¬A not because it is false, but because asserting the weaker conditional when one knows ¬A violates conversational norms of informativeness.
- **Counter-Reply:** Anti-materialists rejoin that even in silent belief or private evaluation—where no hearer is being misled—a rational agent does not assign high credibility to “If it rains, the match will be held” merely upon becoming certain it will not rain.

##### Grice’s Maxim-of-Quantity Rescue of A ⊃ B (*H. P. Grice*, Studies in the Way of Words (1989), pp. 22–40 & 58–85)
1. P1: Assume indicative “If A, then B” has the semantic truth-conditions of the material conditional A ⊃ B (i.e. ¬A ∨ B).
2. P2: Under the Cooperative Principle, the Maxim of Quantity requires a speaker to make their contribution as informative as is required for the current purposes of the exchange.
3. P3: Both ¬A and B are strictly more informative (logically stronger) than A ⊃ B, yet require no greater linguistic effort to assert.
4. P4: Therefore, asserting A ⊃ B when one has adequate evidence for ¬A or for B violates Quantity (and invites the hearer to infer the speaker lacks truth-functional grounds for either ¬A or B, possessing instead an indirect, non-truth-functional ground).
- **Bridge Inference:** Systematic violation of conversational maxims generates conversational implicatures that explain utterance oddity without altering literal truth-conditions.
- **Conclusion (⊢):** The apparent absurdity of asserting “If A, then B” solely on the basis of ¬A or B is a cancellable conversational implicature, leaving the material-conditional semantics intact.
- **Classic Objection:** Frank Jackson (1979) objects that Grice’s implicature fails the cancellability test: one cannot make “If the sun explodes tomorrow, I will be happy” felicitous simply by adding “...and I say this solely because the sun won’t explode.” Furthermore, Grice cannot explain why “If A, then B” is unassertible when A is merely improbable rather than known false.
- **Counter-Reply:** Neo-Griceans (including later defenders like Rieger 2006) contend that Quantity and epistemic-strength norms still constrain conditional assertion under uncertainty, or that some apparent failure of cancellation reflects conflicting conversational pressures rather than semantic falsehood.

#### Technical Lexicon (Unit 1)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Material Conditional (Hook) (A ⊃ B)** | Classical Propositional Logic / Analytic Philosophy | Truth-functional horseshoe connective | The binary truth-function false if and only if A is true and B is false; equivalent to ¬A ∨ B and ¬(A ∧ ¬B). | Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39 |
| **Paradoxes of Material Implication** | Philosophical Logic | Counterintuitive validities of ⊃ | Classical entailments such as ¬A ⊢ A ⊃ B and B ⊢ A ⊃ B that are semantically valid for ⊃ yet rejected in ordinary indicative reasoning. | Strawson (1952), pp. 78–90; Grice (1989), pp. 58–85 |
| **Conversational Implicature** | Gricean Pragmatics | Content implied by saying, not what is said | Non-truth-conditional meaning inferred from a speaker’s observance or exploitation of the Cooperative Principle and conversational maxims; characteristically cancellable and calculable. | Grice (1989), pp. 22–40 |
| **Indirectness Condition** | Gricean Theory of Conditionals | Non-truth-functional ground linking A and B | Grice’s requirement that asserting “If A, then B” conversationally implicates that the speaker has a non-truth-functional basis (inferential or causal) for ruling out A ∧ ¬B without independently knowing ¬A or B. | Grice (1989), pp. 58–85 |

### Unit 2: Asserting Conditionals

#### Start Here — In Simple English (Basics)
Grice tried saving the simple textbook "if" by blaming conversation rules—yet critics kept finding cases where Grice’s rules didn’t explain why we reject weird conditionals. Frank Jackson stepped in with a fresh upgrade: maybe an "if" sentence keeps the simple textbook truth-table, EXCEPT you are only entitled to assert "If A, then B" when B stays likely even after imagining A is true (what logicians call high conditional probability, P(B given A)). That explains why "If the sun explodes, then grass is green" feels silly to say—even if both parts are true, they aren’t connected! In this unit, Kwame Anthony Appiah challenges Jackson’s fix, while Adam Rieger tries a simpler rescue.

Traces the debate over whether pairing material truth-conditions with a tailored theory of conditional assertion can save the original truth-functional account: Frank Jackson’s conventional-implicature and robustness theory (1979), K. A. Appiah’s critique of Jackson on the material conditional (1984), and Adam Rieger’s “simple theory of conditionals” (2006).

#### Essential Readings — Simple-to-Deep Takeaways

- **Jackson, F. (1979). On Assertion and Indicative Conditionals.**
  - *In Simple English:* Why can’t I say "If I win the lottery, I’ll stay broke" even if I’m 99% sure I’ll lose and stay broke? Frank Jackson says asserting "If A, B" signals something extra: even if A surprises you and turns out true, you’d still bet on B. Technically, the conditional must remain robust when you learn A.
  - *Deeper Philosophical Point:* Jackson keeps material truth-conditions (A ⊃ B) while replacing Grice’s Quantity story with a conventional assertibility condition: P(B | A) must be high (Adams’ Thesis), guaranteeing "robustness" of P(A ⊃ B) with respect to learning A. This explains why low P(B | A) ruins assertibility even when P(A ⊃ B) is near 1.
- **Appiah, K. (1984). Jackson on the Material Conditional.**
  - *In Simple English:* Kwame Anthony Appiah spots a snag in Jackson’s clever compromise. If "If A, B" really just meant the textbook truth-table, then believing "If A, B" should match how likely that truth-table is to be true—yet our minds simply don’t judge "if" statements that way! Appiah shows Jackson’s assertibility rule pulls apart from the truth-table he claims to defend.
  - *Deeper Philosophical Point:* Appiah presses Lewis’s Triviality-style and probabilistic tensions against Jackson: separating truth-conditions (which make P(A ⊃ B) high whenever P(¬A) is high) from assertibility conditions (requiring high P(B | A)) leaves unexplained why internal belief—and not merely public speech—tracks conditional probability rather than material truth.
- **Rieger, A. (2006). A Simple Theory of Conditionals.**
  - *In Simple English:* After seeing so many fancy theories trip over themselves, Adam Rieger asks: what if we keep things clean and simple? He argues a few small tweaks to how we think about falsity and relevance can save the classic material account from paradoxes without needing exotic possible worlds or giving up truth altogether.
  - *Deeper Philosophical Point:* Rieger defends a rehabilitated material/simple conditional theory against both Stalnaker’s possible-worlds semantics and Edgington’s non-factualism, analyzing how relevance expectations, falsity intuitions when antecedents fail, and truth-value judgments interact in ordinary reasoning without sacrificing classical truth-functional elegance or compositionality.

#### Jackson’s Assertibility Theory, Conditional Probability, and Robustness `[Intermediate]`
*Primary Source:* Jackson, F. (1979), “On assertion and indicative conditionals”, Philosophical Review 88(4), 565–589.

- **Layer 1 — What Is It?** Frank Jackson (1979) defends the Equivalence Thesis—that indicative “If P, then Q” has the truth-conditions of P ⊃ Q—by proposing that its assertibility is governed not by Pr(P ⊃ Q), nor by Gricean conversational implicature, but by a conventional rule requiring high conditional probability Pr(Q | P), explained as the robustness of P ⊃ Q with respect to P.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Consider “If it snows in Delhi in July, the match will be played.” Since snow in Delhi in July is nearly impossible (Pr(P) ≈ 0), Pr(P ⊃ Q) = Pr(¬P ∨ Q) is close to 1! Yet you cannot sensibly assert that conditional unless you still expect the match to be played even if snow miraculously arrived. Assertibility demands resilience under supposition—what Jackson calls robustness.
- **Layer 3 — Deep Operational Mechanism:** Jackson’s 1979 argument moves in three steps: Step 1 (Critique of Grice): Conversational implicatures can be explicitly cancelled, whereas the impropriety of asserting “If P, then Q” when Pr(P) is tiny and Pr(Q | P) is low cannot be cancelled away; therefore, the constraint must be conventional (built into the linguistic convention of using “if”). Step 2 (Adams’s Assertibility Rule): An indicative conditional “If P, then Q” is assertible to the extent that the speaker’s conditional probability Pr(Q | P) is high. Step 3 (Robustness Bridge): How can a sentence whose truth-condition is P ⊃ Q conventionally demand high Pr(Q | P)? Because asserting P ⊃ Q via “If P, then Q” conventionally signals that one’s high degree of belief in P ⊃ Q is robust with respect to P—meaning that learning P would not destroy one’s belief in P ⊃ Q. Mathematically, Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P). Thus, robustness with respect to P automatically equals high conditional probability Pr(Q | P), explaining why we do not assert “If P, then Q” solely because ¬P is likely, even though P ⊃ Q remains its truth-condition.
- **Layer 4 — Dialectical Objections & Replies:** Appiah (1984) and Edgington (1986) challenge the plausibility of this split: if speakers’ credence, assertion, acceptance, and rejection of “If P, then Q” ALWAYS track Pr(Q | P) and NEVER track Pr(P ⊃ Q) when they diverge, what explanatory work is the material proposition P ⊃ Q still doing? Moreover, robustness fails to explain negated or embedded conditionals where no assertion of the conditional takes place.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Do NOT confuse Jackson (1979) with Adams or Edgington! Adams and Edgington reject truth-conditions for indicative conditionals altogether, whereas Jackson keeps the classical Equivalence Thesis (truth-condition = P ⊃ Q) and treats the Pr(Q | P) rule as a conventional condition on assertion (conventional implicature), not truth.
- **Recall Anchor:** Jackson: Truth = P ⊃ Q; Assertibility = robustness of P ⊃ Q under P, i.e. Pr(P ⊃ Q | P) = Pr(Q | P).

#### Appiah’s Critique of Jackson on the Material Conditional `[Advanced]`
*Primary Source:* Appiah, K. A. (1984), “Jackson on the material conditional”, Australasian Journal of Philosophy 62(1), 77–81.

- **Layer 1 — What Is It?** In “Jackson on the material conditional” (1984), K. A. Appiah challenges Jackson’s effort to salvage the Equivalence Thesis (that “If A, then B” has material truth-conditions A ⊃ B) by bolting on a conventional-implicature condition of robustness.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Imagine claiming that a thermometer literally measures air pressure, while adding a “conventional rule” that you are only allowed to read it aloud when it matches the room temperature. At some point, the supposed literal content looks epiphenomenal—doing no real semantic or psychological work compared to what speakers actually track.
- **Layer 3 — Deep Operational Mechanism:** Appiah presses Jackson’s framework on three interrelated fronts: (1) Semantic–epistemic disconnect: On Jackson’s account, a speaker’s degree of belief in the proposition allegedly expressed by “If A, then B” (namely Pr(A ⊃ B)) systematically diverges from the degree to which the speaker takes the conditional to be assertible or acceptable (Pr(B | A)). Appiah argues that truth-conditions should constrain rational belief and inference, not stand detached behind an ad hoc assertibility filter. (2) Problems with robustness and belief revision: Robustness requires that high credence in A ⊃ B would survive updating on A; yet in cases of low antecedent probability or zero-probability antecedents, or when evaluating conditional bets and unasserted conditionals inside embeddings, Jackson’s conventional-implicature story struggles to account for how speakers grasp and reason with conditionals without computing A ⊃ B at all. (3) Comparison with probabilistic/non-material theories: Once Pr(B | A) is acknowledged as the genuine cognitive and communicative norm governing conditionals, Appiah argues that Jackson’s insistence on retaining material truth-conditions adds unnecessary tension rather than explanatory clarity.
- **Layer 4 — Dialectical Objections & Replies:** Defenders of Jackson respond that truth-conditions are still needed to validate classical deductive rules such as Modus Ponens and to give compositional semantics when conditionals occur embedded in truth-functional compounds like disjunctions or under negation—precisely the terrain where purely non-truth-conditional theories later face Kölbel’s critique in Unit 4.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Appiah (1984) is NOT defending Grice against Jackson! Both Appiah and Jackson agree that Grice’s conversational-implicature defense fails; Appiah’s target is specifically Jackson’s hybrid solution—keeping A ⊃ B as truth-conditions while making Pr(B | A) a matter of conventional assertibility.
- **Recall Anchor:** Appiah vs. Jackson: Splitting truth-conditions Pr(A ⊃ B) from assertibility Pr(B | A) makes material truth-conditions semantically idle.

#### Rieger’s “Simple Theory” and Saving the Material Account `[Expert]`
*Primary Source:* Rieger, A. (2006), “A simple theory of conditionals”, Analysis 66(3), 233–240.

- **Layer 1 — What Is It?** Adam Rieger’s “A simple theory of conditionals” (2006) revives and defends the classical material-conditional analysis of indicative conditionals against possible-world and probabilistic rivals, arguing that a minimal material semantics coupled with pragmatic explanation remains superior on grounds of theoretical simplicity and systematicity.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Instead of building an elaborate new engine (closest possible worlds or non-classical probability spaces) every time an ordinary sentence behaves oddly, Rieger asks whether the simplest existing engine—classical material implication plus conversational pragmatics—already handles the core semantic facts once putative counterexamples are properly diagnosed.
- **Layer 3 — Deep Operational Mechanism:** Rieger (2006, pp. 233–240) tackles the consensus that material implication was decisively refuted by the paradoxes, Stalnaker–Lewis semantics, and Adams/Edgington probability arguments. His strategy has two pillars: Step 1 (Semantic Parsimony & Inference): The material conditional A ⊃ B provides a clean, fully compositional, two-valued semantics that validates standard deductive patterns (Modus Ponens, Contraposition, Hypothetical Syllogism, and disjunction-to-conditional equivalence ¬A ∨ B ↔ (A ⊃ B)) without inventing modal similarity metrics or abandoning truth-conditions. Step 2 (Pragmatic Diagnosis of Counterexamples): Rieger revisits alleged counterexamples—such as “paradoxical” assertions based on ¬A or B, unasserted conditionals, and probabilistic mismatches—arguing that speakers’ reluctance to endorse such conditionals reflects pragmatic norms of assertion, informativeness, and conversational relevance (in the broad Gricean–Jacksonian lineage) rather than falsity of A ⊃ B. By shifting the burden of proof back onto non-materialists, Rieger shows how “saving the original account” remains a live philosophical option.
- **Layer 4 — Dialectical Objections & Replies:** Non-materialists (Stalnaker, Edgington) reply that simplicity cannot rescue a theory whose truth-conditions assign probability near 1 to absurd conditionals whenever their antecedents are improbable, and that standard failures of Exportation, Importation, or negated conditionals (“It is not the case that if A, B”) are too structurally embedded to be brushed aside as mere conversational pragmatics.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Do not confuse Rieger (2006) with a non-truth-conditional or three-valued theory. Rieger’s “simple theory” is explicitly a defense of the classical truth-functional material conditional (A ⊃ B) combined with pragmatics—hence its placement in Unit 2 under Topic 2: “Saving the original account of conditionals”.
- **Recall Anchor:** Rieger (2006): Defends classical A ⊃ B + pragmatics (“Saving the original account”) against modal and probabilistic complexity.

#### Argument Reconstructions (Unit 2)

##### Jackson’s Non-Cancellability Objection and Robustness Defense (*Frank Jackson*, “On assertion and indicative conditionals”, Philosophical Review 88(4) (1979), 565–589)
1. P1: If the oddity of asserting “If P, then Q” when P is known or believed false were a Gricean conversational implicature, it would be cancellable by explicitly disavowing the implicature.
2. P2: Explicitly cancelling (“If the sun explodes tomorrow, the match will be played—though I say this only because the sun won’t explode”) does not restore normal assertibility.
3. P3: Yet the Equivalence Thesis (truth-conditions = P ⊃ Q) can be retained if “if” carries a conventional assertibility condition: the speaker’s high belief in P ⊃ Q must be robust with respect to P (i.e. Pr(P ⊃ Q | P) is high).
4. P4: By the probability calculus, Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P).
- **Bridge Inference:** Failure of cancellability signals conventional rather than conversational implicature, while Bayesian conditionalization equates robustness of P ⊃ Q under P with Pr(Q | P).
- **Conclusion (⊢):** Indicative conditionals retain material truth-conditions (P ⊃ Q) while being conventionally assertible iff conditional probability Pr(Q | P) is high.
- **Classic Objection:** Appiah (1984) and Edgington (1986) argue that if speakers evaluate conditionals solely via Pr(Q | P), positing P ⊃ Q as an unobservable semantic substrate creates an artificial gap between belief/assertion and alleged truth-conditions.
- **Counter-Reply:** Jacksonians maintain that distinguishing truth-conditions from assertibility conditions preserves classical logic for embedded contexts while accounting for every probabilistic datum on unembedded assertions.

##### Appiah’s Critique of the Equivalence Thesis + Robustness Hybrid (*K. A. Appiah*, “Jackson on the material conditional”, Australasian Journal of Philosophy 62(1) (1984), 77–81)
1. P1: On Jackson’s theory, the semantic content (truth-condition) of “If A, then B” is A ⊃ B, whose rational credibility is Pr(A ⊃ B).
2. P2: Yet Jackson’s conventional assertibility rule ties rational acceptance and assertion of “If A, then B” to Pr(B | A), which regularly diverges sharply from Pr(A ⊃ B) whenever Pr(A) is low and Pr(B | A) is low.
3. P3: A satisfactory semantic theory must link the proposition expressed by a sentence to the epistemic attitudes (belief, acceptance, rejection) rational speakers adopt toward that sentence.
- **Bridge Inference:** Where an alleged semantic content plays no direct role in rational acceptance/rejection outside formal proofs, the hybrid semantics–assertibility split is explanatory excess.
- **Conclusion (⊢):** Jackson’s conventional-implicature defense fails to vindicate the Equivalence Thesis that indicative conditionals express the material conditional A ⊃ B.
- **Classic Objection:** Materialists (such as Rieger 2006) respond that truth-conditions are primarily determined by truth-theoretic roles in deductive inference and embedding (e.g., disjunctions and negations), not by surface assertibility conditions alone.
- **Counter-Reply:** Appiah and suppositional theorists reply that even in inference and embedding, speakers do not treat “not (if A, then B)” as “A and not B”, confirming that material truth-conditions misdescribe actual semantic competence.

#### Technical Lexicon (Unit 2)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Equivalence Thesis** | Indicative Conditionals Debate | Semantic equivalence of “If A, B” and A ⊃ B | The thesis (defended by Grice, Jackson, and Rieger) that an indicative conditional “If A, then B” has the exact truth-conditions of the material conditional A ⊃ B. | Jackson (1979), pp. 565–589; Appiah (1984), pp. 77–81 |
| **Robustness (Pr(A ⊃ B | A) = Pr(B | A))** | Jacksonian Semantics–Pragmatics | Resilience of credence upon learning the antecedent | A speaker’s belief in P ⊃ Q is robust with respect to P just when Pr(P ⊃ Q | P) remains high; Jackson uses this to derive Adams’s conditional-probability assertibility rule from material truth-conditions. | Jackson (1979), pp. 565–589; Appiah (1984), pp. 77–81 |
| **Assertibility Condition** | Philosophy of Language / Pragmatics | Norm governing warranted utterance | The epistemic or probabilistic standard determining when a speaker is justified in uttering a sentence (for Jackson, high Pr(Q | P)), distinguished from the sentence’s semantic truth-conditions. | Jackson (1979); Rieger (2006) |
| **Simple Theory of Conditionals** | Neo-Materialist Logic | Minimal truth-functional conditional + pragmatics | Adam Rieger’s defense of the classical material conditional (A ⊃ B) as the simplest compositional semantics for indicative conditionals, attributing apparent counterexamples to pragmatic factors. | Rieger (2006), Analysis 66(3), 233–240 |

### Unit 3: Possible Worlds

#### Start Here — In Simple English (Basics)
Instead of stretching a flat truth-table, what if evaluating "If A, then B" works like running a mental simulation? Picture changing as little as possible about our real world just to make A true, and then looking to see whether B happens there! That is Robert Stalnaker’s famous "possible worlds" picture. It works brilliantly for both real-world indicative ifs ("If the butler didn’t do it, the gardener did") and backward-looking "what-might-have-been" counterfactuals ("If the Titanic had carried more lifeboats, fewer people would have died"). This unit unpacks Stalnaker’s selection rule and Kai von Fintel’s guide to how tense and grammar mark imaginary worlds.

Transitions from truth-functional to intensional possible-world semantics for conditionals: Robert Stalnaker’s “Indicative conditionals” (1975)—introducing the selection function f(A, w), the conversational context set, and “reasonable inference”—and Kai von Fintel’s “Subjunctive conditionals” (2012), covering counterfactual semantics, modal horizons, and fake past tense.

#### Essential Readings — Simple-to-Deep Takeaways

- **Stalnaker, R. (1975). Indicative Conditionals.**
  - *In Simple English:* How do you test "If I drop this mug, it will break"? Robert Stalnaker says your mind jumps to the closest imagined scenario where you drop the mug—keeping gravity and tiled floors the same—and checks whether it shatters! For indicative ifs, you look first inside the pool of scenarios your conversation still treats as live possibilities.
  - *Deeper Philosophical Point:* Stalnaker models conditionals via a selection function f(A, w) picking the closest A-world to w (written A > B), governed by a pragmatic constraint: for indicative conditionals, if A is compatible with the shared context set, f(A, w) must stay inside that context set—elegantly explaining the gap between indicative and subjunctive conditionals.
- **von Fintel, K. (2012). Subjunctive Conditionals.**
  - *In Simple English:* Look closely at "If you left tomorrow, you would miss the party." Why do we use the past-tense word "left" for tomorrow? Kai von Fintel explains this "fake past tense" signals we are stepping outside facts we take for granted into counterfactual territory, and traces how linguists model those imaginary scenarios cleanly.
  - *Deeper Philosophical Point:* von Fintel surveys variably strict possible-worlds semantics (Stalnaker/Lewis) alongside premise-semantics and ordering-source analyses for counterfactuals, explaining why counterfactual morphology ("fake past" tense and modal auxiliaries) systematically widens the modal domain beyond the speaker’s live epistemic context set into non-actual possibilities.

#### Stalnaker’s Selection Function Semantics (A > B) `[Basic]`
*Primary Source:* Stalnaker, R. (1975), “Indicative conditionals”, Philosophia 5(3), 269–286.

- **Layer 1 — What Is It?** On Robert Stalnaker’s possible-worlds semantics, “If A, then B” (written A > B) is not truth-functional; instead, it is true at world w if and only if B is true at f(A, w)—the unique closest (most similar) possible world to w in which A is true.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Why does “If I drop this glass, it will break” seem true while “If I drop this glass, it will turn into a dove” seems false, even if I never drop the glass? Truth-functional logic makes BOTH trivially true because the antecedent is false! Stalnaker’s selection function looks to the nearest world where you drop the glass—keeping gravity and fragility intact—and checks what happens there.
- **Layer 3 — Deep Operational Mechanism:** Stalnaker (1975, “Indicative conditionals”, pp. 269–286; building on his 1968 semantic core) models a conditional via a selection function f taking an antecedent proposition A and a base world w to a selected world f(A, w). Three key formal constraints govern f: (1) Success: A is true at f(A, w) (provided A is possible); (2) Centering: if A is already true at w, then f(A, w) = w itself (so Modus Ponens holds: if A and A > B are true at w, B is true at w); (3) Closest-world uniqueness (Stalnaker’s Conditional Excluded Middle: either A > B or A > ¬B holds). Crucially, because f(A, w) can differ from w when A is false at w, ¬A does NOT entail A > B: the paradoxes of material implication are blocked semantically.
- **Layer 4 — Dialectical Objections & Replies:** David Lewis famously objected to Stalnaker’s uniqueness assumption (and Conditional Excluded Middle): if Bizet and Verdi were compatriots, neither “If Bizet and Verdi were compatriots, Bizet would be Italian” nor “...Verdi would be French” seems determinately true—suggesting ties among closest worlds (Lewis’s variably strict □→). Furthermore, Edgington (1986) argues via Lewis’s triviality results that even possible-world truth-conditions cannot match rational conditional probabilities Pr(B | A).
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Stalnaker does NOT think indicative and subjunctive conditionals have two totally unrelated semantic operators! Both use the selection-function semantic rule (B true at f(A, w)); their striking divergence in cases like Oswald and Kennedy stems from a pragmatic constraint on f imposed by the indicative mood.
- **Recall Anchor:** A > B is true at w iff B is true at f(A, w); Centering (if A at w, f(A, w) = w) blocks false-antecedent paradoxes.

#### The Context Set, Pragmatic Constraint, and Reasonable Inference `[Intermediate]`
*Primary Source:* Stalnaker, R. (1975), “Indicative conditionals”, Philosophia 5(3), 269–286.

- **Layer 1 — What Is It?** In Stalnaker (1975), the context set is the set of possible worlds compatible with everything taken for granted (presupposed) in a conversation. For an indicative conditional, a pragmatic constraint requires that if the antecedent A is compatible with the context set, the selected world f(A, w) must lie inside the context set.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of the context set as the “live suspect pool” agreed upon by detectives. Saying an indicative conditional (“If Oswald didn’t shoot Kennedy, someone else did”) instructs you to pick the closest world inside the current suspect pool where Oswald didn’t shoot—where we already know Kennedy was shot! Saying a subjunctive (“If Oswald hadn’t shot Kennedy...”) steps outside the live pool, suspending our knowledge that Kennedy was shot at all.
- **Layer 3 — Deep Operational Mechanism:** Stalnaker’s 1975 breakthrough explains three puzzles at once: (1) Indicative vs. Subjunctive Contrast: Because we presuppose in the context set that Kennedy was shot, any world inside the context set where Oswald didn’t shoot still has Kennedy shot by someone else—making “If Oswald didn’t kill Kennedy, someone else did” true/assertible relative to that context set. Subjunctive morphology signals that f may exit the context set to worlds where Kennedy wasn’t shot at all. (2) Reasonable Inference vs. Validity: Why does “Either the butler or the gardener did it; therefore, if the butler didn’t do it, the gardener did” sound utterly compelling even though A ∨ B ⊭ ¬A > B on Stalnaker’s semantics? Because asserting A ∨ B updates the context set so that every remaining world satisfies A ∨ B. Applying the pragmatic constraint then forces f(¬A, w) to lie inside that updated context set—where B must hold! Thus the inference is pragmatically reasonable even though it is not semantically valid across arbitrary worlds. (3) Presupposition of Epistemic Possibility: Indicative conditionals normally presuppose that A is compatible with the context set (not ruled out).
- **Layer 4 — Dialectical Objections & Replies:** Critics ask whether Stalnaker’s pragmatic constraint blurs into semantics when speakers evaluate indicative conditionals in thought without conversational partners, or when two hearers with different background information evaluate the same indicative conditional differently.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Distinguish **semantic validity** from **reasonable inference** in Stalnaker (1975). On Stalnaker’s semantics, A ∨ B does NOT semantically entail ¬A > B (because at some worlds outside the context set, f(¬A, w) could falsify B). Instead, ¬A > B is a *reasonable inference* from asserting A ∨ B because asserting A ∨ B restricts the context set.
- **Recall Anchor:** Context set = worlds consistent with common ground; indicative constraint keeps f(A, w) inside it → explains Oswald/Kennedy & reasonable inference.

#### Subjunctive Conditionals, Counterfactuals, and Fake Past Tense `[Advanced]`
*Primary Source:* von Fintel, Kai (2012), “Subjunctive conditionals”, in The Routledge Companion to Philosophy of Language, pp. 466–477.

- **Layer 1 — What Is It?** In “Subjunctive conditionals” (2012), Kai von Fintel examines counterfactual/subjunctive conditionals (e.g., “If Oswald hadn’t shot Kennedy, someone else would have”), synthesizing possible-worlds semantics (Stalnaker–Lewis–Kratzer) with linguistic puzzles about “fake” past-tense morphology and modal domain restriction.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Notice that in “If Maya were here tomorrow, she would help us,” the verb “were” looks past-tense even though the event is tomorrow! Why does English borrow past-tense morphology for hypothetical futures and counterfactual presents? Linguistics and philosophy join forces here: past morphology signals modal distance—stepping back from the actual/live world rather than literally moving backward in clock time.
- **Layer 3 — Deep Operational Mechanism:** Von Fintel (2012, pp. 466–477) covers three core dimensions of subjunctive conditionals: (1) Variably Strict Quantification over Worlds: Following Stalnaker, Lewis, and Angelika Kratzer’s restrictor analysis, “If A, would B” functions like a modal necessity operator restricted to the closest A-worlds (all closest A-worlds are B-worlds, A □→ B), rather than a strict conditional over all metaphysically possible worlds. Consequently, antecedent strengthening fails (A □→ B does not entail (A ∧ C) □→ B), matching Sobel sequences (“If Sophie had come, it would have been fun; if Sophie and her noisy rival had come, it wouldn’t have been fun”). (2) Fake Tense / Modal Past: Counterfactuals typically stack an extra layer of past morphology (“had gone”, “were”) that does not locate the antecedent in the past; rather, on the “past-as-modal” or “domain-widening” view, it signals that the modal domain (context set / modal horizon) is widened beyond the worlds still taken as open possibilities. (3) Not Strictly “Counter-to-Fact”: Subjunctives are often called counterfactuals, yet as Anderson’s classic example shows (“If Jones had taken arsenic, he would show just those symptoms”—spoken as evidence that he *did* take arsenic), subjunctives do not semantically entail ¬A; ¬A is at most a default conversational expectation.
- **Layer 4 — Dialectical Objections & Replies:** A major debate discussed in von Fintel (2012) concerns how the similarity/ordering source over worlds is fixed: too much reliance on intuitive “overall similarity” struggles with asymmetric causal direction (e.g. Fine’s Nixon-button objection: a tiny miracle preventing nuclear war seems closer than a world with nuclear war, yet “If Nixon had pressed the button, there would have been nuclear war” is true). Modern Kratzerian premise-semantics and causal-model approaches refine how facts and laws are held fixed.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Never define a subjunctive/counterfactual conditional as “a conditional whose antecedent is false.” As von Fintel stresses, subjunctives can be used in diagnostic arguments where the speaker actually believes the antecedent is true (Anderson’s arsenic case); what defines subjunctives is their modal morphology and their freedom to quantify over worlds outside the indicative context set.
- **Recall Anchor:** von Fintel (2012): Subjunctives = variably strict modal quantification (□→) + fake past widening modal horizon; ¬A is not semantically entailed.

#### Argument Reconstructions (Unit 3)

##### Stalnaker’s Explanation of Disjunction-to-Conditional as Reasonable Inference (*Robert Stalnaker*, “Indicative conditionals”, Philosophia 5(3) (1975), 269–286)
1. P1: Semantically, ¬A > B is true at world w iff B is true at f(¬A, w), which does not by itself require A ∨ B at w to guarantee B at f(¬A, w) (hence A ∨ B ⊭ ¬A > B).
2. P2: Asserting A ∨ B in conversation updates the context set C so that every world remaining in C satisfies A ∨ B.
3. P3: Stalnaker’s pragmatic constraint for indicative conditionals requires that when ¬A is compatible with C, the selection function f(¬A, w) must select a world inside C.
4. P4: Every world inside the updated C where ¬A holds must also satisfy B (because A ∨ B holds throughout C).
- **Bridge Inference:** Pragmatic constraint on f within an updated context set forces the selected ¬A-world to verify B whenever A ∨ B was just asserted.
- **Conclusion (⊢):** Therefore, inferring “If ¬A, then B” from an assertion of “A or B” is a pragmatically reasonable inference even though it is not semantically valid.
- **Classic Objection:** Materialists (e.g. Grice, Rieger) argue it is simpler to treat A ∨ B ⊢ ¬A ⊃ B as straightforwardly semantically valid, avoiding the extra machinery of splitting validity from reasonable inference.
- **Counter-Reply:** Stalnaker replies that making A ∨ B ⊨ ¬A > B semantically valid brings back the paradoxes of material implication (since A entails A ∨ B, it would also entail ¬A > B, reintroducing the false-antecedent paradox), whereas separating reasonable inference from semantic validity avoids those paradoxes while explaining conversational acceptability.

##### Why Subjunctive Morphology Widens the Modal Horizon (Context Set vs. Counterfactuals) (*Robert Stalnaker & Kai von Fintel*, Stalnaker (1975); von Fintel (2012), pp. 466–477)
1. P1: Indicative conditionals carry a pragmatic presupposition/constraint keeping the selected antecedent worlds inside the current conversational context set (epistemically live possibilities).
2. P2: When the speaker wishes to hypothesize an antecedent A already excluded by the context set (or to bracket facts in the common ground such as “Kennedy was shot”), an indicative conditional is infelicitous or yields the wrong result.
3. P3: Subjunctive morphology (“fake” past tense) explicitly signals that the selection function / modal quantifier is licensed to widen its domain beyond the current context set.
- **Bridge Inference:** Linguistic mood (indicative vs. subjunctive/fake past) regulates the admissible domain of possible worlds relative to the common ground.
- **Conclusion (⊢):** Indicative and subjunctive conditionals can share a unified possible-worlds core while diverging sharply in truth-value and felicity—as illustrated by the Oswald–Kennedy contrast.
- **Classic Objection:** Some theorists argue that indicative and subjunctive conditionals have distinct semantic mechanisms altogether (e.g., epistemic probability for indicatives vs. objective causal/metaphysical laws for counterfactuals), rather than a single selection function constrained by mood.
- **Counter-Reply:** Stalnaker and von Fintel maintain that modal domain-widening plus conversational backgrounds (epistemic vs. metaphysical/circumstantial) cleanly accounts for the contrast within one unified Kratzer–Stalnaker architecture.

#### Technical Lexicon (Unit 3)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Selection Function (f(A, w))** | Stalnaker Possible-Worlds Semantics | Function picking the closest A-world to w | A function mapping an antecedent proposition A and evaluation world w to the most similar possible world f(A, w) in which A holds; A > B is true at w iff B holds at f(A, w). | Stalnaker (1975), pp. 269–286 |
| **Context Set** | Stalnakerian Pragmatics | Set of worlds compatible with common ground | The set of possible worlds not yet ruled out by the shared presuppositions of conversational participants; indicative selection must stay within it when A is compatible with it. | Stalnaker (1975); von Fintel (2012) |
| **Reasonable Inference** | Stalnakerian Logic of Discourse | Pragmatically warranted step in context | An inference whose premise’s assertion updates the context set in a way that guarantees the conclusion is assertible/true across that context, even if the premise does not semantically entail the conclusion across all worlds. | Stalnaker (1975), pp. 269–286 |
| **“Fake” Past Morphology** | Linguistic Semantics of Counterfactuals | Past-tense form signaling modal distance | The extra layer of past tense in subjunctive conditionals (e.g. “hadn’t killed”, “were here tomorrow”) that does not indicate past time, instead marking counterfactual domain-widening beyond the indicative context set. | von Fintel (2012), pp. 466–477 |

### Unit 4: Questions about Conditionals

#### Start Here — In Simple English (Basics)
All three approaches so far tried to say when "If A, then B" is true or false. Now Dorothy Edgington asks a radical question: what if ordinary conditionals don’t have truth-conditions at all? Think about saying, "If it rains tomorrow, I’ll stay home." You aren’t stating an objective fact about the universe; you are making a conditional plan—supposing rain, and measuring your confidence in staying home! That explains why conditional probabilities feel so natural—and yet creates a brain-teasing problem: if "if" sentences aren’t true or false, how can we stick them inside longer sentences like "Either if A then B, or if C then D"? Max Kölbel tests whether Edgington’s bold view survives that challenge.

Examines radical non-truth-conditional alternatives and their structural challenges: Dorothy Edgington’s “Do conditionals have truth-conditions?” (1986) and “What if? Questions about conditionals” (2003), defending the suppositional/probabilistic account; and Max Kölbel’s “Edgington on compounds of conditionals” (2000), pressing the embedding and quantification critique.

#### Essential Readings — Simple-to-Deep Takeaways

- **Edgington, D. (1986). Do Conditionals Have Truth-Conditions?**
  - *In Simple English:* Building on David Lewis’s famous mathematical proof that no truth-condition matches conditional probability across every case, Dorothy Edgington bites the bullet: indicative conditionals simply aren’t true-or-false claims! Instead, saying "If A, B" expresses how strongly you expect B once you suppose A—just like conditional bets or plans.
  - *Deeper Philosophical Point:* Edgington weaponizes Lewis’s Triviality Results to reject all truth-conditional semantics (material and Stalnakerian alike) in favor of the Suppositional Theory (Adams’ Thesis): acceptability equals conditional credence P(B | A), treating "if" as a non-propositional operator governing hypothetical belief revision rather than truth-apt assertion.
- **Edgington, D. (2003). What If? Questions About Conditionals.**
  - *In Simple English:* In this crystal-clear overview, Dorothy Edgington shows how suppositional thinking unifies everyday uncertainty, conditional commands ("If he calls, hang up!"), and reasoning about what might have been. Even when you later learn the "if" part was false, your conditional judgment still reveals how you connected reasons to outcomes.
  - *Deeper Philosophical Point:* Edgington refines non-truth-conditional suppositionalism across both indicative and counterfactual cases, clarifying how epistemic modals, Ramsey-test belief updating, and conditional probability coherence explain valid conditional inference (such as uncertain modus ponens and conditional proof) without invoking hidden propositional truth-values.
- **Kölbel, M. (2000). Edgington on Compounds of Conditionals.**
  - *In Simple English:* Here is the catch for Edgington’s view: in English we easily say things like "Every student will pass if they study" or "Either if A then B, or if C then D." If an "if" sentence isn’t true or false, how do "every" and "or" combine them? Max Kölbel tests Edgington’s fixes and shows where her theory faces hard limits.
  - *Deeper Philosophical Point:* Kölbel presses the Frege–Geach / embedding problem against Edgington’s non-factualism, examining quantified conditionals ("∀x (Fx → Gx)") and Boolean compounds of conditionals. He argues Edgington’s metalinguistic/truth-value-gap workarounds struggle to preserve compositional semantics across arbitrary logical embeddings.

#### Edgington’s Non-Truth-Conditional Suppositional Theory `[Intermediate]`
*Primary Source:* Edgington, D. (1986), “Do conditionals have truth-conditions?”, Crítica 18(52), 3–30; Edgington (2003), Mind & Language 18(4), 380–401.

- **Layer 1 — What Is It?** Dorothy Edgington (1986, 2003) argues that ordinary indicative conditionals do not have truth-conditions at all—they do not state propositions that are true or false. Instead, uttering or believing “If A, then B” is a suppositional act: judging or expressing confidence in B under the supposition of A, measured by conditional probability Pr(B | A).
- **Layer 2 — Why It Matters & Intuitive Analogy:** Compare a conditional bet: “I bet you 100 rupees that if it rains tomorrow, the match will be cancelled.” If it does NOT rain tomorrow, nobody wins or loses—the bet is simply called off rather than won by default! Edgington holds that ordinary indicative conditionals work like hypothetical commitments or conditional bets rather than descriptions of how the world is when ¬A holds.
- **Layer 3 — Deep Operational Mechanism:** In “Do conditionals have truth-conditions?” (1986, pp. 3–30), Edgington attacks both truth-functional and possible-world truth-conditional accounts through two decisive tests: (1) The Credence Equation (Adams’s Thesis): A rational agent’s degree of belief in “If A, then B” equals Pr(B | A) (provided Pr(A) > 0). Wait—can ANY proposition X systematically satisfy Pr(X) = Pr(B | A) across all probability distributions? By David Lewis’s triviality results, NO proposition (truth-conditional content) can have Pr(X) = Pr(B | A) in general without collapsing into triviality (forcing at most a handful of probability values)! (2) Rejection of Material and Selection-Function Alternatives: Material implication fails because Pr(A ⊃ B) ≥ Pr(¬A), making “If A, then B” near-certain whenever A is unlikely; and Stalnaker’s possible-worlds proposition A > B also cannot equal Pr(B | A) across all rational belief states. Conclusion: Indicative conditionals express conditional credences (epistemic endorsements of B on the supposition A) rather than propositions with truth-conditions.
- **Layer 4 — Dialectical Objections & Replies:** Truth-conditionalists raise two fierce objections: First, how can we validly use conditionals inside deductive arguments like Modus Ponens if they lack truth-values? (Edgington replies using probabilistic validity / uncertainty preservation: the uncertainty of a conclusion never exceeds the sum of the uncertainties of the premises.) Second, what happens when conditionals are embedded inside negations, disjunctions, conjunctions, or quantifiers? This is Kölbel’s (2000) central target.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Edgington does NOT say conditionals are meaningless! They have rich cognitive, inferential, and communicative meaning—governed by suppositional reasoning and conditional probability—even though they lack truth-conditions. Also distinguish Edgington from Jackson: Jackson keeps material truth-conditions and makes Pr(B | A) an assertibility rule; Edgington drops truth-conditions altogether.
- **Recall Anchor:** Edgington: No truth-conditions; “If A, B” = endorsing B under supposition A (Pr(B | A)), motivated by Adams’s Equation + Lewis’s triviality.

#### “What If?” Suppositional Reasoning and Epistemic Uncertainty `[Advanced]`
*Primary Source:* Edgington, D. (2003), “What if? Questions about conditionals”, Mind & Language 18(4), 380–401.

- **Layer 1 — What Is It?** In “What if? Questions about conditionals” (2003), Edgington extends her suppositional account to cognitive psychology, conditional questions, and human hypothetical reasoning, showing how agents navigate uncertainty by mentally simulating “what if A?” rather than evaluating truth-tables or distant worlds.
- **Layer 2 — Why It Matters & Intuitive Analogy:** When you ask a friend, “What if the train is cancelled—will you take a bus?” you are not asking about the truth-value of a disjunction (“Either the train isn’t cancelled or you’ll take a bus”). You are inviting them to temporarily add “the train is cancelled” to their stock of assumptions and evaluate “take a bus” from inside that hypothetical stance (the Ramsey Test).
- **Layer 3 — Deep Operational Mechanism:** Edgington (2003, pp. 380–401) marshals three lines of evidence for the suppositional framework: (1) Conditional Questions and Imperatives: Questions like “If it rains, will we stay inside?” and commands like “If the alarm rings, exit immediately” visibly do NOT express propositions with truth-conditions; rather, the antecedent A restricts the scope of the speech act (conditional question / conditional command) to the supposition A. Assertive indicative conditionals behave uniformly as conditional assertions/suppositional judgments. (2) Psychological Evidence on Truth-Table Tasks: Empirical studies of reasoning (such as the Wason selection task and conditional probability tasks) show that ordinary thinkers do not treat ¬A cases as verifying “If A, then B” (the “defective truth-table” intuition, where ¬A cases are treated as irrelevant); instead, their judgments align closely with conditional probability Pr(B | A). (3) Exportation and Importation: Sentences like “If A and B, then C” and “If A, then if B, then C” sound naturally equivalent—matching conditional probability Pr(C | A ∧ B)—whereas possible-worlds and material accounts struggle to capture both without distortion.
- **Layer 4 — Dialectical Objections & Replies:** Critics object that psychological intuitions about “irrelevant” ¬A cases might reflect pragmatic focus rather than absence of semantic truth-values, and that non-truth-conditionalism still owes a fully compositional semantics when “if” appears inside complex logical or quantificational constructions.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Notice how Edgington uses conditional questions (“If A, is B true?”) and conditional imperatives (“If A, do B!”) as positive evidence: neither can be analyzed by truth-functional A ⊃ B, yet both work seamlessly on the suppositional model where A sets a hypothetical context for the main clause.
- **Recall Anchor:** Edgington (2003): Conditional questions, imperatives, and empirical “defective truth-table” data confirm suppositionalism over truth-tables.

#### Kölbel on Compounds of Conditionals and Quantification `[Expert]`
*Primary Source:* Kölbel, M. (2000), “Edgington on compounds of conditionals”, Mind 109(433), 97–108.

- **Layer 1 — What Is It?** In “Edgington on compounds of conditionals” (2000), Max Kölbel tests Edgington’s non-truth-conditional expressivism against the Frege–Geach embedding problem, arguing that while Edgington sketches ad hoc treatments of negations, disjunctions, and iterated conditionals, her framework breaks down on conjunctions of conditionals and quantified conditionals.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Imagine a rulebook without truth-values: you might explain a single rule (“If you park here, you pay a fine”) as an instruction rather than a true/false statement. But how do you explain “Every car owner who parks here pays a fine if they stay over an hour” or “Either (if A, B) and (if C, D), or else E”? Standard compositional logic builds complex sentences out of the truth-values of their parts; if conditionals lack truth-values, how does the composer assemble them?
- **Layer 3 — Deep Operational Mechanism:** Kölbel (2000, pp. 97–108) examines Edgington’s non-truth-conditional programme step by step: Step 1 (Edgington’s Partial Repairs): Edgington had proposed bespoke paraphrases or probabilistic interpretations for simple embeddings—e.g. interpreting “Not (if A, then B)” as “If A, then not B”, “If A, then if B, then C” via Import–Export as “If A ∧ B, then C”, and certain disjunctions of conditionals. Step 2 (Conjunctions of Conditionals): Consider “If A, then B, and if C, then D” (e.g., “If the switch is up, the red light is on, and if the switch is down, the green light is on”). Edgington cannot simply treat the conjunction as having truth-conditions without giving its conjuncts truth-conditions, nor can a single conditional probability easily represent a compound of two conditionals with *distinct* antecedents A and C—especially when that conjunction is itself negated or disjoined! Step 3 (Quantification into Conditional Contexts): Kölbel’s sharpest blow targets quantified sentences such as “Every student will pass if they study” or “Someone will get angry if you open that door.” Here a quantifier (“every x”, “some x”) binds a variable inside an unasserted conditional open formula (“if x studies, x will pass”). Standard Tarskian semantics defines truth of ∀x φ(x) and ∃x φ(x) via satisfaction of φ(x) by objects. If “if Fx, then Gx” has no truth-conditions (no satisfaction conditions), expressivism lacks a systematic compositional rule for quantified conditionals.
- **Layer 4 — Dialectical Objections & Replies:** Suppositionalists and modern expressivists explore non-classical three-valued or trivalent/probabilistic logics (such as De Finetti-style conditional events, Adams’s p-validity, or Gibbardian/relational expressivism) to handle conjunctions and quantifiers without classical truth-conditions. Kölbel’s critique forces non-truth-conditionalists either to construct a full compositional non-truth-conditional semantics or to concede that quantified conditionals betray hidden truth-conditional structure.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam trap: Do NOT summarize Kölbel (2000) as merely saying “Edgington can’t handle Modus Ponens” or “Edgington can’t handle negated conditionals.” Kölbel explicitly acknowledges Edgington’s proposed treatments of negation, disjunction, and iteration, and focuses his sharpest critique on **conjunctions of conditionals** (especially embedded ones) and **quantification into conditionals**.
- **Recall Anchor:** Kölbel (2000): Edgington handles simple negations/iterations, but conjunctions with distinct antecedents and quantified conditionals (“∀x (if Fx, Gx)”) expose a compositional gap.

#### Argument Reconstructions (Unit 4)

##### Edgington’s Dilemma Against Truth-Conditional Theories (*Dorothy Edgington*, “Do conditionals have truth-conditions?”, Crítica 18(52) (1986), 3–30; “What if?”, Mind & Language 18(4) (2003), 380–401)
1. P1: Any adequate theory of indicative conditionals must respect the Equation: a rational agent’s degree of belief in “If A, then B” equals the conditional probability Pr(B | A) (whenever Pr(A) > 0).
2. P2: If “If A, then B” expressed a proposition X with truth-conditions, then rational degree of belief in the conditional would have to equal Pr(X), the probability that X is true.
3. P3: On the material account (X = A ⊃ B), Pr(A ⊃ B) systematically exceeds Pr(B | A) whenever Pr(A) < 1 and Pr(B | A) < 1; and by Lewis’s triviality results, no possible-world truth-condition X can satisfy Pr(X) = Pr(B | A) across all rational probability functions.
- **Bridge Inference:** No truth-conditional proposition can universally track conditional probability (Triviality + Material Mismatch).
- **Conclusion (⊢):** Therefore, indicative conditionals do not have truth-conditions; they express conditional credences / endorsements under supposition.
- **Classic Objection:** Kölbel (2000) and truth-conditionalists object that if conditionals lack truth-conditions, then embedded compounds—especially conjunctions of conditionals and quantified conditionals—cannot be given a systematic compositional semantics (the Frege–Geach problem).
- **Counter-Reply:** Edgington contends that genuine compounds of conditionals are rarer and more constrained than classical syntax suggests, often reducing via Import–Export or conditional-probability combinations, though Kölbel presses that quantified cases remain unresolved.

##### Kölbel’s Embedding and Quantification Objection to Edgington (*Max Kölbel*, “Edgington on compounds of conditionals”, Mind 109(433) (2000), 97–108)
1. P1: Natural language routinely embeds indicative conditionals inside conjunctions with distinct antecedents (“(If A, B) ∧ (If C, D)”) and within the scope of quantifiers (“For every x, if Fx then Gx” / “For some x, if Fx then Gx”).
2. P2: Standard compositional semantics accounts for complex sentences and quantified claims by assigning truth/satisfaction conditions to constituent clauses and combining them recursively.
3. P3: Edgington’s suppositional expressivism denies truth-conditions to conditionals, offering case-by-case paraphrases for negations and iterated conditionals that do not generalize to arbitrary conjunctions or variable-binding quantification.
- **Bridge Inference:** Without a systematic recursive alternative to satisfaction/truth-conditions, expressivism fails compositional adequacy for compound and quantified conditionals.
- **Conclusion (⊢):** Edgington’s non-truth-conditional account fails to provide an adequate general semantics for compounds of conditionals and quantified conditional statements.
- **Classic Objection:** Expressivists reply that one can formulate a non-truth-conditional probabilistic or three-valued logic (or revise how quantifiers interact with suppositional speech acts) rather than capitulating to classical material implication.
- **Counter-Reply:** Kölbel notes that any such compositional machinery either covertly reintroduces semantic values indistinguishable from truth/satisfaction conditions or still struggles to preserve Edgington’s Equation inside nested compounds.

#### Technical Lexicon (Unit 4)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Suppositional Theory (The Equation) (Pr(If A, B) = Pr(B | A))** | Probabilistic / Non-Truth-Conditional Semantics | Evaluating B under the supposition of A | Edgington’s thesis (building on Ramsey and Adams) that asserting or believing “If A, then B” expresses conditional credence Pr(B | A) rather than a truth-conditional proposition. | Edgington (1986), pp. 3–30; Edgington (2003), pp. 380–401 |
| **Triviality Results** | Formal Epistemology & Philosophy of Language | Collapse of conditional-probability truth-conditions | David Lewis’s theorems proving that no propositional truth-condition X can generally satisfy Pr(X) = Pr(B | A) across all rational probability functions without trivializing the probability space. | Edgington (1986), pp. 3–30 |
| **Frege–Geach Problem (for Conditionals)** | Meta-Semantics / Expressivism | Problem of unasserted embedded clauses | The challenge demanding that any non-truth-conditional (expressivist) theory explain how conditionals contribute systematically to the meaning of larger sentences when embedded under negation, conjunction, disjunction, or quantifiers. | Kölbel (2000), pp. 97–108 |
| **Quantified Conditionals (∀x (Fx → Gx) / ∃x (Fx → Gx))** | Compositional Semantics | Conditionals inside universal or existential quantifiers | Statements where a quantifier binds variables inside an embedded conditional clause; pressed by Kölbel (2000) as a decisive test that Edgington’s expressivism cannot handle without satisfaction conditions. | Kölbel (2000), pp. 97–108 |

---

## 3. Multiple-Choice Question Bank (20 Items)

### Q1. [Unit 1 · Basic · Conceptual] The truth-functional account
*Source: Strawson (1952), pp. 78–90*

On the classical truth-functional analysis of “If P, then Q” as the material conditional P ⊃ Q, under which exact combination of truth-values is the conditional false?

- **(A)** When P is true and Q is false
- **(B)** When P is false and Q is false
- **(C)** When P is false and Q is true
- **(D)** When P and Q share no causal or inferential connection

**Correct Answer:** **(A)** — A material conditional P ⊃ Q (equivalent to ¬(P ∧ ¬Q) and ¬P ∨ Q) is false if and only if its antecedent P is true and its consequent Q is false. In all other three rows of the truth-table, P ⊃ Q evaluates to true.
**Key Takeaway:** The lone falsity row (T/F → F) is the exact point of agreement between material implication and ordinary indicative conditionals; all controversy centers on the ¬P and Q rows.

- *Distractor (B) — Conjunction Confusion:* Students sometimes confuse “If P, then Q” with “P and Q” or expect two false clauses to yield a false whole. **Refutation:** On the material conditional P ⊃ Q ≡ ¬P ∨ Q, when P is false, ¬P is true, making the entire conditional true regardless of Q’s falsity.
- *Distractor (C) — Biconditional Reversal:* In pragmatic speech, “If P, then Q” is sometimes strengthened by perfection to “If and only if P, then Q”, which fails when P is false and Q is true. **Refutation:** Material implication is one-directional (P ⊃ Q), not a biconditional (P ↔ Q); a true consequent Q guarantees P ⊃ Q is true even when P is false.
- *Distractor (D) — Relevance-Connection Importation:* Strawson (1952) notes that ordinary speakers demand a grounding connection between P and Q. **Refutation:** Material implication is purely truth-functional and ignores relevance or causal connection; relevance is precisely what non-truth-functionalists add and materialists treat pragmatically.

### Q2. [Unit 1 · Intermediate · Formal-Logic] Material paradoxes of implication
*Source: Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39*

Which formal theorem of classical propositional logic captures the “negated conditional paradox” discussed in critiques of translating ordinary “if” by the hook (⊃)?

- **(A)** ¬(P ⊃ Q) ⊢ ¬P ∧ Q
- **(B)** ¬(P ⊃ Q) ⊢ P ∧ ¬Q
- **(C)** ¬(P ⊃ Q) ⊢ ¬P ∨ ¬Q
- **(D)** ¬(P ⊃ Q) ⊢ P ⊃ ¬Q

**Correct Answer:** **(B)** — Since P ⊃ Q is equivalent to ¬(P ∧ ¬Q), negating it yields ¬¬(P ∧ ¬Q), i.e., P ∧ ¬Q. Thus, denying a material conditional classically entails affirming its antecedent P and denying Q—a striking mismatch with ordinary denials such as “It is not the case that if you strike the match, it will light.”
**Key Takeaway:** Check negated conditionals carefully: ¬(P ⊃ Q) forces P to be true, whereas ordinary speakers deny “If P, Q” without committing themselves to P’s occurrence.

- *Distractor (A) — Reversed Polarity Trap:* Swapping which component is negated occurs easily when mentally negating ¬P ∨ Q without applying De Morgan’s Law properly. **Refutation:** By De Morgan’s Law, ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q, not ¬P ∧ Q.
- *Distractor (C) — Disjunctive Negation Slip:* Applying De Morgan’s Law to ¬(P ∧ Q) yields ¬P ∨ ¬Q, which students misapply to ¬(P ⊃ Q). **Refutation:** P ⊃ Q is ¬P ∨ Q, not P ∧ Q; its negation is a conjunction (P ∧ ¬Q), not a disjunction.
- *Distractor (D) — Conditional Negation Scope Shift:* In natural language, “not (if P, then Q)” is often interpreted as “if P, then not Q” (conditional negation / external-to-internal scope shift). **Refutation:** While ordinary intuition (and Edgington’s theory) links denying “If P, Q” to “If P, ¬Q”, in classical logic P ⊃ ¬Q is true whenever ¬P holds, whereas ¬(P ⊃ Q) requires P ∧ ¬Q.

### Q3. [Unit 1 · Intermediate · Primary-Text] The truth-functional account and Clark’s “Ifs and hooks”
*Source: Clark (1971), “Ifs and hooks”, Analysis 32(2), 33–39; Strawson (1952), pp. 78–90*

In “Ifs and hooks” (1971), how does Michael Clark engage with the Strawsonian orthodoxy against equating ordinary “if” with the truth-functional hook (⊃)?

- **(A)** He abandons truth-functional logic entirely in favour of Stalnaker’s possible-world selection function.
- **(B)** He argues that indicative conditionals are meaningless speech acts with no truth-values.
- **(C)** He scrutinizes anti-hook counterexamples for non-variable factual conditionals and defends the viability of truth-functional evaluation against hasty ordinary-language rejections.
- **(D)** He proves that conversational implicatures are non-cancellable and must be replaced by conventional robustness.

**Correct Answer:** **(C)** — Clark (1971) examines the mid-century anti-hook orthodoxy exemplified by Strawson (1952), testing standard objections about negated conditionals and ungrounded antecedents on factual conditionals, and arguing that truth-functional analysis withstands several standard ordinary-language criticisms.
**Key Takeaway:** Unit 1 pairs Strawson’s critique (1952) with two pro-hook rejoinders: Clark’s analytical defence on factual conditionals (1971) and Grice’s conversational-implicature framework (1989).

- *Distractor (A) — Unit 3 Anachronism:* Possible-worlds semantics appears later in the syllabus and is the most famous non-truth-functional alternative. **Refutation:** Clark (1971) does not adopt Stalnaker’s possible-world selection function; his paper defends aspects of the truth-functional hook for factual conditionals.
- *Distractor (B) — Edgington Attribution Error:* Non-truth-conditionalism is a major Unit 4 theme. **Refutation:** Denying truth-conditions to conditionals is Dorothy Edgington’s position (1986, 2003), not Michael Clark’s (1971).
- *Distractor (D) — Jackson Attribution Error:* Both Clark and Jackson defend the hook, making their arguments easy to conflate. **Refutation:** The non-cancellability objection to Grice and the conventional robustness thesis belong to Frank Jackson (1979) in Unit 2.

### Q4. [Unit 1 · Advanced · Assertion-Reason] Conversational Implicature
*Source: Grice (1989), pp. 22–40 & 58–85*

Consider Assertion [A] and Reason [R] in the context of Grice (1989):
[A]: For Grice, asserting “If P, then Q” when one knows ¬P to be true makes the utterance misleading without rendering it semantically false.
[R]: Under the Maxim of Quantity, asserting the weaker material conditional P ⊃ Q when one can assert the stronger ¬P conversationally implicates that one lacks grounds for ¬P and possesses an indirect, non-truth-functional ground connecting P to Q.

- **(A)** Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].
- **(B)** [A] is true, but [R] is false.
- **(C)** [A] is false, but [R] is true.
- **(D)** Both [A] and [R] are true, and [R] is the correct explanation of [A].

**Correct Answer:** **(D)** — Grice preserves the material conditional P ⊃ Q as “what is said” (so knowing ¬P makes P ⊃ Q literally true, not false), while invoking the Cooperative Principle—specifically the Maxim of Quantity and the Indirectness Condition—to explain why asserting P ⊃ Q when one knows ¬P is pragmatically misleading.
**Key Takeaway:** In Gricean pragmatics, falsity of conversational implicature does not entail falsity of what is literally said.

- *Distractor (A) — Explanatory Disconnect:* Students might verify both [A] and [R] independently without noticing that [R] states the exact mechanism generating [A]. **Refutation:** It is precisely because Quantity and the Indirectness Condition are conversational implicatures (rather than semantic entailments) that violating them renders the utterance misleading while leaving P ⊃ Q true.
- *Distractor (B) — Maxim Misattribution:* Some students recall only the Maxim of Quality (“do not say what you lack adequate evidence for”) and doubt Quantity’s role. **Refutation:** Grice explicitly relies on Quantity (“make your contribution as informative as is required”) to rule out asserting the weaker ¬P ∨ Q when one knows ¬P or Q.
- *Distractor (C) — Semantic-Pragmatic Conflation:* Following Strawson, one might think asserting “If P, Q” when knowing ¬P makes the statement false. **Refutation:** For Grice, what is said is strictly P ⊃ Q, which is true whenever ¬P holds.

### Q5. [Unit 1 · Expert · Multi-Statement] Conversational Implicature and Indirectness Condition
*Source: Grice (1989), pp. 22–40 & 58–85*

Which of the following statements accurately characterize Grice’s (1989) theory of indicative conditionals?
I. The “Indirectness Condition” (that a non-truth-functional ground links P and Q) is part of the semantic truth-conditions of “If P, then Q”.
II. Conversational implicatures generated by the Maxim of Quantity are in principle cancellable without logical contradiction.
III. In “Indicative conditionals”, Grice argues that a speaker who knows Q directly should normally assert Q rather than “If P, then Q”.
IV. Both Strawson (1952) and Grice (1989) hold that ¬P ⊢ “If P, then Q” is semantically valid.

- **(A)** II and III only
- **(B)** I and III only
- **(C)** II, III, and IV only
- **(D)** I, II, and IV only

**Correct Answer:** **(A)** — Statements II and III are accurate: Gricean conversational implicatures are cancellable and driven by Quantity (do not assert the weaker P ⊃ Q when you know ¬P or Q). Statement I is false because Grice makes the Indirectness Condition a conversational implicature, NOT a semantic truth-condition. Statement IV is false because Strawson rejects equating ordinary “if” with the hook.
**Key Takeaway:** For Grice, the Indirectness Condition belongs strictly to pragmatics (implicature), never semantics (what is said).

- *Distractor (B) — Semantics–Implicature Collapse:* Because Grice devotes significant space to the Indirectness Condition, students mistake it for an added truth-condition. **Refutation:** Adding the Indirectness Condition to truth-conditions would abandon the material-conditional analysis that Grice is explicitly defending.
- *Distractor (C) — Strawson Assimilation Error:* Strawson discusses the hook at length, tempting careless readers to attribute material validity to him. **Refutation:** Strawson (1952, pp. 78–90) argues against equating natural-language “if” with the hook and denies that ¬P alone makes ordinary conditionals true.
- *Distractor (D) — Double Attribution Trap:* Combines both the Indirectness-as-semantics error and the Strawson assimilation error. **Refutation:** Neither I nor IV holds in the primary texts of Strawson (1952) and Grice (1989).

### Q6. [Unit 2 · Basic · Primary-Text] Conditionals and their assertions
*Source: Jackson (1979), “On assertion and indicative conditionals”, Philosophical Review 88(4), 565–589*

In “On assertion and indicative conditionals” (1979), what core thesis does Frank Jackson defend regarding the semantics and assertibility of indicative conditionals?

- **(A)** Indicative conditionals have neither truth-conditions nor assertibility conditions.
- **(B)** Indicative conditionals have material truth-conditions (P ⊃ Q), while their assertibility is governed conventionally by conditional probability Pr(Q | P) via robustness.
- **(C)** Indicative conditionals express Stalnaker’s possible-world selection function f(P, w), not P ⊃ Q.
- **(D)** The impropriety of asserting “If P, then Q” when P is very improbable is a purely cancellable Gricean conversational implicature.

**Correct Answer:** **(B)** — Jackson (1979) retains the Equivalence Thesis—that “If P, then Q” has the truth-conditions of P ⊃ Q—while rejecting Grice’s conversational account in favour of a conventional-implicature assertibility rule: robustness of P ⊃ Q with respect to P, which equals high conditional probability Pr(Q | P).
**Key Takeaway:** Jackson = Material Truth-Conditions (P ⊃ Q) + Conventional Assertibility Condition (high Pr(Q | P)).

- *Distractor (A) — Radical Non-Cognitivism Error:* Confuses assertibility theories with total semantic nihilism. **Refutation:** Even Edgington (who denies truth-conditions) assigns clear assertibility/credence norms; Jackson assigns both truth-conditions and assertibility conditions.
- *Distractor (C) — Unit 3 Theory Swap:* Stalnaker is the other major philosopher distinguishing semantics from pragmatics for indicatives. **Refutation:** Jackson (1979) explicitly defends the Equivalence Thesis (truth-conditions = P ⊃ Q), rejecting possible-world truth-conditions for indicatives.
- *Distractor (D) — Grice–Jackson Inversion:* Both Grice and Jackson defend P ⊃ Q as semantic truth-conditions. **Refutation:** Jackson explicitly critiques Grice on cancellability and replaces conversational implicature with conventional implicature (robustness).

### Q7. [Unit 2 · Intermediate · Formal-Logic] Robustness and conditional probability
*Source: Jackson (1979), pp. 565–589*

How does Jackson formally connect “robustness of the material conditional P ⊃ Q with respect to P” to Adams’s conditional-probability assertibility rule?

- **(A)** Pr(P ⊃ Q | P) = Pr(P) × Pr(Q)
- **(B)** Pr(P ⊃ Q | P) = Pr(¬P) + Pr(Q)
- **(C)** Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P)
- **(D)** Pr(P ⊃ Q | P) = 1 − Pr(P | Q)

**Correct Answer:** **(C)** — Once P is conditioned upon (assuming P holds), ¬P has conditional probability 0, so Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) reduces identically to Pr(Q | P). Thus, one’s belief in P ⊃ Q is robust with respect to learning P just when Pr(Q | P) is high.
**Key Takeaway:** This elementary identity—Pr(P ⊃ Q | P) = Pr(Q | P)—is the mathematical heart of Jackson’s 1979 paper.

- *Distractor (A) — Independence Formula Trap:* Pr(P) × Pr(Q) looks familiar as the conjunction probability for independent events. **Refutation:** Conditionalizing on P does not yield Pr(P) × Pr(Q); indeed if P and Q are independent, Pr(Q | P) = Pr(Q).
- *Distractor (B) — Unconditional Disjunction Error:* Pr(¬P) + Pr(Q) resembles the probability of ¬P ∨ Q when ¬P and Q are disjoint, forgetting both conditioning on P and overlap. **Refutation:** Pr(¬P ∨ Q) = Pr(¬P) + Pr(P ∧ Q) (not conditioned on P); conditioning on P eliminates ¬P entirely and yields Pr(Q | P).
- *Distractor (D) — Inverse Confusion:* Reverses P and Q in conditional probability (a classic base-rate / conditional-inversion fallacy). **Refutation:** Pr(P ⊃ Q | P) equals Pr(Q | P), never 1 − Pr(P | Q).

### Q8. [Unit 2 · Advanced · Conceptual] Critique of Jackson’s Equivalence Thesis
*Source: Appiah (1984), “Jackson on the material conditional”, Australasian Journal of Philosophy 62(1), 77–81*

What is the central thrust of K. A. Appiah’s (1984) critique of Frank Jackson’s material-conditional theory?

- **(A)** Jackson should abandon conditional probability and return to Strawson’s causal-connection truth-conditions.
- **(B)** Jackson miscalculated the truth-table of P ⊃ Q for false antecedents.
- **(C)** Jackson overlooks that Gricean implicatures are actually conventional rather than conversational.
- **(D)** Splitting truth-conditions (Pr(P ⊃ Q)) from assertibility/acceptance norms (Pr(Q | P)) renders the alleged material truth-conditions semantically and epistemically disconnected from how speakers evaluate conditionals.

**Correct Answer:** **(D)** — Appiah (1984) argues that once assertibility and rational conditional acceptance are governed entirely by Pr(Q | P), retaining P ⊃ Q as the proposition expressed creates an unmotivated gulf between semantic truth-conditions and rational credence/belief revision.
**Key Takeaway:** Appiah presses the “epiphenomenal truth-condition” objection: if speakers never evaluate conditionals by Pr(P ⊃ Q), why insist P ⊃ Q is what conditionals mean?

- *Distractor (A) — Misplaced Strawsonian Return:* Appiah opposes the material conditional, just as Strawson did. **Refutation:** Appiah engages Jackson’s probabilistic/assertibility apparatus rather than advocating a return to Strawson’s 1952 ordinary-language analysis.
- *Distractor (B) — Elementary Logic Fabrication:* Students unfamiliar with Appiah might guess a technical error in Jackson’s logic. **Refutation:** Jackson’s formal probability derivation Pr(P ⊃ Q | P) = Pr(Q | P) is mathematically valid; Appiah challenges its philosophical significance.
- *Distractor (C) — Position Reversal:* Swaps Jackson’s own claim against Grice onto Appiah. **Refutation:** Saying the constraint is conventional rather than conversational is Jackson’s (1979) move, not Appiah’s objection to Jackson.

### Q9. [Unit 2 · Advanced · Assertion-Reason] Conventional vs. Conversational Implicature in Conditionals
*Source: Jackson (1979), pp. 565–589; Grice (1989)*

Evaluate Assertion [A] and Reason [R] in Jackson’s (1979) critique of Grice:
[A]: Jackson rejects Grice’s conversational-implicature explanation of why we do not assert “If the sun explodes tomorrow, I will be happy” when we are nearly certain the sun will not explode.
[R]: Unlike Gricean conversational implicatures, the oddity of asserting that conditional cannot be cancelled by explicitly adding “...and I say this solely because the sun won’t explode tomorrow.”

- **(A)** Both [A] and [R] are true, and [R] is the correct explanation of [A].
- **(B)** Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].
- **(C)** [A] is true, but [R] is false.
- **(D)** [A] is false, but [R] is true.

**Correct Answer:** **(A)** — Jackson explicitly uses the failure of cancellability as his decisive reason for rejecting Grice’s conversational-implicature account and positing a conventional assertibility rule (robustness / high Pr(Q | P)) attached to the word “if”.
**Key Takeaway:** Cancellability is the acid test separating Grice (Unit 1: conversational implicature) from Jackson (Unit 2: conventional implicature / assertibility).

- *Distractor (B) — Causal Link Denial:* Students who know Jackson also uses probability calculus might overlook that non-cancellability is what eliminates Grice’s alternative. **Refutation:** Non-cancellability is precisely Jackson’s diagnostic reason for upgrading the constraint from conversational to conventional.
- *Distractor (C) — Fake Cancellability Claim:* One might assume any pragmatic oddity can be explicitly cancelled in philosophy. **Refutation:** Jackson shows that explicitly announcing “I say this because ¬P” makes an indicative conditional sound incoherent, proving the constraint is not conversational.
- *Distractor (D) — Grice–Jackson Conflation:* Because both defend P ⊃ Q, students sometimes think Jackson merely endorses Grice. **Refutation:** Jackson (1979) explicitly rejects Grice’s conversational mechanism in favour of conventional implicature.

### Q10. [Unit 2 · Expert · Multi-Statement] Saving the original account of conditionals
*Source: Rieger (2006), “A simple theory of conditionals”, Analysis 66(3), 233–240; Jackson (1979); Appiah (1984)*

Which of the following statements accurately capture the positions in Unit 2 (“Asserting Conditionals”)?
I. Adam Rieger’s “simple theory” (2006) defends the classical material conditional (A ⊃ B) plus pragmatics on grounds of semantic simplicity.
II. On Jackson’s (1979) theory, whenever Pr(P) is very low, Pr(P ⊃ Q) is high even if Pr(Q | P) is low.
III. Rieger (2006) abandons the truth-functional hook in favour of a non-truth-conditional expressivism.
IV. Appiah (1984) endorses Jackson’s defence of the Equivalence Thesis without qualification.

- **(A)** I and IV only
- **(B)** I and II only
- **(C)** II and III only
- **(D)** I, II, and III only

**Correct Answer:** **(B)** — Statements I and II are both true: Rieger (2006) revives and defends the classical material conditional (“saving the original account”) via theoretical simplicity and pragmatics; and Jackson (1979) explicitly highlights that Pr(P ⊃ Q) ≥ Pr(¬P) is high whenever Pr(P) is low, even if Pr(Q | P) is low. Statements III and IV reverse Rieger’s and Appiah’s actual positions.
**Key Takeaway:** Keep the three Unit 2 figures sharply separated: Jackson (material truth + conventional robustness), Appiah (critique of Jackson’s material hybrid), Rieger (fresh simplicity defence of material truth + pragmatics).

- *Distractor (A) — Appiah Reversal:* Seeing “Jackson on the material conditional” in the title, a student might guess Appiah agrees with Jackson. **Refutation:** Appiah (1984) is a critical response arguing against Jackson’s defence of the material conditional.
- *Distractor (C) — Rieger–Edgington Swap:* “Simple theory” sounds as if it might mean a pared-down non-truth-conditional view. **Refutation:** Rieger’s “simple theory” explicitly defends the truth-functional material conditional A ⊃ B, directly opposing Edgington’s expressivism.
- *Distractor (D) — Partial True-Set Trap:* I and II are true, tempting inclusion of III if Rieger’s position is misremembered. **Refutation:** Statement III is flatly false: Rieger (2006) defends material truth-conditions.

### Q11. [Unit 3 · Basic · Conceptual] Analysis of indicative conditionals using possible worlds
*Source: Stalnaker (1975), “Indicative conditionals”, Philosophia 5(3), 269–286*

According to Robert Stalnaker’s possible-worlds semantics, when is the conditional “If A, then B” (A > B) true at a possible world w?

- **(A)** When B is true in every possible world in the entire logical space where A is true
- **(B)** When either A is false at w or B is true at w
- **(C)** When B is true at f(A, w), the closest possible world to w in which A is true
- **(D)** When the speaker’s conditional probability Pr(B | A) exceeds 0.5 at w

**Correct Answer:** **(C)** — Stalnaker models conditionals via a selection function f(A, w) picking the nearest (most similar) world to w where A holds; A > B is true at w iff B is true at f(A, w).
**Key Takeaway:** Notice the contrast: strict implication quantifies over ALL A-worlds; material implication checks ONLY w; Stalnaker checks the CLOSEST A-world f(A, w).

- *Distractor (A) — Strict Implication Trap:* Strict implication □(A ⊃ B) is also a possible-worlds account of conditionals. **Refutation:** Strict implication validates Antecedent Strengthening and fails for ordinary contingent conditionals; Stalnaker uses a variably strict selection function f(A, w), not universal quantification over all A-worlds.
- *Distractor (B) — Material Hook Regression:* That is the classical truth-table of A ⊃ B. **Refutation:** On Stalnaker’s semantics, if A is false at w, truth at w depends on what holds at f(A, w), NOT on ¬A alone.
- *Distractor (D) — Threshold-Probability Confusion:* Conditional probability appears in Adams, Jackson, and Edgington. **Refutation:** Stalnaker (1975) gives truth-conditions via possible worlds f(A, w), not a probabilistic threshold.

### Q12. [Unit 3 · Intermediate · Formal-Logic] Selection function constraints and paradox blocking
*Source: Stalnaker (1975), pp. 269–286*

Which semantic feature of Stalnaker’s selection function f(A, w) guarantees that ¬A does NOT entail A > B, while still ensuring Modus Ponens (A, A > B ⊨ B) remains valid?

- **(A)** f(A, w) always selects the actual world w even when A is false at w.
- **(B)** f(A, w) selects a world where both A and B are false.
- **(C)** f(A, w) is undefined whenever A is false at w.
- **(D)** When A is true at w, Centering ensures f(A, w) = w (validating Modus Ponens); when A is false at w, f(A, w) ≠ w is an A-world where B need not hold (blocking ¬A ⊨ A > B).

**Correct Answer:** **(D)** — Centering (if A holds at w, then f(A, w) = w) guarantees that if A and A > B are true at w, then B holds at f(A, w) = w, validating Modus Ponens. Meanwhile, when ¬A holds at w, Success requires f(A, w) to be an A-world (hence ≠ w), and B can easily be false there—blocking the false-antecedent paradox.
**Key Takeaway:** Two axioms explain Stalnaker’s logic in one breath: Centering (gives Modus Ponens) + Success (forces f(A, w) away from w when ¬A at w, blocking material paradoxes).

- *Distractor (A) — Collapsed Selection Error:* Confuses Centering (which applies only when A is already true at w) with an unrestricted rule. **Refutation:** If f(A, w) = w when A is false at w, it would violate Success (that A be true at f(A, w)).
- *Distractor (B) — Success Violation:* Misreads how a counterexample world falsifies A > B. **Refutation:** To falsify A > B, f(A, w) must make A true and B false, never A false.
- *Distractor (C) — Truth-Value Gap Misattribution:* Confuses Stalnaker with conditional-assertion / trivalent gap theories. **Refutation:** For Stalnaker, f(A, w) is defined for every possible antecedent A (only impossible antecedents select the absurd world), even when A is false at w.

### Q13. [Unit 3 · Intermediate · Primary-Text] Context Set and Reasonable Inference
*Source: Stalnaker (1975), “Indicative conditionals”, Philosophia 5(3), 269–286*

In Stalnaker (1975), what is the “context set”, and what role does it play in distinguishing indicative from subjunctive conditionals?

- **(A)** The set of possible worlds compatible with conversational participants’ shared presuppositions; indicative conditionals are pragmatically constrained to select f(A, w) from inside this set when A is compatible with it.
- **(B)** The set of all logically impossible worlds where contradictions hold; only subjunctives use it.
- **(C)** The ordered list of Gricean conversational maxims governing Quantity and Manner.
- **(D)** The set of sentences in a speaker’s memory whose conditional probability equals 1.

**Correct Answer:** **(A)** — Stalnaker defines the context set as the set of possible worlds compatible with what is presupposed (taken for granted) in conversation. Indicative conditionals obey a pragmatic constraint keeping f(A, w) inside the context set whenever A is compatible with it, whereas subjunctives signal that f may look outside the context set.
**Key Takeaway:** For Stalnaker, the Oswald–Kennedy indicative/subjunctive divergence is pragmatic (inside vs. outside the context set), not a difference in core selection-function semantics.

- *Distractor (B) — Impossible-World Confusion:* Counterfactuals with impossible antecedents (“counterpossibles”) are a separate advanced topic in modal logic. **Refutation:** Stalnaker’s context set consists of epistemically live *possible* worlds compatible with common ground, not impossible worlds.
- *Distractor (C) — Gricean Terminology Swap:* Both Grice and Stalnaker use pragmatics to solve conditional puzzles. **Refutation:** Grice uses conversational maxims; Stalnaker (1975) introduces the possible-worlds notion of a context set.
- *Distractor (D) — Sentential Epistemic Trap:* Subtly swaps possible worlds for linguistic sentences. **Refutation:** The context set is a set of *possible worlds*, not a set of sentences.

### Q14. [Unit 3 · Advanced · Assertion-Reason] Reasonable inference vs. semantic validity
*Source: Stalnaker (1975), pp. 269–286*

Consider Assertion [A] and Reason [R] in Stalnaker (1975):
[A]: On Stalnaker’s semantics, the inference “Either A or B; therefore if not-A, then B” (A ∨ B / ∴ ¬A > B) is NOT semantically valid, yet it counts as a “reasonable inference”.
[R]: Asserting “A or B” updates the conversational context set so that A ∨ B holds at every world in it, and the pragmatic constraint on indicative conditionals then forces f(¬A, w) to lie within that updated context set where B must be true.

- **(A)** Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].
- **(B)** Both [A] and [R] are true, and [R] is the correct explanation of [A].
- **(C)** [A] is true, but [R] is false.
- **(D)** [A] is false, but [R] is true.

**Correct Answer:** **(B)** — Stalnaker explicitly uses the disjunction-to-conditional inference to illustrate “reasonable inference” without semantic validity: asserting A ∨ B restricts the context set to (A ∨ B)-worlds, and the indicative pragmatic constraint forces f(¬A, w) into that set, making ¬A > B true/assertible relative to the updated context.
**Key Takeaway:** If A ∨ B were semantically equivalent to ¬A > B, Stalnaker’s conditional would collapse back into the material conditional A ⊃ B; “reasonable inference” saves the intuition without collapsing the semantics.

- *Distractor (A) — Mechanism–Fact Split:* Might recognize both claims from Stalnaker without linking the context-set update directly to why the inference is “reasonable”. **Refutation:** Context-set restriction plus the indicative pragmatic constraint IS Stalnaker’s exact definition and explanation of why the inference is reasonable.
- *Distractor (C) — Static Context Error:* Students who think of context as fixed prior to utterance miss how assertion updates the context set. **Refutation:** Dynamic context-set update upon asserting A ∨ B is central to Stalnaker (1975).
- *Distractor (D) — Material Validity Importation:* In classical logic A ∨ B ⊢ ¬A ⊃ B is valid, tempting students to reject [A]. **Refutation:** On Stalnaker’s selection-function semantics, A ∨ B does NOT entail ¬A > B (otherwise A alone would entail A ∨ B and hence ¬A > B, reintroducing the false-antecedent paradox).

### Q15. [Unit 3 · Expert · Multi-Statement] Counterfactuals, fake tense, and modal horizons
*Source: von Fintel (2012), “Subjunctive conditionals”, pp. 466–477*

Which of the following claims accurately reflect Kai von Fintel’s (2012) analysis of subjunctive/counterfactual conditionals?
I. Subjunctive conditionals semantically entail that their antecedent is false.
II. Past-tense morphology in subjunctives (such as “If Maya were here tomorrow...”) often functions as “fake” tense marking modal distance / domain-widening rather than past time.
III. On variably strict possible-worlds semantics, Antecedent Strengthening (from A □→ B to (A ∧ C) □→ B) fails, as shown by Sobel sequences.
IV. Subjunctives can be used in diagnostic arguments where the speaker takes the antecedent to be true (e.g., Anderson’s arsenic example).

- **(A)** I and III only
- **(B)** I, II, and IV only
- **(C)** II, III, and IV only
- **(D)** I, II, III, and IV

**Correct Answer:** **(C)** — Statements II, III, and IV are all hallmarks of von Fintel (2012): “fake” past morphology signals modal domain widening rather than temporal pastness; variably strict semantics invalidates Antecedent Strengthening (Sobel sequences); and Anderson’s example shows subjunctives do NOT semantically entail ¬A (Statement I is false).
**Key Takeaway:** Never equate “subjunctive/counterfactual conditional” with “false antecedent entailed”—falsehood of A is at most a defeasible pragmatic expectation.

- *Distractor (A) — “Counter-to-Fact” Literalism:* The label “counterfactual” strongly suggests ¬A must be semantically entailed. **Refutation:** Both von Fintel (2012) and Anderson’s arsenic case refute semantic entailment of ¬A.
- *Distractor (B) — Inconsistent Pairing Trap:* Students may remember fake tense and Anderson’s example while still assuming I holds by definition. **Refutation:** Statements I and IV directly contradict each other: if subjunctives can be felicitously asserted when the speaker believes A is true, they cannot semantically entail ¬A.
- *Distractor (D) — All-True Inclusion Bias:* Every option sounds sophisticated and textbook-like. **Refutation:** Statement I is the classic textbook misconception that von Fintel explicitly dismantles.

### Q16. [Unit 4 · Basic · Conceptual] Examining Other Approaches: Suppositional Theory
*Source: Edgington (1986), “Do conditionals have truth-conditions?”, pp. 3–30; Edgington (2003), pp. 380–401*

According to Dorothy Edgington (1986, 2003), what is the core semantic/epistemic status of an ordinary indicative conditional “If A, then B”?

- **(A)** It expresses the truth-functional material proposition ¬A ∨ B.
- **(B)** It expresses a necessary truth-value true in all closest possible worlds.
- **(C)** It is a meaningless pseudo-sentence lacking both cognitive and inferential roles.
- **(D)** It lacks truth-conditions altogether; instead, asserting or believing it expresses conditional credence—judging B under the supposition of A, measured by Pr(B | A).

**Correct Answer:** **(D)** — Edgington defends a non-truth-conditional, suppositional account: indicative conditionals do not state propositions with truth-conditions, but instead express conditional degrees of belief Pr(B | A) (endorsing B on the supposition A).
**Key Takeaway:** Edgington’s Equation: Pr(If A, then B) = Pr(B | A), coupled with rejecting truth-conditions for indicative conditionals.

- *Distractor (A) — Materialist Confusion:* Students might confuse Edgington with Jackson (who uses Pr(B | A) as an assertibility rule alongside ¬A ∨ B). **Refutation:** Edgington explicitly rejects ¬A ∨ B as the meaning of indicative conditionals.
- *Distractor (B) — Possible-Worlds Importation:* Possible worlds dominate Unit 3. **Refutation:** Edgington (1986) argues against both truth-functional and possible-world truth-conditions.
- *Distractor (C) — Nihilism Caricature:* “No truth-conditions” is often misread as “no meaning or logic”. **Refutation:** Edgington insists conditionals are central to rational inference and decision-making, governed by conditional probability and uncertainty preservation.

### Q17. [Unit 4 · Intermediate · Primary-Text] What if? Questions about Conditionals
*Source: Edgington (2003), “What if? Questions about conditionals”, Mind & Language 18(4), 380–401*

In “What if? Questions about conditionals” (2003), how does Edgington use conditional questions (e.g. “If it rains, will we stay inside?”) and empirical reasoning tasks to support her suppositional theory?

- **(A)** She argues that conditional questions restrict a speech act to the supposition of the antecedent (making no truth-conditional claim about ¬A), matching empirical findings that ordinary thinkers treat ¬A cases as irrelevant rather than verifying.
- **(B)** She shows that conditional questions are truth-functional disjunctions ¬A ∨ ?B.
- **(C)** She concedes to Kölbel that conditional questions prove indicative conditionals must have material truth-conditions.
- **(D)** She argues that conditional questions belong exclusively to subjunctive mood and cannot be asked in the indicative.

**Correct Answer:** **(A)** — Edgington (2003) shows that conditional questions and imperatives transparently restrict an interrogative or directive act to the supposition A, while psychological studies on truth-table evaluation show ordinary reasoners treat ¬A cases as irrelevant (“defective truth-table”) and track conditional probability Pr(B | A).
**Key Takeaway:** Conditional questions (“If A, is B?”) and conditional imperatives (“If A, do B!”) illustrate suppositional scoping without underlying truth-conditions.

- *Distractor (B) — Pseudo-Disjunction Fabrication:* Mimics the materialist translation ¬A ∨ B. **Refutation:** A disjunction of a proposition and a question (“¬A or will we stay inside?”) fails to capture “If it rains, will we stay inside?” as Edgington emphasizes.
- *Distractor (C) — Opponent Concession Error:* Inverts the dialectical direction between Edgington and Kölbel. **Refutation:** Edgington (2003) defends suppositionalism rather than conceding material truth-conditions.
- *Distractor (D) — Mood Confusion:* Conflates Unit 3’s subjunctive mood discussion with conditional questions. **Refutation:** “If it rains, will we stay inside?” is a standard indicative conditional question.

### Q18. [Unit 4 · Advanced · Formal-Logic] Lewisian Triviality and the Equation
*Source: Edgington (1986), pp. 3–30*

Why do David Lewis’s triviality results play a pivotal role in Edgington’s argument (1986) against truth-conditional theories of indicative conditionals?

- **(A)** They prove that Pr(B | A) is always equal to Pr(A ∧ B).
- **(B)** They prove that no proposition X with classical truth-conditions can satisfy Pr(X) = Pr(B | A) across all rational probability distributions without trivializing the probability space.
- **(C)** They prove that material implication A ⊃ B satisfies Pr(A ⊃ B) = Pr(B | A) whenever Pr(A) < 1.
- **(D)** They prove that Modus Ponens is invalid in conditional probability.

**Correct Answer:** **(B)** — Lewis’s triviality theorems show that if “If A, then B” expressed a proposition X whose probability Pr(X) always equaled Pr(B | A) across rational credence functions closed under conditionalization, only trivial probability spaces (with very few distinguishable values) could exist. Edgington uses this to conclude that “If A, then B” does NOT express a truth-conditional proposition.
**Key Takeaway:** Triviality + the Equation Pr(If A, B) = Pr(B | A) ⇒ “If A, B” cannot have propositional truth-conditions.

- *Distractor (A) — Joint vs. Conditional Probability Error:* Both expressions involve A and B in probability calculus. **Refutation:** Pr(B | A) = Pr(A ∧ B) / Pr(A), which equals Pr(A ∧ B) only when Pr(A) = 1.
- *Distractor (C) — Inequality Inversion:* Students forget the direction of the gap between Pr(A ⊃ B) and Pr(B | A). **Refutation:** Pr(A ⊃ B) = Pr(¬A) + Pr(A ∧ B), which is strictly greater than Pr(B | A) whenever 0 < Pr(A) < 1 and Pr(B | A) < 1.
- *Distractor (D) — Validity Collapse Error:* Denying truth-conditions sounds as if Modus Ponens must fail. **Refutation:** Edgington explicitly preserves Modus Ponens under probabilistic validity (uncertainty of B ≤ uncertainty of A + uncertainty of “If A, B”).

### Q19. [Unit 4 · Expert · Assertion-Reason] Compounds of Conditionals
*Source: Kölbel (2000), “Edgington on compounds of conditionals”, Mind 109(433), 97–108*

Assess Assertion [A] and Reason [R] in Max Kölbel’s (2000) critique of Edgington:
[A]: Max Kölbel argues that Edgington’s non-truth-conditional expressivism faces a decisive Frege–Geach embedding problem beyond simple negated or iterated conditionals.
[R]: Edgington’s case-by-case paraphrases for negations and iterated conditionals do not yield a systematic compositional semantics for conjunctions of conditionals with distinct antecedents or for conditionals embedded under quantifiers (e.g. ∀x (if Fx, Gx)).

- **(A)** Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].
- **(B)** [A] is true, but [R] is false.
- **(C)** Both [A] and [R] are true, and [R] is the correct explanation of [A].
- **(D)** [A] is false, but [R] is true.

**Correct Answer:** **(C)** — Kölbel (2000) grants that Edgington addresses certain negations, disjunctions, and stacked conditionals, but demonstrates that conjunctions of conditionals (especially embedded ones) and quantification into conditional contexts defeat her expressivist framework for want of compositional satisfaction/truth-conditions.
**Key Takeaway:** Kölbel’s sharpest weapons against Edgington are (1) conjunctions with distinct antecedents and (2) quantified conditionals.

- *Distractor (A) — Explanatory Separation Trap:* Students might verify both claims without seeing that [R] specifies the exact structural locus of Kölbel’s Frege–Geach objection. **Refutation:** Failure to handle conjunctions and quantified conditionals compositionally IS the exact reason Kölbel judges the Frege–Geach problem unresolved.
- *Distractor (B) — Expressivist Optimism Error:* Students sympathetic to Edgington may assume her Import–Export rule solves all embeddings. **Refutation:** Import–Export handles “If A, then (if B, C)”, not “(If A, B) ∧ (If C, D)” or “Every student passes if they study”.
- *Distractor (D) — Anti-Frege–Geach Denial:* Assumes the Frege–Geach problem applies only to moral expressivism, not conditionals. **Refutation:** Kölbel (2000) explicitly applies the Frege–Geach embedding challenge to Edgington’s non-truth-conditional theory of conditionals.

### Q20. [Unit 4 · Expert · Multi-Statement] Cross-Unit Synthesis: Semantics, Pragmatics, Worlds, and Compounds
*Source: DSE 65 Units 1–4 Synthesis (Grice 1989; Jackson 1979; Stalnaker 1975; Edgington 1986; Kölbel 2000)*

Which of the following cross-unit comparisons are philosophically accurate?
I. Grice (1989), Jackson (1979), and Rieger (2006) all retain P ⊃ Q as the semantic truth-condition of indicative “If P, then Q”.
II. Stalnaker (1975) rejects P ⊃ Q as the semantic truth-condition of indicative conditionals, substituting f(P, w).
III. Both Jackson (1979) and Edgington (1986) treat Pr(Q | P) as governing the acceptability/assertibility of indicative conditionals, while disagreeing on whether conditionals have truth-conditions.
IV. Kölbel (2000) defends Edgington against all Frege–Geach objections concerning quantified conditionals.

- **(A)** I and II only
- **(B)** II and III only
- **(C)** I, III, and IV only
- **(D)** I, II, and III only

**Correct Answer:** **(D)** — Statements I, II, and III accurately map the entire DSE 65 landscape: Grice, Jackson, and Rieger defend material truth-conditions (with varying pragmatic/assertibility supplements); Stalnaker moves to possible-world selection functions; Jackson and Edgington share the Pr(Q | P) assertibility/credence norm while splitting over truth-conditions. Statement IV is false because Kölbel critiques—rather than defends—Edgington on quantified and compound conditionals.
**Key Takeaway:** Mastering DSE 65 means tracking exactly where theorists agree (e.g., Jackson & Edgington on Pr(Q | P); Grice, Jackson & Rieger on P ⊃ Q) and where they diverge (truth-conditions vs. non-truth-conditionalism, worlds vs. hooks).

- *Distractor (A) — Missed Bridge Trap:* Students often put Jackson and Edgington in totally separate mental boxes and miss their shared reliance on Adams’s Thesis Pr(Q | P). **Refutation:** Statement III is true: both accept the conditional-probability norm for assertion/credence, differing on whether P ⊃ Q underlies it as truth-conditions.
- *Distractor (B) — Rieger Misclassification:* Students sometimes hesitate over whether Rieger belongs with Grice and Jackson on P ⊃ Q. **Refutation:** Rieger (2006) explicitly defends the material conditional account (“A simple theory of conditionals”).
- *Distractor (C) — Kölbel Alignment Inversion:* Seeing “Edgington” in Kölbel’s title, one might mistake Kölbel for a follower of Edgington. **Refutation:** Kölbel (2000) is a critique showing Edgington’s failure on conjunctions and quantified compounds of conditionals.

---

## 4. Match-the-Following Columns (4 Sets)

### Unit 1: Truth-Functional Hook, Paradoxes, and Gricean Pragmatics [Unit 1 · Intermediate]
Match each thinker or logical principle in Column A with its exact thesis or formula in Column B.

| # | Thinker / Concept (List I) | Exact Thesis / Formal Characterization (List II) | Rationale |
|---:|---|---|---|
| 1 | P. F. Strawson (1952) | Argues ordinary “if” requires a grounding connection and resists truth-functional reduction to ⊃ | In Introduction to Logical Theory (pp. 78–90), Strawson critiques equating ordinary logical words with truth-functional constants. |
| 2 | M. Clark (1971) | Re-examines “Ifs and hooks”, defending truth-functional evaluation for factual conditionals | Clark (1971, Analysis 32(2), 33–39) pushes back against hasty ordinary-language dismissals of the hook for factual conditionals. |
| 3 | H. P. Grice (1989) | Saves A ⊃ B semantically by explaining paradoxes via Maxim of Quantity and Indirectness Condition | Grice separates “what is said” (A ⊃ B) from cancellable conversational implicatures. |
| 4 | False-Antecedent Paradox | ¬P ⊢ P ⊃ Q (any false antecedent makes the material conditional true) | Because P ⊃ Q ≡ ¬P ∨ Q, falsity of P entails truth of P ⊃ Q classically. |
| 5 | Negated Material Conditional | ¬(P ⊃ Q) ⊢ P ∧ ¬Q (denying P ⊃ Q entails affirming P) | This formal entailment clashes sharply with ordinary denials of indicative conditionals. |

### Unit 2: Asserting Conditionals and Saving the Material Account [Unit 2 · Advanced]
Match each Unit 2 thinker or concept with its precise philosophical role.

| # | Thinker / Notion (List I) | Philosophical Role (List II) | Rationale |
|---:|---|---|---|
| 1 | Frank Jackson (1979) | Pairs material truth-conditions (P ⊃ Q) with a conventional assertibility rule of robustness Pr(Q | P) | Jackson rejects Gricean cancellability and proves Pr(P ⊃ Q | P) = Pr(Q | P). |
| 2 | K. A. Appiah (1984) | Critiques Jackson’s Equivalence Thesis by exposing the disconnect between Pr(P ⊃ Q) and Pr(Q | P) | Appiah argues that if speakers track Pr(Q | P), material truth-conditions become semantically idle. |
| 3 | Adam Rieger (2006) | Mounts a “simple theory” defending classical material implication + pragmatics against intensional rivals | Rieger revives the parsimony and compositionality advantages of A ⊃ B. |
| 4 | Robustness (Jackson) | Resilience of high credence in P ⊃ Q upon conditionalizing on P | Explains why low-Pr(P) conditionals with low Pr(Q | P) are unassertible despite high Pr(P ⊃ Q). |

### Unit 3: Possible Worlds, Context Sets, and Subjunctives [Unit 3 · Intermediate]
Match each possible-worlds concept with its exact definition or diagnostic function.

| # | Concept / Author (List I) | Definition / Function (List II) | Rationale |
|---:|---|---|---|
| 1 | Selection Function f(A, w) | Picks the closest possible world to w in which antecedent A holds | Core semantic operator in Stalnaker (1975): A > B is true at w iff B holds at f(A, w). |
| 2 | Context Set (Stalnaker) | Set of worlds compatible with conversational participants’ shared presuppositions | Indicative conditionals pragmatically restrict f(A, w) to lie within this set when A is compatible with it. |
| 3 | Reasonable Inference | Disjunction-to-conditional step (A ∨ B ⇒ ¬A > B) warranted by context-set update without semantic validity | Distinguishes pragmatic assertibility transfer from classical entailment across all worlds. |
| 4 | “Fake” Past Morphology (von Fintel) | Past-tense marking in subjunctives signaling modal domain-widening rather than past time | Explains sentences like “If she were here tomorrow, she would help.” |
| 5 | Anderson’s Arsenic Case | Shows subjunctive conditionals do not semantically entail falsity of their antecedent | Doctors assert “If he had taken arsenic, he would show these symptoms” to argue that he did take arsenic. |

### Unit 4: Suppositionalism, Triviality, and Compound Embeddings [Unit 4 · Expert]
Match each Unit 4 thesis or problem with its author or technical significance.

| # | Thesis / Problem (List I) | Author / Technical Significance (List II) | Rationale |
|---:|---|---|---|
| 1 | Edgington (1986) | Uses Adams’s Equation and Lewisian triviality to deny truth-conditions to indicative conditionals | Argues conditionals express conditional credence Pr(B | A) rather than propositions. |
| 2 | Edgington (2003) | Supports suppositionalism via conditional questions, imperatives, and empirical “defective truth-table” findings | Shows “what if?” reasoning brackets ¬A cases rather than verifying the conditional. |
| 3 | Max Kölbel (2000) | Presses the Frege–Geach challenge via conjunctions of conditionals and quantified conditionals | Argues Edgington’s ad hoc paraphrases for negation and iteration fail to generalize compositionally. |
| 4 | Lewisian Triviality | Proves no propositional truth-condition X can generally satisfy Pr(X) = Pr(B | A) | Blocks attempts to combine truth-conditional semantics with unrestricted adherence to the Equation. |

---

## 5. Short, Medium & Long Essay Q&As (8 Items)

### [5 Marks · 150–250 words · Unit 1 · Basic] Explain the paradoxes of material implication and how Grice (1989) uses the Maxim of Quantity to defend the truth-functional account of indicative conditionals.
*Source: Grice (1989), pp. 22–40 & 58–85; Strawson (1952), pp. 78–90 · Key Terms: Material conditional (P ⊃ Q), ¬P ⊢ P ⊃ Q and Q ⊢ P ⊃ Q, Maxim of Quantity, Conversational implicature vs. what is said, Indirectness Condition*

**Answer Outline:**
1. Define P ⊃ Q (≡ ¬P ∨ Q) and state the two primary paradoxes: ¬P ⊢ P ⊃ Q and Q ⊢ P ⊃ Q.
2. State Grice’s core strategy: separate literal truth-conditions (what is said = P ⊃ Q) from pragmatic appropriateness (conversational implicature).
3. Show how asserting P ⊃ Q when one knows ¬P or Q violates the Maxim of Quantity, implicating ignorance of ¬P/Q and an indirect non-truth-functional ground.
4. Conclude that the implicature is cancellable, leaving P ⊃ Q semantically intact.

**Model Answer:**

On the classical truth-functional account, “If P, then Q” is analyzed as the material conditional P ⊃ Q (equivalent to ¬P ∨ Q), which is false only when P is true and Q is false. This yields the paradoxes of material implication: from ¬P alone one can validly infer P ⊃ Q (false-antecedent paradox), and from Q alone one can validly infer P ⊃ Q (true-consequent paradox). Thus, “If the moon is made of cheese, 2+2=5” counts as true simply because the antecedent is false.

In *Studies in the Way of Words* (1989, pp. 22–40, 58–85), H. P. Grice defends P ⊃ Q as the literal semantic meaning (“what is said”) of indicative “if”, attributing the paradoxes to **conversational implicature**. Under the Cooperative Principle, the **Maxim of Quantity** instructs speakers to be as informative as required. Because ¬P and Q are each logically stronger (more informative) than P ⊃ Q without being harder to utter, a speaker who already knows ¬P or knows Q violates Quantity by asserting the weaker conditional. Consequently, asserting “If P, then Q” conversationally implicates that the speaker lacks direct truth-functional grounds for ¬P or Q and possesses instead an indirect, non-truth-functional connection between P and Q (the **Indirectness Condition**). Because conversational implicatures are cancellable and external to truth-conditions, paradoxical conditionals are misleading rather than false.

> **Examiner's Note:** Reward clear distinction between semantic truth-conditions (“what is said”) and pragmatic implicature, plus accurate statement of Quantity and both core paradoxes.

### [20 Marks · 900–1,200 words · Unit 1 · Advanced] Critically evaluate the debate in Unit 1 over equating ordinary indicative “if” with the truth-functional hook (⊃), drawing on Strawson (1952), Clark (1971), and Grice (1989).
*Source: Strawson (1952), pp. 78–90; Clark (1971), pp. 33–39; Grice (1989), pp. 22–40 & 58–85 · Key Terms: Truth-functional constant (⊃), Strawson’s non-truth-functional grounding, Paradoxes of material implication, Clark’s “Ifs and hooks” (factual conditionals), Grice’s Cooperative Principle & Indirectness Condition, Cancellability test*

**Answer Outline:**
1. Introduction: Frame the semantics–pragmatics question regarding “If P, then Q” vs. P ⊃ Q.
2. Exposition of the Material Account & Paradoxes: Truth-table of P ⊃ Q, false-antecedent, true-consequent, and negated conditional paradoxes.
3. Strawson’s Critique (1952, pp. 78–90): Divergence between formal constants and ordinary usage; primary vs. non-truth-functional uses requiring a causal/inferential ground.
4. Pro-Hook Rejoinders—Clark (1971) & Grice (1989): Clark’s defence of truth-functional evaluation for factual conditionals; Grice’s Quantity, Quality, Indirectness Condition, and cancellability.
5. Critical Evaluation & Transition to Unit 2: Assess whether Grice’s conversational rescue succeeds against Jackson’s non-cancellability objection and private/probabilistic belief cases.

**Model Answer:**

### 1. Introduction: The Puzzle of “If” and the Hook
One of the foundational debates in post-1950s philosophical logic concerns whether the ordinary-language indicative conditional “If P, then Q” has the same meaning—or at least the same truth-conditions—as the truth-functional material conditional (“the hook”, P ⊃ Q, equivalent to ¬P ∨ Q). Classical logic gains enormous compositional power by treating “if” as a truth-function false solely when P is true and Q is false. Yet everyday reasoning exhibits systematic resistance to that identification. Unit 1 stages the classic confrontation between ordinary-language critique (P. F. Strawson 1952) and two distinct defences of the hook (Michael Clark 1971 and H. P. Grice 1989).

### 2. The Material Conditional and Its Paradoxes
Under the truth-functional analysis, P ⊃ Q is fully determined by the truth-values of P and Q: it is false when P is true and Q is false, and true in the remaining three rows. Four notorious “paradoxes of material implication” immediately follow:
1. **False-Antecedent Paradox (`¬P ⊢ P ⊃ Q`):** Any false antecedent automatically verifies any conditional.
2. **True-Consequent Paradox (`Q ⊢ P ⊃ Q`):** Any true consequent automatically verifies any conditional.
3. **Negated Conditional Paradox (`¬(P ⊃ Q) ⊢ P ∧ ¬Q`):** Denying a conditional commits the speaker to affirming its antecedent.
4. **Conflict of Opposite Consequents:** Whenever P is false, both “If P, then Q” and “If P, then ¬Q” come out true together.

These are not internal contradictions in classical logic; rather, they reveal a stark gap between classical validity for ⊃ and ordinary speakers’ inferential and evaluative intuitions.

### 3. Strawson’s Ordinary-Language Critique (1952)
In *Introduction to Logical Theory* (1952, pp. 78–90), P. F. Strawson compares truth-functional constants (¬, ∧, ∨, ⊃) with their natural-language counterparts and argues that identifying “if... then...” with ⊃ distorts ordinary linguistic practice. While Strawson concedes that a true antecedent paired with a false consequent (P ∧ ¬Q) decisively falsifies an indicative conditional, he denies that ¬P alone or Q alone suffices to make “If P, then Q” true or legitimately assertible. In primary ordinary usage, asserting “If P, then Q” presupposes or requires a non-accidental grounding connection—causal, logical, or rule-based—such that P would serve as a reason or basis for Q. Moreover, when P is discovered to be false, ordinary speakers do not congratulate the conditional on being “trivially true”; they either treat the indicative as inapplicable or shift to a counterfactual construction. For Strawson, the rules of ordinary usage reflect a richer, non-truth-functional logic of “if”.

### 4. Defending the Hook: Clark (1971) and Grice (1989)
Two major rejoinders push back against the Strawsonian consensus.

First, **Michael Clark’s “Ifs and hooks” (1971)** scrutinizes standard anti-hook arguments as applied to singular factual conditionals. Clark distinguishes rule-like or lawlike generalizations from particular factual conditionals, arguing that several standard objections—such as hesitation to endorse a conditional when ¬P is known, or puzzles about negated conditionals—need not undermine a truth-functional semantics for factual “if” statements once epistemic contexts and conversational point are properly separated from truth-conditions.

Second, **H. P. Grice (1989, pp. 22–40 & 58–85)** constructs a systematic pragmatic defense of P ⊃ Q by distinguishing **what is said** (semantic truth-conditions) from **what is conversationally implicated** (pragmatics). Assuming P ⊃ Q is what is literally said, Grice invokes the Cooperative Principle and specifically the **Maxim of Quantity** (“make your contribution as informative as is required”). Because ¬P and Q are each strictly stronger and no less concise than P ⊃ Q, a speaker who already knows ¬P or knows Q violates Quantity by asserting the weaker conditional. Furthermore, since one rarely has grounds to rule out P ∧ ¬Q without knowing ¬P or Q unless one possesses a non-truth-functional bridge from P to Q, asserting “If P, then Q” conversationally implicates the **Indirectness Condition**—that such a non-truth-functional ground exists. Crucially, Grice argues this implicature passes standard pragmatic tests such as **cancellability** and **non-detachability**, explaining why paradoxical conditionals sound absurd without sacrificing the clean two-valued semantics of P ⊃ Q.

### 5. Critical Evaluation
Grice’s separation of semantics from pragmatics is philosophically brilliant: it preserves classical deductive logic (Modus Ponens, Contraposition, Hypothetical Syllogism) while explaining ordinary conversational intuitions under general principles of rational communication rather than ad hoc stipulations about “if”. Yet two deep vulnerabilities remain, propelling the rest of the course. First, as Frank Jackson (1979) will object in Unit 2, the oddity of asserting “If P, then Q” when P is extremely improbable cannot simply be cancelled away in Gricean fashion—and Grice struggles to explain why a conditional is unassertible when ¬P is *merely probable* rather than known. Second, as Strawsonian and later suppositional critics (Edgington 1986) press, even in silent private belief—where no hearer can be misled by a Quantity violation—a rational agent does not believe “If it snows in July, the desert will freeze” merely upon believing it will not snow in July. Thus, while Unit 1 establishes that pragmatic factors explain much of our discomfort with ⊃, it leaves open whether conversational implicature alone can save the truth-functional account.

> **Examiner's Note:** Top-band essays must accurately cite all three Unit 1 texts (Strawson 1952 pp. 78–90, Clark 1971, Grice 1989 pp. 22–40 & 58–85), clearly explain the Quantity/Indirectness mechanism, and evaluate its limits fairly.

### [5 Marks · 150–250 words · Unit 2 · Intermediate] Explain Frank Jackson’s concept of “robustness” and show how it bridges material truth-conditions (P ⊃ Q) and conditional-probability assertibility Pr(Q | P).
*Source: Jackson (1979), Philosophical Review 88(4), 565–589 · Key Terms: Equivalence Thesis (P ⊃ Q), Conventional implicature / assertibility condition, Robustness with respect to P, Pr(P ⊃ Q | P) = Pr(Q | P)*

**Answer Outline:**
1. State Jackson’s goal: preserve P ⊃ Q as semantic truth-conditions while adopting Adams’s Pr(Q | P) rule for assertibility.
2. Define robustness of P ⊃ Q with respect to P: one’s high degree of belief in P ⊃ Q would survive learning P.
3. Show the formal derivation Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P).
4. Explain how this rules out asserting “If P, Q” solely on high Pr(¬P) when Pr(Q | P) is low.

**Model Answer:**

In “On assertion and indicative conditionals” (1979), Frank Jackson seeks to rescue the Equivalence Thesis—that “If P, then Q” has the truth-conditions of the material conditional P ⊃ Q—without relying on Grice’s cancellable conversational implicatures. Jackson observes that the assertibility of an indicative conditional tracks the conditional probability Pr(Q | P), not the unconditional probability Pr(P ⊃ Q). Whenever Pr(P) is very low, Pr(P ⊃ Q) = Pr(¬P ∨ Q) is close to 1 even if Pr(Q | P) is near 0; yet such conditionals are unassertible.

To explain why, Jackson proposes that using the word “if” carries a **conventional assertibility condition** (conventional implicature): the speaker signals that their high degree of belief in P ⊃ Q is **robust with respect to P**—meaning that learning P would not undermine their belief in P ⊃ Q. Formally, robustness with respect to P requires Pr(P ⊃ Q | P) to be high. Because Pr(P ⊃ Q | P) = Pr(¬P ∨ Q | P) = Pr(Q | P), robustness of the material conditional with respect to its antecedent reduces identically to high conditional probability Pr(Q | P). Thus, Jackson explains probabilistic assertibility data while keeping P ⊃ Q as literal truth-conditions.

> **Examiner's Note:** Must include the exact mathematical identity Pr(P ⊃ Q | P) = Pr(Q | P) and clearly distinguish conventional assertibility from semantic truth-conditions.

### [10 Marks · 400–600 words · Unit 2 · Advanced] Contrast Appiah’s (1984) critique of Jackson’s material-conditional hybrid with Rieger’s (2006) “simple theory” defending the material account.
*Source: Jackson (1979); Appiah (1984), pp. 77–81; Rieger (2006), pp. 233–240 · Key Terms: Equivalence Thesis, Jackson’s robustness & assertibility split, Appiah’s semantic–epistemic disconnect, Rieger’s simple theory (parsimony + pragmatics), Saving the original account*

**Answer Outline:**
1. Frame Unit 2’s dialectic: can the material conditional be saved by pairing it with an account of conditional assertion?
2. Summarize Jackson’s hybrid (truth = P ⊃ Q; assertibility = robustness / Pr(Q | P)).
3. Present Appiah’s (1984) critique: if rational credence, assertion, and evaluation track Pr(Q | P) and diverge sharply from Pr(P ⊃ Q), material truth-conditions become semantically idle and poorly integrated with belief revision.
4. Present Rieger’s (2006) counter-move: defend the “simple theory” (A ⊃ B + pragmatics) on grounds of semantic parsimony, compositionality, and classical inference, shifting the burden onto complex intensional and probabilistic rivals.
5. Synthesize the core trade-off between psychological/probabilistic fidelity (Appiah) and formal compositional simplicity (Rieger).

**Model Answer:**

Unit 2 asks whether the classical material conditional (A ⊃ B) can be saved once Grice’s conversational-implicature defence runs into trouble. Frank Jackson (1979) tries to rescue the Equivalence Thesis by splitting semantic truth-conditions (A ⊃ B) from a conventional assertibility condition—robustness of A ⊃ B under A, which equals conditional probability Pr(B | A). K. A. Appiah (1984) and Adam Rieger (2006) pull this debate in sharply opposite directions.

In “Jackson on the material conditional” (1984), **Appiah** attacks Jackson’s hybrid for creating an artificial gulf between semantic content and rational psychology. If “If A, then B” literally expresses the proposition A ⊃ B, then a rational agent’s degree of belief in what the sentence says should be Pr(A ⊃ B). Yet by Jackson’s own account, speakers’ acceptance, rejection, and assertion of indicative conditionals systematically track Pr(B | A)—even when Pr(A) is near 0 and Pr(A ⊃ B) approaches 1 while Pr(B | A) is near 0. Appiah argues that an alleged truth-condition that diverges from rational acceptance norms and plays no direct role in ordinary belief revision or conditional evaluation is explanatorily idle: once Pr(B | A) does all the cognitive work, retaining A ⊃ B under a conventional-implicature patch looks ad hoc.

By contrast, in “A simple theory of conditionals” (2006), **Rieger** mounts a bold counter-offensive (“saving the original account”). Rather than conceding that material implication was refuted by probability puzzles or possible-world semantics, Rieger argues that a straightforward material conditional semantics (A ⊃ B) combined with Gricean-style pragmatic norms remains superior on grounds of **simplicity and systematicity**. Alternative possible-worlds and non-truth-conditional frameworks introduce heavy metaphysical or non-classical machinery (similarity orderings, selection functions, or loss of standard truth-conditions for embeddings) while still facing counterexamples of their own. For Rieger, classical compositional rules (Modus Ponens, ¬A ∨ B ↔ (A ⊃ B), and standard embedding behaviour) provide strong positive reason to keep A ⊃ B and diagnose ordinary oddities pragmatically.

Together, Appiah and Rieger expose the fundamental methodological dilemma of Unit 2: Appiah prioritizes alignment between meaning and conditional credence Pr(B | A) (pointing forward to Edgington in Unit 4), whereas Rieger prioritizes compositional simplicity and deductive clarity (resisting Unit 3’s possible worlds and Unit 4’s expressivism).

> **Examiner's Note:** Reward sharp contrast between Appiah’s epistemic/credence critique of Jackson and Rieger’s positive parsimony/compositionality defence of the material conditional.

### [5 Marks · 150–250 words · Unit 3 · Intermediate] How does Robert Stalnaker (1975) distinguish “reasonable inference” from semantic validity using the example “A or B; therefore if not-A, then B”?
*Source: Stalnaker (1975), Philosophia 5(3), 269–286 · Key Terms: Selection function f(A, w), Context set, Pragmatic constraint on indicatives, Reasonable inference vs. semantic validity*

**Answer Outline:**
1. State why A ∨ B ⊭ ¬A > B on Stalnaker’s selection-function semantics.
2. Define the conversational context set and the indicative pragmatic constraint (f(¬A, w) stays inside the context set when ¬A is compatible with it).
3. Trace how asserting A ∨ B updates the context set so every world satisfies A ∨ B, forcing B to hold at f(¬A, w).
4. Conclude why the step is pragmatically reasonable without collapsing > into ⊃.

**Model Answer:**

On Robert Stalnaker’s possible-worlds semantics (1975), “If ¬A, then B” (¬A > B) is true at world w iff B holds at f(¬A, w), the closest ¬A-world to w. Semantically, “A ∨ B” does **not** entail “¬A > B”: at a world where A is true, A ∨ B holds automatically, yet the closest ¬A-world f(¬A, w) could still make B false. Making A ∨ B ⊨ ¬A > B semantically valid would collapse > into the material conditional and reintroduce the false-antecedent paradox (A ⊨ ¬A > B).

Nevertheless, inferring “If ¬A, then B” from an assertion of “A or B” strikes us as compelling. Stalnaker explains this by defining a **reasonable inference** via conversational **context sets** (the worlds compatible with shared presuppositions). When a speaker asserts “A or B”, they update the context set so that every remaining world satisfies A ∨ B. For an indicative conditional, Stalnaker’s pragmatic constraint requires that if ¬A is compatible with the context set, f(¬A, w) must be selected from *inside* that context set. Since every ¬A-world inside the updated context set satisfies B, “If ¬A, then B” is guaranteed to be true/assertible relative to that updated context—making the inference pragmatically reasonable without being semantically valid.

> **Examiner's Note:** Ensure the student explicitly notes why semantic validity of A ∨ B ⊨ ¬A > B would reintroduce A ⊨ ¬A > B.

### [10 Marks · 400–600 words · Unit 3 · Advanced] How do Stalnaker (1975) and von Fintel (2012) account for the difference between indicative and subjunctive (counterfactual) conditionals within a possible-worlds framework?
*Source: Stalnaker (1975), pp. 269–286; von Fintel (2012), pp. 466–477 · Key Terms: Selection function f(A, w) / variably strict quantification, Context set & pragmatic constraint, Oswald–Kennedy example, Fake past morphology / modal domain-widening, Anderson’s arsenic example*

**Answer Outline:**
1. Introduce the Oswald–Kennedy contrast showing that indicative and subjunctive conditionals with the same antecedent and consequent can differ sharply in truth/acceptability.
2. Explain Stalnaker’s (1975) unified semantics + pragmatic context-set constraint: indicatives stay inside the context set; subjunctives exit it.
3. Add von Fintel’s (2012) linguistic semantics: variably strict modal quantification (□→), Kratzerian restrictor/ordering, and “fake” past tense widening the modal horizon.
4. Clarify that subjunctives do not semantically entail ¬A (Anderson’s arsenic case) and note similarity/asymmetry challenges (Sobel sequences).

**Model Answer:**

A classic puzzle in possible-worlds semantics is why pairs such as “If Oswald didn’t kill Kennedy, someone else did” (indicative) and “If Oswald hadn’t killed Kennedy, someone else would have” (subjunctive) elicit opposite judgments even though both share the same antecedent and consequent. Rather than positing two unrelated conditional operators, Robert Stalnaker (1975) and Kai von Fintel (2012) explain this divergence through the interaction of a unified possible-worlds semantics with conversational context sets and modal morphology.

In **Stalnaker (1975)**, both indicative and subjunctive conditionals share the same semantic rule: A > B is true at world w iff B holds at the closest A-world f(A, w). The crucial split is **pragmatic**. Conversation operates against a **context set**—the set of worlds compatible with what participants take for granted (including, in our context, that Kennedy was shot). Indicative conditionals carry a pragmatic constraint: if A is compatible with the context set, f(A, w) must be drawn from *inside* the context set. Thus, picking an Oswald-didn’t-shoot world inside our context set guarantees someone else shot Kennedy. **Subjunctive** mood, by contrast, explicitly signals that f(A, w) is permitted to step *outside* the current context set, suspending presupposed facts such as Kennedy’s assassination and evaluating worlds shaped by broader historical/causal laws.

**Kai von Fintel (2012)** deepens this picture within modern Stalnaker–Lewis–Kratzer semantics. On the variably strict modal account, a subjunctive conditional (A □→ B) quantifies over the closest A-worlds relative to a modal base and ordering source, which accounts for why Antecedent Strengthening fails (Sobel sequences). Linguistically, von Fintel highlights the puzzle of **“fake” past-tense morphology**: extra past tense in “If Oswald *hadn’t* killed Kennedy” or “If she *were* here tomorrow” does not mark past clock time, but instead signals **modal domain-widening**—expanding the modal horizon beyond the worlds currently treated as epistemically live. Finally, von Fintel stresses that “counterfactual” is slightly misleading: as Anderson’s arsenic case demonstrates (“If Jones had taken arsenic, he would show just these symptoms”), subjunctives do not semantically entail ¬A; they simply allow the modal domain to reach outside the default indicative context set.

> **Examiner's Note:** Strong answers connect Stalnaker’s pragmatic context-set account cleanly with von Fintel’s linguistic analysis of fake past tense and modal domain-widening.

### [5 Marks · 150–250 words · Unit 4 · Intermediate] Why does Dorothy Edgington (1986) argue that indicative conditionals do not have truth-conditions?
*Source: Edgington (1986), Crítica 18(52), 3–30; Edgington (2003), pp. 380–401 · Key Terms: The Equation: Pr(If A, B) = Pr(B | A), Suppositional theory / Ramsey test, Material mismatch (Pr(A ⊃ B) ≥ Pr(¬A)), Lewis’s triviality results*

**Answer Outline:**
1. State Edgington’s positive proposal: asserting/believing “If A, B” expresses conditional credence Pr(B | A) under the supposition of A.
2. Show why material truth-conditions (A ⊃ B) fail the Equation whenever Pr(A) is low and Pr(B | A) is low.
3. Cite Lewisian triviality: no propositional truth-condition (including possible-worlds propositions) can universally satisfy Pr(X) = Pr(B | A).
4. Conclude that conditionals govern suppositional reasoning without expressing truth-evaluable propositions.

**Model Answer:**

In “Do conditionals have truth-conditions?” (1986), Dorothy Edgington argues that ordinary indicative conditionals lack truth-conditions altogether. Her argument begins from **the Equation** (inspired by Ramsey and Adams): a rational agent’s degree of belief in “If A, then B” equals the conditional probability **Pr(B | A)** (where Pr(A) > 0). Rather than describing a state of the actual or nearby worlds, uttering “If A, then B” endorses B *under the supposition* of A—much like a conditional bet that is called off if A turns out false.

If “If A, then B” expressed a proposition X with truth-conditions, rational credence in the conditional would have to equal Pr(X). However, the material conditional A ⊃ B fails dramatically because Pr(A ⊃ B) = Pr(¬A) + Pr(A ∧ B) is always at least Pr(¬A), making A ⊃ B highly probable whenever A is unlikely, even when Pr(B | A) is near zero. Moreover, **David Lewis’s triviality results** demonstrate that *no* truth-conditional proposition—not even a possible-worlds conditional A > B—can satisfy Pr(X) = Pr(B | A) across all rational probability functions without trivializing the probability space. Edgington concludes that indicative conditionals express conditional credences rather than truth-conditional propositions.

> **Examiner's Note:** Clearly state both halves of Edgington’s negative argument: failure of A ⊃ B plus Lewisian triviality against non-truth-functional truth-conditions.

### [20 Marks · 900–1,200 words · Unit 4 · Expert] Examine Dorothy Edgington’s suppositional account of conditionals (1986, 2003) and critically assess Max Kölbel’s (2000) objection regarding compounds of conditionals.
*Source: Edgington (1986), pp. 3–30; Edgington (2003), pp. 380–401; Kölbel (2000), pp. 97–108 · Key Terms: Suppositional theory / The Equation Pr(B | A), Lewisian triviality results, Conditional questions & defective truth-table (Edgington 2003), Frege–Geach / embedding problem, Conjunctions of conditionals, Quantified conditionals (∀x / ∃x)*

**Answer Outline:**
1. Introduction: Situate Unit 4 as the radical non-truth-conditional turn after materialist (Units 1–2) and possible-world (Unit 3) truth-conditional theories.
2. Edgington (1986): The Equation Pr(If A, B) = Pr(B | A), critique of A ⊃ B and possible worlds via Lewisian triviality, probabilistic validity.
3. Edgington (2003): Extending suppositionalism via conditional questions, conditional imperatives, Import–Export, and psychological data on irrelevant ¬A cases.
4. Kölbel (2000) on Compounds: Review Edgington’s partial treatment of negations, disjunctions, and stacked conditionals, then detail Kölbel’s decisive objections—conjunctions with distinct antecedents and quantification into conditional contexts.
5. Critical Assessment: Evaluate whether compositional non-truth-conditional logics (e.g., trivalent/conditional-event semantics) can answer Kölbel without surrendering Edgington’s Equation.

**Model Answer:**

### 1. Introduction: Dropping Truth-Conditions
All theories examined in Units 1–3—whether material-conditional (Grice, Jackson, Rieger) or possible-worlds (Stalnaker, von Fintel)—assume that indicative conditionals express propositions with truth-conditions. In Unit 4, Dorothy Edgington (1986, 2003) breaks decisively with that consensus, arguing that indicative conditionals have **no truth-conditions** at all. Max Kölbel (2000) tests this radical expressivist alternative against the compositional structure of natural language, asking whether a non-truth-conditional theory can survive **compounds of conditionals**.

### 2. Edgington’s Suppositional Theory (1986 & 2003)
In *“Do conditionals have truth-conditions?”* (1986, pp. 3–30), Edgington builds on Frank Ramsey and Ernest Adams to defend **the Equation**: a rational speaker’s degree of belief in “If A, then B” equals the conditional probability Pr(B | A) (whenever Pr(A) > 0). To assert “If A, then B” is not to assert that the actual world or the closest possible world satisfies a truth-condition; it is to suppose A and endorse B within that supposition—functionally analogous to a conditional bet that is voided rather than won if A proves false.

Why does this exclude truth-conditions? First, classical material truth-conditions (A ⊃ B) wildly diverge from Pr(B | A) whenever Pr(A) is low, assigning high probability to absurd conditionals merely because ¬A is likely. Second, **David Lewis’s triviality results** show that *no* truth-conditional proposition X—including Stalnaker’s possible-worlds proposition A > B—can satisfy Pr(X) = Pr(B | A) across all rational probability distributions without collapsing the space of probabilities. Rather than abandoning the Equation, Edgington abandons truth-conditions, explaining deductive argument validity (such as Modus Ponens) via **probabilistic uncertainty preservation**.

In *“What if? Questions about conditionals”* (2003, pp. 380–401), Edgington reinforces suppositionalism with linguistic and psychological evidence. Conditional questions (“If it rains, will we stay inside?”) and conditional imperatives (“If the bell rings, leave the room!”) clearly do not have truth-conditions; rather, the antecedent A restricts the domain of the speech act to a hypothetical supposition. Likewise, empirical psychology shows that ordinary reasoners treat ¬A cases as irrelevant (“defective truth-tables”) rather than verifying, and effortlessly endorse Import–Export equivalences (“If A and B, C” ↔ “If A, then if B, C”), matching Pr(C | A ∧ B).

### 3. Kölbel’s Critique: The Problem of Compounds (2000)
Any non-truth-conditional (expressivist) semantics faces the **Frege–Geach embedding problem**: when a conditional appears unasserted inside a complex sentence—under negation, disjunction, conjunction, or quantifiers—how does its meaning contribute compositionally to the whole? In *“Edgington on compounds of conditionals”* (2000, pp. 97–108), Max Kölbel grants that Edgington proposes plausible local accounts for several simple embeddings: she treats “Not (if A, B)” as “If A, not B”, handles iterated conditionals (“If A, then if B, C”) via Import–Export, and offers bespoke readings for certain disjunctions.

However, Kölbel argues that Edgington’s framework breaks down on two central syntactic constructions:
1. **Conjunctions of Conditionals (and Further Embeddings Thereof):** Consider “(If A, then B) and (If C, then D)” where A and C are distinct antecedents (for instance, “If the red button is pressed, the bell rings, and if the blue button is pressed, the light flashes”). In truth-conditional semantics, a conjunction is true iff both conjuncts are true. For Edgington, neither conjunct has a truth-condition, and no single conditional probability Pr(· | ·) captures a pair of conditional suppositions with distinct antecedents—especially when that conjunction itself is negated or embedded inside a larger disjunction.
2. **Quantification into Conditional Contexts:** Kölbel’s sharpest challenge targets sentences such as “Every student will pass if they study” (`∀x (if x studies, x passes)`) or “Someone will complain if you raise fees” (`∃x (if you raise fees, x complains)`). In standard Tarskian semantics, universal and existential quantifiers operate over open formulas possessing **satisfaction conditions** (truth relative to an assignment of values to variable x). If “if Fx, then Gx” has no truth-conditions—and hence no satisfaction conditions—Edgington’s expressivism lacks a general recursive rule explaining what the quantified sentence means or how we infer from “Every student will pass if they study” to “Priya will pass if she studies.”

### 4. Critical Assessment
Kölbel’s critique exposes the central tension in philosophy of conditionals. Edgington’s suppositionalism fits unembedded indicative conditionals, conditional questions, and conditional credences far better than the material hook, and avoids triviality traps that afflict possible-worlds propositions. Yet Kölbel demonstrates that unembedded fidelity is not enough: natural language treats conditionals as fully embeddable building blocks inside conjunctions and quantificational structures. Unless suppositionalists can construct a systematic compositional semantics (for instance, via three-valued conditional events or non-classical probabilistic semantics that preserve Edgington’s Equation inside quantifiers), truth-conditionalists—whether Stalnakerian possible-worlds theorists or Neo-Gricean materialists like Rieger—retain a powerful compositional advantage.

> **Examiner's Note:** A doctoral-grade answer must explicitly trace Lewisian triviality in Edgington (1986), conditional questions/psychological data in Edgington (2003), and Kölbel’s exact two-pronged critique (distinct-antecedent conjunctions and quantified conditionals) rather than generic Frege–Geach remarks.
