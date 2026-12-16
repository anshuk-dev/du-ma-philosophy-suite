import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_15',
  code: 'DSE 15',
  semester: 2,
  title: 'Concepts and Language of Thought',
  guideWords: 'REPRESENTATION — SYNTAX — TELEOSEMANTICS — MENTALESE',
  orientation: {
    simpleOverview:
      'Right now, silent squiggles on a screen make you think about apples, fairness, or future plans—yet your skull holds only wet neurons firing electrical pulses. How do physical brains build flexible mental building blocks called concepts, connect those inner symbols to real things in the outside world, and combine them into endless brand-new thoughts? Concepts and Language of Thought bridges classic philosophy of mind with cutting-edge cognitive neuroscience. Unit 1 lays out the basic puzzles: what concepts are, how they differ from loose stereotypes, and how babies grow brand-new concepts from scratch. Unit 2 tests competing blueprints for how concepts are formatted, from networks to visual syntax. Unit 3 dives into evolutionary theories of meaning and asks whether science even needs traditional concepts. Unit 4 explores the dramatic return of Jerry Fodor’s Language of Thought across logic, geometry, and brain imaging.',
    whatIsIt:
      '**Concepts and Language of Thought (`DU DSE 15`, CBCS Crosswalk `PHIL 429`, 4 Credits)** investigates the internal architecture of thinking minds: **what are concepts, how do neural states acquire semantic content about external things, and why does systematic thought require structured symbolic syntax (`a Language of Thought / Mentalese`)?** Uniting classic philosophical foundations (**Jerry Fodor 1985, 1989**; **Fodor & Pylyshyn 2015**; **Laurence & Margolis 1999, 2024**; **Georges Rey 1999**; **Ruth Millikan 2017**; **Karen Neander 2017**; **Nicholas Shea 2018, 2024**) with contemporary cognitive neuroscience (**Donald Hebb 1949**; **Susan Carey 2009, 2011**; **Yousif & Brannon 2025**; **Revencu, Pajot & Dehaene 2025**; **Sablé-Meyer et al. 2022, 2025**; **Quilty-Dunn, Porot & Mandelbaum 2023**; **Kean et al. 2025**), the course also opens an illuminating comparative bridge to Indian linguistic-cognitive theory (**Pāṇini’s `Aṣṭādhyāyī`** and **Bhartṛhari’s `Vākyapadīya`**).',
    whyItMatters:
      'Trace four defining debates that drive **DSE 15**: *(1)* Why cannot bare stimulus-response habits explain human intelligence without **autonomous central processes** (`Hebb 1949`) and **real mental representations** (`Fodor 1985`), and how do human infants leap from innate **Core Cognition** to exact integers via **Quinian Bootstrapping** (`Carey 2009, 2011`)? *(2)* Do concepts possess rich internal definitions, prototypes, or inferential roles (`Unit 2`), or are **Fodor & Pylyshyn (2015)** right to champion **Minds without Meanings (`Pure Referentialism`)** while vision extracts **topological primitives** (`Yousif & Brannon 2025`) and **syntactic constituency trees** (`Revencu et al. 2025`)? *(3)* Can evolutionary **Teleosemantics** (`Millikan’s Unicept/Unitracker`, `Neander’s Informational Producer & Mapping Teleosemantics`, `Shea’s Varitel/Interface framework`) ground **semantic normativity and misrepresentation**—or does **Swampman** break historical etiology, pushing us back toward **Laurence & Margolis’s (2024) Concept Nativism**? *(4)* Does cognition run on a single monolithic Mentalese (`Fodor 1989`) or **Many Languages of Thought** (`Mandelbaum et al. 2022`, `Quilty-Dunn et al. 2023`, `Sablé-Meyer et al. 2022, 2025`), decisively dissociated from spoken natural language in fMRI and aphasia (`Kean et al. 2025`)?',
    unitArc:
      '**Unit 1 (*Concepts: Preliminaries*)** establishes the anti-behaviorist foundation of cognitive science (**Hebb 1949**, **Huxley 1953**, **Fodor 1985**), clarifies **Containment vs. Inferential models** (**Laurence & Margolis 1999**), separates **Concept vs. Conception/Stereotype** (**Rey 1999**), introduces **Interface concepts** (**Shea 2024**), and explains conceptual discontinuity via **Core Cognition & Quinian Bootstrapping** (**Carey 2009, 2011**). **Unit 2 (*Theories and Formats of Concepts*)** evaluates Image, Classical, Prototype, Inferential Role, and Associative Network models before examining **Fodor & Pylyshyn’s (2015)** radical **Referentialism** (`against Semantic Pragmatism and Fregean Senses`) alongside empirical **Topological Primitives** (**Yousif & Brannon 2025**) and **Visual Syntactic Constituency** (**Revencu, Pajot & Dehaene 2025**). **Unit 3 (*Beyond Concepts?*)** tests naturalized **Teleosemantics** across **Millikan (2017)** (`Unicepts, Unitrackers, Biosemantics`), **Neander (2017)** (`Informational Producer & Mapping Teleosemantics`), **Shea (2018, 2024 Ch. 5)** (`Varitel & Interface`), **Swampman**, and **Laurence & Margolis’s (2024)** Rationalism. **Unit 4 (*Mental Representation and Language of Thought*)** crowns the course with **Fodor’s (1989)** Productivity/Systematicity defense, **Many LoTs** (**Mandelbaum et al. 2022**; **Quilty-Dunn et al. 2023**), geometric **MDL & Parietal Neurobiology** (**Sablé-Meyer et al. 2022, 2025**), and non-linguistic **Formal Logic** (**Kean et al. 2025**), enriched by **Pāṇini** and **Bhartṛhari**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Mental Representation, Core Definitions & Anti-Behaviorism',
        competency:
          'Explain why **Hebb’s (1949) autonomous central processes** and **Fodor’s (1985) Representational Theory of Mind (`RTM`)** refute stimulus-response reductionism, contrast **Containment vs. Inferential** structure (`Laurence & Margolis 1999`), and compare **Classical, Prototype, Image, and Connectionist** accounts of concepts.',
        diagnosticCheck:
          'Why does a composite concept like **PET FISH** (`guppy`) falsify simple **Prototype Theory** (`Fodor & Pylyshyn 2015`)?',
      },
      {
        tier: 'Intermediate',
        focus: 'Concept/Stereotype Split, Bootstrapping & Contrarian Referentialism',
        competency:
          'Separate **metaphysical concepts** from **epistemological stereotypes** (`Rey 1999`), trace **Quinian Bootstrapping** from **Core Cognition** (`Carey 2009, 2011`), reconstruct **Fodor & Pylyshyn’s (2015)** rejection of **Fregean Senses & Semantic Pragmatism**, and analyze **Yousif & Brannon’s (2025)** topological visual primitives.',
        diagnosticCheck:
          'In **Susan Carey (2009)**, how do uninterpreted spoken count-words (`“one, two, three...”`) act as **Quinian placeholders** bridging innate `Core Cognition` to exact natural numbers?',
      },
      {
        tier: 'Advanced',
        focus: 'Teleosemantics (`Millikan / Neander / Shea`) & Empirical LoT Evidence',
        competency:
          'Distinguish **Consumer Biosemantics (`Millikan 2017`: Unitracker/Unicept)**, **Informational Producer & Mapping Teleosemantics (`Neander 2017`)**, and **Varitel/Interface semantics (`Shea 2018, 2024`)**; test **Swampman**; and synthesize the **six LoT hallmarks (`Quilty-Dunn et al. 2023`)** with **geometric syntactic constituency (`Revencu et al. 2025`, `Sablé-Meyer et al. 2022, 2025`)**.',
        diagnosticCheck:
          'How do **Karen Neander’s (2017, Ch. 8) second-order similarity mapping functions** differ from **Ruth Millikan’s (2017, Ch. 3) consumer-driven Unitrackers**?',
      },
      {
        tier: 'Expert',
        focus: 'Many LoTs, Aphasia-Logic Dissociation & Comparative Grammar Traps',
        competency:
          'Evaluate **Many LoTs (`Mandelbaum et al. 2022`)** against classical Fodorian monolithism, defend **Kean et al.’s (2025)** double-dissociation between **Formal Logic** and the **Natural Language Network**, analyze **Laurence & Margolis’s (2024)** concept nativism, and map **Pāṇini’s `Aṣṭādhyāyī`** and **Bhartṛhari’s `Vākyapadīya` (`Sphoṭa`)** cleanly onto modern computational syntax vs. thought-language debates.',
        diagnosticCheck:
          'If severe aphasia destroys natural-language syntax while sparing **formal deductive reasoning (`Kean et al. 2025`)**, how does that reinforce **Fodorian `Mentalese`** while challenging simplistic **Bhartṛharian `śabdabrahman`** equivalence?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: CONCEPTS: PRELIMINARIES
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Concepts: Preliminaries',
      whatThisUnitCovers:
        'Lays the neuro-evolutionary and philosophical foundations of cognitive science via **Hebb (1949)**, **Huxley (1953)**, **Fodor (1985)**, **Laurence & Margolis (1999, Ch. 1 §§1–5)**, **Rey (1999)**, **Carey (2009 Ch. 1 / 2011 BBS)**, and **Shea (2024, Preface & Ch. 1)**.',
      simpleIntro:
        'Notice how a thermostat reacts reliably to heat without having a clue what temperature means, whereas a toddler learns dog and soon grasps every dog is an animal. What makes a mental state a genuine concept—a reusable building block of thought? Unit 1 starts with pioneers like Donald Hebb and Julian Huxley exploring how brains organize behavior, then turns to Jerry Fodor’s witty guide explaining why psychology takes thoughts and beliefs seriously. Laurence and Margolis map the core debates alongside Georges Rey’s sharp warning not to confuse real concepts with handy stereotypes (like thinking all birds fly). Finally, Susan Carey and Nicholas Shea show how infants bootstrap new concepts and how concepts anchor real minds.',
      readingGuides: [
        {
          citation: 'D. O. Hebb, The Organization of Behavior (Introduction & Chapter 1, 1949)',
          simpleTakeaway:
            'Long before modern brain scanners, psychologist Donald Hebb asked a foundational question: how can physical nerve cells firing inside a skull support thinking, memory, and attention instead of simple knee-jerk reflexes? He proposed that repeated experiences wire neurons into cooperative cell assemblies that stay active even after an object leaves view.',
          deepInsight:
            'Hebb’s neuropsychological manifesto breaks away from rigid stimulus-response behaviorism, arguing that intelligent behavior requires autonomous central processes mediating between input and output. His cell-assembly hypothesis—neurons that fire together wire together—anticipates distributed connectionist representations and bridges neurophysiology with representational cognitive architecture.',
        },
        {
          citation: 'Julian Huxley, The Development of Mental Activity in Evolution in Action (Ch. 4, 1953)',
          simpleTakeaway:
            'Huxley steps back along the evolutionary timeline to trace how awareness grew from simple reactions in early creatures into full-blown human thinking. Unlike animals bound tightly to immediate survival triggers, humans use language and shared symbols to pass accumulated ideas across generations—turning biological evolution into cultural growth.',
          deepInsight:
            'Huxley situates conceptual thought within evolutionary continuity, marking the transition from perceptual-affective responsiveness in non-human animals to cumulative symbolic abstraction in humans. Mind emerges not as a Cartesian anomaly, but as an adaptive central organ of coordination enabling detached planning and transgenerational knowledge transmission.',
        },
        {
          citation: 'Jerry A. Fodor, Fodor’s Guide to Mental Representation (1985)',
          simpleTakeaway:
            'In a playful, brisk tour, Fodor defends everyday commonsense psychology—explaining actions through what someone believes and desires. If you carry an umbrella because you believe it will rain, your brain must literally store symbols that stand for rain and interact sensibly, just like lines of code running inside a smart computer.',
          deepInsight:
            'Fodor maps the Representational Theory of Mind (RTM) against eliminativism, behaviorism, and bare functionalism. Propositional attitudes (believing that P, desiring that P) are analyzed as computational relations to internal mental representations carrying semantic content—laying down the conceptual vocabulary for contemporary cognitive science.',
        },
        {
          citation: 'Stephen Laurence and Eric Margolis, Concepts and Cognitive Science (1999)',
          simpleTakeaway:
            'Think of this as a clear field guide to everything philosophers and psychologists argue about concepts. Do concepts work like strict dictionary checklists, fuzzy family averages, or tiny mini-theories about the world? Laurence and Margolis lay out each leading view and test where each model shines or stumbles.',
          deepInsight:
            'Laurence and Margolis systematically categorize architectural models of concepts—Classical definitional theories, Prototype/Exemplar statistical models, Theory-Theory, Neoclassical containment views, and Conceptual Atomism—evaluating each framework against five core desiderata: scope of categorization, compositionality, publicity across thinkers, acquisition plausibility, and epistemic stability.',
        },
        {
          citation: 'Georges Rey, Concepts and Stereotypes (1999)',
          simpleTakeaway:
            'Tell someone to picture a bird, and they immediately imagine a robin—even though penguins and ostriches are birds too! Rey warns cognitive scientists not to mix up useful everyday stereotypes with actual concepts. Stereotypes help us guess fast, yet true concepts determine what things really belong in the category.',
          deepInsight:
            'Rey draws a sharp boundary between epistemic heuristics (stereotypes or prototypes used for rapid identification) and metaphysical/semantic competence (concepts). Challenging prototype theories that reduce concepts to similarity clusters, Rey shows why prototype averages fail compositionality (pet fish) and collapse when superficial appearances diverge from real underlying kinds.',
        },
        {
          citation: 'Susan Carey, The Origin of Concepts (Ch. 1, 2009) / BBS Précis (2011)',
          simpleTakeaway:
            'How can a baby born without math or language grow into a child who understands fractions and atoms? Carey shows babies start life with a compact toolkit of built-in core cognition—spotting objects, small numbers, and helpful agents—and then perform Quinian bootstrapping, weaving words and metaphors together to leap into brand-new conceptual powers.',
          deepInsight:
            'Carey bridges empiricist learning and Fodorian radical nativism via developmental discontinuity. Starting from domain-specific core cognition (innate, encapsulated perceptual-conceptual analyzers for objects, number, and agency), children construct genuinely more expressive conceptual systems—like positive integers from parallel individuation and counting lists—through Quinian bootstrapping across symbols and analogies.',
        },
        {
          citation: 'Nicholas Shea, Concepts at the Interface (Preface & Chapter 1, 2024)',
          simpleTakeaway:
            'Shea offers a fresh, grounded view of concepts right at the crossroads of philosophy and neuroscience. Instead of treating concepts as mysterious Platonic meanings floating outside our heads, he sees them as practical mental files linking automatic sensory habits with conscious reasoning, language, and flexible problem-solving.',
          deepInsight:
            'Shea frames concepts as representations operating at the interface between sub-personal perceptual/action systems and personal-level domain-general reasoning. By contrasting containment models against inferential and informational accounts, Shea develops a pluralistic, empirically tractable taxonomy tying neural coding formats to cognitive flexibility.',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Intelligent Behaviour, Autonomous Central Processes & Propositional Attitudes (Hebb 1949; Huxley 1953; Fodor 1985)',
          tier: 'Basic',
          layer1_whatIsIt:
            'Intelligent behavior is not a mechanical knee-jerk chain of reflexes glued to immediate sensory triggers; it is flexible, goal-directed action guided by **internal mental representations** (**Hebb 1949**) evolved through neural cortical integration (**Huxley 1953**) and theorized in cognitive science as **Propositional Attitudes** (`believing that P`, `desiring that Q`) interpreted realistically via **Functionalism** and the **Representational Theory of Mind (`RTM`)** (**Fodor 1985**).',
          layer2_whyItMattersAndAnalogy:
            'Think of a chess grandmaster staring motionless at a board for three minutes before moving a knight, or a predator circling behind a ridge where its prey is temporarily invisible. A strict mid-20th-century behaviorist tries to treat mind as an empty black box wired directly from `Stimulus → Response` (`sensory dominance`). **Donald Hebb (1949, Intro & Ch. 1)** exposes that illusion: identical retinal inputs elicit wildly different responses depending on **attention, set, and expectancy**—proving the brain runs self-sustaining **autonomous central processes** (`cell assemblies`). **Julian Huxley (1953, Ch. 4)** situates this capacity inside evolutionary history as the gradual rise of cortical awareness and psychosocial integration, while **Jerry Fodor (1985, “Fodor’s Guide to Mental Representation”)** maps how **Realism** about beliefs and desires defeats **Anti-Realism** (`Instrumentalism` and `Eliminative Materialism`) by grounding **Propositional Attitudes** in real internal mental symbols!',
          layer3_deepMechanism:
            'Trace **Unit 1’s foundational triad** step by step:\n**(1) Neuropsychological Basis (`Hebb 1949, Intro & Ch. 1`):** Hebb rejects behaviorism’s `"sensory dominance"` (`S → R`), positing **autonomous central processes (`ACP`)**—reverberatory cortical loops (**cell assemblies** strengthened via synaptic coincidence: *neurons that fire together wire together*) that bridge perception, expectancy, and delayed behavior.\n**(2) Evolutionary Escalation (`Huxley 1953, Ch. 4`):** Huxley tracks mental activity from elementary protoplasmic irritability through vertebrate cortical expansion, proving **awareness and concept-like organization** operate as adaptive evolutionary instruments rather than epiphenomenal accidents.\n**(3) Philosophical Cartography (`Fodor 1985, Mind 94: 76–100`):** Fodor’s “Intelligent Auntie’s Vade-Mecum” organizes positions on **Propositional Attitudes** (`S believes that p`):\n  - **Eliminativism / Anti-Realism:** Denies beliefs/desires exist (`merely false folk-psychology myths`) or treats them strictly as predictive **Instrumentalist** conveniences (`Dennett`-style stances without inner causal tokens).\n  - **Realism + Functionalism (`RTM`):** Insists propositional attitudes are real internal **causal-functional states** (`defined by input-processing-output roles, multiply realizable across silicon or neurons`) consisting in **computational relations to internal Mental Representations** (`Mentalese sentences`).',
          layer4_dialecticalObjections:
            'Anti-realists (`Churchland` Eliminativists; `Dennett` Instrumentalists) object that folk-psychological `"beliefs"` look suspiciously linguistic and rough compared to continuous synaptic weights (`Challenging RTM Realism`). **Fodor (1985)** fires back with the **No-Miracles Argument for Folk Psychology**: intentional generalizations (`“If X wants water and believes the tap works, X turns the tap”`) predict behavior across infinite novel contexts with unmatched precision—making it miraculous if internal mental representations weren’t causally real!',
          layer5_expertFrontierAndTrap:
            '**#1 Architecture Trap (`Functionalism vs. RTM`):** NEVER equate bare **Functionalism** blindly with **Fodor’s RTM**! In **Fodor (1985)**, “Functionalism” simply defines mental types by causal role—which *alone* (`“Turing-machine functionalism without internal syntax”`) fails to explain *how* thoughts carry truth-conditions and compositional structure; **RTM** adds the crucial **symbolic representation layer** inside the functionalist box!',
          primarySource: 'Hebb (1949), Intro & Ch. 1; Huxley (1953), Ch. 4; Fodor (1985), Mind 94(373): 76–100',
          recallAnchor: '**Hebb (1949)** (`Autonomous Central Processes`) + **Huxley (1953)** (`Evolutionary Cortex`) → **Fodor (1985)** (`RTM Realism over Anti-Realism & bare Functionalism`).',
        },
        {
          id: 'u1_c2',
          name: 'Containment vs. Inferential Models, Abstract-Concrete & Concept vs. Stereotype (Laurence & Margolis 1999; Rey 1999; Shea 2024)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'Before evaluating competing theories of concepts (`Unit 2`), **Laurence & Margolis (1999, Ch. 1 §§1–5)**, **Georges Rey (1999)**, and **Nicholas Shea (2024, Preface & Ch. 1)** establish four decisive conceptual distinctions: **Mental Particulars vs. Abstract Senses (`Abstract-Concrete`)**, **Containment vs. Inferential conceptual structure**, **Metaphysical Concepts vs. Epistemological Conceptions/Stereotypes (`Rey`)**, and **Concepts as Plug-and-Play Interfaces (`Shea`)**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two doctors examine a patient’s golden-yellow rock sample: one uses quick everyday visual heuristics (`“looks yellowish, metallic, shiny → probably gold!”`), while the lab tests atomic number `79`. Suppose fools’ gold (`pyrite`) passes the quick visual test! **Georges Rey (1999, “Concepts and Stereotypes”)** warns cognitive psychologists against a catastrophic category error: confusing an agent’s **epistemological stereotype / conception** (`the fallible heuristic checklist we use to recognize gold or tigers`) with the **metaphysical concept** (`what objectively fixes category membership and taxonomic identity — atomic number 79`). Meanwhile, **Nicholas Shea (2024, Preface & Ch. 1)** asks why humans enjoy flexible cross-domain thought unlike rigid insects: our **concepts act as an “interface”**—recombinable working-memory tokens bridging content-general deliberation cleanly with special-purpose sensory, motor, and evaluative subsystems!',
          layer3_deepMechanism:
            'Master **these four core Unit 1 distinctions** cleanly:\n**(1) Abstract vs. Concrete Ontology (`Laurence & Margolis 1999, §§1–5`):** In philosophy (`Frege`), concepts are **abstract senses** (`mind-independent entities grasped by multiple thinkers`), whereas in cognitive science concepts are **concrete mental representations** (`spatiotemporal brain-implemented particulars inside individual heads`).\n**(2) Containment vs. Inferential Structure (`Laurence & Margolis 1999`):**\n  - **Containment Model:** Concept `C₁` (`UNMARRIED`) is part of `C₂` (`BACHELOR`) iff `C₁` is **literally contained as a proper syntactic/structural part** inside `C₂` (`whenever you token BACHELOR, you necessarily token UNMARRIED`).\n  - **Inferential Model:** `C₁` belongs to `C₂`’s structure iff `C₂` stands in a **privileged inferential disposition** toward `C₁` (`you can token RED without simultaneously tokening COLOR, yet remain disposed to infer COLOR from RED`).\n**(3) Concept vs. Conception/Stereotype (`Rey 1999`):** Prototypes and stereotypes belong to **epistemology** (`recognition heuristics, changeable across speakers`); **concepts** play a **metaphysical taxonomic role** (`stable reference across ignorance and error—e.g. a three-legged albino tiger is still a TIGER!`).\n**(4) Concepts at the Interface (`Shea 2024, Preface & Ch. 1`):** Concepts are not merely passive dictionaries; they are **domain-general working-memory handles** linking perceptual/motor systems with flexible reasoning.',
          layer4_dialecticalObjections:
            'Prototype psychologists (`Smith & Medin`, targeted by **Rey 1999**) object that metaphysical essences (`atomic number 79`) play zero role inside split-second human categorization (`only accessible features matter psychologically!`). **Rey (1999)** replies crisply: ordinary thinkers themselves **defer to experts and hidden essences** (`abandoning “fool’s gold” once told it fails chemical tests`), proving their actual **concept** (`GOLD`) transcends their surface **stereotype**!',
          layer5_expertFrontierAndTrap:
            '**#1 Containment-Inferential Trap (`Laurence & Margolis 1999`):** Notice that **Containment (`literal part-whole`)** makes conceptual decomposition **mandatory whenever tokened**, whereas **Inferential structure (`dispositional inference`)** permits **holistic networks** without simultaneous tokening—explaining why **Fodor** later uses **Containment** to attack **Inferential Role Semantics** in Unit 2!',
          primarySource: 'Laurence & Margolis (1999), Ch. 1 §§1–5; Georges Rey (1999); Nicholas Shea (2024), Preface & Ch. 1',
          recallAnchor: '**Laurence & Margolis (1999):** `Abstract vs. Mental Concrete` + `Containment (part-whole) vs. Inferential (dispositional)`. **Rey (1999):** `Metaphysical Concept ≠ Epistemological Stereotype`. **Shea (2024):** `Plug-and-Play Interface`.',
        },
        {
          id: 'u1_c3',
          name: 'Conceptual Development, Core Cognition & Quinian Bootstrapping (Susan Carey 2009, 2011)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'In *The Origin of Concepts* (`2009, Ch. 1`) and her *BBS Précis* (`2011`), **Susan Carey** resolves **Fodor’s Learning Paradox** (`how can a mind ever learn a radically richer concept than the primitives it starts with?`) by pairing innate domain-specific **Core Cognition** systems with a developmental mechanism of genuine conceptual discontinuity: **Quinian Bootstrapping**.',
          layer2_whyItMattersAndAnalogy:
            'Watch a three-year-old learn to count: first she recites `“one, two, three, four, five...”` mechanically like a nursery rhyme (`“eeny, meeny, miny, moe”`) without knowing what `"four"` means (`she is a "one-knower" or "two-knower" who hands you a random fistful when asked for "four" marbles!`). Suddenly, around age 3.5–4, a cognitive phase-shift clicks: she grasps the **Successor Principle** (`adding one object advances exactly one step up the count list`), unlocking **all exact positive integers (`CP-knower`)**! How could an infant leap from tracking only `1–3` exact items (`Parallel Individuation`) and fuzzy ratios (`Approximate Number System`) to exact `"7"` or `"42"`—concepts *inexpressible* in her innate repertoire? Carey’s answer: **Quinian Bootstrapping** uses **empty linguistic placeholders (`count words`)** inside structured routines until abductive modeling births genuinely new conceptual content!',
          layer3_deepMechanism:
            'Reconstruct **Carey’s (`2009 Ch. 1; 2011 BBS`) developmental architecture**:\n**(1) Innate Foundation — Core Cognition:** Human infants (`and non-human animals`) inherit evolutionary, domain-specific, **iconic/analog perceptual-input analyzers** persisting lifelong: *(i)* **Object-file / Parallel Individuation** (`tracking up to 3–4 bounded cohesive objects`), *(ii)* **Approximate Number System (`ANS`)** (`Weber-fraction ratio magnitude estimation`), *(iii)* **Goal-directed Agency**, and *(iv)* **Core Intuitive Physics**. Yet Core Cognition lacks exact integers `> 4` (`no exact "7"`!), fraction/rational numbers, or scientific notions (`WEIGHT vs. DENSITY`, `HEAT vs. TEMPERATURE`).\n**(2) The 3-Step Engine of Quinian Bootstrapping (`named after W.V.O. Quine`):**\n  - *Step 1 (`Uninterpreted Placeholders`):* Child memorizes a **public symbol system** (`count words “one, two, three, four…”` or algebraic equations like `F = ma`) linked horizontally to each other in syntax before grasping what the symbols refer to.\n  - *Step 2 (`Modeling Processes`):* Through **analogy, inductive inference, limiting-case thought experiments, and cross-domain mapping**, the child coordinates the count-list order with innate **Parallel Individuation (`1, 2, 3`)** and **set-inclusion/one-to-one correspondence**.\n  - *Step 3 (`Conceptual Discontinuity`):* An **abductive leap** binds the placeholder network to the world, creating a **genuinely new, incommensurable concept (`exact cardinality / positive integer`)** irreducible to any Boolean combination of Core Cognition primitives!',
          layer4_dialecticalObjections:
            '**Fodorians & Pure Nativists (`Fodor 2008`, `Rey`, `Laurence & Margolis 2024`)** challenge Carey’s **Bootstrapping Circularity**: *If the child’s hypothesis-testing mechanism can formulate and confirm the rule `“next count word = +1”`, didn’t the child ALREADY possess the concept `EXACTLY ONE MORE` inside Mentalese before Bootstrapping even started?!* Carey concedes sub-conceptual resources (`set-addition, small-number files`) aid the leap, yet maintains *unifying them via external linguistic symbols creates an unprecedented, qualitatively new representational system*!',
          layer5_expertFrontierAndTrap:
            '**#1 Developmental Trap (`Continuity vs. Discontinuity`):** Distinguish Carey cleanly from **both extremes**: unlike **Piagetian/Empiricist blank-slates**, Carey strongly affirms **rich innate Core Cognition**; yet unlike **Fodorian Radical Concept Nativism**, she defends **qualitative conceptual discontinuity (`genuine novelty`)** across both child development and the history of science (`Galileo’s speed/acceleration`, `Black’s heat/temperature`)!',
          primarySource: 'Susan Carey (2009), The Origin of Concepts, Ch. 1; Carey (2011), BBS 34: 113–167',
          recallAnchor: '**Susan Carey (2009/2011):** **Core Cognition** (`Object-files + ANS`) + **Quinian Bootstrapping** (`count-word placeholders + abductive modeling`) → **Qualitative Conceptual Discontinuity**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'The Anti-Behaviorist & Realist Argument for RTM (`Autonomous Central Processes` → `Propositional Attitudes`)',
          proponent: 'Donald Hebb (1949) & Jerry Fodor (1985)',
          sourceWork: 'The Organization of Behavior (1949), Intro & Ch. 1; "Fodor’s Guide to Mental Representation" (1985)',
          premises: [
            '**P1 (`Failure of Sensory Dominance — Hebb 1949`):** Identical immediate sensory stimuli produce divergent behaviors depending on internal **attention, set, and expectancy**, proving central nervous systems sustain **autonomous central processes** (`cell assemblies`) beyond `Stimulus → Response` arcs.',
            '**P2 (`Predictive Indispensability of Folk Psychology — Fodor 1985`):** Intentional generalizations invoking **Propositional Attitudes** (`believing that p, desiring that q`) uniquely explain and predict systematic, novel human and animal behavior across arbitrary contexts.',
            '**P3 (`RTM Causal Requirement — Fodor 1985`):** Intentional generalizations cannot hold reliably by mere coincidence (**Anti-Realist Instrumentalism fails**); attitudes must correspond to causally efficacious internal **Mental Representations** participating in **functional computational processes**.',
          ],
          bridgeRule:
            'Inferring the best naturalistic explanation (`Inference to the Best Explanation`) for non-stimulus-bound intelligence and the unmatched predictive success of intentional psychology requires causally real internal representations.',
          conclusion:
            '**Intentional Realism & RTM (`Functionalism + Mental Representation`)** are empirically indispensable (`refuting both radical Behaviorism and Eliminativism`).',
          classicObjection:
            '**Eliminative Materialists (`Churchland`)** argue folk psychology is a stagnant pre-scientific myth—like *phlogiston* or *caloric*—bound to be replaced completely by pure neurocomputational vector kinematics.',
          counterReply:
            '**Fodor (1985)** counters that unlike phlogiston, intentional attribution works universally in everyday coordination and underlies **every cognitive science experiment** (`which measures subjects’ perceptions, beliefs, and task goals`), while **Hebb’s cell assemblies** bridge neurons cleanly to symbolic architecture rather than erasing representations!',
        },
        {
          id: 'u1_a2',
          title: 'Georges Rey’s Critique of Prototype Identification (`Concepts ≠ Stereotypes`)',
          proponent: 'Georges Rey (1999)',
          sourceWork: '"Concepts and Stereotypes," in Margolis & Laurence (Eds.), Concepts: Core Readings (1999)',
          premises: [
            '**P1 (`Metaphysical vs. Epistemological Roles`):** A **concept** performs a **metaphysical/taxonomic function** (`determining objectively what falls in a category across minds and times`), whereas a **stereotype/conception** performs an **epistemological function** (`providing fallible heuristic cues used by individuals to categorize quickly`).',
            '**P2 (`Divergence Under Ignorance, Error, and Atypicality`):** Speakers routinely possess accurate concepts (`e.g., GOLD, TIGER, GRANDMOTHER`) while holding false, incomplete, or atypical surface stereotypes (`e.g. an albino, three-legged tame tiger lacks striped-fierce prototype traits yet remains a real TIGER`).',
            '**P3 (`Deference & Stability`):** Across scientific revision (`discovering whales are mammals, not fish`), the **concept** preserves stable reference to the biological kind while the **stereotype** transforms radically.',
          ],
          bridgeRule:
            'By Leibniz’s Law (`Indiscernibility of Identicals`), if `X` (`concepts`) differs systematically from `Y` (`stereotypes`) in stability, modal extension, and corrigibility, `X ≠ Y`.',
          conclusion:
            'Psychological **prototype/stereotype theories** map **epistemological conceptions**, NOT **concepts themselves** (`blocking premature dismissal of referential or classical taxonomy`).',
          classicObjection:
            '**Psychological Prototype Defenders (`Rosch, Smith & Medin`)** object that metaphysical hidden essences (`DNA, atomic number`) play no causal role inside rapid everyday mental categorization (`typicality effects in reaction times`).',
          counterReply:
            '**Rey (1999)** grants prototypes govern *fast recognition heuristics (`conceptions`)*, yet maintains psychology itself needs **concepts** to explain **stability of reference, disagreement across rival beliefs about the same kind, and expert deference**!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Autonomous Central Process (Cell Assembly)',
          tradition: 'Neuropsychology (Donald Hebb 1949)',
          literalMeaning: 'Self-sustaining neural circuit independent of immediate sensory trigger',
          technicalMeaning:
            'Reverberating cortical loops of interconnected neurons (`strengthened via Hebbian coincidence`) mediating **attention, expectancy, and thought** without requiring continuous external sensory stimulation.',
          contrastTerm: 'Sensory Dominance (`S → R` Reflex Arc)',
          sourceAnchor: 'Hebb (1949), Intro & Ch. 1',
        },
        {
          term: 'Propositional Attitude & RTM Realism',
          tradition: 'Philosophy of Mind (Jerry Fodor 1985)',
          literalMeaning: 'Relational stance toward an internal mental proposition',
          technicalMeaning:
            'Mental states (`S believes/desires/hopes that P`) analyzed realistically under **Representational Theory of Mind (`RTM`)** as **functional computational relations** to causally active internal symbolic representations.',
          contrastTerm: 'Instrumentalism / Eliminative Materialism',
          sourceAnchor: 'Fodor (1985), Mind 94: 76–100',
        },
        {
          term: 'Containment vs. Inferential Model',
          tradition: 'Philosophical Theory of Concepts (Laurence & Margolis 1999)',
          literalMeaning: 'Structural literal part-whole vs. inferential disposition',
          technicalMeaning:
            'In the **Containment Model**, constituent `C₁` is literally a proper structural part tokened whenever `C₂` is tokened; in the **Inferential Model**, `C₂` merely bears a **privileged inferential disposition** toward `C₁`.',
          contrastTerm: 'Conceptual Atomism (Unstructured Primitives)',
          sourceAnchor: 'Laurence & Margolis (1999), Ch. 1 §§1–5',
        },
        {
          term: 'Core Cognition & Quinian Bootstrapping',
          tradition: 'Developmental Cognitive Science (Susan Carey 2009, 2011)',
          literalMeaning: 'Innate modular primitives & symbolic placeholder leap',
          technicalMeaning:
            '**Core Cognition** comprises innate, evolutionarily ancient domain-specific analyzers (`object tracking, ANS`); **Quinian Bootstrapping** builds radically new concepts by linking uninterpreted public symbol placeholders via analogical/inductive modeling.',
          contrastTerm: 'Radical Concept Nativism / Blank-Slate Empiricism',
          sourceAnchor: 'Carey (2009), Ch. 1; Carey (2011), BBS 34',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: THEORIES AND FORMATS OF CONCEPTS
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Theories and Formats of Concepts',
      whatThisUnitCovers:
        'Evaluates competing theories and formats of concepts—Image, Classical, Prototype, Inferential Role, Associative Neural Networks—and examines **Fodor & Pylyshyn (2015, Chs. 1–3)** alongside **Yousif & Brannon (2025)** and **Revencu, Pajot & Dehaene (2025)**.',
      simpleIntro:
        'Once we agree that minds use concepts, what do those concepts actually look like inside the brain’s workshop? Do they work like tidy dictionary definitions, fuzzy prototype snapshots, web-like inferential links, or purely meaningless tags wired directly to objects in the world? Jerry Fodor and Zenon Pylyshyn throw down a bold gauntlet in Minds Without Meanings: concepts have no inner dictionary definitions at all—dog simply locks onto dogs in the world through mental pointing! Then two brand-new studies from 2025 reveal that even visual perception uses surprisingly structured, grammar-like primitives—detecting holes, boundaries, and symmetrical shapes as naturally as words join into sentences.',
      readingGuides: [
        {
          citation: 'Jerry A. Fodor and Zenon Pylyshyn, Minds Without Meanings (Chs. 1–3, 2015)',
          simpleTakeaway:
            'Fodor and Pylyshyn launch a witty attack on the popular idea that knowing a concept means knowing lots of connected facts or definitions. Instead, they defend pure referentialism: what gives the concept water its meaning is simply its real-world link to water, not private mental associations—even tackling puzzles about unicorns and Morning Star vs. Evening Star.',
          deepInsight:
            'Targeting inferential-role semantics and semantic pragmatism, Fodor and Pylyshyn advocate pure informational atomism (mental symbols lack intrinsic meaning-constituting inferences and mean solely what they refer to). They confront classic challenges—Frege puzzles, empty concepts (unicorn), triangulation, and Plato’s problem of acquisition—via causal-informational mind-world locking.',
        },
        {
          citation: 'Sami R. Yousif and Elizabeth M. Brannon, Perceiving Topological Relations (2025)',
          simpleTakeaway:
            'Long before geometry class, human eyes notice something deeper than exact lengths or angles: whether a dot sits inside or outside a closed ring, or whether two shapes are connected. Yousif and Brannon show that our visual system treats these basic topological links as rapid, core building blocks of seeing.',
          deepInsight:
            'Yousif and Brannon provide empirical evidence that human vision natively encodes topological invariants—containment, connectedness, and holes—independently of metric Euclidean properties. Supporting geometric-primitive accounts of early representation, their findings reveal structured relational primitives operating spontaneously prior to explicit linguistic or mathematical training.',
        },
        {
          citation: 'Barbu Revencu, Mathias Pajot & Stanislas Dehaene, Representations of Geometric Shapes Have Syntactic Structure (2025)',
          simpleTakeaway:
            'When you glance at a complex shape—say, a tilted square sitting inside a circle—your brain does not snap one messy raw photo. Revencu, Pajot, and Dehaene show that vision parses shapes almost like miniature visual sentences, combining basic strokes, symmetries, and repetitions according to hidden structural rules.',
          deepInsight:
            'Testing visual memory and discrimination for geometric patterns, Revencu, Pajot, and Dehaene uncover syntactic compositionality within visual mental representations. Performance tracks minimum description length in a formal geometric language—indicating discrete primitives combined recursively via structural rules rather than unstructured pixel templates or continuous neural vectors.',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Classical, Prototype, Image, Inferential Role & Associative Neural Networks (Constraints & Evaluation)',
          tier: 'Basic',
          layer1_whatIsIt:
            'Cognitive science evaluates candidate concept theories—**Image Theory**, **Classical (Definitional) Theory**, **Prototype Theory**, **Inferential Role Semantics (`IRS`)**, and **Associative Neural Networks**—against five stringent architectural constraints: **Scope (`including abstract/logical concepts`), Categorization/Typicality, Compositionality (`combining parts into novel wholes`), Publicity (`shared across minds`), and Acquisition**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine building a mental dictionary from five rival blueprints. First, **Image Theory (`Locke/Hume`)** draws mental pictures—great for `"APPLE"`, catastrophic for `"TRIANGLE IN GENERAL"` (`Berkeley’s problem: any picture has to be equilateral OR scalene, never abstractly all triangles!`) or `"DEMOCRACY"`. Second, **Classical Theory** writes strict checklists (`BACHELOR = UNMARRIED ∧ ADULT ∧ MALE`)—great for math, yet **Wittgenstein’s `"GAME"`** reveals real categories often lack strict necessary-and-sufficient definitions, while **Rosch’s typicality effects** show humans verify `"ROBIN is a bird"` faster than `"PENGUIN is a bird"`. Third, **Prototype Theory** stores weighted statistical averages (`fluffy, flies, chirps`), matching typicality smoothly—yet explodes on **Compositionality**: the prototype of **`PET`** (`cuddly dog/cat`) plus **`FISH`** (`salmon/trout`) does **NOT** predict **`PET FISH`** (`tiny bright orange goldfish`!). Fourth, **Inferential Role Semantics (`IRS`)** defines concepts via web-links to other concepts—yet collapses into **Holism** (`changing one belief changes every concept, killing Publicity!`). Fifth, **Associative Neural Networks** scatter activation across connectionist weights—yet fail **systematic combinatorial productivity** without symbolic syntax!',
          layer3_deepMechanism:
            'Evaluate **all five formats** across cognitive science constraints:\n**(1) Image Theory:** Representational format = sensory-analog icons. **Fails:** *Abstract/logical concepts* (`NEGATION, JUSTICE`), *indeterminacy* (`picture of "dog" depicts specific breed/pose`), and *Scope*.\n**(2) Classical Theory (`Containment`):** Concept = definitional set of necessary & sufficient features. **Strengths:** *Compositionality* (`logical conjunction`) and *Analyticity*. **Fails:** *Lack of convincing definitions* for natural kinds/artifacts (`BACHELOR` rare exception vs. `CHAIR, GAME, WATER`), *Typicality/Graded Membership effects*, and *Vague boundaries*.\n**(3) Prototype Theory (`Probabilistic`):** Concept = weighted summary representation of typical features (`Rosch`). **Strengths:** Explains *reaction-time typicality gradients* and *family resemblance*. **Fails:** **The Compositionality Crisis (`PET FISH` / `STRIPED APPLE` / `STONE LION`)** (`prototypes lack recursive combinatorial algebra!`), *Ignorance/Error* (`a non-flying penguin is still 100% a BIRD`), and *Logical operators* (`what is the prototype of NOT A CAT?!`).\n**(4) Inferential Role Semantics (`IRS`) / Semantic Pragmatism:** Concept’s content = its inferential or practical functional role (`how it is used in inference/action`). **Fails:** Without an unprincipled **Analytic/Synthetic distinction (`Quine`)**, **Holism** destroys **Publicity** (`two speakers with slightly different beliefs literally share zero concepts!`).\n**(5) Associative Neural Networks:** Distributed continuous weights (`associationism`). **Fails:** **Plato’s Problem** (`fails to abstract invariant structure without huge data`) and **Compositionality/Systematicity** unless implementing classical symbol-binding (`Unit 4`).',
          layer4_dialecticalObjections:
            'Defenders of **Hybrid Theories (`Dual-Factor`, `Neoclassical`, or `Theory-Theory`)** attempt rescues by pairing **internal prototypes** (`for fast recognition`) with **referential cores** (`for stability and composition`). **Fodor & Pylyshyn (2015)** counter mercilessly that *if* the referential core already does all semantic composition and stability work, the internal `"meaning/prototype"` ceases to be part of the **concept** itself—echoing **Georges Rey’s (1999)** divide between **Conception** and **Concept**!',
          layer5_expertFrontierAndTrap:
            '**#1 Compositionality Litmus Test (`The Pet Fish Trap`):** Keep the exact logic straight! Why does **PET FISH** kill **Prototype Theory** (and **Exemplar Theory**)? Because **`Guppy`** is a *highly typical* **`PET FISH`**, even though `guppy` is an *atypical* **`PET`** (`not furry/cuddly`) AND an *atypical* **`FISH`** (`not large ocean food-fish`)—proving conceptual combination operates over **syntactic composition + world-reference**, NOT prototype feature-averaging!',
          primarySource: 'Fodor & Pylyshyn (2015), Minds without Meanings, Chs. 1–2; Laurence & Margolis (1999), Ch. 1',
          recallAnchor: '**Image** (`fails abstractness`) → **Classical** (`fails definitions/typicality`) → **Prototype** (`fails PET FISH compositionality & Ignorance`) → **IRS/Associative** (`fails Holism/Systematicity`).',
        },
        {
          id: 'u2_c2',
          name: 'Fodor & Pylyshyn (2015): Minds Without Meanings (`Pure Referentialism`, `Frege`, `Semantic Pragmatism`, `Triangulation`, `Empty Concepts`, `Plato’s Problem`)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *Minds without Meanings* (`2015, Chs. 1–3`), **Jerry Fodor and Zenon Pylyshyn** unleash a revolutionary **“Contrarian Semantics”**: **concepts have NO internal meanings, definitions, senses, or pragmatic use-rules whatsoever**—**Reference** (what symbols pick out in the external world via preconceptual **Perceptual Reference**) is the **sole semantic property of thought**!',
          layer2_whyItMattersAndAnalogy:
            'Why did philosophy invent **Fregean Senses (`Sinn`)** in the first place? Look at **Frege’s Puzzle**: *Oedipus famously desires to marry `JOCASTA` while vehemently refusing to marry `HIS MOTHER`—even though Jocasta and his mother are the exact same person (`co-referential`)!* If reference is all there is, asks the classic Fregean, how can rational Oedipus hold opposite attitudes toward one woman?! Traditional cognitive science answered with **Two-Factor Theories**: concepts must carry internal **“meanings/senses”** (`descriptions inside the head`) alongside external **reference**. **Fodor & Pylyshyn (2015, Chs. 2–3)** flip the table: you do **NOT** need ghostly internal `"meanings"` to solve Frege cases! Oedipus simply harbors **two distinct syntactic mental symbols (`Mentalese` tokens `JOCASTA` and `MY-MOTHER`)** wired to the same referent! Two different syntactic vehicles inside computational thought explain opacity cleanly—leaving **zero need for Fregean senses (`minds without meanings`)**!',
          layer3_deepMechanism:
            'Track **all seven interlocking Unit 2 topics** inside **Fodor & Pylyshyn (2015, Chs. 1–3)**:\n**(1) Critique of Semantic Pragmatism (`Ch. 1`):** Rejects the pragmatist/Wittgensteinian/embodied dogma that *“thinking is always for doing”* (`reducing concepts to behavioral skills or inferential know-how`), diagnosing it as neo-behaviorism incapable of explaining truth, compositionality, or detached contemplation.\n**(2) Critique of Two-Factor Theories (`Ch. 2`):** Rejects pairing *Reference* with *Sense/IRS/Prototypes*; internal conceptual roles remain holistic, uncompositional, and semantically idle.\n**(3) Pure Referentialism & Frege Cases (`Ch. 3`):** Reference (`extensional world-hooking`) is the **only** semantic property; **Frege opacity** (`Cicero/Tully`, `Morning Star/Evening Star`) is handled purely via **distinct mental symbol types (`modes of presentation` = distinct syntactic Mentalese expressions**, NOT semantic senses!).\n**(4) Perceptual Reference & Preconceptual Mechanisms (`FINSTs`):** How do symbols hook onto things *without* internal descriptions? Through **preconceptual, modular perceptual indexing mechanisms (`Pylyshyn’s FINSTs — Fingers of Instantiation`)** establishing causal **perceptual reference** inside the “perceptual circle” before concepts categorize.\n**(5) Triangulation:** Skeptical of Davidsonian social/interpretive triangulation (`which collapses into holism`), anchoring symbols instead via direct nomic causal tracking from world to modular visual index to thought.\n**(6) Plato’s Problem:** How do finite minds acquire rich universal concepts from impoverished stimuli? Empiricist sensory-atom definitions fail completely; innate conceptual architecture + direct causal locking solve poverty of stimulus.\n**(7) Empty Concepts (`UNICORN`, `PHLOGISTON`):** The toughest vulnerability of pure referentialism—if reference is the *only* semantic property, how do empty symbols differ cognitively from one another (`UNICORN ≠ GOLDEN MOUNTAIN`)?',
          layer4_dialecticalObjections:
            'Critics nail **Fodor & Pylyshyn (2015)** right on **Empty Concepts** and **Sub-Propositional Modality**: if neither `UNICORN` nor `CHIMERA` refers to any existent physical individual (`identical empty extension = ∅`), how can pure Referentialism explain why *thinking about unicorns* differs systematically from *thinking about chimeras*? Appealing purely to uninstantiated `complex syntactic compounds` (`HORNED ∧ HORSE` vs. `LION ∧ GOAT ∧ SERPENT`) helps only for *complex* empty concepts—leaving simple empty names (`VULCAN`, `PHLOGISTON`) notoriously problematic for strict extensionalism!',
          layer5_expertFrontierAndTrap:
            '**#1 Frege Trap (`Modes of Presentation`):** NEVER think **Fodor & Pylyshyn (2015)** deny Frege’s psychological puzzle (`that believing Hesperus shines ≠ believing Phosphorus shines`)! They **accept the puzzle** while **rejecting Frege’s semantic solution (`Sinn`)**: for Fodor & Pylyshyn, **syntactic/vehicle identity** inside Mentalese (`two distinct symbol-types sharing one referent`) solves Frege cases *without* importing `"meanings"`!',
          primarySource: 'Fodor & Pylyshyn (2015), Minds without Meanings, Chs. 1–3',
          recallAnchor: '**Fodor & Pylyshyn (2015):** Kill **Semantic Pragmatism** & **Fregean Senses** → **Reference = sole semantic property** (`distinct Mentalese syntax handles Frege cases`; `FINSTs` anchor **Perceptual Reference**; **Empty Concepts** pose the acute residue!).',
        },
        {
          id: 'u2_c3',
          name: 'Topological Visual Primitives & Visual Syntactic Structure (Yousif & Brannon 2025; Revencu, Pajot & Dehaene 2025)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Moving directly from philosophical debates into 2025 experimental cognitive science, **Yousif & Brannon (2025, *Psychological Science*)** demonstrate that human vision automatically extracts **non-Euclidean topological relations** (`T-junctions, crosses, holes`) as foundational **visual primitives**, while **Revencu, Pajot & Dehaene (2025 MS)** deploy linguistic **constituency tests** to prove that human mental representations of geometric shapes possess genuine **hierarchical syntactic structure** absent in artificial deep neural networks.',
          layer2_whyItMattersAndAnalogy:
            'Look at the **London Underground or Delhi Metro map**: distances and exact angles are wildly distorted—yet you navigate effortlessly because the map preserves **topology** (`which lines cross, branch via T-junctions, or form closed loops/holes`). **Yousif & Brannon (2025)** show human visual cognition works similarly: across six experiments (`object matching, numerosity estimation, visual search`), shifting a single topological junction alters rapid perception faster and more powerfully than large Euclidean metric distortions! Now push one step deeper with **Revencu, Pajot & Dehaene (2025 MS)**: in linguistics, sentences aren’t flat bead-chains—`“[Old men] and [women]”` vs. `“[Old [men and women]]”` parses the same words into rival **hierarchical syntax trees**. Revencu et al. prove the *exact same constituency trees* govern visual geometry: watching a shape drawn dynamically assigns alternative **syntactic trees** to the *identical pixel image*, making subparts inside the *same subtree* far easier to spot than identical parts straddling different subtrees!',
          layer3_deepMechanism:
            'Master **both empirical breakthroughs (`Unit 2 Essential Readings`)** cleanly:\n**(1) Perceiving Topological Relations (`Yousif & Brannon 2025, Psych. Sci. 36(2): 71–86`):**\n  - *Hypothesis:* Beyond metric Euclidean geometry (`exact lengths, angles`), visual processing privileges **topological invariants** (`connectivity, containment/holes, intersections/crosses, T-junctions`).\n  - *Empirical Proof:* Across **6 behavioral experiments** (`object matching, visual search, number estimation`), changes in simple **topological junctions** robustly drive fast visual discrimination and perceived numerosity/grouping—establishing topological relations as **pre-conceptual visual primitives** supporting relational representation.\n**(2) Syntactic Structure in Geometric Shape Representations (`Revencu, Pajot & Dehaene 2025 MS`):**\n  - *Method:* Imported formal **linguistic constituency tests** directly into visual shape perception:\n    - **Structural Ambiguity:** Identical physical shapes receive *different* internal mental parses depending on prior drawing animations.\n    - **Subtree Priming / Constituent Detection:** Visual subparts falling inside the **same syntactic subtree** are detected faster and more accurately than equidistant parts crossing subtree boundaries.\n    - **Hierarchical Reconfiguration / Movement:** Splitting or moving shape fragments is significantly easier higher up the constituent tree.\n  - *AI Contrast:* Standard artificial vision networks (**CNNs and Vision Transformers**) fail to exhibit human-like **syntactic constituent sensitivity**, exposing a sharp format gap between **associative statistical weights** and **symbolic syntactic trees**!',
          layer4_dialecticalObjections:
            'Connectionist and deep-learning advocates object that modern transformer vision architectures trained at scale might *approximate* hierarchical shape grouping implicitly without explicit tree symbols. **Revencu, Pajot & Dehaene (2025)** show directly that even state-of-the-art CNNs and Vision Transformers fail diagnostic **constituency tree tests** (`structural ambiguity & subtree boundary effects`), reinforcing **Fodor & Pylyshyn’s** claim that **associative networks (`Unit 2`) lack true syntactic constituency**!',
          layer5_expertFrontierAndTrap:
            '**#1 Empirical Format Bridge (`Unit 2 → Unit 4`):** Notice how **Yousif & Brannon (2025)** and **Revencu et al. (2025)** together shatter the cliché that *vision = purely flat unstructured pixels*: low-level perceptual primitives already encode **topological relations** (`Yousif & Brannon`) organized into **recursive hierarchical constituent trees** (`Revencu, Pajot & Dehaene`)—directly paving the bridge into Unit 4’s **Language of Thought for Geometry (`Sablé-Meyer et al. 2022, 2025`)**!',
          primarySource: 'Yousif & Brannon (2025), Psychological Science 36(2): 71–86; Revencu, Pajot & Dehaene (2025 MS)',
          recallAnchor: '**Yousif & Brannon (2025):** Visual primitives track **topology (`T-junctions, crosses, holes`)**. **Revencu et al. (2025):** Visual shapes pass **linguistic constituency tests (`ambiguity, subtree detection`)** unlike CNNs/ViTs!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'The Anti-Pragmatist & Pure Referentialist Argument (`Minds without Meanings`)',
          proponent: 'Jerry Fodor & Zenon Pylyshyn (2015)',
          sourceWork: 'Minds without Meanings: An Essay on the Content of Concepts (2015), Chs. 1–3',
          premises: [
            '**P1 (`Semantic Pragmatism & Two-Factor Failure`):** Theories tying conceptual content to practical use (`Semantic Pragmatism`), statistical typicality (`Prototypes`), or internal inferential webs (`IRS`) violate **Compositionality** (`e.g. PET FISH`, `BROWN COW`) and succumb to **Holism** (`preventing shared public concepts across differing beliefs`).',
            '**P2 (`Syntactic Sufficiency for Frege Opacity`):** Intensional cognitive puzzles (`e.g. Oedipus seeking JOCASTA while avoiding MY MOTHER`) do **not** require internal Fregean `Senses`; distinct **syntactic Mentalese symbols (`vehicles`)** with identical external referents explain rational opacity cleanly.',
            '**P3 (`Direct Perceptual Reference`):** Encapsulated preconceptual mechanisms (`Pylyshyn’s FINST visual indexes`) anchor mental symbols causally onto distal objects without descriptive intermediaries (`bypassing empiricist definitions & Plato’s Problem`).',
          ],
          bridgeRule:
            'If internal `"meanings"` fail compositionality/publicity while **syntactic Mentalese structure + direct causal reference** handles both opacity and world-hooking, Ockham’s Razor eliminates `"meanings"` altogether.',
          conclusion:
            '**Concepts possess no internal meanings or senses**—**Reference** (paired with formal syntax and preconceptual perceptual indexing) exhausts semantics.',
          classicObjection:
            '**The Empty Concepts & Simple-Synonym Objection:** Purely extensional reference assigns identical semantic value (`∅`) to `UNICORN`, `CENTAUR`, and `PHLOGISTON`, seemingly collapsing distinct cognitive contents—especially for syntactically *simple* fictional terms!',
          counterReply:
            '**Fodor & Pylyshyn (2015)** handle complex empty terms (`HORNED ∧ HORSE ≠ MAN ∧ HORSE`) purely via **syntactic differences among empty components** (`though critics press whether simple empty concepts like VULCAN remain an unresolved cost of hyper-extensionalism!`).',
        },
        {
          id: 'u2_a2',
          title: 'The Constituency-Test Argument for Syntactic Structure in Visual Shapes',
          proponent: 'Barbu Revencu, Maxence Pajot & Stanislas Dehaene (2025 MS)',
          sourceWork: 'Representations of geometric shapes have syntactic structure (2025 MS)',
          premises: [
            '**P1 (`Linguistic Diagnostic Transfer`):** Genuine **hierarchical syntactic representation** (as opposed to flat associative pixel arrays or compression metrics) displays diagnostic **constituency signatures**: *structural ambiguity under identical stimuli*, *within-subtree subpart facilitation*, and *hierarchical movement costs*.',
            '**P2 (`Empirical Shape Constituency Signatures`):** Experiments show identical geometric drawings elicit **rival structural parses** depending on preceding drawing animations, and human observers detect/reconfigure shape subparts faster when unified inside a **single constituent subtree** rather than split across subtrees.',
            '**P3 (`Neural Network Deficit`):** Parallel tests on artificial **Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs)** fail to reproduce these constituent-boundary effects.',
          ],
          bridgeRule:
            'Systematic behavioral sensitivity to tree boundaries and structural ambiguity—controlled for flat pixel complexity—diagnostically indexes internal **constituent syntax**.',
          conclusion:
            'Human mental representations of visual geometric shapes possess **genuine syntactic tree structure**, defeating purely associative connectionist accounts of vision.',
          classicObjection:
            '**Low-Level Gestalt / Compression Critique:** Perhaps simple spatiotemporal proximity during the drawing animation merely created temporary perceptual grouping (`low-level memory trace`) rather than full recursive linguistic-style syntax.',
          counterReply:
            '**Revencu, Pajot & Dehaene (2025)** specifically matched visual complexity, Gestalt proximity, and data-compression metrics across intra-subtree and cross-subtree probes, isolating **abstract constituent hierarchy** beyond flat compression!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Compositionality Constraint ("Pet Fish" Problem)',
          tradition: 'Philosophy of Cognitive Science (Fodor & Pylyshyn 2015)',
          literalMeaning: 'Whole concept’s content determined strictly by parts and syntax',
          technicalMeaning:
            'The requirement that complex concepts (`BROWN COW, PET FISH`) inherit their semantic content systematically from constituent concepts and syntactic rules—fatal to **Prototype Theory** (`since typical pet fish ≠ typical pet + typical fish`).',
          contrastTerm: 'Prototype Feature Averaging / Holism',
          sourceAnchor: 'Fodor & Pylyshyn (2015), Ch. 2',
        },
        {
          term: 'Semantic Pragmatism vs. Pure Referentialism',
          tradition: 'Contrarian Semantics (Fodor & Pylyshyn 2015)',
          literalMeaning: 'Meaning as practical use vs. Reference as sole semantic property',
          technicalMeaning:
            '**Semantic Pragmatism** grounds conceptual content in practical capacities/uses (`criticized as neo-behaviorism`); **Contrarian Referentialism** insists **Reference** alone constitutes conceptual content, replacing Fregean `Sinn` with distinct **Mentalese syntactic vehicles**.',
          contrastTerm: 'Two-Factor Theory / Inferential Role Semantics',
          sourceAnchor: 'Fodor & Pylyshyn (2015), Chs. 1–3',
        },
        {
          term: 'Perceptual Reference (`FINSTs`) & Empty Concepts',
          tradition: 'Modular Vision & Externalism (Fodor & Pylyshyn 2015)',
          literalMeaning: 'Preconceptual visual indexing & non-denoting concepts',
          technicalMeaning:
            '**Perceptual Reference** anchors symbols to distal objects via encapsulated preconceptual **visual indexes (`FINSTs`)**; **Empty Concepts** (`UNICORN, PHLOGISTON`) lack actual-world referents (`∅`), testing pure referentialism.',
          contrastTerm: 'Descriptive Mediated Reference',
          sourceAnchor: 'Fodor & Pylyshyn (2015), Chs. 2–3',
        },
        {
          term: 'Topological Primitives & Visual Constituency',
          tradition: 'Empirical Vision Science (Yousif & Brannon 2025; Revencu et al. 2025)',
          literalMeaning: 'Non-metric connectivity & hierarchical part-tree parsing',
          technicalMeaning:
            '**Topological Primitives** (`T-junctions, crosses, holes`) automatically drive visual matching/search (`Yousif & Brannon 2025`); **Visual Constituency** demonstrates shapes parse into **hierarchical syntactic subtrees** (`Revencu et al. 2025`).',
          contrastTerm: 'Pure Euclidean Metric / Flat Pixel CNNs',
          sourceAnchor: 'Yousif & Brannon (2025); Revencu, Pajot & Dehaene (2025)',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: BEYOND CONCEPTS?
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Beyond Concepts?',
      whatThisUnitCovers:
        'Explores naturalistic **Teleosemantics**, **Historical Etiology**, **Normativity**, and proposals moving beyond classical concepts via **Millikan (2017, Chs. 3 & 13)**, **Neander (2017, Chs. 4 & 8)**, **Shea (2024, Ch. 5 & Varitel 2018)**, and **Laurence & Margolis (2024, Ch. 1)**.',
      simpleIntro:
        'Every thought can be wrong—you can mistake a shadow in the bushes for a bear. Yet plain rocks and puddles never make mistakes! How can physical firing neurons inside your brain possibly get things right or wrong? Unit 3 enters teleosemantics, the evolutionary attempt to ground meaning in biological purpose: just as a heart’s job is pumping blood, a brain state’s job is signaling real features of the environment. Ruth Millikan even proposes retiring the messy word concept in favor of sharper tools—unicepts and unitrackers—while Karen Neander and Nicholas Shea test this against a famous brain-teaser: if lightning accidentally assembled an atom-for-atom replica of you in a swamp with zero evolutionary history, would Swampman have real thoughts?',
      readingGuides: [
        {
          citation: 'Ruth Garrett Millikan, Beyond Concepts (Chapters 3 & 13, 2017)',
          simpleTakeaway:
            'Millikan argues that philosophers have tangled themselves up by squeezing wildly different mental tools under the single label concept. Instead, she introduces unitrackers (skills that recognize the same person or food across glimpses, sounds, and smells) and unicepts (personal mental folders gathering facts about them)—linking language signs directly to living reality.',
          deepInsight:
            'Millikan replaces traditional concepts with a teleosemantic functional architecture distinguishing unitrackers (perceptual-cognitive mechanisms tuned to re-identify real-world individuals, kinds, or properties across diverse cues) from unicepts (stored information hubs). Public linguistic terms act as conventionalized perceptual symptoms piggybacking on these biologically grounded tracking systems.',
        },
        {
          citation: 'Karen Neander, A Mark of the Mental (Chapters 4 & 8, 2017)',
          simpleTakeaway:
            'Neander sharpens how evolution explains mental meaning—what she calls informational teleosemantics. Imagine a frog’s brain firing whenever a small dark dot zips past; because that signal evolved to help catch nutritious flies, it means fly-food even when fooled by a black pebble. She also bravely tackles Swampman, asking whether history is required for genuine thought.',
          deepInsight:
            'Neander articulates a rigorous naturalistic theory of sensory-perceptual content grounded in selected causal-informational functions, separating biological mapping functions from consumer-based alternatives. Confronting Davidson’s Swampman objection, she distinguishes historical etiology for teleological normativity from real-time causal structure, clarifying why evolutionary history remains pivotal for explaining misrepresentation.',
        },
        {
          citation: 'Nicholas Shea, Concepts at the Interface (Chapter 5, 2024)',
          simpleTakeaway:
            'Can one single evolutionary story explain both how a honeybee’s dance indicates flowers and how a human physicist thinks about quarks? Shea zooms in on simple tracking tags—interface pointers—that sit between automatic perception and flexible conscious reasoning, showing how modern brains gain new meanings during a single lifetime without waiting eons for evolution.',
          deepInsight:
            'Shea develops a refined mapping-function teleosemantics (correlative information plus varitel semantics) that accommodates both phylogenetic selection and ontogenetic learning. By analyzing interface pointers connecting sub-personal representations to explicit propositional thought, Chapter 5 explains how new conceptual content stabilizes dynamically within individual cognitive development.',
        },
        {
          citation: 'Stephen Laurence and Eric Margolis, The Building Blocks of Thought (Ch. 1, 2024)',
          simpleTakeaway:
            'Where do our core mental building blocks come from—are they built out of sensory experience like bricks, or do humans inherit an innate starter kit of abstract ideas? Laurence and Margolis launch a fresh defense of rationalist nativism, arguing that rich built-in concepts help explain how children master complex ideas so quickly.',
          deepInsight:
            'Laurence and Margolis revitalize rationalist concept nativism for contemporary cognitive science, challenging neo-empiricist models that reduce thought entirely to sensory-motor reactivation. Examining empirical poverty-of-the-stimulus arguments and innate conceptual structures, Chapter 1 shows how biological endowment scaffolds rapid abstract acquisition without collapsing into simplistic Fodorian extreme nativism.',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Teleosemantics (Three Versions), Biological/Mapping Functions, Historical Etiology & Normativity (Millikan 2017; Neander 2017; Shea 2018/2024)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'If **RTM** and **CTM (`Computational Theory of Mind`)** rely on internal symbols, what makes a biological brain state *represent* `"fly"` accurately—and **misrepresent** a black dot as a `"fly"` (**Normativity / Disjunction Problem**)? **Teleosemantics** naturalizes meaning by uniting information with **Historical Etiology (`evolutionary/learning proper functions`)**, branching into **three major versions**: **(1) Consumer Biosemantics (`Ruth Millikan 2017`)**, **(2) Producer / Informational Teleosemantics (`Karen Neander 2017`, adding second-order `Mapping Functions`)**, and **(3) Pluralist Exploitable-Relation `Varitel Semantics` (`Nicholas Shea 2018 / 2024`)**.',
          layer2_whyItMattersAndAnalogy:
            'Look at a hungry **toad** snapping at moving dark specks. Mere physics (`Dretske`-style bare causal correlation) faces **The Disjunction Problem**: if `State R` fires both for real nutritious flies AND for harmless moving lead pellets (`or experimenter dots`), why doesn’t `State R` simply mean **`FLY ∨ PELLET`** (`rendering misrepresentation impossible!`)? **Teleosemantics** solves Normativity instantaneously via **Biological Function (`Natural Selection`)**: the toad’s ancestors survived and reproduced because `State R` evolved specifically to respond to (or guide snapping at) **flies/food**, NEVER pellets! When a pellet triggers `State R`, the mechanism performs its *proper function* abnormally—creating genuine biological **error (`misrepresentation`)** inside a purely physical world! Watch how the **three versions** divide the labor: **Millikan** focuses on the **Consumer** (`what downstream stomach/tongue systems need to succeed`); **Neander** focuses on the **Producer** (`what distal property the detector was selected to carry information about`); and **Shea (`Varitel`)** weaves **teleofunctions + exploitable structural correlations** across complex neural systems.',
          layer3_deepMechanism:
            'Contrast **the Three Versions of Teleosemantics** clearly:\n**(1) Consumer-Based Biosemantics (`Ruth Millikan 2017`):**\n  - *Mechanism:* Content is fixed primarily by the **Consumer system**—the condition in the world that must hold for the downstream consumer (`e.g. beaver tail-slap receiver, toad digestive response`) to fulfill its **evolutionary proper function** cleanly (`explanatory success condition`).\n**(2) Producer / Informational Teleosemantics (`Karen Neander 2017, Chs. 4 & 8`):**\n  - *Ch. 4 (`Methodological Argument`):* Cognitive neuroscience implicitly presupposes **Informational Teleosemantics** because explanations invoke **biological proper functions** (`normality/malfunction`) plus **natural causal information**. Content for sensory states is fixed at the **Producer**: `R` represents `C` iff the producer mechanism has the **proper function of producing `R` in response to `C`**.\n  - *Ch. 8 (`Causally Driven Analogs / Mapping Functions`):* Handles continuous/relational domains where `R` represents not isolated tokens, but **second-order similarity / state-space `Mapping Functions`** (`variations in neural firing patterns structurally mirror variations in distal shapes, velocities, or magnitudes`).\n**(3) Varitel Framework (`Nicholas Shea 2018 / 2024`):**\n  - *Mechanism:* Combines **var**ious **i**nformational **tel**eo-relations (**Varitel Semantics**): **exploitable correlational** and **structural-correspondence** relations harnessed by **robust outcome functions** (`evolution, learning, or organismal persistence`)—tailored specifically to complex multi-layered **Neural Representations**.',
          layer4_dialecticalObjections:
            '**Consumer (`Millikan`) vs. Producer (`Neander`) Clash:** Why does **Neander (2017)** criticize **Millikan’s Consumer view**? Consider a toad snapping at `"nutritious worm-like objects"` vs. `"small dark horizontal moving shapes"` (`even indigestible ones`): Millikan’s consumer (`nutrition/survival`) risks attributing overly *abstract/teleological* content (`"toad food"`), whereas **Neander’s Producer (`informational sensitivity`)** respects exact perceptual psychophysics (`“small moving horizontal line”`)! Conversely, Millikan objects that bare causal producers remain ambiguous along the causal chain (`retinal light vs. distal worm`) unless anchored by consumer success!',
          layer5_expertFrontierAndTrap:
            '**#1 Book-Mapping Nuance (`Shea 2018 vs. Shea 2024`):** Remember cleanly for exam essays: **Nicholas Shea** coined and systematized **Varitel Semantics** in *Representation in Cognitive Science* (`2018`, Ch. 5 on Structural Representation — *Suggested Reading*), and builds directly atop those naturalistic foundations in *Concepts at the Interface* (`2024`, Ch. 5 on working-memory interface concepts — *Essential Reading*)!',
          primarySource: 'Millikan (2017), Beyond Concepts; Neander (2017), A Mark of the Mental, Chs. 4 & 8; Shea (2018; 2024, Ch. 5)',
          recallAnchor: '**Three Teleosemantic Engines:** **Millikan** (`Consumer Biosemantics`) vs. **Neander** (`Producer Informational + Ch. 8 Mapping Analogs`) vs. **Shea** (`Varitel: Teleofunction + Exploitable Correlation/Structure`).',
        },
        {
          id: 'u3_c2',
          name: 'Beyond Concepts? Unitrackers, Unicepts, Linguistic Signs & Interface Pointers (Millikan 2017 Chs. 3 & 13; Shea 2024 Ch. 5)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Asking provocatively **“Beyond Concepts?”**, **Ruth Millikan (2017, Chs. 3 & 13)** proposes discarding classical “concepts” (`shared descriptive mental definitions`) in favor of **Unitrackers** (`same-tracking biological skills`) feeding personal **Unicepts** (`data-collecting mental hubs`) plus historical-lineage **Linguistic Signs (`Ch. 13`)**; meanwhile **Nicholas Shea (2024, Ch. 5)** preserves “concepts” specifically as **plug-and-play working-memory interfaces** linking neural subsystems with general thought.',
          layer2_whyItMattersAndAnalogy:
            'How do you know the fuzzy silhouette darting behind a tree, the barking noise from the porch, and the damp paw-print on your rug all belong to **the SAME dog (`Fido`)**—even if you and your neighbor hold completely different personal beliefs about Fido (`you know Fido’s birthday; your neighbor only knows Fido’s loud bark`)?! Classical philosophy invented shared uniform `"concepts"` (`overlapping definitions`)—a hopeless fiction, cries **Millikan (2017, Ch. 3)**! Instead, each organism evolves idiosyncratic **Unitrackers** (`cross-sensory, multi-cue tracking routines evolved to re-identify the SAME individual, substance, or kind across shifting angles and media`) pouring every update (true *and* false!) into a single internal hub called a **Unicept** (`a mental "same-file" without shared stereotypes!`). Contrast **Nicholas Shea (2024, Ch. 5)**: rather than ditching concepts, Shea spotlights how a **concept acts like a smart USB “plug-and-play” label in working memory**—allowing flexible conscious reasoning to pull up rich perceptual, motor, and emotional models on demand!',
          layer3_deepMechanism:
            'Trace **Millikan (2017, Chs. 3 & 13)** and **Shea (2024, Ch. 5)** cleanly:\n**(1) Unitrackers (`Millikan 2017, Ch. 3`):** Cognitive/neural tracking mechanisms whose biological **proper function** is **same-tracking**—recognizing when disparate proximal sensory cues (`sight, sound, scent, word-hearsay`) originate from the *identical* distal object (`Fido`), property (`red`), or substance (`water`). Notice two people’s **unitrackers** for `GOLD` can use *totally different* perceptual/scientific methods yet track the same referent!\n**(2) Unicepts (`Millikan 2017, Ch. 3`):** The internal addressing hubs/clearinghouses fed by unitrackers. A **unicept** stores all gathered information (`and misinformation`) about `X` inside one integrated mental file—referring directly to whatever `X` its unitracker was selected/learned to track (`NOT via stored descriptions!`).\n**(3) Linguistic Signs (`Millikan 2017, Ch. 13`):** Extends this anti-descriptivist, **anti-intentionalist** picture to public language (`proper names, ambiguous terms, indexicals`): public words carry semantic reference strictly via **historical copying lineages** (`which historical referent REF the token descends from`), NOT internal speaker meanings or Gricean intentions!\n**(4) Concepts as an Interface (`Shea 2024, Ch. 5`):** Explains neural architecture—individual **concepts** function as **plug-and-play working-memory handles** interconnecting content-general inferential deliberation (`Unit 4`) with specialized sub-personal models (`sensory simulation, motor control, reward evaluation`).',
          layer4_dialecticalObjections:
            '**Fodorian & Rationalist Critics (`Laurence & Margolis 2024`)** ask: *How do Millikan’s idiosyncratic, habit-driven **Unitrackers** explain abstract mathematical/logical concepts (`PRIME NUMBER, MODUS PONENS`) or cross-speaker deductive validity if everyone’s Unicept lacks shared canonical structural rules?!* Millikan leans on **linguistic unitrackers** (`tracking public words as informational channels`), whereas **Shea (2024 Ch. 5)** and **Laurence & Margolis (2024)** restore discrete **structured conceptual representations** bridging special modules and general inference.',
          layer5_expertFrontierAndTrap:
            '**#1 Terminology Swap (`Unitracker vs. Unicept`):** NEVER invert Millikan’s pair! **Unitracker** = the active *skill/ability* that tracks *"one and the same thing"* across varying sensory signals (`mechanism`); **Unicept** = the internal *representational hub/node* fed by unitrackers (`where stored info converges into a single target address`)!',
          primarySource: 'Ruth Millikan (2017), Beyond Concepts, Chs. 3 & 13; Nicholas Shea (2024), Concepts at the Interface, Ch. 5',
          recallAnchor: '**Millikan (2017):** **Unitracker** (`same-tracking skill`) feeds **Unicept** (`single-target info hub`), plus **Ch. 13** (`reference via historical copying lineages`). **Shea (2024 Ch. 5):** **Concepts** = `plug-and-play working-memory interfaces`.',
        },
        {
          id: 'u3_c3',
          name: 'Swampman Thought Experiment & Rationalist Concept Nativism (Neander 2017; Millikan 2017; Laurence & Margolis 2024 Ch. 1)',
          tier: 'Expert',
          layer1_whatIsIt:
            'Unit 3 culminates in two profound challenges testing naturalized theories of thought: **(1) Donald Davidson’s Swampman Thought Experiment**—a lightning-forged molecular duplicate possessing zero evolutionary ancestry, testing whether **Historical Etiology** is genuinely necessary for mental representation (**Neander 2017**; **Millikan 2017**)—and **(2) Laurence & Margolis’s (2024, Ch. 1) Rationalist Revival**, overturning premature empiricist obituaries of **innate concepts**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine **Davidson’s Swampman**: lightning strikes a dead tree in a swamp, vaporizing Karen and simultaneously reassembling dead swamp molecules by cosmic fluke into an atom-for-atom twin (`Swamp-Karen`) wearing identical clothes, speaking identical English, and smiling at Karen’s friends! Look at the crisis hitting **Teleosemantics**: `Swamp-Karen` has **zero evolutionary selection history** (`no ancestors survived because her neurons tracked flies or tigers!`). Therefore, by strict **Historical Etiology**, none of `Swamp-Karen`’s brain states have **biological proper functions**—forcing strict teleosemanticists (`Millikan, Neander`) to declare **`Swampman` has ZERO genuine semantic thoughts or mental content on Day 1**! Isn’t that wildly counterintuitive?! Watch **Neander (2017)** and **Millikan (2017)** stand firm and **"bite the bullet"** cleanly—and then see how **Laurence & Margolis (2024, Ch. 1)** broaden the origin debate back to human **Rationalism vs. Empiricism**!',
          layer3_deepMechanism:
            'Analyze **both capstone pillars** rigorously:\n**(1) Swampman & The Etiological Bite-the-Bullet (`Millikan 2017`; `Neander 2017`):**\n  - *The Objection:* Atom-for-atom physical duplicates (`you vs. Swampman`) should share identical mental contents (`Intuitive Local Supervenience`); since Teleosemantics denies content to Swampman, Teleosemantics fails.\n  - *Teleosemanticist Defense:* Pre-theoretic folk intuitions don’t dictate natural-kind metaphysics! Just as **Twin-Earth watery liquid (`XYZ`)** isn’t `H₂O` despite identical appearance, and a counterfeit banknote lacks legal tender status despite identical fibers, **mental representation is an etiological historical kind** (`just as evolutionary biology defines "heart" or "eye" by selectional origin`). Once `Swampman` lives, learns, and undergoes **ontogenetic operant selection**, *newly selected* learning functions can gradually confer content!\n**(2) Rationalist Revival (`Laurence & Margolis 2024, Ch. 1: "Whatever Happened to the Debate Over Innate Ideas?"`):**\n  - *Diagnosis:* 20th-century empiricists (`behaviorists, Lockean associationists, later LLM-hype`) claimed the nativism debate was *"dead"* or *"confused"*.\n  - *Rationalist Counter-Thesis:* Accounting for human conceptual mastery (`numbers, agency, morality, physics` under poverty of stimulus — *Plato’s Problem*) requires **substantial innate domain-specific conceptual building blocks and rationalist learning mechanisms**, complementing teleosemantic/evolutionary biology rather than relying purely on blank-slate statistical association!',
          layer4_dialecticalObjections:
            'Non-historical teleosemanticists (`e.g. modern propensity/forward-looking goal theories` or **Papineau / Shea’s learning-based variants**) soften the Swampman bullet by allowing **individual learning/developmental reinforcement** or current **organismal persistence goals (`autopoiesis`)** to confer functions *fast* (`or instantly via current system-design disposition`). Yet **Neander (2017)** warns non-historical propensity views collapse back into **Normativity trouble** (`struggling to separate abnormal malfunction from mere statistical rarity without historical selection norms!`).',
          layer5_expertFrontierAndTrap:
            '**#1 Swampman Nuance (`Why Teleosemanticists Never Panic`):** NEVER write in an essay that *“Teleosemantics claims Swampman behaves like a mindless zombie physically”*! Teleosemantics **concedes** Swampman behaves, walks, and talks *physically identically* (`causing noise sounds indistinguishable from speech`)—what it denies strictly is **metaphysical semantic content / genuine misrepresentation** on Day 1 because **normative proper function requires historical selection**!',
          primarySource: 'Karen Neander (2017), A Mark of the Mental; Ruth Millikan (2017); Laurence & Margolis (2024), The Building Blocks of Thought, Ch. 1',
          recallAnchor: '**Swampman:** Atom-identical without ancestry → **Millikan/Neander bite the bullet** (`content = historical kind, like H₂O/species`). **Laurence & Margolis (2024 Ch. 1):** Revive **Concept Nativism / Rationalism** against blank-slate empiricism.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Karen Neander’s Methodological Argument for Informational Teleosemantics & Mapping Functions',
          proponent: 'Karen Neander (2017)',
          sourceWork: 'A Mark of the Mental: In Defense of Informational Teleosemantics (2017), Chs. 4 & 8',
          premises: [
            '**P1 (`Scientific Practice Premise — Ch. 4`):** Empirical cognitive neuroscience and perceptual psychology systematically explain cognition by attributing **proper functions** (`normal sensory processing vs. deficit/misperception`) paired with **natural causal information processing** (`neural states tracking distal stimulus parameters`).',
            '**P2 (`Failure of Bare Correlation`):** Bare informational covariation (`without biological selection norms`) collapses **The Disjunction Problem** (`unable to separate true "worm" triggers from erroneous "lead-pellet" triggers`).',
            '**P3 (`Second-Order Analog Extension — Ch. 8`):** For continuous sensory domains (`orientation, velocity, spatial geometry`), selection tunes neural state-spaces to vary systematically in **second-order structural similarity (`mapping functions`)** with distal physical variations.',
          ],
          bridgeRule:
            'If cognitive science’s own explanatory success commits it simultaneously to **natural information** (`producer sensitivity / mapping`) and **biological proper function** (`normality`), **Informational Teleosemantics** provides the best naturalistic theory of sensory representation.',
          conclusion:
            'Mental representation in perception is constitutively grounded in **producer-side Informational Teleosemantics** (`and second-order state-space mapping functions`).',
          classicObjection:
            '**Consumer-Teleosemantics (`Millikan 2017`)** objects that **producer causal chains** contain indeterminate intermediate steps (`retinal patterns vs. light waves vs. distal flies`)—only **consumer behavioral success** uniquely selects `"distal fly"`!',
          counterReply:
            '**Neander (2017)** counters via **Causal Specificity & Minimal Functional Grain**: natural selection discriminates sensory producers along evolutionary behavioral boundaries (`choosing the specific distal cue whose variation tunes the organism’s adaptive sensitivity`), avoiding Millikan’s overly intellectual `"nutritious object"` over-descriptions!',
        },
        {
          id: 'u3_a2',
          title: 'The Swampman Objection Against Historical Teleosemantics & The Etiological Counter-Reply',
          proponent: 'Donald Davidson (Objector) vs. Ruth Millikan & Karen Neander (2017)',
          sourceWork: 'Millikan (2017); Neander (2017), A Mark of the Mental',
          premises: [
            '**P1 (`Swampman Thought Experiment`):** Lightning spontaneously assembles dead swamp matter into `Swampman`—an exact physical, micro-structural, and behavioral duplicate of a normal human—with **zero evolutionary or learning history**.',
            '**P2 (`Teleosemantic Commitment`):** Because **Historical Etiology** ties biological proper functions (`and hence semantic normativity`) strictly to past selectional ancestry, strict teleosemantics entails `Swampman` possesses **zero semantic mental content** on creation.',
            '**P3 (`Internalist Intuition`):** Critics claim two atom-for-atom identical brains must necessarily share identical thoughts and perceptual meanings (`Local Supervenience`).',
          ],
          bridgeRule:
            'If `Swampman` intuitively thinks while teleosemantics denies him thought (**P2** vs. **P3**), critics infer teleosemantics must be false.',
          conclusion:
            '**Critics’ Conclusion:** Historical etiology cannot be necessary for mental content. **Teleosemanticists’ Counter-Conclusion:** Reject **P3** (`folk internalist intuitions fail for historical biological kinds`).',
          classicObjection:
            'Even conceding biological organs (`"heart"`) need evolutionary history, critics ask why *immediate phenomenological experience and rational speech* shouldn’t count as intrinsically meaningful right away!',
          counterReply:
            '**Neander (2017)** and **Millikan (2017)** hold that science discovers *constitutive essences* beyond surface appearance (`like Putnam’s Twin-Earth XYZ vs. H₂O`): `Swampman` displays *non-semantic causal mimicry*, NOT genuine biological normativity—and once Swampman survives and learns, **ontogenetic operant selection** begins building genuine functions!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Biosemantics (Consumer vs. Producer Teleosemantics)',
          tradition: 'Naturalized Semantics (Millikan 2017; Neander 2017)',
          literalMeaning: 'Life-function-based meaning via downstream use vs. upstream detection',
          technicalMeaning:
            '**Consumer Biosemantics (`Millikan`)** fixes content by what downstream consumers need to achieve proper function; **Informational Producer Teleosemantics (`Neander`)** fixes sensory content by what distal cues/mappings the producer was selected to register.',
          contrastTerm: 'Pure Causal Covariation (`Dretske`)',
          sourceAnchor: 'Millikan (2017); Neander (2017), Chs. 4 & 8',
        },
        {
          term: 'Unitracker & Unicept',
          tradition: 'Naturalistic Epistemology (Ruth Millikan 2017)',
          literalMeaning: 'Same-tracking skill & unified internal reference file',
          technicalMeaning:
            'A **Unitracker** is a cognitive ability evolved/learned to recognize the *same* object, substance, or kind across varying cues; it feeds a **Unicept**, a personal data-collecting hub referring directly without shared definitions.',
          contrastTerm: 'Classical Shared Concept / Stereotype',
          sourceAnchor: 'Millikan (2017), Beyond Concepts, Chs. 3 & 13',
        },
        {
          term: 'Varitel Framework & Plug-and-Play Interface',
          tradition: 'Cognitive Science & Neural Semantics (Nicholas Shea 2018; 2024)',
          literalMeaning: 'Various informational teleorelations & working-memory handles',
          technicalMeaning:
            '**Varitel Semantics (`Shea 2018`)** integrates teleofunctions with exploitable correlation/structural correspondence; **Interface Concepts (`Shea 2024 Ch. 5`)** act as plug-and-play working-memory tokens bridging general reasoning with specialized subsystems.',
          contrastTerm: 'Monolithic Single-Factor Causal Semantics',
          sourceAnchor: 'Shea (2018); Shea (2024), Ch. 5',
        },
        {
          term: 'Swampman & Historical Etiology',
          tradition: 'Teleosemantics Debate (Davidson / Millikan / Neander 2017)',
          literalMeaning: 'Ancestorless physical twin testing origin-based normativity',
          technicalMeaning:
            '**Historical Etiology** derives biological **normativity** (`misrepresentation`) from ancestral selection; **Swampman** (`lightning-created physical twin lacking ancestry`) tests whether content depends constitutively on history.',
          contrastTerm: 'Ahistorical Dispositional / Propensity Theory',
          sourceAnchor: 'Neander (2017); Millikan (2017)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: MENTAL REPRESENTATION AND LANGUAGE OF THOUGHT
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Mental Representation and Language of Thought',
      whatThisUnitCovers:
        'Examines the **Language of Thought (`LOT / Mentalese`)**, **Productivity & Systematicity**, **Many LoTs**, **Geometric LoT & Parietal Neurobiology**, and **Formal Logic vs. Natural Language** via **Fodor (1989)**, **Mandelbaum et al. (2022)**, **Sablé-Meyer et al. (2022, 2025)**, **Quilty-Dunn, Porot & Mandelbaum (2023)**, and **Kean et al. (2025)**—plus comparative Sanskrit links (**Pāṇini**, **Bhartṛhari**).',
      simpleIntro:
        'Think of a simple sentence: The dog chased the cat. Flip the words—The cat chased the dog—and the meaning flips instantly, because English builds thoughts out of reusable parts arranged by grammar. Half a century ago, Jerry Fodor proposed Mentalese, an internal Language of Thought inside the brain explaining why human thinking is infinitely productive and systematic—a pattern echoing ancient Indian grammarians like Pāṇini and Bhartṛhari! After years when many scientists thought neural networks made Mentalese obsolete, this final unit tracks a stunning comeback: Quilty-Dunn, Porot, and Mandelbaum show that logic, perception, and even animal cognition follow six signature rules of a Language of Thought—and 2025 brain studies prove formal reasoning works independently of spoken language.',
      readingGuides: [
        {
          citation: 'Jerry A. Fodor, Why There Still Has to Be a Language of Thought (1989)',
          simpleTakeaway:
            'Anyone who can understand John loves Mary automatically understands Mary loves John—your thoughts are systematically linked like Lego bricks, never messy standalone blobs. Fodor argues that plain neural networks lacking grammar-like structure fail to explain this systematicity, insisting real minds must compute over sentence-like mental symbols.',
          deepInsight:
            'Fodor targets classical connectionism with the systematicity and productivity argument: cognitive capacities come in structurally related clusters because thought consists of combinatorial syntactic representations processed by structure-sensitive formal operations. Unless neural networks merely implement a classical symbolic Language of Thought (LOT), they cannot explain why syntactic structure tracks semantic composition.',
        },
        {
          citation: 'Eric Mandelbaum et al., Problems and Mysteries of the Many Languages of Thought (2022)',
          simpleTakeaway:
            'Suppose the brain does use an internal Language of Thought—does it run just one universal Mentalese, or several distinct dialects for sight, movement, memory, and reasoning? This collaborative manifesto lays out open puzzles about how different mental languages translate across each other inside one busy mind.',
          deepInsight:
            'Mandelbaum and coauthors transition from defending a monolithic LOT to investigating plural architectural formats—many Languages of Thought across perceptual, motor, and conceptual domains. They catalog key theoretical mysteries: how distinct format-specific codes interface, what minimal syntax counts as language-like, and how probabilistic inference interacts with discrete symbolic structure.',
        },
        {
          citation: 'Mathias Sablé-Meyer, Kevin Ellis, Joshua Tenenbaum & Stanislas Dehaene (2022)',
          simpleTakeaway:
            'Give a person or a baboon simple geometric shapes—squares, triangles, irregular scribbles—and see how fast they spot the odd one out. Humans excel effortlessly at regular shapes like squares and parallel lines, because our brains naturally compress regular shapes into tiny, structured mental recipes—a visual Language of Thought.',
          deepInsight:
            'Sablé-Meyer et al. model human geometric perception via program synthesis in a compact formal Language of Thought containing geometric primitives, repetition, and symmetry operations. While pure convolutional neural networks match baboon sensitivity to low-level visual features, only a symbolic LOT program model accurately predicts human sensitivity to geometric regularity.',
        },
        {
          citation: 'Jake Quilty-Dunn, Nicolas Porot & Eric Mandelbaum, The Best Game in Town (2023)',
          simpleTakeaway:
            'Years after critics wrote off Fodor’s Language of Thought as old-fashioned AI, this landmark paper declares it is roaring back across cognitive science. Whether looking at babies tracking hidden toys, adults splitting visual scenes into objects, or rats navigating mazes, six clear traits keep pointing straight toward structured mental sentences.',
          deepInsight:
            'Quilty-Dunn, Porot, and Mandelbaum synthesize empirical evidence across vision, infant cognition, social reasoning, and animal navigation around six diagnostic signatures of LOT: discrete constituents, predicate-argument structure, role-filler independence, abstract conceptual content, logical operators, and inferential promiscuity—demonstrating that modern cognitive neuroscience implicitly relies on LOT-like architectures.',
        },
        {
          citation: 'Mathias Sablé-Meyer et al., A Geometric Shape Regularity Effect in the Human Brain (2025)',
          simpleTakeaway:
            'Building directly on their earlier puzzle about squares versus messy scribbles, this brain-imaging study peeks inside the human cortex while people look at shapes. Specific visual regions respond strongly to how simply a shape can be described in mental code—confirming structured geometric rules live inside neural circuits.',
          deepInsight:
            'Using fMRI and MEG, Sablé-Meyer et al. localize neural correlates of formal symbolic complexity during passive shape perception. Ventral visual and parietal networks track minimum description length under a geometric Language of Thought rather than mere pixel or CNN variance, grounding abstract syntactic primitives in concrete neurobiology.',
        },
        {
          citation: 'Hope Kean et al., The Language of Thought Is Not Language (2025)',
          simpleTakeaway:
            'If we have an internal Language of Thought, is it simply silent English or Hindi running in our heads? Kean and colleagues test people solving pure logical puzzles (like if-then arguments) inside MRI scanners and show that the brain’s spoken-language areas stay quiet while a separate reasoning network lights up.',
          deepInsight:
            'Kean et al. dissociate natural-language syntax from non-linguistic formal logical computation using neuroimaging of deductive reasoning. Finding robust activation in the domain-general multiple-demand network alongside minimal engagement of core left-hemisphere language areas, their work demonstrates that a compositional Language of Thought operates independently of natural language.',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Classical LOT: Productivity, Systematicity & Formal Computation (Fodor 1989) + Comparative Indian Parallels (Pāṇini; Bhartṛhari)',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *"Why There Still Has to be a Language of Thought"* (`1989`), **Jerry Fodor** proves that explaining cognitive **Productivity** (`generating unbounded novel thoughts`) and **Systematicity** (`intrinsic mastery linking `aRb` with `bRa``) demands a **combinatorial syntactic architecture (`Mentalese`)** whose formal rules operate over **constituent structure**—a computational insight resonating instructively with **Pāṇini’s generative `Aṣṭādhyāyī`** while contrasting subtly with **Bhartṛhari’s `Vākyapadīya` (`Sphoṭa`)**.',
          layer2_whyItMattersAndAnalogy:
            'Ask yourself an astonishingly simple question posed by **Fodor (1989)**: *Have you EVER met a fluent thinker who can understand `"John loves Mary"` (`aRb`), yet proves utterly cognitively incapable of even grasping the thought `"Mary loves John"` (`bRa`)?!* Zero! In classical **Connectionist neural networks** (`flat associative node-links`), a machine could easily wire `"John-loves-Mary"` independently while remaining blind to `"Mary-loves-John"`. Humans never show such isolated gaps because **thought is Systematic**: both thoughts share the **exact same atomic constituents (`JOHN, LOVES, MARY`) slotted into reversible syntactic roles**! Notice too a remarkable classical Indian mirror from our **Suggested Readings**: over two millennia before Turing, **Pāṇini’s `Aṣṭādhyāyī`** distilled infinite valid Sanskrit expressions from ~4,000 algebraic **`sūtra` rules**, metalinguistic markers, and **`pratyāhāra` abbreviations**—demonstrating pure rule-governed **generative syntax**! Meanwhile **Bhartṛhari’s `Vākyapadīya`** argued that indivisible cognitive meaning (**`Vākyasphoṭa`**) is intrinsically intertwined with **word-principle (`śabdabrahman`)**, sparking Unit 4’s sharp test (`Kean et al. 2025`) of whether thought equals natural language!',
          layer3_deepMechanism:
            'Master **Fodor’s (`1989`) Classical LOT Core** alongside **Computational Formal Logic**:\n**(1) Productivity:** Finite minds entertain **potentially infinite novel propositions** (`“Sita thinks that Arjun knows that Priya suspects...”` — recursive embedding); requires **finite atomic vocabulary + recursive combinatorial rules**.\n**(2) Systematicity (`The Anti-Connectionist Master Argument`):** Ability to think certain thoughts (`JOHN LOVES MARY`) is **nomologically correlated** with ability to think structurally permuted variants (`MARY LOVES JOHN`). Only **Classical Architecture**—where complex mental representations possess **literal tokened constituents (`JOHN`, `LOVES`, `MARY`)** whose causal roles depend on **syntactic Logical Form** (`∀x(Fx → Gx)` triggering valid formal rules like *Modus Ponens* automatically)—explains Systematicity without ad-hoc magic!\n**(3) Compositionality:** The semantic content of a thought is systematically determined by the content of its constituent concepts plus syntactic arrangement.\n**(4) Comparative Indian Lens (`Pāṇini` & `Bhartṛhari`, *Suggested Readings*):**\n  - **Pāṇini (`Aṣṭādhyāyī`):** Canonical model of **finite formal-symbolic computation** generating unbounded linguistic forms via context-sensitive rewrite rules, deletion (`lopa`), and recursion (`anuvṛtti`).\n  - **Bhartṛhari (`Vākyapadīya`):** Argues against atomistic sequential meaning alone, proposing holistic **`Sphoṭa`** (`undivided sentence-flash grasped prior to sequential speech sounds`) and thesis that all cognition is infused with speech (`na so ’sti pratyayo loke yaḥ śabdānugamād ṛte` — *a provocative contrast to Fodor’s non-linguistic Mentalese!*).',
          layer4_dialecticalObjections:
            '**Connectionists (`Smolensky`, `Elman`)** counter via **Tensor-Product / Distributed Vector Binding**: continuous high-dimensional neural networks *can* exhibit systematic generalization *if* engineered with structured role-filler bindings. **Fodor & Pylyshyn** reply cleanly via **The Implementation Concession**: *Sure!* If a neural network succeeds *by implementing* classical combinatorial constituents and syntax inside continuous vectors, that simply makes Connectionism an **implementation hardware** of **LOT**, NOT a rival cognitive architecture!',
          layer5_expertFrontierAndTrap:
            '**#1 Comparative Trap (`Bhartṛhari vs. Fodor`):** NEVER conflate **Bhartṛhari’s holistic `Sphoṭa`** (`where sentence-meaning flashes as an undivided whole before spoken phonemes`) blindly with **Fodorian compositional `Mentalese`**, nor equate **`śabdabrahman` (`thought inseparable from subtle speech-principle`)** with modern English-spoken-syntax! Rather, **Bhartṛhari’s subtle internal `paśyantī` / `śabda` level** raises the exact deep debate resolved experimentally by **Kean et al. (2025)**!',
          primarySource: 'Jerry Fodor (1989), "Why There Still Has to be a Language of Thought"; Suggested: Pāṇini (Aṣṭādhyāyī); Bhartṛhari (Vākyapadīya)',
          recallAnchor: '**Fodor (1989):** **Productivity + Systematicity (`aRb ↔ bRa`) + Compositionality** require **syntactic constituents & Logical Form** (`connectionism = at best implementation`). **Pāṇini** models finite generative rules; **Bhartṛhari (`Sphoṭa`)** contrasts holistic cognitive speech!',
        },
        {
          id: 'u4_c2',
          name: 'The Reemergence of LOT: Six Diagnostic Properties & Many Languages of Thought (Quilty-Dunn, Porot & Mandelbaum 2023; Mandelbaum et al. 2022)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *"The Best Game in Town"* (`2023, BBS`), **Quilty-Dunn, Porot, and Mandelbaum** synthesize cross-disciplinary empirical breakthroughs showing **LOT (`characterized by six core structural hallmarks`)** remains cognitive science’s indispensable framework—while **Mandelbaum et al. (2022, *Cognitive Science*)** update Fodor’s single universal Mentalese into a pluralistic vision: **Many Languages of Thought** across specialized cognitive domains.',
          layer2_whyItMattersAndAnalogy:
            'Wait—classic 1975 Fodor often pictured one giant central **“Mentalese”** running everything like a single universal CPU. Look at modern cognitive science instead: human **visual object tracking**, **infant theory of mind**, **motor action planning**, **geometric shape memory**, and **explicit deductive reasoning** all run fast, structured, compositional computations—yet each uses **different representational primitives and specialized constraints**! Just as a modern computer mixes **SQL** (`databases`), **PostScript/SVG** (`vector graphics`), and **Python** (`general logic`)—all sharing discrete variables and compositional syntax while differing in vocabulary—**Mandelbaum et al. (2022)** show minds house **Many Languages of Thought** (`raising fresh “Problems and Mysteries” about how disparate LoTs translate across Shea’s conceptual interfaces!`).',
          layer3_deepMechanism:
            'Memorize **Quilty-Dunn, Porot & Mandelbaum’s (`2023, BBS 46: e261`) exact Six Properties of LOT** (`crucial Unit 4 benchmark!`) plus **Mandelbaum et al.’s (`2022`) Pluralism**:\n**(1) Six Diagnostic Properties of a Language of Thought (`Quilty-Dunn et al. 2023`):**\n  - *(i) Discrete Constituents:* Representations break into distinct separable atomic units rather than continuous undifferentiated blurs.\n  - *(ii) Role-Filler Independence:* Any symbolic constituent (`JOHN`, `BALL`) can fill multiple structural slots independently (`agent` vs. `patient`; `object` vs. `color`).\n  - *(iii) Predicate-Argument Structure:* Distinguishes individuals/arguments (`x`) cleanly from predicates/relations (`F(x)`, `R(x,y)`).\n  - *(iv) Logical Operators:* Incorporates explicit Boolean/quantificational operators (`NOT ¬`, `OR ∨`, `AND ∧`, `IF-THEN →`, `ALL ∀`)—confirmed even in preverbal infants (`disjunctive syllogism: A ∨ B, ¬A ⊢ B`)!\n  - *(v) Inferential Promiscuity:* Representations recombine freely across arbitrary inferences (`contrast encapsulated rigid reflexes`).\n  - *(vi) Abstract Conceptual Content:* Encodes categories beyond low-level sensory surfaces (`cause, agent, number, justice`).\n**(2) Plurality & Mysteries of Many LoTs (`Mandelbaum et al. 2022, Cog. Sci. 46: e13225`):** Explores how multiple LoTs (`perceptual LoTs, geometric LoTs, moral/social LoTs`) interact, differ in representational format (`partially iconic/hybrid vs. pure amodal`), vary across developmental stages/species, and raise **“translation/interface mysteries”** (`connecting right back to Shea 2024 Ch. 5!` ).',
          layer4_dialecticalObjections:
            '**Iconic/Analog Defenders & Radical Connectionists (`BBS peer commentators on Quilty-Dunn et al. 2023`)** question whether perceptual tracking (`e.g. visual object files`) genuinely exhibits **logical operators (`¬, ∨`) and discrete predicate-argument structure**, or whether hybrid **iconic mental maps** plus probabilistic inference (`Mollo & Vernazzani 2024` — *Suggested*) mimic LoT effects without true discrete syntax! **Quilty-Dunn et al. (2023)** embrace *architectural plurality* (`perception can mix iconic geometry + LoT discrete object pointers`), insisting all **six hallmarks** appear robustly across perception, infant logic, memory, and reasoning.',
          layer5_expertFrontierAndTrap:
            '**#1 Checklist Trap (`6 Properties vs. Natural Language`):** Note carefully that possessing **discrete constituents, role-filler independence, predicate-argument structure, logical operators, inferential promiscuity, and abstract content** defines **LOT (`Mentalese`)**—and says **NOTHING** requiring LOT to use English/Hindi words or phonological grammar (`directly preparing Kean et al. 2025`!).',
          primarySource: 'Quilty-Dunn, Porot & Mandelbaum (2023), BBS 46: e261; Mandelbaum et al. (2022), Cognitive Science 46: e13225',
          recallAnchor: '**Quilty-Dunn et al. (2023) — 6 LoT Properties:** `Discrete Constituents`, `Role-Filler Independence`, `Predicate-Argument`, `Logical Operators`, `Inferential Promiscuity`, `Abstract Content`. **Mandelbaum et al. (2022):** Domain-specific **Many LoTs**!',
        },
        {
          id: 'u4_c3',
          name: 'Neurobiology of LOT, Geometric Shape Regularity & Non-Linguistic Formal Logic (Sablé-Meyer et al. 2022, 2025; Kean et al. 2025)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Delivering Unit 4’s decisive neurobiological evidence for LOT, **Sablé-Meyer et al. (2022; 2025 MS)** show humans represent geometric shapes via a **recursive Logo-like mental programming language** driven by **Minimum Description Length (`MDL`)** and localized in **intraparietal/inferior temporal symbolic cortex**, while **Kean et al. (2025 MS)** prove via **fMRI and severe aphasia** that **formal logical reasoning** operates completely independently of the **natural-language network** (`LOT ≠ Natural Language`).',
          layer2_whyItMattersAndAnalogy:
            'Why can any human child instantly spot a tilted **square** or **rectangle** among irregular four-sided polygons (`the geometric regularity effect`), whereas trained **baboons** perform equally poorly on squares and weird trapezoids—AND why do standard deep **Convolutional Neural Networks (`CNNs`)** fail to predict human geometric difficulty?! **Sablé-Meyer et al. (2022, 2025)** crack the mystery: human brains compress geometric shapes using an internal **visual program (`e.g. Repeat 4 [Move, Turn 90°]`)**! A square has tiny **Minimum Description Length (`MDL`)** inside this geometric LOT; a random quadrilateral takes a bloated, un-compressible program! And now answer philosophy’s oldest riddle: *When you reason logically (`“All P are Q; no Q are R; therefore no P are R”`), are you literally talking to yourself in English/Hindi/Sanskrit?* **Kean et al. (2025)** put healthy brains in fMRI scanners AND test **severe aphasia patients** (`whose left-hemisphere language networks are destroyed!`): remarkably, aphasics ace formal logical puzzles while healthy logic tasks ignore the brain’s language areas completely—proving **Mentalese is NOT natural language**!',
          layer3_deepMechanism:
            'Synthesize **all three empirical Unit 4 landmark studies** precisely:\n**(1) Geometric LoT & MDL (`Sablé-Meyer, Ellis, Tenenbaum & Dehaene 2022, Cog. Psych. 139`):**\n  - Models human quadrilateral/shape representation as **program induction** inside a minimal **Logo-like mental language** (`combining discrete symmetries/angles/repetitions via concatenation, repetition, and recursive embedding`).\n  - Behavioral error rates across diverse human cultures (`and 6-year-olds`, unlike baboons) track the shape’s **Minimum Description Length (`MDL`)** inside this symbolic geometric LoT.\n**(2) Neurobiology of Geometric Regularity (`Sablé-Meyer et al. 2025 MS`):**\n  - Combines **fMRI** (`adults & 6-year-old children`) and **MEG** (`adults`): regular geometric shapes elicit **hypoactivation** in early ventral visual object areas alongside robust **overactivation modulated by geometric regularity** in **intraparietal sulcus (`IPS`)** and **inferior temporal symbolic cortex**.\n  - **Computational Contrast:** Standard CNNs predict early visual signals yet **fail** to explain late dorsal parietal/prefrontal symbolic signals—supporting a **distinct “symbolic mode of visual perception”**.\n**(3) LOT ≠ Natural Language (`Kean et al. 2025 MS`):**\n  - *fMRI Evidence:* Performing formal **deductive** and **inductive logical reasoning** does **NOT** engage the brain’s core **language network** (`inductive tasks engage domain-general Multiple-Demand networks; deductive tasks recruit distinct non-linguistic fronto-parietal logic circuitry`).\n  - *Neuropsychological Double-Dissociation (`Aphasia`):* Patients with severe **aphasia** (`devastated natural-language grammar/comprehension`) perform normally on formal logical reasoning—proving **Natural Language serves primarily for external communication & cultural transmission, NOT as the internal substrate of rational thought (`LOT`)**!',
          layer4_dialecticalObjections:
            'Neo-Whorfian and **Large Language Model (`LLM`)** enthusiasts (`critiqued further in Suggested Reading: **Borg 2025** on LLMs and Chinese Rooms; **Piccinini 2025** on Neural Hardware for LOT`) argue natural language scaffolding (`“Quinian placeholders”` in **Carey**, or linguistic inner monologue) *enhances* complex reasoning! **Kean et al. (2025)** clarify cleanly: language unquestionably acts as a **learning/communicative tool** (`helping acquire abstract concepts culturally`), yet once learned, **core formal logical computation runs inside a non-linguistic neural LOT**!',
          layer5_expertFrontierAndTrap:
            '**#1 Neurobiology Trap (`Sablé-Meyer 2025` & `Kean 2025`):** NEVER claim **Kean et al. (2025)** proves humans never use silent inner speech to memorize grocery lists! Their rigorous empirical claim is specifically about **formal logical computation (`deductive & inductive syntax`)**: natural-language regions (`Broca/Wernicke language network`) show **zero causal necessity** (`spared in severe aphasia!`) and zero preferential engagement during logic—clincher proof that **Mentalese (`LOT`) ≠ Natural Spoken Language**!',
          primarySource: 'Sablé-Meyer et al. (2022, 2025 MS); Kean et al. (2025 MS)',
          recallAnchor: '**Sablé-Meyer (2022/2025):** Geometric **MDL Logo-LoT** activates **Intraparietal Sulcus (`symbolic mode`, absent in baboons/CNNs)**. **Kean et al. (2025):** Aphasics pass formal logic & fMRI bypasses language network → **LOT ≠ Natural Language**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Fodor’s Systematicity Argument for a Classical Language of Thought (`Against Non-Syntactic Connectionism`)',
          proponent: 'Jerry Fodor (1989)',
          sourceWork: '"Why There Still Has to be a Language of Thought" (1989)',
          premises: [
            '**P1 (`Empirical Cognitive Universal — Systematicity`):** Human cognitive capacities are intrinsically systematic: any thinker capable of entertaining a structured relational thought `aRb` (`“John loves Mary”`) is nomologically capable of entertaining its structural permutation `bRa` (`“Mary loves John”`).',
            '**P2 (`Classical Causal Explanation`):** Under **LOT**, `aRb` and `bRa` are literally constructed out of the **same atomic Mentalese constituents (`a, R, b`)** rearranged by shared combinatorial syntactic rules whose formal structure drives **computational inference**.',
            '**P3 (`Deficit of Pure Associationism`):** Unstructured **Connectionist / Associative networks** lack genuine part-whole constituent tokens; thus they can represent `aRb` cleanly without having any architectural guarantee or lawlike mechanism enabling `bRa`—unless they deliberately **implement** classical syntactic symbol-binding.',
          ],
          bridgeRule:
            'A psychological law (`Systematicity` + `Productivity`) demands an explanatory architecture whose computational transitions track **syntactic constituent structure (`Logical Form`)**.',
          conclusion:
            'Cognition must operate over a **combinatorial Language of Thought (`Mentalese`)** (`rendering successful Connectionism at best a neural implementation of LOT`).',
          classicObjection:
            '**Vector-Binding Connectionists (`Smolensky`)** show tensor-product networks represent structured roles continuously and generalize systematically across novel `bRa` pairs without classical discrete computer registers.',
          counterReply:
            '**Fodor** replies that insofar as tensor-product spaces preserve **role-filler independence (`Quilty-Dunn et al. 2023`)** and **constituent decomposability**, they *instantiate* classical **LOT syntax** in neural hardware (`Piccinini 2025`) rather than refuting LOT!',
        },
        {
          id: 'u4_a2',
          title: 'The Neuro-Dissociation Argument: Why the Language of Thought Is Not Natural Language (`Kean et al. 2025`)',
          proponent: 'Hope Kean, Evelina Fedorenko et al. (2025 MS)',
          sourceWork: 'The Language of Thought is not Language: Evidence from Formal Logical Reasoning (2025 MS)',
          premises: [
            '**P1 (`Natural-Language Hypothesis`):** If human abstract reasoning (`LOT`) operated directly inside the mental machinery of **natural spoken language** (`e.g. English/Hindi syntax`), then complex **formal deductive and inductive reasoning** would necessarily recruit the brain’s core **language network** and collapse when that network is severely lesioned.',
            '**P2 (`fMRI Dissociation`):** Neuroimaging (`fMRI`) during formal inductive and deductive reasoning tasks shows **zero engagement of the core left-hemisphere language network** (`inductive tasks engage domain-general Multiple-Demand networks; deductive tasks recruit distinct non-linguistic circuitry`).',
            '**P3 (`Aphasia Preservation`):** Patients suffering **severe global aphasia** (`profound grammatical & linguistic deficits from stroke/lesion`) nonetheless perform normally and accurately on complex **formal logical reasoning** problems.',
          ],
          bridgeRule:
            'By *Modus Tollens* and **neuropsychological double dissociation**, a cognitive faculty (`formal logical reasoning`) that functions cleanly without an intact neural language network cannot constitutively depend on natural language.',
          conclusion:
            '**The Language of Thought (`Mentalese`) is NOT natural language** (`natural language functions primarily as an evolutionary/cultural communication interface, not the core computational substrate of thought`).',
          classicObjection:
            '**Neo-Vygotskian / Bhartṛharian Critics** object that natural language (`or subtle linguistic placeholders, as in Carey’s Quinian Bootstrapping`) is still needed *developmentally* to build logical concepts like `IF-THEN` or exact integers before they automate outside the language cortex.',
          counterReply:
            '**Kean et al. (2025)** distinguish **developmental acquisition scaffolding** cleanly from **constitutive computational substrate**: even where public language aids cultural transmission, the mature brain’s formal **Logical Form** engine (`confirming Fodor 1989 & Quilty-Dunn et al. 2023`) runs natively in non-linguistic neural syntax!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Systematicity & Productivity (Mentalese)',
          tradition: 'Classical Cognitive Science (Jerry Fodor 1989)',
          literalMeaning: 'Intrinsic permutation symmetry & unbounded thought generation',
          technicalMeaning:
            '**Productivity** derives infinite novel thoughts from finite primitives; **Systematicity** guarantees that mastering `aRb` (`John loves Mary`) nomologically yields `bRa` (`Mary loves John`) via **recombinable syntactic constituents** and **Logical Form**.',
          contrastTerm: 'Unstructured Associative Connectionism',
          sourceAnchor: 'Fodor (1989); Fodor (1975/2008, Suggested)',
        },
        {
          term: 'Six LoT Properties & Many LoTs',
          tradition: 'Contemporary Cognitive Architecture (Quilty-Dunn et al. 2023; Mandelbaum et al. 2022)',
          literalMeaning: 'Six diagnostic hallmarks & domain-plural Mentaleses',
          technicalMeaning:
            '**Quilty-Dunn, Porot & Mandelbaum (2023)** identify **6 LoT hallmarks** (`discrete constituents, role-filler independence, predicate-argument structure, logical operators, inferential promiscuity, abstract content`); **Mandelbaum et al. (2022)** propose **plural domain-specific LoTs**.',
          contrastTerm: 'Single Monolithic Mentalese / Pure Iconic Mind',
          sourceAnchor: 'Quilty-Dunn, Porot & Mandelbaum (2023); Mandelbaum et al. (2022)',
        },
        {
          term: 'Geometric MDL & Symbolic Mode',
          tradition: 'Neurobiology of LOT (Sablé-Meyer et al. 2022, 2025 MS)',
          literalMeaning: 'Minimum program length & parietal symbolic perception',
          technicalMeaning:
            'Shapes are encoded via recursive **Logo-like mental programs (`Repeat, Embed, Concatenate`)** whose **Minimum Description Length (`MDL`)** predicts memory errors (`regularity effect`) and activates **intraparietal sulcus (`IPS`)** symbolic networks absent in CNNs/baboons.',
          contrastTerm: 'Pure Ventral Convolutional Filtering',
          sourceAnchor: 'Sablé-Meyer et al. (2022, 2025 MS)',
        },
        {
          term: 'Sphoṭa & Aṣṭādhyāyī Sūtra-Computation',
          transliteration: 'sphoṭa / aṣṭādhyāyī',
          tradition: 'Indian Vyākaraṇa Cognitive-Linguistic Tradition (Pāṇini; Bhartṛhari)',
          literalMeaning: 'Bursting-forth undivided meaning & Eight-Chapter generative grammar',
          technicalMeaning:
            '**Pāṇini’s `Aṣṭādhyāyī`** models infinite linguistic output from finite symbolic **`sūtra` rules & `pratyāhāra` recursion**; **Bhartṛhari’s `Vākyapadīya`** posits undivided holistic sentence-grasp (**`Vākyasphoṭa`**) and internal **`śabda`** infusion—a rich comparative foil to `Kean et al. (2025)`.',
          contrastTerm: 'Sequential Phoneme Atomism / Non-Linguistic Mentalese',
          sourceAnchor: 'Suggested Readings: Pāṇini (1891); Bhartṛhari (1963); K. Raja (1963)',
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
        questionType: 'Primary-Text',
        topic: 'Donald Hebb (1949): Autonomous Central Processes vs. Sensory Dominance',
        sourceAnchor: 'Donald Hebb (1949), The Organization of Behavior, Intro & Ch. 1',
        stem: 'Why does **Donald Hebb (`1949, Intro & Ch. 1`)** introduce **autonomous central processes (`reverberating cell assemblies`)** in *The Organization of Behavior*?',
        options: [
          'To refute strict behaviorist **“sensory dominance” (`S → R`)**, proving internal cerebral activity drives **attention, expectancy, and set** even when immediate external stimulation is fixed or absent.',
          'To prove that mind is an immaterial Cartesian substance operating completely without cerebral neurons.',
          'To defend radical **Eliminative Materialism** by showing human behavior exhibits zero goal-directed intelligence.',
          'To demonstrate that spoken Sanskrit morphology precedes visual perception in newborn infants.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Hebb (`1949, Intro & Ch. 1`)** directly challenges early 20th-century behaviorism’s `"sensory dominance"` (`reducing behavior to passive input-output chains`) by introducing **autonomous central processes** (`nonsensory cortical activity sustained via cell assemblies`) underlying attention, expectancy, and thought.',
        teachingTakeaway: '**Hebb (1949):** **Autonomous Central Processes** break behaviorist **Sensory Dominance (`S → R`)**.',
        distractorAnalysis: {
          1: {
            trapName: 'Cartesian Dualism Inversion',
            whyTempting: 'Focuses on `"autonomous"` mental activity mistakenly as non-physical.',
            refutation: 'Hebb explicitly builds a **neuropsychological theory** rooting autonomous central processes inside cortical **cell assemblies**!',
          },
          2: {
            trapName: 'Behaviorist/Eliminativist Misread',
            whyTempting: 'Confuses Hebb’s physicalism with anti-mentalism.',
            refutation: 'Hebb champions cognitive constructs (`attention, expectancy, set`) as real neurophysiological realities, opposite to anti-mental behaviorism.',
          },
          3: {
            trapName: 'Cross-Unit Grammar Mix',
            whyTempting: 'Imports Unit 4 Suggested Reading (`Pāṇini`) randomly.',
            refutation: 'Hebb (`1949`) discusses mammalian neuropsychology and cortical learning, not Sanskrit grammar.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Laurence & Margolis (1999): Containment vs. Inferential Models',
        sourceAnchor: 'Laurence & Margolis (1999), Ch. 1 §§1–5',
        stem: 'According to **Laurence & Margolis (`1999, Ch. 1 §§1–5`)**, what distinguishes the **Containment Model** of conceptual structure from the **Inferential Model**?',
        options: [
          'The Containment Model holds concepts are abstract Platonic universals outside skulls, whereas the Inferential Model places them in blood cells.',
          'Under **Containment**, constituent `C₁` is **literally a proper structural part** tokened whenever complex `C₂` is tokened; under the **Inferential Model**, `C₂` merely stands in a **privileged inferential disposition** toward `C₁` (`tokenable without simultaneous tokening of C₁`).',
          'The Containment Model rejects all mental representations, whereas the Inferential Model affirms strict classical definitions exclusively.',
          'The Inferential Model applies solely to perceptual images, whereas Containment applies solely to emotions.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Laurence & Margolis (`1999, §§1–5`)** separate **Containment (`C₁ literally inside C₂ as a structural part — e.g. UNMARRIED inside BACHELOR`)** from **Inferential structure (`privileged disposition from RED to COLOR without literally containing COLOR inside RED`)**.',
        teachingTakeaway: '**Containment = literal part-whole** (`mandatory co-tokening`); **Inferential = privileged inference disposition**.',
        distractorAnalysis: {
          0: {
            trapName: 'Abstract-Concrete Swap',
            whyTempting: 'Mixes up Laurence & Margolis’s ontological distinction (`Fregean abstracta vs. mental particulars`).',
            refutation: 'Both Containment and Inferential models describe *psychological structural relations* among mental representations.',
          },
          2: {
            trapName: 'Reversed Classical Affiliation',
            whyTempting: 'Swaps which model naturally matches Classical definitional atom-stacking.',
            refutation: 'Classical definitions typically fit **Containment (`part-whole`)**, whereas semantic nets/IRS rely on **Inferential** links!',
          },
          3: {
            trapName: 'Domain Restriction Error',
            whyTempting: 'Guesses an arbitrary domain split (`images vs. emotions`).',
            refutation: 'The Containment/Inferential dichotomy is a general structural distinction across all concepts.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Georges Rey (1999): Concepts vs. Stereotypes',
        sourceAnchor: 'Georges Rey (1999), "Concepts and Stereotypes"',
        stem: 'What foundational error does **Georges Rey (`1999`)** accuse psychological **Prototype/Stereotype theorists** of committing?',
        options: [
          'Assuming humans possess innate knowledge of calculus at birth.',
          'Claiming perceptual mechanisms use zero sensory cues during bird identification.',
          'Conflating **epistemological conceptions/stereotypes** (`fallible heuristic cues used to recognize categories quickly`) with **metaphysical concepts** (`objective taxonomic category identity that survives atypicality and ignorance`).',
          'Arguing that natural selection plays zero evolutionary role in mammalian cognition (`contra Huxley`).',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Rey (`1999`)** shows that typical surface cues (`“tigers are orange-striped fierce quadrupeds”`) belong to fallible **epistemological stereotypes (`conceptions`)**; a tame albino three-legged tiger remains a `TIGER` because **metaphysical concepts** anchor objective taxonomic kinds.',
        teachingTakeaway: '**Rey (1999):** **Stereotype = epistemological recognition cue**; **Concept = metaphysical taxonomic identity**.',
        distractorAnalysis: {
          0: {
            trapName: 'Hyper-Nativist Strawman',
            whyTempting: 'Assumes Rey attacks extreme nativism.',
            refutation: 'Prototype psychologists (`Rosch / Smith & Medin`) lean empiricist/statistical—not calculus nativists!',
          },
          1: {
            trapName: 'Inverted Prototype Thesis',
            whyTempting: 'Misreads what prototype theory claims.',
            refutation: 'Prototype theories emphasize surface sensory cues heavily—Rey argues those cues are *merely epistemological*, not the concept itself!',
          },
          3: {
            trapName: 'Evolutionary Conflation',
            whyTempting: 'Pulls Huxley’s topic into Rey’s semantic paper.',
            refutation: 'Rey’s critique targets semantic/metaphysical taxonomy vs. epistemological psychology, not Darwinian evolution.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Carey (2009/2011), Fodor (1985) & Shea (2024) Synthesis',
        sourceAnchor: 'Fodor (1985); Carey (2009, 2011); Shea (2024, Preface & Ch. 1)',
        stem: 'Evaluate the following propositions across **Unit 1**:\n1. In **Fodor (`1985`)**, **Realism about Propositional Attitudes (`RTM`)** defends folk psychology against **Instrumentalism** and **Eliminativism** by grounding beliefs in causally efficacious internal representations.\n2. In **Susan Carey (`2009, 2011`)**, **Quinian Bootstrapping** enables genuine **conceptual discontinuity** by pairing public symbol placeholders (`count-words`) with innate **Core Cognition** via analogical modeling.\n3. **Nicholas Shea (`2024, Preface & Ch. 1`)** denies that concepts interact with special-purpose sensory or motor systems (`isolating them inside pure sealed logic`).\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 2 and 3',
          '1, 2, and 3',
          '1 and 2 only',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements **1** (`Fodor’s 1985 RTM Realism`) and **2** (`Carey’s Quinian Bootstrapping over Core Cognition`) are completely accurate! Statement **3** is starkly inverted: **Nicholas Shea (`2024`)** literally argues concepts serve as a **plug-and-play “interface”** linking content-general reasoning *with* special-purpose sensory, motor, and evaluative subsystems!',
        teachingTakeaway: '**RTM Realism (`1`)** + **Quinian Bootstrapping (`2`)** + **Shea’s Interface bridges subsystems (`NOT 3`)**.',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Bootstrapping',
            whyTempting: 'Picks safe Fodorian thesis `(1)` alone.',
            refutation: 'Statement `(2)` accurately describes Susan Carey’s (`2009/2011`) signature bootstrapping mechanism.',
          },
          1: {
            trapName: 'Inverted Interface Thesis',
            whyTempting: 'Misses what `"Concepts at the Interface"` actually means.',
            refutation: 'Shea (`2024`) explicitly rejects sealing concepts off from perception/motor systems—concepts ARE the cross-domain bridge `(anti-3)`!',
          },
          2: {
            trapName: 'All-True Reflex',
            whyTempting: 'Accepts all three authoritative author names uncritically.',
            refutation: 'Statement `(3)` reverses the central thesis of Shea’s *Concepts at the Interface* (`2024`).',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Core Cognition Limits & Quinian Bootstrapping',
        sourceAnchor: 'Susan Carey (2009), Ch. 1; Carey (2011), BBS 34',
        stem: '**Assertion (`A`):** Under **Susan Carey’s (`2009, 2011`)** framework, neither the **Approximate Number System (`ANS`)** nor **Parallel Individuation (`object files`)** suffices alone to represent the concept **`EXACT SEVEN`**.\n**Reason (`R`):** **Parallel Individuation** tracks at most `3–4` discrete items concurrently without an integer symbol, while the **ANS** encodes continuous **Weber-fraction ratio magnitudes** rather than exact unit cardinality (`making “one-to-one successor” bootstrapping necessary`).',
        options: [
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Both `A` and `R` capture Carey’s (`2009, 2011`) exact Core Cognition proof**: `Parallel Individuation` hits a `~3–4` working-memory limit (`no 7`) and `ANS` blurs `7` vs. `8` by Weber’s Law (`approximate magnitude, not exact +1`), proving why children need **Quinian Bootstrapping** onto the count-list (`R` explains `A` completely)!',
        teachingTakeaway: '**PI (`≤3–4`) + ANS (`Weber fuzzy ratio`)** cannot yield **`EXACT 7`** without **Quinian Bootstrapping**!',
        distractorAnalysis: {
          1: {
            trapName: 'Missed Mechanistic Link',
            whyTempting: 'Knows both systems exist without tying their formal limits (`≤3–4` and `Weber fuzziness`) to `EXACT 7`.',
            refutation: 'Those exact architectural limits (`R`) explain precisely *why* innate Core Cognition alone cannot express `EXACT 7` (`A`)!',
          },
          2: {
            trapName: 'ANS Exactness Illusion',
            whyTempting: 'Thinks the Approximate Number System counts exact integers up to 100.',
            refutation: 'By definition, `ANS` represents *continuous approximate magnitudes* obeying Weber’s ratio law—never exact `+1` integers!',
          },
          3: {
            trapName: 'Innate Integer Fallacy',
            whyTempting: 'Assumes Core Cognition already contains every exact integer innately.',
            refutation: 'Carey (`2009/2011`) empirically demonstrates toddlers fail `"give me 4"` tasks for months after mastering `"1, 2, 3"`!',
          },
        },
      },

      // UNIT 2 (1, 2, 3, 0, 1 -> A:1, B:2, C:1, D:1)
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Evaluating Theories of Concepts (`Pet Fish` Compositionality)',
        sourceAnchor: 'Fodor & Pylyshyn (2015), Ch. 2; Laurence & Margolis (1999)',
        stem: 'Why does the composite concept **`PET FISH`** (`e.g. a small bright orange goldfish`) serve as a classic counterexample against **Prototype Theory**?',
        options: [
          'Because humans cannot mentally visualize gold-colored fish.',
          'Because **`goldfish`** rates as a **highly typical `PET FISH`**, even though it is an **atypical `PET`** (`not furry/cuddly`) and an **atypical `FISH`** (`not large/edible ocean trout`)—proving conceptual combination cannot derive from averaging constituent prototypes.',
          'Because `PET FISH` violates the laws of Aristotelian syllogistic conversion.',
          'Because Prototype Theory predicts all pets possess feathers and fly.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**The Pet Fish Problem (`Osherson & Smith / Fodor`)** destroys Prototype Theory’s **Compositionality**: you cannot derive the typical traits of `PET FISH` (`tiny, bright orange, bowl-dwelling`) by intersecting or averaging the prototype of `PET` (`dog/cat`) and `FISH` (`trout/salmon`)!',
        teachingTakeaway: '**PET FISH (`guppy/goldfish`)** proves **conceptual compositionality ≠ prototype feature averaging**.',
        distractorAnalysis: {
          0: {
            trapName: 'Image-Theory Confusion',
            whyTempting: 'Conflates Prototype Theory with Humean mental imagery limits.',
            refutation: 'People visualize goldfish easily; the defect is *non-compositional statistical feature computation*!',
          },
          2: {
            trapName: 'Formal-Syllogism Misattribution',
            whyTempting: 'Uses impressive logic vocabulary.',
            refutation: 'The failure concerns recursive **semantic compositionality**, not Aristotle’s conversion rules.',
          },
          3: {
            trapName: 'Bird-Prototype Mix',
            whyTempting: 'Imports Rosch’s `BIRD` (`robin vs. penguin`) example carelessly.',
            refutation: 'Robins and penguins test *typicality inside a single category*, whereas `PET FISH` tests *combining two categories*!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Fodor & Pylyshyn (2015): Solving Frege Puzzles Without "Meanings"',
        sourceAnchor: 'Fodor & Pylyshyn (2015), Minds without Meanings, Chs. 2–3',
        stem: 'In *Minds without Meanings* (`2015, Chs. 2–3`), how do **Fodor & Pylyshyn** solve **Frege’s Puzzle** (`e.g. rationally believing MORNING STAR shines without believing EVENING STAR shines`) **without** positing **Fregean Senses (`meanings`)**?',
        options: [
          'By asserting that the Morning Star and Evening Star are actually two physically distinct planets (`Mercury and Venus`).',
          'By conceding that **Inferential Role Semantics** fixes every concept’s sense prior to reference.',
          'By identifying “modes of presentation” strictly with **distinct syntactic mental symbol types (`Mentalese` vehicles)** wired computationally differently while sharing the **exact same external referent (`Venus`)**.',
          'By rejecting the existence of intentional propositional attitudes altogether.',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Fodor & Pylyshyn (`2015, Chs. 2–3`)** defend **Pure Referentialism**: **Reference is the sole semantic property**! Frege opacity (`Oedipus/Jocasta`, `Morning Star/Evening Star`) requires zero semantic `"Senses"`—only **two distinct syntactic symbol tokens in Mentalese** co-referring to one physical object!',
        teachingTakeaway: '**Fodor & Pylyshyn (2015):** Distinct **Mentalese syntax** (`≠ semantic Sinn`) solves **Frege opacity** cleanly!',
        distractorAnalysis: {
          0: {
            trapName: 'Astronomical Denial Error',
            whyTempting: 'Tries escaping Frege’s identity puzzle by denying identity.',
            refutation: 'Frege’s puzzle arises *precisely because* Morning Star and Evening Star are one and the same planet (`Venus`)!',
          },
          1: {
            trapName: 'Rival Theory Swap',
            whyTempting: 'Gives the standard Two-Factor / IRS textbook answer.',
            refutation: 'Fodor & Pylyshyn (`Ch. 2`) ruthlessly dismantle **Inferential Role Semantics** and **Two-Factor** theories!',
          },
          3: {
            trapName: 'Eliminativist Misread',
            whyTempting: 'Misreads `"Minds without Meanings"` as `"Minds without Mentality"`.',
            refutation: 'Fodor & Pylyshyn remain committed **RTM Realists**—they eliminate *Senses/Meanings*, preserving *Syntax + Reference*!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Yousif & Brannon (2025): Topological Relations as Visual Primitives',
        sourceAnchor: 'Yousif & Brannon (2025), Psychological Science 36(2): 71–86',
        stem: 'What core architectural conclusion do **Sami R. Yousif & Elizabeth M. Brannon (`2025`)** draw from their six experiments in *"Perceiving Topological Relations"*?',
        options: [
          'Human vision perceives exclusively precise Euclidean lengths and angles, ignoring connectivity completely.',
          'Adults cannot perceive topological holes unless they first explicitly memorize university-level algebraic topology.',
          'Topological relations (`like T-junctions, crosses, and holes`) are perceived strictly by deep neural networks (`CNNs`), never human adults.',
          'Human vision rapidly and automatically extracts **non-Euclidean topological relations (`T-junctions, crosses, holes`)** as foundational **visual primitives** governing object matching, number estimation, and visual search.',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Yousif & Brannon (`2025, Psych. Sci.`)** demonstrate across six experiments (`matching, visual search, numerosity estimation`) that basic **topological properties (`junctions, crosses, holes`)** act as rapidly extracted **visual primitives**, proving visuospatial representation captures relational structure beyond rigid Euclidean metrics!',
        teachingTakeaway: '**Yousif & Brannon (2025):** **Topological invariants (`T-junctions, crosses, holes`)** = automatic **visual primitives**.',
        distractorAnalysis: {
          0: {
            trapName: 'Pure Euclidean Reduction',
            whyTempting: 'Assumes vision operates strictly like Cartesian coordinate geometry.',
            refutation: 'Yousif & Brannon explicitly establish that topological shifts drive perception independently of strict Euclidean metrics!',
          },
          1: {
            trapName: 'Hyper-Intellectualist Error',
            whyTempting: 'Confuses formal mathematical topology with pre-reflective visual processing.',
            refutation: 'Experiments reveal **automatic, rapid visual perception** of topological features without explicit formal math!',
          },
          2: {
            trapName: 'Human-AI Reversal',
            whyTempting: 'Crosses Dehaene/Revencu AI findings mistakenly.',
            refutation: 'Yousif & Brannon studied **human adult vision** (`showing topological sensitivity in fast human perception`)!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Revencu, Pajot & Dehaene (2025): Constituency Tests & Syntactic Trees',
        sourceAnchor: 'Revencu, Pajot & Dehaene (2025 MS)',
        stem: 'In **Revencu, Pajot & Dehaene (`2025 MS`)**, why does comparing subpart recognition **within the same structural subtree** (`[[A B] C]`: probing `[A B]`) versus **crossing subtree boundaries** (`probing [B C]`) refute purely **associative flat-pixel models**?',
        options: [
          'Because holding local pixel complexity and Gestalt proximity constant, superior detection of **intra-subtree constituents (`[A B]`)** over cross-boundary pairs (`[B C]`) proves the mind encodes shapes via **hierarchical syntactic phrase-structure trees** (`absent in CNNs/ViTs`).',
          'Because human eyes physically cannot focus simultaneously on three geometric edges.',
          'Because CNNs achieve 100% accuracy on structural ambiguity tests while human adults guess randomly.',
          'Because `[[A B] C]` has strictly greater total Euclidean perimeter length than `[A [B C]]`.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Just as linguistic constituency tests separate `[old men]` from `men and` inside `[[old men] and [women]]`, **Revencu, Pajot & Dehaene (`2025 MS`)** show **intra-subtree shape parts (`[A B]`)** pop out cleanly over identical cross-subtree parts (`[B C]`)—establishing genuine **syntactic tree structure** lacking in CNNs/ViTs!',
        teachingTakeaway: '**Subtree Boundary Advantage (`[A B] > [B C]`)** = smoking-gun **constituency proof** for **visual syntax**!',
        distractorAnalysis: {
          1: {
            trapName: 'Optical Acuity Distractor',
            whyTempting: 'Tries reducing cognitive parsing to foveal limits.',
            refutation: 'Identical pixel shapes are presented under rival animations—proving the boundary is *mental-syntactic*, not retinal!',
          },
          2: {
            trapName: 'Inverted AI Comparison',
            whyTempting: 'Reverses who passes the constituency diagnostic.',
            refutation: 'Humans show robust structural ambiguity and subtree sensitivity, whereas **CNNs and Vision Transformers fail** those syntactic signatures!',
          },
          3: {
            trapName: 'Metric Confusion',
            whyTempting: 'Guesses geometric perimeter explains difficulty.',
            refutation: 'The *identical physical shape* (`identical perimeter!`) receives rival tree parses (`[[A B] C]` vs. `[A [B C]]`) depending on animation cues!',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Empty Concepts Vulnerability in Pure Referentialism',
        sourceAnchor: 'Fodor & Pylyshyn (2015), Minds without Meanings, Ch. 3',
        stem: '**Assertion (`A`):** **Empty Concepts** (`such as UNICORN, PHLOGISTON, or VULCAN`) constitute one of the sharpest structural vulnerabilities for **Fodor & Pylyshyn’s (`2015`) Pure Referentialism**.\n**Reason (`R`):** If **external reference (`extension`)** is the *sole* semantic property of concepts (`with internal “meanings” or “senses” eliminated`), then every uninstantiated empty concept collapses onto the **exact same null extension (`∅`)**, struggling to differentiate **simple** empty concepts (`e.g. PHLOGISTON ≠ VULCAN`) semantically.',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Both `A` and `R` pinpoint Pure Referentialism’s deepest cost**: while *complex* empty compounds (`HORNED ∧ HORSE` vs. `LION ∧ GOAT`) can differentiate syntactically, **simple** non-referring terms (`PHLOGISTON`, `VULCAN`, `CALORIC`) all possess empty extension `∅`, pressuring strict anti-sense semantics (`R` explains `A` cleanly)!',
        teachingTakeaway: '**Sole Semantics = Reference (`∅` for all empty kinds)** ⇒ threatens differentiation of **simple empty concepts**!',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected Logic Slip',
            whyTempting: 'Knows empty concepts are tricky without linking why `extension = ∅` creates collision.',
            refutation: 'Identical null extension under pure extensional referentialism (`R`) IS precisely *why* empty concepts menace Fodor & Pylyshyn (`A`)!',
          },
          2: {
            trapName: 'Fictional-Referent Invention',
            whyTempting: 'Assumes Meinongian subsistent unicorns rescue Fodorian naturalism.',
            refutation: 'Hard-nosed physicalists like Fodor & Pylyshyn emphatically reject Meinongian ghostly fictional entities (`extension literally equals ∅`)!',
          },
          3: {
            trapName: 'Sense-Theory Reversal',
            whyTempting: 'Thinks Fodor & Pylyshyn freely invoke Fregean `Sinn` for unicorns.',
            refutation: 'Denying Fregean `Sinn` is the entire title thesis of *Minds without Meanings*!',
          },
        },
      },

      // UNIT 3 (2, 3, 0, 1, 2 -> A:1, B:1, C:2, D:1)
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Teleosemantics Solving Normativity & Disjunction Problem',
        sourceAnchor: 'Millikan (2017); Neander (2017), Ch. 4',
        stem: 'How do **Teleosemantic theories (`Millikan 2017`; `Neander 2017`)** resolve **Normativity (`misrepresentation` / The Disjunction Problem)** where bare causal-covariation semantics fails?',
        options: [
          'By asserting all animal perceptual states are 100% infallible and never misrepresent targets.',
          'By defining representation solely through conscious human linguistic introspection.',
          'By grounding representation in **historical evolutionary/learning proper functions**: a state represents `F` (`flies`), **not** `F ∨ G` (`flies or black pellets`), because selection preserved the mechanism specifically for tracking/responding to `F`, making `G`-responses **functional errors**.',
          'By replacing evolutionary biology with Descartes’ pineal gland interactionism.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Under bare causation, whatever triggers `R` (`fly ∨ pellet`) enters `R`’s cause; **Teleosemantics** injects **Biological Normativity (`Proper Function`)** via **Historical Etiology**: ancestral selection operated specifically on **flies** (`never pellets`), rendering pellet-snapping genuine **misrepresentation**!',
        teachingTakeaway: '**Historical Etiology (`Proper Function`)** breaks **`F ∨ G` Disjunction** → authentic biological **Normativity (`error`)**!',
        distractorAnalysis: {
          0: {
            trapName: 'Infallibility Absurdity',
            whyTempting: 'Overlooks the entire purpose of Normativity.',
            refutation: 'Solving Normativity means *making room for error (`misrepresentation`)*, never denying it!',
          },
          1: {
            trapName: 'Conscious-Language Bias',
            whyTempting: 'Narrows representation to humans.',
            refutation: 'Both Millikan and Neander explicitly account for non-linguistic animal & early sensory representation.',
          },
          3: {
            trapName: 'Cartesian Distractor',
            whyTempting: 'Non-naturalistic foil.',
            refutation: 'Teleosemantics is the flagship *naturalistic* program reducing intentionality to biology.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Millikan (2017, Ch. 3): Unitracker vs. Unicept',
        sourceAnchor: 'Ruth Millikan (2017), Beyond Concepts, Chs. 3 & 13',
        stem: 'In **Ruth Millikan’s (`2017, Ch. 3`)** *Beyond Concepts*, how do **Unitrackers** and **Unicepts** divide cognitive labor?',
        options: [
          '**Unitrackers** are classical necessary-and-sufficient dictionary definitions, while **Unicepts** are spoken phonetic syllables.',
          '**Unicepts** exist exclusively in computers, while **Unitrackers** exist exclusively in visual retinas.',
          '**Unitrackers** determine reference via current speaker Gricean intentions, while **Unicepts** reject evolutionary functions.',
          'A **Unitracker** is the cognitive/neural mechanism whose biological function is **same-tracking** (`recognizing when diverse sensory cues originate from one identical object/kind`), feeding into a **Unicept** (`the internal data-addressing hub storing accumulated info/misinfo about that tracked target`).',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Millikan (`2017, Ch. 3`)** moves *"beyond shared descriptive concepts"*: **Unitrackers** perform the active *same-tracking* skill across changing sensory angles (`recognizing Fido by sight, bark, or scent`), feeding a personal **Unicept** (`central data hub anchored directly to Fido without shared definitions`)!',
        teachingTakeaway: '**Unitracker** (`same-tracking mechanism`) → feeds **Unicept** (`personal single-target data hub`).',
        distractorAnalysis: {
          0: {
            trapName: 'Classical-Definition Reversal',
            whyTempting: 'Substitutes Unit 2 definitions onto Unit 3 terms.',
            refutation: 'Millikan titled her book *Beyond Concepts* specifically to *abandon* shared classical definitions!',
          },
          1: {
            trapName: 'Hardware Segregation Error',
            whyTempting: 'Guesses an arbitrary silicon/retina divide.',
            refutation: 'Both Unitrackers and Unicepts operate inside living animal and human nervous systems.',
          },
          2: {
            trapName: 'Gricean Intention Reversal',
            whyTempting: 'Reverses **Ch. 13 (`Linguistic Signs`)**.',
            refutation: 'In *Beyond Concepts* (`Ch. 13`), Millikan explicitly defends **anti-intentionalism**, deriving linguistic reference from historical copying lineages!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Neander (2017, Chs. 4 & 8) vs. Millikan (2017) & Shea (2018/2024)',
        sourceAnchor: 'Karen Neander (2017), Chs. 4 & 8; Millikan (2017); Shea (2018; 2024 Ch. 5)',
        stem: 'Which pairing **accurately** contrasts the **three Teleosemantic & Interface programs** covered in **Unit 3**?',
        options: [
          '**Millikan (`Consumer Biosemantics`)** anchors content in **consumer adaptive success conditions**; **Neander (`Informational Producer Teleosemantics`)** anchors sensory content in **producer proper-function sensitivity + Ch. 8 second-order `mapping functions`**; **Shea (`Varitel` / `2024 Interface`)** integrates **teleofunctions with exploitable structural correlations** and **working-memory plug-and-play concepts**.',
          '**Neander** champions pure **Consumer** teleosemantics, whereas **Millikan** focuses strictly on **Producer** neural state-space mapping analogs.',
          '**Shea (`2024, Ch. 5`)** proves evolutionary biology cannot explain any biological function, abandoning naturalism for dualism.',
          'All three authors agree **Swampman** possesses full, rich propositional beliefs instantaneously upon lightning creation.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Spotless architectural mapping! **Millikan** drives content from **Consumer** success; **Neander (`2017, Chs. 4 & 8`)** anchors sensory content at the **Producer** (`carrying natural information` + Ch. 8 **second-order similarity mapping analogs**); **Shea** bridges **Varitel exploitable relations (`2018`)** to **plug-and-play Interface concepts (`2024, Ch. 5`)**!',
        teachingTakeaway: '**Millikan = Consumer** | **Neander = Producer + Mapping Analogs (`Ch. 8`)** | **Shea = Varitel + Interface (`Ch. 5`)**.',
        distractorAnalysis: {
          1: {
            trapName: 'Producer-Consumer Inversion',
            whyTempting: 'Swaps the two most famous teleosemantic rivals!',
            refutation: '**Ruth Millikan** is the canonical **Consumer** theorist; **Karen Neander** is the canonical **Producer/Informational** theorist!',
          },
          2: {
            trapName: 'Dualism Misattribution',
            whyTempting: 'Misreads Shea’s critique of strict single-axis views.',
            refutation: 'Nicholas Shea is a thoroughly naturalistic philosopher of cognitive neuroscience (`Varitel Semantics`).',
          },
          3: {
            trapName: 'Swampman Surrender Error',
            whyTempting: 'Assumes everyone yields to Davidson’s intuition.',
            refutation: 'Both **Millikan** and **Neander** explicitly **bite the bullet** against Swampman having instant semantic content!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'The Swampman Thought Experiment & Historical Etiology',
        sourceAnchor: 'Neander (2017); Millikan (2017)',
        stem: 'In **the Swampman Thought Experiment**, why do strict **historical-etiology teleosemanticists (`Millikan 2017`, `Neander 2017`)** deny that a lightning-forged molecule-for-molecule twin possesses **genuine semantic mental content** on creation?',
        options: [
          'Because Swampman lacks vocal cords and cannot emit grammatical sound waves physically.',
          'Because **semantic content and misrepresentation depend constitutively on historical proper functions (`selectional/learning etiology`)**—so just as `Twin-Earth XYZ` isn’t `H₂O` despite identical look, Swampman’s states perform **causal mimicry without normative biological functions** until selection/learning history accrues.',
          'Because historical teleosemantics forbids humans from ever acquiring newly learned concepts during their lifetime.',
          'Because lightning-created brains must violate laws of thermodynamics.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Neander (`2017`)** and **Millikan (`2017`)** explicitly **bite the Swampman bullet**: Swampman behaves and speaks *physically identically*—yet lacks the **historical etiology** required for biological **normativity (`proper function`)**, just as a synthetic heart-lookalike formed randomly in mud isn’t an evolutionary organ!',
        teachingTakeaway: '**Swampman** = physical behavioral twin lacking **Historical Etiology** ⇒ no Day-1 normative content (`until learning etiology accumulates`).',
        distractorAnalysis: {
          0: {
            trapName: 'Physical Deficit Error',
            whyTempting: 'Forgets Swampman is an *atom-for-atom physical duplicate*.',
            refutation: 'By hypothesis, Swampman has identical vocal cords, muscles, and firing synapses (`speaking identically as sound`)!',
          },
          2: {
            trapName: 'Ontogenetic Selection Blindness',
            whyTempting: 'Thinks `"historical etiology"` means solely Pleistocene genetics.',
            refutation: 'Both Millikan and Neander recognize **ontogenetic learning/operant selection**—allowing Swampman to acquire functions over time after creation!',
          },
          3: {
            trapName: 'Physics Strawman',
            whyTempting: 'Mocks the science-fiction setup.',
            refutation: 'Philosophers grant physical/quantum fluke setups (`Nomological possibility`) purely to test *semantic necessity*!',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Laurence & Margolis (2024) Rationalism & Unit 3 Synthesis',
        sourceAnchor: 'Laurence & Margolis (2024), Ch. 1; Neander (2017), Ch. 8; Shea (2024), Ch. 5',
        stem: 'Assess the following claims from **Unit 3**:\n1. **Laurence & Margolis (`2024, Ch. 1`)** diagnose why modern empiricists prematurely declared the debate over **innate concepts** settled, launching a **rationalist defense of innate conceptual building blocks**.\n2. **Karen Neander (`2017, Ch. 8`)** extends informational teleosemantics via **second-order similarity (`state-space mapping functions`)** so neural representations track continuous variations structurally.\n3. **Nicholas Shea (`2024, Ch. 5`)** models concepts as **working-memory “plug-and-play” interfaces** bridging content-general deliberation with special-purpose sensory, motor, and evaluative subsystems.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 1 and 2',
          '1, 2, and 3',
          'Only 2 and 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'All three statements (**1, 2, 3**) summarize **Unit 3’s primary readings** with pinpoint precision: **Laurence & Margolis (`2024, Ch. 1`)** revive Rationalist Concept Nativism (**1**); **Neander (`2017, Ch. 8`)** introduces `causally driven analogs / second-order similarity mapping functions` (**2**); and **Shea (`2024, Ch. 5`)** constructs `plug-and-play Interface Concepts` (**3**)!',
        teachingTakeaway: '**Unit 3 Triangulation:** `Rationalist Building Blocks (L&M 2024)` + `Mapping Teleosemantics (Neander)` + `Interface Pointers (Shea 2024)`.',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Mapping & Interface',
            whyTempting: 'Recognizes Laurence & Margolis’s recent open-access book alone.',
            refutation: 'Statements `(2)` and `(3)` accurately summarize Neander Ch. 8 and Shea Ch. 5.',
          },
          1: {
            trapName: 'Missed Shea Interface Model',
            whyTempting: 'Confuses Shea’s 2024 Ch. 5 (`Interface`) with Millikan’s anti-concept position.',
            refutation: 'Shea (`2024, Ch. 5`) explicitly preserves concepts as **plug-and-play working-memory interfaces** `(3)`.',
          },
          3: {
            trapName: 'Missed Rationalist Revival',
            whyTempting: 'Thinks Laurence & Margolis defend empiricism.',
            refutation: 'Their 2024 book is subtitled *A Rationalist Account of the Origins of Concepts* `(1)`!',
          },
        },
      },

      // UNIT 4 (3, 0, 1, 2, 3 -> A:1, B:1, C:1, D:2 -> Total across 20: A=5, B=5, C=5, D=5!)
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Formal-Logic',
        topic: 'Fodor (1989): Systematicity & Logical Form in LOT',
        sourceAnchor: 'Jerry Fodor (1989), "Why There Still Has to be a Language of Thought"',
        stem: 'In **Jerry Fodor (`1989`)**, what does **Systematicity** (`if a mind can think aRb, e.g., “John loves Mary”, it can think bRa, “Mary loves John”`) prove against unstructured **Associative Connectionism**?',
        options: [
          'That mental computation proceeds strictly via holistic sensory intuition without logical variables.',
          'That human thought is identical word-for-word to English grammar.',
          'That brain lesions in Broca’s area automatically destroy visual geometric shapes.',
          'That thoughts possess **combinatorial syntactic constituent structure (`Logical Form`)** permitting constituent permutation—rendering successful connectionist networks at best **neural implementations of LOT** rather than non-symbolic alternatives.',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Fodor (`1989`)** proves **Systematicity (`aRb ↔ bRa`)** requires thoughts to contain **actual recombinable constituent symbols** arranged by syntactic **Logical Form**—so any neural network matching human systematicity merely *implements* **LOT**!',
        teachingTakeaway: '**Systematicity (`aRb ↔ bRa`)** ⇒ **Syntactic Constituents (`LOT`)** (`Connectionism = implementation at best`).',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Syntax Error',
            whyTempting: 'Inverts Fodor’s entire thesis.',
            refutation: 'Fodor argues systematicity *proves* formal combinatorial syntax (`Logical Form`), never unstructured intuition!',
          },
          1: {
            trapName: 'Natural-Language Equation Trap',
            whyTempting: 'Confuses `"Language of Thought"` with spoken English!',
            refutation: 'Fodorian `Mentalese` is a **non-linguistic computational syntax** (`explicitly supported later by Kean et al. 2025`!).',
          },
          2: {
            trapName: 'Neurological Overreach',
            whyTempting: 'Mixes up Kean et al.’s aphasia/logic dissociation.',
            refutation: 'Broca’s lesions spare both formal logical reasoning (`Kean 2025`) and geometric perception.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Quilty-Dunn, Porot & Mandelbaum (2023): Six Properties of LOT',
        sourceAnchor: 'Quilty-Dunn, Porot & Mandelbaum (2023), BBS 46: e261',
        stem: 'Which option lists **ALL SIX core diagnostic properties** of a **Language of Thought** identified by **Quilty-Dunn, Porot & Mandelbaum (`2023`)** in *"The Best Game in Town"*?',
        options: [
          '**Discrete constituents**, **Role-filler independence**, **Predicate-argument structure**, **Logical operators**, **Inferential promiscuity**, and **Abstract conceptual content**.',
          'Acoustic phonemes, Spoken rhyme, Motor reflexes, Classical definitions, Prototypes, and Swampman etiology.',
          'Continuous Euclidean angles, Retinal color pixels, Pavlovian reflexes, Linguistic ambiguity, Unicepts, and Sensory dominance.',
          'Hebb’s cell assemblies, Quinian placeholders, Mental paint, Sense-data, Adverbial modes, and Naive realism.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Quilty-Dunn, Porot & Mandelbaum (`2023, BBS 46`)** codify the **Six Properties of LoT**: *(1) Discrete constituents, (2) Role-filler independence, (3) Predicate-argument structure, (4) Logical operators, (5) Inferential promiscuity, (6) Abstract conceptual content*!',
        teachingTakeaway: 'Master the **6 LoT Hallmarks (`Quilty-Dunn et al. 2023`)** (`Discrete, Role-Filler, Pred-Arg, Logic Ops, Promiscuity, Abstract Content`).',
        distractorAnalysis: {
          1: {
            trapName: 'Mixed-Unit Grab-Bag',
            whyTempting: 'Includes recognizable terms (`prototypes, Swampman`) from Units 2–3.',
            refutation: 'Acoustic phonemes and prototypes are NOT the six formal LoT properties.',
          },
          2: {
            trapName: 'Anti-LoT Feature Mix',
            whyTempting: 'Lists raw sensory/behaviorist notions.',
            refutation: 'Continuous pixels and Pavlovian reflexes directly oppose discrete, inferentially promiscuous LoT representations!',
          },
          3: {
            trapName: 'Cross-Course Mix (`DSE 12`)',
            whyTempting: 'Imports philosophy of perception vocabulary (`mental paint, sense-data`).',
            refutation: 'Sense-data and adverbial modes belong to perception debates (`DSE 12`), not Quilty-Dunn et al.’s six LoT hallmarks.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Sablé-Meyer et al. (2022; 2025 MS): Geometric LoT & Parietal Neurobiology',
        sourceAnchor: 'Sablé-Meyer et al. (2022, Cog. Psych. 139); Sablé-Meyer et al. (2025 MS)',
        stem: 'What do **Sablé-Meyer et al. (`2022; 2025 MS`)** discover regarding how the human brain processes **regular geometric shapes** (`like squares and rectangles`)?',
        options: [
          'Baboons and standard Convolutional Neural Networks (`CNNs`) exhibit the exact same symbolic geometric regularity preference as humans.',
          'Humans compress shapes via a **Logo-like symbolic geometric LoT (`Minimum Description Length`)**, triggering a **geometric shape regularity effect** (`absent in baboons and late CNN deficiencies`) accompanied by elevated neural activity in **intraparietal sulcus (`IPS`) and inferior temporal symbolic regions**.',
          'Regular shapes evoke maximum activation inside primary auditory cortex (`A1`) exclusively.',
          'Irregular shapes are memorized effortlessly with shorter program lengths than squares.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Sablé-Meyer et al. (`2022`)** formalize a **geometric LoT (`Repeat, Concatenate, Embed` + `MDL`)** accounting for why humans (`unlike baboons`) show a **geometric regularity advantage**; **Sablé-Meyer et al. (`2025 MS`)** reveal using fMRI/MEG (`adults & 6-year-olds`) that regularity recruits **intraparietal sulcus (`IPS`)** and **inferior temporal symbolic areas**, surpassing standard **CNNs** (`a distinct symbolic mode of vision`)!',
        teachingTakeaway: '**Sablé-Meyer (2022/2025):** **Geometric MDL LoT** (`squares < irregular`) → **Intraparietal Sulcus symbolic mode** (`≠ baboons / CNNs`).',
        distractorAnalysis: {
          0: {
            trapName: 'Species & AI Equalization Trap',
            whyTempting: 'Assumes universal primate/AI geometry processing.',
            refutation: 'Crucially, **baboons** and **standard CNNs fail** to match the human symbolic geometric regularity signature!',
          },
          2: {
            trapName: 'Anatomical Nonsense',
            whyTempting: 'Distractor.',
            refutation: 'Geometric shape regularity modulates **intraparietal sulcus (`IPS`)** and **inferior temporal** symbolic networks—not auditory A1.',
          },
          3: {
            trapName: 'Inverted MDL Complexity',
            whyTempting: 'Reverses Minimum Description Length.',
            refutation: 'Symmetric regular shapes (`squares, rectangles`) have the **shortest MDL program** (`lowest difficulty`), whereas irregular quadrilaterals require long, hard programs!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Kean et al. (2025) Dissociation & Comparative Pāṇini/Bhartṛhari Bridge',
        sourceAnchor: 'Kean et al. (2025 MS); Mandelbaum et al. (2022); Pāṇini & Bhartṛhari (Suggested)',
        stem: 'Evaluate the following analytical conclusions across **Unit 4**:\n1. **Kean et al. (`2025 MS`)** establish via fMRI and **severe aphasia patients** that **formal deductive and inductive logical reasoning** functions independently of the brain’s **natural-language network** (`LOT ≠ Natural Language`).\n2. **Mandelbaum et al. (`2022`)** replace a single monolithic Mentalese with **Many Languages of Thought**—domain-specific compositional systems raising interface/translation questions.\n3. **Pāṇini’s `Aṣṭādhyāyī`** demonstrates finite rule-based symbolic recursion generating unbounded expressions, whereas **Bhartṛhari’s `Vākyapadīya`** links cognition closely to an internal **`śabda / sphoṭa`** principle—offering a fascinating comparative counterpoint to `Kean et al.’s` dissociation.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 1 and 2',
          '1, 2, and 3',
          'Only 2 and 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Every proposition (**1, 2, 3**) is doctrinally accurate! **Kean et al. (`2025`)** establish `LOT ≠ Spoken Language` via fMRI & aphasia (**1**); **Mandelbaum et al. (`2022`)** map `Many LoTs` (**2**); and comparing **Pāṇini’s formal finite generative `sūtras`** + **Bhartṛhari’s `Vākyasphoṭa`/`śabdabrahman`** enriches Unit 4 cleanly via the **Suggested Readings** (**3**)!',
        teachingTakeaway: '**Unit 4 Synthesis:** `Kean (LOT ≠ Language)` + `Mandelbaum (Many LoTs)` + `Pāṇini/Bhartṛhari` generative/holistic bridge.',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Plurality & Comparative Link',
            whyTempting: 'Plays safe on Kean et al. alone.',
            refutation: 'Both Mandelbaum’s Many LoTs `(2)` and the comparative Indian grammatical contrast `(3)` are thoroughly grounded.',
          },
          1: {
            trapName: 'Omitted Indian Tradition',
            whyTempting: 'Ignores Pāṇini and Bhartṛhari in the DU Suggested Readings.',
            refutation: 'DSE 15 explicitly lists Pāṇini (`1891`), Bhartṛhari (`1963`), and K. Raja (`1963`), making `(3)` a valid and accurate comparative observation.',
          },
          3: {
            trapName: 'Skipped Kean et al. Proof',
            whyTempting: 'Understates the core 2025 neuro-evidence.',
            refutation: 'Statement `(1)` accurately summarizes the central empirical finding of **Kean et al. (`2025 MS`)**.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Many Languages of Thought & Conceptual Interface Resolution',
        sourceAnchor: 'Mandelbaum et al. (2022); Quilty-Dunn et al. (2023); Shea (2024)',
        stem: '**Assertion (`A`):** Adopting **Many Languages of Thought (`Mandelbaum et al. 2022`)** does **not** collapse back into pre-Fodorian unstructured empiricism or eliminate classical **Productivity and Systematicity**.\n**Reason (`R`):** Even when domain-specific systems (`e.g. geometric shape LoT, object-file tracking, formal deductive reasoning`) use distinct representational primitives, each subsystem instantiates core **compositional, discrete, role-filler-independent LoT architecture (`Quilty-Dunn et al. 2023`)** linked across modules via **interface tokens (`Shea 2024`)**.',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Both `A` and `R` capture the grand synthesis of DSE 15**: pluralizing `Mentalese` into **Many LoTs** preserves **combinatorial syntax, role-filler independence, and discreteness** inside each computational module (`R`), thereby defending classical **Productivity & Systematicity** across modern neuroscience (`A`)!',
        teachingTakeaway: '**Many LoTs (`Mandelbaum`)** = *Plural Compositional Architectures* (`preserving Systematicity`, bridged by `Shea’s Interface`).',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Architectural Bridge',
            whyTempting: 'Sees pluralism and systematicity as unconnected ideas.',
            refutation: 'Preserving the core compositional LoT hallmarks inside specialized subsystems (`R`) directly explains why pluralism avoids unstructured associationism (`A`)!',
          },
          1: {
            trapName: 'Anti-Compositional Pluralism',
            whyTempting: 'Thinks `"Many LoTs"` means abandoning discrete syntax.',
            refutation: 'By definition in Mandelbaum et al. (`2022`) and Quilty-Dunn et al. (`2023`), what makes multiple systems *Languages* of Thought is sharing compositional syntactic properties!',
          },
          2: {
            trapName: 'Monolith-Only Dogma',
            whyTempting: 'Assumes only one single central Mentalese can sustain productivity.',
            refutation: 'Multiple specialized LoTs (`such as Sablé-Meyer’s recursive Logo-like geometric LoT`) demonstrate vigorous productivity within their domains!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Preliminaries, Development & Concept vs. Stereotype',
        instruction: 'Match each **Unit 1 concept or author thesis** (`Column A`) to its exact **philosophical or empirical mechanism** (`Column B`).',
        columnAHeader: 'Unit 1 Concept / Thinker',
        columnBHeader: 'Core Mechanism / Distinction',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Autonomous Central Process (Hebb 1949)',
            right: 'Self-sustaining neural cell assemblies explaining attention and expectancy beyond passive S → R reflexes',
            rationale: 'Refutes behaviorist `"sensory dominance"` in *The Organization of Behavior* (`Intro & Ch. 1`).',
          },
          {
            id: 'u1_m1_p2',
            left: 'RTM Realism vs. Anti-Realism (Fodor 1985)',
            right: 'Defending propositional attitudes as causally efficacious internal representations against instrumentalism and eliminativism',
            rationale: '**Fodor (`1985`)** maps functionalism + internal symbolic tokens to vindicate folk psychology.',
          },
          {
            id: 'u1_m1_p3',
            left: 'Containment vs. Inferential Model',
            right: 'Literal part-whole structural inclusion versus privileged dispositional inference without simultaneous tokening',
            rationale: '**Laurence & Margolis (`1999, Ch. 1 §§1–5`)** separate literal part-containment from inferential links.',
          },
          {
            id: 'u1_m1_p4',
            left: 'Concepts vs. Stereotypes (Rey 1999)',
            right: 'Objective metaphysical taxonomic identity versus fallible epistemological recognition heuristics',
            rationale: 'Explains why an atypical three-legged albino tiger remains genuinely a `TIGER`.',
          },
          {
            id: 'u1_m1_p5',
            left: 'Quinian Bootstrapping (Carey 2009/2011)',
            right: 'Pairing uninterpreted public symbol placeholders (`count-words`) with Core Cognition via analogical leaps to birth new concepts',
            rationale: 'Bridges innate `Parallel Individuation` + `ANS` to exact integer cardinality.',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Theories, Referentialism & Visual Syntax',
        instruction: 'Match each **Unit 2 theory, problem, or empirical discovery** (`Column A`) to its exact **role** (`Column B`).',
        columnAHeader: 'Unit 2 Construct / Finding',
        columnBHeader: 'Philosophical / Experimental Role',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Pet Fish Compositionality Failure',
            right: 'Proof that typical instances of combined concepts cannot be computed by averaging constituent statistical prototypes',
            rationale: 'A goldfish is typical for `PET FISH` while atypical for both `PET` and `FISH` independently.',
          },
          {
            id: 'u2_m1_p2',
            left: 'Pure Referentialism (Fodor & Pylyshyn 2015)',
            right: 'Radical contrarian thesis declaring external reference the sole semantic property while handling Frege opacity via syntax',
            rationale: 'Eliminates `Sinn` / meanings completely across *Minds without Meanings* (`Chs. 1–3`).',
          },
          {
            id: 'u2_m1_p3',
            left: 'Preconceptual Perceptual Reference (`FINSTs`)',
            right: 'Modular encapsulated visual indexes anchoring symbols directly onto objects inside the perceptual circle without definitions',
            rationale: 'Replaces internal descriptive meanings and social triangulation with causal tracking.',
          },
          {
            id: 'u2_m1_p4',
            left: 'Perceiving Topological Relations (Yousif & Brannon 2025)',
            right: 'Six experiments proving vision automatically treats T-junctions, crosses, and holes as primitives beyond Euclidean metrics',
            rationale: 'Establishes relational connectivity primitives in rapid visual matching, search, and number estimation.',
          },
          {
            id: 'u2_m1_p5',
            left: 'Visual Constituency (Revencu, Pajot & Dehaene 2025)',
            right: 'Subtree-boundary advantages and drawing ambiguity proving human geometric representations carry hierarchical syntax absent in CNNs',
            rationale: 'Transfers linguistic constituency diagnostics directly into visual shape perception.',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Teleosemantics, Beyond Concepts & Swampman',
        instruction: 'Match each **Unit 3 construct or thinker** (`Column A`) to its exact **naturalistic or critical role** (`Column B`).',
        columnAHeader: 'Unit 3 Concept / Thinker',
        columnBHeader: 'Exact Theoretical Function',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Millikan’s Unitracker & Unicept (2017)',
            right: 'Biological same-tracking skill feeding an idiosyncratic internal data hub without shared conceptual definitions',
            rationale: 'Replaces classical uniform concepts across *Beyond Concepts* (`Chs. 3 & 13`).',
          },
          {
            id: 'u3_m1_p2',
            left: 'Neander’s Informational Teleosemantics (2017)',
            right: 'Producer-side proper functions paired with causal information and Ch. 8 second-order structural mapping functions',
            rationale: 'Grounds perceptual content & normativity directly in cognitive neuroscience’s own explanations (`Chs. 4 & 8`).',
          },
          {
            id: 'u3_m1_p3',
            left: 'Shea’s Varitel & Interface Framework (2018; 2024)',
            right: 'Uniting teleofunctions with exploitable structural correlations (`Varitel`) and working-memory plug-and-play concept handles (`Ch. 5`)',
            rationale: 'Bridges sub-personal neural representations cleanly to general conceptual reasoning.',
          },
          {
            id: 'u3_m1_p4',
            left: 'Swampman Bite-the-Bullet Reply',
            right: 'Denying Day-1 normative content to an ancestorless twin because representation is a historical-etiological kind',
            rationale: 'Defends historical selection as constitutive of biological normativity (`like H₂O vs. XYZ`).',
          },
          {
            id: 'u3_m1_p5',
            left: 'Laurence & Margolis Rationalism (2024, Ch. 1)',
            right: 'Challenging premature empiricist dismissals by defending innate conceptual building blocks and rationalist acquisition',
            rationale: '*The Building Blocks of Thought* (`2024`) revives contemporary concept nativism.',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Mentalese, Many LoTs & Neural Evidence',
        instruction: 'Match each **Unit 4 landmark theory or empirical finding** (`Column A`) to its exact **explanatory contribution** (`Column B`).',
        columnAHeader: 'Unit 4 Theory / Study',
        columnBHeader: 'Key Architectural / Empirical Claim',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Systematicity (`aRb ↔ bRa`, Fodor 1989)',
            right: 'Lawlike symmetry across relational permutations proving thought manipulates recombinable syntactic constituents',
            rationale: 'Demonstrates unstructured connectionism can at best implement—never replace—LOT.',
          },
          {
            id: 'u4_m1_p2',
            left: 'Quilty-Dunn, Porot & Mandelbaum (2023)',
            right: 'Codifying the six diagnostic properties of LOT (`discrete constituents, role-filler, pred-arg, logic ops, promiscuity, abstractness`)',
            rationale: 'Synthesizes cross-disciplinary convergence across perception, infant reasoning, and memory.',
          },
          {
            id: 'u4_m1_p3',
            left: 'Mandelbaum et al. (2022) Many LoTs',
            right: 'Pluralizing Mentalese into specialized compositional languages across domains (`raising cross-module interface questions`)',
            rationale: 'Replaces single monolithic Fodorian Mentalese with plural domain-specific LoTs.',
          },
          {
            id: 'u4_m1_p4',
            left: 'Sablé-Meyer et al. (2022; 2025 MS)',
            right: 'Logo-like geometric MDL LoT explaining shape regularity in humans (`intraparietal sulcus`) absent in baboons and CNNs',
            rationale: 'Locates a dedicated symbolic mode of geometric perception in human parietal/temporal cortex.',
          },
          {
            id: 'u4_m1_p5',
            left: 'Kean et al. (2025 MS) Aphasia Study',
            right: 'Normal deductive/inductive reasoning despite devastated language networks proving LOT is distinct from natural language',
            rationale: 'Decisive neural double-dissociation confirming Mentalese ≠ spoken grammar (`contrasting Bhartṛhari’s śabda claim`).',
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
          'Explain **Georges Rey’s (`1999`)** distinction between **Concepts and Stereotypes**, showing why psychological typicality findings fail to refute **metaphysical taxonomy**.',
        keyTermsToInclude: [
          'Metaphysical Concept vs. Epistemological Conception/Stereotype',
          'Fallible Recognition Heuristics vs. Category Membership',
          'Ignorance, Error & Atypicality (e.g., Albino/Three-Legged Tiger)',
          'Expert Deference & Reference Stability',
        ],
        answerOutline: [
          'Define **Rey’s (`1999`) core split**: **Stereotypes (`conceptions`)** perform **epistemological** duties (`rapid probabilistic recognition`); **Concepts** perform **metaphysical/taxonomic** duties (`fixing objective kind membership`).',
          'Deploy the **atypicality/ignorance test**: a three-legged, mute, albino tiger lacks nearly every stereotypical cue (`striped, four-legged, roaring`) yet remains 100% a `TIGER`—while `pyrite` meets gold’s visual stereotype without being `GOLD`.',
          'Conclude that prototype/stereotype psychology studies **how minds categorize epistemically**, leaving **concepts’ stable referential taxonomy** intact (`also guiding Unit 2`).',
        ],
        modelAnswer:
          'In *"Concepts and Stereotypes"* (`1999`), **Georges Rey** diagnoses a pervasive confusion inside early cognitive psychology: mistaking **epistemological recognition heuristics (`stereotypes / conceptions`)** for **metaphysical concepts**.\n\nA **stereotype** is a cluster of surface, probabilistic, easily accessible features (`“tigers are fierce, orange-and-black striped quadrupeds”; “gold is shiny yellow metal”`) that humans use ephemerally to identify instances quickly. By contrast, a genuine **concept** plays a **metaphysical taxonomic role**: it fixes objective category membership across variation, scientific discovery, and personal ignorance.\n\nThree decisive phenomena separate the two cleanly: **(1) Atypicality:** A tame, three-legged, albino tiger violates almost every diagnostic cue in the `TIGER` stereotype, yet speakers agree immediately it remains biologically a true tiger. **(2) Ignorance & Error:** Fool’s gold (`iron pyrite`) satisfies ordinary visual stereotypes of `GOLD` completely—yet speakers defer immediately to atomic chemistry (`atomic number 79`), discarding their misconception without changing the concept `GOLD` itself. **(3) Interpersonal Stability:** Two thinkers holding radically different personal stereotypes (`child vs. zoologist`) still argue meaningfully about the *same* category (`WHALE` or `GOLD`) because their shared **concept** anchors stable objective taxonomy beyond mutable prototypes.',
        examinerNote:
          'Reward sharp separation of **epistemological function (`heuristic categorization`)** vs. **metaphysical function (`objective kind membership`)** plus crisp **atypicality/deference** examples.',
        sourceAnchor: 'Georges Rey (1999), "Concepts and Stereotypes"',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Trace the arc of **Unit 1** from **anti-behaviorism (`Hebb 1949`; `Huxley 1953`; `Fodor 1985`)** through **conceptual development (`Carey 2009, 2011`)**—explaining how **Core Cognition** and **Quinian Bootstrapping** answer **Fodor’s discontinuity challenge**.',
        keyTermsToInclude: [
          'Autonomous Central Processes / Cell Assemblies (Hebb 1949)',
          'Evolutionary Cortical Development (Huxley 1953)',
          'RTM Realism vs. Anti-Realism & Functionalism (Fodor 1985)',
          'Core Cognition (Parallel Individuation & ANS)',
          'Quinian Bootstrapping (Uninterpreted Placeholders & Abductive Leap)',
        ],
        answerOutline: [
          '**Foundational Rejection of Behaviorism (`Hebb 1949`; `Huxley 1953`; `Fodor 1985`)**: Show how Hebb’s **autonomous central processes** (`cell assemblies`) and Huxley’s **evolutionary mental cortex** establish internal causal machinery, which Fodor’s **RTM Realism** codifies as **Propositional Attitudes** (`functional relations to internal Mental Representations`).',
          '**The Conceptual Origin Puzzle (`Carey 2009, 2011`)**: State **Fodor’s Learning Paradox** (`inductive combination cannot generate concepts qualitatively stronger than innate primitives`), motivating Carey’s developmental synthesis.',
          '**Core Cognition → Quinian Bootstrapping**: Detail innate **Core Cognition** (`Parallel Individuation ≤3–4` + `Weber-fraction ANS`), then trace the 3 steps of **Quinian Bootstrapping** (`uninterpreted count-list placeholders` → `analogical/set-coordination modeling` → `genuine conceptual discontinuity to exact integers`).',
        ],
        modelAnswer:
          '**Unit 1** establishes cognitive science’s foundations across two interlocking philosophical fronts: first demonstrating why intelligent behavior demands **causally active mental representations** rather than passive reflexes, and second explaining how rich adult concepts develop out of evolutionary core capacities without falling into vicious circularity.\n\n**1. Overturning Behaviorism & Establishing RTM Realism (`Hebb 1949`, `Huxley 1953`, `Fodor 1985`):** Classical stimulus-response behaviorism assumed **sensory dominance (`S → R`)**, treating internal mental life as redundant or unscientific. **Donald Hebb (`1949`, *The Organization of Behavior*, Intro & Ch. 1)** refuted sensory dominance empirically by documenting phenomena such as selective **attention, behavioral set, and expectancy**, where identical external stimuli yield starkly different actions. Hebb posited **autonomous central processes**—reverberating cortical loops of interconnected neurons (**cell assemblies** consolidated via synaptic coincidence)—that sustain non-sensory internal activity independently of immediate peripheral triggers. **Julian Huxley (`1953`, *Evolution in Action*, Ch. 4)** situated this neural machinery inside evolutionary history: tracing mental activity from elementary irritability through cerebral cortical integration, Huxley demonstrated that conscious coordination and conceptual organization are potent biological instruments of evolutionary adaptation rather than mere epiphenomena.\n\n**Jerry Fodor (`1985`, *“Fodor’s Guide to Mental Representation”*)** crystallized these neuropsychological and evolutionary insights into philosophical taxonomy. Surveying rival views of **Propositional Attitudes** (`believing that P`, `desiring that Q`), Fodor defended **Intentional Realism** against **Instrumentalism** (`treating beliefs purely as convenient predictive fictions`) and **Eliminativism** (`dismissing folk psychology as myth`). Under Fodor’s **Representational Theory of Mind (`RTM`)**, propositional attitudes are real, **functionally individuated computational relations** to causally efficacious **internal mental representations**, reinforced by the unmatched predictive success of intentional explanations and clarified structurally by **Laurence & Margolis’s (`1999`, Ch. 1 §§1–5)** distinctions between **Containment** (`literal part-whole`) and **Inferential** models, **Rey’s (`1999`)** Concept/Stereotype split, and **Shea’s (`2024`, Ch. 1)** concept-interface architecture.\n\n**2. Fodor’s Discontinuity Challenge & Carey’s Core Cognition (`2009 Ch. 1; 2011 BBS`):** Yet if mental representations are real, how are novel concepts acquired? Fodor’s notorious **Learning Paradox** argued that inductive hypothesis-testing presupposes the very concepts it tests, seemingly forcing **Radical Concept Nativism** (`eliminating genuine conceptual novelty`). **Susan Carey** resolves this paradox without retreating to blank-slate empiricism by distinguishing **innate Core Cognition** from **Quinian Bootstrapping**. Infants inherit evolutionarily ancient, domain-specific, iconic analyzers—**Core Cognition**—including **Parallel Individuation (`object files` tracking `1–3` bounded items simultaneously)** and the **Approximate Number System (`ANS`, encoding continuous Weber-fraction magnitude ratios)**. Crucially, neither Core system can express **`EXACT SEVEN`** (`Parallel Individuation caps around 3–4; ANS blurs 7 vs. 8 fuzzily`).\n\n**3. How Quinian Bootstrapping Creates Conceptual Discontinuity:** Carey solves discontinuity through a three-phase **Quinian Bootstrapping** cycle: *(i) Placeholder Acquisition*—children memorize public **uninterpreted linguistic placeholders** (`count-list “one, two, three, four…”`) bound horizontally inside syntactic routines before knowing their cardinality; *(ii) Modeling Processes*—through **analogical mapping, inductive inference, and one-to-one correspondence**, children align sequential count steps with innate `1–3` object-file transitions (`“adding one object advances exactly one word”`); and *(iii) Abductive Leap*—the placeholder network becomes grounded, creating **genuinely new exact-integer concepts (`CP-knower`)** irreducible to any Boolean combination of Core primitives, proving developmental discontinuity rests coherently atop innate foundations.',
        examinerNote:
          'Top marks trace the explicit chain **Hebb (`ACP`) → Huxley (`evolution`) → Fodor (`RTM Realism`) → Carey (`PI/ANS Core Cognition` + `Bootstrapping placeholders`)** seamlessly.',
        sourceAnchor: 'Hebb (1949); Huxley (1953); Fodor (1985); Carey (2009, Ch. 1 / 2011 BBS)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Compare **Yousif & Brannon (`2025`)** on **Topological Visual Primitives** with **Revencu, Pajot & Dehaene (`2025 MS`)** on **Syntactic Shape Representations**—explaining how both challenge pure **Associative Neural Network** accounts of vision.',
        keyTermsToInclude: [
          'Topological Invariants (T-junctions, Crosses, Holes) vs. Euclidean Metrics',
          'Yousif & Brannon (2025) Six Experiments',
          'Linguistic Constituency Tests (Ambiguity, Subtree Boundary Advantage)',
          'Deficit of Convolutional Neural Networks (CNNs / ViTs)',
        ],
        answerOutline: [
          'Summarize **Yousif & Brannon (`2025, Psych. Sci.`)**: six behavioral experiments proving human vision automatically prioritizes **topological relations (`T-junctions, crosses, holes`)** as core visual primitives in matching, search, and number estimation.',
          'Summarize **Revencu, Pajot & Dehaene (`2025 MS`)**: linguistic constituency tests (`structural ambiguity under animation cues, faster intra-subtree subpart recognition, hierarchical movement`) show visual shapes are represented via **hierarchical syntax trees**.',
          'Link to **Associative Neural Networks**: both show vision encodes **abstract relational & hierarchical constituent syntax** rather than flat unstructured pixels (`where CNNs/ViTs fail constituency tests`).',
        ],
        modelAnswer:
          'Two landmark 2025 studies in **Unit 2** revolutionize how cognitive science understands visual representational formats, jointly refuting flat **associative pixel models**.\n\nFirst, **Sami R. Yousif & Elizabeth M. Brannon (`2025`, *Psychological Science*)** investigate whether vision relies purely on precise Euclidean coordinates (`lengths, angles`) or extracts **non-Euclidean topological relations** (`connectivity, T-junctions, crosses, holes`). Across six experiments covering object matching, visual search, and number estimation, subtle **topological differences** systematically govern rapid human perception regardless of continuous metric distortion—establishing topological relations as automatic **visual primitives**.\n\nSecond, **Barbu Revencu, Maxence Pajot & Stanislas Dehaene (`2025 MS`)** test whether shape concepts exhibit true **syntactic hierarchy** by importing formal **linguistic constituency tests** directly into geometry. They demonstrate: *(1)* **Structural Ambiguity**—identical physical shapes acquire rival internal parses depending on preceding drawing animations; *(2)* **Intra-Subtree Facilitation**—subparts residing within the same constituent subtree are detected far more easily than identical parts crossing subtree boundaries; and *(3)* **Hierarchical Reconfiguration**—splitting fragments is easier higher in the tree. Crucially, modern **Convolutional Neural Networks (`CNNs`) and Vision Transformers** fail these syntactic constituency tests, confirming human visual representations build structured **relational and hierarchical trees** rather than flat associative weights.',
        examinerNote:
          'Ensure concrete naming of **topological primitives (`T-junctions/crosses/holes`)** alongside **constituency tests (`ambiguity + subtree detection + CNN contrast`)**.',
        sourceAnchor: 'Yousif & Brannon (2025); Revencu, Pajot & Dehaene (2025 MS)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the major **theories of concepts** (**Image, Classical, Prototype, Inferential Role, Associative Networks**) against cognitive-science constraints, and assess whether **Fodor & Pylyshyn’s (`2015, Chs. 1–3`) Pure Referentialism (*Minds without Meanings*)** rescues semantics cleanly—especially regarding **Semantic Pragmatism, Frege Puzzles, Perceptual Reference, Plato’s Problem, and Empty Concepts**.',
        keyTermsToInclude: [
          'Five Constraints (Scope, Categorization, Compositionality, Publicity, Acquisition)',
          'Image Abstractness & Classical Definitional Breakdown',
          'Prototype Compositionality Failure ("Pet Fish")',
          'IRS Holism & Anti-Pragmatism Critique (Fodor & Pylyshyn 2015)',
          'Pure Referentialism: Syntax Handling Frege Opacity & Preconceptual FINSTs',
          'Empty Concepts & Triangulation Challenges',
        ],
        answerOutline: [
          '**Introduction**: State the **five architectural constraints** on concept theories (`Scope, Categorization/Typicality, Compositionality, Publicity, Acquisition`) and frame **Unit 2’s** dialectic culminating in **Fodor & Pylyshyn (2015)**.',
          '**Part 1 — Auditing Classic Theories**: Critique **Image Theory** (`Berkeley abstractness/scope failure`), **Classical Theory** (`lack of definitions & Rosch typicality effects`), **Prototype Theory** (`PET FISH compositionality crisis + atypicality/ignorance`), **Inferential Role Semantics (`IRS`)** (`Quinean analytic/synthetic collapse → Holism destroying Publicity`), and **Associative Networks** (`Revencu/Fodor structural syntax deficit`).',
          '**Part 2 — Fodor & Pylyshyn’s (2015) Contrarian Pivot (`Chs. 1–3`)**: Reconstruct their rejection of **Semantic Pragmatism** (`neo-behaviorism reducing thought to action`) and **Two-Factor / Fregean Sense (`Sinn`)** theories; show how **Reference = Sole Semantic Property** (`Pure Referentialism`) solves **Frege Opacity (`Jocasta/Mother`, `Hesperus/Phosphorus`)** purely via **distinct syntactic Mentalese symbol vehicles**.',
          '**Part 3 — Grounding Reference Without Meanings**: Explain **Perceptual Reference** via encapsulated preconceptual **visual indexing (`Pylyshyn’s FINSTs`)**, skepticism toward Davidsonian social **Triangulation**, and **Plato’s Problem** (`poverty of stimulus defeating sensory-atom definitions`).',
          '**Part 4 — Critical Evaluation & Verdict**: Test Pure Referentialism against its hardest vulnerabilities—**Empty Concepts (`UNICORN, PHLOGISTON`: collapsing onto `∅`)**, **Simple Fictional Names**, and **Psychological Explanation** (`Shea 2024 / Rey 1999` showing why cognitive science still needs internal interfaces or conceptions alongside reference!).',
        ],
        modelAnswer:
          '**1. The Evaluation Matrix for Theories of Concepts:** A philosophically and empirically adequate theory of concepts inside cognitive science must satisfy five stringent architectural constraints: **Scope** (`encompassing concrete perceptual kinds, abstract moral/scientific concepts, and logical connectives`), **Categorization** (`accounting for graded typicality and quick recognition`), **Compositionality** (`computing the content of complex compounds like BROWN COW or PET FISH systematically from parts and syntax`), **Publicity** (`explaining how different individuals share concepts across disagreement`), and **Acquisition** (`explaining learnability without vicious circularity`). Across the 20th and 21st centuries, every major representational format stumbled against one or more of these constraints—prompting **Jerry Fodor and Zenon Pylyshyn (`2015`, *Minds without Meanings*, Chs. 1–3)** to mount their radical *Contrarian Semantics*, while contemporary vision science (**Yousif & Brannon 2025**; **Revencu, Pajot & Dehaene 2025**) unearthed unexpected structural primitives inside perception itself.\n\n**2. Systematic Critique of Five Competing Concept Formats:**\n- **Image Theory (`Empiricist Pictorialism`):** Modeling concepts as Humean sensory copies collapses immediately on **Scope** and **Abstractness**: as **Berkeley** objected to Locke, any mental picture of a triangle must depict *specific* metric angles (`equilateral or scalene`), failing to represent `TRIANGLE IN GENERAL`, `DEMOCRACY`, `PRIME NUMBER`, or logical operators (`NOT`). Moreover, identical static images remain semantically indeterminate without an external interpretive rule.\n- **Classical Definitional Theory (`Containment`):** Analyzing concepts as structured checklists of **necessary and sufficient conditions** (`e.g. BACHELOR = UNMARRIED ∧ ADULT ∧ MALE`) satisfies **Compositionality** neatly (`via logical conjunction`), yet crashes empirically: ordinary concepts (`GAME`, `CHAIR`, `WATER`) resist airtight definitions (**Wittgenstein**; **Laurence & Margolis 1999**), while **Rosch’s typicality gradients** show human judges verify `ROBIN IS A BIRD` substantially faster than `PENGUIN IS A BIRD` and exhibit uncertainty near category borders.\n- **Prototype Theory (`Probabilistic Summaries`):** Replacing strict definitions with weighted typicality summaries explains **graded Categorization** effortlessly, yet fails catastrophically on **Ignorance/Error** and **Compositionality**. As **Georges Rey (`1999`)** demonstrated, a tame, mute, three-legged albino tiger violates Tiger prototypes yet remains biologically a true `TIGER` (`separating epistemological stereotypes from metaphysical concepts`). Worse still, **The Pet Fish Problem (`Fodor & Pylyshyn 2015, Ch. 2`)** destroys Prototype Compositionality: a bright orange **goldfish** (`guppy`) rates as an exemplary **`PET FISH`** even though it scores poorly as an atypical **`PET`** (`neither furry nor affectionate`) and an atypical **`FISH`** (`neither large nor salmon-like`), proving complex conceptual combination cannot compute over statistical feature averages!\n- **Inferential Role Semantics (`IRS`) & Associative Neural Networks:** Defining conceptual content via inferential links to neighboring beliefs frees theory from raw sensory pictures, yet without a defensible **analytic/synthetic boundary (`Quine`)**, **IRS** slides irresistibly into **Semantic Holism**: altering even one peripheral belief (`“elephants dislike peanuts”`) alters every connected concept, destroying **Publicity** (`making interpersonal disagreement impossible because speakers never share the identical concept!`). Meanwhile, **Associative Neural Networks (`Connectionism`)** struggle with **Plato’s Problem** (`poverty of stimulus requiring massive training data rather than crisp structural abstraction`) and fail **Revencu, Pajot & Dehaene’s (`2025`) visual constituency diagnostics** (`where CNNs and Vision Transformers miss subtree boundaries`).\n\n**3. Fodor & Pylyshyn’s (`2015`) Contrarian Pivot (`Chs. 1–3`):** Faced with this cumulative breakdown, **Fodor & Pylyshyn** reject two deeply entrenched dogmas. First (**Ch. 1**), they dismantle **Semantic Pragmatism**—the widespread philosophical and embodied-cognition claim that *“thinking is always for doing”* (`reducing concepts to behavioral skills or practical capacities`)—diagnosing pragmatism as disguised neo-behaviorism incapable of accounting for truth-evaluable detached thought (`knowing prime numbers without acting on them`). Second (**Ch. 2**), they reject **Two-Factor Fregeanism** (`which pairs external reference with internal meanings, inferential roles, or prototypes`). Their **Contrarian Semantics (`Ch. 3`)** champions **Pure Referentialism**: **Reference (`world-hooking`) is the SOLE semantic property of concepts—there are literally NO internal “meanings” or Fregean `Sinn` inside minds!**\n\nWatch how cleanly Pure Referentialism solves classic puzzles: **Compositionality (`PET FISH`)** works smoothly via simple set-intersection in the world (`picking out things that are pets ∧ fish, without needing prototype averages!`); **Publicity** holds automatically because a novice and a zoologist co-refer to biological `TIGERS` regardless of divergent stereotypes; and **Frege’s Opacity Puzzle** (`Oedipus desiring to marry JOCASTA while refusing to marry HIS MOTHER`, or believing `MORNING STAR` shines without believing `EVENING STAR` shines) is solved **without** importing semantic `"Senses"`! Instead, **syntactic vehicle identity** inside **Mentalese** (`two distinct mental symbol types wired to the same worldly referent`) explains differential behavior and rational opacity completely.\n\n**4. Perceptual Reference, Triangulation & Plato’s Problem:** Removing internal descriptive meanings forces a sharp question: *how do bare mental symbols hook onto external trees and tables in the first place?* **Fodor & Pylyshyn (`2015, Ch. 3`)** reject holistic Davidsonian social **Triangulation** (`which re-introduces interpretive holism`) and replace descriptive mediation with **Perceptual Reference**: encapsulated, **preconceptual visual indexing mechanisms (`Pylyshyn’s FINSTs — Fingers of Instantiation`)** track objects inside the organism’s perceptual circle directly through nomic causal sensitivity. This preconceptual causal locking also bypasses **Plato’s Problem**: minds need not construct concepts bottom-up out of empiricist sensory definitions because modular perceptual indexing plus innate computational architecture lock onto worldly properties directly—harmonizing productively with **Yousif & Brannon’s (`2025`) topological visual primitives** (`T-junctions, crosses, holes`) and **Revencu, Pajot & Dehaene’s (`2025`) hierarchical syntactic shape representations**.\n\n**5. Critical Verdict (`Empty Concepts & The Limits of Pure Extensionalism`):** Nevertheless, **Minds without Meanings** faces a formidable semantic price on **Empty Concepts** (`UNICORN`, `CENTAUR`, `PHLOGISTON`, `VULCAN`). Under strict extensional referentialism (`where Reference = sole semantic content`), every uninstantiated kind shares the identical null extension (`∅`). While Fodor & Pylyshyn distinguish *complex* empty compounds (`HORNED ∧ HORSE ≠ LION ∧ GOAT`) through distinct syntactic sub-constituents, **simple** non-denoting theoretical concepts (`PHLOGISTON` vs. `CALORIC`, or fictional `SANTA` vs. `VULCAN`) collapse extensionally onto `∅` unless supplemented by syntactic-role distinctions or explanatory tracking histories. Moreover, **Georges Rey (`1999`)** and **Nicholas Shea (`2024`)** remind cognitive scientists that even if **metaphysical reference** anchors semantic content, psychology still requires **working-memory interface pointers (`Shea`)** and **epistemological recognition heuristics (`Rey`)**—pointing straight toward **Unit 3’s Teleosemantics** to explain how reference itself gets biologically grounded.',
        examinerNote:
          'First-class 20-mark scripts systematically audit **all five rival models** (`Image, Classical, Prototype, IRS, Connectionist`), execute **Fodor & Pylyshyn’s syntactic solution to Frege + FINST perceptual reference + anti-pragmatism**, and evaluate **Empty Concepts** fairly.',
        sourceAnchor: 'Fodor & Pylyshyn (2015), Chs. 1–3; Laurence & Margolis (1999); Revencu et al. (2025)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Consumer Biosemantics (`Ruth Millikan 2017`)** from **Informational Producer Teleosemantics (`Karen Neander 2017, Chs. 4 & 8`)**, highlighting Neander’s addition of **second-order similarity mapping functions**.',
        keyTermsToInclude: [
          'Consumer Adaptive Success Conditions (Millikan)',
          'Producer Proper Function + Natural Information (Neander Ch. 4)',
          'Causal-Informational Disjunction Resolution',
          'Second-Order Similarity / Mapping Functions (Neander Ch. 8)',
        ],
        answerOutline: [
          'Contrast where each locates **content fixation**: **Millikan** focuses on the **Consumer system** (`environmental state required for downstream consumer proper function to succeed`).',
          'Explain **Neander’s (`2017, Ch. 4`) Producer Informational Teleosemantics**: sensory representation `R` means `C` iff the producer mechanism has the **biological proper function of producing `R` in response to `C`** (`capturing perceptual psychophysics directly`).',
          'Add **Neander (`Ch. 8`)**: continuous domains (`e.g. spatial angle, magnitude`) use **second-order similarity / mapping functions** where relations among neural states systematically mirror relations among distal traits.',
        ],
        modelAnswer:
          'While both **Ruth Millikan (`2017`)** and **Karen Neander (`2017`)** naturalize semantic **Normativity** through **Historical Etiology (`biological proper functions`)**, they diverge sharply over *which end* of the signaling chain fixes representational content.\n\n**Millikan’s Consumer Biosemantics (`2017`)** fixes content primarily at the **Consumer (`receiver`)**: a mental or animal signal represents whatever environmental state `C` must obtain in order for the **downstream consumer system** (`e.g. toad feeding behavior, beaver flight`) to fulfill its evolutionary **proper function** successfully. By contrast, **Neander’s Informational Teleosemantics (`2017, Ch. 4`)** anchors sensory-perceptual content at the **Producer**: defending her *Methodological Argument* (`that cognitive neuroscience relies implicitly on proper functions + natural information`), Neander holds that `R` represents distal feature `C` iff the producing system was selected to **token `R` causally in response to `C`**, avoiding overly teleological attributions (`like “toad food” vs. perceptual “small moving horizontal worm-shape”`).\n\nCrucially, in **Chapter 8 (*Causally Driven Analogs*)**, **Neander** extends Producer Teleosemantics beyond isolated triggers to continuous domains via **second-order similarity (`mapping functions`)**: neural state-spaces represent magnitudes or geometry because selection calibrated internal state transitions to mirror external worldly parameter relations systematically.',
        examinerNote:
          'Reward sharp **Consumer vs. Producer** contrast plus accurate statement of **Neander Ch. 8 (`second-order similarity / mapping functions`)**.',
        sourceAnchor: 'Millikan (2017), Beyond Concepts; Neander (2017), A Mark of the Mental, Chs. 4 & 8',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **The Swampman Thought Experiment** as an objection to **Teleosemantics**, evaluate **Millikan’s (`2017`) & Neander’s (`2017`) historical-etiology response**, and relate this naturalism debate to **Nicholas Shea’s (`2018; 2024 Ch. 5`) Varitel/Interface framework** and **Laurence & Margolis’s (`2024 Ch. 1`) Rationalism**.',
        keyTermsToInclude: [
          'Swampman (Ancestorless Molecular Duplicate)',
          'Historical Etiology vs. Local Physical Supervenience',
          'Biting the Bullet (Biological Historical Kind vs. H₂O/XYZ)',
          'Varitel Semantics (Shea 2018) & Plug-and-Play Interface (Shea 2024 Ch. 5)',
          'Rationalist Concept Nativism Revival (Laurence & Margolis 2024)',
        ],
        answerOutline: [
          'Present **Swampman (`Davidson`)**: exact physical/behavioral twin lacking evolutionary/learning history—testing **Historical Etiology** (`no proper functions = no Day-1 normative semantic content`).',
          'Reconstruct the **Teleosemanticists’ Reply (`Millikan & Neander 2017`)**: concede behavioral/causal mimicry, **bite the bullet** cleanly (`content is an historical biological kind like species or Twin-Earth H₂O`), and note subsequent **ontogenetic learning** confers real functions over time.',
          'Situate **Shea (`2018 Varitel`; `2024 Ch. 5 Interface`)** (`bridging sub-personal exploitable correlations/teleofunctions with working-memory concept pointers`) alongside **Laurence & Margolis (`2024, Ch. 1`)** (`reviving Rationalist innate conceptual building blocks consistent with evolutionary biology`).',
        ],
        modelAnswer:
          '**1. The Swampman Challenge to Naturalized Normativity:** Naturalistic **Teleosemantics** bridges physical **RTM/CTM** computation to real semantic content by grounding **Normativity** (`why firing at a black pellet counts as misrepresenting “fly”`) in **Historical Etiology**: biological brain states carry representational content because ancestral selection (`or learning`) preserved those mechanisms for performing **proper functions**. Enter **Donald Davidson’s Swampman Thought Experiment**, designed specifically to break historical etiology: a lightning bolt strikes a dead tree, vaporizing an ordinary human while accidentally reassembling dead swamp molecules into an **atom-for-atom physical duplicate (`Swampman`)**. Physically, Swampman’s synapses, retina, vocal tract, and observable behavior are identical to the original human—yet Swampman possesses **zero evolutionary ancestry and zero prior learning history**. Consequently, strict historical teleosemantics (**Millikan 2017**; **Neander 2017**) must deny that Swampman’s neural states possess biological proper functions, forcing the startling verdict that Swampman harbors **no genuine semantic thoughts or misrepresentation capacity** on Day 1—directly challenging internalist **Local Supervenience** intuitions (`same physical brain right now = same mental contents`).\n\n**2. The Etiological Bite-the-Bullet Defense (`Millikan 2017`; `Neander 2017`):** Far from retreating, both **Ruth Millikan** and **Karen Neander (`2017`, *A Mark of the Mental*)** deliberately **bite the Swampman bullet** on deep metaphysical grounds. First, Teleosemantics *fully concedes* Swampman moves, avoids obstacles, and emits acoustic English speech physically identically; what it denies strictly is **metaphysical semantic content and normative error**, just as **Putnam’s Twin-Earth `XYZ`** fails to constitute water (`H₂O`) despite identical clear taste, and a lucky molecule-identical swamp stone cannot qualify as an evolutionary `"heart"` or legal banknote! Pre-theoretic folk intuitions track superficial causal mimicry rather than scientific natural-kind essences. Second, **Neander’s Methodological Argument (`Ch. 4`)** emphasizes that working neuroscience itself explains cognition by pairing natural causal information with historical **proper functions** (`distinguishing normal sensory function from pathology`). Furthermore, historical etiology is **not** locked purely in Pleistocene genetics: once Swampman navigates the environment and undergoes **ontogenetic operant conditioning and developmental selection**, newly acquired learning functions rapidly confer authentic semantic normativity (`alongside Millikan’s Unitracker/Unicept same-tracking habits in Ch. 3`).\n\n**3. Extending Beyond Swampman: Varitel Interface & Rationalist Building Blocks:** Contemporary Unit 3 scholarship broadens this naturalistic synthesis beyond defensive Swampman skirmishes. **Nicholas Shea (`2018` *Varitel Semantics*; `2024, Ch. 5` *Concepts at the Interface*)** unifies evolutionary/learning teleofunctions with **exploitable correlational and structural-correspondence relations** inside neural networks (`Neural Representation`), while modeling mature **concepts** specifically as **plug-and-play working-memory handles** interconnecting content-general deliberation with special-purpose sensory, motor, and evaluative subsystems (`without abandoning evolutionary grounding`). Simultaneously, **Stephen Laurence & Eric Margolis (`2024`, *The Building Blocks of Thought*, Ch. 1)** challenge decades of empiricist orthodoxy that prematurely declared the innate-ideas debate obsolete—demonstrating that solving **Plato’s Problem** requires **innate domain-specific conceptual building blocks and rationalist learning mechanisms** sculpted by biological evolution. Together, teleosemantic **proper functions (`Millikan, Neander`)**, neural **Varitel interfaces (`Shea`)**, and **rationalist primitives (`Laurence & Margolis`)** furnish the biological foundation supporting **Unit 4’s combinatorial Language of Thought**.',
        examinerNote:
          'Reward sharp precision explaining *what* teleosemantics denies Swampman (**normative semantic content**, NOT physical speech/action), plus seamless linkage to **Shea’s Varitel/Interface** and **Laurence & Margolis (`2024`)**.',
        sourceAnchor: 'Neander (2017); Millikan (2017); Shea (2018; 2024, Ch. 5); Laurence & Margolis (2024, Ch. 1)',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'State **Quilty-Dunn, Porot & Mandelbaum’s (`2023`) six properties of a Language of Thought**, and explain why **Mandelbaum et al. (`2022`)** shift from a monolithic Mentalese to **Many Languages of Thought**.',
        keyTermsToInclude: [
          'Six LoT Properties (Discrete Constituents, Role-Filler Independence, Predicate-Argument, Logical Operators, Inferential Promiscuity, Abstract Content)',
          'Many Languages of Thought (Domain Pluralism)',
          'Cross-Module Translation / Interface Mysteries',
        ],
        answerOutline: [
          'List all **6 LoT properties (`Quilty-Dunn et al. 2023, BBS 46`)** accurately.',
          'Contrast classic 1975/1989 single-Mentalese assumptions against **Mandelbaum et al. (`2022, Cog. Sci.`)**: evidence across perception (`object files`), geometry (`Logo-LoT`), infants (`disjunctive syllogism`), and motor action reveals **multiple domain-specific LoTs**.',
          'Note the **“Problems and Mysteries”**: varied representational primitives (`iconic hybrids vs. abstract symbols`) force new questions about how distinct LoTs communicate across interfaces.',
        ],
        modelAnswer:
          'In *"The Best Game in Town"* (`BBS 2023`), **Jake Quilty-Dunn, Nicolas Porot, and Eric Mandelbaum** argue that empirical cognitive science converges robustly on the **Language of Thought (`LOT`)**, diagnosing **six core structural properties**: *(1)* **Discrete constituents** (`separable atomic symbols rather than smooth undifferentiated wholes`); *(2)* **Role-filler independence** (`constituents freely swap grammatical/relational slots`); *(3)* **Predicate-argument structure** (`separating entities `x` from relations `F(x)``); *(4)* **Logical operators** (`Boolean/quantificational primitives like ¬, ∨, ∀`); *(5)* **Inferential promiscuity** (`unrestricted recombination across thoughts`); and *(6)* **Abstract conceptual content** (`encoding non-sensory categories like cause or agent`).\n\nBuilding directly on this revival, **Mandelbaum et al. (`2022`, *Cognitive Science*)** argue in *"Problems and Mysteries of the Many Languages of Thought"* against Jerry Fodor’s older assumption of a *single universal central Mentalese*. Instead, visual tracking, infant social reasoning, motor control, and geometry operate via **a plurality of domain-specific LoTs** sharing the core compositional hallmarks above while diverging in primitives, hybrid iconic interfaces, and computational power—creating urgent research mysteries regarding **how diverse LoTs translate and communicate across cognitive interfaces**.',
        examinerNote:
          'Verify all **six LoT hallmarks** are accurately enumerated and clearly connected to **domain-specific pluralism (`Mandelbaum et al. 2022`)**.',
        sourceAnchor: 'Quilty-Dunn, Porot & Mandelbaum (2023), BBS 46; Mandelbaum et al. (2022), Cog. Sci. 46',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Fodor’s (`1989`) Productivity/Systematicity defense**, **Sablé-Meyer et al.’s (`2022; 2025 MS`) Neurobiology of Geometric LOT**, and **Kean et al.’s (`2025 MS`) Evidence from Formal Logical Reasoning**—evaluating how **modern neurocognitive LOT** answers **Connectionism** and intersects comparatively with **Pāṇini’s `Aṣṭādhyāyī`** and **Bhartṛhari’s `Vākyapadīya`**.',
        keyTermsToInclude: [
          'Productivity, Systematicity (aRb ↔ bRa) & Logical Form (Fodor 1989)',
          'Connectionism as Implementation vs. Rival Architecture',
          'Geometric MDL Logo-LoT & Intraparietal Sulcus (Sablé-Meyer et al. 2022, 2025)',
          'fMRI & Aphasia Logic Dissociation (Kean et al. 2025)',
          'LOT ≠ Natural Spoken Language',
          'Comparative Bridge: Pāṇini (Aṣṭādhyāyī) & Bhartṛhari (Sphoṭa / Śabdabrahman)',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 4’s grand culmination**—uniting **Fodor’s (`1989`) logical architecture** with **2022–2025 neurobiological proofs** and **Indian grammatical philosophy**.',
          '**Part 1 — Classical Computational Foundations (`Fodor 1989`)**: Reconstruct **Productivity, Systematicity (`John loves Mary` ↔ `Mary loves John`)**, and **Logical Form (`syntactic rules preserving formal entailment`)**; evaluate why pure **Connectionist networks** fail unless implementing symbolic constituent binding.',
          '**Part 2 — Neurobiology of Geometric LOT (`Sablé-Meyer et al. 2022, 2025 MS`)**: Detail the **Logo-like geometric programming language (`MDL`, `Repeat/Concatenate/Embed`)**, human vs. **baboon** divergence, and **2025 fMRI/MEG** proof showing geometric regularity activates **intraparietal sulcus (`IPS`) & inferior temporal symbolic networks** (`unmatched by standard CNNs`), supporting a **symbolic perceptual mode** alongside **Many LoTs (`Mandelbaum et al. 2022`; `Quilty-Dunn et al. 2023`)**.',
          '**Part 3 — Formal Logic ≠ Natural Language (`Kean et al. 2025 MS`)**: Present both flanks of Kean et al.’s dissociation—**fMRI silence of core language cortex during deduction/induction** and **spared formal logical reasoning in severe aphasia** (`confirming Mentalese ≠ English/spoken grammar`).',
          '**Part 4 — Comparative Synthesis (`Pāṇini` & `Bhartṛhari`, *Suggested Readings*)**: Contrast **Pāṇini’s `Aṣṭādhyāyī`** (`finite generative sūtra-calculus` prefiguring formal computational syntax) with **Bhartṛhari’s `Vākyapadīya`** (`Sphoṭa` & *śabdabrahman* thesis uniting cognition with internal speech-principle)—showing precisely where `Kean et al.` challenges literal linguistic determinism while honoring structured recursive thought!',
        ],
        modelAnswer:
          '**1. From Armchair Syntax to Neurobiological Proofs (`Units 1–4`):** Across **DSE 15**, our investigation of mental representation travels from anti-behaviorist **autonomous central processes (`Hebb 1949`; `Fodor 1985` in Unit 1)**, past classical, prototype, and pragmatist models into **visual constituency and pure referentialism (`Fodor & Pylyshyn 2015`; `Revencu et al. 2025` in Unit 2)**, through naturalistic **teleosemantics and concept-interface biology (`Millikan 2017`; `Neander 2017`; `Shea 2024` in Unit 3)**, culminating in **Unit 4’s Language of Thought (`LOT`)**. Synthesizing **Fodor (`1989`)**, **Quilty-Dunn, Porot & Mandelbaum (`2023`)**, **Mandelbaum et al. (`2022`)**, **Sablé-Meyer et al. (`2022; 2025 MS`)**, and **Kean et al. (`2025 MS`)** demonstrates both *why* cognition requires formal combinatorial syntax and *how* human brains realize **plural, non-linguistic Languages of Thought**—offering deep philosophical resonance alongside **Pāṇini’s `Aṣṭādhyāyī`** and **Bhartṛhari’s `Vākyapadīya`**.\n\n**2. Fodor’s (`1989`) Logical Core & The Connectionist Implementation Argument:** In *"Why There Still Has to be a Language of Thought,"* **Jerry Fodor** mounts cognitive science’s classic philosophical defense of the **Computational Theory of Mind (`CTM`)** against associationist **Connectionism**. Human thought obeys two lawlike empirical regularities. First, **Productivity**: finite thinkers understand and generate **unboundedly many novel propositions** via recursive syntactic embedding (`requiring finite primitive concepts plus generative combinatorial rules`). Second, **Systematicity**: cognitive capacity exhibits lawlike relational symmetry—any mind capable of thinking `aRb` (`“John loves Mary”`) is nomologically capable of thinking its structural permutation `bRa` (`“Mary loves John”`). Why does human cognition never harbor thinkers able to grasp `“John loves Mary”` yet constitutionally blind to `“Mary loves John”`? Because under **LOT**, both propositions are built literally out of **shared recombinable constituent symbols (`JOHN`, `LOVES`, `MARY`)** slotted into syntactic **Logical Form** (`e.g. predicate-argument schemas supporting formal rules like Modus Ponens and Universal Instantiation purely via symbol shape`). Unstructured **Associative Connectionist networks**, lacking genuine part-whole constituent tokens, fail to guarantee Systematicity cleanly. Even when sophisticated neural networks (`e.g. tensor-product vector binders`) achieve systematic generalization, Fodor springs his **Implementation Trap**: they succeed strictly by **implementing classical LOT constituent structure inside neural hardware** (`Piccinini 2025`), leaving **LOT** triumphant as cognitive architecture!\n\n**3. Pluralizing LOT & Neurobiology of Geometry (`Quilty-Dunn et al. 2023`; `Mandelbaum et al. 2022`; `Sablé-Meyer et al. 2022, 2025`):** Far from stagnating as 1970s speculation, **Quilty-Dunn, Porot & Mandelbaum (`2023`, *BBS*)** prove LOT remains *"the best game in town"* by codifying **six diagnostic properties** verified across perception, memory, and infant logic: *(1)* **Discrete constituents**, *(2)* **Role-filler independence**, *(3)* **Predicate-argument structure**, *(4)* **Logical operators (`¬, ∨, ∧, ∀`)**, *(5)* **Inferential promiscuity**, and *(6)* **Abstract conceptual content**. Crucially, **Mandelbaum et al. (`2022`)** update Fodor’s older single universal Mentalese into **Many Languages of Thought**: specialized cognitive domains (`object files, intuitive physics, geometric shape perception, deductive reasoning`) operate their own compositional LoT codes varying in primitives and iconic hybrids, communicating across **working-memory interfaces (`Shea 2024`)**.\n\n**Sablé-Meyer et al. (`2022`; `2025 MS`)** provide a spectacular neurobiological showcase of one domain-specific LoT: **spatial geometry**. In **2022 (*Cognitive Psychology*)**, Sablé-Meyer, Ellis, Tenenbaum & Dehaene model quadrilateral perception as **program induction** inside a minimal **Logo-like geometric programming language** (`combining primitive lengths, angles, and symmetries via Repeat, Concatenate, and Embed`), predicting human recognition and memory errors precisely via **Minimum Description Length (`MDL`)**. Remarkably, humans across cultures and ages (`down to six-year-old children`) display a powerful **geometric regularity effect** (`squares and rectangles vastly easier than irregular four-sided shapes`), whereas **non-human baboons fail completely** to exhibit this regularity sensitivity! Extending this into brain imaging, **Sablé-Meyer et al. (`2025 MS`)** combine **fMRI (`adults and 6-year-olds`)** and **MEG** to discover that geometric regularity causes ventral visual hypoactivation paired with robust **regularity-modulated overactivation in the intraparietal sulcus (`IPS`) and inferior temporal symbolic cortex**. Standard deep **Convolutional Neural Networks (`CNNs`)** replicate early ventral signals yet **fail** to match later dorsal parietal/prefrontal signals—providing striking neural confirmation of a dedicated human **symbolic mode of visual perception** (`aligning directly with Revencu, Pajot & Dehaene’s 2025 constituency proofs`).\n\n**4. The Language of Thought Is Not Natural Language (`Kean et al. 2025 MS`):** A perennial philosophical objection asks whether this “Language of Thought” might simply *be* natural spoken language (`internalized English, Hindi, or Sanskrit syntax`). **Hope Kean, Evelina Fedorenko, and colleagues (`2025 MS`)** decisively sever Mentalese from spoken language through a sweeping neurocognitive double dissociation. First, using **fMRI** in healthy adults, performing complex **formal inductive and deductive logical reasoning** does **NOT** recruit the brain’s left-hemisphere **language network** (`inductive problems engage domain-general Multiple-Demand regions, while deductive reasoning recruits distinct non-linguistic fronto-parietal logic circuits`). Second, neuropsychological evaluation of patients with **severe global aphasia**—whose left-hemisphere language networks are catastrophically damaged, crippling speech and grammatical parsing—reveals **spared, normal performance on formal logical reasoning puzzles**! Thus, natural language operates as a specialized evolutionary interface for **communication and cultural transmission**, NOT as the computational substrate of human rational thought.\n\n**5. Comparative Illumination: Pāṇini & Bhartṛhari (*Suggested Readings*):** Placing Unit 4 in dialogue with classical Indian *Vyākaraṇa* (`Pāṇini 1891`; `Bhartṛhari 1963`; `K. Raja 1963`) deepens both architectural and semantic insight:\n- **Pāṇini’s `Aṣṭādhyāyī`:** Centuries before Turing machines or Fodor’s `CTM`, Pāṇini constructed a maximally compressed generative **formal `sūtra`-calculus** (`employing recursive `anuvṛtti`, abstract symbolic `pratyāhāra` codes, rule-ordering conflicts, and zero-morpheme `lopa` operations`) deriving unbounded valid Sanskrit forms from finite rules—a breathtaking classical exemplar of **formal syntactic Productivity and symbolic Computation**.\n- **Bhartṛhari’s `Vākyapadīya`:** Conversely, Bhartṛhari’s **`Sphoṭa`** theory argues against reducing meaning to bare sequential acoustic beads (`positing an undivided holistic sentence-flash `Vākyasphoṭa``) and famously defends **`śabdabrahman`**—maintaining that every determinate cognition (`pratyaya`) is infused with subtle speech-principle (`śabdānugama`). **Kean et al.’s (`2025`)** aphasia results decisively refute conflating mature deductive thought with *audible external phonological language (`vaikharī`)*! Yet Bhartṛhari’s nuanced layering (`separating audible speech from internal cognitive `paśyantī` / `sphoṭa``)—complemented by **Carey’s (`2009`) Quinian Bootstrapping** where public words scaffold mathematical acquisition—shows how natural language can *catalyze* cognitive development while **non-linguistic Mentalese** computes formal Logical Form.\n\n**6. Conclusion:** Synthesizing **Fodorian Systematicity (`1989`)**, **Quilty-Dunn & Mandelbaum’s Many LoTs (`2022, 2023`)**, **Sablé-Meyer’s IPS Geometric MDL (`2022, 2025`)**, and **Kean’s Aphasia-Logic Dissociation (`2025`)** reveals cognition as a mosaic of **compositional, non-linguistic, neurally localized Languages of Thought**.',
        examinerNote:
          'Full 20-mark excellence connects **Fodorian Systematicity (`aRb ↔ bRa`)**, **Sablé-Meyer’s geometric MDL & IPS neural contrast (`baboons/CNNs`)**, **Kean et al.’s fMRI/aphasia dissociation (`LOT ≠ Natural Language`)**, **Quilty-Dunn/Mandelbaum’s Many LoTs**, and **Pāṇini/Bhartṛhari** cleanly without conflating `Sphoṭa` with `Mentalese`.',
        sourceAnchor: 'Fodor (1989); Mandelbaum et al. (2022); Sablé-Meyer et al. (2022, 2025); Quilty-Dunn et al. (2023); Kean et al. (2025); Suggested: Pāṇini & Bhartṛhari',
      },
    ],
  },
};

export default suite;
