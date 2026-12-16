# GE 11: AI Ethics
**DU M.A. Philosophy · Semester 4** · *Guide Words: MORAL STATUS — ALGORITHMIC ETHICS — DESIGN JUSTICE*

---

## 1. Orientation: What Is This Philosophy?

### In Simple English (Before Any Jargon)

Every time a map reroutes your commute, an algorithm filters a job application, or an app nudges you to keep scrolling, hidden software is making choices that touch human lives. AI Ethics asks how we should design, judge, and govern these systems so they serve human dignity rather than quietly undermining it. First, you demystify what machine learning actually does—separating hype from reality—and ask whether AI could ever deserve moral standing. Next, you examine why polished corporate AI ethics codes often fail in practice. You then compare two hands-on design philosophies—Value Sensitive Design and Design Justice—before investigating dark patterns, biased datasets, and self-driving car responsibility.

**AI Ethics (`DU GE 11`, 4 Credits, New in NEP 2025–26)** investigates the philosophical, normative, socio-technical, and phenomenological questions emerging at the **Society–Institutions–Human–Environment–Mind–Machine interface**. Rather than treating Artificial Intelligence merely as neutral engineering or science-fiction speculation, this course systematically bridges technical reality (`Big Data, Machine Learning, Deep Learning`) with philosophical inquiry: *What counts as “intelligence” in AI? Can artificial systems hold moral status? Why do abstract ethics codes frequently fail to govern real algorithms? How do Value Sensitive Design and intersectional Design Justice reshape power? And what happens to human autonomy, justice, and lived experience when dark patterns, predictive policing models, autonomous vehicles, and biased facial classifiers mediate everyday life?*

### Why It Matters
Everyday life is increasingly sorted, nudged, and judged by automated systems—yet ethical failures rarely stem from “evil killer robots.” As **Meredith Broussard (2018)** warns, **technochauvinism** tempts institutions to hand complex social decisions to statistical pattern-finders that misunderstand the world. **Thilo Hagendorff (2020)** shows how corporate AI guidelines easily decay into toothless **“ethics washing”** unless anchored in institutional accountability and virtue-ethical dispositions. Meanwhile, **Cathy O’Neil (2016)** demonstrates how opaque predictive risk models trap marginalized communities in punitive feedback loops, **Gray & Mildner (2023)** classify deceptive **dark patterns** eroding user autonomy, and **Buolamwini & Gebru (2018)** expose stark intersectional error disparities in commercial facial analysis. Mastering GE 11 equips students to move beyond vague moral slogans toward rigorous conceptual, structural, and design-level critique.

### How the 4 Units Connect
**Unit 1 (*Artificial Intelligence and Its Moral Status*)** establishes conceptual and technical foundations—mapping the philosophy of AI (**Müller 2025**), demystifying Big Data, Machine Learning, and Deep Learning against *technochauvinism* (**Broussard 2018**), and comparing intrinsic properties-based vs. relational STS theories of AI moral status (**Redaelli 2023**). **Unit 2 (*Normative and Meta-Normative Dimensions of AI Ethics*)** moves from ontology to governance—analyzing what it takes to build an effective code of AI ethics (**Boddington 2017**), reframing algorithms as socio-technical assemblages across convening, observation, probability, and timeliness (**Ananny 2016**), and conducting a meta-ethical audit of principle-heavy AI guidelines (**Hagendorff 2020**). **Unit 3 (*Approaches to Responsible AI*)** shifts from critique to constructive design frameworks—contrasting **Friedman, Kahn & Borning’s (2002)** tripartite *Value Sensitive Design (`VSD`)* with **Costanza-Chock’s (2018)** intersectional feminist *Design Justice*. **Unit 4 (*Human-Machine Interface: Designing Systems for Human Flourishing*)** tests all prior tools on lived human-machine interfaces—deceptive *dark patterns* (**Gray & Mildner 2023**), big-data criminal-justice feedback loops (**O’Neil 2016, Ch. 5**), the moral phenomenology of riding in self-driving cars (**Coeckelbergh 2016**), and intersectional algorithmic auditing in *Gender Shades* (**Buolamwini & Gebru 2018**).

### Basic-to-Expert Progression Ladder

| Tier | Core Focus | Competency Target | Diagnostic Check |
|---|---|---|---|
| **Basic** | Technical Demystification, Core Ethical Vocabulary & Interface Harms | Distinguish **Narrow vs. General AI** (`Müller 2025`), explain why **Machine Learning** relies on statistical correlation over training data rather than human comprehension (`Broussard 2018`), identify basic elements of an **AI code of ethics** (`Boddington 2017`), and recognize **dark patterns** (`Gray & Mildner 2023`) and **Weapons of Math Destruction** (`O’Neil 2016`). | Why does **Meredith Broussard (2018)** insist that calling Machine Learning “intelligence” often masks ordinary mathematical optimization under the myth of **technochauvinism**? |
| **Intermediate** | Socio-Technical Frameworks (`Ananny, VSD, Design Justice`) & Intersectional Audits | Apply **Ananny’s (2016)** four dimensions of algorithmic ethics (`convening, observation, probability, timeliness`), run **Friedman, Kahn & Borning’s (2002)** tripartite **Value Sensitive Design** methodology (`conceptual, empirical, technical`), trace **Costanza-Chock’s (2018)** critique of universalism via the **Matrix of Domination**, and explain **Buolamwini & Gebru’s (2018)** *Gender Shades* intersectional disparity findings. | How do **single-axis fairness audits** (`evaluating race alone or gender alone`) fail to detect the exact accuracy gap exposed by **Buolamwini & Gebru (2018)**? |
| **Advanced** | Relational Moral Status, Meta-Ethical Guideline Audits & Moral Phenomenology | Evaluate **Redaelli’s (2023)** STS contrast between **properties-based** and **relational/enactive** accounts of AI moral status, reconstruct **Hagendorff’s (2020)** meta-ethical critique of principle-only AI guidelines (`virtue ethics vs. deontological checklists`), and analyze **Coeckelbergh’s (2016)** shift from abstract autonomous-car trolley liability to **moral phenomenology**. | Why does **Coeckelbergh (2016)** argue that asking *“Who is legally liable in a crash?”* leaves out essential moral dimensions of **using** a self-driving car? |
| **Expert** | Structural Power, Transdisciplinary Ontology & Synthesis Across Units 1–4 | Critically adjudicate tensions between **Value Sensitive Design’s stakeholder balance** and **Design Justice’s explicit alignment with marginalized communities**, integrate **Gray & Mildner’s (2023)** transdisciplinary dark-pattern ontology with legal/HCI regulation, and synthesize **Vallor’s (2016, 2024)** technomoral virtues with **Hagendorff (2020)** and **Redaelli (2023)** without collapsing technical, normative, and political levels. | When an algorithm passes formal statistical fairness checks yet perpetuates structural inequality (`O’Neil 2016; Costanza-Chock 2018`), which meta-normative blind spot diagnosed by **Hagendorff (2020)** and **Ananny (2016)** explains the failure? |

---

## 2. Unit-Wise 5-Layer Concepts, Arguments & Lexicon

### Unit 1: Artificial Intelligence and Its Moral Status: What AI Does, How It Works, and Why It Matters Ethically

#### Start Here — In Simple English (Basics)
News headlines swing wildly between calling AI a magic mind and calling it a looming apocalypse. Before we can judge AI ethically, we have to see clearly what it is and what it is not. This unit strips away science-fiction myths. You explore how Vincent Müller maps the philosophical questions behind AI, how Meredith Broussard exposes the limits of machine learning in messy real-world settings, and how Riccardo Redaelli asks when—if ever—a machine might deserve moral consideration of its own.

Introduces the philosophy of Artificial Intelligence (`Müller 2025`), demystifies Big Data, Machine Learning, and Deep Learning against **technochauvinism** (`Broussard 2018, pp. 87–121`), and compares paradigmatic Science and Technology Studies (`STS`) approaches to the **moral status of AI** (`Redaelli 2023`).

#### Essential Readings — Simple-to-Deep Takeaways

- **Vincent C. Müller (2025), Philosophy of AI: A Structured Overview**
  - *In Simple English:* Müller gives you a clear roadmap of the whole field: what counts as intelligence, how modern statistical AI differs from older rule-based programs, and why ethical questions like privacy, fairness, and accountability matter right now—not just in distant sci-fi futures.
  - *Deeper Philosophical Point:* Müller distinguishes symbolic (GOFAI) and sub-symbolic/connectionist paradigms while clarifying the conceptual gap between narrow task optimization and general agency. He situates AI ethics across immediate socio-technical harms, opacity, and long-term questions of machine autonomy and moral patiency.
- **Meredith Broussard (2018), Machine Learning: The DL on ML**
  - *In Simple English:* Broussard warns against technochauvinism—the mistaken belief that software is always smarter or fairer than humans. Using real examples like crash-test simulations and predictive software, she shows that machine learning is basically pattern-spotting math on past data, which breaks down whenever the world changes or turns messy.
  - *Deeper Philosophical Point:* Demystifying supervised learning and regression mechanics, Broussard argues that computational reductionism confuses mathematical tractability with social understanding. When training data encode historical prejudice or omit context, automated systems scale systemic error under an aura of quantitative objectivity.
- **Riccardo Redaelli (2023), Different Approaches to the Moral Status of AI**
  - *In Simple English:* Should we treat a smart robot like a toaster, a pet, or a person? Redaelli compares two ways of answering: one checks whether the machine has inner traits like feelings or reason, while the other looks at the real-world relationships people already form with robots and care devices.
  - *Deeper Philosophical Point:* Redaelli contrasts properties-based moral status frameworks (grounded in sentience, agency, or consciousness) with relational Science and Technology Studies (STS) approaches (Gunkel, Coeckelbergh). While properties-based criteria face the problem of other minds, relational accounts highlight social situatedness yet risk anthropocentric projection.

#### Vincent C. Müller (2025): Philosophy of AI — Defining “Intelligence”, Paradigms & Ethical Stakes `[Basic]`
*Primary Source:* Vincent C. Müller (2025), “Philosophy of AI: A structured overview”, A Companion to Applied Philosophy of AI, pp. 14–30

- **Layer 1 — What Is It?** In *“Philosophy of AI: A Structured Overview”* (`2025, pp. 14–30`), **Vincent C. Müller** maps the philosophical terrain surrounding Artificial Intelligence: clarifying what “intelligence” means across **narrow (`domain-specific`)** vs. **general (`AGI`)** capabilities, contrasting **symbolic (`GOFAI`: rule-based logic)** and **sub-symbolic (`neural networks / statistical machine learning`)** paradigms, and linking technical architecture directly to philosophical puzzles of mind, agency, responsibility, and ethics.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of the word **“flying”**: birds flap biological wings, whereas passenger jets rely on fixed airfoils and jet turbines. Both achieve flight, yet mistaking an airplane’s turbine for living muscle creates conceptual chaos! Similarly, **Müller (2025)** warns against equivocating on **“intelligence”**: when a chess engine or large statistical model achieves superhuman output inside a bounded task, observers falsely project human consciousness, intention, or moral autonomy onto mathematical software—either exaggerating existential sci-fi fears or ignoring concrete accountability gaps right now.
- **Layer 3 — Deep Operational Mechanism:** Follow **Müller’s (`2025`) structured philosophical map** across three axes:
**(1) Clarifying the Concept of AI:** AI designates computational artifacts engineered to perform tasks that ordinarily require cognitive competence—splitting between **Weak/Narrow AI** (`performing specific statistical or rule-governed tasks`) and **Strong/General AI** (`hypothetical systems matching broad human cognitive flexibility and/or phenomenal mind`).
**(2) Architectural Shift:** Classical **Symbolic AI** manipulates explicit human-readable symbols and deductive rules (`Bringsjord & Arkoudas 2007`), whereas contemporary **Machine Learning / Connectionism** extracts weighted statistical patterns across vast training data—making systems powerful yet **opaque (`black-box`)**.
**(3) From Philosophy of Mind to Ethics:** Because sub-symbolic systems act autonomously in high-stakes environments *without* human-like understanding or moral feelings, ethical theory must confront **agency without consciousness, explanation without transparency, and harm without malicious intent**.
- **Layer 4 — Dialectical Objections & Replies:** Techno-optimists and strong-AI functionalists object that if a system passes behavioral benchmarks across diverse domains, withholding the label “intelligence” or “mind” reflects mere biological chauvinism (**carbon chauvinism**). **Müller** and classical critics (`echoing Searle’s Chinese Room and Carter 2007`) reply that **syntactic pattern manipulation or probabilistic prediction does not automatically yield semantic understanding or phenomenal consciousness (`qualia`)**—meaning behavioral mimicry alone cannot settle either philosophy of mind or moral accountability.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Exam Precision (`Müller 2025`):** Never treat “AI Ethics” and “Philosophy of AI” as identical! **Philosophy of AI** encompasses *metaphysics/philosophy of mind* (`can machines think?`), *epistemology* (`how do black-box models justify outputs?`), and *ethics/social philosophy* (`privacy, bias, opacity, agency, moral status`). Keep **functional performance (`what AI does`)** sharply distinct from **intrinsic mental states (`whether it understands or feels`)**.
- **Recall Anchor:** **Müller (2025):** Narrow vs. General AI; Symbolic (`rules`) vs. Sub-Symbolic (`statistical weights`); behavioral competence ≠ conscious understanding.

#### Meredith Broussard (2018): Machine Learning, Big Data & Anti-Technochauvinism `[Intermediate]`
*Primary Source:* Meredith Broussard (2018), “Machine Learning: The DL on ML” in Artificial Unintelligence, pp. 87–121 (MIT Press)

- **Layer 1 — What Is It?** In *“Machine Learning: The DL on ML”* (`Artificial Unintelligence, 2018, pp. 87–121`), computer scientist and journalist **Meredith Broussard** demystifies **Big Data, Machine Learning (`ML`), and Deep Learning (`DL`)**: showing that ML is not sentient reasoning, but **applied mathematical optimization** that searches historical datasets for statistical correlations to predict labels on new inputs—and coining **technochauvinism** for the false faith that computational solutions are inherently superior to human judgment.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Imagine trying to predict which passengers survive a shipwreck solely by crunching past ticket records (`Broussard’s famous Titanic classroom ML example`): the software finds mathematical correlations between survival and attributes like fare, cabin class, sex, and age. Does the model “understand” freezing ocean water, lifeboat priority, or human tragedy? **Not at all!** It fits curves to numbers. When governments or corporations mistake statistical curve-fitting for objective wisdom (`technochauvinism`), historical inequalities buried inside training data get laundered into automated decisions.
- **Layer 3 — Deep Operational Mechanism:** Trace **Broussard’s (`2018, pp. 87–121`) technical-ethical breakdown**:
**(1) Training vs. Testing (`Generalization`):** An ML system receives a **training dataset** with labeled examples (`or unlabeled clusters in unsupervised learning`), tunes internal parameters (`weights`) to minimize error against an objective function, and is evaluated on held-out **test data**.
**(2) Deep Learning (`Multi-Layer Neural Networks`):** Layers of weighted mathematical nodes transform raw inputs (`pixels, text tokens`) into hierarchical statistical representations—yielding impressive pattern recognition in speech or vision at the cost of human interpretability.
**(3) Structural Limits of ML:** Computers only operate inside formalizable math (`zeros, ones, probabilities`). Consequently: *(a)* **Data reflects past human bias**, not neutral ground truth; *(b)* **Out-of-distribution (`novel`) real-world contexts** break statistical generalizations; *(c)* **Hard social questions** (`justice, care, democratic deliberation`) resist mathematical reduction.
- **Layer 4 — Dialectical Objections & Replies:** Data-science advocates argue that larger datasets (**Big Data**) and deeper neural architectures overcome human cognitive bias and noise (`“let the data speak!”`), outperforming fallible individual experts. **Broussard (2018)** counters that **more data cannot fix skewed measurement, missing social context, or unjust institutional premises**: scaling biased historical records simply scales historical bias faster while hiding human responsibility behind mathematical jargon.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Common Exam Trap:** Do *not* confuse **Broussard’s critique of technochauvinism** with anti-technology Luddism! Broussard writes *as a software developer* who celebrates computers at tasks suited to formal computation (`arithmetic, data retrieval, pattern detection`), while insisting **human-centered social decisions require domain expertise, qualitative context, and democratic accountability rather than blind computational deferral**.
- **Recall Anchor:** **Broussard (2018):** ML = mathematical pattern-finding over historical data (`training → weights → prediction`), NOT understanding; reject **technochauvinism**.

#### Riccardo Redaelli (2023): Moral Status of AI — Properties-Based vs. Relational STS Approaches `[Advanced]`
*Primary Source:* Riccardo Redaelli (2023), “Different approaches to the moral status of AI: a comparative analysis of paradigmatic trends in Science and Technology Studies”, Discover Artificial Intelligence, 3(1), 25

- **Layer 1 — What Is It?** In *“Different Approaches to the Moral Status of AI: A Comparative Analysis of Paradigmatic Trends in Science and Technology Studies”* (`Discover Artificial Intelligence, 2023`), **Riccardo Redaelli** analyzes the fierce debate over whether AI systems can hold **moral status** (`moral agency or moral patiency`). He contrasts the classical **properties-based paradigm** (`grounding moral status in intrinsic traits like consciousness, sentience, or rationality`) with **relational and socio-technical STS paradigms** (`treating moral status as emergent from human–machine interactions, social practices, and ecological/technological mediation`).
- **Layer 2 — Why It Matters & Intuitive Analogy:** Ask: *Why do we hesitate to smash a companion robot dog—or treat an AI care assistant respectfully?* Under the **properties-based view**, you first crack open the robot’s skull to check a checklist: *Does it feel pain? Is it conscious?* Since silicon lacks sentience, the checklist returns **zero**—case closed! Under the **relational STS view** (`associated with thinkers like David Gunkel and Mark Coeckelbergh analyzed by Redaelli`), moral standing is not solely a hidden inner property inside the machine; it is forged **between** actors in lived social encounters, because how we treat lifelike artifacts shapes **our own moral habits, social trust, and relational world**.
- **Layer 3 — Deep Operational Mechanism:** Analyze **Redaelli’s (`2023`) comparative STS typology**:
**(1) Moral Agency vs. Moral Patiency:** A **moral agent** can act rightly/wrongly and bear moral responsibility; a **moral patient** deserves moral consideration (`having interests or standing not to be mistreated`). Traditional ethics ties both strictly to human-like internal capacities.
**(2) Properties-Based Paradigm & Its Epistemic Barrier:** Grounding moral status in intrinsic **consciousness, intentionality, or sentience** faces the classic **Problem of Other Minds** (`we cannot directly inspect internal qualia`) and risks **anthropocentrism** (`measuring every entity against human mental templates`).
**(3) Relational / Enactive STS Trends:** Shifting focus from *isolated entities* to **hybrid socio-technical networks** (`Latour/STS mediation, Gunkel’s relational turn, Coeckelbergh’s social-relational phenomenology`), moral status becomes an **attributed, performative, and context-sensitive** status—never identical to full human personhood, yet ethically significant whenever machines mediate care, labor, or social bonds.
- **Layer 4 — Dialectical Objections & Replies:** Critics of relational approaches (`such as Joanna Bryson or strict sentience theorists`) warn of a dangerous **moral hazard**: granting even partial “relational moral patiency” to unfeeling machines risks **humanizing corporate software**, diverting finite empathy away from sentient humans and animals, and allowing manufacturers to **dodge legal accountability** by pretending the AI is a moral partner. **Redaelli (2023)** clarifies that recognizing socio-technical relationality need not equate AI with suffering persons—rather, STS maps *why* purely intrinsic metaphysics fails to capture real human–AI moral entanglements.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Critical Distinction (`Moral Status ≠ Moral Agency`):** Always separate **Full Moral Agency (`bearing blame/duty`)** from **Moral Patiency (`receiving moral consideration`)** and from **Indirect Human Duties (`Kant-style: mistreating lifelike robots degrades human character even if robots feel nothing`)**! Relational STS views do not claim silicon *feels* pain; they challenge the **methodological individualism** that reduces ethics exclusively to intrinsic inner properties.
- **Recall Anchor:** **Redaelli (2023):** **Properties-based** (`intrinsic consciousness/sentience → anthropocentric & other-minds trap`) vs. **Relational STS** (`moral status co-constituted in human–AI social relations`).

#### Argument Reconstructions (Unit 1)

##### Broussard’s Anti-Technochauvinism Argument Against Automating Social Judgment (*Meredith Broussard*, Broussard (2018), “Machine Learning: The DL on ML” in Artificial Unintelligence, pp. 87–121)
1. Machine Learning and Deep Learning algorithms operate strictly by finding mathematical correlations within historical training datasets to optimize formal prediction metrics.
2. Statistical curve-fitting lacks semantic comprehension, causal understanding of social context, and normative moral judgment.
3. Historical datasets routinely encode past social inequalities, incomplete measurements, and institutional biases.
4. Technochauvinism treats computational automation as inherently superior to human judgment even in open-ended civic, legal, and moral domains.
- **Bridge Inference:** Systemic Substitution Rule: Delegating normative social decisions to systems lacking semantic comprehension and trained on unequal historical data converts past injustice into automated authority.
- **Conclusion (⊢):** Therefore, Machine Learning cannot replace human normative judgment in complex social domains, and responsible AI requires rejecting technochauvinism in favor of human-centered limits on automation.
- **Classic Objection:** Human decision-makers are also biased, inconsistent, and fatigued; well-calibrated statistical models can achieve higher average predictive accuracy across large populations than unaided human intuition.
- **Counter-Reply:** Broussard grants that computers excel at narrow calculation and pattern retrieval, but statistical accuracy on biased proxies is not justice; tools should assist transparent human accountability rather than usurp normative decisions.

##### Redaelli’s Relational STS Critique of Purely Properties-Based Moral Status (*Riccardo Redaelli*, Redaelli (2023), Discover Artificial Intelligence, 3(1), 25)
1. The classical properties-based paradigm grants moral status strictly on the basis of verified intrinsic capacities such as phenomenal consciousness, sentience, or autonomous rationality.
2. Intrinsic mental capacities of artificial systems are epistemically inaccessible from outside (`problem of other minds`) and remain tethered to anthropocentric benchmarks.
3. In actual socio-technical practices (`STS`), AI systems function as active mediators that reshape human trust, care relations, and moral attribution independently of verified inner qualia.
- **Bridge Inference:** Relational Mediation Principle: Where moral attribution and ethical stakes arise irreducibly through socio-technical interaction, an adequate theory of AI moral status cannot rely solely on unobservable intrinsic properties.
- **Conclusion (⊢):** Therefore, STS relational and socio-technical frameworks provide essential analytical resources beyond intrinsic properties-based checklists for evaluating the moral standing of AI in human society.
- **Classic Objection:** If moral status depends on how humans relate to machines rather than whether machines can suffer or value their lives, then clever deceptive interfaces (`anthropomorphic robots`) could manufacture unearned moral rights at the expense of real sentient beings.
- **Counter-Reply:** Relational STS does not grant machines rights identical to sentient persons; rather, it diagnoses how relational engagement generates real ethical responsibilities for designers and users—precisely explaining why deceptive anthropomorphism must be regulated.

#### Technical Lexicon (Unit 1)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Technochauvinism (English Neologism (coined by Meredith Broussard))** | Critical Computing & AI Ethics | Bias favoring technological or computational fixes over human judgment | The ideological assumption that computational solutions, algorithms, and quantitative data are inherently more objective, fair, and superior to human, qualitative, or institutional decision-making. | Broussard (2018), Artificial Unintelligence, pp. 87–121 |
| **Machine Learning vs. Deep Learning (Computational / Statistical Paradigms)** | Philosophy of AI & Computer Science | Data-driven pattern induction (`ML`) and multi-layered neural architectures (`DL`) | Machine Learning infers statistical models from training data rather than explicit rule programming; Deep Learning stacks multiple layers of weighted artificial neural nodes to extract hierarchical representations from massive datasets (`Big Data`), sacrificing human interpretability. | Müller (2025, pp. 14–30); Broussard (2018, pp. 87–121) |
| **Narrow AI vs. General AI (Weak AI vs. Strong AI / AGI)** | Philosophy of AI | Task-bounded competence vs. cross-domain cognitive generality | Narrow AI excels within strictly bounded problem spaces (`image classification, game playing`) without general comprehension; Artificial General Intelligence (`AGI`) denotes hypothetical systems matching or exceeding broad, flexible human-level cognition across domains. | Müller (2025, pp. 14–30) |
| **Moral Status (Agency vs. Patiency) (Normative & STS Categories)** | Applied Ethics & Science and Technology Studies (`STS`) | Standing to owe moral duties (`agency`) or receive moral consideration (`patiency`) | Moral agency entails capacity for morally accountable action; moral patiency entails deserving ethical regard or protection from mistreatment. STS contrasts intrinsic properties-based criteria with relational attribution in human–machine networks. | Redaelli (2023), Discover Artificial Intelligence, 3(1), 25 |

### Unit 2: Normative and Meta-Normative Dimensions of AI Ethics

#### Start Here — In Simple English (Basics)
Tech companies love publishing glossy AI ethics pledges promising fairness, transparency, and safety. Yet harmful algorithms keep shipping anyway. Why is there such a gap between nice-sounding rules and real-world behavior? This unit examines the deeper moral logic of AI rules. Paula Boddington explains what a serious AI code requires, Mike Ananny asks how we hold shifting algorithms accountable when nobody sees the whole system at once, and Thilo Hagendorff diagnoses ethics washing—when checklists replace genuine moral courage.

Examines how abstract moral ideals translate into governance through **Paula Boddington’s (2017)** analysis of AI codes of ethics, **Mike Ananny’s (2016)** socio-technical ethics of algorithms (`convening, observation, probability, timeliness`), and **Thilo Hagendorff’s (2020)** meta-ethical evaluation of AI guidelines.

#### Essential Readings — Simple-to-Deep Takeaways

- **Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence**
  - *In Simple English:* Writing an ethics code for AI is much harder than writing one for doctors or lawyers, because AI crosses borders, updates fast, and lacks a single shared profession. Boddington asks who should write these rules, how to handle trade-offs, and how to make principles stick in real engineering teams.
  - *Deeper Philosophical Point:* Boddington analyzes the meta-normative architecture of professional codes—distinguishing aspirational values from enforceable rules. She highlights structural challenges unique to AI: distributed responsibility, rapid capability shifts, and the difficulty of translating vague principles like transparency into operational engineering constraints.
- **Mike Ananny (2016), Toward an Ethics of Algorithms**
  - *In Simple English:* An algorithm is not a static tool like a hammer; it is a living network of code, data, designers, and users reacting in real time. Ananny argues that judging algorithms fairly means watching how they gather people together, what they measure, how they predict odds, and when they act.
  - *Deeper Philosophical Point:* Drawing on STS and media theory, Ananny shifts algorithmic ethics from isolated code inspection to socio-technical assemblages. Through four analytical dimensions—convening, observation, probability, and timeliness—he shows how accountability requires tracing networked power and temporal dynamics rather than seeking purely technical explainability.
- **Thilo Hagendorff (2020), The Ethics of AI Ethics: An Evaluation of Guidelines**
  - *In Simple English:* Hagendorff reviews dozens of major AI ethics guidelines and finds a sobering pattern: almost all mention fairness and privacy, yet almost none have teeth to punish violations. Without binding rules or character-driven engineering culture, ethics guidelines easily turn into harmless PR stunts—ethics washing.
  - *Deeper Philosophical Point:* In a meta-ethical critique of deontological and checklist-driven AI governance, Hagendorff documents the enforceability gap across 22 major guidelines. He advocates complementing institutional regulation with virtue ethics, cultivating moral sensitivity and conscientious refusal among practitioners working inside profit-driven development pipelines.

#### Paula Boddington (2017): Towards a Code of Ethics for Artificial Intelligence `[Basic]`
*Primary Source:* Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence (Cham: Springer)

- **Layer 1 — What Is It?** In *Towards a Code of Ethics for Artificial Intelligence* (`2017`), philosopher **Paula Boddington** asks what makes a professional **code of ethics** genuinely workable for AI—warning that simply writing lofty slogans like “Be Fair” or “Do No Harm” fails unless codes bridge the chasm between **abstract moral philosophy**, **rapidly evolving technical engineering**, and **concrete institutional enforcement**.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Compare a vague New Year’s resolution (*“Be a healthier person!”*) with a hospital’s surgical safety checklist backed by licensing boards. The resolution inspires warm feelings yet changes zero behavior under deadline pressure; the checklist translates values into verifiable duties. **Boddington (2017)** shows why AI ethics urgently needs to move beyond inspirational posters toward **action-guiding, context-sensitive codes** suited to a field where developers come from diverse, non-licensed corporate backgrounds.
- **Layer 3 — Deep Operational Mechanism:** Trace **Boddington’s (`2017`) core challenges in coding AI ethics**:
**(1) Aspirational vs. Regulatory Codes:** Codes vary between *aspirational statements* (`signaling shared ideals`), *educational guides* (`raising awareness among engineers`), and *regulatory/disciplinary codes* (`imposing binding sanctions`).
**(2) The Translation Gap:** Ethical concepts (`autonomy, dignity, fairness`) are contested and context-dependent, whereas software specifications require operational precision—requiring interdisciplinary collaboration rather than handing engineers vague philosophical adjectives.
**(3) Novelty, Speed & Opacity:** Unlike traditional professions (`medicine, law`) anchored in long-standing fiduciary duties and licensing, AI spans autonomous weapons, hiring, diagnostics, and social media, demanding **living, adaptable governance** rather than rigid once-for-all checklists.
- **Layer 4 — Dialectical Objections & Replies:** Skeptics argue that formal codes either **stifle technological innovation** through premature bureaucracy or remain **economically toothless** inside profit-driven corporations (`a critique deepened by Hagendorff 2020`). **Boddington (2017)** acknowledges that a bare written document cannot solve structural incentives alone, yet maintains that **explicit, well-crafted codes articulate shared normative benchmarks**—creating institutional visibility, professional identity, and grounds for public critique when violated.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Exam Distinction (`Code ≠ Ethical Theory`):** Never assume **Boddington (2017)** proposes *one universal algorithmic rulebook* that replaces moral judgment! Her central thesis is **procedural and meta-professional**: specifying *what conditions* an AI code must satisfy (`clarity on audience, enforceability, interdisciplinary translation, sensitivity to emergent risks`) to avoid becoming mere public-relations window dressing.
- **Recall Anchor:** **Boddington (2017):** AI codes fail when purely aspirational; must bridge **philosophical principles ↔ engineering practice ↔ institutional accountability**.

#### Mike Ananny (2016): Ethics of Algorithms — Convening, Observation, Probability & Timeliness `[Intermediate]`
*Primary Source:* Mike Ananny (2016), “Toward an ethics of algorithms: Convening, observation, probability, and timeliness”, Science, Technology, & Human Values, 41(1), 93–117

- **Layer 1 — What Is It?** In *“Toward an Ethics of Algorithms: Convening, Observation, Probability, and Timeliness”* (`Science, Technology, & Human Values, 2016`), **Mike Ananny** rejects treating an algorithm ethically as an isolated chunk of computer code. Instead, he defines an algorithm as a **networked socio-technical assemblage** of software, data, institutions, and human practices—proposing four interlocking normative questions: **convening, observation, probability, and timeliness**.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Suppose a city’s emergency dispatch system delays ambulances in certain neighborhoods. Auditing *only* the sorting script in Python misses half the ethics! You have to ask: Who built the system and **convened** which public voices (`or excluded them`)? What sensors **observe** neighborhoods and what goes unmeasured? How do **probabilistic** risk scores turn uncertainty into action? And how does real-time **timeliness** (`split-second automated triage`) foreclose human deliberation? **Ananny (2016)** shifts ethics from *inspecting source code* to *auditing the entire algorithmic public life*.
- **Layer 3 — Deep Operational Mechanism:** Unpack **Ananny’s (`2016, pp. 93–117`) four analytical dimensions** (`bridging STS and moral philosophy`):
**(1) Convening:** Algorithms assemble publics, markets, and audiences (`newsfeeds, ad targeting`); ethics asks *who is brought together, who is excluded, and who holds power over the terms of association*.
**(2) Observation:** Algorithms see through categorized proxies (`clicks, sensors, demographic labels`), rendering certain bodies hyper-visible while erasing unquantified realities.
**(3) Probability:** Rather than recording fixed certainties, predictive systems calculate likelihoods and **act upon probabilistic classifications as if they were settled truth**—reshaping future social opportunities.
**(4) Timeliness:** Automated infrastructures compress decision timescales (`high-frequency trading, automated moderation`), **pre-empting democratic slowness and reflective human accountability**.
- **Layer 4 — Dialectical Objections & Replies:** Computer scientists seeking crisp mathematical fairness metrics (`e.g., equal false-positive rates`) sometimes criticize socio-technical assemblage frameworks as **too broad or difficult to formalize in code**. **Ananny (2016)** responds that **narrow code-centric fixes obscure where moral power actually operates**: changing a threshold variable leaves intact *who gets observed, whose uncertainty counts as risk, and how fast automated judgment strikes*.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Key Primary-Text Anchor (`Ananny 2016`):** Memorize all **four exact pillars**—**Convening, Observation, Probability, Timeliness**—and note Ananny’s methodological refusal to separate **“technical algorithm”** from **“social assemblage”**: ethics lives inside the **human–machine relational network**, not solely inside isolated lines of code.
- **Recall Anchor:** **Ananny (2016):** Algorithms = **socio-technical assemblages** audited via **Convening, Observation, Probability, and Timeliness**.

#### Thilo Hagendorff (2020): Meta-Ethical Critique of AI Guidelines, “Ethics Washing” & Virtue Ethics `[Expert]`
*Primary Source:* Thilo Hagendorff (2020), “The ethics of AI ethics: An evaluation of guidelines”, Minds and Machines, 30(1), 99–120

- **Layer 1 — What Is It?** In *“The Ethics of AI Ethics: An Evaluation of Guidelines”* (`Minds and Machines, 2020, pp. 99–120`), **Thilo Hagendorff** performs a **meta-ethical evaluation** of dozens of major AI ethics guidelines (`corporate, governmental, NGO`). He reveals a stark **principle–practice gap**: while abstract principles (`accountability, privacy, fairness`) dominate declarations, guidelines routinely lack enforcement mechanisms, neglect crucial issues (`hidden labor, environmental cost, political power`), and risk functioning as **“ethics washing”**—prompting him to advocate **virtue ethics** (`compare Vallor 2016`) over empty deontological checklists.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Imagine a car manufacturer facing safety scandals publishing a glossy pamphlet titled *“10 Principles of Caring Driving”*—with **zero crash-test penalties, zero independent inspectors, and zero engineering redesigns**—purely to ward off government regulation! That is **ethics washing** (`Hagendorff 2020`). Even well-meaning developers rarely violate ethics out of ignorance of abstract words like “fairness”; they compromise under **structural economic pressures, lack of institutional backing, and moral desensitization**, which rule-lists alone fail to cure.
- **Layer 3 — Deep Operational Mechanism:** Trace **Hagendorff’s (`2020, pp. 99–120`) meta-ethical diagnosis**:
**(1) Empirical Audit of Guidelines:** Reviewing prominent AI ethics documents (`mirroring mapping initiatives like Fjeld et al. 2019`), Hagendorff finds heavy repetition of top-tier principles (`accountability, privacy, fairness, transparency`) alongside **glaring omissions** (`AI in warfare, labor exploitation, ecological footprint, psychological manipulation`).
**(2) Why Deontological Principle-Checklists Fail:** Guidelines rely predominantly on **deontological / rule-based rhetoric** without binding sanctions, legal teeth, or actionable technical translation (`what Boddington 2017 flagged as the translation gap`)—becoming **instrumentalized as marketing shields (`ethics washing`)** to preempt hard law.
**(3) The Virtue-Ethical Turn:** Drawing on **moral psychology and virtue ethics** (`resonating with Shannon Vallor 2016`), Hagendorff urges shifting focus from purely abstract rule-lists to cultivating **situational moral sensitivity, responsibility, empathy, and institutional cultures** where practitioners actively notice and resist harmful design.
- **Layer 4 — Dialectical Objections & Replies:** Policy scholars argue that **non-binding principles still play a crucial early role**: building international consensus (`Fjeld et al. 2019` tracks convergence around human rights) that later crystallizes into binding statutes like data-protection or AI risk legislation. Moreover, critics of pure virtue ethics warn that **relying on individual developer virtues** risks letting systemic corporate incentives off the hook! **Hagendorff (2020)** does not reject binding law—he argues that **both hard legal regulation AND virtue-cultivated institutional agency** are indispensable, precisely because soft voluntary checklists deliver neither.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Meta-Ethical Precision (`Unit 2 Capstone`):** Distinguish **Normative AI Ethics** (*“What principles should AI obey—fairness, privacy, transparency?”*) from **Meta-Ethical / Meta-Normative Analysis** (*“Why do published AI ethics guidelines fail to motivate or bind action, and which moral framework—deontological rules vs. virtue ethics + binding law—actually guides conduct?”*). **Hagendorff (2020)** explicitly attacks **isolated, unenforceable deontological principle-lists**, NOT ethical accountability itself!
- **Recall Anchor:** **Hagendorff (2020):** Principle-only AI guidelines risk **ethics washing** (`zero sanctions, omitted harms`); shift toward **binding governance + virtue ethics (`moral sensitivity`)**.

#### Argument Reconstructions (Unit 2)

##### Ananny’s Assemblage Argument for Algorithmic Ethics Beyond Isolated Code (*Mike Ananny*, Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117)
1. Algorithmic systems operate not as self-contained mathematical scripts, but as networked socio-technical assemblages linking software, training datasets, institutional incentives, and human users.
2. Ethical harms emerge across how algorithms convene publics, selectively observe populations, act upon probabilistic predictions, and compress decision timeliness.
3. Auditing isolated source code or abstract mathematical fairness formulas ignores these four socio-technical power relations.
- **Bridge Inference:** Adequacy Condition for Algorithmic Ethics: An ethical framework is adequate only if its unit of analysis matches the actual socio-technical site where normative consequences are produced.
- **Conclusion (⊢):** Therefore, algorithmic ethics must evaluate networked assemblages along the four dimensions of convening, observation, probability, and timeliness rather than confining inquiry to isolated code.
- **Classic Objection:** Engineers need concrete, localized software metrics (`such as dataset balance or loss-function constraints`) to debug systems; broad socio-technical critiques offer no actionable programming specification.
- **Counter-Reply:** Ananny does not reject technical metrics; rather, his four categories expose *which* real-world exclusions, probabilistic assumptions, and speed-induced accountability gaps technical specs must be redesigned to address.

##### Hagendorff’s Meta-Ethical Argument Against Purely Principle-Based AI Guidelines (*Thilo Hagendorff*, Hagendorff (2020), Minds and Machines, 30(1), 99–120)
1. Existing AI ethics guidelines overwhelmingly consist of abstract, non-binding deontological principles (`fairness, accountability, transparency, privacy`) lacking legal enforcement or technical operationalization.
2. Empirical observation shows such voluntary codes exert minimal behavioral restraint on commercial AI development and frequently serve as “ethics washing” to deter binding regulation.
3. Durable moral action in complex engineering environments requires situational moral perception, character dispositions, and institutional accountability rather than memorized rule checklists.
- **Bridge Inference:** Meta-Normative Efficacy Principle: Ethical frameworks that neither bind behavior institutionally nor engage practitioners’ moral psychology fail as practical guides for technology governance.
- **Conclusion (⊢):** Therefore, the ethics of AI ethics must move beyond non-binding principle-lists toward binding governance combined with a virtue-ethical focus on moral sensitivity and situated responsibility.
- **Classic Objection:** Emphasizing personal virtue in developers risks privatizing systemic corporate problems, while non-binding guidelines still lay indispensable conceptual groundwork for future international law (`Fjeld et al. 2019`).
- **Counter-Reply:** Hagendorff explicitly pairs virtue-ethical cultivation with structural and legal enforcement; his target is *self-contained voluntary checklists* used as substitutes for real regulation and moral agency.

#### Technical Lexicon (Unit 2)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Code of Ethics (Aspirational vs. Regulatory) (Professional & Applied Ethics Taxonomy)** | AI Governance & Applied Ethics | Formalized statement of norms governing professional practice | Distinction highlighted by Paula Boddington between aspirational/educational declarations of shared ideals and enforceable regulatory codes backed by institutional oversight, technical specificity, and sanctions. | Boddington (2017), Towards a Code of Ethics for Artificial Intelligence |
| **Algorithmic Assemblage (Socio-Technical Network Concept)** | Science and Technology Studies (`STS`) & Media Ethics | Entangled network of code, data, institutions, and human actors | Mike Ananny’s unit of ethical analysis: refusing to isolate software code from the institutional practices, observational categories, probabilistic inferences, publics (`convening`), and temporal speeds (`timeliness`) that enact algorithmic power. | Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117 |
| **Ethics Washing (Critical AI Governance Term)** | Meta-Ethics of AI Policy | Cosmetic adoption of ethical language to deflect scrutiny | Strategic deployment of non-binding AI ethics principles, boards, or pledges by organizations to project moral legitimacy and pre-empt binding legal regulation without altering core business incentives or harmful designs. | Hagendorff (2020), Minds and Machines, 30(1), 99–120 |
| **Meta-Ethical Analysis of AI Ethics (Second-Order Normative Inquiry)** | Meta-Ethics & Moral Psychology | Evaluating the foundations, motivation, and efficacy of ethical codes themselves | Second-order scrutiny of *how* AI ethics frameworks function—contrasting ungrounded deontological checklists against virtue-ethical moral psychology (`Hagendorff 2020; Vallor 2016`) and auditing gaps between declared principles and lived outcomes. | Hagendorff (2020, pp. 99–120); Vallor (2016) |

### Unit 3: Approaches to Responsible AI

#### Start Here — In Simple English (Basics)
If ethics cannot stay trapped in lofty mission statements, it has to enter the blueprint room where software gets built. This unit compares two influential ways to build technology responsibly from day one. Value Sensitive Design asks engineers to identify human values early and weave them thoughtfully into software architecture. Design Justice pushes even further, asking a sharper political question: who gets to sit at the design table in the first place, and who pays the price when a system goes wrong?

Contrasts proactive engineering integration of human values via **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) with structural power redistribution and intersectional feminism in **Design Justice** (`Costanza-Chock 2018`).

#### Essential Readings — Simple-to-Deep Takeaways

- **Sasha Costanza-Chock (2018), Design Justice**
  - *In Simple English:* Standard design often builds for an imaginary average user, leaving out women, disabled people, or marginalized communities. Costanza-Chock argues that true justice means letting the people most affected by a technology lead its design—not merely inviting them for feedback after decisions are already locked in.
  - *Deeper Philosophical Point:* Rooted in Black feminist intersectionality and participatory action research, Design Justice interrogates how the matrix of domination (Patricia Hill Collins) becomes materialized in technical artifacts. It challenges neutral-user assumptions in human-computer interaction, demanding structural redistribution of design power and accountability.
- **Friedman, Kahn & Borning (2002), Value Sensitive Design**
  - *In Simple English:* Every app already nudges human behavior—for instance, whether a browser hides or highlights privacy settings. Value Sensitive Design gives engineers a three-part method (studying ethics, interviewing users, and tweaking technical features) so values like privacy, trust, and autonomy are built in deliberately rather than by accident.
  - *Deeper Philosophical Point:* Value Sensitive Design (VSD) proposes an interactional stance between technological determinism and pure social constructivism via a tripartite methodology: conceptual, empirical, and technical investigations. Critics note that without explicit power analysis, VSD can struggle to adjudicate irreconcilable value conflicts between corporate and public stakeholders.

#### Friedman, Kahn & Borning (2002): Value Sensitive Design (VSD) & Tripartite Methodology `[Intermediate]`
*Primary Source:* Batya Friedman, Peter Kahn, & Alan Borning (2002), “Value sensitive design: Theory and methods”, University of Washington Technical Report, 2(8), 1–8

- **Layer 1 — What Is It?** In *“Value Sensitive Design: Theory and Methods”* (`2002, pp. 1–8`), **Batya Friedman, Peter Kahn, and Alan Borning** pioneer **Value Sensitive Design (`VSD`)**: a theoretically grounded, proactive approach to technology design that embeds **human values of ethical import** (`privacy, autonomy, trust, informed consent, fairness`) directly into software and hardware architectures via an iterative **tripartite methodology**—**Conceptual, Empirical, and Technical investigations**.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Building a skyscraper first and then trying to tape fire escapes onto the exterior glass is clumsy, expensive, and unsafe. Yet technology firms routinely ship AI tools first and bolt “ethics patches” on only after public scandal! **VSD** insists values belong in the **architectural blueprint from day one**—identifying not just paying buyers (**direct stakeholders**), but everyone whose lives the system touches downstream (**indirect stakeholders**).
- **Layer 3 — Deep Operational Mechanism:** Master **VSD’s (`2002`) architectural mechanics**:
**(1) Interactional Stance:** Values are *neither* purely baked deterministically into code regardless of society *nor* purely arbitrary social projections—they emerge dynamically through **interaction between technical affordances and human use**.
**(2) Direct vs. Indirect Stakeholders:** *Direct stakeholders* interact directly with the system (`doctors, users, drivers`); *indirect stakeholders* are affected without touching the interface (`patients whose data trains models, pedestrians near self-driving cars, job applicants screened out`).
**(3) Iterative Tripartite Methodology:**
- **Conceptual Investigations:** Philosophically clarify relevant values, identify direct/indirect stakeholders, and analyze **value tensions** (`e.g., transparency vs. privacy`).
- **Empirical Investigations:** Observe/interview real human contexts (`qualitative & quantitative studies`) to see how users actually experience and prioritize values.
- **Technical Investigations:** Audit *how* existing system features support or undermine values (`retrospective`) and proactively engineer code/UI features (`prospective`) to realize target values.
- **Layer 4 — Dialectical Objections & Replies:** Critical design theorists—most forcefully **Sasha Costanza-Chock (2018)**—charge that classic VSD often treats values as **universal, neutral abstractions** (`“privacy” or “trust” in general`) and leaves **professional designers as benevolent arbiters** “balancing” stakeholders without asking *who holds decision-making power*, *who owns the infrastructure*, or *how white-supremacist/patriarchal/ableist norms shape design priorities*.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Exact Tripartite Sequence Trap (`VSD 2002`):** Students often memorize “Conceptual, Empirical, Technical” as a linear waterfall (`1 → 2 → 3`). **Friedman, Kahn & Borning (2002)** emphasize that VSD is **iterative and integrative**—technical discoveries reshape conceptual stakeholder analysis, while empirical findings uncover unforeseen value conflicts demanding technical redesign!
- **Recall Anchor:** **VSD (Friedman, Kahn & Borning 2002):** Proactive **Interactional** design using **Conceptual + Empirical + Technical** loops across **Direct & Indirect Stakeholders**.

#### Sasha Costanza-Chock (2018): Design Justice & Intersectional Feminist Frameworks `[Intermediate]`
*Primary Source:* Sasha Costanza-Chock (2018), “Design justice: Towards an intersectional feminist framework for design theory and practice”, DRS International Conference 2018, pp. 1–15

- **Layer 1 — What Is It?** In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`2018, pp. 1–15`), **Sasha Costanza-Chock** advances **Design Justice**: an approach analyzing how design systematically distributes benefits and harms across the **matrix of domination** (`race, class, gender, disability, sexuality, citizenship`) and demanding that **communities most harmed by design lead design processes** rather than remaining passive test subjects.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Consider airport body-scanner millimeter-wave software or public transit apps designed exclusively around a “standard” able-bodied, cisgender, high-income commuter (`“universal design”`). When algorithms flag transgender bodies as “anomalies,” or exclude wheelchair users and unbanked riders, no individual engineer needed malicious hatred—the **default user assumptions** silently encoded systemic privilege! **Design Justice** flips the slogan from *“design for marginalized users”* to **“nothing about us without us”**: shifting control of design framing, ownership, and evaluation directly to affected communities.
- **Layer 3 — Deep Operational Mechanism:** Trace **Costanza-Chock’s (`2018, pp. 1–15`) intersectional framework**:
**(1) Matrix of Domination (`Patricia Hill Collins`):** Power operates across intersecting structural, disciplinary, hegemonic, and interpersonal domains—meaning single-axis “diversity” tweaks fail to fix compounded oppression (`echoed empirically in Buolamwini & Gebru 2018` and `Klein & D’Ignazio 2024`).
**(2) Critique of “Universal” & “User-Centered” Design:** Mainstream design typically imagines an unmarked “default” user (`white, male, cis, able-bodied, English-speaking`), relegating others to costly “edge cases.”
**(3) Core Commitments of Design Justice:** *(a)* Design to **sustain, heal, and empower** communities rather than extract from them; *(b)* Center voices of those **directly impacted** by outcomes; *(c)* Prioritize **design’s impact on the community over designer intentions**; *(d)* Value **local, experiential, non-credentialed expertise** alongside technical skill (`making designers accountable facilitators rather than solitary experts`).
- **Layer 4 — Dialectical Objections & Replies:** Mainstream engineering managers object that full community-led co-design is **slow, costly, hard to scale globally, and unclear when different marginalized subgroups disagree** over competing design goals. **Costanza-Chock (2018)** replies that speed achieved by ignoring marginalized harms simply **externalizes catastrophic costs onto vulnerable populations**—and Design Justice offers concrete participatory governance protocols (`community accountability, open licensing, localized solutions`) rather than pretending one global commercial template fits all.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Critical Contrast (`Design Justice ≠ “Inclusive UX”`):** Do *not* reduce **Design Justice** to mere “diverse focus groups” or adding accessibility toggles late in production! Its defining philosophical move is **political and epistemic**: interrogating **who owns the design process, who defines the problem, and how systems reproduce or dismantle the matrix of domination**.
- **Recall Anchor:** **Costanza-Chock (2018):** **Design Justice** = intersectional feminism (`matrix of domination`), rejecting unmarked “universal” users and centering **community leadership over designer intent**.

#### Responsible AI Dialectics: Comparing Value Sensitive Design (`VSD`) and Design Justice `[Advanced]`
*Primary Source:* Friedman, Kahn & Borning (2002), pp. 1–8; Costanza-Chock (2018), pp. 1–15

- **Layer 1 — What Is It?** Examining **VSD (`Friedman, Kahn & Borning 2002`)** alongside **Design Justice (`Costanza-Chock 2018`)** exposes the central normative divide inside **Approaches to Responsible AI**: *Is responsible AI fundamentally a matter of **rigorous value-balancing by conscientious designers** (`VSD`), or does genuine justice require **structural redistribution of power and intersectional community governance** (`Design Justice`)?*
- **Layer 2 — Why It Matters & Intuitive Analogy:** Imagine two city planners redesigning a neighborhood transit hub. **Planner A (`VSD model`)** carefully maps direct commuters and indirect residents, studies competing values (`speed vs. safety vs. privacy`), and builds technical features balancing those values thoughtfully. **Planner B (`Design Justice model`)** asks first: *Why are corporate developers and credentialed planners holding veto power while transit workers and disabled commuters sit outside the boardroom?* Comparing both shows why **methodological rigor (`VSD`) without power analysis can inadvertently preserve unjust hierarchies**, while **structural justice (`Design Justice`) gains practical engineering traction when paired with VSD’s technical investigations**.
- **Layer 3 — Deep Operational Mechanism:** Map **four sharp comparative axes (`Unit 3 Synthesis`)**:
**(1) Source of Values:** VSD often starts from **broadly recognized human values** (`privacy, trust, autonomy, welfare`) investigated conceptually; Design Justice grounds inquiry explicitly in **intersectional feminist anti-oppression (`matrix of domination`)**.
**(2) Locus of Agency:** In classical VSD, trained researchers/designers orchestrate the tripartite investigation; in Design Justice, **impacted communities co-own problem framing and decision authority**.
**(3) Treatment of Conflict:** VSD seeks **value trade-offs or design compromises** among stakeholders; Design Justice rejects false neutrality when marginalized communities face existential harm from dominant commercial interests.
**(4) Technical Bridge:** Together, **Design Justice** sets the *political-epistemic compass* (*whose liberation and whose expertise count?*), while **VSD’s tripartite loop** provides *granular engineering mechanisms* to audit whether code actually implements those commitments (`connecting directly to Unit 4’s interface and dataset audits`).
- **Layer 4 — Dialectical Objections & Replies:** Defenders of VSD note that later VSD scholarship incorporated **participatory and non-Western value perspectives**, contesting any caricature of VSD as strictly top-down. Conversely, political realists note that **both** VSD and Design Justice face corporate resistance whenever profit-maximizing platforms (`e.g., attention-extractive dark patterns in Unit 4`) clash with human flourishing—linking Unit 3 directly back to **Hagendorff’s (2020)** warning on institutional incentives.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Exam Essay Goldmine:** On DU essay questions comparing **VSD** and **Design Justice**, avoid writing *"VSD is good and Design Justice is better"* as a lazy slogan! Show **exact complementarity AND tension**: VSD contributes **tripartite Conceptual–Empirical–Technical rigor and Indirect Stakeholder mapping**, whereas Design Justice diagnoses VSD’s **structural blind spot around power, unmarked “universal” defaults, and intersectional justice**.
- **Recall Anchor:** **VSD vs. Design Justice:** VSD = **tripartite value-balancing (`direct/indirect stakeholders`)**; Design Justice = **intersectional power redistribution (`impacted communities lead`)**.

#### Argument Reconstructions (Unit 3)

##### The Interactional Tripartite Argument for Value Sensitive Design (VSD) (*Batya Friedman, Peter Kahn & Alan Borning*, Friedman, Kahn & Borning (2002), University of Washington Technical Report, 2(8), 1–8)
1. Technological artifacts are not value-neutral tools; their technical properties shape human possibilities, while social contexts reshape how technologies are used (`interactional stance`).
2. Systems systematically affect both direct users and indirect non-users (`indirect stakeholders`), often generating unforeseen value tensions (`such as privacy vs. transparency`).
3. Treating ethics solely as post-hoc regulation fails to alter embedded architectural affordances.
- **Bridge Inference:** Proactive Design Integration Rule: Because values materialize through design–use interaction, responsible technology requires iterative conceptual, empirical, and technical investigation during creation.
- **Conclusion (⊢):** Therefore, Value Sensitive Design’s tripartite methodology must be integrated throughout engineering design to safeguard human values for both direct and indirect stakeholders.
- **Classic Objection:** Without an explicit theory of structural power, letting technical teams define and balance “universal human values” risks privileging dominant corporate or cultural norms.
- **Counter-Reply:** VSD treats conceptual value definitions as revisable in light of empirical fieldwork with affected populations, providing an open scaffold that can be strengthened through explicit participatory and justice-centered commitments.

##### Costanza-Chock’s Design Justice Argument Against Unmarked “Universal” Design (*Sasha Costanza-Chock*, Costanza-Chock (2018), DRS International Conference Proceedings, pp. 1–15)
1. Design processes operate within an interlocking matrix of domination (`race, class, gender, disability, sexuality`) that shapes who designs, whose bodies count as “normal,” and who bears systemic harms.
2. Mainstream “universal” and expert-led user-centered design treats privileged defaults as neutral while marginalizing non-normative communities as edge cases.
3. When communities directly harmed by technological systems are excluded from framing and governing design, good designer intentions still reproduce unequal distributions of benefits and burdens.
- **Bridge Inference:** Intersectional Accountability Principle: Structural justice in design requires shifting problem-framing authority and governance from privileged experts to directly impacted marginalized communities.
- **Conclusion (⊢):** Therefore, responsible AI and technology require Design Justice—centering intersectional feminist critique and community-led participatory control rather than top-down “inclusive” tweaks.
- **Classic Objection:** In globalized technical infrastructures serving millions of heterogeneous users, full local community control over every algorithmic module is practically difficult to coordinate.
- **Counter-Reply:** Design Justice does not demand chaos; it insists on accountable participatory governance, transparent impact evaluation prioritized over designer intent, and rejecting false one-size-fits-all deployments that harm vulnerable groups.

#### Technical Lexicon (Unit 3)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Value Sensitive Design (VSD) (Tripartite Design Methodology)** | Human–Computer Interaction (`HCI`) & Technology Ethics | Proactively engineering human moral values into technology | An interactional design framework uniting Conceptual (`stakeholders & value tensions`), Empirical (`lived user context`), and Technical (`how architecture embeds or frustrates values`) investigations iteratively across direct and indirect stakeholders. | Friedman, Kahn & Borning (2002), UW Technical Report, 2(8), 1–8 |
| **Direct vs. Indirect Stakeholders (VSD Stakeholder Typology)** | Value Sensitive Design (`VSD`) | Hands-on system operators vs. non-interacting affected persons | Direct stakeholders interact directly with an interface or system; indirect stakeholders never operate the interface directly yet experience material, privacy, or justice consequences from its deployment. | Friedman, Kahn & Borning (2002, pp. 1–8) |
| **Design Justice (Intersectional Participatory Design Framework)** | Intersectional Feminist STS & Critical Design | Redistributing design power, benefits, and burdens equitably | A framework authored by Sasha Costanza-Chock rethinking design processes so that marginalized communities most impacted by technological harms lead design decisions, challenging default privilege across the matrix of domination. | Costanza-Chock (2018), DRS Proceedings, pp. 1–15 |
| **Matrix of Domination (Intersectional Sociological Concept (Patricia Hill Collins via Costanza-Chock))** | Black Feminist Thought & Design Justice | Interlocking system of structural oppressions | Framework explaining how race, class, gender, disability, and sexuality intersect across structural, disciplinary, hegemonic, and interpersonal domains—proving single-axis fairness checks miss compounded algorithmic harms. | Costanza-Chock (2018, pp. 1–15); Buolamwini & Gebru (2018) |

### Unit 4: Human-Machine Interface: Designing Systems for Human Flourishing

#### Start Here — In Simple English (Basics)
Think about the last time an app made the cancel-subscription button tiny and gray while making the keep-paying button bright green, or when a map app gave you an uneasy feeling about who is really in charge. This final unit brings AI ethics down to everyday human experience. You examine deceptive dark patterns, feedback loops that punish already vulnerable neighborhoods, how self-driving cars reshape our sense of moral responsibility, and how facial recognition fails unevenly across race and gender.

Applies ethical, structural, phenomenological, and intersectional analysis to real human–machine interfaces: **deceptive dark patterns** (`Gray & Mildner 2023`), **big-data justice and feedback loops** (`O’Neil 2016, Ch. 5`), **moral phenomenology of self-driving cars** (`Coeckelbergh 2016`), and **intersectional accuracy disparities** in facial classification (`Buolamwini & Gebru 2018`).

#### Essential Readings — Simple-to-Deep Takeaways

- **Colin M. Gray & Thomas Mildner (2023), An Ontology of Dark Patterns**
  - *In Simple English:* Have you ever tried to delete an account and wound up clicking through five guilt-tripping screens? Gray and Mildner map out these dark patterns—interface tricks built to manipulate your choices, waste your time, or grab data you never meant to share—giving designers and lawmakers clear names to stop them.
  - *Deeper Philosophical Point:* Gray and Mildner construct a transdisciplinary taxonomy distinguishing high-level regulatory strategies from specific UI/UX manipulative patterns. By formalizing how interface architecture subverts informed consent and user autonomy, their ontology bridges human-computer interaction research, behavioral ethics, and consumer-protection law.
- **Cathy O’Neil (2016), Weapons of Math Destruction, Ch. 5: Civilian Casualties**
  - *In Simple English:* When police algorithms send extra patrols to neighborhoods with more past arrests, officers naturally log more minor stops there—which feeds even higher risk scores back into the software. O’Neil shows how opaque big-data models create vicious cycles that harm poor communities while pretending to be neutral math.
  - *Deeper Philosophical Point:* O’Neil dissects predictive policing and justice-risk scoring as Weapons of Math Destruction characterized by opacity, scale, and systemic damage. She demonstrates how proxy variables (e.g., zip codes, prior stops) generate self-fulfilling feedback loops that launder structural inequality into seemingly objective algorithmic probability.
- **Mark Coeckelbergh (2016), Responsibility and the Moral Phenomenology of Self-Driving Cars**
  - *In Simple English:* In a regular car, your hands on the wheel make you feel clearly responsible for safety. In a self-driving car, sitting passively changes how agency feels—until a split-second emergency hits. Coeckelbergh studies how automation reshapes our lived experience of control and blurs who is morally on the hook.
  - *Deeper Philosophical Point:* Moving beyond abstract trolley-problem thought experiments, Coeckelbergh applies postphenomenology and moral phenomenology to human–automation interaction. He argues that shared and shifting control creates dangerous responsibility gaps precisely because embodied attunement and moral agency evolve dynamically with technological mediation.
- **Joy Buolamwini & Timnit Gebru (2018), Gender Shades**
  - *In Simple English:* Commercial face-recognition tools guessed lighter-skinned male faces almost flawlessly, yet failed dramatically on darker-skinned women—sometimes getting nearly one in three wrong. Buolamwini and Gebru proved that testing averages hides serious harm unless you check performance across overlapping groups like race and gender together.
  - *Deeper Philosophical Point:* Operationalizing Kimberlé Crenshaw’s intersectionality in computer vision auditing, Buolamwini and Gebru exposed skewed benchmark datasets and subgroup error-rate disparities across commercial APIs. Their intersectional auditing methodology became foundational for algorithmic accountability, fairness metrics, and regulatory scrutiny of biometric surveillance.

#### Colin M. Gray & Thomas Mildner (2023): Ontology of Dark Patterns & Autonomy Subversion `[Basic]`
*Primary Source:* Colin M. Gray & Thomas Mildner (2023), “An ontology of dark patterns: Foundations, definitions, and a structure for transdisciplinary action”, Behaviour & Information Technology, 42(sup1), 1–22

- **Layer 1 — What Is It?** In *“An Ontology of Dark Patterns: Foundations, Definitions, and a Structure for Transdisciplinary Action”* (`Behaviour & Information Technology, 2023, pp. 1–22`), **Colin M. Gray and Thomas Mildner** unify fragmented taxonomies of **dark patterns**—user-interface designs intentionally or structurally crafted to **manipulate, coerce, or deceive users** into actions (`buying, consenting to surveillance, staying hooked`) against their genuine interests—into a multi-level **transdisciplinary ontology** bridging UX design, ethics, and law.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Think of a cookie-consent banner where “ACCEPT ALL TRACKING” glows as a giant bright button while “Reject” hides three clicks deep inside microscopic grey text (`Roach Motel` / `Obstruction` / `Interface Interference`). Nobody held a gun to your head, yet the interface **weaponized cognitive friction and visual framing** to hijack rational consent! **Gray & Mildner (2023)** show why vague complaints about “annoying websites” aren’t enough: regulators, lawyers, and designers need a **shared ontological vocabulary** pinning down *exactly how* interfaces subvert human autonomy.
- **Layer 3 — Deep Operational Mechanism:** Understand **Gray & Mildner’s (`2023`) ontological architecture**:
**(1) Solving Conceptual Fragmentation:** Earlier UX, privacy, and legal researchers invented overlapping labels (`dark patterns, deceptive design, nudges, sludge`)—hindering enforcement.
**(2) Multi-Level Hierarchical Ontology:** Gray & Mildner organize dark patterns across **high-level strategies** (`general manipulative mechanisms like nagging, obstruction, sneaking, interface interference, forced action`), **meso-level patterns** (`contextual variations`), and **low-level interface instances** (`concrete visual/interaction tricks`).
**(3) Transdisciplinary Action:** Anchoring definitions cleanly between **HCI (`design mechanics`)**, **normative ethics (`subversion of autonomy & informed consent`)**, and **law (`unfair commercial practices / data protection`)** empowers courts and designers to identify and outlaw deceptive interfaces systematically.
- **Layer 4 — Dialectical Objections & Replies:** Platform defenders argue that persuasive UX simply reflects legitimate **“nudging” (`choice architecture`)** or commercial marketing, and that prohibiting persuasive interfaces stifles free design expression. **Gray & Mildner (2023)** distinguish benevolent guidance from **dark patterns** precisely by **asymmetric benefit and autonomy erosion**: dark patterns systematically exploit cognitive biases *to serve platform extraction at the user’s expense*, violating informed agency.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Precision Check (`Dark Patterns vs. Benign Friction`):** Not all interface friction is a dark pattern! Adding an intentional confirmation prompt before deleting critical files protects human reflection (`positive friction`), whereas hiding a “Cancel Subscription” link inside a multi-page labyrinth exemplifies a **dark pattern (`Obstruction / Roach Motel`)** engineered to defeat user intent.
- **Recall Anchor:** **Gray & Mildner (2023):** Multi-level **dark-pattern ontology (`high/meso/low`)** unifying HCI, ethics, and law against **autonomy-subverting UI manipulation**.

#### Cathy O’Neil (2016): Weapons of Math Destruction (Ch. 5) — Big Data, Inequality & Feedback Loops `[Intermediate]`
*Primary Source:* Cathy O’Neil (2016), “Civilian casualties: Justice in the age of big data” (Ch. 5) in Weapons of Math Destruction (Crown Publishers)

- **Layer 1 — What Is It?** In Chapter 5 (*“Civilian Casualties: Justice in the Age of Big Data”*) of *Weapons of Math Destruction* (`2016`), mathematician **Cathy O’Neil** exposes how predictive policing software (`e.g., PredPol`) and algorithmic recidivism risk scores (`e.g., LSI-R`) exemplify **Weapons of Math Destruction (`WMDs`)**—models defined by **opacity, scale, and damage** that use flawed historical proxies to turn entrenched racial and class inequality into self-fulfilling automated punishment.
- **Layer 2 — Why It Matters & Intuitive Analogy:** Suppose a police department sends extra patrol cars to neighborhoods with high *past arrest counts* (`not actual crime rates!`), especially targeting minor “nuisance” offenses. Naturally, more officers make more stops and arrests there—feeding *even higher arrest numbers* back into the algorithm tomorrow! **O’Neil (2016, Ch. 5)** shows that the algorithm mistakes **policing intensity for criminal propensity**, locking marginalized neighborhoods into a **pernicious feedback loop** disguised as neutral mathematics.
- **Layer 3 — Deep Operational Mechanism:** Break down **O’Neil’s (`2016, Ch. 5`) critique of justice WMDs**:
**(1) Three Defining Traits of a WMD:** **Opacity** (`affected citizens cannot inspect or contest the black-box scoring`), **Scale** (`deployed across whole cities, courts, and parole boards`), and **Damage** (`inflicting harsh real-world harm on jobs, bail, sentencing`).
**(2) Proxy Substitution (`Correlation ≠ Justice`):** Because models cannot directly measure “future crime,” they rely on proxies (`prior police stops, zip codes, family criminal history, employment gaps`)—laundering **structural poverty and racialized policing** into supposedly “objective” risk scores.
**(3) Pernicious Feedback Loops & Collateral Damage:** Predictive policing treats minor arrests as data-fuel justifying hyper-surveillance (`civilian casualties`), while recidivism scores penalize defendants for socio-demographic conditions outside their individual control—**violating individualized justice and democratic accountability**.
- **Layer 4 — Dialectical Objections & Replies:** Proponents of risk-assessment algorithms argue that **human judges are notoriously inconsistent and biased** (`harsher before lunch, harsher against minorities`), so transparent statistical scoring promises fairer, less erratic sentencing. **O’Neil (2016)** does *not* romanticize biased human judges; rather, she warns that **proprietary, un-audited WMDs lock historical bias into automated scale**, removing individualized discretion and masking discrimination under a veneer of mathematical neutrality.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Primary-Text Trap (`O’Neil Ch. 5`):** Notice why O’Neil entitles Chapter 5 *“Civilian Casualties”*: predictive policing and recidivism WMDs claim to target “serious crime” or “objective risk,” yet their **nuisance-arrest proxies and feedback loops** disproportionately sweep innocent or low-income residents (`collateral damage`) into criminal-justice entrapment—illustrating **Broussard’s (2018)** warning about historical data and **Ananny’s (2016)** warning about probability in real institutional action!
- **Recall Anchor:** **O’Neil (2016, Ch. 5):** **WMDs = Opacity + Scale + Damage**; policing/recidivism proxies create **pernicious feedback loops** hurting marginalized communities.

#### Coeckelbergh (2016) & Buolamwini & Gebru (2018): Moral Phenomenology and Intersectional AI Auditing `[Advanced]`
*Primary Source:* Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757; Joy Buolamwini & Timnit Gebru (2018), PMLR (FAT*), pp. 77–91

- **Layer 1 — What Is It?** Unit 4’s closing pair illuminates two complementary dimensions of **human–machine flourishing**: **Mark Coeckelbergh (2016)** investigates the **moral phenomenology of using self-driving cars** (`how automation transforms users’ lived experience of control, trust, vulnerability, and felt responsibility`), while **Joy Buolamwini & Timnit Gebru (2018)** pioneer **intersectional algorithmic auditing** in *Gender Shades*, demonstrating empirically how commercial facial-analysis AI systematically fails darker-skinned women when evaluated only along single demographic axes.
- **Layer 2 — Why It Matters & Intuitive Analogy:** First, picture stepping into a **Level-4 self-driving car** (`Coeckelbergh 2016`): standard AI ethics obsesses exclusively over abstract “trolley dilemmas” (*Swerve left or right?*). Yet as a rider, you suddenly feel weirdly **passive yet anxious**—stripped of steering control while unsure whether *you* are still morally responsible for pedestrians outside! Second, picture a facial-recognition gate unlocking reliably for light-skinned men yet **repeatedly failing to detect a dark-skinned woman (`Buolamwini & Gebru 2018`)**: if the vendor only tested “all women” (`high light-skin count hides dark-skin errors`) or “all dark-skinned users” (`male accuracy hides female errors`), the fatal compounded disparity vanishes completely!
- **Layer 3 — Deep Operational Mechanism:** Synthesize **both essential readings (`Coeckelbergh 2016` + `Buolamwini & Gebru 2018`)**:
**(1) Moral Phenomenology (`Coeckelbergh 2016, pp. 748–757`):** Moving beyond detached legal/consequentialist crash attribution, Coeckelbergh analyzes **first-person lived experience** inside human–automation interfaces: driving involves embodied engagement (`skilled agency`), whereas automated cars split **physical control (`delegated to machine`)** from **felt moral responsibility and vulnerability**, calling for designs that support transparent, humane shared agency.
**(2) Intersectional Evaluation (`Buolamwini & Gebru 2018, pp. 77–91`):** Creating the **Pilot Parliaments Benchmark (`PPB`)** balanced across gender and **Fitzpatrick skin types**, Buolamwini & Gebru audited major commercial gender classifiers—revealing dramatic **intersectional accuracy gaps** where **darker-skinned females suffered far higher error rates** than lighter-skinned males (`demonstrating empirically why intersectionality—Costanza-Chock 2018—must guide technical benchmarking`).
- **Layer 4 — Dialectical Objections & Replies:** Engineers initially objected that commercial accuracy gaps stemmed purely from accidental dataset scarcity rather than bias, or argued that autonomous vehicles vastly reduce total traffic fatalities so users’ anxious phenomenology shouldn’t slow deployment. **Buolamwini & Gebru (2018)** prove that **un-audited benchmarks hide compounded erasure**, making intersectional subgroup testing mandatory; **Coeckelbergh (2016)** insists that **human flourishing requires honoring lived moral agency and relational vulnerability (`echoing Vallor 2024 on human empathy`)**, not merely maximizing aggregate crash statistics.
- **Layer 5 — Expert Frontier & Exam Trap Shield:** **Capstone Bridge Across GE 11:** Notice how **Buolamwini & Gebru (2018)** operationalize **Costanza-Chock’s (2018)** *intersectional feminism* inside ML evaluation (`Unit 3 → Unit 4`), while **Coeckelbergh (2016)** links *first-person moral phenomenology* back to **Redaelli’s (2023)** relational STS (`Unit 1 → Unit 4`) and **Vallor’s (2016, 2024)** concern for cultivating human moral agency rather than atrophying it in the “AI mirror”!
- **Recall Anchor:** **Coeckelbergh (2016):** lived **moral phenomenology** (`agency, trust, responsibility` beyond trolley problems); **Buolamwini & Gebru (2018):** **intersectional subgroup auditing** (`Gender Shades / PPB`) exposes compounded erasure.

#### Argument Reconstructions (Unit 4)

##### Cathy O’Neil’s Feedback-Loop Argument Against Big-Data Justice WMDs (*Cathy O’Neil*, O’Neil (2016), “Civilian casualties: Justice in the age of big data” (Ch. 5), Weapons of Math Destruction)
1. Predictive policing and algorithmic recidivism models rely on historical arrest records, neighborhood zip codes, and socioeconomic proxies rather than unbiased measures of actual criminal culpability.
2. Because deployed models operate at broad institutional scale and behind proprietary opacity, affected citizens cannot inspect or challenge distorted scoring.
3. Concentrating police patrols on historically over-policed neighborhoods generates higher minor-offense arrest counts, which are then fed back into the model as confirming “evidence” of elevated risk.
- **Bridge Inference:** Self-Fulfilling Amplification Rule: Any opaque, large-scale predictive system that treats downstream consequences of biased enforcement as independent input data amplifies systemic injustice.
- **Conclusion (⊢):** Therefore, predictive justice WMDs manufacture pernicious feedback loops that intensify racial and socioeconomic inequality while undermining democratic fairness.
- **Classic Objection:** Statistical models remove individual judicial whims and evaluate all defendants under uniform mathematical weights, reducing idiosyncratic human prejudice.
- **Counter-Reply:** Uniformity across biased proxies does not yield fairness; mathematical standardization simply masks structural discrimination behind apparent objectivity and forecloses individualized accountability.

##### Buolamwini & Gebru’s Intersectional Auditing Argument + Coeckelbergh’s Phenomenological Bridge (*Joy Buolamwini & Timnit Gebru; Mark Coeckelbergh*, Buolamwini & Gebru (2018), PMLR pp. 77–91; Coeckelbergh (2016), Applied AI, 30(8), 748–757)
1. Commercial AI systems evaluated solely on aggregate accuracy or single-axis demographic metrics (`race alone or gender alone`) can register high overall performance while failing dramatically on intersectional subgroups (`such as darker-skinned women in Gender Shades`).
2. Likewise, ethical evaluations of autonomous interfaces (`such as self-driving cars`) focused solely on abstract legal liability or aggregate statistics overlook how systems reshape users’ lived moral phenomenology of agency, trust, and responsibility.
3. Human flourishing at the human–machine interface requires both equitable technical performance across all intersecting identities and interfaces preserving meaningful human moral agency.
- **Bridge Inference:** Dual Flourishing Criterion: Designing AI for human flourishing requires both intersectionally disaggregated empirical audits and phenomenological sensitivity to lived human responsibility.
- **Conclusion (⊢):** Therefore, evaluating human–machine interfaces adequately demands intersectional benchmarking (`Gender Shades`) alongside moral-phenomenological analysis (`Coeckelbergh`) rather than aggregate metrics or abstract crash calculus alone.
- **Classic Objection:** Increasing subgroup dataset collection (`for intersectional audits`) raises privacy/surveillance risks for marginalized communities, while user discomfort around autonomous cars may fade with familiarity.
- **Counter-Reply:** Intersectional auditing demands ethical, consent-respecting data governance rather than non-consensual scraping (`linking back to Design Justice`); and even familiar automation must remain accountable to how it reshapes human moral agency rather than numbing responsibility.

#### Technical Lexicon (Unit 4)

| Term | Tradition | Literal Sense | Technical Meaning | Source |
|---|---|---|---|---|
| **Dark Patterns (Deceptive Interface Ontology)** | HCI Ethics, Design & Consumer Law | Interface tricks steering users against their own intent | Design choices organized across high-, meso-, and low-level categories (`Gray & Mildner 2023`) that manipulate cognitive biases, obscure consent, or erect asymmetric friction (`obstruction, sneaking, forced action`) to subvert user autonomy. | Gray & Mildner (2023), Behaviour & Information Technology, 42(sup1), 1–22 |
| **Weapons of Math Destruction (WMDs) (O’Neil’s Diagnostic Category)** | Data Ethics & Political Philosophy | Harmful large-scale, opaque algorithmic scoring models | Algorithmic systems defined by Opacity, Scale, and Damage (`O’Neil 2016`) that replace missing ground truth with biased proxies and generate self-reinforcing feedback loops worsening inequality. | O’Neil (2016), Weapons of Math Destruction, Ch. 5 |
| **Moral Phenomenology (First-Person Experiential Ethics)** | Phenomenology & Philosophy of Technology | Analysis of how moral agency and responsibility feel in lived experience | Mark Coeckelbergh’s examination of how interacting with autonomous systems (`e.g., self-driving cars`) alters lived perceptions of vulnerability, bodily skill, trust, control, and felt responsibility beyond purely third-person legal rules. | Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757 |
| **Intersectional Accuracy Disparity (Disaggregated Fairness Audit Metric)** | Algorithmic Fairness & Critical Race/Gender Studies | Compounded error gap across intersecting identity categories | Performance disparities exposed when evaluation datasets (`like Gender Shades’ Pilot Parliaments Benchmark`) disaggregate simultaneously by multiple axes (`e.g., Fitzpatrick skin type × gender`), uncovering severe accuracy failures masked by aggregate or single-axis scores. | Buolamwini & Gebru (2018), PMLR (FAT*), pp. 77–91 |

---

## 3. Multiple-Choice Question Bank (20 Items)

### Q1. [Unit 1 · Basic · Conceptual] Philosophy of AI: Narrow vs. General AI & Paradigms (Müller 2025)
*Source: Vincent C. Müller (2025), “Philosophy of AI: A structured overview”, pp. 14–30*

According to **Vincent C. Müller (2025)**, which distinction accurately separates contemporary deployed Machine Learning systems from hypothetical **Artificial General Intelligence (`AGI`)**?

- **(A)** Contemporary AI systems are **Narrow (`Weak`) AI** achieving high competence inside bounded domains via statistical or rule-based optimization without broad human-like understanding or phenomenal consciousness.
- **(B)** Contemporary AI systems already possess **Strong AI** intentionality whenever their deep neural networks exceed human speed on benchmark classification tests.
- **(C)** Narrow AI relies exclusively on hand-coded **Symbolic logic (`GOFAI`)**, whereas **AGI** is defined purely by having more than three hidden neural layers.
- **(D)** Philosophy of AI holds that functional problem-solving inside narrow tasks automatically settles the question of moral personhood.

**Correct Answer:** **(A)** — **Müller (2025, pp. 14–30)** clarifies that present-day deployed systems—including deep neural models—remain **Narrow (`Weak`) AI**: powerful inside bounded statistical or rule-governed tasks without possessing general cross-domain comprehension or verified conscious mind (`Strong AI`).
**Key Takeaway:** Never conflate superhuman narrow statistical performance with general intelligence (`AGI`), semantic understanding, or conscious personhood.

- *Distractor (B) — Performance-to-Mind Equivocation:* High benchmark fluency makes neural models appear generally intelligent to casual observers. **Refutation:** Müller explicitly distinguishes bounded behavioral competence from genuine intentionality and general cognition.
- *Distractor (C) — Architecture-to-AGI Confusion:* Mixes up Symbolic vs. Sub-Symbolic architectures with Narrow vs. General AI. **Refutation:** Deep neural networks are sub-symbolic yet remain Narrow AI; layer count does not define AGI.
- *Distractor (D) — Functionalism Shortcut:* Assumes any capable artifact automatically acquires moral personhood. **Refutation:** Whether narrow computational competence grounds moral status is precisely an open philosophical debate examined in Redaelli (2023).

### Q2. [Unit 1 · Intermediate · Primary-Text] Machine Learning & Technochauvinism (Broussard 2018)
*Source: Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121*

In *“Machine Learning: The DL on ML”* (`2018, pp. 87–121`), what does **Meredith Broussard** designate by the term **“technochauvinism”**?

- **(A)** The scientific consensus that computers should never be used in journalism, healthcare, or public administration.
- **(B)** The unfounded ideological assumption that computational and data-driven solutions are inherently superior, more objective, and more reliable than human judgment.
- **(C)** The technical requirement that supervised Machine Learning models must separate training data from held-out test data.
- **(D)** The mathematical proof that Deep Learning networks uncover causal physical laws rather than statistical correlations.

**Correct Answer:** **(B)** — **Broussard (2018, pp. 87–121)** coins **technochauvinism** to diagnose the misplaced faith that technological/computational fixes are always superior to human, qualitative, or institutional judgment—ignoring that ML only performs statistical pattern-matching over historical data.
**Key Takeaway:** Rejecting technochauvinism means matching computers to formalizable tasks while preserving human accountability for normative social judgments.

- *Distractor (A) — Anti-Tech Luddite Caricature:* Critiquing Silicon Valley hype is often misread as hating all software. **Refutation:** Broussard is a software developer who advocates appropriate computing while criticizing blind faith in automation.
- *Distractor (C) — Technical Method Substitution:* Quotes an authentic ML concept (`train/test split`) discussed in the chapter. **Refutation:** Train/test splitting is good ML hygiene, whereas technochauvinism is a normative ideological bias.
- *Distractor (D) — Causal-Correlation Inversion:* Supporters often market ML as discovering deep causal truths. **Refutation:** Broussard stresses that ML captures statistical correlations in historical datasets, not genuine causal or semantic comprehension.

### Q3. [Unit 1 · Advanced · Assertion-Reason] Moral Status of AI in STS (Redaelli 2023)
*Source: Riccardo Redaelli (2023), Discover Artificial Intelligence, 3(1), 25*

**Assertion `[A]`:** In **Riccardo Redaelli’s (2023)** comparative STS analysis, **relational approaches** evaluate the moral status of AI without making verified intrinsic consciousness the sole necessary criterion.
**Reason `[R]`:** Because internal phenomenal properties (`sentience, qualia`) face the **problem of other minds** and anthropocentric bias, STS relational trends locate moral attribution within concrete human–machine interactions and socio-technical practices.

- **(A)** `[A]` is true, but `[R]` is false.
- **(B)** `[A]` is false, but `[R]` is true.
- **(C)** Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.
- **(D)** Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.

**Correct Answer:** **(C)** — **Redaelli (2023)** shows that STS relational frameworks move away from purely properties-based checklists (`consciousness/sentience`) precisely because intrinsic inner states are epistemically elusive (`other minds`) and anthropocentrically framed, whereas ethical significance visibly emerges in socio-technical mediation.
**Key Takeaway:** Relational STS shifts the moral-status question from “What hidden qualia reside inside silicon?” to “What moral relations and duties emerge between humans and AI?”

- *Distractor (A) — Properties-Only Restriction:* Traditional ethics assumes only intrinsic sentience can explain moral standing. **Refutation:** Redaelli explicitly documents the epistemic other-minds and anthropocentrism critiques driving STS’s relational turn.
- *Distractor (B) — Assertion Denial:* Misreads STS relationalism as claiming AI possesses intrinsic human consciousness. **Refutation:** Relationalism deliberately avoids grounding moral status solely in intrinsic consciousness.
- *Distractor (D) — Explanatory Link Severance:* Treats both claims as disconnected historical facts. **Refutation:** The epistemic and anthropocentric limits of intrinsic properties are the exact motivation explaining why relational STS arose.

### Q4. [Unit 1 · Expert · Formal-Logic] Properties-Based vs. Relational Moral Status Logic (Redaelli 2023)
*Source: Redaelli (2023), Discover Artificial Intelligence, 3(1), 25*

Let `I(x)` mean “`x` possesses verified intrinsic sentience/consciousness,” `R(x)` mean “`x` occupies morally salient socio-technical relations,” and `M(x)` mean “`x` warrants ethical consideration/status.” Which formal conditional accurately distinguishes **strict properties-based moral status** from **Redaelli’s (2023) relational STS alternative**?

- **(A)** Properties-based asserts `∀x (R(x) → I(x))`, whereas relational STS asserts `∀x (M(x) ↔ ¬I(x))`.
- **(B)** Properties-based asserts `∃x (M(x) ∧ ¬I(x))`, whereas relational STS asserts `∀x (M(x) → I(x))`.
- **(C)** Both theories assert `∀x (M(x) ↔ (I(x) ∧ R(x)))` and differ only on programming languages.
- **(D)** Properties-based restricts moral standing via `∀x (M(x) → I(x))`, whereas relational STS allows `∃x (R(x) ∧ ¬I(x) ∧ M(x))` without requiring verified inner sentience.

**Correct Answer:** **(D)** — Strict properties-based ethics makes verified intrinsic capacities (`I(x)`) a **necessary condition** for moral standing (`∀x (M(x) → I(x))`). By contrast, relational STS (`Redaelli 2023`) permits socio-technical relations (`R(x)`) to confer forms of ethical consideration (`M(x)`) even when `¬I(x)` (`no verified inner sentience`).
**Key Takeaway:** Logically, relational STS denies that intrinsic sentience is a strict necessary condition (`M → I`) for all morally significant standing in socio-technical networks.

- *Distractor (A) — Absurd Exclusion of Sentient Beings:* Contains standard universal quantifiers and negation. **Refutation:** `M(x) ↔ ¬I(x)` absurdly implies sentient humans lack moral status!
- *Distractor (B) — Theory Reversal Trap:* Uses the exact two candidate formulas in swapped positions. **Refutation:** Swaps properties-based (`requiring I`) with relational STS (`allowing M without I`).
- *Distractor (C) — False Consensus Collapse:* Suggests a tidy biconditional combining both camps. **Refutation:** Properties-based vs. relational paradigms hold genuinely competing ontological criteria for moral status, not mere coding differences.

### Q5. [Unit 1 · Intermediate · Multi-Statement] Machine Learning, Deep Learning & Epistemic Limits (Broussard 2018; Müller 2025)
*Source: Broussard (2018, pp. 87–121); Müller (2025, pp. 14–30)*

Consider the following statements regarding **Big Data, Machine Learning (`ML`), and Deep Learning (`DL`)**:
**I.** Supervised ML optimizes mathematical weights over historical training examples rather than grasping semantic meaning.
**II.** Scaling up training datasets automatically eliminates structural bias embedded in social records.
**III.** Multi-layer Deep Learning models often gain predictive accuracy at the expense of human-readable transparency (`black-box opacity`).
Which statements are **correct**?

- **(A)** **I and III only**
- **(B)** **I and II only**
- **(C)** **II and III only**
- **(D)** **I, II, and III**

**Correct Answer:** **(A)** — Statements **I** and **III** accurately summarize **Broussard (2018)** and **Müller (2025)**: ML learns statistical weights without understanding, and Deep Learning increases predictive power while deepening opacity. Statement **II** is false—more biased historical data scales bias rather than curing it.
**Key Takeaway:** Big Data scales patterns (`including historical prejudice`); it does not create semantic insight or automatic fairness.

- *Distractor (B) — Big-Data Purification Myth:* Popular data-science rhetoric claims “noise cancels out at scale.” **Refutation:** Systematic institutional bias in historical training data is reinforced—not cancelled—by larger biased samples (`Broussard 2018`).
- *Distractor (C) — Omission of Statistical Weighting:* Accepts DL opacity while mistakenly trusting Big Data neutrality. **Refutation:** Both ignores I (`core ML mechanism`) and wrongly endorses II (`biased data neutrality`).
- *Distractor (D) — Uncritical Inclusion:* All three phrases sound technical and plausible. **Refutation:** Statement II directly contradicts Broussard’s core critique of technochauvinism and historical training data.

### Q6. [Unit 2 · Basic · Conceptual] AI Codes of Ethics & The Translation Gap (Boddington 2017)
*Source: Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence*

According to **Paula Boddington (2017)**, why do brief, high-level aspirational AI principles frequently fall short in engineering practice?

- **(A)** Because engineers are philosophically incapable of understanding words like “fairness” or “autonomy.”
- **(B)** Because a **translation gap** separates contested, context-sensitive ethical concepts from operational software specifications, especially absent institutional enforcement or professional licensing.
- **(C)** Because traditional fields like medicine and law also prohibit written codes of ethics.
- **(D)** Because AI software changes so slowly that ethical codes remain permanently obsolete after one update.

**Correct Answer:** **(B)** — **Boddington (2017)** highlights that AI spans diverse, non-licensed industries where abstract ethical terms (`fairness, dignity`) require rigorous interdisciplinary translation into concrete design practices, institutional backing, and living governance.
**Key Takeaway:** A workable code of AI ethics must bridge abstract philosophy, technical specification, and enforceable institutional structure.

- *Distractor (A) — Disciplinary Stereotype:* Frames the problem as personal intellectual deficiency among engineers. **Refutation:** Boddington diagnoses a structural interdisciplinary translation problem, not individual incompetence.
- *Distractor (C) — Historical Inversion:* Mentioning medicine and law echoes Boddington’s comparison. **Refutation:** Boddington contrasts AI with medicine/law precisely because those fields *do* have established fiduciary codes and licensing.
- *Distractor (D) — Speed Polarity Error:* Mentions pace of technological change. **Refutation:** AI changes *rapidly* (not slowly), requiring adaptable governance rather than rigid one-time checklists.

### Q7. [Unit 2 · Intermediate · Primary-Text] Ethics of Algorithms: Four Dimensions (Ananny 2016)
*Source: Mike Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117*

In *“Toward an Ethics of Algorithms”* (`2016`), **Mike Ananny** argues that algorithms must be analyzed as **networked socio-technical assemblages** rather than isolated lines of code, structuring his ethical framework around which exact quartet of concepts?

- **(A)** Efficiency, Scalability, Profitability, and Automation.
- **(B)** Consent, Encryption, Ownership, and Liability.
- **(C)** **Convening, Observation, Probability, and Timeliness.**
- **(D)** Syntax, Semantics, Pragmatics, and Teleology.

**Correct Answer:** **(C)** — **Ananny (2016, pp. 93–117)** explicitly anchors his ethics of algorithmic assemblages in **convening** (`who is assembled/excluded`), **observation** (`what becomes visible/invisible`), **probability** (`governing futures via statistical likelihoods`), and **timeliness** (`compressed temporal pacing`).
**Key Takeaway:** Ananny’s four concepts expose how algorithmic power works socially and temporally, far beyond static source-code inspection.

- *Distractor (A) — Engineering-Optimization Quartet:* Reflects standard commercial software metrics. **Refutation:** These are corporate/performance goals, not Ananny’s normative STS categories.
- *Distractor (B) — Standard Data-Privacy Quartet:* Common legal keywords in data-protection policy. **Refutation:** Ananny deliberately goes beyond narrow legal privacy terms to socio-technical assemblage dynamics.
- *Distractor (D) — Philosophy of Language Quartet:* Familiar semiotic categories from general philosophy. **Refutation:** Does not appear in Ananny’s 2016 subtitle or analytical framework.

### Q8. [Unit 2 · Advanced · Assertion-Reason] Meta-Ethical Evaluation of AI Guidelines (Hagendorff 2020)
*Source: Thilo Hagendorff (2020), Minds and Machines, 30(1), 99–120*

**Assertion `[A]`:** **Thilo Hagendorff (2020)** concludes that dominant AI ethics guidelines frequently function as **“ethics washing”** rather than effective behavioral governance.
**Reason `[R]`:** Because most guidelines consist of unenforceable, abstract **deontological principle-checklists** lacking legal sanctions, technical operationalization, and cultivation of **virtue-ethical moral sensitivity**, organizations can endorse them rhetorically without changing harmful incentives.

- **(A)** `[A]` is true, but `[R]` is false.
- **(B)** `[A]` is false, but `[R]` is true.
- **(C)** Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.
- **(D)** Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.

**Correct Answer:** **(D)** — **Hagendorff (2020, pp. 99–120)** demonstrates that the absence of binding enforcement mechanisms, omitted structural issues, and reliance on purely abstract rule-lists (`rather than virtue-ethical agency and binding law`) enable corporations to instrumentalize ethics guidelines as **ethics washing**.
**Key Takeaway:** Normative slogans without institutional teeth and moral-psychological grounding invite cosmetic ethics washing.

- *Distractor (A) — Missing Mechanism Rejection:* Accepts the famous buzzword “ethics washing” while missing Hagendorff’s meta-ethical diagnosis. **Refutation:** Hagendorff explicitly contrasts deontological rule-lists against virtue ethics and binding mechanisms in explaining why guidelines fail.
- *Distractor (B) — Optimistic Policy Reading:* Assumes guidelines generally succeed whenever principles overlap. **Refutation:** Hagendorff’s central finding is precisely the principle–practice failure and ethics washing risk.
- *Distractor (C) — Causal Disconnect Error:* Misreads `[R]` as an unrelated philosophical remark. **Refutation:** Unenforceable, deontologically abstract framing is the exact structural cause allowing ethics washing to operate.

### Q9. [Unit 2 · Expert · Multi-Statement] Meta-Normative Synthesis (Boddington 2017; Ananny 2016; Hagendorff 2020)
*Source: Boddington (2017); Ananny (2016); Hagendorff (2020)*

Evaluate the following **meta-normative** claims across Unit 2:
**I.** **Hagendorff (2020)** observes that while accountability, privacy, and fairness recur widely across AI guidelines, labor exploitation, ecological costs, and autonomous warfare receive comparatively sparse attention.
**II.** **Ananny’s (2016)** focus on **timeliness** highlights how high-speed algorithmic decisions can foreclose slow democratic deliberation and human moral reflection.
**III.** Both **Boddington (2017)** and **Hagendorff (2020)** argue that purely voluntary aspirational codes automatically guarantee ethical AI compliance without institutional or legal support.
Which statements are **correct**?

- **(A)** **I and II only**
- **(B)** **II and III only**
- **(C)** **I and III only**
- **(D)** **I, II, and III**

**Correct Answer:** **(A)** — Statements **I** (`Hagendorff’s empirical audit of omissions`) and **II** (`Ananny’s temporal critique`) are exact. Statement **III** flatly contradicts both **Boddington (2017)** and **Hagendorff (2020)**, both of whom expose the inadequacy of purely voluntary aspirational slogans.
**Key Takeaway:** Unit 2 converges on a shared warning: voluntary high-level slogans cannot substitute for socio-technical scrutiny, binding governance, and situated moral agency.

- *Distractor (B) — Voluntarism Illusion:* Confuses “discussing codes” with “believing voluntary codes suffice.” **Refutation:** Both Boddington and Hagendorff critique the weakness of purely voluntary aspirational codes.
- *Distractor (C) — Missed Temporal Dimension:* Drops II while wrongly accepting III. **Refutation:** Timeliness is one of Ananny’s four core analytical dimensions; III is false.
- *Distractor (D) — Blanket Endorsement Trap:* All statements cite authentic author names. **Refutation:** Statement III reverses the central critical thesis of both Boddington and Hagendorff.

### Q10. [Unit 2 · Advanced · Formal-Logic] Meta-Ethical Efficacy of AI Guidelines (Hagendorff 2020)
*Source: Hagendorff (2020), Minds and Machines, 30(1), 99–120*

Let `P` = “Publishing abstract AI principles,” `E` = “Binding legal/institutional enforcement,” `V` = “Practitioner virtue-ethical moral sensitivity,” and `G` = “Effective ethical restraint on AI deployment.” Which logical structure captures **Hagendorff’s (2020)** meta-ethical critique of voluntary principle-only guidelines?

- **(A)** `P → G` holds universally (`abstract principles alone suffice for ethical restraint`).
- **(B)** `(P ∧ ¬E ∧ ¬V) ⊬ G`, because voluntary principles absent enforcement (`E`) and situated virtue-ethical agency (`V`) permit ethics washing rather than reliable restraint (`G`).
- **(C)** `G → ¬P`, meaning ethical governance requires banning all written moral principles.
- **(D)** `E ↔ ¬V`, meaning legal enforcement and virtue ethics are mutually exclusive.

**Correct Answer:** **(B)** — **Hagendorff (2020)** diagnoses why `P` alone (`publishing non-binding deontological rules`) fails to entail `G` (`effective restraint`) when `¬E` (`no sanctions/enforcement`) and `¬V` (`lack of situational moral perception and virtue`).
**Key Takeaway:** Critiquing principle-only checklists does not reject written norms (`G → ¬P` is false); it proves `P` alone is insufficient without `E` and `V`.

- *Distractor (A) — Naive Code Optimism:* Represents the exact corporate assumption Hagendorff refutes. **Refutation:** Hagendorff’s empirical evaluation demonstrates that `P` alone does not yield `G`.
- *Distractor (C) — Anti-Normative Overreaction:* Confuses critiquing weak checklists with banning all ethical statements. **Refutation:** Hagendorff advocates stronger, virtue-informed and legally backed governance, not silence.
- *Distractor (D) — False Dichotomy (Law vs. Virtue):* Pits institutional regulation against personal character as incompatible rivals. **Refutation:** Hagendorff argues both structural accountability (`E`) and virtue-ethical dispositions (`V`) work complementarily.

### Q11. [Unit 3 · Basic · Conceptual] Value Sensitive Design: Direct vs. Indirect Stakeholders (Friedman, Kahn & Borning 2002)
*Source: Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8*

In **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`), who counts as an **“indirect stakeholder”** of an AI hiring or medical-triage platform?

- **(A)** Only software engineers who maintain the backend database and user interface.
- **(B)** Only paying corporate subscribers who operate the software dashboard daily.
- **(C)** Individuals or communities who **never directly interact with the software interface**, yet experience material, privacy, or justice impacts from its outputs (`e.g., screened job applicants or patients`).
- **(D)** External government auditors who write conceptual philosophy textbooks unrelated to the system.

**Correct Answer:** **(C)** — **Friedman, Kahn & Borning (2002, pp. 1–8)** define **indirect stakeholders** as those affected by a technology’s deployment despite having no direct hands-on interaction with the interface—a crucial safeguard against narrow “end-user only” UX design.
**Key Takeaway:** VSD expands moral accountability beyond paying customers (`direct users`) to everyone impacted downstream (`indirect stakeholders`).

- *Distractor (A) — Developer-Only Boundary:* Developers touch the codebase closely. **Refutation:** System builders are not the definition of indirect non-interacting affected parties.
- *Distractor (B) — Direct-Stakeholder Confusion:* Paying operators are the most obvious stakeholders. **Refutation:** Hands-on operators are **direct** stakeholders, the exact contrast class to indirect stakeholders.
- *Distractor (D) — Unrelated-Observer Drift:* Sounds like “outside the system.” **Refutation:** Indirect stakeholders are causally affected by the system’s operation, not detached textbook writers.

### Q12. [Unit 3 · Intermediate · Primary-Text] Design Justice & Matrix of Domination (Costanza-Chock 2018)
*Source: Sasha Costanza-Chock (2018), DRS International Conference Proceedings, pp. 1–15*

In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`2018`), why does **Sasha Costanza-Chock** critique mainstream **“universal design”** and unchecked **user-centered design**?

- **(A)** Because digital interfaces should avoid serving disabled or non-English-speaking users entirely.
- **(B)** Because visual aesthetics are completely irrelevant to social justice movements.
- **(C)** Because designers should ignore community feedback in order to maximize computational speed.
- **(D)** Because assuming an unmarked “universal” user silently centers privileged norms across the **matrix of domination** (`race, class, gender, disability`), reproducing harm unless directly impacted marginalized communities lead design.

**Correct Answer:** **(D)** — **Costanza-Chock (2018, pp. 1–15)** draws on Black feminist intersectionality (`Patricia Hill Collins’s matrix of domination`) to show that unmarked “universal” defaults privilege dominant groups and treat marginalized lives as costly edge cases—requiring community-led participatory design (`“nothing about us without us”`).
**Key Takeaway:** Design Justice replaces “designing for an imaginary universal user” with accountable, marginalized-led co-design.

- *Distractor (A) — Exclusionary Inversion:* Misreads a critique of the word “universal” as rejecting accessibility. **Refutation:** Design Justice champions disability justice and marginalized inclusion *against* false one-size-fits-all norms.
- *Distractor (B) — Anti-Design Reduction:* Pits politics against craft. **Refutation:** Costanza-Chock treats design craft as deeply political, not irrelevant.
- *Distractor (C) — Technocratic Inversion:* Asserts the opposite of participatory design. **Refutation:** Design Justice explicitly centers impacted communities’ experiential expertise over solitary expert speed.

### Q13. [Unit 3 · Advanced · Assertion-Reason] VSD’s Interactional Stance (Friedman, Kahn & Borning 2002)
*Source: Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8*

**Assertion `[A]`:** **Value Sensitive Design (`VSD`)** adopts an **interactional position** rejecting both technological determinism and pure social-constructivist value-neutrality.
**Reason `[R]`:** Technical design features meaningfully support or hinder values like privacy and autonomy, yet those values also materialize dynamically through how diverse human communities interpret, appropriate, and reshape the technology in use.

- **(A)** Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.
- **(B)** Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.
- **(C)** `[A]` is true, but `[R]` is false.
- **(D)** `[A]` is false, but `[R]` is true.

**Correct Answer:** **(A)** — **Friedman, Kahn & Borning (2002)** define VSD explicitly as **interactional**: rejecting *technological determinism* (`architecture alone fixes society`) and *value-neutrality* (`“guns/code don’t act—only humans do”`) because material affordances and human social contexts co-shape realized values.
**Key Takeaway:** VSD’s interactional stance explains *why* engineering choices matter morally without claiming code determines human life single-handedly.

- *Distractor (B) — Explanatory Disconnect:* Acknowledges both sentences yet overlooks their logical bridge. **Refutation:** Co-shaping between technical affordances and human use is the exact definition of VSD’s interactional stance.
- *Distractor (C) — Hard Determinist Denial:* Assumes only code (`or only society`) controls outcomes. **Refutation:** VSD explicitly argues both technical properties and user appropriation jointly shape realized values.
- *Distractor (D) — Terminological Rejection:* Forgets VSD’s technical label “interactional.” **Refutation:** Friedman, Kahn & Borning explicitly articulate an interactional theory of values in technology.

### Q14. [Unit 3 · Expert · Multi-Statement] Comparing VSD (2002) and Design Justice (2018)
*Source: Friedman, Kahn & Borning (2002); Costanza-Chock (2018)*

Compare **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) with **Design Justice** (`Costanza-Chock 2018`):
**I.** Both frameworks reject the claim that AI and digital systems are ethically neutral tools.
**II.** Classical VSD centers expert-orchestrated balancing among direct/indirect stakeholder values, whereas Design Justice explicitly prioritizes **power redistribution** and **marginalized community leadership** across the matrix of domination.
**III.** Design Justice forbids using any empirical or technical methods when auditing harmful algorithms.
Which statements are **correct**?

- **(A)** **I only**
- **(B)** **I and II only**
- **(C)** **II and III only**
- **(D)** **I, II, and III**

**Correct Answer:** **(B)** — Statements **I** and **II** pinpoint both the shared anti-neutrality premise and the decisive political divergence between VSD (`stakeholder value-balancing`) and Design Justice (`structural power redistribution and community-led accountability`). Statement **III** is false—Design Justice draws heavily on empirical audits (`e.g., Buolamwini & Gebru 2018`) and community-guided technical redesign.
**Key Takeaway:** Compare VSD and Design Justice with nuance: shared anti-neutrality, distinct theories of power and design governance.

- *Distractor (A) — Incomplete Comparison:* I is clearly true, tempting cautious students to stop early. **Refutation:** Ignores II, which states the exact canonical contrast between VSD and Design Justice.
- *Distractor (C) — Anti-Empirical Myth:* Assumes political frameworks oppose empirical technical auditing. **Refutation:** Statement III is false; intersectional frameworks actively combine community leadership with empirical audits.
- *Distractor (D) — All-True Trap:* Standard multi-statement lure when I and II are strong. **Refutation:** Statement III falsely claims Design Justice bans empirical/technical methods.

### Q15. [Unit 3 · Intermediate · Conceptual] VSD’s Iterative Tripartite Methodology (Friedman, Kahn & Borning 2002)
*Source: Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8*

How do **Conceptual, Empirical, and Technical investigations** relate inside **Friedman, Kahn & Borning’s (2002)** **Value Sensitive Design** methodology?

- **(A)** They operate in a strict one-way waterfall where Conceptual analysis terminates permanently before any code is inspected.
- **(B)** Empirical investigation replaces both Conceptual clarification and Technical engineering altogether.
- **(C)** They form an **iterative, mutually informing tripartite loop** in which philosophical value clarification, empirical fieldwork with users, and technical architecture analysis continuously reshape one another.
- **(D)** Technical investigations are strictly retrospective and may never guide prospective system design.

**Correct Answer:** **(C)** — **Friedman, Kahn & Borning (2002)** explicitly stress that VSD’s three investigations (`Conceptual, Empirical, Technical`) are **iterative and integrative**, feeding discoveries back across philosophical framing, lived human studies, and proactive architectural engineering.
**Key Takeaway:** VSD is a continuous tripartite loop, never a rigid sequential waterfall or post-hoc audit alone.

- *Distractor (A) — Linear Waterfall Misreading:* Three numbered headings look like a strict chronological sequence. **Refutation:** VSD explicitly rejects rigid one-way sequencing in favor of iterative mutual feedback.
- *Distractor (B) — Empirical Reductionism:* Social scientists sometimes treat user surveys as sufficient for ethics. **Refutation:** VSD insists empirical facts (`what users do`) cannot settle normative conceptual clarification or technical redesign alone.
- *Distractor (D) — Retrospective-Only Error:* Mentions retrospective analysis, which is half of technical investigation. **Refutation:** VSD’s technical investigation explicitly covers *both* retrospective auditing and **prospective** design.

### Q16. [Unit 4 · Basic · Conceptual] Ontology of Dark Patterns (Gray & Mildner 2023)
*Source: Colin M. Gray & Thomas Mildner (2023), Behaviour & Information Technology, 42(sup1), 1–22*

What primary philosophical and practical problem does **Gray & Mildner’s (2023)** **Ontology of Dark Patterns** address?

- **(A)** Teaching graphic designers how to increase ad-click conversion through hidden subscription traps.
- **(B)** Proving that all user-interface friction—including safety confirmations before deleting files—is unethical.
- **(C)** Replacing human-computer interaction (`HCI`) scholarship entirely with Deep Learning hardware benchmarks.
- **(D)** Consolidating fragmented UX, ethical, and legal taxonomies into a shared **multi-level ontology** of deceptive, autonomy-subverting interface designs to enable **transdisciplinary action** and regulation.

**Correct Answer:** **(D)** — **Gray & Mildner (2023, pp. 1–22)** construct a rigorous, multi-level ontology (`high-, meso-, and low-level patterns`) so HCI researchers, ethicists, and legal regulators share precise definitions of how interfaces coerce, deceive, or manipulate user autonomy.
**Key Takeaway:** Shared ontological precision turns scattered complaints about manipulative UI into actionable ethics and enforceable law.

- *Distractor (A) — Purpose Inversion:* Refers to real dark-pattern tactics (`hidden subscriptions`). **Refutation:** Gray & Mildner diagnose and combat dark patterns—they do not promote deceptive conversion.
- *Distractor (B) — Over-Broad Friction Fallacy:* Assumes any design friction equals manipulation. **Refutation:** Beneficial friction protects user deliberation; dark patterns exploit asymmetry against user interests.
- *Distractor (C) — Disciplinary Erasure:* Drops “Deep Learning” as an AI-course distractor. **Refutation:** Their ontology bridges HCI, ethics, and law rather than replacing HCI with hardware benchmarks.

### Q17. [Unit 4 · Intermediate · Primary-Text] Weapons of Math Destruction & Justice Feedback Loops (O’Neil 2016, Ch. 5)
*Source: Cathy O’Neil (2016), Weapons of Math Destruction, Chapter 5 (“Civilian Casualties”)*

In Chapter 5 (*“Civilian Casualties: Justice in the Age of Big Data”*, `2016`), how does **Cathy O’Neil** explain the systemic injustice produced by predictive policing and recidivism models?

- **(A)** They combine **opacity, scale, and damage** (`WMDs`) and rely on **biased historical proxies** (`nuisance arrests, zip codes`), generating **pernicious feedback loops** that intensify surveillance and harsh sentencing in marginalized communities.
- **(B)** They expose judges to excessive face-to-face empathy with defendants, resulting in overly lenient sentences.
- **(C)** They delete all prior arrest data from police databases and assign random patrol routes uniformly across every wealthy neighborhood.
- **(D)** They are fully transparent open-source algorithms whose source code every defendant inspects and vetoes in open court.

**Correct Answer:** **(A)** — **O’Neil (2016, Ch. 5)** demonstrates how predictive policing and recidivism scoring exhibit the three WMD hallmarks (**opacity, scale, damage**), laundering historical policing disparities and socioeconomic proxies into self-reinforcing **feedback loops** of disproportionate punishment.
**Key Takeaway:** When biased enforcement outputs become tomorrow’s predictive inputs, algorithms manufacture self-fulfilling inequality.

- *Distractor (B) — Empathy-Surplus Inversion:* Sounds like a critique of emotional bias. **Refutation:** O’Neil critiques detached, punitive algorithmic scoring—not excessive judicial empathy.
- *Distractor (C) — Historical Data Erasure:* Describes a counterfactual randomization. **Refutation:** Predictive policing relies heavily on historical arrest concentrations, concentrating patrols on marginalized blocks.
- *Distractor (D) — Transparency Fantasy:* Describes an ideal open-source court tool. **Refutation:** Opacity (`black-box proprietary scoring unchallengeable by defendants`) is a defining feature of O’Neil’s WMDs.

### Q18. [Unit 4 · Advanced · Assertion-Reason] Moral Phenomenology of Self-Driving Cars (Coeckelbergh 2016)
*Source: Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757*

**Assertion `[A]`:** **Mark Coeckelbergh (2016)** argues that ethical analysis of self-driving cars cannot be restricted to third-person legal liability or abstract “trolley-problem” crash calculations.
**Reason `[R]`:** Using automated vehicles transforms the rider’s **moral phenomenology**—altering lived embodied agency, vulnerability, trust, and how moral responsibility is experienced in human–machine interaction.

- **(A)** `[A]` is true, but `[R]` is false.
- **(B)** Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.
- **(C)** Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.
- **(D)** `[A]` is false, but `[R]` is true.

**Correct Answer:** **(B)** — **Coeckelbergh (2016, pp. 748–757)** pioneers a **moral phenomenology** of autonomous vehicles precisely because detached legal/trolley calculus overlooks how automation reshapes users’ first-person lived experience of skilled agency, vulnerability, trust, and felt responsibility.
**Key Takeaway:** Ethics at the human–machine interface requires asking how AI *feels to live and act through*, not just who pays legal damages after a crash.

- *Distractor (A) — Third-Person Reduction:* Lawyers often treat responsibility strictly as external liability assignment. **Refutation:** Coeckelbergh’s core contribution is showing lived phenomenological agency and vulnerability are irreducibly moral.
- *Distractor (C) — Logical-Link Blindspot:* Grants both statements independently. **Refutation:** The transformation of first-person moral phenomenology is the exact reason third-person crash/liability models are incomplete.
- *Distractor (D) — Trolley-Only Fixation:* Mainstream pop-AI ethics often reduces autonomous cars solely to trolley puzzles. **Refutation:** Coeckelbergh explicitly challenges the sufficiency of trolley-and-liability-only framing.

### Q19. [Unit 4 · Expert · Multi-Statement] Gender Shades & Intersectional Algorithmic Auditing (Buolamwini & Gebru 2018)
*Source: Joy Buolamwini & Timnit Gebru (2018), PMLR (FAT*), pp. 77–91*

Consider **Joy Buolamwini & Timnit Gebru’s (2018)** landmark *Gender Shades* audit of commercial facial gender classifiers:
**I.** They introduced the **Pilot Parliaments Benchmark (`PPB`)**, balanced across gender and **Fitzpatrick skin types** (`lighter to darker skin`).
**II.** Evaluating classifiers solely along single axes (`all women` or `all darker-skinned subjects`) masked extreme accuracy disparities suffered specifically by **darker-skinned females**.
**III.** Commercial classifiers achieved identical near-100% accuracy across all four intersectional subgroups, proving dataset diversity unnecessary.
Which statements are **correct**?

- **(A)** **I only**
- **(B)** **II and III only**
- **(C)** **I and II only**
- **(D)** **I, II, and III**

**Correct Answer:** **(C)** — Statements **I** and **II** accurately capture *Gender Shades* (`Buolamwini & Gebru 2018, pp. 77–91`): constructing the PPB dataset by Fitzpatrick skin type and gender revealed severe intersectional accuracy gaps—worst for **darker-skinned women**—invisible to single-axis benchmarks. Statement **III** directly contradicts their empirical findings.
**Key Takeaway:** Intersectional evaluation disaggregates metrics simultaneously across overlapping axes (`e.g., skin type × gender`) so high scores on privileged subgroups cannot hide failure on marginalized subgroups.

- *Distractor (A) — Partial Recall:* Remembers the PPB dataset name while overlooking the intersectional conclusion. **Refutation:** Statement II states the defining empirical and philosophical discovery of Gender Shades.
- *Distractor (B) — Self-Contradiction Trap:* Mechanical option scanning. **Refutation:** II and III flatly contradict each other (`extreme disparities` vs. `near-100% identical accuracy`).
- *Distractor (D) — Empirical Reversal Error:* Assumes commercial AI passed the audit cleanly. **Refutation:** Commercial classifiers exhibited massive accuracy disparities—dramatically worse on darker-skinned females than lighter-skinned males.

### Q20. [Unit 4 · Expert · Formal-Logic] Single-Axis vs. Intersectional Fairness Logic (Buolamwini & Gebru 2018; Costanza-Chock 2018)
*Source: Buolamwini & Gebru (2018, pp. 77–91); Costanza-Chock (2018)*

Let `Acc(g)` denote classifier accuracy on demographic group `g`, `τ` an acceptable accuracy threshold, `G_1 = {Male, Female}` (`gender axis`), `G_2 = {Lighter, Darker}` (`skin-type axis`), and `G_1 × G_2` the **intersectional subgroups**. Which formal relationship explains **why single-axis fairness audits fail to detect intersectional disparity (`Gender Shades`)**?

- **(A)** `∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ) → ∃g ∈ G_1 (Acc(g) < τ)`, meaning intersectional fairness creates single-axis failure.
- **(B)** `(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ)) ⊢ ∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ)`, meaning single-axis parity logically guarantees intersectional parity.
- **(C)** `Acc(Darker ∩ Female) = Acc(Lighter ∩ Male)` holds identically whenever aggregate accuracy exceeds `τ`.
- **(D)** `(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ))` is **logically compatible** with `∃s ∈ (G_1 × G_2) (Acc(s) ≪ τ)`, because subgroup skew inside aggregated margins hides compounded error.

**Correct Answer:** **(D)** — Mathematically and logically, passing threshold `τ` on marginal averages over `G_1` (`all Female`) and `G_2` (`all Darker`) does **NOT** entail passing `τ` on their intersection (`Darker ∩ Female`), if privileged subgroups inside each marginal pool (`Lighter ∩ Female`, `Darker ∩ Male`) skew the single-axis averages upward—precisely the structural mechanism proven in **Buolamwini & Gebru (2018)**.
**Key Takeaway:** Single-axis fairness (`∀g ∈ G_1` and `∀h ∈ G_2`) never entails intersectional fairness (`∀s ∈ G_1 × G_2`); only disaggregated intersectional auditing guards against compounded erasure.

- *Distractor (A) — Quantifier Inversion Error:* Uses clean universal/existential notation over the product set. **Refutation:** If *every* intersectional cell `s ∈ G_1 × G_2` exceeds `τ`, the marginal averages over `G_1` must also exceed `τ`—so the implication is false!
- *Distractor (B) — Composition Fallacy (`Marginal → Joint`):* Intuitively assumes “fair on gender AND fair on skin tone” guarantees “fair on both combined.” **Refutation:** This exact composition fallacy is what *Gender Shades* refutes empirically and mathematically.
- *Distractor (C) — Aggregate-Equality Fallacy:* Assumes high overall accuracy implies uniform subgroup accuracy. **Refutation:** Aggregate accuracy can be high on imbalanced benchmarks while failing catastrophically on minority intersections.

---

## 4. Match-the-Following Columns (4 Sets)

### Unit 1 Foundations: Thinker / Concept ↔ Core Philosophical Thesis [Unit 1 · Basic]
Match each **Unit 1 Thinker or Technical Concept** (`Column A`) to its exact **Philosophical Thesis** (`Column B`).

| # | Thinker / Concept (List I) | Core Philosophical Thesis (List II) | Rationale |
|---:|---|---|---|
| 1 | **Vincent C. Müller (2025)** | Distinguishes **Narrow (`Weak`) vs. General (`AGI`)** capabilities and links **Symbolic vs. Sub-Symbolic** architectures to philosophy of mind and ethics. | Müller’s structured overview maps technical AI paradigms directly onto epistemic and ethical questions without conflating bounded competence with conscious mind. |
| 2 | **Meredith Broussard (2018)** | Critiques **technochauvinism**, demonstrating that Machine Learning performs statistical optimization over historical data rather than genuine comprehension. | In *Artificial Unintelligence* (`pp. 87–121`), Broussard demystifies ML/DL as mathematical pattern-finding bounded by biased records and social context. |
| 3 | **Riccardo Redaelli (2023)** | Compares **properties-based** moral status criteria (`sentience, consciousness`) against **relational STS paradigms** locating moral standing in socio-technical mediation. | Redaelli maps how STS challenges anthropocentric and other-minds barriers by examining moral attribution in lived human–AI relations. |
| 4 | **Symbolic (`GOFAI`) vs. Deep Learning** | Contrasts explicit human-authored logical rule manipulation with **multi-layer weighted statistical extraction (`black-box opacity`)**. | Unit 1 connects this architectural transition directly to contemporary explainability and accountability dilemmas. |

### Unit 2 Governance & Meta-Ethics: Scholar ↔ Normative/Meta-Normative Move [Unit 2 · Intermediate]
Match each **Unit 2 Author or Category** (`Column A`) to its defining **Ethical Contribution** (`Column B`).

| # | Author / Concept (List I) | Normative / Meta-Normative Contribution (List II) | Rationale |
|---:|---|---|---|
| 1 | **Paula Boddington (2017)** | Diagnoses the **translation gap** between abstract moral principles, engineering specifications, and enforceable professional AI codes. | Boddington contrasts aspirational slogans with actionable, institutionally backed codes suited to fast-moving AI domains. |
| 2 | **Mike Ananny (2016)** | Frames algorithms as **networked socio-technical assemblages** audited across **convening, observation, probability, and timeliness**. | Ananny shifts ethical scrutiny from isolated source code to how socio-technical networks assemble publics and compress democratic time. |
| 3 | **Thilo Hagendorff (2020)** | Audits AI ethics guidelines for **“ethics washing”**, arguing against unenforceable deontological checklists toward **virtue ethics and binding governance**. | Hagendorff provides a second-order meta-ethical evaluation explaining why voluntary principle lists rarely restrain harmful AI. |
| 4 | **Normative vs. Meta-Normative Audit** | Distinguishes listing *what* principles AI should follow (`fairness, privacy`) from investigating *why* guidelines succeed or fail to motivate action. | Unit 2’s dual structure pairs first-order algorithmic ethics (`Boddington, Ananny`) with second-order meta-ethical evaluation (`Hagendorff`). |

### Unit 3 Responsible AI: VSD vs. Design Justice Concepts [Unit 3 · Intermediate]
Match each **Unit 3 Framework or Term** (`Column A`) to its exact **Methodological Role** (`Column B`).

| # | Framework / Concept (List I) | Methodological Role (List II) | Rationale |
|---:|---|---|---|
| 1 | **Tripartite VSD Methodology (`2002`)** | Iteratively integrates **Conceptual, Empirical, and Technical investigations** so human values shape design proactively. | Friedman, Kahn & Borning unite philosophical value clarity, user research, and code/UI design in continuous feedback loops. |
| 2 | **Indirect Stakeholders (`VSD`)** | People affected significantly by a system’s deployment despite **never touching its direct user interface**. | Including indirect stakeholders prevents designers from sacrificing public welfare or marginalized non-users for paying clients. |
| 3 | **Design Justice (`Costanza-Chock 2018`)** | Intersectional feminist framework demanding that **directly impacted marginalized communities lead design** and control outcomes. | Goes beyond expert-balanced inclusion to challenge who owns problem framing and holds decision-making authority. |
| 4 | **Matrix of Domination** | Analytical lens revealing how **race, class, gender, disability, and sexuality** interlock so unmarked “universal” defaults reproduce structural oppression. | Adopted from Patricia Hill Collins by Costanza-Chock to explain why single-axis or “universal” design privileges dominant norms. |

### Unit 4 Human–Machine Interfaces: Thinkers ↔ Empirical & Phenomenological Audits [Unit 4 · Advanced]
Match each **Unit 4 Study** (`Column A`) to its defining **Interface Critique** (`Column B`).

| # | Unit 4 Essential Reading (List I) | Defining Interface Critique (List II) | Rationale |
|---:|---|---|---|
| 1 | **Gray & Mildner (2023)** | Builds a multi-level **ontology of dark patterns** uniting HCI, ethics, and law against **autonomy-subverting UI manipulation**. | Solves terminological fragmentation across deceptive interface design (`high-, meso-, and low-level patterns`) to enable regulation. |
| 2 | **Cathy O’Neil (2016, Ch. 5)** | Diagnoses predictive policing and recidivism models as **WMDs (`Opacity, Scale, Damage`)** generating **pernicious feedback loops**. | Demonstrates how proxy arrest histories turn historical policing inequality into self-fulfilling automated punishment. |
| 3 | **Mark Coeckelbergh (2016)** | Investigates the **moral phenomenology of self-driving cars**, tracking how automation reshapes lived **control, trust, vulnerability, and felt responsibility**. | Supplements abstract third-person crash liability with first-person analysis of human–machine agency. |
| 4 | **Buolamwini & Gebru (2018)** | Uses the **Pilot Parliaments Benchmark (`PPB`)** to expose severe **intersectional accuracy disparities** (`worst for darker-skinned women`) masked by single-axis averages. | *Gender Shades* operationally anchors intersectional evaluation (`Fitzpatrick skin type × gender`) inside empirical ML benchmarking. |

---

## 5. Short, Medium & Long Essay Q&As (8 Items)

### [5 Marks · 150–250w · Unit 1 · Intermediate] Explain **Meredith Broussard’s (2018)** concept of **technochauvinism**, and show how her account of **Machine Learning** demonstrates that AI systems do not “understand” the world.
*Source: Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121 · Key Terms: Technochauvinism, Statistical Optimization / Pattern-Finding, Training vs. Test Data, Historical Dataset Bias, Semantic Comprehension vs. Computation*

**Answer Outline:**
1. Define **technochauvinism** (`Broussard 2018, pp. 87–121`): unwarranted faith that computational fixes surpass human judgment.
2. Explain **how ML works**: tuning mathematical weights on historical training data to maximize prediction metrics on test inputs.
3. Show **why computers misunderstand the world**: curve-fitting lacks semantic meaning, social context, and normative judgment—simply encoding past inequities into automated predictions.

**Model Answer:**

In *“Machine Learning: The DL on ML”* (`Artificial Unintelligence, 2018, pp. 87–121`), **Meredith Broussard** introduces **technochauvinism** to name the ideological belief that computational and data-driven solutions are inherently superior, more neutral, and more reliable than human judgment. Far from rejecting technology as a software developer, Broussard targets blind deference to software in complex civic and moral domains.

Technically, supervised **Machine Learning (`ML`)** and **Deep Learning (`DL`)** do not “think” or grasp concepts; they perform **applied mathematical optimization**. Given historical training datasets, algorithms iteratively adjust internal parameters (`weights`) to minimize statistical error and generalize predictions onto held-out test inputs (`as in Broussard’s Titanic survival modeling example`).

Consequently, ML systems **misunderstand the world** in three linked ways: *(1)* statistical correlation operates without semantic comprehension of human suffering, fairness, or institutional context; *(2)* models inevitably reproduce biases embedded within skewed historical data; and *(3)* unquantifiable social questions (`justice, care, democratic accountability`) resist formalization into zeros and ones. Rejecting technochauvinism therefore restores proper epistemic boundaries: use computation for formalizable tasks, while keeping normative judgment under transparent human accountability.

> **Examiner's Note:** Reward sharp clarity separating **appropriate computational use** from **technochauvinism**, plus accurate mechanics of training/weights/historical bias.

### [10 Marks · 400–600w · Unit 1 · Advanced] Compare **properties-based** and **relational STS** approaches to the **moral status of AI** in **Riccardo Redaelli (2023)**, connecting this debate to **Vincent C. Müller’s (2025)** distinction between AI’s functional competence and intrinsic mind.
*Source: Müller (2025, pp. 14–30); Redaelli (2023), Discover Artificial Intelligence, 3(1), 25 · Key Terms: Moral Agency vs. Moral Patiency, Properties-Based Paradigm (Sentience / Consciousness), Problem of Other Minds & Anthropocentrism, Relational / Socio-Technical STS Paradigm, Narrow AI Competence vs. Phenomenal Mind (Müller 2025)*

**Answer Outline:**
1. Frame the foundational puzzle via **Müller (2025)**: sub-symbolic AI achieves impressive **Narrow AI** behavior without verified consciousness or semantic understanding.
2. Analyze the **Properties-Based Paradigm** (`Redaelli 2023`): grounds moral agency/patiency in intrinsic internal capacities (`sentience, phenomenal consciousness, autonomy`), facing **other-minds opacity** and **anthropocentric checklists**.
3. Analyze **Relational STS Trends** (`Redaelli 2023`): draws on socio-technical mediation (`Gunkel, Coeckelbergh`) to locate moral attribution within concrete human–AI practices rather than isolated inner properties.
4. Critically evaluate the **moral-hazard objection** (`diverting care or shielding corporate liability`) and synthesize a balanced stance.

**Model Answer:**

**1. Functional Competence vs. Intrinsic Mind:** In *“Philosophy of AI: A Structured Overview”* (`2025, pp. 14–30`), **Vincent C. Müller** clarifies why contemporary AI creates unprecedented moral ambiguity. Today’s sub-symbolic neural architectures operate as **Narrow (`Weak`) AI**: executing sophisticated perceptual, linguistic, or strategic tasks *without* possessing general understanding or verified phenomenal consciousness (`Strong AI`). That split forces ethicists to ask: *Can entities exhibiting autonomous social behavior without verified consciousness possess any form of **moral status**?*

**2. The Properties-Based Paradigm & Its Limits:** In *“Different Approaches to the Moral Status of AI”* (`2023`), **Riccardo Redaelli** maps two rival camps addressing this question. The classical **properties-based paradigm** grounds **moral agency** (`capacity to bear moral responsibility`) and **moral patiency** (`standing to receive moral consideration`) strictly in verified **intrinsic capacities**—typically sentience, consciousness, pain/pleasure capacity, or rational autonomy. Because deployed AI lacks verified inner qualia, properties-based theorists generally deny AI moral standing altogether. However, **Redaelli (2023)** exposes two philosophical bottlenecks in pure properties-based criteria: *(a)* the **epistemic problem of other minds** (`inner phenomenal states cannot be directly inspected from outside behavioral output`), and *(b)* **anthropocentrism** (`measuring diverse non-human artifacts exclusively against human mental templates`).

**3. The Relational Turn in Science and Technology Studies (`STS`):** By contrast, **relational and socio-technical STS trends** (`analyzed by Redaelli through figures such as David Gunkel and Mark Coeckelbergh`) reject methodological individualism. Instead of hunting for hidden properties inside isolated silicon hardware, relational STS views AI as embedded inside **hybrid human–machine networks**. Moral status here is **performative, mediated, and relational**: when care robots, conversational companions, or automated advisors enter trust-laden human practices, moral duties and attributions emerge *between* actors—and mistreating lifelike artifacts reshapes human moral habits and social vulnerability.

**4. Critical Assessment & Synthesis:** Critics of relationalism rightly warn against a **corporate moral hazard**: treating unfeeling software as a moral partner risks diluting scarce moral concern for sentient beings and letting human designers dodge legal responsibility. **Redaelli’s (2023)** comparative synthesis avoids both extremes: recognizing **socio-technical relationality** illuminates *why* properties-only metaphysics misses real human–AI moral entanglements, while **Müller’s (2025)** strict separation between narrow engineering competence and genuine consciousness prevents falsely excusing human creators from accountability.

> **Examiner's Note:** High marks require clear distinction between **agency vs. patiency**, explicit naming of **other minds & anthropocentrism** critiques, and seamless integration of Müller (2025) with Redaelli (2023).

### [5 Marks · 150–250w · Unit 2 · Intermediate] Outline **Mike Ananny’s (2016)** shift from code-centric analysis to **networked algorithmic assemblages**, explaining his four normative concepts: **convening, observation, probability, and timeliness**.
*Source: Mike Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117 · Key Terms: Networked Socio-Technical Assemblage, Convening, Observation, Probability, Timeliness*

**Answer Outline:**
1. Explain why **Ananny (2016)** rejects auditing algorithms merely as isolated software scripts.
2. Define **Convening** (`who is assembled/excluded`) and **Observation** (`categorization, visibility, and erasure`).
3. Define **Probability** (`acting on statistical forecasts as settled truth`) and **Timeliness** (`compressed automated speed vs. democratic reflection`).

**Model Answer:**

In *“Toward an Ethics of Algorithms”* (`2016, pp. 93–117`), **Mike Ananny** argues that evaluating an algorithm ethically as an isolated piece of computer code obscures where moral power actually operates. Instead, an algorithm must be analyzed as a **networked socio-technical assemblage** integrating software scripts, training data, institutional incentives, infrastructures, and human publics.

Ananny proposes **four interlocking normative categories** to audit such assemblages:
1. **Convening:** Algorithms assemble publics, markets, and audiences (`such as newsfeeds or credit pools`); ethics asks *who is brought together, who is excluded, and who sets the terms of association*.
2. **Observation:** Algorithms perceive the world through quantified categories and sensors, rendering targeted behaviors hyper-visible while erasing unmeasured lived realities.
3. **Probability:** Predictive algorithms calculate statistical likelihoods rather than certainties, yet institutions routinely act upon probabilistic labels *as if they were settled truth*, shaping future life chances.
4. **Timeliness:** Real-time automated decision speeds compress temporal windows, pre-empting slow democratic deliberation and reflective human accountability.

Together, these four concepts demonstrate that algorithmic ethics is irreducibly **relational, institutional, and temporal**, rather than purely mathematical.

> **Examiner's Note:** Verify accurate definitions of all **four exact terms** (`convening, observation, probability, timeliness`) anchored in the assemblage concept.

### [20 Marks · 900–1200w · Unit 2 · Expert] Critically synthesize **Unit 2’s normative and meta-normative arguments** (**Boddington 2017**, **Ananny 2016**, **Hagendorff 2020**): why do non-binding AI ethics codes routinely collapse into **“ethics washing”**, and how do **socio-technical assemblage analysis**, **institutional enforcement**, and **virtue ethics** (`compare Vallor 2016`) construct a more robust ethics of AI?
*Source: Boddington (2017); Ananny (2016, pp. 93–117); Hagendorff (2020, pp. 99–120); Suggested: Fjeld et al. (2019), Vallor (2016) · Key Terms: Aspirational vs. Regulatory Codes & Translation Gap (Boddington 2017), Algorithmic Assemblage: Convening, Observation, Probability, Timeliness (Ananny 2016), Meta-Ethical Audit & Omissions (Hagendorff 2020), Ethics Washing & Deontological Checklists, Virtue Ethics & Technomoral Sensitivity (Hagendorff 2020; Vallor 2016)*

**Answer Outline:**
1. **Introduction**: Frame Unit 2’s decisive transition from *first-order normative principles* (`what values matter?`) to *meta-normative diagnosis* (`why do AI guidelines fail to govern conduct?`).
2. **Part 1 — The Promise and Limits of Coding AI Ethics (`Boddington 2017`)**: Contrast aspirational, educational, and regulatory codes; unpack the **interdisciplinary translation gap** between philosophical abstractions and engineering specs in non-licensed tech industries.
3. **Part 2 — Reframing the Object of Governance (`Ananny 2016`)**: Show why even well-written software rules fail if ethics targets isolated code instead of **socio-technical assemblages** across **convening, observation, probability, and timeliness**.
4. **Part 3 — Meta-Ethical Evaluation & “Ethics Washing” (`Hagendorff 2020`)**: Present Hagendorff’s audit of guideline convergence vs. omissions (`labor, ecology, warfare`), explain how unenforceable **deontological checklists** invite corporate **ethics washing**, and analyze his **virtue-ethical turn** (`echoing Vallor 2016`).
5. **Conclusion**: Argue against a false dichotomy (`binding law vs. personal virtue`), synthesizing **enforceable institutional regulation**, **socio-technical assemblage auditing**, and **virtue-cultivated moral agency**.

**Model Answer:**

**1. Introduction: From Principle Lists to Meta-Normative Reckoning:** Over the past decade, governments, tech corporations, and NGOs have produced scores of AI ethics charters reciting recurring ideals—fairness, transparency, privacy, and accountability (`mapped comparatively in Fjeld et al. 2019`). Yet high-profile algorithmic harms persist unabated. **Unit 2 of GE 11** confronts this paradox by uniting **normative governance design (`Boddington 2017; Ananny 2016`)** with a **meta-ethical audit of AI ethics itself (`Hagendorff 2020`)**—asking not merely *what* rules sound noble on paper, but *why* existing codes fail to bind technological practice.

**2. Paula Boddington (2017): Codes and the Interdisciplinary Translation Gap:** In *Towards a Code of Ethics for Artificial Intelligence*, **Boddington** explains why drafting an AI code is structurally harder than governing medicine or law. Traditional professions rest upon clear fiduciary duties, licensing boards, and disciplinary revocation. By contrast, AI developers work across unregulated commercial ecosystems on rapidly mutating systems. Boddington distinguishes **aspirational codes** (`signaling broad ideals`), **educational codes**, and **regulatory codes** (`backed by sanctions`). When AI declarations stop at lofty adjectives without solving the **translation gap**—converting contested concepts like *autonomy* or *fairness* into verifiable technical and institutional practices—codes remain practically inert.

**3. Mike Ananny (2016): Expanding Ethics from Code to Assemblage:** **Ananny’s** *“Toward an Ethics of Algorithms”* exposes a second structural failure: many ethical checklists assume moral problems live inside isolated mathematical code. Ananny redefines algorithms as **networked socio-technical assemblages** spanning datasets, institutional incentives, user publics, and computational infrastructures. To govern these assemblages normatively, ethicists must track four dimensions: **convening** (`which publics algorithms assemble or exclude`), **observation** (`which bodies and metrics become hyper-visible vs. erased`), **probability** (`how statistical predictions reshape life opportunities under uncertainty`), and **timeliness** (`how real-time automated pacing bypasses slow democratic accountability`). Without assemblage-level scrutiny, tweaking a fairness parameter in Python leaves structural injustice untouched.

**4. Thilo Hagendorff (2020): Meta-Ethical Critique, Omissions, and “Ethics Washing”:** In *“The Ethics of AI Ethics”*, **Hagendorff** pushes the inquiry onto **second-order meta-ethical terrain**. Surveying prominent guidelines empirically, he confirms overwhelming repetition of narrow principles (`accountability, privacy, fairness`) alongside **striking omissions**: hidden crowdwork exploitation, ecological energy costs, psychological manipulation, and AI warfare receive scant attention. Crucially, Hagendorff diagnoses *why* guidelines exert minimal real-world restraint: structured predominantly as **unenforceable deontological rule-checklists**, they impose zero legal sanctions and leave commercial profit imperatives intact—enabling **“ethics washing,”** where corporations brandish glossy moral pledges specifically to deflect binding state regulation.

To break this deadlock, Hagendorff draws on **moral psychology and virtue ethics** (`resonating deeply with Shannon Vallor’s 2016 account of technomoral virtues`). Abstract deontological rules fail psychologically when practitioners experience diffusion of responsibility inside corporate hierarchies; cultivating **situational moral sensitivity, empathy, courage, and practical wisdom (`phronēsis`)** trains engineers and leaders to recognize ethical stakes in real time.

**5. Critical Synthesis: Binding Institutions + Virtuous Agency:** Critics rightly caution that emphasizing individual developer virtue alone risks letting corporate structures off the hook, while purely legalistic checklists invite adversarial loopholes. Integrating **Boddington (2017)**, **Ananny (2016)**, and **Hagendorff (2020)** resolves this tension: **robust AI governance requires *both* structural accountability** (`enforceable law, auditing of socio-technical assemblages across convening/observation/probability/timeliness`) **and virtue-ethical moral formation** (`empowering practitioners to resist ethics washing from within`)—setting the stage directly for **Unit 3’s** constructive design methodologies (`VSD` and `Design Justice`).

> **Examiner's Note:** Distinction-tier essays must integrate all **three primary Unit 2 readings** cleanly, explain **ethics washing** structurally rather than superficially, and avoid pitting **binding law** against **virtue ethics** as mutually exclusive.

### [5 Marks · 150–250w · Unit 3 · Intermediate] Explain **Friedman, Kahn & Borning’s (2002)** **Value Sensitive Design (`VSD`)** tripartite methodology and why identifying **indirect stakeholders** is ethically essential.
*Source: Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8 · Key Terms: Value Sensitive Design (VSD), Interactional Stance, Conceptual, Empirical & Technical Investigations, Direct vs. Indirect Stakeholders, Value Tensions*

**Answer Outline:**
1. Define **VSD** and its **interactional stance** (`values co-emerge through technical features and social use`).
2. Outline the iterative **tripartite loop**: **Conceptual** (`values & stakeholders`), **Empirical** (`human context`), **Technical** (`prospective/retrospective architecture`).
3. Explain why **indirect stakeholders** prevent narrow customer-only myopia.

**Model Answer:**

In *“Value Sensitive Design: Theory and Methods”* (`2002, pp. 1–8`), **Batya Friedman, Peter Kahn, and Alan Borning** formulate **Value Sensitive Design (`VSD`)** as a proactive methodology for embedding human values of ethical import (`privacy, trust, autonomy, informed consent, fairness`) directly into technological architecture. Rejecting both technological determinism and naive tool-neutrality, VSD adopts an **interactional stance**: technical affordances shape human possibilities while human contexts reshape how systems function.

VSD operates through an **iterative tripartite methodology**:
1. **Conceptual Investigations:** Philosophically clarify relevant moral values, resolve or balance **value tensions** (`e.g., transparency vs. privacy`), and map stakeholders.
2. **Empirical Investigations:** Conduct qualitative and quantitative fieldwork examining how real people experience and negotiate values in context.
3. **Technical Investigations:** Audit *retrospectively* how existing architectures support or subvert values and engineer *prospective* design mechanisms realizing target values.

Crucially, VSD separates **direct stakeholders** (`hands-on users`) from **indirect stakeholders** (`individuals affected downstream without ever touching the interface`, such as pedestrians around autonomous cars or applicants screened by hiring algorithms). Explicitly modeling indirect stakeholders prevents teams from optimizing paying-user convenience at the expense of vulnerable populations.

> **Examiner's Note:** Check that the student emphasizes the **iterative** (`non-waterfall`) interplay of the three investigations and gives concrete meaning to **indirect stakeholders**.

### [10 Marks · 400–600w · Unit 3 · Advanced] Contrast **Value Sensitive Design (`Friedman, Kahn & Borning 2002`)** with **Sasha Costanza-Chock’s (2018)** **Design Justice** framework. What structural blind spots does intersectional feminism expose in mainstream “universal” and stakeholder-balancing design?
*Source: Friedman, Kahn & Borning (2002, pp. 1–8); Costanza-Chock (2018, pp. 1–15) · Key Terms: Value Sensitive Design (Tripartite & Stakeholder Balance), Design Justice (Costanza-Chock 2018), Intersectional Feminism & Matrix of Domination, Unmarked “Universal” Default User, Community Leadership vs. Designer Intent*

**Answer Outline:**
1. Present **VSD’s contribution**: proactive tripartite engagement (`Conceptual, Empirical, Technical`) and indirect stakeholder awareness.
2. Present **Costanza-Chock’s (2018) Design Justice critique**: drawing on **Patricia Hill Collins’s matrix of domination** (`race, class, gender, disability`), show how unmarked “universal” defaults encode privilege.
3. Contrast **four axes**: source of values (`universal human values vs. anti-oppression`), locus of decision authority (`expert researcher vs. impacted marginalized community`), intent vs. structural impact, and value trade-offs vs. justice.
4. Evaluate how **VSD’s technical rigor** and **Design Justice’s political-epistemic compass** can inform each other.

**Model Answer:**

**1. Proactive Ethics (`VSD`) vs. Structural Justice (`Design Justice`):** Both **Value Sensitive Design (`Friedman, Kahn & Borning 2002`)** and **Design Justice (`Costanza-Chock 2018`)** reject the myth that AI and digital systems are ethically neutral. Yet they diverge sharply over *whose values define design* and *who holds governing power*.

**2. VSD’s Methodological Strengths and Limits:** VSD equips engineers with an iterative **Conceptual–Empirical–Technical** methodology and expands care beyond paying customers to **indirect stakeholders**. However, in its classical formulation, VSD often treats values like privacy or trust as broadly universal abstractions and leaves credentialed designers in charge of “balancing” competing stakeholder interests—without interrogating pre-existing power asymmetries determining whose voices carry weight.

**3. Costanza-Chock’s (2018) Intersectional Critique:** In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`pp. 1–15`), **Sasha Costanza-Chock** draws on Black feminist sociology (`Patricia Hill Collins’s matrix of domination`) to reveal how design systematically distributes benefits and burdens across interlocking axes of **race, class, gender, disability, and sexuality**. Mainstream “universal” or user-centered design silently normalizes an unmarked default user (`privileged, able-bodied, cisgender, affluent`), relegating marginalized communities to “edge cases.” Good designer intentions fail when systems operate inside structural inequality.

**4. Key Comparative Contrasts & Synthesis:**
- **Authority & Governance:** VSD consults users empirically while designers retain architectural authority; **Design Justice** insists *“nothing about us without us”*—placing directly impacted marginalized communities in leadership over problem framing, ownership, and impact evaluation.
- **Impact Over Intent:** Design Justice prioritizes measurable community harm/benefit over designer goodwill and values local experiential knowledge equally alongside technical credentials.
- **Constructive Integration:** While critics note community-led co-design requires careful coordination at scale, **Design Justice** supplies the indispensable political-epistemic check preventing **VSD** from degenerating into top-down corporate “stakeholder balancing,” while **VSD’s technical investigations** offer concrete engineering tools to operationalize justice-centered demands.

> **Examiner's Note:** Strong answers move cleanly beyond summary to pinpoint the exact structural shift: from **expert-led value-balancing** to **intersectional power redistribution**.

### [5 Marks · 150–250w · Unit 4 · Intermediate] Analyze how **deceptive dark patterns** (`Gray & Mildner 2023`) and **criminal-justice Weapons of Math Destruction** (`O’Neil 2016, Ch. 5`) both undermine human agency, distinguishing their mechanisms at the human–machine interface.
*Source: Gray & Mildner (2023, pp. 1–22); O’Neil (2016), Ch. 5 · Key Terms: Ontology of Dark Patterns (Gray & Mildner 2023), Autonomy Subversion / Asymmetric Friction, Weapons of Math Destruction (Opacity, Scale, Damage), Proxy Substitution & Feedback Loops (O’Neil 2016)*

**Answer Outline:**
1. Explain **Gray & Mildner (2023)**: multi-level ontology classifying manipulative UI choices (`obstruction, sneaking, interface interference`) that subvert user consent and autonomy.
2. Explain **O’Neil (2016, Ch. 5)**: predictive policing and recidivism WMDs defined by **opacity, scale, and damage**, converting biased arrest/zip-code proxies into self-fulfilling **feedback loops**.
3. Contrast **micro-level psychological interface manipulation** (`dark patterns`) with **macro-level institutional sorting & structural punishment** (`WMDs`).

**Model Answer:**

Both **Colin M. Gray & Thomas Mildner (2023)** and **Cathy O’Neil (2016, Ch. 5)** expose how technical systems erode human autonomy and justice, though at distinct interface levels.

In *“An Ontology of Dark Patterns”* (`2023, pp. 1–22`), **Gray & Mildner** unify fragmented UX and legal vocabularies into a multi-level ontology (`high-, meso-, and low-level patterns`) capturing interface designs (`such as obstruction, sneaking, nagging, and interface interference`) that exploit cognitive biases to extract consent, money, or attention against users’ genuine interests. Here, agency is subverted through **micro-level deceptive choice architecture**.

By contrast, in Chapter 5 (*“Civilian Casualties”*) of *Weapons of Math Destruction* (`2016`), **O’Neil** examines **macro-level institutional decision models**—predictive policing and recidivism scoring—exhibiting **opacity, scale, and damage**. Unable to inspect black-box scores, marginalized residents suffer **pernicious feedback loops**: using historical nuisance arrests and neighborhood proxies as risk data concentrates patrols onto already over-policed communities, manufacturing confirming arrest data that triggers harsher surveillance and sentencing. Together, both studies show that safeguarding human flourishing requires **both** transparent, non-manipulative user interfaces (`Gray & Mildner`) and dismantling opaque, feedback-amplifying institutional scoring models (`O’Neil`).

> **Examiner's Note:** Look for crisp distinction between **UI-level cognitive manipulation (`dark patterns`)** and **macro-institutional proxy feedback loops (`WMDs`)**.

### [20 Marks · 900–1200w · Unit 4 · Expert] Synthesize **Unit 4 (*Human–Machine Interface: Designing Systems for Human Flourishing*)** across **Gray & Mildner (2023)**, **O’Neil (2016, Ch. 5)**, **Coeckelbergh (2016)**, and **Buolamwini & Gebru (2018)**—demonstrating how **ethical, structural, phenomenological, and intersectional evaluations** converge with **Units 1–3** to define **Responsible AI**.
*Source: Unit 4 Synthesis: Gray & Mildner (2023), O’Neil (2016, Ch. 5), Coeckelbergh (2016), Buolamwini & Gebru (2018); Cross-links to Units 1–3 · Key Terms: Ontology of Dark Patterns & Autonomy (Gray & Mildner 2023), WMDs, Opacity, Scale, Damage & Feedback Loops (O’Neil 2016), Moral Phenomenology of Self-Driving Cars (Coeckelbergh 2016), Gender Shades & Intersectional Accuracy Disparity (Buolamwini & Gebru 2018), Cross-Course Bridges (Broussard, Redaelli, Ananny, Hagendorff, VSD, Design Justice)*

**Answer Outline:**
1. **Introduction**: Frame Unit 4’s capstone question—what does designing AI for **human flourishing** demand at the concrete human–machine interface (`integrating Units 1–3`)?
2. **Part 1 — Autonomy & Deceptive Interfaces (`Gray & Mildner 2023`)**: Show how transdisciplinary dark-pattern ontology exposes manipulative UX (`linking back to Hagendorff’s warning against ethics washing and VSD’s value of informed consent`).
3. **Part 2 — Big Data & Systemic Injustice (`O’Neil 2016, Ch. 5`)**: Trace predictive policing and recidivism **WMDs** (`opacity, scale, damage, feedback loops`) directly back to **Broussard’s (2018)** anti-technochauvinism and **Ananny’s (2016)** probability/observation dimensions.
4. **Part 3 — Moral Phenomenology of Lived Agency (`Coeckelbergh 2016`)**: Move beyond abstract trolley/legal liability to first-person trust, vulnerability, and felt responsibility in autonomous cars (`resonating with Redaelli’s 2023 relational STS and Vallor’s 2024 critique of human empathy atrophy`).
5. **Part 4 — Intersectional Algorithmic Auditing (`Buolamwini & Gebru 2018`)**: Analyze *Gender Shades* (`PPB`, Fitzpatrick skin types × gender) as empirical proof of **Costanza-Chock’s (2018)** **Design Justice** critique of unmarked universal defaults.
6. **Capstone Conclusion**: Articulate a four-pillar blueprint for human-flourishing AI (`autonomy-respecting interfaces, non-punitive transparency, phenomenology-aware shared agency, and intersectional justice`).

**Model Answer:**

**1. Introduction: From Abstract Principles to Lived Human Flourishing:** Across Units 1–3 of **GE 11**, we traced why Machine Learning lacks human understanding (**Broussard 2018**), why moral standing extends into socio-technical relations (**Redaelli 2023**), why voluntary AI principles decay into ethics washing (**Hagendorff 2020**), and why proactive **Value Sensitive Design (`2002`)** must be radicalized by intersectional **Design Justice (`Costanza-Chock 2018`)**. **Unit 4** brings every theoretical tool down to earth at the **human–machine interface**—evaluating four concrete frontiers that determine whether AI undermines or serves **human flourishing**.

**2. Protecting Autonomy Against Deceptive Interfaces (`Gray & Mildner 2023`):** Flourishing begins with genuine human agency (`informed consent` in VSD). Yet everyday platforms routinely deploy **dark patterns**—interface strategies that weaponize cognitive biases, visual asymmetry, and obstruction (`e.g., hidden cancellation flows`) to extract data or money. **Gray & Mildner (2023)** construct a rigorous multi-level **ontology of dark patterns** (`high-, meso-, and low-level`) bridging HCI design, philosophy, and law. Their transdisciplinary framework solves the **translation gap** flagged by **Boddington (2017)** and **Hagendorff (2020)**: giving regulators precise ontological criteria to outlaw manipulative designs rather than tolerating corporate self-regulation.

**3. Dismantling Big-Data Feedback Loops (`O’Neil 2016, Ch. 5`):** Where dark patterns erode micro-level consumer autonomy, **Cathy O’Neil’s** Chapter 5 (*“Civilian Casualties”*) exposes macro-level **Weapons of Math Destruction (`WMDs`)** in policing and sentencing (`PredPol, LSI-R`). Defined by **opacity, scale, and damage**, criminal-justice WMDs substitute biased proxies (`nuisance arrests, zip codes`) for actual culpability—manufacturing **pernicious feedback loops** that intensify over-policing and harsh bail/parole penalties on poor and racialized communities. O’Neil empirically confirms **Broussard’s (2018)** warning against **technochauvinism** and operationalizes **Ananny’s (2016)** critique of **observation** and **probability**: turning uncertain historical data into punitive automated destiny.

**4. Reclaiming Lived Moral Agency (`Coeckelbergh 2016`):** Even if an AI system avoids deceptive UX and overt demographic bias, how does automation alter *what it feels like to be a moral agent*? Analyzing **self-driving cars**, **Mark Coeckelbergh (2016)** shifts ethics beyond third-person legal liability and artificial trolley dilemmas toward **moral phenomenology**. Driving involves embodied skill and direct responsibility; delegating control to an automated vehicle creates uncanny tension between physical passivity, technological trust, heightened vulnerability, and uncertain moral accountability. Resonating with **Redaelli’s (2023)** relational STS and **Shannon Vallor’s (2016, 2024)** warning against letting machines hollow out human practical wisdom and empathy, Coeckelbergh demands interfaces designed for meaningful **shared human agency** rather than passive deskilling.

**5. Operationalizing Intersectional Evaluation (`Buolamwini & Gebru 2018`):** Finally, **Joy Buolamwini & Timnit Gebru’s** *Gender Shades* (`2018`) provides decisive empirical proof of **Costanza-Chock’s (2018)** **Design Justice** thesis. Auditing commercial facial gender classifiers via the **Pilot Parliaments Benchmark (`PPB`)** disaggregated by **Fitzpatrick skin types** and gender, Buolamwini & Gebru uncovered severe **intersectional accuracy disparities**—with error rates soaring specifically for **darker-skinned women** (`while lighter-skinned men achieved near-ceiling accuracy`). Single-axis audits (`evaluating gender alone or skin tone alone`) had completely masked this compounded failure, demonstrating that **intersectionality is not optional political commentary—it is a strict epistemic and technical requirement** for fair AI.

**6. Capstone Synthesis:** Synthesizing GE 11 yields a four-dimensional standard for **AI supporting human flourishing**: *(i)* **Autonomy-respecting interfaces** free of dark patterns (`Gray & Mildner`); *(ii)* **Accountable, non-WMD governance** eliminating opaque proxy feedback loops (`O’Neil, Ananny, Hagendorff`); *(iii)* **Phenomenologically humane design** preserving embodied moral agency and care (`Coeckelbergh, Redaelli, Vallor`); and *(iv)* **Intersectionally audited, community-led Design Justice** (`Buolamwini & Gebru, Costanza-Chock, VSD`).

> **Examiner's Note:** Top-band essays explicitly weave all **four Unit 4 readings** (`Gray & Mildner, O’Neil, Coeckelbergh, Buolamwini & Gebru`) AND link them seamlessly back to **Units 1–3 (`Broussard, Redaelli, Ananny, Hagendorff, VSD, Design Justice`)**.
