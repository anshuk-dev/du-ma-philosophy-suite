# DSC 3: Logic
**DU M.A. Philosophy · Semester 1** · *Guide Words: VALIDITY — DEDUCTION — KRIPKE*

---

## 1. Orientation: What Is This Philosophy?

### In Simple English (Before Any Jargon)

Why does a detective know an argument is airtight before checking all the facts, while another argument sounds smooth yet hides a trick? Formal logic teaches us to strip away distracting wording and inspect the pure skeleton of reasoning. In this course, we start with truth-functional logic: turning everyday sentences into symbols for ’and,’ ’or,’ and ’if-then’ and testing arguments with truth tables. Next, we learn natural deduction—step-by-step proofs using clear rules and quantifiers like ’all’ and ’some.’ Then we explore modal logic, adding ’necessarily’ and ’possibly’ through possible worlds. Finally, we compare neat formal symbols with nuanced human conversation.

What is Formal & Philosophical Logic? At its core, logic is the systematic study of valid inference—determining when a conclusion is guaranteed to be true whenever its premises are true, purely in virtue of form rather than empirical guesswork. This paper builds the full logical toolkit in four progressive movements: translating ordinary claims into truth-functional formulas and testing them mechanically with truth tables (Hurley Ch. 6); deriving theorems and conclusions step-by-step inside propositional and predicate natural deduction systems (Hurley Ch. 7–8); expanding classical extensional logic with necessity and possibility across Kripke possible-world frames (Priest Ch. 2–3); and resolving the subtle tensions between austere formal notation and living human conversation, restricted quantifiers, definite descriptions, and proper names (Grice 1989; Borg & Lepore 2001).

### Why It Matters
Every branch of philosophy—metaphysics, epistemology, ethics, philosophy of mind, and philosophy of language—relies on the difference between an argument that merely sounds persuasive and one whose conclusion follows necessarily from its premises. Without formal logic, modal claims ("might have been", "must be"), quantifier scope ambiguities ("everybody loves somebody"), and conversational implications blur into fallacies. Mastering DSC 3 equips you both with mechanical proof-checking fluency and with the semantic machinery behind analytic philosophy, formal linguistics, and automated reasoning.

### How the 4 Units Connect
Unit 1 establishes the semantic foundation of propositional logic—truth-functional connectives, well-formed formulas, and exhaustive/indirect truth tables. Unit 2 shifts from semantics to syntax, replacing brute-force truth tables with Patrick Hurley’s 18-rule natural deduction calculus, Conditional and Indirect Proof, and full first-order quantification with identity. Unit 3 breaks free of purely truth-functional operators by introducing Graham Priest’s possible-world Kripke semantics, modal tableaux, and the hierarchy of normal modal logics (`K, D, T, B, S4, S5`). Unit 4 turns the mirror back onto natural language, deploying H. P. Grice’s conversational implicature and Borg & Lepore’s account of restricted quantification, Russellian descriptions, and Kripkean rigid designation to explain why natural language appears to diverge from formal logic—and where classical logic genuinely needs enrichment.

### Basic-to-Expert Progression Ladder

| Tier | Core Focus | Competency Target | Diagnostic Check |
|---|---|---|---|
| **Basic** | Core Logical Vocabulary & Truth Conditions | Distinguish validity from soundness, parse the five truth-functional connectives (`~`, `·`, `∨`, `⊃`, `≡`), define basic modal operators (`□`, `◇`), and identify Grice’s Cooperative Principle. | Can you give an example of a valid argument with false premises and a false conclusion, and state the single row that makes `P ⊃ Q` false? |
| **Intermediate** | Tables, 18-Rule Proofs & Modal Models | Construct direct/indirect truth tables, derive theorems using Hurley’s 18 rules plus `CP`/`IP`, evaluate Kripke models `⟨W, R, ν⟩`, and separate conversational implicatures from logical entailment. | Can you translate `"A only if B"` vs `"A unless B"`, execute a Conditional Proof, and test `□P` at a world in a 3-world Kripke model? |
| **Advanced** | Predicate Restrictions, Frame Correspondence & Descriptions | Enforce `UI, UG, EI, EG` constraints with identity (`=`), map accessibility conditions (`ρ, σ, τ, η`) to axioms (`T, B, 4, D`), and analyze scope ambiguities in Russellian definite descriptions and generalized quantifiers. | Can you spot an illegal `UG` over an `EI`-instantiated term, build a `T` countermodel to `□P ⊃ □□P`, and formalize primary vs secondary scope for `"The King of France is not bald"`? |
| **Expert** | Metatheory, Non-Classical Critiques & Direct Reference | Detect multi-branch indirect-table traps, prove zero-premise tautologies and compare intuitionistic rejections of `IP`, critique Lewisian modal realism vs ersatzism, and synthesize Kripke’s modal/semantic arguments against descriptivism. | Can you prove Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` with `CP`+`IP`, show why `◇□P ⊃ □P` succeeds in `S5` yet fails in `S4`, and prove why `"Most F are G"` escapes first-order logic? |

---

## 2. Unit-Wise 5-Layer Concepts, Arguments & Lexicon

### Unit 1: Basic Concepts

#### Start Here — In Simple English (Basics)
Suppose someone says, ’Either the train was late or my watch stopped; the train was on time, so my watch stopped.’ Notice you don’t need to know anything about trains or watches to see why that conclusion must follow if the premises are true! That guarantee is deductive validity. In this unit, you learn to separate valid structure from true facts (soundness), translate English words like ’and,’ ’or,’ ’not,’ and ’if...then’ into exact truth-functional symbols, and build truth tables that mechanically test whether any argument is bulletproof or flawed.

Grounded in Patrick Hurley’s *A Concise Introduction to Logic* (12th ed., Chapter 6), this unit introduces the building blocks of deductive propositional logic: truth-apt statements, validity versus soundness, the five truth-functional connectives (`~`, `·`, `∨`, `⊃`, `≡` / `¬, ∧, ∨, →, ↔`), compound formula parsing, complete truth tables for statement classification and pairwise logical relations, and full as well as indirect (short) truth tables for evaluating argument validity.

#### Essential Readings — Simple-to-Deep Takeaways

- **Patrick Hurley (2014) — A Concise Introduction to Logic (12th Ed., Ch. 6)**
  - *In Simple English:* Hurley shows step by step how to turn messy English sentences into clean logical formulas using five basic connectors (¬, ∧, ∨, →, ↔). With truth tables, you never have to guess whether an argument works—you simply check every possible true/false combination. If even one row makes all premises true and the conclusion false, the argument fails.
  - *Deeper Philosophical Point:* Chapter 6 establishes classical bivalent propositional semantics, distinguishing deductive validity (truth-preservation across all valuations) from soundness and classifying formulas into tautologies, contradictions, and contingencies. Hurley’s indirect truth-table method anticipates semantic proof search by hunting directly for countermodels (assignments making premises true and conclusion false) rather than enumerating all 2ⁿ rows.

#### Propositions, Deductive Validity, and Soundness `[Basic]`
*Primary Source:* Hurley (2014), A Concise Introduction to Logic, 12th ed., Ch. 1 & Ch. 6.4

- **Layer 1 — What Is It?** A proposition (or statement) is a declarative sentence that is determinately either true or false. An argument is deductively valid if and only if it is impossible for all of its premises to be true while its conclusion is false; an argument is sound if and only if it is both valid and all of its premises are actually true.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of a valid argument as a sealed watertight pipe and actual truth as clean water. Validity checks only the pipe’s structural joints—guaranteeing that if true premises enter at the top, a true conclusion must exit at the bottom. Soundness checks both the joints and whether the input water is actually clean. Confusing pipe integrity with water purity is the most frequent beginner mistake in philosophy.
- **Layer 3 — Deep Operational Mechanism:** In Hurley (Ch. 1 & Ch. 6.4), validity is purely semantic and formal: an argument `P₁, ..., Pₙ ⊢ C` is valid iff no valuation assigns `T` to every `Pᵢ` and `F` to `C`. This partitions all argument evaluations into four possible premise-conclusion truth combinations: (1) true premises + true conclusion (compatible with both valid and invalid forms), (2) false premises + true conclusion (compatible with both valid and invalid forms), (3) false premises + false conclusion (compatible with both valid and invalid forms), and (4) true premises + false conclusion (possible ONLY for invalid arguments). Soundness adds the material condition that every `Pᵢ` is actually true, which by validity forces `C` to be actually true.
- **Layer 4 — Dialectical Objections & Replies:** Relevance and paraconsistent logicians object that classical validity produces "paradoxes of strict/material implication": any argument with contradictory premises (`P, ~P ⊢ Q`, Principle of Explosion) or a tautological conclusion (`P ⊢ Q ∨ ~Q`) is classically valid because it is impossible to make all premises true and the conclusion false, even when `P` and `Q` have zero topical connection. Classical logicians reply that formal logic tracks *necessary truth-preservation* across interpretations, leaving topical relevance to pragmatics or specialized relevance logics.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Never infer invalidity from a false premise or a false conclusion! *"All spiders have eight legs; all eight-legged creatures have wings; therefore all spiders have wings"* has a false second premise and a false conclusion, yet it is **100% deductively valid** (and unsound). Conversely, *"All dogs are animals; all cats are animals; therefore all cats are dogs"* has two true premises and a false conclusion—proving it immediately **invalid**!
- **Recall Anchor:** Valid = no [All T premises + F conclusion] row; Sound = Valid + All T premises.

#### The Five Truth-Functional Connectives and Main Operators `[Intermediate]`
*Primary Source:* Hurley (2014), Ch. 6.1–6.2 (Symbols, Translation & Truth Functions)

- **Layer 1 — What Is It?** A compound proposition is truth-functional when its truth value depends solely on the truth values of its atomic components. Hurley formalizes five truth-functional operators: negation (`~` or `¬`), conjunction (`·` or `∧`), inclusive disjunction (`∨`), material conditional (`⊃` or `→`), and material biconditional (`≡` or `↔`), organized unambiguously by parentheses to isolate one main operator.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Ordinary English is syntactically slippery: *"Not both A and B"* means something very different from *"Both A and B are not"*, and *"You will pass only if you study"* reverses the arrow compared to *"You will pass if you study"*. Formal operators work like unambiguous arithmetic brackets: once you locate the main operator, you know the exact top-level claim being asserted.
- **Layer 3 — Deep Operational Mechanism:** Each connective defines a fixed truth-function (Hurley Ch. 6.1–6.2): (1) `~p` reverses `p`’s value; (2) `p · q` is `T` iff both `p` and `q` are `T`; (3) `p ∨ q` (inclusive "or") is `F` iff both `p` and `q` are `F`; (4) `p ⊃ q` is `F` iff antecedent `p` is `T` and consequent `q` is `F` (capturing `p` as a sufficient condition for `q`, and `q` as a necessary condition for `p`); (5) `p ≡ q` is `T` iff `p` and `q` have identical truth values. In well-formed formulas (WFFs), the main operator is the operator with the widest scope—the last operation evaluated once inner parentheses are resolved.
- **Layer 4 — Dialectical Objections & Replies:** Intensional and ordinary-language critics point out two major gaps: first, material implication `p ⊃ q` evaluates to `T` whenever `p` is `F` or `q` is `T` (so *"If the moon is made of cheese, 2+2=4"* is truth-functionally `T` despite lacking causal or conceptual relevance); second, connectives like *"because"*, *"before"*, and *"Smith believes that..."* are non-truth-functional. Unit 3 addresses causal/modal necessity via strict implication, while Unit 4 deploys Gricean pragmatics to defend `⊃` and `∨`.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Three high-frequency translation traps in Hurley 6.1: (1) **`p only if q`** translates as `p ⊃ q` (NOT `q ⊃ p`), because `q` is a necessary condition for `p`; (2) **`p unless q`** translates as `~q ⊃ p` (or `p ∨ q`), never `p ⊃ ~q`; (3) **`Not both A and B`** is `~(A · B)`, whereas **`Neither A nor B`** is `~(A ∨ B)` (equivalent to `~A · ~B`). Always check whether a tilde sits *outside* or *inside* parentheses!
- **Recall Anchor:** If Q then Q⊃P; Only if Q then P⊃Q; Unless Q then ~Q⊃P (or P∨Q); False ⊃ only at T⊃F.

#### Truth Tables for Statement Classification and Logical Relations `[Advanced]`
*Primary Source:* Hurley (2014), Ch. 6.3 (Truth Tables for Propositions)

- **Layer 1 — What Is It?** Truth tables systematically enumerate all `2ⁿ` possible truth-value assignments across `n` distinct atomic letters to classify single statements (tautologous, self-contradictory, or contingent) and compare pairs of statements (logically equivalent, contradictory, consistent, or inconsistent).
- **Layer 2 — Why It Matters & Intuitive Analogy:** A truth table is an exhaustive diagnostic X-ray. Rather than guessing whether a sprawling claim like `[(P ⊃ Q) ⊃ P] ⊃ P` holds by coincidence or necessity, the truth table inspects every conceivable truth-functional world (`2ⁿ` rows) and delivers a decisive verdict from the column beneath the main operator.
- **Layer 3 — Deep Operational Mechanism:** For a single statement (Hurley Ch. 6.3): write `2ⁿ` rows alternating `T/F` cleanly across the atomic guide columns, compute subformulas inside-out, and inspect the **main operator column**: (1) All `T` = **tautologous** (logically true, e.g., `P ∨ ~P`); (2) All `F` = **self-contradictory** (logically false, e.g., `P · ~P`); (3) At least one `T` and one `F` = **contingent**. Comparing two formulas `A` and `B` across the same guide columns: (a) **Logically equivalent** iff `A` and `B` share identical truth values on every row; (b) **Contradictory** iff `A` and `B` have opposite truth values on every row; (c) **Consistent** iff there is at least one row where both `A` and `B` are `T`; (d) **Inconsistent** iff there is no row where both `A` and `B` are `T`.
- **Layer 4 — Dialectical Objections & Replies:** Computational and expressive objections highlight two limits: first, exponential scaling (`n = 20` requires `1,048,576` rows) makes full truth tables intractable for complex proofs, motivating Unit 2’s natural deduction; second, propositional truth tables are blind to sub-atomic quantifier structure, misclassifying `"All humans are mortal; Socrates is human ⊢ Socrates is mortal"` (`A, B ⊢ C`) as contingent/invalid until predicate logic unpacks internal predicates.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: **Inconsistent ≠ Contradictory!** Two statements are *inconsistent* (contraries) whenever they cannot both be true (`P · Q` and `~P · Q` never share a `T` row), even if they can both be **false** (when `Q = F`). Two statements are *contradictory* only if they have opposite truth values in *every single row* (meaning they can neither both be true nor both be false, e.g. `P` and `~P`). Also note: *every* tautology is logically equivalent to every other tautology, and every self-contradiction is logically equivalent to every other self-contradiction!
- **Recall Anchor:** Main column: All T = tautology, All F = contradiction, Mixed = contingent; Contradictory = opposite on ALL rows, Inconsistent = never both T.

#### Direct and Indirect Truth Tables for Argument Validity `[Expert]`
*Primary Source:* Hurley (2014), Ch. 6.4–6.5 (Truth Tables for Arguments & Indirect Truth Tables)

- **Layer 1 — What Is It?** A direct truth table tests argument validity by inspecting all `2ⁿ` rows for any counterexample row where every premise is `T` and the conclusion is `F`; the indirect (short) truth table flips this around, assuming `T` for all premises and `F` for the conclusion and attempting to deduce a consistent atomic assignment backwards.
- **Layer 2 — Why It Matters & Intuitive Analogy:** If a 6-variable argument has `2⁶ = 64` truth-table rows, checking all 64 rows is like testing every combination on a padlock. The indirect truth table tries to force the padlock directly into its single "unlocked/invalid" state (`Premises = T, Conclusion = F`): if any combination lets all pins click cleanly, the argument is invalid; if every possible path snaps a pin into contradiction, validity is proved.
- **Layer 3 — Deep Operational Mechanism:** Hurley’s indirect truth-table algorithm (Ch. 6.5) runs in four strict phases: (1) Write premises and conclusion horizontally; assign `T` under every premise’s main operator and `F` under the conclusion’s main operator; (2) Propagate uniquely forced values (e.g., if `A ⊃ B` is `F`, force `A = T` and `B = F`; if `A · B` is `T`, force `A = T` and `B = T`; if `A ∨ B` is `F`, force `A = F` and `B = F`); (3) Whenever a line offers **multiple ways** to satisfy an operator (e.g., `P ∨ Q = T`, `P ⊃ Q = T`, `P · Q = F`, or `P ≡ Q = T/F`), split into exhaustive sub-rows and trace *every* branch; (4) If at least one branch yields a contradiction-free assignment to every letter, the argument is **invalid** (that row is a counterexample); if *every* exhaustive branch ends in an atomic contradiction (`X = T` and `X = F`), the argument is **valid**.
- **Layer 4 — Dialectical Objections & Replies:** Complexity theorists note that deciding propositional validity via truth-table or indirect branching is `co-NP`-complete: in the worst case, a long chain of disjunction premises (`P₁ ∨ Q₁`, ..., `Pₙ ∨ Qₙ`) forces `2ⁿ` indirect branches, matching the size of a full table. Yet for structured exam arguments with forcing conditionals and negations, indirect tables remain far faster than full tables while staying purely semantic.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield (The Premature Validity Fallacy): Suppose an argument is `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`. Setting `S = F` forces `R = F` and `P = F`. If a student arbitrarily guesses `P = T` first to satisfy `P ∨ Q = T`, they hit a contradiction (`P = T` vs `P = F`) and falsely declare the argument valid! Because `P ∨ Q = T` has a second branch (`P = F, Q = T`), checking that branch yields a valid counterexample (`P = F, Q = T, R = F, S = F`), proving the argument **invalid**. Conversely, if premises alone contradict (`P · ~P ⊢ Q`) or the conclusion is tautological (`P ⊢ Q ∨ ~Q`), contradiction appears immediately and proves validity.
- **Recall Anchor:** Force Premises=T & Conclusion=F: 1 open branch ⇒ Invalid; ALL branches contradict ⇒ Valid.

#### Argument Reconstructions (Unit 1)

##### Indirect Truth-Table Proof of Mixed Conditional-Disjunctive Validity (*Patrick J. Hurley (Classical Truth-Functional Semantics)*, A Concise Introduction to Logic (12th ed.), Ch. 6.5)
1. Premise 1: `P ⊃ (Q · R)` is assigned `T` (attempting to construct a counterexample).
2. Premise 2: `~R ∨ S` is assigned `T`.
3. Premise 3: `~S` is assigned `T`.
4. Supposed Failure of Conclusion: `~P` is assigned `F`.
- **Bridge Inference:** Deterministic truth-value propagation: `~P = F` forces `P = T`; `~S = T` forces `S = F`; in Premise 2 (`~R ∨ S = T` with `S = F`), `~R` must be `T`, forcing `R = F`; in Premise 1 (`P ⊃ (Q · R) = T` with `P = T`), `Q · R` must be `T`, forcing both `Q = T` and `R = T`.
- **Conclusion (⊢):** Contradiction (`R = F` and `R = T`) on the unique forced path; therefore no counterexample row exists and `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P` is deductively valid.
- **Classic Objection:** A relevance critic notes that `Q` plays almost no material role and asks whether truth-table consistency really explains *why* the conclusion follows.
- **Counter-Reply:** Truth-table semantics defines validity purely as impossibility of truth-value counterexamples; the step-by-step natural deduction proof in Unit 2 supplies the explanatory syntactic bridge (`Simp`, `DS`, `MT`).

##### Exposing Conditional Fallacy via Indirect Counterexample (*Patrick J. Hurley (Form Refutation)*, A Concise Introduction to Logic (12th ed.), Ch. 6.5–6.6)
1. Premise 1: `P ⊃ (Q ∨ R)` is assigned `T`.
2. Premise 2: `~Q` is assigned `T` (forcing `Q = F`).
3. Premise 3: `R` is assigned `T` (forcing `R = T`).
4. Supposed Failure of Conclusion: `P` is assigned `F`.
- **Bridge Inference:** Evaluate Premise 1 under `P = F, Q = F, R = T`: first compute `Q ∨ R = F ∨ T = T`; then `P ⊃ (Q ∨ R) = F ⊃ T = T`.
- **Conclusion (⊢):** Consistent counterexample valuation (`P = F, Q = F, R = T`) makes all three premises `T` and conclusion `P = F`; therefore the argument commits a disguised fallacy of affirming the consequent and is invalid.
- **Classic Objection:** Students often read *"If `P`, then `Q` or `R`"* as biconditional (*"if and only if"*), insisting that `R = T` together with `~Q` should establish `P`.
- **Counter-Reply:** In classical logic, `P ⊃ (Q ∨ R)` states only that `P` is sufficient for `Q ∨ R`, leaving open that `R` holds independently while `P` is false (`F ⊃ T = T`).

#### Technical Lexicon (Unit 1)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Truth-Functional Proposition** | Classical Propositional Logic | Compound claim whose truth is a mathematical function of its parts | A compound statement whose truth value (`T` or `F`) is completely determined once the truth values of its atomic component propositions are fixed. | Hurley (2014), Ch. 6.2 |
| **Tautology (tauto-logia (saying the same))** | Propositional Semantics | Self-same statement true under all interpretations | A compound proposition whose main-operator column in a complete truth table contains exclusively `T` across every one of its `2ⁿ` truth-value assignments. | Hurley (2014), Ch. 6.3 |
| **Deductive Validity** | Classical Logic | Strength of inferential consequence | Semantic property of an argument wherein it is logically impossible for all premises to be true while the conclusion is simultaneously false (equivalently, no counterexample row exists). | Hurley (2014), Ch. 1 & Ch. 6.4 |
| **Material Implication (`⊃`)** | Frege–Russell–Hurley Tradition | Truth-functional conditional | Binary truth-functional connective `p ⊃ q` (false exclusively when `p = T` and `q = F`), equivalent to `~p ∨ q`, expressing that `p` is a sufficient condition for `q` and `q` is a necessary condition for `p`. | Hurley (2014), Ch. 6.2 |
| **Inconsistent Statements** | Propositional Semantics | Mutually incompatible claims | Two or more propositions for which there exists no row in their joint truth table where every proposition is simultaneously true (`T`), though all may be simultaneously false (`F`). | Hurley (2014), Ch. 6.3 |

### Unit 2: Natural Deduction Systems

#### Start Here — In Simple English (Basics)
Truth tables work nicely when an argument has two or three simple ideas, but what if it has ten—requiring over a thousand rows—or talks about ’every student’ and ’some book’? That is where natural deduction shines! Think of it like solving a puzzle or playing chess with eighteen trusted moves: starting from given premises, you unlock new lines step by step until you reach the conclusion. In this unit, you also learn conditional and indirect proofs (’suppose the opposite and watch it crash!’), plus quantifier rules for ’for all’ (∀), ’there exists’ (∃), and identity (=).

Grounded in Patrick Hurley’s *A Concise Introduction to Logic* (12th ed., Chapters 7 and 8), this unit moves from truth tables to syntactic proof construction: the 18 propositional rules (8 Rules of Implication, 10 Rules of Replacement), Conditional Proof (`CP`), Indirect Proof (`IP`), zero-premise proofs of logical truths, and first-order Predicate Logic (`∀, ∃`) including Change of Quantifier (`CQ`), `UI, UG, EI, EG` restrictions, relational predicates, and identity (`=`).

#### Essential Readings — Simple-to-Deep Takeaways

- **Patrick Hurley (2014) — A Concise Introduction to Logic (12th Ed., Chs. 7–8)**
  - *In Simple English:* Chapter 7 gives you a toolkit of 18 reliable inference and replacement rules, plus smart strategies like Conditional Proof (assume ’if X’ to prove ’then Y’) and Indirect Proof (assume the opposite and derive a contradiction). Chapter 8 adds quantifiers so you can prove arguments involving ’everyone,’ ’someone,’ relationships like ’loves,’ and identity (’the author of Hamlet is Shakespeare’).
  - *Deeper Philosophical Point:* Hurley Chapters 7–8 present a syntactic natural deduction calculus covering propositional logic and first-order predicate logic with identity (=). Mastering quantifier instantiation and generalization restrictions (UI, UG, EI, EG) exposes the formal machinery behind variable binding, quantifier-scope ambiguities, and relational predicates—bridging syntactic derivability (⊢) with semantic validity (⊨).

#### The 18 Rules: Rules of Implication vs. Rules of Replacement `[Basic]`
*Primary Source:* Hurley (2014), Ch. 7.1–7.4 (Rules of Implication & Replacement)

- **Layer 1 — What Is It?** Natural deduction proves an argument valid by deriving its conclusion line-by-line from premises using 18 truth-preserving rules: 8 one-way Rules of Implication (`MP, MT, HS, DS, CD, Simp, Conj, Add`) that apply strictly to whole lines, and 10 two-way Rules of Replacement (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) that substitute logically equivalent subformulas anywhere inside a line.
- **Layer 2 — Why It Matters & Intuitive Analogy:** If truth tables check every brick in a building one by one, natural deduction walks cleanly from ground floor to roof along certified steps. Rules of Implication are one-way escalators (you cannot run `Modus Ponens` backward or inside a room), whereas Rules of Replacement are reversible two-way hinges allowing you to rewrite an inner clause like `~(P · Q)` as `~P ∨ ~Q` even inside the antecedent of a conditional.
- **Layer 3 — Deep Operational Mechanism:** Hurley (Ch. 7.1–7.4) splits the 18 rules into four quartiles: Implication I (`MP`: `p⊃q, p ⊢ q`; `MT`: `p⊃q, ~q ⊢ ~p`; `HS`: `p⊃q, q⊃r ⊢ p⊃r`; `DS`: `p∨q, ~p ⊢ q`); Implication II (`CD`: `(p⊃q)·(r⊃s), p∨r ⊢ q∨s`; `Simp`: `p·q ⊢ p`; `Conj`: `p, q ⊢ p·q`; `Add`: `p ⊢ p∨q`); Replacement I (`DM`, `Comm`, `Assoc`, `Dist`, `DN`); Replacement II (`Trans`: `(p⊃q) :: (~q⊃~p)`; `Impl`: `(p⊃q) :: (~p∨q)`; `Equiv`: `(p≡q) :: [(p⊃q)·(q⊃p)]` and `[(p·q)∨(~p·~q)]`; `Exp`: `[(p·q)⊃r] :: [p⊃(q⊃r)]`; `Taut`: `p :: (p∨p)` and `p :: (p·p)`). In Hurley’s strict formatting, `Simp` extracts only the left conjunct (`Comm` swaps the right conjunct first), and `DS` cancels only the left disjunct (`Comm` swaps the right disjunct first if needed—or `Comm` ensures uniform exact matching).
- **Layer 4 — Dialectical Objections & Replies:** Metatheorists note that Hurley’s 18-rule Hilbert-style natural deduction system is deliberately redundant (e.g., `MT` and `HS` and `CD` are derivable from `MP`, `Impl`, `DN`, and `CP`, and `Add`+`Impl` already derive `DS`!). Why keep 18 rules instead of Gentzen’s minimal introduction/elimination pairs? Because intermediate theorems match natural human deductive patterns and prevent tedious boilerplate derivations.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: **Never apply a Rule of Implication to a subformula!** For example, deriving `A ⊃ C` from `(A · B) ⊃ C` by citing "`Simp` on antecedent" is a catastrophic fallacy: `[(A · B) ⊃ C]` is actually *weaker* than `A ⊃ C` (if `A=T, B=F, C=F`, `(A · B) ⊃ C` is `T` while `A ⊃ C` is `F`!). Only **Rules of Replacement** (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) may operate inside subformulas!
- **Recall Anchor:** 8 Implication = whole lines only, 1-way; 10 Replacement = any subformula, 2-way.

#### Conditional Proof (CP), Indirect Proof (IP), and Logical Truths `[Intermediate]`
*Primary Source:* Hurley (2014), Ch. 7.5–7.7 (CP, IP, and Proving Logical Truths)

- **Layer 1 — What Is It?** Conditional Proof (`CP`) temporarily assumes the antecedent `A` inside an indented subproof to derive `C`, discharging the subproof to write `A ⊃ C` on the main line. Indirect Proof (`IP`, *reductio ad absurdum*) assumes the negation `~C` of the target conclusion, derives an explicit contradiction `p · ~p`, and discharges the subproof to assert `C` (via `~~C` + `DN`).
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of `CP` and `IP` as temporary legal immunity inside an indented "sandbox": you are allowed to suppose *"Suppose for argument’s sake that `A` is true"* while inside the indented box. The moment you exit the box, the assumption `A` is erased—leaving behind only the conditional guarantee `A ⊃ C` (for `CP`) or the refuted falsehood `~~C` (for `IP`).
- **Layer 3 — Deep Operational Mechanism:** Hurley (Ch. 7.5–7.7) prescribes strict scope rules: (1) Any proof targeting a conditional `A ⊃ C` (or formula equivalent via `Impl`/`Trans`/`Equiv`) can open an `ACP` line `A`, derive `C` using premises, outer lines, and rules, and discharge to `A ⊃ C` citing the entire indented range `m–n, CP`; (2) `AIP` can prove *any* formula `C` by assuming `~C`, deriving `p · ~p`, discharging to `~~C` (or `C`) via `m–n, IP`, and applying `DN` if needed; (3) **Zero-premise tautology proofs** (Ch. 7.7) begin directly at line 1 with `ACP` or `AIP` because a logical truth follows from the empty set of premises (`⊢ T`), discharging every assumption until the final line rests on zero open hypotheses.
- **Layer 4 — Dialectical Objections & Replies:** Intuitionist logicians (L. E. J. Brouwer, Arend Heyting) challenge classical `IP`: showing that `~C` entails a contradiction proves `~(~C)` (that `C` cannot be refuted), NOT a constructive witness for `C` (`~~C ⊢ C` fails intuitionistically!). Consequently, classical tautologies proved via `IP`—such as Law of Excluded Middle `P ∨ ~P` and Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P`—fail in intuitionistic logic, even though `CP` and `~P ⊢ ⊥ ⇒ ⊢ ~P` remain constructively valid.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: **Never cite a line inside a discharged subproof after leaving that subproof!** Lines inside lines `m–n` are valid *only* while that box remains open (though inner nested boxes may cite outer still-open boxes). Also remember: `CP` can only discharge a conditional `A ⊃ C`, whereas `IP` can prove *any* conclusion shape (conjunctions, disjunctions, atomic letters).
- **Recall Anchor:** CP: assume A ⊢ C ⇒ A ⊃ C; IP: assume ~C ⊢ p·~p ⇒ C; never cite inside closed boxes.

#### Quantifiers, Categorical Translations, and the Four Quantifier Rules `[Advanced]`
*Primary Source:* Hurley (2014), Ch. 8.1–8.4 (Predicate Translation, CQ & Quantifier Restrictions)

- **Layer 1 — What Is It?** Predicate logic decomposes atomic propositions into individual constants (`a, b, ...`), variables (`x, y, ...`), predicates (`Fx`), and universal (`∀x`) or existential (`∃x`) quantifiers. Proofs operate by Change of Quantifier (`CQ`) plus four inference rules—Universal Instantiation (`UI`), Universal Generalization (`UG`), Existential Instantiation (`EI`), and Existential Generalization (`EG`)—strictly bounded against illicit generalization and variable capture.
- **Layer 2 — Why It Matters & Intuitive Analogy:** If `∀x Fx` is a public rulebook applying to *every* citizen in the universe, `UI` lets you apply it to anyone (`Fa` or arbitrary `Fy`). By contrast, `∃x Fx` is a locked envelope holding *one unnamed witness*: `EI` lets you assign that witness a fresh code-name `c` that no one else already holds, whereas `UG` lets you stamp a rule as "true for all" *only* if your reasoning used a genuinely arbitrary name `y` rather than a lucky `EI` pick or open assumption.
- **Layer 3 — Deep Operational Mechanism:** In Hurley (Ch. 8.1–8.4): (1) The Aristotelian Square translates as: **A** (`All S are P`): `∀x (Sx ⊃ Px)`; **E** (`No S are P`): `∀x (Sx ⊃ ~Px)`; **I** (`Some S are P`): `∃x (Sx · Px)`; **O** (`Some S are not P`): `∃x (Sx · ~Px)`. (2) **Change of Quantifier (`CQ`)**: `~∀x Fx :: ∃x ~Fx`, `~∃x Fx :: ∀x ~Fx`, `∀x Fx :: ~∃x ~Fx`, `∃x Fx :: ~∀x ~Fx`. (3) **Exact Rule Restrictions**: `UI` instantiates `∀x Φx` to any constant `a` or free variable `y` (provided no free occurrence falls under another quantifier’s binding); `EI` instantiates `∃x Φx` to a **brand-new constant `c`** not occurring in any earlier line (premises or proof lines) and not appearing in the conclusion; `EG` generalizes any constant `a` or free variable `y` to `∃x Φx`; `UG` generalizes ONLY a **variable `y`** (never a constant `a`!) to `∀x Φx`, and `y` must NOT occur free in an undischarged `ACP`/`AIP` assumption or carry an `EI` dependency.
- **Layer 4 — Dialectical Objections & Replies:** Traditional Aristotelian logicians object to modern predicate translations on **existential import**: under Boolean/Fregean interpretation, `"All unicorns are immortal"` (`∀x (Ux ⊃ Ix)`) is vacuously true if no unicorns exist, so subalternation (`All S are P ⊢ Some S are P`) fails unless an existential premise `∃x Sx` is explicitly supplied. Modern logicians treat this as a feature rather than a bug: universal laws of physics (`All frictionless planes...`) hold vacuously without assuming actual instances.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Three classic Chapter 8 errors: (1) Translating `"All S are P"` with `·` (`∀x (Sx · Px)` asserts everything in the universe is `S` and `P`!) or `"Some S are P"` with `⊃` (`∃x (Sx ⊃ Px)` becomes true if just one rock is not `S`!); (2) Applying `UI` *before* `EI`: from `∀x (Ax ⊃ Bx)` and `∃x Ax`, always execute `EI` FIRST (`Aa`), then `UI` (`Aa ⊃ Ba`), never `UI` to `a` first; (3) Applying `UG` to an `EI`-introduced name (turning *"Someone is mortal"* into *"Everyone is mortal"*!).
- **Recall Anchor:** A=∀(⊃), I=∃(·); EI before UI on a fresh constant; UG only on arbitrary free variable y.

#### Relational Predicates, Quantifier Scope, and Identity (=) `[Expert]`
*Primary Source:* Hurley (2014), Ch. 8.5–8.6 (Relational Predicates & Identity)

- **Layer 1 — What Is It?** Relational predicate logic extends monadic properties to multi-place relations (`Rxy`), where nested quantifier order (`∀x ∃y Rxy` vs `∃y ∀x Rxy`) dramatically alters truth conditions, and introduces the logical identity symbol `=` governed by reflexivity, symmetry, and the substitution of identicals (Indiscernibility of Identicals).
- **Layer 2 — Why It Matters & Intuitive Analogy:** Consider the difference between *"Everyone has a mother"* (`∀x ∃y Myx`—true) and *"There is one super-mother who is the mother of everyone"* (`∃y ∀x Myx`—false!). Swapping `∀x` and `∃y` shifts the universe from individualized matches to a single universal constant. Identity `=` then lets logic count exact numbers (*"at least two"*, *"at most one"*, *"exactly one"*) and bridge distinct names for the same thing.
- **Layer 3 — Deep Operational Mechanism:** Hurley (Ch. 8.5–8.6) formalizes two key mechanisms: (1) **Overlapping Quantifiers & Variable Capture**: when instantiating `∀x ∃y Rxy` via `UI`, `x` may become `a` (`∃y Ray`) or a fresh variable `z` (`∃y Rzy`), NEVER `y` (`∃y Ryy`), because the inner `∃y` would capture the variable (`"everyone loves someone"` is not `"everyone loves themselves"`). Moreover, `∃y ∀x Rxy ⊢ ∀x ∃y Rxy` is valid (`EI` to `∀x Rxa`, `UI` to `Rza`, `EG` to `∃y Rzy`, `UG` to `∀x ∃y Rxy`), whereas the converse `∀x ∃y Rxy ⊢ ∃y ∀x Rxy` (quantifier-shift fallacy) is blocked because `EI` after `UI` introduces a constant `a` that `UG` cannot generalize and whose variable `z` cannot follow an `a` bound inside `∃`! (2) **Identity Rules (`Id`)**: reflexivity (`⊢ a = a`), symmetry (`a = b ⊢ b = a`), and substitution (`a = b, Φ(a) ⊢ Φ(b)` for any subset of occurrences of `a`). Numerical constructions: "at least two `F`": `∃x ∃y (Fx · Fy · x ≠ y)`; "at most one `F`": `∀x ∀y ((Fx · Fy) ⊃ x = y)`; "exactly one `F`": `∃x (Fx · ∀y (Fy ⊃ x = y))`.
- **Layer 4 — Dialectical Objections & Replies:** W. V. O. Quine famously warned that Leibniz’s Law (`a = b ⊃ (Fa ≡ Fb)`) breaks inside **referentially opaque** contexts (modalities, quotation, propositional attitudes): `"Cicero = Tully"` and `"Jones believes Cicero was Roman"` are true, yet substituting `"Tully"` may make `"Jones believes Tully was Roman"` false! This tension directly motivates modal distinctions (`de dicto` vs `de re`, Unit 3) and semantic/pragmatic analysis of names (`Unit 4`).
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Notice that `"at most one F"` (`∀x ∀y ((Fx · Fy) ⊃ x = y)`) is **true** when *zero* things are `F`! To assert `"there is a unique F"` (Russellian definite description `"The F"`), you MUST combine existence + uniqueness: `∃x (Fx · ∀y (Fy ⊃ x = y))`. Never omit the `∃x` existential anchor when translating `"exactly one"` or `"the"`!
- **Recall Anchor:** ∃y∀x ⊢ ∀x∃y (valid), converse invalid (quantifier-shift); "The F" = ∃x(Fx · ∀y(Fy ⊃ y=x)).

#### Argument Reconstructions (Unit 2)

##### Zero-Premise Natural Deduction Proof of Peirce’s Law (*C. S. Peirce / Patrick J. Hurley (Classical Propositional Calculus)*, A Concise Introduction to Logic (12th ed.), Ch. 7.5–7.7)
1. Line 1 (ACP): `(P ⊃ Q) ⊃ P` — Begin conditional subproof with zero outer premises.
2. Line 2 (AIP): `~P` — Begin nested indirect subproof assuming the denial of `P`.
3. Line 3 (2, Add): `~P ∨ Q` — Add arbitrary disjunct `Q`.
4. Line 4 (3, Impl): `P ⊃ Q` — Convert disjunction to material conditional.
5. Line 5 (1, 4, MP): `P` — Detach `P` from Line 1 using Line 4.
6. Line 6 (5, 2, Conj): `P · ~P` — Explicit contradiction inside the `AIP` box.
- **Bridge Inference:** Line 7 (2–6, IP): `~~P`; Line 8 (7, DN): `P`; Line 9 (1–8, CP): `((P ⊃ Q) ⊃ P) ⊃ P`. Discharging the nested `IP` box and outer `CP` box leaves the theorem proved from zero premises.
- **Conclusion (⊢):** `⊢ ((P ⊃ Q) ⊃ P) ⊃ P` — Peirce’s Law is a classical theorem of propositional natural deduction.
- **Classic Objection:** Intuitionistic logicians (Heyting, Brouwer) point out that Peirce’s Law cannot be proved constructively without `DN` (`~~P ⊢ P`) at Line 8; since `~P` leading to contradiction only yields `~~P`, rejecting classical Double Negation Elimination blocks Peirce’s Law.
- **Counter-Reply:** Classical two-valued natural deduction accepts bivalence (`P` or `~P`), under which refuting `~P` directly establishes `P`, preserving full completeness with respect to two-valued truth tables.

##### Relational Predicate Derivation Enforcing EI-First and Identity Substitution (*Patrick J. Hurley (First-Order Predicate Logic with Identity)*, A Concise Introduction to Logic (12th ed.), Ch. 8.4–8.6)
1. Line 1 (Premise): `∃x (Fx · ∀y (Gy ⊃ Rxy))` — Something is `F` and bears `R` to every `G`.
2. Line 2 (Premise): `Ga` — Individual `a` is `G`.
3. Line 3 (Premise): `∀z (Fz ⊃ z = b)` — Every `F` is identical to `b`.
4. Line 4 (1, EI): `Fc · ∀y (Gy ⊃ Rcy)` — Instantiate `∃x` first using fresh constant `c` (since `a` and `b` already appear).
5. Line 5–9: `Fc` (4, Simp); `∀y (Gy ⊃ Rcy) · Fc` (4, Comm); `∀y (Gy ⊃ Rcy)` (6, Simp); `Fc ⊃ c = b` (3, UI); `c = b` (8, 5, MP).
6. Line 10–11: `Ga ⊃ Rca` (7, UI on `y` to `a`); `Rca` (10, 2, MP).
- **Bridge Inference:** Line 12 (11, 9, Id): Substitute `b` for `c` in `Rca` using the derived identity `c = b`.
- **Conclusion (⊢):** `Rba` — Therefore `b` bears relation `R` to `a`.
- **Classic Objection:** A student who instantiates Premise 3 (`∀z (Fz ⊃ z = b)`) first using constant `b` (`Fb ⊃ b = b`) or `a` (`Fa ⊃ a = b`) gets stuck, or illegally attempts `EI` using constant `b` already present in Line 3.
- **Counter-Reply:** Enforcing `EI`-before-`UI` on a brand-new constant `c` preserves arbitrary witness independence while allowing `UI` on Premise 3 to bind `z` to `c` and unlock `c = b`.

#### Technical Lexicon (Unit 2)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Rules of Implication** | Hurley Natural Deduction | One-directional valid inferential rules | Eight unidirectional valid argument forms (`MP, MT, HS, DS, CD, Simp, Conj, Add`) that may be applied solely to whole lines of a proof, never to internal subformulas. | Hurley (2014), Ch. 7.1–7.2 |
| **Rules of Replacement** | Hurley Natural Deduction | Bidirectional logical equivalences | Ten pairs of logically equivalent expressions (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) allowing mutual substitution either across whole lines or inside nested subformulas. | Hurley (2014), Ch. 7.3–7.4 |
| **Conditional Proof (CP)** | Natural Deduction (Jaśkowski / Gentzen / Hurley) | Hypothetical discharge of antecedent to consequent | Proof strategy assuming an indented antecedent `A` (`ACP`), deriving `C`, and discharging the subproof block to infer `A ⊃ C` on the parent scope level. | Hurley (2014), Ch. 7.5 |
| **Existential Instantiation (EI)** | Predicate Natural Deduction | Naming an anonymous existential witness | Rule dropping `∃x Φx` to `Φc`, strictly restricted so the instantial constant `c` is completely fresh (never used in any prior line or the conclusion), preventing false identification with known individuals. | Hurley (2014), Ch. 8.2 & 8.4 |
| **Universal Generalization (UG)** | Predicate Natural Deduction | Inferring from an arbitrary individual to all individuals | Rule generalizing `Φy` to `∀x Φx`, restricted strictly to an arbitrary variable `y` (never a constant, never dependent on `EI`, and never free in an undischarged `ACP`/`AIP` line). | Hurley (2014), Ch. 8.2 & 8.4 |

### Unit 3: Modal Logic

#### Start Here — In Simple English (Basics)
It happens to be true that there are eight planets in our solar system, yet things could easily have turned out differently. By contrast, 2 + 2 = 4 could never have been false in any imaginable world! Ordinary logic cannot easily capture that difference between possible truth and necessary truth. Modal logic solves this by adding two small operators: a box (□) for ’necessarily’ and a diamond (◇) for ’possibly.’ Using Saul Kripke’s idea of ’possible worlds’ linked by accessibility paths, this unit shows how changing those links creates an entire family of modal logics (K, D, T, B, S4, S5).

Grounded in Graham Priest’s *An Introduction to Non-Classical Logic* (2001, Chapters 2 and 3), this unit extends classical logic with the modal operators `□` (necessity) and `◇` (possibility), builds Kripke possible-world interpretations `⟨W, R, ν⟩`, introduces semantic tableaux for basic normal modal logic `K`, classifies extensions (`D, T, B, S4, S5`) via relational frame conditions (`η, ρ, σ, τ, Euclidean`), and explores philosophical interpretations of possible worlds across alethic, epistemic, deontic, and ontological debates.

#### Essential Readings — Simple-to-Deep Takeaways

- **Graham Priest (2001) — An Introduction to Non-Classical Logic (Chs. 2–3)**
  - *In Simple English:* Priest introduces Kripke’s brilliant picture: ’necessarily true’ means true in every reachable possible world, while ’possibly true’ means true in at least one. Using clear tree-diagrams (tableaux), he shows how tweaking simple rules about how worlds ’see’ each other—like whether a world sees itself—changes which modal arguments count as valid, and applies this to knowledge or duty.
  - *Deeper Philosophical Point:* Priest Chapters 2–3 develop normal modal logic K via Kripke relational frames (W, R) and semantic tableaux, demonstrating how frame constraints on accessibility R (seriality, reflexivity, symmetry, transitivity) correspond directly to the axiom hierarchy D, T, B, S4, and S5. He also explores non-alethic modalities (epistemic, deontic) and debates between modal realism and ersatzism.

#### Modal Operators (□, ◇) and Kripke Possible-World Semantics `[Basic]`
*Primary Source:* Priest (2001), An Introduction to Non-Classical Logic, Ch. 2 (Basic Modal Logic)

- **Layer 1 — What Is It?** Modal logic adds non-truth-functional operators `□` ("it is necessary that") and `◇` ("it is possible that") to classical logic. Because truth at the actual world alone cannot determine what *must* or *could* be the case, Kripke semantics evaluates formulas at a set of possible worlds `W` linked by an accessibility relation `R` inside an interpretation `I = ⟨W, R, ν⟩`.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of possible worlds as cities on an airline route map (`W`) connected by one-way flights (`R`). Truth-functional logic checks only what is happening inside your current airport (`w₀`). Modal logic checks the flight map: `□A` is true at `w₀` iff `A` holds at *every* city you can fly to directly from `w₀`; `◇A` is true at `w₀` iff `A` holds at *at least one* destination reachable from `w₀`.
- **Layer 3 — Deep Operational Mechanism:** In Priest (2001, Ch. 2), a `K`-interpretation is a triple `⟨W, R, ν⟩` where `W` is a non-empty set of worlds, `R` is a binary relation on `W × W` (`wRw′` reads "`w′` is accessible from `w`"), and `ν_w(p) ∈ {1, 0}` assigns truth values to propositional parameters at each world `w ∈ W`. Boolean connectives evaluate locally at `w`, while modal clauses quantify over `R`-accessible worlds: `ν_w(□A) = 1` iff for every `w′ ∈ W` with `wRw′`, `ν_{w′}(A) = 1`; and `ν_w(◇A) = 1` iff for some `w′ ∈ W` with `wRw′`, `ν_{w′}(A) = 1`. Consequently, `◇A` is semantically equivalent to `~□~A` and `□A` to `~◇~A`. An argument is valid in `K` (`⊨_K`) iff no world `w` in any Kripke interpretation makes all premises true and the conclusion false.
- **Layer 4 — Dialectical Objections & Replies:** W. V. O. Quine objected early on that modal operators create referentially opaque contexts violating extensional substitutivity (`"9 = the number of planets"` yet `□(9 > 7)` is true while `□(the number of planets > 7)` appears false), accusing modal logic of committing us to unintelligible "Aristotelian essentialism". Kripke’s possible-worlds model theory rescued modal logic by giving it rigorous set-theoretic truth conditions, later paired with rigid designation (Unit 4) to solve Quine’s opacity puzzle.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield (The Dead-End / Vacuous Necessity Trap): In basic modal logic `K`, `R` is completely unconstrained—so a world `w` can have **zero accessible worlds** (`¬∃w′ wRw′`). At a dead-end world `w`, *"every accessible world satisfies `A`"* is **vacuously TRUE** (`ν_w(□A) = 1`, even for `□(P · ~P)`!), while *"some accessible world satisfies `A`"* is **vacuously FALSE** (`ν_w(◇A) = 0`)! That is why neither `□A ⊃ A` (`T`) nor `□A ⊃ ◇A` (`D`) is valid in `K`.
- **Recall Anchor:** I = ⟨W, R, ν⟩; □ = ∀ accessible w′, ◇ = ∃ accessible w′; dead-end worlds make □A vacuously T and ◇A vacuously F.

#### Basic Normal Modal Logic K and Semantic Tableaux `[Intermediate]`
*Primary Source:* Priest (2001), Ch. 2 (Tableaux for K & Countermodel Extraction)

- **Layer 1 — What Is It?** `K` (named after Saul Kripke) is the minimal normal modal logic valid across *all* Kripke interpretations without frame restrictions. It validates the Distribution Axiom `□(A ⊃ B) ⊃ (□A ⊃ □B)` and preserves tautologies under the Necessitation Rule (`⊨ A ⇒ ⊨ □A`), tested algorithmically via Priest’s world-indexed semantic tableaux.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Instead of guessing infinite Kripke graphs by trial and error, Priest’s modal tableau acts like an automated countermodel builder: it assumes all premises hold and the conclusion fails at world `0`, then applies mechanical branching rules to trace worlds `i r j`. If every branch hits a contradiction at the same world, no countermodel exists (`valid`); if even one finished branch stays open, you can read the exact countermodel directly off that branch.
- **Layer 3 — Deep Operational Mechanism:** In Priest (2001, Ch. 2), tableau nodes pair formulas with world indices (`A, i` or `¬A, i`) alongside accessibility assertions (`i r j`): (1) Start with `A, 0` for each premise and `¬C, 0` for the negated conclusion; (2) Apply standard propositional branching rules within each fixed world `i`; (3) **`(□)` rule**: whenever `□A, i` AND `i r j` appear on a branch, add `A, j`; (4) **`(◇)` rule**: whenever `◇A, i` appears, introduce a **brand-new** world `j` not yet on the branch, adding `i r j` and `A, j`; (5) Negated modalities convert via `(¬□)` (`¬□A, i` → `◇¬A, i`) and `(¬◇)` (`¬◇A, i` → `□¬A, i`). A branch closes iff for some formula `A` and the **same** world `i`, both `A, i` and `¬A, i` appear on the branch. Any completed open branch defines a countermodel `W = {worlds on branch}`, `R = {pairs i r j on branch}`, and `ν_i(p) = 1` iff `p, i` appears on the branch.
- **Layer 4 — Dialectical Objections & Replies:** Normal modal logics all satisfy Necessitation (`if ⊢ A, then ⊢ □A`) and Closure under Logical Consequence (`□A, □(A ⊃ B) ⊢ □B`), generating "logical omniscience" when applied to epistemic logic (`"if an agent knows A and A logically entails B, the agent knows B"`). Non-normal modal logics (like `S0.5`, `C2`, or Priest’s impossible-worlds systems in later chapters) drop Necessitation or Distribution at non-normal worlds to block logical omniscience.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Two common tableau blunders: (1) **Cross-world closure**: seeing `P, 0` and `¬P, 1` on a branch does NOT close the branch! Contradiction must occur at the **exact same world** (`P, 1` and `¬P, 1`); (2) **Reusing a world for `(◇)`**: `◇A, 0` requires a **new** world `j` (`0 r j`, `A, j`)—pointing `◇A` to an already existing world `1` where `□B` was checked misses potential countermodels! Also never confuse the valid rule `⊨ A ⇒ ⊨ □A` (Necessitation) with the modal fallacy `A ⊃ □A`!
- **Recall Anchor:** K validates □(A⊃B)⊃(□A⊃□B) and ⊨A ⇒ ⊨□A; (◇) spawns fresh world j; close ONLY at same world i.

#### Normal Modal Logics: Frame Constraints and Axiom Hierarchy (D, T, B, S4, S5) `[Advanced]`
*Primary Source:* Priest (2001), Ch. 3 (Normal Modal Logics: Kρ, Kσ, Kτ, Kη, S4, S5)

- **Layer 1 — What Is It?** Normal modal logics stronger than `K` arise by restricting the accessibility relation `R` on a Kripke frame `⟨W, R⟩`—such as seriality (`η`), reflexivity (`ρ`), symmetry (`σ`), transitivity (`τ`), or Euclideanism. Each structural constraint on `R` enforces a specific modal axiom schema (`D, T, B, 4, 5`) and adds a corresponding tableau rule.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Different philosophical notions of necessity demand different accessibility geometries. For moral obligation (*deontic* `□`), you don’t get `□A ⊃ A` because people violate moral duties (`T` fails), so you require only that an ideal world exists (`seriality η` → `D`). For metaphysical necessity (`S5`), every possible world is equally accessible from every other (`equivalence relation`), erasing nested uncertainty (`◇□A ⊃ □A`).
- **Layer 3 — Deep Operational Mechanism:** Priest (2001, Ch. 3) maps frame constraints (`K` extensions) systematically: (1) **Seriality (`η`: `∀w ∃w′ wRw′`)** yields system **`D`** (`Kη`), validating `D: □A ⊃ ◇A` (tableau: if `i` has no `i r j`, introduce new `j` with `i r j`); (2) **Reflexivity (`ρ`: `∀w wRw`)** yields system **`T`** (`Kρ`), validating `T: □A ⊃ A` (tableau: add `i r i` for every world `i`); (3) **Symmetry (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`)** validates `B: A ⊃ □◇A` (with `ρ` yields **`B` = `Kρσ`**; tableau: from `i r j`, add `j r i`); (4) **Transitivity (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`)** validates `4: □A ⊃ □□A` (with `ρ` yields **`S4` = `Kρτ`**; tableau: from `i r j` and `j r k`, add `i r k`); (5) **Euclidean (`∀w∀w′∀w′′ ((wRw′ ∧ wRw′′) ⊃ w′Rw′′)`)** validates `5: ◇A ⊃ □◇A`; combining `ρ + σ + τ` (or `ρ + Euclidean`) makes `R` an **equivalence relation**, yielding **`S5` (`Kρστ`)**, where `S5` tableaux simplify because `R` acts universally across every world on a branch (`□A, i` triggers `A, j` for *every* world `j` on the branch!).
- **Layer 4 — Dialectical Objections & Replies:** Because `S4` (`□A ⊃ □□A`) and `S5` (`◇A ⊃ □◇A`) are widely regarded as characterizing logical/metaphysical necessity, Hugh Chandler and Nathan Salmon challenged `S4` using **essentialism of origins**: if table `T` could have been made from slightly shifted wood `M₁`, and from `M₁` could have been made from `M₂`, transitivity (`S4`) forces `T` could have been made from completely different wood `Mₙ`—showing that metaphysical accessibility for material origin may be reflexive and symmetric (`B`) without being transitive (`S4`)!
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Keep the inclusion lattice crystal clear: `K ⊂ D ⊂ T ⊂ S4 ⊂ S5`, and `T ⊂ B ⊂ S5` (while `S4` and `B` are **incomparable**—`B` validates `A ⊃ □◇A` without `□A ⊃ □□A`, whereas `S4` validates `□A ⊃ □□A` without `A ⊃ □◇A`!). Also remember: in `S5`, adding `ρ` + `5` automatically entails `σ` and `τ`; whereas `K45` (transitive + Euclidean without `ρ`) does *not* validate `T` (`□A ⊃ A`).
- **Recall Anchor:** η↔D (□A⊃◇A), ρ↔T (□A⊃A), σ↔B (A⊃□◇A), τ↔4 (□A⊃□□A), ρ+σ+τ = S5 (◇A⊃□◇A).

#### Interpreting Possible Worlds: Non-Alethic Modalities & Ontological Realism vs. Ersatzism `[Expert]`
*Primary Source:* Priest (2001), Ch. 2–3; cf. Melia (2014), Modality (Suggested Reading)

- **Layer 1 — What Is It?** Interpreting possible worlds has two philosophical dimensions: (1) specifying *what kind of modality* `□` and `R` model (alethic/metaphysical, epistemic, deontic, or temporal); and (2) deciding the *ontological status* of possible worlds themselves—whether they are concrete physical universes (David Lewis’s Modal Realism), abstract actualist constructions (Ersatzism), or useful fictions (Modal Fictionalism).
- **Layer 2 — Why It Matters & Intuitive Analogy:** A Kripke frame `⟨W, R⟩` is like sheet music without naming the instrument. Played as **alethic** necessity, `R` tracks metaphysical consistency; played as **deontic** obligation, `R` points only to morally ideal worlds (which is why `□A ⊃ A` fails: our actual world isn’t guaranteed to be morally ideal!). Meanwhile, the ontological debate asks whether those other worlds actually *exist* out there like distant galaxies, or exist only as unactualized recipes inside *this* world.
- **Layer 3 — Deep Operational Mechanism:** Across domain interpretations (Priest Ch. 2–3): (a) **Alethic**: `□A` = metaphysically/logically necessary (`S5` standard); (b) **Deontic**: `OA` = obligatory, `PA` = permitted, requires `D` (`OA ⊃ PA`, "ought implies permissible") and rejects `T` (`OA ⊃ A` is false); (c) **Epistemic**: `K_a A` = agent `a` knows `A`, validates `T` (factivity: knowing `A` implies `A` is true), while `4` (`K_a A ⊃ K_a K_a A`, KK-thesis) and `5` (`~K_a A ⊃ K_a ~K_a A`, negative introspection) remain hotly contested; (d) **Temporal**: `GA` = "always in the future", `HA` = "always in the past", requiring non-symmetric ordering. On ontology (surveyed in Priest Ch. 2 & Melia 2014): **Concrete Modal Realism** (David Lewis) holds that all possible worlds are concrete spatiotemporal universes causally isolated from ours, treating `"actual"` as an indexical (*like "here"*) to eliminate primitive modality entirely. **Actualist Ersatzism** (Robert Adams, Alvin Plantinga, Robert Stalnaker) keeps only one concrete universe and identifies other worlds with abstract maximal consistent sets of propositions or uninstantiated states of affairs. **Modal Fictionalism** (Gideon Rosen) treats talk of worlds as literally false yet pragmatically true *"according to the fiction of possible worlds"*.
- **Layer 4 — Dialectical Objections & Replies:** Both major ontological camps face severe counter-objections: Lewis’s Concrete Realism draws the **"Incredulous Stare"** plus Kripke’s **Humphrey Objection** (analyzing *"Humphrey could have won"* via a distinct *counterpart* winning in another world makes Humphrey care about someone else’s victory, not his own!). Conversely, Actualist Ersatzism avoids Lewis’s extravagant ontology only at the cost of **circularity / primitive modality**: defining a world as a *"maximally consistent set of propositions"* presupposes what *"consistent"* (possible!) means!
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Never assume `S5` is universally "correct" regardless of subject matter, and never confuse *logical* accessibility (every classical truth-preserving world) with *epistemic* accessibility (worlds compatible with an agent’s current evidence) or *physical/nomological* accessibility (worlds sharing our laws of nature—which falsifies `□A` for things that are merely logically possible!).
- **Recall Anchor:** Deontic drops T for D; Epistemic keeps T, debates 4/5; Lewis trades ontology to eliminate primitive modality, Ersatzism keeps actualism via primitive consistency.

#### Argument Reconstructions (Unit 3)

##### Modal Tableau Validity Proof of Distribution Axiom K (*Graham Priest (Normal Modal Tableau Calculus)*, An Introduction to Non-Classical Logic (2001), Ch. 2)
1. Root (`0`): `¬(□(P ⊃ Q) ⊃ (□P ⊃ □Q)), 0` — Assume the Distribution schema fails at world `0`.
2. Decompose conditional at `0`: `□(P ⊃ Q), 0` and `¬(□P ⊃ □Q), 0`; decompose inner conditional: `□P, 0` and `¬□Q, 0`.
3. Apply `(¬□)` and `(◇)` to `¬□Q, 0`: convert to `◇¬Q, 0`, introduce new world `1` with `0 r 1` and `¬Q, 1`.
4. Apply `(□)` to both `□(P ⊃ Q), 0` and `□P, 0` along `0 r 1`: add `P ⊃ Q, 1` and `P, 1`.
- **Bridge Inference:** Branch propositional conditional `P ⊃ Q, 1` at world `1`: Left branch adds `¬P, 1` (closes immediately with `P, 1`); Right branch adds `Q, 1` (closes immediately with `¬Q, 1`).
- **Conclusion (⊢):** All branches close at world `1`; therefore `⊨_K □(P ⊃ Q) ⊃ (□P ⊃ □Q)` is valid in every Kripke frame.
- **Classic Objection:** If `□` represents an actual human agent’s belief or knowledge, `K` forces logical omniscience—claiming anyone who knows `P` and knows `P ⊃ Q` automatically knows `Q`.
- **Counter-Reply:** In epistemic interpretations, `K` models *idealized implicit deductive closure* rather than psychological explicit computation; modeling bounded agents requires non-normal (neighborhood or impossible-world) semantics.

##### Kripke Countermodel Refuting `□P ⊃ □□P` in System T (Kρ) (*Graham Priest (Frame Correspondence Analysis)*, An Introduction to Non-Classical Logic (2001), Ch. 3)
1. Define reflexive frame `W = {w₀, w₁, w₂}` with `R = {(w₀,w₀), (w₀,w₁), (w₁,w₁), (w₁,w₂), (w₂,w₂)}` (note: `w₀ R w₁` and `w₁ R w₂`, yet NOT `w₀ R w₂`).
2. Assign valuation `ν_{w₀}(P) = 1`, `ν_{w₁}(P) = 1`, `ν_{w₂}(P) = 0`.
3. Evaluate `□P` at `w₀`: worlds accessible from `w₀` are `w₀` and `w₁`; `P` is `1` at both, so `ν_{w₀}(□P) = 1`.
4. Evaluate `□P` at `w₁`: `w₁ R w₂` and `ν_{w₂}(P) = 0`, so `ν_{w₁}(□P) = 0`.
- **Bridge Inference:** Evaluate `□□P` at `w₀`: since `w₀ R w₁` and `ν_{w₁}(□P) = 0`, it is false that `□P` holds at every world accessible from `w₀`.
- **Conclusion (⊢):** `ν_{w₀}(□P ⊃ □□P) = (1 ⊃ 0) = 0` inside a valid reflexive `T`-interpretation (`Kρ`); hence Axiom `4` (`□A ⊃ □□A`) is NOT valid in `T` and specifically requires transitivity (`τ`).
- **Classic Objection:** Metaphysicians often feel that whatever is *necessary* could not merely *happen* to be necessary—how could `□P` be contingent (`◇~□P`)?
- **Counter-Reply:** That intuition reflects **metaphysical** necessity (`S4`/`S5`), whereas non-transitive interpretations (e.g., physical similarity across worlds, epistemic certainty without second-order self-transparency, or Salmon’s tolerance of origins) legitimately falsify `4`.

#### Technical Lexicon (Unit 3)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Kripke Frame `⟨W, R⟩`** | Modal Model Theory | Ordered pair of possible worlds and reachability graph | Skeleton structure consisting of a non-empty domain of worlds `W` and a binary accessibility relation `R ⊆ W × W`, prior to assigning specific atomic truth values `ν`. | Priest (2001), Ch. 2 |
| **Accessibility Relation (`R`)** | Possible-Worlds Semantics | Directed link `wRw′` ("`w′` is possible relative to `w`") | Binary relation over `W` governing which worlds count in evaluating `□A` and `◇A` at `w`; structural axioms on `R` (`ρ, σ, τ, η`) generate distinct modal logics (`T, B, S4, D, S5`). | Priest (2001), Ch. 2–3 |
| **Normal Modal Logic (`K`)** | Modal Proof & Model Theory | Base Kripke modal system | Weakest normal modal logic containing all classical tautologies, Distribution Axiom `K` (`□(A ⊃ B) ⊃ (□A ⊃ □B)`), Modus Ponens, and Necessitation (`⊢ A ⇒ ⊢ □A`), valid over unrestricted frames. | Priest (2001), Ch. 2–3 |
| **Modal Semantic Tableau** | Priest Proof Theory | World-indexed branching truth tree | Systematic refutation procedure tracking world-tagged formulas (`A, i`) and accessibility arrows (`i r j`), testing validity by exhausting branches for same-world contradictions. | Priest (2001), Ch. 2–3 |
| **Alethic vs. Deontic Modality (alētheia (truth) / deon (duty))** | Philosophical Logic | Truth-necessity vs. moral obligation | Alethic logic treats `□` as logical/metaphysical necessity (`S4`/`S5`, validating `T: □A ⊃ A`); deontic logic treats `□` (`O`) as obligation, rejecting `T` in favor of `D: OA ⊃ PA`. | Priest (2001), Ch. 2–3 |

### Unit 4: Formal Language and Natural Language

#### Start Here — In Simple English (Basics)
If a friend texts, ’I ate some of the cookies,’ you naturally assume they didn’t eat all of them—even though logically, ’all’ includes ’some’! Why does everyday speech routinely mean more than literal logic says? In this final unit, we examine the rocky bridge between clean symbols and living human language. First, Paul Grice explains how unspoken rules of helpful conversation create ’implicatures.’ Then we tackle tricky phrases like ’the present King of France’ (Bertrand Russell’s famous puzzle) and ask whether ordinary names like ’Aristotle’ act like hidden descriptions or point directly to the person across possible worlds (Saul Kripke).

Grounded in H. P. Grice’s *"Logic and Conversation"* (*Studies in the Way of Words*, 1989, pp. 22–40) and Emma Borg & Ernie Lepore’s *"Symbolic Logic and Natural Language"* (2001), this unit examines the gap between classical formal symbols and living speech: separating truth-conditional implication from conversational implicature under the Cooperative Principle, upgrading unary unrestricted quantifiers to restricted and generalized quantifiers (`most`, domain restriction), and adjudicating between Russell’s Theory of Definite Descriptions and Kripke’s rigid-designation critique of descriptivism.

#### Essential Readings — Simple-to-Deep Takeaways

- **H. P. Grice (1989) ’Logic and Conversation’ & E. Borg & E. Lepore (2001) ’Symbolic Logic and Natural Language’**
  - *In Simple English:* Grice rescues formal logic from looking broken by separating what words literally say from what speakers politely imply—like writing a glowing recommendation letter that only praises neat handwriting to hint the candidate lacks talent! Borg and Lepore then show how logicians handle tricky English phrases like ’most’ and ’the King of France’ by uncovering their hidden structure.
  - *Deeper Philosophical Point:* Grice’s Cooperative Principle and conversational maxims (Quantity, Quality, Relation, Manner) explain conversational implicatures as pragmatic overlays preserving classical truth-functional semantics. Borg and Lepore complement this by surveying generalized quantifiers, restricted quantification, Russell’s Theory of Descriptions (eliminating non-referring terms via existential quantification and scope), and the descriptivism versus Kripkean rigid-designation debate on proper names.

#### Truth-Functional Implication vs. Gricean Conversational Implicature `[Basic]`
*Primary Source:* Grice (1989), "Logic and Conversation", Studies in the Way of Words, pp. 22–40

- **Layer 1 — What Is It?** What a sentence literally *says* (its classical truth-conditional semantics and logical implications) differs sharply from what a speaker *implicates* by uttering it in a cooperative exchange. Grice’s theory of conversational implicature saves classical logical constants (`·`, `∨`, `⊃`, `∀`, `∃`) by explaining ordinary-language divergences as pragmatic inferences drawn from the Cooperative Principle and its four maxims.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Consider a philosophy professor writing a job reference: *"Mr. X has excellent handwriting and punctual attendance."* Literally, nothing negative was said. Yet any committee reads *"Mr. X is weak at philosophy"*! Why? Not because *"punctual attendance"* secretly means *"bad philosopher"* in English dictionary semantics, but because omitting substantive praise blatantly flouts the expectation to provide adequate information.
- **Layer 3 — Deep Operational Mechanism:** Grice (1989, pp. 22–40) first diagnoses the clash between **Formalists** (who dismiss natural language as sloppy) and **Informalists** (who think *"and"*, *"or"*, *"if...then"*, *"some"* have richer non-classical meanings). Invoking Modified Occam’s Razor (*"Senses are not to be multiplied beyond necessity"*), Grice attributes extra communicative content—such as temporal sequence in *"took off his trousers and got into bed"*, exclusivity in *"tea or coffee"*, or *"not all"* in *"some students passed"*—to **conversational implicature**. Speakers implicitly follow the **Cooperative Principle**, unpacked via four Kantian maxim categories: (1) **Quantity** (be as informative as required; not more informative than required); (2) **Quality** (do not say what you believe false or lack adequate evidence for); (3) **Relation** (be relevant); (4) **Manner** (be perspicuous: avoid obscurity, ambiguity, prolixity; be orderly). Implicatures arise via normal adherence (e.g., *"I am out of petrol"* — *"There is a garage round the corner"*), maxim clashes, or blatant **flouting** (metaphor, irony, tautologies like *"War is war"*).
- **Layer 4 — Dialectical Objections & Replies:** Post-Gricean pragmatists (Dan Sperber & Deirdre Wilson’s Relevance Theory; Robyn Carston; François Recanati) challenge Grice’s sharp division between literal semantics ("what is said") and pragmatic implicature. In *"It will take time to fix this"* or *"I’ve eaten breakfast"* (= *today*), pragmatic enrichment enters *before* truth conditions can even be evaluated—suggesting that bare classical logic alone underdetermines what is literally said.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Distinguish three notions that students constantly blend together: (1) **Logical entailment** (`P · Q ⊨ P`) is semantic and *non-cancellable*; (2) **Conventional implicature** (*"She is poor **but** honest"*) is attached conventionally to specific words (*but*, *therefore*) and is *detachable* yet *not cancellable* without oddity; (3) **Conversational implicature** (*"Some passed"* +> *"Not all passed"*) satisfies Grice’s five tests—above all **cancellability** (*"Some students passed—in fact, all of them did"* is completely consistent!) and **non-detachability** (except Manner implicatures).
- **Recall Anchor:** Cooperative Principle = Quantity, Quality, Relation, Manner; Conversational implicature = cancellable, calculable, non-conventional.

#### Restricted Quantification and Generalized Quantifiers `[Intermediate]`
*Primary Source:* Borg & Lepore (2001), "Symbolic Logic and Natural Language", § Quantifiers

- **Layer 1 — What Is It?** Standard first-order logic uses unary, domain-wide quantifiers (`∀x`, `∃x`) paired awkwardly with truth-functional connectives (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`). Natural language instead uses **restricted** and **generalized quantifiers**—binary operators `Q(A, B)` linking a noun-phrase restrictor `A` and verb-phrase scope `B`, enabling contextual domain restriction and non-first-orderizable determiners such as *"most"*.
- **Layer 2 — Why It Matters & Intuitive Analogy:** When you open the fridge and say *"Every beer is gone"*, you are not making a false sweeping claim about every brewery on Earth—your quantifier is contextually *restricted* to the fridge. Worse yet, when you say *"Most students passed"*, classical `∀` and `∃` have no syntax at all to say *"more passed than failed"*: first-order logic literally cannot count proportions.
- **Layer 3 — Deep Operational Mechanism:** Borg & Lepore (2001) highlight three major departures between FOL syntax and natural-language determiners (`every, some, no, most, at least three`): (1) **Syntactic Mismatch**: English groups determiner + noun (`[Every dog] [barks]`) as a restricted quantifier `[∀x : Dx] Bx`, whereas classical FOL forces `∀x (Dx ⊃ Bx)` with `⊃` for universals and `·` for existentials (`∃x (Dx · Bx)`); (2) **Context-Sensitivity**: quantifiers carry tacit contextual restrictions (`∀x (Dx · Cx ⊃ Bx)`); (3) **Expressive Incompleteness of FOL** (Mostowski / Lindström / Barwise & Cooper): proportional quantifiers like **`Most F are G`** (`card(F ∩ G) > card(F − G)`) or *"finitely many"* are **provably inexpressible** in pure first-order logic! Binary **generalized quantifier theory** models any determiner `Q` as a relation between two subsets `A, B ⊆ D`, obeying **conservativity** (`Q(A, B) ⇔ Q(A, A ∩ B)`): checking *"Most dogs bark"* requires inspecting only the dogs (`A`), never non-dogs.
- **Layer 4 — Dialectical Objections & Replies:** While generalized quantifier theory brilliantly captures proportional determiners like `"most"` and `"more than half"`, critics debate how contextual domain restriction enters Logical Form: semanticists like Jason Stanley & Zoltán Gendler Szabó posit hidden syntactic domain variables inside noun phrases, whereas contextualists (Recanati) treat domain narrowing as purely pragmatic—returning us to Grice’s boundary dispute.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Never attempt to symbolize `"Most F are G"` in first-order predicate logic! Neither `∃x (Fx · Gx)` (too weak: satisfied by 1 out of 100) nor `∀x (Fx ⊃ Gx)` (too strong: requires 100%) nor any finite boolean combination captures proportionality. Also verify **conservativity**: `"Only F are G"` (*"Only citizens may vote"*) is NOT conservative in the first argument (`Only(F, G)` depends on non-F things that are `G`!), which explains why `"only"` behaves syntactically as a focus adverb rather than a standard conservative determiner!
- **Recall Anchor:** Unrestricted FOL fails context restriction & "most" (provably non-FOL); binary Q(A, B) obeys conservativity Q(A, B) ≡ Q(A, A ∩ B).

#### Russell’s Theory of Definite Descriptions and Scope Ambiguity `[Advanced]`
*Primary Source:* Borg & Lepore (2001), § Names and Descriptions; Russell (1905/1919)

- **Layer 1 — What Is It?** Bertrand Russell’s Theory of Descriptions (*On Denoting*, 1905) analyzes definite descriptions (*"the `F` is `G`"*) not as singular referring names, but as complex quantified phrases asserting existence, uniqueness, and predication: `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`. This makes descriptions "incomplete symbols" that vanish upon logical paraphrase and exposes primary- vs secondary-occurrence scope ambiguities under negation and modal verbs.
- **Layer 2 — Why It Matters & Intuitive Analogy:** If *"the present King of France"* worked like a proper name pointing to an object in reality, *"The present King of France is bald"* would seem meaningless—or force us into Meinong’s bloated ontology of shadowy non-existent kings! Russell dissolves the mystery by rewriting the sentence as a hidden existence census: *"There exists a unique person currently reigning as King of France, and he is bald"*—which is grammatically meaningful and plainly **false**.
- **Layer 3 — Deep Operational Mechanism:** Borg & Lepore (2001) explain Russell’s solution to three puzzles via the tripartite logical form `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`: (1) **Negative Existentials & Empty Descriptions**: `"The King of France does not exist"` becomes `~∃x (Kx · ∀y (Ky ⊃ y = x))`—meaningful and **true** without positing non-existent beings; (2) **Law of Excluded Middle & Scope Ambiguity**: `"The present King of France is not bald"` is ambiguous between **primary occurrence** (wide scope: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` — **FALSE**, asserting there is a non-bald king) and **secondary occurrence** (narrow scope: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` — **TRUE**, denying there is a bald king); (3) **Opaque Substitutivity**: *"George IV wished to know whether Scott was the author of Waverley"* receives secondary occurrence inside belief, preventing trivial identity *"Scott = Scott"*.
- **Layer 4 — Dialectical Objections & Replies:** Two landmark challenges confront Russell: (1) **P. F. Strawson ("On Referring", 1950)** argued Russell conflates *sentences* with *uses of sentences*: empty descriptions suffer **presupposition failure**, yielding neither truth nor falsity (truth-value gap) rather than plain falsity; (2) **Keith Donnellan (1966)** split descriptions into **attributive** (*"Smith’s murderer is insane"*—whoever did it) and **referential** (*"The man drinking a martini is happy"*—successfully picking out a specific person at a party even if his glass actually holds water!).
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: Never drop the **uniqueness clause** `∀y (Fy ⊃ y = x)` when symbolizing a definite description—`∃x (Fx · Gx)` translates only the *indefinite* description (*"A `F` is `G`"*). Equally crucial: on `"The King of France is not bald"`, always show BOTH primary (false) and secondary (true) scopes, explaining how Russell rescues the Law of Excluded Middle (`P ∨ ~P`) via the secondary-scope reading!
- **Recall Anchor:** "The F is G" = ∃x(Fx · ∀y(Fy ⊃ y=x) · Gx); "The F is not G" splits into wide (false if empty) vs narrow (true if empty).

#### Proper Names vs. Descriptions: Descriptivism and Kripkean Rigid Designation `[Expert]`
*Primary Source:* Borg & Lepore (2001), "Symbolic Logic and Natural Language", § Names & Descriptions

- **Layer 1 — What Is It?** Frege-Russell Descriptivism treats ordinary proper names (*"Aristotle"*, *"Hesperus"*) as disguised definite descriptions whose sense fixes reference. Saul Kripke (*Naming and Necessity*) refutes descriptivism by showing that proper names are **rigid designators**—terms referring directly to the same individual across all counterfactual possible worlds where that individual exists—whereas ordinary descriptions designate *non-rigidly*.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of a definite description like `"the President of India"` as a *job title*: in a parallel world where someone else won the election, the job title picks out a different person. A proper name like `"Aristotle"` works like a permanent barcode stamped at baptism: even in a counterfactual world where Aristotle never studied philosophy or taught Alexander the Great, `"Aristotle"` still tracks that exact individual, not whoever happened to teach Alexander!
- **Layer 3 — Deep Operational Mechanism:** Borg & Lepore (2001) synthesize Kripke’s three-pronged refutation of descriptivism: (1) **Modal Argument**: Suppose `"Aristotle"` meant `"the teacher of Alexander"`. Since `"Aristotle might not have taught Alexander"` is true (`◇~(Aristotle = the teacher)`), yet `"Aristotle might not have been Aristotle"` (`◇~(a = a)`) is impossible by necessity of identity, the name and description diverge in modal profile—names are **rigid designators**, descriptions are **non-rigid**; (2) **Semantic / Error & Ignorance Argument (Gödel–Schmidt)**: Even if every speaker only knows `"Gödel"` as *"the discoverer of incompleteness"*, if an unknown scholar named Schmidt actually proved the theorem and Gödel stole it, our uses of `"Gödel"` still refer to Gödel—not Schmidt! Reference flows through a **causal-historical chain** back to an initial naming ceremony, not descriptive satisfaction; (3) **Epistemic Argument**: `"Hesperus is Phosphorus"` is **a posteriori** (an empirical astronomical discovery) yet **metaphysically necessary** (since `a = b ⊃ □(a = b)` for rigid designators), shattering the Kantian equation of necessity with *a priority*.
- **Layer 4 — Dialectical Objections & Replies:** Sophisticated descriptivists attempt two repairs: (a) **Rigidified Descriptions** (*"the actual teacher of Alexander"* or `"dthat[the teacher of Alexander]"`), which hold reference fixed across counterfactual worlds via indexical evaluation at the actual world; and (b) **Causal Descriptivism** (Searle, Lewis, Jackson), building the causal-historical chain itself into the speaker’s descriptive cluster. Kripkeans reply that rigidified descriptions still mispredict epistemic/semantic intuitions (if Schmidt proved the theorem in the *actual* world, *"the actual prover"* still picks Schmidt, not Gödel!) and that causal-descriptivism relies tacitly on the causal theory rather than replacing it.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** Exam Trap Shield: **Rigid designation does NOT mean necessary existence!** Kripke carefully clarifies (often misread in exams) that a **rigid designator** (weak/persistent rigidity) picks out the same object `x` in every possible world *in which `x` exists*—it does not force Aristotle to exist in every possible world! Similarly, `"the square root of 49"` is a rigid mathematical description (`7` in all worlds), showing that *accidental* contingent descriptions—not all descriptions—are non-rigid.
- **Recall Anchor:** Names = rigid designators (causal chain, necessary a posteriori a=b); Descriptions = non-rigid (unless mathematical/actualized).

#### Argument Reconstructions (Unit 4)

##### Grice’s Cooperative Defense of Truth-Functional Connectives and Quantifiers (*H. P. Grice*, "Logic and Conversation", Studies in the Way of Words (1989), pp. 22–40)
1. Premise 1 (Observational Phenomenon): Natural-language expressions like `"and"`, `"or"`, `"if...then"`, and `"some"` regularly convey temporal order, exclusivity, causal relevance, or `"not all"`—far exceeding classical truth-functional definitions.
2. Premise 2 (Modified Occam’s Razor): Semantic senses should not be multiplied beyond necessity whenever a uniform pragmatic explanation accounts for the extra communicative force.
3. Premise 3 (Cooperative Principle & Quantity/Manner Maxims): Rational conversationalists assume speakers follow Quantity (give sufficient information) and Manner (be orderly); thus asserting weak `"some"` when `"all"` is stronger implicates `"not all"`, and listing events `"A and B"` implicates sequence.
4. Premise 4 (Cancellability Diagnostic): These extra inferences vanish smoothly when explicitly denied (*"Some passed—indeed all did"*) without self-contradiction, proving they are not part of semantic entailment.
- **Bridge Inference:** By Modified Occam’s Razor + Cancellability, divide communicative meaning into invariant classical truth-conditional semantics (what is *said*) and calculable conversational implicature (what is *implicated*).
- **Conclusion (⊢):** Classical truth-functional logic (`·`, `∨`, `⊃`, `∃`) accurately models the core literal semantics of English connectives and quantifiers without needing bespoke multi-sense dictionaries.
- **Classic Objection:** Embedded pragmatic cases (Cohen / Carston): *"If John got married and had a child, vs. if John had a child and got married, his parents would react differently"*—here temporal order seems to fall *inside* the truth-conditional antecedent of `"if"`.
- **Counter-Reply:** Griceans reply either via generalized implicatures triggered at local sub-clauses or by distinguishing pragmatic enrichment of temporal reference from a lexical multiplication of meanings of `"and"`.

##### Kripke’s Modal & Semantic Refutation of Descriptivism and Necessity of Identity (*Saul Kripke (surveyed by Emma Borg & Ernie Lepore)*, "Symbolic Logic and Natural Language" (2001), § Names & Descriptions)
1. Premise 1 (Descriptivist Hypothesis): Suppose ordinary proper name `N` is synonymous with a definite description `"the F"` (e.g., `"Aristotle"` = `"the last great philosopher of antiquity"` or `"the teacher of Alexander"`).
2. Premise 2 (Modal Intuition): `"Aristotle might not have been the teacher of Alexander"` is intuitively true (`◇~(a = ιx Fx)`), whereas `"Aristotle might not have been Aristotle"` is false (`~◇~(a = a)`), since `∀x □(x = x)` holds by Necessitation on Identity.
3. Premise 3 (Necessity of Identity): For any genuinely rigid designators `a` and `b`, if `a = b` holds actually, then by Indiscernibility of Identicals applied to the modal property `λx □(a = x)` and `□(a = a)`, it follows that `□(a = b)`.
4. Premise 4 (Gödel–Schmidt Counterexample): If Schmidt rather than Gödel secretly proved the incompleteness theorem, `"Gödel"` still refers to Gödel, falsifying satisfaction-based reference.
- **Bridge Inference:** Modus Tollens on Premise 1 via divergent modal behavior (Premise 2) and divergent counterfactual/actual satisfaction (Premise 4), coupled with Premise 3.
- **Conclusion (⊢):** Proper names are NOT disguised definite descriptions; names are rigid designators governed by causal-historical reference, rendering true identities like `"Hesperus is Phosphorus"` both metaphysically necessary and *a posteriori*.
- **Classic Objection:** Descriptivists defend the equivalence by rigidifying descriptions with `"actually"` (*"the actual teacher of Alexander"*), matching the modal profile across counterfactual worlds.
- **Counter-Reply:** Rigidified descriptions still fail the semantic/epistemic Gödel–Schmidt test (since in the actual world Schmidt satisfies `"the actual prover"`, yet `"Gödel"` still names Gödel!) and falsely import indexical reference to the actual world into the meaning of ordinary names.

#### Technical Lexicon (Unit 4)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Conversational Implicature** | Gricean Pragmatics | Unstated message inferred from cooperative speech | Non-truth-conditional proposition conveyed by a speaker’s utterance in virtue of presupposing adherence to (or recognizing deliberate flouting of) the Cooperative Principle and conversational maxims; characteristically cancellable and calculable. | Grice (1989), pp. 24–40 |
| **Flouting a Maxim** | Gricean Pragmatics | Blatant, overt violation meant to be noticed | Exploiting a conversational maxim overtly—as in tautologies (*"War is war"*), irony, metaphor, or faint praise—so the hearer searches for an alternative cooperative implicature reconciling the utterance. | Grice (1989), pp. 30–37 |
| **Generalized Quantifier** | Formal Semantics / Philosophy of Language | Binary relation between sets of individuals | Semantic interpretation of natural-language determiners (`every, some, most, no`) as second-order relations `Q(A, B)` between a restrictor set `A` and scope set `B`, capturing proportional determiners like `"most"` beyond FOL. | Borg & Lepore (2001), § Quantifiers |
| **Definite Description** | Russellian Logical Analysis | Singular phrase of the form "the F" | An incomplete symbol `ιx Fx` eliminated in logical form into a conjunction asserting existence, uniqueness, and predication (`∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`), revealing primary/secondary scope ambiguities. | Borg & Lepore (2001), § Names & Descriptions; Russell (1905) |
| **Rigid Designator** | Kripkean Direct Reference Theory | Term locked to one individual across possible worlds | An expression (such as an ordinary proper name) that designates the exact same individual in every possible world in which that individual exists, contrasting with non-rigid contingent descriptions. | Borg & Lepore (2001), § Names & Descriptions |

---

## 3. Multiple-Choice Question Bank (24 Items)

### Q1. [Unit 1 · Basic · Conceptual] Deductive Validity and Premise-Conclusion Truth Values
*Source: Hurley (2014), Ch. 1 & Ch. 6.4*

Which of the following combinations of truth values is strictly **impossible** for a deductively valid argument?

- **(A)** All premises false, and a true conclusion.
- **(B)** All premises false, and a false conclusion.
- **(C)** All premises true, and a false conclusion.
- **(D)** At least one premise false, and a true conclusion.

**Correct Answer:** **(C)** — By definition in Hurley (Ch. 1 & Ch. 6.4), a deductively valid argument guarantees truth preservation: it is logically impossible for all premises to be true while the conclusion is simultaneously false.
**Key Takeaway:** Validity forbids only [All T premises → F conclusion]; valid arguments can have false premises with either a true or a false conclusion.

- *Distractor (A) — False-Premise Fallacy:* Students often assume false inputs destroy validity. **Refutation:** "All dogs have wings; all winged things bark; ⊢ all dogs bark" is valid despite false premises and a true conclusion.
- *Distractor (B) — Soundness Conflation:* False conclusions look logically defective at first glance. **Refutation:** "All cats are reptiles; all reptiles are birds; ⊢ all cats are birds" is deductively valid (unsound) with false premises and a false conclusion.
- *Distractor (D) — Partial-Truth Misconception:* Feels intuitive that a true conclusion requires wholly true premises. **Refutation:** Modus Ponens with one false premise ("If 2+2=5, then Paris is in France; 2+2=5; ⊢ Paris is in France") is valid with one false premise and a true conclusion.

### Q2. [Unit 1 · Intermediate · Formal-Logic] Symbolizing "Only If", "Unless", and "Not Both"
*Source: Hurley (2014), Ch. 6.1*

Let `P` = "The argument is valid", `Q` = "The premises are true", and `R` = "The conclusion is true". Which symbolization accurately translates: *"The argument is sound only if it is not the case that both the premises are true and the conclusion is false, unless a miracle occurs (`M`)"* (taking *"sound"* as `P · Q`)?

- **(A)** `~M ⊃ [(P · Q) ⊃ ~(Q · ~R)]`
- **(B)** `[(Q · ~R) ⊃ ~(P · Q)] ⊃ M`
- **(C)** `~M ⊃ [~(Q · ~R) ⊃ (P · Q)]`
- **(D)** `~M ⊃ [(P · Q) ⊃ (~Q · ~~R)]`

**Correct Answer:** **(A)** — In Hurley Ch. 6.1, "`A` unless `M`" translates as `~M ⊃ A` (or `A ∨ M`); "`X` only if `Y`" translates as `X ⊃ Y` (NOT `Y ⊃ X`); and *"not both `Q` and not-`R`"* translates as `~(Q · ~R)`. Combining these gives `~M ⊃ [(P · Q) ⊃ ~(Q · ~R)]`.
**Key Takeaway:** Anchor translation step-by-step: "unless M" → "~M ⊃ (...)"; "A only if B" → "A ⊃ B"; "not both X and Y" → "~(X · Y)".

- *Distractor (B) — Misplaced "Unless" Arrow:* Places `M` at the consequent without negating it. **Refutation:** `A ⊃ M` says "`A` implies a miracle", reversing "`A` unless `M`" (`~M ⊃ A`).
- *Distractor (C) — "Only If" Reversal Trap:* Confuses `"X only if Y"` with `"X if Y"` (`Y ⊃ X`). **Refutation:** "Only if" always introduces the **necessary condition** (consequent), never the sufficient condition (antecedent).
- *Distractor (D) — Quantifier/Negation Distribution Error:* Distributes the external tilde directly onto `Q` and `~R` without flipping `·` to `∨`. **Refutation:** By De Morgan’s Rule, `~(Q · ~R)` equals `~Q ∨ R`, NOT `~Q · ~~R` ("both not Q and R").

### Q3. [Unit 1 · Intermediate · Formal-Logic] Main Operator & Truth-Value Computation
*Source: Hurley (2014), Ch. 6.2*

Given atomic truth values `A = T`, `B = F`, `C = T`, `D = F`, what is the **main operator** and overall **truth value** of the compound proposition `~(A ⊃ B) ≡ [(C · ~D) ∨ ~A]`?

- **(A)** Main operator `⊃`; truth value `False`.
- **(B)** Main operator `∨`; truth value `True`.
- **(C)** Main operator `≡`; truth value `False`.
- **(D)** Main operator `≡`; truth value `True`.

**Correct Answer:** **(D)** — The main operator linking both major bracketed sides is `≡`. Evaluating left side: `A ⊃ B = T ⊃ F = F`, so `~(A ⊃ B) = T`. Evaluating right side: `C · ~D = T · T = T`, so `(C · ~D) ∨ ~A = T ∨ F = T`. Finally, `T ≡ T = T` (`True`).
**Key Takeaway:** Evaluate innermost parentheses first, identify the widest-scope operator outside all brackets, and remember `T ≡ T` and `F ≡ F` both evaluate to `T`.

- *Distractor (A) — Inner-Operator Confusion:* Fixates on `A ⊃ B = F` inside the first parenthesis. **Refutation:** `⊃` sits inside `~(...)`, which itself sits left of the top-level biconditional `≡`.
- *Distractor (B) — Right-Side Bias:* Treats `∨` inside the square brackets as the main connective. **Refutation:** Square brackets enclose `[(C · ~D) ∨ ~A]`, making `∨` subordinate to `≡`.
- *Distractor (C) — Negation-Drop Error:* Forgets to apply the outer tilde to `A ⊃ B = F`, computing `F ≡ T = F`. **Refutation:** Since `A ⊃ B = F`, `~(A ⊃ B)` flips to `T`, matching the right side `T` to yield `T ≡ T = T`.

### Q4. [Unit 1 · Advanced · Multi-Statement] Tautologies, Contradictions, Contradictories & Inconsistency
*Source: Hurley (2014), Ch. 6.3*

Examine the following three claims about propositional truth tables: **(I)** Every pair of tautologies is logically equivalent; **(II)** Two statements that cannot both be true (`P · Q` and `~P · Q`) are necessarily contradictory; **(III)** If a single statement is false on every row, its negation is a tautology. Which of (I), (II), and (III) are correct?

- **(A)** Only (I) and (II)
- **(B)** Only (I) and (III)
- **(C)** Only (II) and (III)
- **(D)** (I), (II), and (III)

**Correct Answer:** **(B)** — (I) is true because any two tautologies share `T` on every truth-table row, giving identical columns. (III) is true because flipping an all-`F` column produces an all-`T` column. (II) is false because `P · Q` and `~P · Q` are *inconsistent* (never both `T`) yet NOT *contradictory*: when `Q = F`, both are `F`!
**Key Takeaway:** Contradictory pairs must have opposite truth values in EVERY row; inconsistent pairs only lack a shared T row (and may share F rows).

- *Distractor (A) — Contrary-Contradictory Collapse:* Ordinary English often uses "contradictory" loosely for "incompatible". **Refutation:** In formal logic (Hurley 6.3), `P · Q` and `~P · Q` are both `F` whenever `Q = F`, so they are inconsistent *contraries*, not contradictories.
- *Distractor (C) — Content-Sensitivity Illusion:* Feels strange that `P ∨ ~P` and `Q ∨ ~Q` are "equivalent" despite different letters. **Refutation:** Logical equivalence in propositional semantics depends purely on identical truth-table columns across the joint variables (`P, Q`)—both columns are uniformly `T`.
- *Distractor (D) — Unqualified Blanket Approval:* All three sound plausible to someone memorizing table terminology quickly. **Refutation:** Statement (II) directly violates Hurley’s sharp distinction between *inconsistent* and *contradictory*.

### Q5. [Unit 1 · Advanced · Assertion-Reason] Branching Protocol in Indirect Truth Tables
*Source: Hurley (2014), Ch. 6.5*

Consider Assertion [A] and Reason [R]: **[A]** In an indirect truth table, hitting a contradiction along the first truth-value branch does NOT immediately prove the argument valid. **[R]** Whenever a compound premise assigned `T` (such as `P ∨ Q`) or a conclusion assigned `F` (such as `P · Q`) admits multiple truth-value combinations, a counterexample might still succeed along an unexplored alternative branch.

- **(A)** Both [A] and [R] are true, and [R] is the correct explanation of [A].
- **(B)** Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].
- **(C)** [A] is true, but [R] is false.
- **(D)** [A] is false, but [R] is true.

**Correct Answer:** **(A)** — Validity requires that **no** consistent assignment makes all premises `T` and the conclusion `F`. Because operators like `P ∨ Q = T`, `P ⊃ Q = T`, `P · Q = F`, and `P ≡ Q = T/F` split into multiple alternative assignments, one failed branch never rules out validity until *every* branch fails.
**Key Takeaway:** In an indirect truth table, one contradiction proves that *branch* impossible; only exhausting ALL branches proves the argument valid.

- *Distractor (B) — Disconnected Explanation Trap:* Fails to see that multi-branch semantics *explains* why single-branch contradictions are inconclusive. **Refutation:** [R] states the exact logical reason why [A] holds: multi-way satisfaction creates alternative rows where a counterexample can hide.
- *Distractor (C) — Single-Path Sufficiency Error:* Treats every indirect test as deterministic like `P · Q = T`. **Refutation:** Non-deterministic operators (`∨ = T`, `⊃ = T`, `· = F`, `≡`) genuinely admit multiple sub-assignments, making [R] strictly true.
- *Distractor (D) — Premature Validity Fallacy:* Assumes one contradiction anywhere in an indirect table settles validity. **Refutation:** If one contradiction settled validity, valid-looking tests of invalid disjunctive arguments (`P ∨ Q, P ⊃ R ⊢ R`) would wrongly pass whenever `P = T` is tried first.

### Q6. [Unit 1 · Expert · Formal-Logic] Multi-Branch Indirect Truth-Table Test
*Source: Hurley (2014), Ch. 6.5*

Apply the indirect truth-table method to test the argument: `1. P ∨ Q`, `2. P ⊃ R`, `3. R ⊃ S ⊢ S`. Which diagnostic verdict is correct?

- **(A)** Valid: forcing `S = F` contradicts `P ∨ Q = T` on every branch.
- **(B)** Valid: `P = T` forces `R = T` and `S = T`, contradicting `S = F`.
- **(C)** Invalid: although the `P = T` branch contradicts `S = F`, the branch `P = F, Q = T, R = F, S = F` satisfies all premises with a false conclusion.
- **(D)** Invalid: only because `Q` does not appear in Premises 2 or 3, regardless of truth values.

**Correct Answer:** **(C)** — Set conclusion `S = F`. Premise 3 (`R ⊃ S = T`) forces `R = F`. Premise 2 (`P ⊃ R = T`) with `R = F` forces `P = F`. Now Premise 1 (`P ∨ Q = T`) with `P = F` cleanly forces `Q = T`. Checking `P = F, Q = T, R = F, S = F`: `P ∨ Q = T`, `P ⊃ R = F ⊃ F = T`, `R ⊃ S = F ⊃ F = T`, and `S = F`—a complete counterexample proving invalidity!
**Key Takeaway:** Start indirect propagation with the most constrained lines (`S = F` → `R = F` → `P = F`) before guessing on `P ∨ Q = T`.

- *Distractor (A) — Disjunction Oversimplification:* Assumes `P ∨ Q` needs `P = T` to work. **Refutation:** `P ∨ Q` is equally true when `P = F` and `Q = T`, escaping the contradiction.
- *Distractor (B) — Premature Validity Fallacy:* Tests only the `P = T` branch of `P ∨ Q = T` and stops at the contradiction. **Refutation:** Finding a contradiction when `P = T` leaves the `P = F, Q = T` branch completely untouched—where no contradiction occurs!
- *Distractor (D) — Naive Topical Relevance Rule:* Notices `Q` is absent from Premises 2–3 and jumps to a syntactic shortcut. **Refutation:** Unused variables alone do not entail invalidity (compare `P · ~P ⊢ Q` or `P ∨ Q, ~Q, P ⊃ S ⊢ S`, which IS valid despite unused `Q` in `P ⊃ S`!).

### Q7. [Unit 2 · Basic · Conceptual] Implication Rules vs. Replacement Rules in Subformulas
*Source: Hurley (2014), Ch. 7.1–7.4*

Suppose line 1 of a proof is `~(A · B) ⊃ C`. Which next step is **permitted** under Hurley’s 18 rules of natural deduction?

- **(A)** Deriving `~A ⊃ C` from line 1 by Simplification (`Simp`).
- **(B)** Deriving `(~A ∨ ~B) ⊃ C` from line 1 by De Morgan’s Rule (`DM`).
- **(C)** Deriving `C` from line 1 and `~A` by Modus Ponens (`MP`).
- **(D)** Deriving `A · B` from line 1 and `~C` by Modus Tollens (`MT`) followed by Simplification.

**Correct Answer:** **(B)** — De Morgan’s Rule (`DM`) is one of the 10 Rules of Replacement (logical equivalences), which may freely transform subformulas inside larger lines—rewriting `~(A · B)` inside the antecedent as `(~A ∨ ~B)`.
**Key Takeaway:** Only Rules of Replacement (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) work inside subformulas; Rules of Implication require whole lines.

- *Distractor (A) — Subformula Implication Fallacy:* Looks like simplifying `~(A · B)` down to `~A`. **Refutation:** Two fatal errors: `Simp` cannot operate inside a conditional’s antecedent, and `Simp` never applies to negated conjunctions `~(A · B)`.
- *Distractor (C) — Partial Antecedent Detachment:* Uses `~A` as if it matched `~(A · B)`. **Refutation:** While `~A ⊢ ~(A · B)` is true via `Add`+`DM` (`~A ∨ ~B` → `~(A · B)`), you cannot skip those steps and invoke `MP` directly on mismatched lines.
- *Distractor (D) — Missing Double Negation Step:* Skips straight from `MT` (`~~(A · B)`) to `A · B`. **Refutation:** Under `MT` on `~(A · B) ⊃ C` and `~C`, you obtain `~~(A · B)`, which first requires `DN` before `Simp`—and `Simp` gives `A`, not `A · B` without `DN`.

### Q8. [Unit 2 · Intermediate · Formal-Logic] Translating "Only" and "Not Every" in Predicate Logic
*Source: Hurley (2014), Ch. 8.1*

Let `Fx` = "`x` is a philosopher" and `Lx` = "`x` studies formal logic". Which pair correctly symbolizes: **(1) "Only philosophers study formal logic"** and **(2) "Not every philosopher studies formal logic"**?

- **(A)** (1) `∀x (Fx ⊃ Lx)` and (2) `∀x (Fx ⊃ ~Lx)`
- **(B)** (1) `∀x (Lx ⊃ Fx)` and (2) `∀x ~(Fx ⊃ Lx)`
- **(C)** (1) `∃x (Lx · Fx)` and (2) `∃x (Fx · ~Lx)`
- **(D)** (1) `∀x (Lx ⊃ Fx)` and (2) `∃x (Fx · ~Lx)`

**Correct Answer:** **(D)** — "Only `F`s are `L`s" means "All `L`s are `F`s" (`∀x (Lx ⊃ Fx)`—studying formal logic guarantees being a philosopher). "Not every `F` is `L`" is `~∀x (Fx ⊃ Lx)`, which by `CQ`, `Impl`, and `DM` transforms into the O-proposition `∃x (Fx · ~Lx)` ("Some philosopher does not study formal logic").
**Key Takeaway:** "Only S are P" flips to `∀x (Px ⊃ Sx)`; "Not every S is P" means `~∀x (Sx ⊃ Px)`, equivalent to `∃x (Sx · ~Px)`, NEVER `∀x (Sx ⊃ ~Px)`.

- *Distractor (A) — "Only" Inversion & Over-Negation:* Reads "Only F are L" straight left-to-right and turns "Not every" into "No". **Refutation:** `∀x (Fx ⊃ Lx)` means "All philosophers study logic", and `∀x (Fx ⊃ ~Lx)` means "NO philosopher studies logic" (too strong for "not every").
- *Distractor (B) — Quantifier-Scope Mismatch:* Places `~` *after* `∀x` instead of *before* `∀x`. **Refutation:** `∀x ~(Fx ⊃ Lx)` means "Every single thing in the universe is a non-logic-studying philosopher", whereas `~∀x (Fx ⊃ Lx)` means `∃x (Fx · ~Lx)`.
- *Distractor (C) — Existential Dilution of "Only":* Thinks "Only F are L" requires at least one `F` to be `L`. **Refutation:** "Only `F` are `L`" is a universal exclusionary claim (`∀x (Lx ⊃ Fx)`), not an existential `∃x (Lx · Fx)`.

### Q9. [Unit 2 · Intermediate · Formal-Logic] Scope Discipline in Conditional and Indirect Proof
*Source: Hurley (2014), Ch. 7.5–7.6*

Inspect this attempted proof from premise `1. A ⊃ (B ⊃ C)`: `2. A [ACP]`, `3. B ⊃ C [1, 2, MP]`, `4. A ⊃ (B ⊃ C) [2–3, CP? Wait—lines 5–6:]`, `4. A ⊃ C [2–3? No, suppose: 4. B [ACP], 5. C [3, 4, MP], 6. B ⊃ C [4–5, CP], 7. A ⊃ C [2–5, CP]]`. Which line commits a **fatal scope violation**?

- **(A)** Line 7 (`A ⊃ C [2–5, CP]`): it improperly cites inside the already-discharged subproof `4–5` and ignores that `B` was an open assumption on line 5.
- **(B)** Line 2 (`A [ACP]`): `ACP` is banned whenever `A` already appears in Premise 1.
- **(C)** Line 4 (`B [ACP]`): nested Conditional Proofs are strictly forbidden in Hurley.
- **(D)** Line 3 (`B ⊃ C [1, 2, MP]`): an `ACP` line cannot be combined with an outer premise via `MP`.

**Correct Answer:** **(A)** — At line 6, subproof `4–5` discharges `B` to conclude `B ⊃ C` (which depends on `A`). Line 7 cannot cite line 5 (`C`) inside the closed box `4–5`, nor can `A` alone yield `C` unconditionally (`A ⊃ C` does not even follow from `A ⊃ (B ⊃ C)` without `B` as a premise!).
**Key Takeaway:** Once a subproof discharges (`m–n`), every line inside `m–n` is sealed off; the outer proof may cite only the discharged summary line (`B ⊃ C`), and can discharge only `A ⊃ (B ⊃ C)`.

- *Distractor (B) — Imaginary ACP Restriction:* Worries about circularity when assuming `A` from `A ⊃ ...`. **Refutation:** `ACP` specifically assumes the antecedent of the target conditional—even if that letter appears in premises.
- *Distractor (C) — Anti-Nesting Myth:* Thinks only one indentation level is allowed. **Refutation:** Hurley explicitly teaches nested `CP` and `IP` subproofs (e.g., deriving `A ⊃ (B ⊃ C)` via nested `ACP`s) provided inner boxes discharge before outer boxes.
- *Distractor (D) — Isolation Fallacy:* Assumes subproofs cannot access earlier main-proof lines. **Refutation:** An open subproof may freely cite any undischarged earlier line above it in the main proof or outer open boxes.

### Q10. [Unit 2 · Advanced · Multi-Statement] Quantifier Rule Restrictions (EI, UI, UG, EG)
*Source: Hurley (2014), Ch. 8.2 & 8.4*

Evaluate these three predicate-proof moves: **(I)** From `1. ∃x Fx` and `2. ∀x (Fx ⊃ Gx)`, inferring `3. Fa [1, EI]`, `4. Fa ⊃ Ga [2, UI]`, `5. Ga [4, 3, MP]`, `6. ∃x Gx [5, EG]`; **(II)** From `1. ∀x ∃y Lxy`, inferring `2. ∃y Lyy [1, UI]`; **(III)** From `1. ∃x Fx`, inferring `2. Fa [1, EI]`, `3. ∀x Fx [2, UG]`. Which sequence(s) are **logically valid**?

- **(A)** Only (I) and (II)
- **(B)** Only (II) and (III)
- **(C)** Only (I)
- **(D)** All three: (I), (II), and (III)

**Correct Answer:** **(C)** — Only (I) obeys every rule: `EI` runs first on fresh constant `a`, `UI` binds `x` to `a`, `MP` yields `Ga`, and `EG` generalizes `a` back to `∃x Gx`. Sequence (II) commits **variable capture** (`x` instantiated to `y` inside the scope of `∃y`, turning *"Everyone loves someone"* into *"There is someone who loves themself"*). Sequence (III) violates **`UG` restriction** twice (`a` is a constant, not an arbitrary variable, and originates from `EI`!).
**Key Takeaway:** Always run `EI` before `UI` on a fresh constant; never instantiate `UI` to a bound variable inside the formula; never apply `UG` to a constant or an `EI` witness.

- *Distractor (A) — Variable Capture Blindspot:* Since `UI` allows variables, substituting `y` for `x` looks harmless. **Refutation:** Instantiating `∀x ∃y Lxy` to `y` causes `∃y` to capture the instantiated variable, illegally deriving `"someone loves themself"` from `"everyone loves someone"`.
- *Distractor (B) — Both Quantifier Pitfalls Missed:* Conflates syntactic variable substitution with genuine universal arbitrariness. **Refutation:** Both (II) (variable capture) and (III) (universalizing an existential witness) allow deriving falsehoods from truths.
- *Distractor (D) — Unrestricted Rule Myth:* Treats `UI/UG/EI/EG` as mechanical symbol-swapping without semantic preconditions. **Refutation:** Quantifier restrictions exist precisely to block unsound steps like (II) and (III).

### Q11. [Unit 2 · Advanced · Formal-Logic] Relational Scope and Identity Cardinality Translations
*Source: Hurley (2014), Ch. 8.5–8.6*

Let `Px` = "`x` is a prime minister" and `Wx` = "`x` is wise". Which formula accurately expresses **"There is at most one wise prime minister"** (without requiring that one actually exists)?

- **(A)** `∃x ((Px · Wx) · ∀y ((Py · Wy) ⊃ y = x))`
- **(B)** `∀x ∀y (((Px · Wx) · (Py · Wy)) ⊃ x = y)`
- **(C)** `∃x ∃y ((Px · Wx) · (Py · Wy) · x ≠ y)`
- **(D)** `∀x ((Px · Wx) ⊃ ~∃y (Py · Wy))`

**Correct Answer:** **(B)** — "At most one `F`" means that any two `F`s must be identical to each other (`∀x ∀y ((Fx · Fy) ⊃ x = y)`), allowing either zero or one `F`. Setting `Fx` = `Px · Wx` yields `∀x ∀y (((Px · Wx) · (Py · Wy)) ⊃ x = y)`.
**Key Takeaway:** "At least one" = `∃x Fx`; "At most one" = `∀x ∀y ((Fx · Fy) ⊃ x = y)`; "Exactly one" = both together (`∃x (Fx · ∀y (Fy ⊃ x = y))`).

- *Distractor (A) — "At Most One" vs "Exactly One" Swap:* Both involve `∀y (Fy ⊃ x = y)` uniqueness. **Refutation:** Option A adds `∃x (Px · Wx)`, asserting **exactly one** (at least one AND at most one), whereas "at most one" holds even if zero wise prime ministers exist!
- *Distractor (C) — "At Least Two" Inversion:* Uses inequality `x ≠ y` intuitively tied to counting. **Refutation:** `∃x ∃y (Fx · Fy · x ≠ y)` translates **"at least two"** wise prime ministers—the exact negation of "at most one"!
- *Distractor (D) — Self-Contradictory Exclusion Trap:* Tries to say "if `x` is wise, nobody else is". **Refutation:** Omitting `y ≠ x` inside `~∃y (Py · Wy)` makes `x` contradict itself (`x` itself is a witness making `∃y (Py · Wy)` true!), forcing zero wise prime ministers rather than at most one.

### Q12. [Unit 2 · Expert · Assertion-Reason] Zero-Premise Tautologies and Classical vs. Intuitionistic Indirect Proof
*Source: Hurley (2014), Ch. 7.6–7.7*

Consider Assertion [A] and Reason [R]: **[A]** Zero-premise proofs of classical logical truths such as Peirce’s Law `((P ⊃ Q) ⊃ P) ⊃ P` and `(P ⊃ Q) ∨ (Q ⊃ P)` depend essentially on classical Indirect Proof (`IP`) plus Double Negation Elimination (`~~A ⊢ A`). **[R]** Constructively assuming `~A` and deriving a contradiction directly establishes `~(~A)`, and classical `IP` alone relies on bivalence to drop the double negation to `A`.

- **(A)** Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].
- **(B)** [A] is true, but [R] is false.
- **(C)** [A] is false, but [R] is true.
- **(D)** Both [A] and [R] are true, and [R] is the correct explanation of [A].

**Correct Answer:** **(D)** — Without premises, `CP` alone can prove intuitionistic tautologies like `P ⊃ (Q ⊃ P)`, whereas strictly classical tautologies like Peirce’s Law and `(P ⊃ Q) ∨ (Q ⊃ P)` fail in intuitionistic logic precisely because deriving a contradiction from `~A` proves only `~~A`, requiring classical Double Negation Elimination (`~~A ⊢ A`) to conclude `A`.
**Key Takeaway:** Proofs of purely constructive conditionals need only `CP`; classical theorems like `P ∨ ~P` and Peirce’s Law hinge on classical `IP` (`~~A ⊢ A`).

- *Distractor (A) — Missing Metatheoretic Link:* Recognizes both facts independently without linking `~~A ⊢ A` to zero-premise classicality. **Refutation:** [R] explicitly identifies the exact step (`~~A ⊢ A`) that separates classical `IP` proofs of Peirce’s Law from intuitionistic derivability.
- *Distractor (B) — Constructive Confusion:* Thinks `~A ⊢ ⊥` proves `A` without `~~A`. **Refutation:** In Hurley Ch. 7.6 and formal proof theory, deriving contradiction from `~A` literally proves `~(~A)`; collapsing `~~A` to `A` is an extra classical rule (`DN`).
- *Distractor (C) — CP Overestimation Error:* Assumes `CP` alone can prove any conditional like `((P ⊃ Q) ⊃ P) ⊃ P`. **Refutation:** Try proving Peirce’s Law using ONLY `CP` and positive rules without `IP`/`DN`/`EM`—it is provably impossible in intuitionistic propositional calculus!

### Q13. [Unit 3 · Basic · Conceptual] Vacuous Necessity in Basic Modal Logic K
*Source: Priest (2001), Ch. 2*

Why is the schema `□A ⊃ A` **invalid** in Priest’s basic normal modal logic `K`?

- **(A)** Because in `K`, a world `w` need not access itself (`w R w` may fail) and may even access zero worlds, allowing `□A` to be true at `w` while `A` is false at `w`.
- **(B)** Because `□A` is defined in `K` as `~◇A`, making `□A ⊃ A` contradictory.
- **(C)** Because Kripke interpretations prohibit `A` from ever being false at the actual world.
- **(D)** Because `K` replaces classical material implication `⊃` with non-classical strict implication.

**Correct Answer:** **(A)** — In `K`, accessibility `R` has zero constraints. Take `W = {w₀}`, `R = ∅`, and `ν_{w₀}(P) = 0`: since `w₀` accesses zero worlds, every accessible world trivially satisfies `P`, so `ν_{w₀}(□P) = 1` while `ν_{w₀}(P) = 0`—falsifying `□P ⊃ P` (reflexivity `ρ` is required to validate `T`).
**Key Takeaway:** In `K`, `w` need not see itself (or anything at all); dead-end worlds make `□A` vacuously true and `◇A` vacuously false.

- *Distractor (B) — Operator Definition Scramble:* Recalls that `□` and `◇` are interdefinable via negation. **Refutation:** `□A` is defined as `~◇~A` (double negation!), NOT `~◇A` (which means `□~A`, impossibility of `A`).
- *Distractor (C) — Actual-World Necessity Error:* Confuses the actual world `w₀` with a logically necessary world. **Refutation:** Atomic formulas can freely be `0` or `1` at `w₀` in any Kripke model.
- *Distractor (D) — Connective Misidentification:* Assumes non-classical modal logic alters Boolean connectives. **Refutation:** Normal modal logics (`K` through `S5`, Priest Ch. 2–3) preserve classical truth-functional semantics for `¬, ∧, ∨, ⊃, ≡` at every world.

### Q14. [Unit 3 · Intermediate · Formal-Logic] Evaluating Formulas in a Concrete Kripke Model
*Source: Priest (2001), Ch. 2*

Consider the Kripke interpretation `M = ⟨W, R, ν⟩` with `W = {w₀, w₁, w₂}`, `R = {(w₀, w₁), (w₁, w₂)}`, and valuation `ν_{w₀}(P) = 0`, `ν_{w₁}(P) = 1`, `ν_{w₂}(P) = 0`. Which statement holds at world `w₀`?

- **(A)** `□P` is false at `w₀`, and `□□P` is true at `w₀`.
- **(B)** `□P` is true at `w₀`, and `□◇P` is true at `w₀`.
- **(C)** `□P` is true at `w₀`, while `P`, `□□P`, and `□◇P` are all false at `w₀`.
- **(D)** `◇P` is false at `w₀`, and `◇◇~P` is false at `w₀`.

**Correct Answer:** **(C)** — Only `w₁` is accessible from `w₀`, and `ν_{w₁}(P) = 1`, so `□P` is **true** at `w₀`. However, `ν_{w₀}(P) = 0`; at `w₁`, only `w₂` is accessible and `ν_{w₂}(P) = 0`, making both `□P` and `◇P` **false** at `w₁`—hence both `□□P` and `□◇P` are **false** at `w₀`!
**Key Takeaway:** Check nested modal operators outside-in along exact directed `R`-edges: `□P` at `w₀` depends only on `w₁`, whereas `□□P` and `□◇P` at `w₀` step through `w₁` to `w₂`.

- *Distractor (A) — Reflexive Assumption Trap:* Assumes `w₀` accesses itself because `P = 0` at `w₀`. **Refutation:** `(w₀, w₀) ∉ R`, so `ν_{w₀}(P) = 0` does not falsify `□P` at `w₀`; meanwhile `w₂` (`P = 0`) falsifies `□□P` at `w₀`.
- *Distractor (B) — Transitive Shortcut Error:* Reads `◇P` at `w₁` backward or treats `w₁` as seeing itself. **Refutation:** `w₁` accesses ONLY `w₂`, where `P = 0`, so `◇P` is false at `w₁`, making `□◇P` false at `w₀`.
- *Distractor (D) — Negation & Reachability Flip:* Confuses `w₀`’s own value `P = 0` with `w₁` and misreads the 2-step path to `w₂`. **Refutation:** `w₀ R w₁` with `P = 1` makes `◇P` true at `w₀`, and `w₀ R w₁ R w₂` with `~P = 1` at `w₂` makes `◇◇~P` true at `w₀`.

### Q15. [Unit 3 · Intermediate · Assertion-Reason] Priest’s Modal Tableau Rules and Branch Closure
*Source: Priest (2001), Ch. 2*

Consider Assertion [A] and Reason [R] regarding Priest’s tableaux for `K`: **[A]** In expanding `◇A, i`, the tableau rule must introduce a brand-new world index `j` rather than reusing an existing world already on the branch. **[R]** Because `◇A, i` asserts only that *some* `i`-accessible world satisfies `A`, reusing an existing world `k` constrained by other formulas could artificially force a false contradiction and mark an invalid argument valid.

- **(A)** [A] is true, but [R] is false.
- **(B)** Both [A] and [R] are true, and [R] is the correct explanation of [A].
- **(C)** Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].
- **(D)** [A] is false, but [R] is true.

**Correct Answer:** **(B)** — Just like Existential Instantiation (`EI`) in predicate logic, `◇A, i` guarantees an `R`-witness for `A` without identifying it with previously named worlds. Reusing an existing world `k` (e.g., where `¬A, k` sits) would falsely close the branch and destroy soundness of the tableau!
**Key Takeaway:** Modal `(◇)` mirrors predicate `EI` (must pick a fresh world `j`), while `(□)` mirrors predicate `UI` (instantiates across every accessible `i r j`).

- *Distractor (A) — Arbitrary Naming Confusion:* Forgets why soundness fails without fresh world generation. **Refutation:** If you test `◇P, ◇~P ⊢ ◇(P · ~P)` and reuse the same world `1` for both `◇P, 0` and `◇~P, 0`, you would falsely prove the invalid argument valid!
- *Distractor (C) — Rule-vs-Rationale Split:* Misses that soundness of existential instantiation directly drives the freshness requirement. **Refutation:** [R] precisely explains why [A] is mandatory for tableau soundness.
- *Distractor (D) — Efficiency Shortcut Trap:* Thinks reusing existing worlds keeps trees smaller harmlessly. **Refutation:** Reusing worlds breaks soundness (making invalid arguments like `(◇P · ◇~P) ⊃ ◇(P · ~P)` wrongly close).

### Q16. [Unit 3 · Advanced · Multi-Statement] Frame Conditions and Normal Modal Systems (D, T, B, S4, S5)
*Source: Priest (2001), Ch. 3*

Consider three claims about normal modal logics in Priest (Ch. 3): **(I)** Reflexivity (`ρ`) + Symmetry (`σ`) yields system `B`, which validates `A ⊃ □◇A` but does NOT validate `□A ⊃ □□A`; **(II)** Reflexivity (`ρ`) + Transitivity (`τ`) yields `S4`, which validates `□A ⊃ □□A` and `A ⊃ □◇A`; **(III)** Seriality (`η`: `∀w ∃w′ wRw′`) validates `□A ⊃ ◇A` (`D`). Which statements are true?

- **(A)** Only (I)
- **(B)** Only (II) and (III)
- **(C)** (I), (II), and (III)
- **(D)** Only (I) and (III)

**Correct Answer:** **(D)** — (I) is true: `B` (`Kρσ`) validates `A ⊃ □◇A`, yet non-transitive symmetric frames falsify `□A ⊃ □□A`. (III) is true: seriality ensures every world accesses at least one world, validating `□A ⊃ ◇A`. (II) is **false**: `S4` (`Kρτ`) validates `□A ⊃ □□A`, NOT `B` (`A ⊃ □◇A`), because `S4` lacks symmetry (e.g., `w₀ R w₁` with `P = 1` at `w₀` and `P = 0` at `w₁` where `w₁` only sees `w₁` falsifies `P ⊃ □◇P` at `w₀`)!
**Key Takeaway:** Remember: `S4` (`ρ+τ`) and `B` (`ρ+σ`) are independent extensions of `T`—neither contains the other; only combining all three (`ρ+σ+τ`) gives `S5`.

- *Distractor (A) — Seriality Neglect:* Overlooks `D` (`η`) when focusing solely on `T, S4, S5`. **Refutation:** Priest Ch. 3 explicitly introduces seriality (`η`) and `D` (`□A ⊃ ◇A`) as the foundation for deontic logic.
- *Distractor (B) — S4–S5 Collapse Trap:* Assumes `S4` already includes `B` (`A ⊃ □◇A`) just below `S5`. **Refutation:** In `S4`, once you step forward from `w₀` to `w₁` where `~P` reigns irreversibly, `◇P` fails at `w₁`, falsifying `P ⊃ □◇P` at `w₀`.
- *Distractor (C) — Linear Hierarchy Illusion:* Visualizes `K → D → T → B → S4 → S5` as one straight line. **Refutation:** `B` and `S4` sit on parallel branches between `T` and `S5`, so `S4` does NOT validate `B`.

### Q17. [Unit 3 · Advanced · Conceptual] Non-Alethic Modalities: Deontic vs. Epistemic Logic
*Source: Priest (2001), Ch. 2–3*

Why does standard **Deontic Logic** (`O` = "it is obligatory that", `P` = "it is permitted that") drop Axiom `T` (`□A ⊃ A`) in favor of Axiom `D` (`□A ⊃ ◇A`), whereas **Epistemic Logic** (`K_a` = "agent `a` knows that") retains `T`?

- **(A)** Human beings routinely fail to do what they ought to do (so `OA` does not entail `A`), yet consistent moral obligations require that what is obligatory is at least permissible (`OA ⊃ PA`); by contrast, knowledge is factive (`K_a A` entails `A` is true).
- **(B)** Deontic logic evaluates only impossible worlds where contradictions are permitted, whereas epistemic logic requires `S5` symmetry.
- **(C)** Because `OA ⊃ PA` implies `OA ⊃ A` once accessibility is serial.
- **(D)** Because epistemic logic drops Distribution `K` while deontic logic retains `T` under a different name.

**Correct Answer:** **(A)** — If `□` reads *"it is obligatory that"*, then `□A ⊃ A` would falsely assert that whatever ought to happen actually happens! Rejecting reflexivity (`ρ`) in favor of seriality (`η`) validates `D: OA ⊃ PA` (*"ought implies permissible / no conflicting duties"*). Meanwhile, *"a knows `p`"* implies `p` is actually true (factivity), validating `T: K_a p ⊃ p`.
**Key Takeaway:** Match accessibility geometry to philosophical meaning: Knowledge (`K_a`) requires `T` (`ρ`); Obligation (`O`) rejects `T` and takes `D` (`η`).

- *Distractor (B) — Non-Normal / S5 Overstatement:* Mixes paraconsistent deontic dilemmas with standard normal deontic logic `KD`. **Refutation:** Standard deontic logic `KD` operates over normal possible worlds, and epistemic logic strongly debates `4` and `5` (`S5` is rejected by externalists/fallibilists).
- *Distractor (C) — Seriality–Reflexivity Confusion:* Conflates "some ideal world exists" with "this world is ideal". **Refutation:** Seriality (`η`: `∃w′ wRw′`) guarantees a morally ideal accessible world `w′`, NOT that our imperfect actual world `w` is itself morally ideal (`wRw` fails)!
- *Distractor (D) — Axiom Swap Error:* Recalls logical omniscience critiques of `K` in epistemic logic. **Refutation:** Classical Hintikka-style epistemic logic in Priest Ch. 2–3 is a normal modal logic satisfying `K` and `T`, whereas deontic logic explicitly drops `T`.

### Q18. [Unit 3 · Expert · Primary-Text] Ontological Status of Possible Worlds: Lewis vs. Actualist Ersatzism
*Source: Priest (2001), Ch. 2; Melia (2014), Modality*

What is the core philosophical trade-off dividing David Lewis’s **Concrete Modal Realism** from **Actualist Ersatzism** (e.g., Plantinga, Adams, Stalnaker) in interpreting possible-world semantics?

- **(A)** Lewis treats possible worlds as linguistic descriptions inside our brains, whereas Ersatzism treats them as physical parallel universes connected by wormholes.
- **(B)** Both theories eliminate primitive modality equally, differing only over whether `S4` or `S5` holds.
- **(C)** Lewis accepts an extravagant concrete ontology of causally isolated universes (treating "actual" as an indexical) in order to reduce modality non-circularly to quantification over worlds, whereas Ersatzism preserves a single concrete actual world at the cost of presupposing primitive modal notions like "consistency" or "possibility".
- **(D)** Lewis restricts quantification exclusively to actual entities, whereas Ersatzism endorses Meinongian non-existent objects.

**Correct Answer:** **(C)** — Lewis pays a massive ontological price—claiming infinitely many concrete spatiotemporal universes are just as real as ours, with `"actual"` acting like `"here"`—precisely to **eliminate primitive modality** (`◇P` reduces to `∃w P-at-w`). Actualist Ersatzers keep one concrete world and construct worlds out of abstract propositions or states of affairs, but defining a world as *"maximally consistent"* leaves primitive possibility unanalyzed.
**Key Takeaway:** Ontology vs. Ideology trade-off: Lewis buys ideological reduction (no primitive modality) with concrete pluriverse ontology; Ersatzism saves ontology by keeping primitive modal consistency.

- *Distractor (A) — Total Position Inversion:* Flips the names "Realism" and "Ersatzism". **Refutation:** Lewis’s *Realism* posits concrete isolated universes (never wormhole-connected!); *Ersatzism* builds abstract surrogates (propositions/sentences) inside our actual world.
- *Distractor (B) — Circularity Blindspot:* Assumes set-theoretic maximal consistent sets eliminate modality just as well as concrete worlds. **Refutation:** "Consistent" itself means *"could all be true together"*—a primitive modal concept!
- *Distractor (D) — Actualism Misattribution:* Misreads Lewis’s "indexical actual" as actualism. **Refutation:** Actualists (Ersatzers) hold that everything that exists is actual; Lewis specifically rejects actualism as chauvinistic, while Ersatzers reject Meinongian non-existent objects via abstract *existing* propositions.

### Q19. [Unit 4 · Basic · Primary-Text] Grice’s Four Maxims and Flouting in "Logic and Conversation"
*Source: Grice (1989), Studies in the Way of Words, pp. 26–37*

In Grice’s *"Logic and Conversation"*, a referee writes a philosophy fellowship recommendation consisting solely of: *"Dear Sir, Mr. X’s command of English is excellent, and his attendance at tutorials has been regular. Yours, etc."* Which Gricean mechanism best explains why this conveys that Mr. X is weak at philosophy?

- **(A)** Quiet violation of the Maxim of Quality (saying something known to be false).
- **(B)** Conventional implicature encoded in the lexical meaning of *"and"*.
- **(C)** Flouting the Maxim of Manner (being obscure and unorderly).
- **(D)** Flouting the Maxim of Quantity (giving manifestly less information than required for a philosophy evaluation, while remaining cooperative).

**Correct Answer:** **(D)** — This is Grice’s own canonical example (1989, p. 33)! The referee cannot be opting out, is not violating Quality (assuming the praise is true), and clearly knows more about Mr. X’s philosophical ability. By blatantly giving **far less information than required** (flouting the first Maxim of Quantity), the referee signals a reluctance to state negative facts—implicating *"Mr. X is no good at philosophy"*.
**Key Takeaway:** Recognize Grice’s classic flouting signatures: tautologies ("War is war") and faint-praise references flout Quantity; irony/metaphor flout Quality; abrupt topic shifts flout Relation.

- *Distractor (A) — Violation vs. Flouting Confusion:* Thinks damning with faint praise is deceptive like lying. **Refutation:** What the referee literally writes is true (obeying Quality); the negative verdict comes from *omitting* expected philosophical evaluation—a blatant flout of Quantity.
- *Distractor (B) — Conventional–Conversational Swap:* Sees the word "and" joining two clauses. **Refutation:** "And" carries no conventional anti-philosophy implicature; the same letter with "moreover" or two separate sentences generates the exact same Quantity implicature.
- *Distractor (C) — Maxim Misattribution:* Calls indirect hints "obscure". **Refutation:** The prose is crystal clear, brief, and orderly (obeying Manner); what is missing is the **amount** of relevant philosophical information required (Quantity).

### Q20. [Unit 4 · Intermediate · Conceptual] Diagnostic Tests: Conversational Implicature vs. Conventional Implicature vs. Entailment
*Source: Grice (1989), pp. 25, 39–40*

Which diagnostic profile uniquely distinguishes a **generalized conversational implicature** (such as *"Some students passed"* +> *"Not all students passed"*) from a **conventional implicature** (such as *"She is poor **but** honest"* +> *"There is a contrast between poverty and honesty"*)?

- **(A)** Conversational implicatures are non-cancellable and detachable, whereas conventional implicatures are cancellable.
- **(B)** Conversational implicatures are cancellable without logical contradiction and generally non-detachable, whereas conventional implicatures depend on specific lexical choices (detachable) and cannot be cancelled cleanly.
- **(C)** Conversational implicatures alter the literal truth value of what is said, whereas conventional implicatures leave truth conditions unaffected.
- **(D)** Only conventional implicatures can be calculated from the Cooperative Principle and conversational maxims.

**Correct Answer:** **(B)** — In Grice (1989, pp. 39–40): (1) You can smoothly cancel *"Some students passed—in fact, all of them did"* without self-contradiction (**cancellable**), whereas *"She is poor but honest, though I imply no contrast"* sounds pragmatically incoherent; (2) Replacing *"but"* with *"and"* removes the contrast (**detachable**), whereas replacing *"some"* with *"a few"* or *"at least some"* preserves the scalar implicature (**non-detachable**).
**Key Takeaway:** Three-way test: Entailment = non-cancellable + truth-conditional; Conventional implicature = detachable + non-cancellable + non-truth-conditional; Conversational implicature = cancellable + calculable + (non-Manner) non-detachable.

- *Distractor (A) — Polarity Inversion:* Mixes up the exact technical prefixes "non-cancellable" and "detachable". **Refutation:** Conversational implicatures MUST be cancellable (`Some, indeed all`) and non-detachable (`say it differently, implicature remains`); conventional implicatures are the exact opposite.
- *Distractor (C) — Truth-Conditional Contamination:* Thinks "Not all passed" makes "Some passed" false if all passed. **Refutation:** Grice insists NEITHER conversational nor conventional implicature changes literal truth conditions of what is said: if all passed, *"Some passed"* remains literally TRUE!
- *Distractor (D) — Calculability Misassignment:* Forgets what "conventional" means in Grice. **Refutation:** Conventional implicatures arise from arbitrary word conventions (*but, therefore*), NOT maxims; **calculability** from the Cooperative Principle is the hallmark of *conversational* implicature!

### Q21. [Unit 4 · Intermediate · Multi-Statement] Restricted Quantification and Non-First-Orderizable Determiners
*Source: Borg & Lepore (2001), "Symbolic Logic and Natural Language"*

Assess the following three claims from Borg & Lepore (2001) on natural-language quantifiers: **(I)** Unary first-order quantifiers (`∀x, ∃x`) force English determiners into asymmetric Boolean patterns (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`) that fail to capture the uniform binary constituency `[Det N] [VP]`; **(II)** The proportional determiner *"Most `F`s are `G`s"* can be translated into pure first-order predicate logic by combining `∀x` and `∃x`; **(III)** Everyday quantifier claims like *"Every student is seated"* rely on contextual domain restriction rather than ranging over the entire universe.

- **(A)** Only (I) and (III)
- **(B)** Only (I) and (II)
- **(C)** Only (II) and (III)
- **(D)** (I), (II), and (III)

**Correct Answer:** **(A)** — (I) and (III) directly summarize Borg & Lepore’s core critique of standard FOL translation: English groups determiners with a noun-phrase restrictor (`[Q x : Fx] Gx`) and narrows domains contextually. Statement (II) is **false**: Barwise & Cooper / Mostowski proved that *"Most `F` are `G`"* (`card(F ∩ G) > card(F − G)`) is **provably non-first-orderizable**—no combination of `∀`, `∃`, and truth-functional connectives can express it!
**Key Takeaway:** Standard FOL cannot express proportional quantifiers ("most", "more than half") and obscures binary NP-VP structure plus contextual domain restriction.

- *Distractor (B) — First-Order Expressivity Myth:* Assumes clever nested combinations of `∀` and `∃` can express almost any English quantifier. **Refutation:** Compactness and Löwenheim–Skolem theorems (Barwise & Cooper 1981; Borg & Lepore 2001) prove `"most"` cannot be defined in pure first-order logic.
- *Distractor (C) — Syntax Blindspot:* Treats `∀x (Fx ⊃ Gx)` and `∃x (Fx · Gx)` as fully faithful to English grammar. **Refutation:** Unlike restricted `[∀x: Fx] Gx` and `[∃x: Fx] Gx`, unrestricted FOL switches connectives (`⊃` vs `·`) arbitrarily and disconnects `[Every F]` as a unified syntactic constituent.
- *Distractor (D) — Blanket Endorsement Trap:* All three look like textbook observations unless (II) is checked carefully. **Refutation:** (II) is explicitly refuted in Borg & Lepore (2001) using the non-first-orderizability of `"most"`.

### Q22. [Unit 4 · Advanced · Formal-Logic] Russell’s Theory of Descriptions & Scope Ambiguity
*Source: Borg & Lepore (2001), § Names and Descriptions; Russell (1905)*

Under Bertrand Russell’s Theory of Descriptions, how do the **primary occurrence** (wide scope) and **secondary occurrence** (narrow scope) readings of *"The present King of France (`K`) is not bald (`B`)"* differ in logical form and truth value?

- **(A)** Primary: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (False); Secondary: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (True).
- **(B)** Both primary and secondary readings evaluate to a truth-value gap (neither true nor false) because the presupposition fails.
- **(C)** Primary: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` (False); Secondary: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` (True).
- **(D)** Primary: `∃x (Kx · ~Bx)` (False); Secondary: `∀x (Kx ⊃ ~Bx)` (True).

**Correct Answer:** **(C)** — In Russell’s analysis, **primary occurrence** puts the definite description widest (`∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)`), asserting there *exists* a unique King of France who is non-bald—which is **FALSE**. **Secondary occurrence** puts negation widest (`~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)`), denying that there is a unique King of France who is bald—which is **TRUE** and saves the Law of Excluded Middle!
**Key Takeaway:** Wide scope (`∃x ... ~Bx`) puts `~` inside predication (false when empty); narrow scope (`~∃x ... Bx`) puts `~` outside the entire existential claim (true when empty).

- *Distractor (A) — Primary–Secondary Label Swap:* Gets both formulas right but swaps which is primary vs secondary and flips truth values. **Refutation:** "Primary occurrence" means the description has *widest* scope (`∃x` outermost); with no King of France, `∃x ... ~Bx` is FALSE and `~∃x ... Bx` is TRUE.
- *Distractor (B) — Strawson-for-Russell Confusion:* Substitutes Strawson’s 1950 presupposition theory for Russell’s 1905 quantificational analysis. **Refutation:** Strawson proposed truth-value gaps *against* Russell; Russell preserves classical bivalence (`True`/`False`) precisely via the primary/secondary scope split!
- *Distractor (D) — Dropped Uniqueness & Existential Collapse:* Drops the `∀y (Ky ⊃ y = x)` clause. **Refutation:** `∃x (Kx · ~Bx)` translates *"A King of France is not bald"* (indefinite), and `∀x (Kx ⊃ ~Bx)` omits both existence and uniqueness.

### Q23. [Unit 4 · Advanced · Assertion-Reason] Kripke’s Modal & Semantic Refutation of Descriptivism
*Source: Borg & Lepore (2001), § Names & Descriptions*

Consider Assertion [A] and Reason [R]: **[A]** According to Kripke (as surveyed by Borg & Lepore 2001), the proper name `"Aristotle"` cannot be synonymous with the definite description `"the teacher of Alexander the Great"`. **[R]** Because `"Aristotle"` is a rigid designator picking out the same individual across counterfactual worlds whereas `"the teacher of Alexander the Great"` is non-rigid, `"Aristotle might not have been the teacher of Alexander"` is true while `"Aristotle might not have been Aristotle"` is false.

- **(A)** [A] is true, but [R] is false.
- **(B)** Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].
- **(C)** [A] is false, but [R] is true.
- **(D)** Both [A] and [R] are true, and [R] is the correct explanation of [A].

**Correct Answer:** **(D)** — This is Kripke’s Modal Argument against Frege–Russell descriptivism: if `"Aristotle"` meant `"the teacher of Alexander"`, then substituting synonyms inside the modal sentence `"Aristotle might not have been Aristotle"` (`◇~(a = a)`, false) would yield `"Aristotle might not have been the teacher of Alexander"` (`◇~(a = ιx Tx)`, intuitively true!). Their divergent modal profiles refute synonymy.
**Key Takeaway:** Rigid designators preserve reference across counterfactual worlds (`□(a = a)`); contingent descriptions vary across worlds (`◇(a ≠ the F)`), refuting descriptivism by substitutivity.

- *Distractor (A) — Rigidification Overreach:* Claims "Aristotle might not have been the teacher" is false if read as "actual teacher". **Refutation:** Unrigidified `"the teacher of Alexander"` is plainly non-rigid (e.g., Isocrates could have taken the job), making [R] strictly true.
- *Distractor (B) — Causal vs. Modal Divorce:* Thinks only the Gödel-Schmidt semantic argument proves [A]. **Refutation:** In *Naming and Necessity* and Borg & Lepore (2001), the modal rigidity divergence in [R] is literally Kripke’s primary modal proof of [A].
- *Distractor (C) — Descriptivist Inertia:* Holds that `"Aristotle"` still means a cluster of famous deeds. **Refutation:** Even a cluster like `"the philosopher born in Stagira who taught Alexander and wrote Metaphysics"` might not have been satisfied by Aristotle had he died in infancy—yet Aristotle would still have been Aristotle!

### Q24. [Unit 4 · Expert · Conceptual] Conservativity of Generalized Quantifiers & Rigidified Descriptions
*Source: Borg & Lepore (2001), § Quantifiers & § Names*

Which advanced semantic insight accurately bridges **generalized quantifier theory** and **post-Kripkean descriptivism** as analyzed in Unit 4?

- **(A)** Every English determiner—including `"only"`—is conservative (`Q(A, B) ≡ Q(A, A ∩ B)`), and rigidified descriptions (`"the actual teacher of Alexander"`) succeed in refuting Kripke’s Gödel–Schmidt counterexample.
- **(B)** Standard generalized determiners (`every, some, most`) obey conservativity (`Q(A, B) ≡ Q(A, A ∩ B)`), whereas `"only"` fails conservativity; similarly, rigidifying descriptions (`"the actual F"`) mimics names’ modal profile yet still fails Kripke’s semantic Gödel–Schmidt test because whoever satisfies `"actual F"` in fact may not be the name’s causal referent.
- **(C)** Generalized quantifiers eliminate the need for possible worlds, and rigid designators must refer to necessarily existing mathematical entities.
- **(D)** Conservativity means `"Most F are G"` reduces to `∀x (Fx ⊃ Gx)`, while causal descriptivism proves `"Hesperus = Phosphorus"` is analytic *a priori*.

**Correct Answer:** **(B)** — Two sharp expert nuances combined cleanly: (1) Determiners like `every`, `some`, `no`, `most` satisfy conservativity (`"Every/Most dogs bark"` evaluates solely inside `dogs`, `A ∩ B`), whereas `"Only citizens vote"` (`Only(A, B)`) depends on *non*-`A` voters (`B ⊈ A`) and fails conservativity; (2) Inserting `"actual"` makes `"the actual prover of incompleteness"` rigid across counterfactual worlds, yet in the actual world where Schmidt secretly proved it, `"the actual prover"` still picks Schmidt instead of Gödel!
**Key Takeaway:** Conservativity separates true determiners (`every, most`) from focus particles (`only`); rigidifying (`"actual F"`) rescues modal behavior while still failing Kripke’s epistemic/semantic argument.

- *Distractor (A) — Double Expert Mirage:* Sounds sophisticated, combining two real technical terms. **Refutation:** `"Only"` notoriously violates conservativity (`Only(F, G)` requires inspecting non-`F` objects), and `"actual F"` fails Gödel–Schmidt when actual speakers hold a false belief.
- *Distractor (C) — Necessitism Conflation:* Confuses "same individual in every world where it exists" with "exists in every world". **Refutation:** Kripke explicitly denies that rigid designation entails necessary existence; moreover, generalized quantifiers operate inside intensional semantics rather than replacing modal logic.
- *Distractor (D) — Category Collapse:* Mixes together reductionism and *a priori* analyticity. **Refutation:** `"Most"` never reduces to `∀`, and `"Hesperus = Phosphorus"` is Kripke’s paradigm case of the **necessary *a posteriori***, NOT *a priori*!

---

## 4. Match-the-Following Columns (4 Sets)

### Unit 1 Matching: Propositional Translations & Truth-Table Relations [Unit 1 · Intermediate]
Match each symbolic form or truth-table relation in Column A with its exact logical characterization in Column B.

| # | Form / Logical Concept (List I) | Exact Semantic Meaning (List II) | Rationale |
|---:|---|---|---|
| 1 | `~A · ~B` | Neither A nor B (joint denial, equivalent to `~(A ∨ B)`) | By De Morgan’s equivalence, denying an inclusive disjunction `~(A ∨ B)` entails both `~A` and `~B` are true. |
| 2 | `~(A · B)` | Not both A and B (compatible with one conjunct being true) | Equivalent to `~A ∨ ~B`; unlike `~A · ~B`, it remains true when `A` is true and `B` is false. |
| 3 | `A only if B` | Material conditional `A ⊃ B` (`A` sufficient, `B` necessary) | In Hurley Ch. 6.1, `"only if"` introduces the necessary condition (consequent `B`), distinguishing it from `"A if B"` (`B ⊃ A`). |
| 4 | Contradictory statements | Opposite truth values on every row of the joint truth table | Contradictories (`P` and `~P`) can neither be simultaneously true nor simultaneously false. |
| 5 | Inconsistent statements | Never both true on any row, though both may be false | Inconsistency (`P · Q` and `~P · Q`) forbids any joint `T` row while allowing joint `F` rows (contraries). |

### Unit 2 Matching: Natural Deduction Rules & Quantifier Constraints [Unit 2 · Intermediate]
Match each proof mechanism in Column A with its exact operational constraint in Hurley (Chapters 7–8).

| # | Deduction Rule / Strategy (List I) | Permitted Scope & Restriction (List II) | Rationale |
|---:|---|---|---|
| 1 | Rules of Implication (`MP, MT, HS, DS, Simp`) | Valid one-way inferences applicable solely to whole proof lines | Applying `Simp` or `MP` inside a conditional’s antecedent or subformula is invalid in natural deduction. |
| 2 | Rules of Replacement (`DM, Impl, Trans, Exp`) | Two-way logical equivalences usable on whole lines or subformulas | Because replaced expressions share identical truth tables, substituting them inside compound lines always preserves truth. |
| 3 | Existential Instantiation (`EI`) | Must introduce a fresh constant absent from all prior lines and conclusion | Prevents illicitly identifying an arbitrary existential witness with an individual already named in the premises. |
| 4 | Universal Generalization (`UG`) | Valid only on an arbitrary variable free of EI or open-assumption ties | Blocks jumping from a specific constant (`Fa`) or an existential instantial parameter to a universal generalization (`∀x Fx`). |
| 5 | Conditional Proof (`CP`) | Discharges an indented assumption `A` and derived `C` as `A ⊃ C` | Closes the hypothetical box `m–n` so inner lines cannot be cited outside while exporting the conditional guarantee. |

### Unit 3 Matching: Kripke Frame Constraints & Normal Modal Systems [Unit 3 · Advanced]
Match each accessibility relation property in Column A with its corresponding modal axiom and system in Priest (Chapter 3).

| # | Accessibility Constraint (`R`) (List I) | Validated Schema & Modal System (List II) | Rationale |
|---:|---|---|---|
| 1 | Serial (`η`: `∀w ∃w′ wRw′`) | Schema `D`: `□A ⊃ ◇A` (Deontic system `KD`) | Every world sees at least one ideal/possible world, preventing vacuous truth of `□A` when `◇A` is false. |
| 2 | Reflexive (`ρ`: `∀w wRw`) | Schema `T`: `□A ⊃ A` (System `T` / Epistemic factivity) | Since each world sees itself, whatever holds at all accessible worlds must hold at the world itself. |
| 3 | Symmetric (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`) | Schema `B`: `A ⊃ □◇A` (with `ρ` yields System `B`) | Every world `w′` reachable from `w` can look back at `w`, validating that actual truth is necessarily possible. |
| 4 | Transitive (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`) | Schema `4`: `□A ⊃ □□A` (with `ρ` yields System `S4`) | Two-step accessibility collapses into one-step reachability, making necessary truths necessarily necessary. |
| 5 | Equivalence relation (`ρ + σ + τ`) | Schema `5`: `◇A ⊃ □◇A` (System `S5` / Universal frames) | Reflexivity, symmetry, and transitivity partition worlds into equivalence classes where every world accesses every world in its cluster. |

### Unit 4 Matching: Pragmatics, Generalized Quantifiers & Theories of Reference [Unit 4 · Advanced]
Match each concept from Grice (1989) or Borg & Lepore (2001) in Column A with its precise analytical feature in Column B.

| # | Semantic / Pragmatic Concept (List I) | Diagnostic / Theoretical Role (List II) | Rationale |
|---:|---|---|---|
| 1 | Flouting Quantity Maxim | Tautologies ("War is war") or sparse recommendation letters | Saying conspicuously too little triggers the hearer to recover an unstated informative implicature. |
| 2 | Cancellability Test | Separates conversational implicatures from entailments and "but" | Conversational implicatures ("Some, in fact all") cancel smoothly without self-contradiction, unlike entailments or conventional implicatures. |
| 3 | Generalized Quantifier (`Most F are G`) | Binary relation `card(F ∩ G) > card(F − G)` beyond pure FOL | Proportionality cannot be formulated with finite `∀` and `∃` clauses, requiring binary set-relational semantics. |
| 4 | Russellian Definite Description | Incomplete symbol analyzed into existence, uniqueness, and predication | Eliminates empty referring terms ("the King of France") via `∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`, exposing scope ambiguities. |
| 5 | Kripkean Rigid Designator | Picks out the identical individual across every world where it exists | Explains why `a = b ⊃ □(a = b)` holds for proper names ("Hesperus = Phosphorus") despite failing for contingent descriptions. |

---

## 5. Short, Medium & Long Essay Q&As (12 Items)

### [5 Marks · 150–250w · Unit 1 · Basic] Distinguish clearly between deductive validity and soundness in Hurley (Chapter 6), illustrating every possible truth-value combination of premises and conclusion for valid and invalid arguments.
*Source: Hurley (2014), Ch. 1 & Ch. 6.4 · Key Terms: Deductive validity, Soundness, Counterexample row, Truth preservation, Material truth vs. formal structure*

**Answer Outline:**
1. Define deductive validity strictly in terms of truth preservation (impossibility of all-true premises with false conclusion).
2. Define soundness as validity plus actual truth of all premises.
3. List all four premise-conclusion combinations and mark which allow validity vs. invalidity.
4. Give crisp concrete examples showing valid arguments with false premises/conclusion and invalid arguments with all true propositions.

**Model Answer:**

In Patrick Hurley’s *A Concise Introduction to Logic* (Ch. 1 & Ch. 6.4), **deductive validity** is a purely formal, structural property of an argument: an argument is valid if and only if it is impossible for all of its premises to be true while its conclusion is simultaneously false. **Soundness** adds an extra-logical material requirement: an argument is sound if and only if it is both deductively valid *and* all of its premises are actually true (which thereby guarantees the conclusion is actually true).

Because validity restricts only one combination, examining all four truth-value patterns clarifies how truth and validity remain independent: (1) **True premises, True conclusion** — compatible with both valid (`All dogs are mammals; Fido is a dog ⊢ Fido is a mammal`) and invalid forms (`All dogs are mammals; Fido is a mammal ⊢ Fido has four legs`); (2) **False premises, False conclusion** — compatible with valid (`All spiders have 8 legs; all 8-legged creatures fly ⊢ all spiders fly`) and invalid forms; (3) **False premises, True conclusion** — compatible with valid (`All cats have wings; all winged creatures purr ⊢ all cats purr`) and invalid forms; (4) **All true premises, False conclusion** — **strictly impossible** for any valid argument, immediately diagnosing invalidity (`All dogs are animals; all cats are animals ⊢ all cats are dogs`). Thus, truth belongs to single propositions, whereas validity and soundness belong exclusively to whole arguments.

> **Examiner's Note:** DU examiners routinely award full marks only when candidates prove they know a valid argument can have false premises AND a false conclusion, distinguishing the sole impossible row (T premises + F conclusion).

### [10 Marks · 400–600w · Unit 1 · Intermediate] Explain the mechanics of the indirect (short) truth-table method (Hurley Ch. 6.5), and execute complete step-by-step tests on: (a) `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P`, and (b) `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`, showing how premature stopping on one branch causes error.
*Source: Hurley (2014), Ch. 6.5 · Key Terms: Indirect truth table, Counterexample forcing, Exhaustive branching, Premature validity fallacy, Atomic contradiction*

**Answer Outline:**
1. State the core principle: assume Premises = T and Conclusion = F to search backwards for a counterexample.
2. Trace (a) deterministically to a forced contradiction on R, establishing validity.
3. Trace (b) across its branching premise P ∨ Q = T, contrasting the failed P = T branch with the successful counterexample branch P = F, Q = T, R = F, S = F.
4. Conclude with Hurley’s rule on exhaustive branch checking.

**Model Answer:**

A complete truth table for an argument with `n` atomic letters requires checking all `2ⁿ` rows. Hurley’s **indirect (short) truth-table method** (Ch. 6.5) shortcuts this combinatorial search by testing directly whether the defining counterexample row of invalidity exists: namely, an assignment that makes **every premise `T`** and the **conclusion `F`**.

**Algorithm:** (1) Write the premises and conclusion in one row, placing `T` beneath every premise’s main operator and `F` beneath the conclusion’s main operator. (2) Propagate forced truth values backward (e.g., `X ⊃ Y = F` forces `X = T, Y = F`; `X · Y = T` forces `X = T, Y = T`; `X ∨ Y = F` forces `X = F, Y = F`). (3) Whenever a line splits into multiple valid assignments (such as `X ∨ Y = T`, `X ⊃ Y = T`, or `X · Y = F`), test *every* distinct branch. (4) Finding even one contradiction-free row proves **invalidity**; proving **validity** requires that *every* exhaustive branch ends in an explicit atomic contradiction (`X = T` and `X = F`).

**(a) Testing `P ⊃ (Q · R), ~R ∨ S, ~S ⊢ ~P`:**

Assign `T` to all three premises and `F` to `~P`. First, `~P = F` uniquely forces `P = T`. Next, `~S = T` uniquely forces `S = F`. In Premise 2 (`~R ∨ S = T`), since `S = F`, the left disjunct `~R` must be `T`, forcing `R = F`. Finally, in Premise 1 (`P ⊃ (Q · R) = T`), since `P = T`, the consequent `Q · R` must be `T`, forcing both `Q = T` and `R = T`. This yields a direct contradiction (`R = F` and `R = T`) along the sole deterministic path without branching. Hence no counterexample exists and the argument is **valid**.

**(b) Testing `P ∨ Q, P ⊃ R, R ⊃ S ⊢ S`:**

Assign `T` to `P ∨ Q`, `P ⊃ R`, `R ⊃ S`, and `F` to `S`. Notice Premise 1 (`P ∨ Q = T`) admits three ways to be true (`T/F`, `F/T`, `T/T`), whereas `S = F` constrains the chain backward! If a student prematurely guesses `P = T` first on `P ∨ Q = T`, then `P ⊃ R = T` forces `R = T`, and `R ⊃ S = T` forces `S = T`, contradicting `S = F`. Stopping here commits the **premature validity fallacy**! Instead, propagating from `S = F` first forces `R = F` (via `R ⊃ S = T`), which forces `P = F` (via `P ⊃ R = T`). Checking the remaining branch of `P ∨ Q = T` with `P = F` forces `Q = T`. Plugging in `(P=F, Q=T, R=F, S=F)` evaluates `P ∨ Q = T`, `P ⊃ R = F ⊃ F = T`, `R ⊃ S = F ⊃ F = T`, and `S = F`. Because a contradiction-free row exists, the argument is **invalid**.

> **Examiner's Note:** Always compute backwards from the most restrictive constraints (`F` conditionals, `T` conjunctions, single letters) before expanding `∨ = T` or `⊃ = T` branches—and explicitly verify the surviving counterexample row against all premises.

### [20 Marks · 900–1200w · Unit 1 · Advanced] Give a comprehensive critical exposition of propositional logic in Hurley (Chapter 6): analyze the five truth-functional connectives, resolve major English-to-symbolic translation ambiguities, explain how truth tables classify individual propositions and pairwise logical relations, and evaluate the theoretical limits of truth-table semantics.
*Source: Hurley (2014), Ch. 6.1–6.6 · Key Terms: Truth-functionality, Main operator, Necessary vs. sufficient conditions, Tautology / Self-contradiction / Contingency, Logical equivalence / Contradictory / Inconsistent, Expressive limits of propositional logic*

**Answer Outline:**
1. Define truth-functionality and Hurley’s five operators alongside standard modern symbols.
2. Systematic guide to English translation hazards ("if" vs "only if", "unless", "not both" vs "neither-nor", parentheses scoping).
3. Statement classification via main-operator columns and pairwise truth-table relations (highlighting contradictory vs. inconsistent contraries).
4. Evaluate computational scaling and semantic blindness to predicate/modal structure (bridging to Units 2–4).

**Model Answer:**

Patrick Hurley’s Chapter 6 lays the semantic architecture of modern classical logic by reducing complex reasoning to **truth-functional compound propositions**. A compound statement is truth-functional if and only if its truth value (`T` or `F`) is uniquely determined by the truth values of its constituent atomic statements—a design principle that turns logical evaluation into an exact algebraic procedure while also marking the boundary where intensional, quantificational, and pragmatic logics must take over.

**1. The Five Truth-Functional Operators and Syntax:** Hurley uses Peano–Russell notation (`~`, `·`, `∨`, `⊃`, `≡`), corresponding directly to modern standard symbols (`¬`, `∧`, `∨`, `→`, `↔`). **Negation (`~p`)** reverses truth value (`T` becomes `F`, `F` becomes `T`). **Conjunction (`p · q`)** is true exclusively when both conjuncts are true. **Inclusive Disjunction (`p ∨ q`)** is false exclusively when both disjuncts are false (capturing the minimal "at least one" core, leaving exclusive readings like *"soup or salad"* to conversational pragmatics). **Material Conditional (`p ⊃ q`)** is false exclusively when antecedent `p` is true and consequent `q` is false—equivalently `~p ∨ q`. **Material Biconditional (`p ≡ q`)** is true iff `p` and `q` share identical truth values (`(p ⊃ q) · (q ⊃ p)`). In well-formed formulas (WFFs), parentheses, brackets, and braces enforce unique hierarchical grouping so every complex statement possesses a single **main operator** governing its overall truth value.

**2. Navigating Natural-Language Translation Traps:** Translating English into truth-functional syntax fails most often at four idioms. First, **sufficient versus necessary conditions**: *"A if B"* places `B` as antecedent (`B ⊃ A`), whereas **"A only if B"** makes `B` a necessary condition—forcing **`A ⊃ B`** (because if `A` holds, `B` cannot fail!). Both combine into *"A if and only if B"* (`A ≡ B`). Second, **"A unless B"** translates cleanly as `~B ⊃ A` (equivalently `A ∨ B`), since only the falsity of `B` forces `A` (never `A ⊃ ~B`, unless *"only if not"* is meant). Third, **scope of negation**: *"Not both A and B"* negates the conjunction as `~(A · B)` (true when at least one conjunct is false), whereas *"Neither A nor B"* (or *"Both A and B are not"*) translates as `~(A ∨ B)` or `~A · ~B` (false whenever either holds). Fourth, **grouping cues**: phrases like *"If A, then B and C"* (`A ⊃ (B · C)`) differ sharply from *"If A then B, and C"* (`(A ⊃ B) · C`), marked by punctuation and *"both...and"* / *"either...or"* pairs.

**3. Truth Tables for Single Statements and Pairwise Relations:** For a formula with `n` distinct propositional variables, a complete truth table constructs `2ⁿ` rows enumerating every possible assignment (`TT, TF, FT, FF` for two variables; eight rows for three). Inspecting the **main-operator column** yields a tripartition of single statements (Hurley 6.3): (a) **Tautologous (Logically True)** — all `T` across every row (e.g., `P ∨ ~P`, `[(P ⊃ Q) ⊃ P] ⊃ P`); (b) **Self-Contradictory (Logically False)** — all `F` across every row (e.g., `P · ~P`); (c) **Contingent** — at least one `T` and one `F` (its truth depends on empirical facts, e.g., `P ⊃ Q`).

Comparing two statements `Φ` and `Ψ` over identical atomic guide columns defines four relational properties: (i) **Logically Equivalent** iff `Φ` and `Ψ` display identical values on every row (meaning `Φ ≡ Ψ` is a tautology, and any two tautologies are equivalent); (ii) **Contradictory** iff `Φ` and `Ψ` display strictly opposite values on *every* row (`Φ ≡ ~Ψ` is a tautology; they can neither both be true nor both be false); (iii) **Consistent** iff there exists *at least one* row where both `Φ` and `Ψ` are `T` (note: tautologies are consistent with everything except self-contradictions); (iv) **Inconsistent** iff there is *no* row where both are `T`. A critical exam distinction separates **contradictories** from **inconsistent contraries**: across the four rows for `P` and `Q`, `P · Q` is `T` solely on row 1 (`TT`) while `~P · Q` is `T` solely on row 3 (`FT`). Because no row makes both `T`, they are *inconsistent*, yet because rows 2 and 4 (`TF, FF`) make both `F`, they are *not contradictory*!

**4. Argument Forms, Fallacies, and Critical Limits (Bridging DSC 3):** When applied to entire arguments (Hurley 6.4–6.6), truth tables verify valid forms such as **Modus Ponens** (`p ⊃ q, p ⊢ q`), **Modus Tollens** (`p ⊃ q, ~q ⊢ ~p`), **Pure Hypothetical Syllogism**, and **Disjunctive Syllogism**, while exposing classic formal fallacies via explicit counterexample rows: **Affirming the Consequent** (`p ⊃ q, q ⊢ p` fails on row `p=F, q=T`) and **Denying the Antecedent** (`p ⊃ q, ~p ⊢ ~q` fails identically on row `p=F, q=T`).

Despite providing a mechanical decision procedure for propositional validity, truth-table semantics confronts three structural boundaries that motivate the remainder of DSC 3. First, **combinatorial explosion**: `2ⁿ` rows render direct tables practically unworkable beyond five or six variables, motivating indirect tables and natural deduction (Unit 2). Second, **sub-atomic opacity**: truth tables treat atomic sentences as indivisible black boxes, rendering valid syllogisms like *"All humans are mortal; Socrates is human ⊢ Socrates is mortal"* (`A, B ⊢ C`) truth-functionally invalid until predicate quantification (`∀, ∃`) unlocks internal structure (Unit 2). Third, **paradoxes of material implication and intensionality**: because `p ⊃ q` is true whenever `p` is false (`~p ⊢ p ⊃ q`) or `q` is true (`q ⊢ p ⊃ q`), material implication omits modal necessity (`□(p ⊃ q)`, Unit 3) and conversational relevance (Grice’s Quantity/Relation maxims, Unit 4). Truth-table logic thus provides the indispensable semantic backbone of classical reasoning, even as it reveals exactly why deduction, modality, and pragmatics are required to complete the philosophical toolkit.

> **Examiner's Note:** For a 20-mark DU essay, verify every connective symbol, contrast contradictory vs. inconsistent pairs with a concrete counterexample (`P·Q` and `~P·Q`), and explicitly connect Chapter 6’s limits to predicate logic, modal logic, and Grice.

### [5 Marks · 150–250w · Unit 2 · Intermediate] Distinguish Rules of Implication from Rules of Replacement in Hurley’s 18-rule natural deduction system (Chapter 7), and demonstrate with a truth-value counterexample why applying `Simp` or `MP` inside a subformula is invalid.
*Source: Hurley (2014), Ch. 7.1–7.4 · Key Terms: Rules of Implication, Rules of Replacement, Subformula restriction, Whole-line application, Monotonicity reversal*

**Answer Outline:**
1. Contrast the 8 unidirectional Rules of Implication (whole lines only) with the 10 bidirectional Rules of Replacement (whole lines or subformulas).
2. Give a permitted subformula rewrite (e.g., DM or Impl inside a conditional antecedent).
3. Provide a concrete counterexample disproving `(A · B) ⊃ C ⊢ A ⊃ C` (illegitimate subformula Simplification).

**Model Answer:**

In Hurley’s Chapter 7 natural deduction calculus, the 18 inference rules divide sharply into two classes. The **8 Rules of Implication** (`MP, MT, HS, DS, CD, Simp, Conj, Add`) are *one-way* valid argument forms whose premises imply a conclusion without being equivalent to it (for instance, `P` implies `P ∨ Q` by `Add`, not conversely). Because they are not truth-preserving equivalences, Rules of Implication may apply **strictly to whole, freestanding lines**, never to component subformulas nested inside larger expressions.

By contrast, the **10 Rules of Replacement** (`DM, Comm, Assoc, Dist, DN, Trans, Impl, Equiv, Exp, Taut`) are *two-way logical equivalences* (`::`): replacing any subformula with a logically equivalent partner preserves the exact truth value of the surrounding formula under every assignment. Thus, from `~(A · B) ⊃ C`, `DM` legitimately yields `(~A ∨ ~B) ⊃ C`.

Attempting to apply `Simp` inside a subformula produces an invalid leap. Consider inferring `A ⊃ C` from `(A · B) ⊃ C` by "simplifying" `A · B` to `A`: set `A = T, B = F, C = F`. Then `(A · B) ⊃ C` evaluates to `(T · F) ⊃ F = F ⊃ F = T`, whereas `A ⊃ C` evaluates to `T ⊃ F = F`! Strengthening an antecedent inside `⊃` reverses logical strength, confirming why Rules of Implication must remain strictly whole-line operations.

> **Examiner's Note:** Showing the explicit counterexample (`A=T, B=F, C=F` making `(A·B)⊃C` true and `A⊃C` false) proves *why* Hurley bans subformula implication, elevating your answer above mere rule memorization.

### [10 Marks · 400–600w · Unit 2 · Advanced] Construct complete natural deduction proofs using Conditional Proof (`CP`) and Indirect Proof (`IP`) for: (a) `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`, and (b) the zero-premise tautology `⊢ (P ⊃ Q) ∨ (Q ⊃ P)`, explaining subproof discharge rules clearly.
*Source: Hurley (2014), Ch. 7.5–7.7 · Key Terms: Conditional Proof (CP), Indirect Proof (IP), ACP / AIP, Discharged subproof scope, Zero-premise logical truth*

**Answer Outline:**
1. Explain scope-box opening (`ACP`/`AIP`) and sealing upon discharge (`CP`/`IP`).
2. Present full 6-line `CP` derivation for `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`.
3. Present full 16-line `IP` zero-premise derivation for `⊢ (P ⊃ Q) ∨ (Q ⊃ P)` using `DM`, `Impl`, `Simp`, `Comm`, `Conj`, `IP`, `DN`.
4. Note briefly why `(P ⊃ Q) ∨ (Q ⊃ P)` depends on classical `IP`/`DN`.

**Model Answer:**

Conditional Proof (`CP`) and Indirect Proof (`IP`) extend Hurley’s 18-rule system by introducing temporary indented assumptions (`ACP`, `AIP`) inside strictly scoped subproofs. Whenever you aim to derive a conditional `A ⊃ C` (or a formula convertible into one via `Impl` or `Trans`), `CP` lets you assume `A` provisionally inside an indented box, derive `C` using outer premises, earlier accessible lines, and the 18 rules, and then discharge the entire block onto the main line as `A ⊃ C`. By contrast, `IP` (*reductio ad absurdum*) can prove *any* target formula `C`: assume its negation `~C`, deduce an explicit contradiction (`p · ~p`), discharge the subproof to write `~~C`, and apply `DN` to obtain `C`. Critically, once lines `m–n` discharge, the subproof box seals shut: no subsequent step outside that box may ever cite any line inside lines `m–n`.

**Proof (a): `A ⊃ (B ⊃ C), B ⊢ A ⊃ C`**

Since the main operator of the conclusion is `⊃`, `CP` provides the cleanest six-line strategy by assuming `A` and extracting `C` via two applications of Modus Ponens:

`1. A ⊃ (B ⊃ C)` [Premise]

`2. B` [Premise]

`3.   A` [ACP — indented assumption of target antecedent]

`4.   B ⊃ C` [1, 3, MP]

`5.   C` [4, 2, MP — cites outer premise 2 legitimately]

`6. A ⊃ C` [3–5, CP — discharges lines 3–5 cleanly]

Notice how Line 5 safely imports outer Premise 2 inside the open `ACP` scope, while Line 6 seals lines 3–5 so `A` and `C` never stand as categorical truths on the main line.

**Proof (b): Zero-Premise Tautology `⊢ (P ⊃ Q) ∨ (Q ⊃ P)` (Dummett’s Linearity Schema)**

Because logical truths hold from zero premises (Hurley Ch. 7.7), Line 1 opens immediately with an Indirect Proof assumption (`AIP`), negating the whole disjunction and deriving an explicit contradiction by Line 14 before discharging completely by Line 16:

`1.   ~[(P ⊃ Q) ∨ (Q ⊃ P)]` [AIP — indented assumption]

`2.   ~(P ⊃ Q) · ~(Q ⊃ P)` [1, DM]

`3.   ~(P ⊃ Q)` [2, Simp]

`4.   ~(~P ∨ Q)` [3, Impl — replacement inside negation]

`5.   ~~P · ~Q` [4, DM]

`6.   ~Q · ~~P` [5, Comm]

`7.   ~Q` [6, Simp]

`8.   ~(Q ⊃ P) · ~(P ⊃ Q)` [2, Comm]

`9.   ~(Q ⊃ P)` [8, Simp]

`10.  ~(~Q ∨ P)` [9, Impl]

`11.  ~~Q · ~P` [10, DM]

`12.  ~~Q` [11, Simp]

`13.  Q` [12, DN]

`14.  Q · ~Q` [13, 7, Conj — explicit contradiction inside AIP]

`15. ~~[(P ⊃ Q) ∨ (Q ⊃ P)]` [1–14, IP — discharges lines 1–14]

`16. (P ⊃ Q) ∨ (Q ⊃ P)` [15, DN]

**Dialectical Insight:** Notice that Line 16 relies essentially on classical Double Negation Elimination (`~~A ⊢ A`) and `Impl`, illuminating why classical logic proves `(P ⊃ Q) ∨ (Q ⊃ P)` as a theorem whereas intuitionistic logic rejects it.

> **Examiner's Note:** Verify every line index! In `Simp`, strictly extract only the *left* conjunct (`Comm` first when extracting the right conjunct, as shown on lines 6 and 8) to satisfy Hurley’s strictest grading conventions.

### [20 Marks · 900–1200w · Unit 2 · Expert] Analyze natural deduction in first-order predicate logic (Hurley Chapter 8): explain universal vs. existential translation patterns, justify the exact operational restrictions on `UI`, `UG`, `EI`, and `EG` (including variable capture and quantifier ordering), and construct a complete formal proof involving relational predicates and identity (`=`).
*Source: Hurley (2014), Ch. 8.1–8.6 · Key Terms: Predicate translation (A/E/I/O), Change of Quantifier (CQ), EI freshness restriction, UG arbitrariness restriction, Variable capture, Identity substitution (Id)*

**Answer Outline:**
1. Explain why propositional logic fails on sub-atomic arguments and give the A/E/I/O translation rules plus existential-import caveats.
2. State Change of Quantifier (`CQ`) and detail all four quantifier rules (`UI, UG, EI, EG`) with exact failure counterexamples for violations.
3. Analyze overlapping relational quantifiers (`∀x ∃y Rxy` vs `∃y ∀x Rxy`) and variable capture.
4. Work a full 12-line proof combining relational predicates, `EI`-before-`UI` ordering, and Identity substitution (`=`).

**Model Answer:**

Propositional natural deduction cannot validate even Aristotle’s simplest syllogism (*"All humans are mortal; Socrates is human ⊢ Socrates is mortal"*), because it treats each sentence as an unanalyzed atomic letter. Hurley’s Chapter 8 opens up internal predicate structure—individual constants (`a, b, c`), variables (`x, y, z`), monadic/relational predicates (`Fx, Rxy`), universal/existential quantifiers (`∀x, ∃x`), and identity (`=`)—while extending the 18 propositional rules with rigorous quantifier and identity rules.

**1. Categorical Translations and Change of Quantifier (`CQ`):** Modern predicate logic renders the four Aristotelian categoricals using asymmetrical connectives: **A** (`All S are P`) = `∀x (Sx ⊃ Px)`; **E** (`No S are P`) = `∀x (Sx ⊃ ~Px)`; **I** (`Some S are P`) = `∃x (Sx · Px)`; **O** (`Some S are not P`) = `∃x (Sx · ~Px)`. Switching these connectives produces severe errors: `∀x (Sx · Px)` claims *everything in the universe* is both `S` and `P`, while `∃x (Sx ⊃ Px)` holds vacuously whenever *any single non-`S` object* exists (`~Sa` makes `Sa ⊃ Pa` true!). Unlike Aristotelian logic, `∀x (Sx ⊃ Px)` lacks existential import (`All unicorns are immortal` is vacuously true without implying `∃x Ux`). Four **Change of Quantifier (`CQ`)** equivalences bridge negations and quantifiers inside subformulas: `~∀x Fx :: ∃x ~Fx`, `~∃x Fx :: ∀x ~Fx`, `∀x Fx :: ~∃x ~Fx`, and `∃x Fx :: ~∀x ~Fx`—allowing natural deduction rules to push negations inward so `UI` or `EI` can unlock main quantifiers.

**2. The Four Quantifier Rules and Why Their Restrictions Matter:** Dropping and re-attaching quantifiers requires strict safeguards to preserve truth across models:

(i) **Universal Instantiation (`UI`)**: From `∀x Φx`, infer `Φa` or `Φy`. Because a universal law covers *every* individual, `UI` applies freely to any constant or variable—subject to **no variable capture**: from `∀x ∃y Lxy` (*"Everyone loves someone"*), instantiating `x` to `y` (`∃y Lyy`, *"Someone loves themself"*) is forbidden because `∃y` captures the substituted `y`.

(ii) **Existential Instantiation (`EI`)**: From `∃x Φx`, infer `Φc`. Because an existential premise asserts only *some* unnamed witness without identifying which known individual it is, **`c` must be a brand-new constant** that has NOT appeared anywhere earlier in the proof (including premises and earlier `ACP`/`AIP` assumptions) and does not appear in the conclusion. Violating this turns *"Someone is mortal (`∃x Mx`) and Socrates is human (`Hs`)"* into *"Socrates is mortal (`Ms`)"*! Similarly, from `∃x Fx` and `∃x ~Fx`, reusing the same constant `a` would falsely deduce the contradiction `Fa · ~Fa`! Consequently, **`EI` must always precede `UI`** when both target the same witness: from `∃x Fx` and `∀x (Fx ⊃ Gx)`, run `EI` to fresh `a` (`Fa`) *first*, then `UI` to `a` (`Fa ⊃ Ga`).

(iii) **Existential Generalization (`EG`)**: From `Φa` or `Φy`, infer `∃x Φx` (again avoiding variable capture if generalizing into a bound variable’s scope—for instance, replacing only one or all occurrences of a constant cleanly without colliding with existing bound variables).

(iv) **Universal Generalization (`UG`)**: From `Φy`, infer `∀x Φx`. `UG` is the strictest rule: you may generalize **ONLY from a genuinely arbitrary variable `y`**—NEVER from a specific constant `a` (`Fa ⊢ ∀x Fx` commits hasty generalization), NEVER from an `EI`-introduced parameter, and NEVER if `y` occurs free inside any undischarged `ACP`/`AIP` assumption (since assuming `Fy` to prove `Gy` only supports `∀x (Fx ⊃ Gx)` *after* discharging `CP`!).

**3. Relational Scope and Identity (`=`):** Multi-place predicates expose scope asymmetries: `∃y ∀x Rxy` (*"Someone is loved by everyone"*) strictly entails `∀x ∃y Rxy` (*"Everyone loves someone"*), because picking `EI` first (`∀x Rxa`) then `UI` (`Rza`), `EG` (`∃y Rzy`), and `UG` (`∀x ∃y Rxy`) uses a genuine arbitrary `z`! By contrast, the converse quantifier-shift (`∀x ∃y Rxy ⊢ ∃y ∀x Rxy`) fails because `UI` followed by `EI` ties the existential witness to a specific individual `z`, blocking `UG` over `z` inside the existential scope. Identity adds reflexivity (`⊢ a = a`), symmetry (`a = b ⊢ b = a`), and **Indiscernibility of Identicals (`Id`)**: from `a = b` and `Φ(a)`, infer `Φ(b)` (at one or more occurrences). Together, identity and quantifiers express exact numerical claims (Hurley 8.6): "at least two `F`" (`∃x ∃y (Fx · Fy · x ≠ y)`), "at most one `F`" (`∀x ∀y ((Fx · Fy) ⊃ x = y)`), and Russellian uniqueness "exactly one `F`" (`∃x (Fx · ∀y (Fy ⊃ y = x))`).

**4. Worked Relational & Identity Derivation:**

Prove: `1. ∀x (Px ⊃ ∃y (Qy · Rxy))`, `2. Pa`, `3. ∀z (Qz ⊃ z = b) ⊢ Rab`

`1. ∀x (Px ⊃ ∃y (Qy · Rxy))` [Premise]

`2. Pa` [Premise]

`3. ∀z (Qz ⊃ z = b)` [Premise]

`4. Pa ⊃ ∃y (Qy · Ray)` [1, UI (`x` → `a`)]

`5. ∃y (Qy · Ray)` [4, 2, MP]

`6. Qc · Rac` [5, EI — fresh constant `c` absent from lines 1–5 and conclusion `Rab`]

`7. Qc` [6, Simp]

`8. Rac · Qc` [6, Comm]

`9. Rac` [8, Simp]

`10. Qc ⊃ c = b` [3, UI (`z` → `c`)]

`11. c = b` [10, 7, MP]

`12. Rab` [9, 11, Id — substituting `b` for `c`]

Every rule restriction holds cleanly: `UI` safely targets `a` on Line 4 without capture, `EI` introduces fresh `c` on Line 6 (avoiding `a` and `b`) before Line 10’s `UI` binds `z` to `c`, `Comm` precedes `Simp` on Line 8, and `Id` lawfully substitutes `b` for `c` to establish `Rab`. Together with the 18 propositional rules and `CP`/`IP`, these quantifier and identity safeguards render first-order natural deduction both sound and complete relative to standard Tarskian model semantics.

> **Examiner's Note:** Notice how Line 6 picks fresh `c` (avoiding `a` and `b` already present in Premises 2 and 3!) and Line 10 applies `UI` *after* `EI`. Explicitly highlighting these two points secures top-band marks.

### [5 Marks · 150–250w · Unit 3 · Basic] Define a Kripke interpretation `⟨W, R, ν⟩` in Graham Priest’s *An Introduction to Non-Classical Logic* (Chapter 2), state the semantic clauses for `□A` and `◇A`, and explain why neither `□A ⊃ A` nor `□A ⊃ ◇A` is valid in `K`.
*Source: Priest (2001), Ch. 2 · Key Terms: Kripke interpretation ⟨W, R, ν⟩, Accessibility relation R, Vacuous truth, Dead-end world, Basic modal logic K*

**Answer Outline:**
1. Define W (worlds), R (accessibility relation), and ν (world-indexed atomic valuation).
2. State exact truth clauses for □A and ◇A at world w.
3. Construct the single-world dead-end countermodel (W={w₀}, R=∅, ν_{w₀}(P)=0) refuting both `□P ⊃ P` and `□P ⊃ ◇P` in `K`.

**Model Answer:**

In Graham Priest’s *An Introduction to Non-Classical Logic* (Ch. 2), a `K`-interpretation is an ordered triple `I = ⟨W, R, ν⟩`, where `W` is a non-empty set of possible worlds, `R` is a binary accessibility relation on `W × W` (`wRw′` means world `w′` is accessible from `w`), and `ν` assigns a classical truth value `ν_w(p) ∈ {1, 0}` to each propositional variable `p` at each world `w ∈ W`. Boolean connectives behave truth-functionally at each fixed world `w`, while the modal operators quantify over `R`-accessible worlds:

- `ν_w(□A) = 1` iff for **every** `w′ ∈ W` such that `wRw′`, `ν_{w′}(A) = 1`.

- `ν_w(◇A) = 1` iff there exists **at least one** `w′ ∈ W` such that `wRw′` and `ν_{w′}(A) = 1`.

Because basic modal logic `K` places **no constraints** on `R`, a world `w₀` need not access itself (`w₀Rw₀` may fail) and may access *zero* worlds (`R = ∅`, a dead-end world). Consider the 1-world model `W = {w₀}`, `R = ∅`, `ν_{w₀}(P) = 0`. Since there is no `w′` with `w₀Rw′`, the universal quantifier *"for every `w′` accessible from `w₀`, `P` holds"* is **vacuously true** (`ν_{w₀}(□P) = 1`), whereas *"there exists `w′` accessible from `w₀`..."* is **vacuously false** (`ν_{w₀}(◇P) = 0`), and `ν_{w₀}(P) = 0`. Thus both `□P ⊃ P` (`T`) and `□P ⊃ ◇P` (`D`) evaluate to `1 ⊃ 0 = 0` at `w₀`, proving both invalid in `K`.

> **Examiner's Note:** Providing the minimal 1-world dead-end countermodel (`W={w₀}, R=∅, ν_{w₀}(P)=0`) cleanly refutes BOTH `T` and `D` simultaneously and shows mastery of vacuous universal quantification.

### [10 Marks · 400–600w · Unit 3 · Intermediate] Using Graham Priest’s modal semantic tableaux (Chapters 2–3), test: (a) `□(P ⊃ Q), □P ⊢ □Q` in `K`, and (b) `⊢ ◇□P ⊃ □P` first in `K`/`S4` and then in `S5`, extracting an explicit Kripke countermodel where the tableau remains open.
*Source: Priest (2001), Ch. 2–3 · Key Terms: World-indexed tableau (A, i), Accessibility lines (i r j), Fresh-world (◇) rule, Open branch countermodel, S5 equivalence relation*

**Answer Outline:**
1. State Priest’s tableau rules `(□)`, `(◇)`, `(¬□)`, and same-world closure.
2. Execute closed `K` tableau for (a) `□(P ⊃ Q), □P ⊢ □Q`.
3. Execute `K` tableau for (b) `◇□P ⊃ □P` showing it stays open, and read off the 3-world Kripke countermodel (checking it holds even in `T`/`S4`).
4. Show how `S5` symmetry + transitivity (`2 r 1`) closes the branch.

**Model Answer:**

In Priest’s modal tableau calculus (Ch. 2–3), lines pair formulas with world indices (`A, i` for true at `i`; `¬A, i` for false at `i`) and record accessibility links `i r j`. `(□)` instantiates `□A, i` to `A, j` whenever `i r j` exists on the branch; `(◇)` converts `◇A, i` into `i r j` and `A, j` for a **brand-new** world `j`; `(¬□)` converts `¬□A, i` into `◇¬A, i`. A branch closes iff `A, i` and `¬A, i` appear at the **same** world `i`.

**Test (a): `□(P ⊃ Q), □P ⊢ □Q` in `K`**

1. `□(P ⊃ Q), 0` [Premise 1]

2. `□P, 0` [Premise 2]

3. `¬□Q, 0` [Negated conclusion]

4. `◇¬Q, 0` [3, `(¬□)`]

5. `0 r 1` and `¬Q, 1` [4, `(◇)` — fresh world `1`]

6. `P ⊃ Q, 1` [1, 5, `(□)`]

7. `P, 1` [2, 5, `(□)`]

8. Branching on `P ⊃ Q, 1`: Left branch adds `¬P, 1` (closes immediately against `P, 1` on Line 7); Right branch adds `Q, 1` (closes immediately against `¬Q, 1` on Line 5).

Since every branch closes at world `1`, `□(P ⊃ Q), □P ⊢_K □Q` is **valid in `K`**.

**Test (b): `⊢ ◇□P ⊃ □P` in `K` vs. `S5`**

1. `¬(◇□P ⊃ □P), 0` [Negated target]

2. `◇□P, 0` and `¬□P, 0` [1, negated conditional]

3. `◇¬P, 0` [2, `(¬□)`]

4. `0 r 1` and `¬P, 1` [3, `(◇)` — fresh world `1`]

5. `0 r 2` and `□P, 2` [2, `(◇)` — must introduce **fresh** world `2`, distinct from `1`!]

**Verdict in `K` (and `T` / `S4`):** In `K`, no arrow leaves world `2` (`2 r ...` is absent), so `□P, 2` cannot trigger any closure against `¬P, 1`. The branch stays **open**! Reading off the Kripke countermodel directly from the open branch: `W = {w₀, w₁, w₂}`, `R = {(w₀, w₁), (w₀, w₂)}`, `ν_{w₁}(P) = 0` (assigning `ν_{w₂}(P) = 1` or `0`—even with reflexive loops `0 r 0, 1 r 1, 2 r 2` and `ν_{w₂}(P) = 1` for `T`/`S4`!). Let us verify: at `w₂`, `P = 1` (and `w₂` sees only itself in `T`/`S4`, or nothing in `K`), so `□P` holds at `w₂`; hence `◇□P` holds at `w₀` via `w₀ R w₂`. Yet `w₀ R w₁` and `ν_{w₁}(P) = 0`, so `□P` is false at `w₀`, falsifying `◇□P ⊃ □P` in `K`, `T`, and `S4`!

**Verdict in `S5` (`Kρστ`):** Under `S5` symmetry (`σ`) and transitivity (`τ`), `0 r 2` implies `2 r 0`, and `2 r 0` combined with `0 r 1` implies **`2 r 1`** (or directly in universal `S5`, `□P, 2` applies to every world `0, 1, 2`). Applying `(□)` to `□P, 2` along `2 r 1` adds `P, 1`, which closes immediately against `¬P, 1` on Line 4. Thus `◇□P ⊃ □P` (the contrapositive of Axiom `5`) is **valid in `S5`**.

> **Examiner's Note:** Explicitly note on Line 5 why `◇□P, 0` MUST introduce a *new* world `2` rather than reusing world `1`, and show how `S5` bridges `0 r 2` + `0 r 1` to `2 r 1` to close against `¬P, 1`.

### [20 Marks · 900–1200w · Unit 3 · Expert] Critically examine the hierarchy of Normal Modal Logics (`K, D, T, B, S4, S5`) in Graham Priest’s *An Introduction to Non-Classical Logic* (Chapters 2–3), detailing how accessibility constraints govern modal theorems and evaluating philosophical interpretations of possible worlds across non-alethic modalities and ontological debates (Lewisian Realism vs. Actualist Ersatzism).
*Source: Priest (2001), Ch. 2–3; Melia (2014), Modality · Key Terms: Kripke frame ⟨W, R⟩, Seriality (η / D), Reflexivity (ρ / T), Symmetry (σ / B), Transitivity (τ / 4), System S5 (equivalence relation), Alethic / Epistemic / Deontic modalities, Concrete Modal Realism vs. Ersatzism, Primitive modality circularity & Humphrey objection*

**Answer Outline:**
1. Introduce normal modal logic K (Distribution axiom + Necessitation) and frame-based extension methodology.
2. Systematically map all 5 frame properties (`η, ρ, σ, τ, Euclidean`) to axioms (`D, T, B, 4, 5`) and inclusion lattice (`K ⊂ D ⊂ T ⊂ B/S4 ⊂ S5`).
3. Evaluate non-alethic applications (Deontic drops T for D; Epistemic keeps T, disputes 4/5; Temporal asymmetries).
4. Synthesize the metaphysical debate over possible worlds: Lewis’s concrete modal realism vs. Plantinga/Adams/Stalnaker ersatzism vs. modal fictionalism.

**Model Answer:**

In *An Introduction to Non-Classical Logic* (2001, Chapters 2–3), Graham Priest demonstrates how possible-world semantics transforms modal philosophy from vague intuition into precise model theory. Rather than altering the meaning of classical truth-functional operators, normal modal logics evaluate `□` (*necessity*) and `◇` (*possibility*) over a **Kripke frame `⟨W, R⟩`**—a non-empty set of worlds `W` ordered by an accessibility relation `R`—where varying structural constraints on `R` systematically generate distinct modal systems.

**1. Base System `K` and Frame Correspondence Hierarchy:** **System `K`** imposes zero restrictions on `R`, validating only formulas true across *all* Kripke frames. It characterizes normality via **Distribution (`K`: `□(A ⊃ B) ⊃ (□A ⊃ □B)`)** and the **Necessitation Rule (`⊨ A ⇒ ⊨ □A`)**, while semantic tableaux test validity by pairing formulas with world indices (`A, i`) and accessibility arrows (`i r j`), spawning fresh worlds for `(◇)` and closing solely on same-world contradictions. Extending `K` by constraining `R` adds exact characteristic axioms and corresponding tableau closure rules (Priest Ch. 3):

- **Seriality (`η`: `∀w ∃w′ wRw′`) → System `D` (`Kη`)**: Ensuring every world accesses at least one world prevents vacuous necessity at dead-end worlds, validating **`D`: `□A ⊃ ◇A`**.

- **Reflexivity (`ρ`: `∀w wRw`) → System `T` (`Kρ`)**: Because every world accesses itself, necessity entails actuality, validating **`T`: `□A ⊃ A`** (and hence `D`, since `ρ` entails `η`).

- **Symmetry (`σ`: `∀w∀w′ (wRw′ ⊃ w′Rw)`) → System `B` (`Kρσ`)**: Adding symmetry to `T` means any reachable world can look back to the original world, validating Brouwer’s schema **`B`: `A ⊃ □◇A`**.

- **Transitivity (`τ`: `∀w∀w′∀w′′ ((wRw′ ∧ w′Rw′′) ⊃ wRw′′)`) → System `S4` (`Kρτ`)**: Adding transitivity to `T` collapses two-step reachability, validating **`4`: `□A ⊃ □□A`** (so necessity cannot be contingent).

- **Equivalence Relation (`ρ + σ + τ`, or `ρ + Euclidean`) → System `S5` (`Kρστ`)**: Combining reflexivity, symmetry, and transitivity (equivalently adding Euclidean condition `5`: `◇A ⊃ □◇A` to `T`) turns `R` into a universal partition across connected clusters, collapsing all iterated modalities down to a single modal operator (`◇□P ⊃ □P` holds in `S5` yet fails in `S4`).

Crucially, `S4` and `B` remain incomparable extensions of `T`. In a reflexive, transitive, non-symmetric frame (`w₀ R w₁` with `w₁` seeing only itself, `P = 1` at `w₀`, `P = 0` at `w₁`), `S4` falsifies `P ⊃ □◇P` (`B`). Conversely, in a reflexive, symmetric, non-transitive frame (`w₀ ↔ w₁ ↔ w₂` without `w₀ R w₂`, `P = 1` at `w₀, w₁` and `P = 0` at `w₂`), `B` falsifies `□P ⊃ □□P` (`4`). Only `S5` unifies both branches.

**2. Non-Alethic Interpretations: Why One Modal Logic Cannot Rule All Domains:** Priest emphasizes that no single axiom set suits every philosophical use of `□`. Under **alethic (metaphysical/logical) modality**, `T` holds automatically (what is logically necessary cannot be false) and `S5` is standard—though Hugh Chandler and Nathan Salmon challenged `S4` using material-origin Sorites arguments suggesting `w₀Rw₁Rw₂` need not preserve origin across chains (`B` without `S4`). By contrast, under **deontic logic** (`OA` = *"it is obligatory that `A`"*, `PA` = *"it is permitted that `A`"*), **Axiom `T` (`OA ⊃ A`) must be rejected** because human agents routinely violate moral duties! Instead, deontic logic drops back to **`KD` (`D`: `OA ⊃ PA`)**, demanding only seriality so morally ideal accessible worlds exist without requiring the actual world to be ideal. Under **epistemic logic** (`K_a A` = *"agent `a` knows `A`"*), factivity validates **`T` (`K_a A ⊃ A`)**, yet **`4` (`K_a A ⊃ K_a K_a A`, the KK-principle)** and **`5` (`~K_a A ⊃ K_a ~K_a A`, negative introspection)** trigger intense debate between internalists and externalists—while `K` itself already presupposes idealized logical omniscience. **Temporal logic** distinguishes future (`G`: *"always will be"*) and past (`H`: *"always was"*), breaking symmetry (`σ`) completely and separating deterministic linear time from branching futures.

**3. Metaphysical Interpretations of Possible Worlds:** Beyond domain applications lies the ontological question: *what are the elements of `W`?* Three principal frameworks compete (surveyed across Priest Ch. 2 and Melia 2014). First, **David Lewis’s Concrete Modal Realism** takes possible worlds literally as real, causally and spatiotemporally isolated concrete universes on a par with ours; `"actual"` functions purely as an indexical like `"here"` or `"now"`. Lewis’s bold payoff is **ideological reduction**: modality disappears completely into ordinary first-order quantification over concrete worlds (`◇P` simply means `∃w (P holds at w)`). Critics respond with the **"Incredulous Stare"** and Kripke’s **Humphrey Objection** (analyzing *"Humphrey could have won"* via a distinct *counterpart* winning in another universe changes the subject from Humphrey himself to someone else).

Second, **Actualist Ersatzism** (Robert Adams, Alvin Plantinga, Robert Stalnaker) preserves common-sense ontology—only *one* concrete universe exists—while constructing "worlds" out of abstract entities residing inside the actual world (maximal consistent sets of propositions, world-stories, or uninstantiated states of affairs). Yet Ersatzism pays a heavy ideological price: defining a world as *"maximally consistent"* presupposes **primitive modality** (what it means for propositions to be *jointly possible*), making Kripke semantics non-reductive! Third, **Modal Fictionalism** (Gideon Rosen) preserves actualism without committing to abstract worlds by treating modal discourse as true *"according to the useful fiction of concrete worlds"*, though fictionalism inherits tricky consistency worries when unpacking *"according to the fiction"* modally.

Ultimately, Priest’s Ch. 2–3 framework shows why modal logic is both mathematically unified and philosophically plural: Kripke frames clarify the exact deductive commitments of any modal concept—whether logical necessity, moral duty, epistemic certainty, or temporal order—forcing metaphysicians, ethicists, and epistemologists to state transparently which accessibility rules and ontological prices they are willing to pay.

> **Examiner's Note:** A premier 20-mark DU answer balances technical precision (exact symbols `η, ρ, σ, τ`, `S4` vs `B` incomparability, `D` in deontic logic) with philosophical evaluation (Lewis’s reduction vs. Humphrey/Incredulous Stare, Ersatzism’s primitive-modality circle).

### [5 Marks · 150–250w · Unit 4 · Basic] Explain H. P. Grice’s Cooperative Principle and its four categories of maxims (*"Logic and Conversation"*, pp. 26–37), illustrating with an example how **flouting** a maxim generates a conversational implicature.
*Source: Grice (1989), pp. 26–37 · Key Terms: Cooperative Principle, Quantity / Quality / Relation / Manner, Flouting, Conversational implicature, Grice (1989)*

**Answer Outline:**
1. State Grice’s Cooperative Principle accurately.
2. List all four Kantian maxim categories with their core sub-maxims.
3. Contrast covert violation with blatant flouting and walk through one canonical Gricean example (e.g., recommendation letter / tautology / petrol exchange).

**Model Answer:**

In *"Logic and Conversation"* (*Studies in the Way of Words*, 1989, pp. 26–37), H. P. Grice argues that rational conversation obeys a tacit norm—the **Cooperative Principle**: *"Make your conversational contribution such as is required, at the stage at which it occurs, by the accepted purpose or direction of the talk exchange in which you are engaged."* Four Kantian maxim categories unpack this principle:

1. **Quantity:** Be as informative as required (and no more informative than required).

2. **Quality:** Try to make your contribution true (say neither what you believe false nor what lacks adequate evidence).

3. **Relation:** Be relevant.

4. **Manner:** Be perspicuous (avoid obscurity and ambiguity; be brief and orderly).

Conversational implicatures arise both from straightforward adherence (*"I am out of petrol"* — *"There is a garage round the corner"*, implicating it is open) and from **flouting** a maxim—blatantly violating it on the literal surface so the hearer infers a cooperative non-literal point. For example, a philosophy reference saying only *"Mr. X’s command of English is excellent and his attendance has been regular"* blatantly flouts **Quantity** (giving far too little philosophical assessment). Assuming the referee remains cooperative yet truthful, the reader infers the **conversational implicature**: *"Mr. X is no good at philosophy."* Similarly, tautologies like *"War is war"* flout Quantity to highlight an unstated truism.

> **Examiner's Note:** Keep the contrast between **flouting** (overt, meant to be noticed) and **quiet violation** (deceptive lying) crisp, and name the exact maxim flouted in your example.

### [10 Marks · 400–600w · Unit 4 · Intermediate] Explain why standard first-order predicate logic struggles to formalize natural-language quantification such as *"Every bottle is empty"* and *"Most philosophers drink coffee"*, drawing on Borg and Lepore (2001) on **restricted quantification** and **generalized quantifiers**.
*Source: Borg & Lepore (2001), "Symbolic Logic and Natural Language" · Key Terms: Unrestricted unary quantifiers, Restricted quantification, Domain restriction, Generalized quantifiers, Non-first-orderizability of "most", Conservativity*

**Answer Outline:**
1. Contrast English binary NP-VP structure with FOL’s unary unrestricted syntax (`∀x (Fx ⊃ Gx)` vs `∃x (Fx · Gx)`).
2. Explain contextual domain restriction for ordinary quantifiers ("Every bottle is empty").
3. Prove why proportional determiners like `"most"` cannot be expressed in pure first-order logic.
4. Present binary generalized quantifiers `Q(A, B)` and the conservativity property.

**Model Answer:**

Standard first-order predicate logic (FOL) analyzes quantifiers using two **unary, domain-wide operators**—`∀x` (*for every object in the universe*) and `∃x` (*for at least one object in the universe*). As Emma Borg and Ernie Lepore explain in *"Symbolic Logic and Natural Language"* (2001), this regimentation creates three acute mismatches with natural-language quantification.

**1. Syntactic Asymmetry:** English groups determiners directly with common nouns as syntactic constituents (`[Every dog] [barks]`, `[Some dog] [barks]`). Yet standard FOL dissolves that constituent completely, switching connectives depending on the quantifier: universals demand a material conditional (`∀x (Dx ⊃ Bx)`), whereas existentials demand a conjunction (`∃x (Dx · Bx)`). Worse, vacuous cases make `∀x (Ux ⊃ Bx)` (*"Every unicorn barks"*) trivially true whenever zero unicorns exist, diverging from ordinary presuppositional intuitions.

**2. Contextual Domain Restriction:** Suppose someone opens a refrigerator and states *"Every bottle is empty."* Taken strictly as an unrestricted FOL quantifier ranging over the entire cosmos (`∀x (Bx ⊃ Ex)`), that claim would be blatantly false due to full bottles sitting in stores worldwide! Natural-language quantifiers therefore rely on **restricted quantification**—implicitly narrowing the evaluation domain (`[∀x : Bx · Rx] Ex`) to contextually relevant bottles (`R`). Scholars debate whether this restriction sits inside syntactic Logical Form as a hidden indexical variable (Stanley & Szabó) or arises pragmatically via Gricean free enrichment.

**3. Expressive Incompleteness and Generalized Quantifiers (`Most`):** Most decisively, pure FOL cannot even *translate* common natural-language determiners such as **`"Most"`**, `"More than half"`, or `"Finitely many"`. Consider *"Most philosophers drink coffee"*: neither `∀x (Px ⊃ Cx)` (too strong: requires 100%) nor `∃x (Px · Cx)` (too weak: satisfied by a single coffee-drinking philosopher) works, and standard metalogical theorems (Mostowski 1957; Barwise & Cooper 1981) prove that cardinality comparison `card(P ∩ C) > card(P − C)` is **provably inexpressible** by any finite first-order formula using `∀`, `∃`, and truth-functional connectives!

**The Solution — Binary Generalized Quantifiers:** Following Mostowski and Barwise & Cooper, Borg & Lepore model natural-language determiners uniformly as **binary generalized quantifiers `Q(A, B)`** relating two subsets of the domain: the **restrictor set `A`** (noun phrase) and the **nuclear scope `B`** (verb phrase). Thus `Every(A, B)` holds iff `A ⊆ B`; `Some(A, B)` holds iff `A ∩ B ≠ ∅`; `No(A, B)` holds iff `A ∩ B = ∅`; and `Most(A, B)` holds iff `card(A ∩ B) > card(A − B)`. Moreover, genuine determiners satisfy **conservativity** (`Q(A, B) ≡ Q(A, A ∩ B)`): evaluating *"Most philosophers drink coffee"* requires examining *only* philosophers (`A`), explaining both grammatical unity and natural cognitive efficiency.

> **Examiner's Note:** Be sure to mention ALL three issues from Borg & Lepore (unary vs binary syntax, contextual domain restriction, and non-first-orderizability of `"most"`), plus conservativity (`Q(A, B) ≡ Q(A, A ∩ B)`).

### [20 Marks · 900–1200w · Unit 4 · Expert] Critically evaluate the debate over **Names and Definite Descriptions** from Frege and Russell to Kripke (drawing on Borg & Lepore 2001 and Grice 1989): reconstruct Russell’s Theory of Descriptions with scope ambiguity, assess Strawson’s and Donnellan’s pragmatic critiques, and examine Kripke’s modal, semantic, and epistemic arguments for rigid designation.
*Source: Grice (1989), pp. 22–40; Borg & Lepore (2001) · Key Terms: Theory of Descriptions, Incomplete symbol, Primary vs. secondary occurrence, Presupposition (Strawson) / Referential-Attributive (Donnellan), Descriptivism, Rigid designator, Necessary a posteriori, Causal-historical chain*

**Answer Outline:**
1. Frame the core problem: why names and definite descriptions look deceptively similar in subject-predicate grammar ("Scott is human" vs. "The author of Waverley is human").
2. Present Russell’s tripartite quantificational analysis (`∃x (Fx · ∀y(Fy ⊃ y=x) · Gx)`), solving empty terms, negative existentials, identity puzzles, and primary/secondary negation scope.
3. Evaluate Strawson’s presupposition failure and Donnellan’s referential vs. attributive distinction (showing Gricean pragmatic counter-replies).
4. Reconstruct Kripke’s three arguments against Frege-Russell Descriptivism (Modal rigidity, Semantic Gödel–Schmidt, Epistemic Hesperus–Phosphorus) and assess rigidified-description replies.

**Model Answer:**

In surface English grammar, proper names (*"Scott"*, *"Aristotle"*) and definite descriptions (*"the author of Waverley"*, *"the present King of France"*) occupy identical subject slots. A central triumph of twentieth-century philosophical logic—surveyed by Emma Borg and Ernie Lepore in *"Symbolic Logic and Natural Language"* (2001)—lies in exposing their radically different logical structures.

**1. Russell’s Theory of Definite Descriptions (1905):** Before Russell, naive reference theories treated definite descriptions as singular names denoting objects—creating three severe paradoxes: (a) **Empty Descriptions**: if *"the present King of France"* has no referent, why is *"The present King of France is bald"* meaningful, and must we invoke Meinong’s bloated ontology of subsistent non-existent kings? (b) **Negative Existentials**: saying *"The round square does not exist"* seems either meaningless or self-contradictory if `"the round square"` must refer in order to be denied existence; (c) **Substitutivity in Belief Contexts**: George IV wished to know whether Scott was the author of *Waverley*, yet he surely was not asking whether Scott was Scott! 

Russell solved all three puzzles by declaring definite descriptions **incomplete symbols** having no independent meaning in isolation, disappearing entirely when unpacked into quantifiers and identity: *"The `F` is `G`"* translates as **`∃x (Fx · ∀y (Fy ⊃ y = x) · Gx)`**—asserting (1) existence (`∃x Fx`), (2) uniqueness (`∀y (Fy ⊃ y = x)`), and (3) predication (`Gx`). Because there is no King of France, *"The present King of France is bald"* is meaningful yet straightforwardly **false** (no Meinongian objects needed!), and *"The round square does not exist"* becomes the true negated existential `~∃x (Rx · ∀y (Ry ⊃ y = x))`.

Crucially, Russell resolves apparent failures of the Law of Excluded Middle via **scope ambiguity** between **primary occurrence** (wide scope) and **secondary occurrence** (narrow scope). *"The present King of France is not bald"* splits into: (i) **Primary**: `∃x (Kx · ∀y (Ky ⊃ y = x) · ~Bx)` — **FALSE** (asserting there exists a non-bald king); and (ii) **Secondary**: `~∃x (Kx · ∀y (Ky ⊃ y = x) · Bx)` — **TRUE** (denying there exists a bald king). Likewise, George IV’s curiosity takes secondary scope outside his knowledge puzzle, dissolving trivial identity.

**2. Pragmatic Critiques — Strawson, Donnellan, and the Gricean Defense:** Two major objections challenge Russell’s purely semantic account. First, **P. F. Strawson ("On Referring", 1950)** charged Russell with confusing *sentences* with *uses of sentences*: when someone utters *"The King of France is wise"*, existence is **presupposed**, not asserted—yielding a **truth-value gap** (neither true nor false) when no king exists. Second, **Keith Donnellan (1966)** separated **attributive uses** (*"Smith’s murderer is insane"*—referring to whoever fits the description) from **referential uses** (*"The man drinking a martini is happy"*—successfully picking out a specific guest at a party even if his glass holds plain water!). Pro-Russellians (including Kripke and Gricean defenders) reply via Grice’s **semantics/pragmatics divide** and **Modified Occam’s Razor** (Unit 4.1): semantically, the proposition strictly *expressed* by `"The man drinking a martini is happy"` remains Russellian and false if the glass holds water, while the speaker successfully *speaker-refers* and **conversationally implicates** a true singular proposition about that guest via Quantity and Relation!

**3. Descriptivism About Proper Names and Kripke’s Refutation:** While Russell eliminated definite descriptions into quantifiers, both Frege and Russell treated ordinary proper names (*"Aristotle"*, *"Hesperus"*) as **disguised definite descriptions** (leaving only bare demonstratives `"this"`/`"that"` as logically proper names, while John Searle softened the view into *cluster descriptivism* requiring only a weighted disjunction of descriptions). In *Naming and Necessity* (examined in Borg & Lepore 2001), **Saul Kripke** demolished both single-description and cluster descriptivism via three decisive arguments:

- **The Modal Argument (Rigid Designation):** If `"Aristotle"` meant `"the teacher of Alexander the Great"` (or even a cluster like *"the Stagira-born philosopher who taught Alexander and wrote Metaphysics"*), then `"Aristotle might not have taught Alexander"` would turn an empirical contingency into a contradiction against `"Aristotle might not have been Aristotle"`. Proper names are **rigid designators**: they pick out the *exact same individual* across every counterfactual possible world in which that individual exists (without thereby claiming Aristotle exists necessarily). Ordinary contingent descriptions are **non-rigid** (someone else could have taught Alexander).

- **The Semantic Argument (Ignorance and Error):** Speakers successfully refer to `"Feynman"` knowing no unique description separating Feynman from Gell-Mann (*ignorance*), and refer to `"Gödel"` even if every speaker believes *"Gödel proved the incompleteness of arithmetic"* when a man named Schmidt actually wrote the proof and Gödel stole it (*error*): `"Gödel"` still refers to Gödel, never Schmidt! Reference passes through a **causal-historical chain** rooted in an initial naming baptism, not descriptive satisfaction.

- **The Epistemic Argument (Necessary *a posteriori*):** Under rigid designation, if `a = b` holds actually, then `□(a = b)` holds necessarily (since `∀x □(x = x)` plus Indiscernibility of Identicals transfers across rigid names). Thus `"Hesperus is Phosphorus"` is **metaphysically necessary** yet **empirically *a posteriori***, overturning descriptivist assumptions that necessity aligns with *a priority*.

**4. Descriptivist Counter-Moves and Verdict:** Sophisticated descriptivists attempt **rigidified descriptions** (*"the actual teacher of Alexander"*), locking reference across counterfactual worlds to whoever actually holds the title, or **causal descriptivism** (identifying `"N"` with `"the person standing at the origin of our causal chain for `N`"`). Yet Borg & Lepore note that rigidified descriptions still collapse before the **Gödel–Schmidt** semantic test (in the *actual* world, Schmidt satisfies *"the actual prover"*, yet our name `"Gödel"` still names Gödel!), while causal descriptivism tacitly presupposes Kripke’s causal theory rather than replacing it. Together, Grice’s pragmatics, generalized quantifiers, Russell’s logical paraphrase, and Kripke’s direct reference show that formal logic illuminates natural language not by replacing it blindly, but by teasing apart semantic truth conditions, quantifier domains, conversational implicatures, and causal reference.

> **Examiner's Note:** This flagship essay weaves together ALL three Unit 4 topics cleanly: Russell’s quantificational elimination + scope ambiguity, Gricean pragmatics defending Russell against Strawson/Donnellan, and Kripke’s rigid-designation refutation of descriptivism (with the `"actual F"` rebuttal).
