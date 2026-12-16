import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_16',
  code: 'DSE 16',
  semester: 2,
  title: 'Fundamentals of Human Cognition',
  guideWords: 'COMPUTATION — EMBODIMENT — ENACTION',
  orientation: {
    simpleOverview:
      'When you catch a ball, recognize a friend’s laugh, or choose the right word in a conversation, is your brain running software like a laptop inside your skull, or is thinking woven into your whole living body and environment? This course takes you through the big scientific and philosophical battles over how the human mind works. First, we test the classic computer model of mind and see why critics argue that pure symbol-shuffling cannot create real meaning. Next, we explore two rival models: embodied and dynamical cognition (thinking as real-time interaction with the world) and neural networks (brain-like webs that learn patterns). Finally, we test these theories on real cases—seeing, sharing emotions, and evolving language together.',
    whatIsIt:
      '**Fundamentals of Human Cognition (`DU DSE 16`, CBCS `PHIL 317`, 4 Credits)** investigates the ultimate architecture of human thought, perception, language, and social understanding: **Is the human mind essentially a disembodied digital computer manipulating abstract internal symbols (`First-Generation Classical Cognitivism`), or is cognition dynamically enacted across living biology, bodily sensorimotor loops, distributed neural networks, and cumulative culture (`Second-Generation Cognitive Science`)?** Beginning with **John Heil (2013 Ch. 7)**, **John Searle (1980)**, and **Stevan Harnad (1990)** on the triumphs and internal crises of symbolic computation, the course turns via **Michael Wheeler & Julian Kiverstein (2008)**, **Charles Taylor (1993)**, and **Evan Thompson (2007)** toward **Heideggerian Engaged Agency** and **Biological Autopoiesis**, before systematically evaluating **Grounded Cognition (`Barsalou 2008`; `Prinz & Barsalou 2000`)**, **Dynamical Systems Theory (`Keijzer 2002`; `Clark 2014 Ch. 7`; `Smith & Thelen 2003`)**, **Connectionism / PDP (`Clark 2014 Ch. 4`; `McClelland & Cleeremans 2009`)**, and concrete empirical testbeds in **Visual Penetration (`Vetter & Newen 2014`)**, **Intersubjectivity (`Ratcliffe 2008`)**, **Mirror-Neuron Language Evolution (`Arbib & Rizzolatti 1997`; `Gallese 2008`)**, and **Social-Cultural Origins (`Seyfarth & Cheney 2018`; `Tomasello 1999`)**.',
    whyItMatters:
      'Trace four defining fault-lines animating **DSE 16**: *(1)* If formal computer programs manipulate meaningless shapes solely by syntax (**Searle 1980** *Chinese Room*; **Harnad 1990** *Symbol Grounding*), how can symbols inside skulls ever gain genuine *aboutness* (`Semantics`) without living bodily engagement (**Taylor 1993**; **Thompson 2007**)? *(2)* Do concepts live inside detached dictionary-like amodal files, or inside **modal sensorimotor re-enactments (`Barsalou 2008`)** and continuous **brain–body–environment trajectories (`Clark 2014 Ch. 7`; `Smith & Thelen 2003`)** where even infant **A-not-B errors** emerge without missing "object concepts"? *(3)* Can **Parallel Distributed Processing (`PDP`, `McClelland & Cleeremans 2009`; `Clark 2014 Ch. 4`)** overcome GOFAI rigidity (`delivering graceful degradation & constraint satisfaction`) without surrendering **Systematicity (`Fodor & Pylyshyn`)**? *(4)* When real-world human perception (**Vetter & Newen 2014**), intersubjectivity (**Ratcliffe 2008**), mirror-neuron language (**Arbib & Rizzolatti 1997**; **Gallese 2008**), primate social intelligence (**Seyfarth & Cheney 2018**), and the cultural **Ratchet Effect (`Tomasello 1999`)** enter view, mind reveals itself as deeply social, embodied, and evolutionary.',
    unitArc:
      '**Unit 1 (*Foundations & Critique of Classical Cognitivism*)** reconstructs the **Representational Theory of Mind (`Heil 2013 Ch. 7`)**, exposes its semantic failures (**Searle 1980**, **Harnad 1990**), and introduces **Heideggerian & Enactive Alternatives** (**Wheeler & Kiverstein 2008 Ch. 1**, **Taylor 1993**, **Thompson 2007 Chs. 2–3**). **Unit 2 (*Embodiment & DST*)** develops **Grounded Modal Simulation** (**Barsalou 2008**, **Prinz & Barsalou 2000**) alongside **Dynamical Systems Theory** (**Keijzer 2002**, **Clark 2014 Ch. 7**, **Smith & Thelen 2003**). **Unit 3 (*Parallel Distributed Processing / PDP*)** tests **Connectionist Subsymbolic Architecture** (**Clark 2014 Ch. 4**, **McClelland & Cleeremans 2009**) on learning, consciousness, and systematicity. **Unit 4 (*Concrete Cases in Human Cognition*)** integrates second-generation architectures across **Cognitive Penetration (`Vetter & Newen 2014`)**, **Intersubjectivity (`Ratcliffe 2008`)**, **Mirror Systems & Language (`Arbib & Rizzolatti 1997`; `Gallese 2008`)**, and **Social-Cultural Evolution (`Seyfarth & Cheney 2018`; `Tomasello 1999`)**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'GOFAI Syntax/Semantics, Modal Grounding & Neural Weights',
        competency:
          'Distinguish **Classical Representationalism (`Language of Thought`, Heil 2013 Ch. 7)** from **Embodied Simulation (`Barsalou 2008`)**, **Dynamical Systems (`Clark 2014 Ch. 7`)**, and **Connectionist PDP (`McClelland & Cleeremans 2009`)** across architecture, learning, and representation.',
        diagnosticCheck:
          'Why can a Watt centrifugal steam governor regulate engine speed smoothly **without** computing internal symbolic IF–THEN rules?',
      },
      {
        tier: 'Intermediate',
        focus: 'Chinese Room, Symbol Grounding, Heideggerian Coping & A-not-B Dynamics',
        competency:
          'Reconstruct **Searle’s (1980)** critique of Strong AI, **Harnad’s (1990)** three-tier bottom-up grounding, **Heidegger’s Ready-to-Hand (`Zuhandenheit`) vs. Present-at-Hand (`Vorhandenheit`)** (**Wheeler & Kiverstein 2008**; **Taylor 1993**), and **Smith & Thelen’s (2003)** multi-causal dynamical dissolution of Piaget’s **A-not-B error**.',
        diagnosticCheck:
          'How does **Harnad’s (1990)** *"Chinese–Chinese dictionary merry-go-round"* differ from **Searle’s (1980)** skepticism regarding whether *any* computational robot can ground meaning?',
      },
      {
        tier: 'Advanced',
        focus: 'Autopoietic Sense-Making, Representation Debates & Systematicity',
        competency:
          'Analyze **Thompson’s (2007 Chs. 2–3)** operational closure and adaptive sense-making, mediate **Keijzer’s (2002)** anti-representationalism against **Prinz & Barsalou’s (2000)** embodied representations and **Clark’s (2014)** representation-hungry problems, and evaluate **Fodor & Pylyshyn’s Systematicity Challenge** against PDP.',
        diagnosticCheck:
          'Why does **Clark (2014 Ch. 7)** warn that pure anti-representational DST struggles on **representation-hungry tasks** like planning next year’s vacation?',
      },
      {
        tier: 'Expert',
        focus: 'Top-Down Cascades, Mirror Exploitation & Cultural Ratchet Synthesis',
        competency:
          'Integrate **Vetter & Newen’s (2014)** predictive-coding cascade for **Cognitive Penetration**, **Ratcliffe’s (2008)** phenomenological critique of Theory-Theory/Simulation-Theory, **Arbib & Rizzolatti (1997)** / **Gallese’s (2008)** mirror-neuron **Neural Exploitation Hypothesis**, **Seyfarth & Cheney’s (2018)** primate social preadaptations, and **Tomasello’s (1999)** cumulative **Ratchet Effect**.',
        diagnosticCheck:
          'How does **Gallese’s (2008)** *Neural Exploitation Hypothesis* simultaneously reinforce **Barsalou’s (2008)** modal simulations and challenge **Ratcliffe’s (2008)** worries about reductionistic neuroscience?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: FOUNDATIONS & CRITIQUE OF CLASSICAL COGNITIVISM
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Foundations & Critique of Classical Cognitivism',
      whatThisUnitCovers:
        'Examines first-generation **Classical Cognitivism / Representational Theory of Mind (`Heil 2013 Ch. 7`)**, its internal semantic critiques (**`Searle 1980`**, **`Harnad 1990`**), and the **Heideggerian & Enactive phenomenological turn** (**`Wheeler & Kiverstein 2008 Ch. 1`**, **`Taylor 1993`**, **`Thompson 2007 Chs. 2–3`**).',
      simpleIntro:
        'Imagine a software program that translates Chinese using a rulebook without knowing what a single word means. Does that program really understand Chinese? This unit asks whether the human mind is just a symbol-crunching machine inside the head, or something deeply alive and engaged with the world. We start with the classic Representational Theory of Mind—the view that thoughts are inner symbols manipulated by rules—and examine John Searle’s famous Chinese Room critique. Then we ask how symbols ever get tied to real things in the world (the symbol grounding problem), before turning to philosophers who argue that thinking begins in active, bodily coping and living biology.',
      readingGuides: [
        {
          citation: 'Heil, J. (2013) — Philosophy of Mind (Ch. 7: The Representational Theory of Mind)',
          simpleTakeaway:
            'This chapter explains the classic computer picture of the mind: thinking works like writing sentences in an inner mental language. Just as a calculator follows rules on numbers without knowing what the numbers buy, the brain processes mental symbols according to their shape and structure to guide intelligent behavior.',
          deepInsight:
            'Heil lays out the architectural commitments of the Classical Computational Theory of Mind (RTM)—specifically how syntactic operations over language-of-thought representations preserve semantic coherence, while exposing the core metaphysical tension between purely formal causation and intentional content.',
        },
        {
          citation: 'Searle, J. R. (1980) — Minds, Brains, and Programs',
          simpleTakeaway:
            'Imagine sitting in a room with an English rulebook that tells you which Chinese squiggles to pass back whenever someone slips Chinese notes under the door. Outsiders think you speak Chinese, yet you understand nothing. Searle argues computers are in the exact same boat: following rules (syntax) never produces genuine understanding (semantics).',
          deepInsight:
            'Searle’s Chinese Room targets Strong AI by separating syntax from intentionality, motivating his distinction between observer-relative computation and intrinsic biological causal powers—sparking decades of Systems, Robot, and Brain Simulator replies.',
        },
        {
          citation: 'Harnad, S. (1990) — The Symbol Grounding Problem',
          simpleTakeaway:
            'If you try to learn a foreign language using only a dictionary written in that same language, you go around in endless circles. Harnad points out the same problem for artificial minds: abstract symbols stay meaningless unless they are anchored from the bottom up in direct sensory experiences and physical interaction.',
          deepInsight:
            'Harnad diagnoses the ungrounded circularity of purely symbolic AI and proposes a hybrid bottom-up architecture combining iconic and categorical neural-net representations with symbolic compositionality, bridging connectionism and classical cognitivism.',
        },
        {
          citation: 'Wheeler, M., & Kiverstein, J. (2008) — What Is Heideggerian Cognitive Science?',
          simpleTakeaway:
            'When a skilled carpenter hammers a nail, she does not stop to calculate angles and forces in her head—she is smoothly absorbed in the task. Drawing on Martin Heidegger, the authors argue that most human intelligence looks like this everyday practical coping rather than detached mental rule-following.',
          deepInsight:
            'Wheeler and Kiverstein translate Heidegger’s phenomenology of ready-to-hand (Zuhandenheit) engagement and smooth coping into cognitive science, challenging internalist cognitivism and outlining a non-Cartesian framework of action-oriented representation.',
        },
        {
          citation: 'Thompson, E. (2007) — Mind in Life (Chs. 2–3)',
          simpleTakeaway:
            'Even a single-celled bacterium swims toward sugar and away from toxins because staying alive gives things value to it. Thompson argues that mind is not an extra add-on dropped into a mechanical brain; rather, real meaning and awareness grow naturally out of how living organisms actively maintain themselves.',
          deepInsight:
            'Thompson grounds enactivism in autopoiesis (self-producing living organization) and sense-making, defending the strong continuity thesis between life and mind against both computational functionalism and disembodied neural reductionism.',
        },
        {
          citation: 'Taylor, C. (1993) — Engaged Agency and Background in Heidegger',
          simpleTakeaway:
            'You know how close to stand to a friend versus a stranger without ever reciting a rulebook. Taylor explains that our explicit thoughts only make sense against an unspoken background of shared habits, bodily skills, and social practices that cannot be turned into a neat list of computer instructions.',
          deepInsight:
            'Taylor criticizes modern epistemology’s disengagement bias, showing how Heidegger’s notion of the holistic, unarticulated Background undermines atomistic representationalism and establishes embodied social agency as the precondition for explicit thought.',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Classical RTM, Syntactic Engines & Searle’s Chinese Room (Heil 2013; Searle 1980)',
          tier: 'Basic',
          layer1_whatIsIt:
            'First-generation cognitive science (**Classical Cognitivism / GOFAI**) explains thinking through the **Representational Theory of Mind (`RTM`, Heil 2013 Ch. 7)**: having a belief or desire means standing in a computational relation to internal symbolic sentences (**Jerry Fodor’s *Language of Thought / Mentalese***) manipulated by formal syntactic rules—the exact target of **John Searle’s (1980) *Chinese Room Argument*** proving **syntax alone never yields semantic understanding (`Strong AI fails`)**.',
          layer2_whyItMattersAndAnalogy:
            'Think of an automated pocket calculator or chess engine: physical microchips push electrical voltages solely according to **physical shapes (`syntax`)**, yet those transitions reliably preserve mathematical truth (`semantics`: `2 + 2` always outputs `4`). Fodor and **Newell & Simon (`1976`, *Suggested*)** called minds **"syntactic engines mimicking semantic engines"** (**Heil 2013 Ch. 7**). Now enter **Searle’s (1980) locked room**: a native English speaker who knows **zero Chinese** sits inside holding giant English lookup manuals matching squiggle shapes (`input` → `rule` → `output`). To outside Chinese speakers passing questions under the door, the room passes the **Turing Test** flawlessly—yet the operator inside understands **nothing** of the stories! Therefore, **simulating** mind via formal program rules (**Weak AI**, useful research tool) is not **duplicating** real intentional understanding (**Strong AI**).',
          layer3_deepMechanism:
            'Trace the dual architecture of **Heil (2013 Ch. 7)** and **Searle (1980)**:\n**(1) RTM Pillars (`Heil 2013 Ch. 7`):**\n- **Mental Representations:** Discrete internal symbol tokens carrying combinatorial syntax and semantic truth-conditions.\n- **Computational Causality:** Mental inference tracks formal syntactic geometry (`preserving truth reliably without homunculi reading meanings`).\n- **Arguments Favoring LOT:** Explains **Productivity** (`infinite sentences from finite symbols`) and **Systematicity** (`if you can think "A loves B", you can think "B loves A"`).\n**(2) Searle’s (1980) Distinction & Rebuttals:**\n- **Syntax ≠ Semantics:** Programs are defined purely formally/syntactically; minds possess **intrinsic Intentionality** (`aboutness`), rooted causally in specific biological brain properties (**Biological Naturalism**).\n- **Systems Reply:** Critics argue *"the whole room system understands Chinese, not just the man!"* Searle replies: let the man **memorize the entire rulebook** inside his head—he becomes the whole system and still understands zero Chinese!\n- **Robot Reply:** Put the computer inside a walking robot with cameras and arms! Searle retorts: transducers only feed extra **meaningless formal symbols** to the operator inside the skull.',
          layer4_dialecticalObjections:
            'Cognitive scientists (**Dennett**, **Churchland**, **Fodor**, plus **Dreyfus 1999** *Suggested*) press **Searle (1980)** from two opposite angles: *(a)* **Functionalists / Systems Defenders** object that Searle confuses *his personal English-speaking conscious homunculus* with the **sub-personal computational system** as a whole (`memorizing rules runs a second Chinese cognitive system inside the same brain!`); *(b)* **Phenomenologists (`Dreyfus 1999`)** critique Searle from the *other* side—charging that **Biological Naturalism** still traps intentionality inside isolated skull-bound mental states (`ignoring lived worldly coping`)!',
          layer5_expertFrontierAndTrap:
            '**#1 Exam Trap (`Weak AI vs. Strong AI`):** NEVER write *"Searle’s Chinese Room argues computers are useless for cognitive science!"* Searle explicitly endorses **Weak AI** (`computers are brilliant tools for testing psychological hypotheses`), attacking strictly **Strong AI** (`the thesis that running an appropriate computer program by itself constitutes having a conscious, understanding mind`)!',
          primarySource: 'John Heil (2013), Philosophy of Mind, Ch. 7; John R. Searle (1980), "Minds, brains, and programs," BBS 3(3): 417–457',
          recallAnchor: '**Heil (2013) + Searle (1980):** **RTM** treats thought as **syntactic Mentalese computation**; **Chinese Room** proves **formal syntax ≠ semantic understanding** (`Weak AI` survives; `Strong AI` fails).',
        },
        {
          id: 'u1_c2',
          name: 'Harnad (1990): The Symbol Grounding Problem & Hybrid Bottom-Up Grounding',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *"The Symbol Grounding Problem"* (*Physica D*, 1990), **Stevan Harnad** asks how the semantic meaning of symbols inside a formal symbol system (`like GOFAI or Searle’s Chinese Room`) can be made **intrinsic to the system itself** rather than **parasitic on human interpreters outside the box**—proposing a **hybrid connectionist–symbolic solution** grounding elementary symbols bottom-up in **iconic** and **categorical** sensory-motor invariants.',
          layer2_whyItMattersAndAnalogy:
            'Imagine landing in Beijing knowing **zero Chinese** equipped solely with a **monolingual Chinese-to-Chinese dictionary** (**Harnad’s 1990 Dictionary Merry-Go-Round**)! You look up symbol `X`, which defines itself via symbols `Y` and `Z`, which loop to `W` and `X` forever! No matter how fast you flip pages (`pure syntactic symbol manipulation`), meanings never catch hold of real **horses, stripes, or apples** unless *some* elementary symbols hook directly onto non-symbolic sensory experience! Watch the crucial step beyond **Searle (1980)**: while Searle stopped pessimistically (*"only biological brains can mean"*), Harnad bridges Classical AI (`Unit 1`) directly into **Connectionism (`Unit 3`)** and **Sensorimotor Embodiment (`Unit 2`)** by showing *how* robotic neural nets can ground symbols from the ground up!',
          layer3_deepMechanism:
            'Master **Harnad’s (`1990`) three-tier Hybrid Grounding Architecture**:\n**(1) Nonsymbolic Iconic Representations:** Direct **analog projections** of proximal sensory stimuli onto sensory transducers (`e.g. raw optical patterns of shapes/contours on a robotic retina` — faithful continuous copies, not arbitrary labels).\n**(2) Nonsymbolic Categorical Representations:** **Learned or innate invariant feature detectors** (`implemented via Connectionist Neural Networks / PDP`) that filter continuous iconic inputs and partition them into discrete categories (`sorting dogs vs. cats, horses vs. stripes`).\n**(3) Grounded Symbolic Representations:** Arbitrary **elementary symbol names (`"HORSE"`, `"STRIPES"`)** are causally tethered directly to those iconic/categorical neural detectors! Once basic words are grounded in sensorimotor experience, **higher-order compositional symbol strings (`"ZEBRA" = "HORSE" + "STRIPES"`)** inherit genuine intrinsic grounding without needing direct prior zebra sightings!',
          layer4_dialecticalObjections:
            'Wait—both **Radical Searleans** and **Radical Anti-Representationalists** push back hard against **Harnad (1990)**! **Searle** objects that Harnad’s grounded robot merely reduces to the **Robot Reply**: hooking camera transducers and neural weight vectors to a formal CPU still gives only *causal correlation*, not conscious *first-person semantics*. Conversely, **Enactivists (`Thompson 2007`)** object that Harnad still assumes passive internal *"snapshots"* (`icons`) matching an external pre-labeled world rather than active **autopoietic sense-making**!',
          layer5_expertFrontierAndTrap:
            '**#1 Contrast Trap (`Harnad vs. Searle`):** NEVER conflate **Searle’s Chinese Room** with **Harnad’s Symbol Grounding Problem**! **Searle** denies any computational-robotic system could *ever* achieve intrinsic intentionality (`Biological Naturalism`); **Harnad** accepts the critique against *ungrounded* GOFAI (`pure symbol–symbol loops`) while arguing **hybrid robotic connectionism CAN genuinely ground symbols bottom-up**!',
          primarySource: 'Stevan Harnad (1990), "The symbol grounding problem," Physica D 42(1–3): 335–346',
          recallAnchor: '**Harnad (1990):** Pure symbol loops trap meaning in a **Chinese–Chinese dictionary merry-go-round** ⇒ escape via **Iconic projections → Connectionist Categorical invariants → Grounded Symbols (`"Zebra = Horse + Stripes"`)**.',
        },
        {
          id: 'u1_c3',
          name: 'Heideggerian Engaged Agency, Background & Enactive Autopoiesis (Wheeler & Kiverstein 2008; Taylor 1993; Thompson 2007)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Replacing detached Cartesian cognitivism altogether, **Wheeler & Kiverstein (2008 Ch. 1)**, **Charles Taylor (1993)**, and **Evan Thompson (2007 Chs. 2–3)** ground cognition inside lived **Being-in-the-world (`In-der-Welt-sein`)** and **Living Biology**: smooth practical coping (**ready-to-hand / *Zuhandenheit***) grounded in an unarticulated **holistic Background (`Taylor`)** precedes detached symbolic theorizing (**present-at-hand / *Vorhandenheit***), while **Enactivism (`Thompson`)** demonstrates **Life–Mind Continuity** through **autopoiesis, operational closure, and adaptive sense-making**.',
          layer2_whyItMattersAndAnalogy:
            'Watch a skilled carpenter hammering nails swiftly (**Heidegger’s famous workshop**, **Wheeler & Kiverstein 2008**): Does the carpenter mentally compute *"Tool-vector T = hammer; mass = 450g; IF handle angle = 30° THEN strike"*? No! In smooth absorption (**ready-to-hand / *Zuhandenheit***), the hammer becomes **phenomenologically transparent**—an extension of arm and world! Only when the hammer snaps (**breakdown / *Unzuhandenheit***) does she step back into detached **present-at-hand (`Vorhandenheit`)** inspection of an isolated `"object with properties"` (`the mistake Classical Cognitivism treats as ALL of cognition!`). Now drop down to a **single bacterium swimming up a sugar gradient (`Thompson 2007 Chs. 2–3`)**: even a tiny cell constantly rebuilds its own membrane (**autopoiesis**) and actively distinguishes nourishing sucrose from toxins (**sense-making**)—proving meaning isn’t injected by human programmers; **living biological autonomy creates meaning from the inside out**!',
          layer3_deepMechanism:
            'Synthesize all three foundational **Unit 1** phenomenological-enactive texts:\n**(1) Wheeler & Kiverstein (2008, Ch. 1 — *Heideggerian Cognitive Science*):** Contrasts **Cartesian Orthodoxy** (`Sense → Represent → Compute → Act`) with **Heideggerian Situatedness**: primary intelligence is online **smooth coping** with **affordances** (*Zuhandenheit*), whereas detached context-free representation (*Vorhandenheit*) is secondary/derivative (**breakdown**). Crucially splits **Radical Dreyfusian Anti-Representationalism** (`zero representations in coping`) from **Wheeler’s Naturalized Heideggerianism** (`action-oriented representations + dynamical systems`).\n**(2) Charles Taylor (1993 — *Engaged Agency and Background*):** Critiques **Mediational / Atomistic Epistemology** (`Locke–Descartes–GOFAI` assuming inner representations sit inside isolated skulls): perception and agency are **bodily-engaged** (`spatial "up/down", "graspable"` exist solely relative to bodily capacities) and presuppose **The Background**—a holistic, tacit horizon of cultural/bodily know-how that *cannot* be exhaustively serialized into explicit GOFAI data-rules.\n**(3) Evan Thompson (2007, *Mind in Life* Chs. 2–3 — *Enactivism*):**\n- **Autopoiesis (`Ch. 2`):** A living network continuously regenerates its own components and semi-permeable boundary (`operational closure`: internally self-specifying organizational loop, while thermodynamically open to matter/energy!).\n- **Adaptivity & Sense-Making (`Ch. 3`):** Regulating interactions relative to metabolic viability (`chemotaxis toward sugar`) turns neutral physics into **significance/valence**, anchoring **Life–Mind Continuity** (`cognition = enacted sense-making, not brain-in-a-vat symbol pushing`).',
          layer4_dialecticalObjections:
            '**Orthodox Cognitivists (`Fodor, Pylyshyn`)** and **Moderate Extended-Mind Theorists (`Wheeler 2005`, `Clark`)** push two tough critiques: *(1)* **Scale-Up / Offline Thought:** Smooth hammering and bacterial chemotaxis avoid representations cleanly—but what about composing abstract counterfactual mathematics, planning next year’s budget, or reading novels (`where "ready-to-hand" coping seems offline and heavily representational`)? *(2)* **Operational Closure Confusion:** Critics often mistake **Thompson’s `operational closure`** for **thermodynamic isolation (`"solipsism"`)**—whereas Thompson insists operational closure *requires* continuous open metabolic exchange with the environment!',
          layer5_expertFrontierAndTrap:
            '**#1 Terminology Traps:** **(a)** NEVER treat **`operational closure` (`Thompson 2007 Ch. 2`)** as *"closed off from the environment"*! It denotes **recursive self-production (`network processes produce the network`)** paired with continuous **thermodynamic openness** (`energy/matter inflow`). **(b)** Distinguish **Taylor’s `Background`** (`holistic unformalizable horizon making representations intelligible`) from **Heil’s `Mentalese`** (`explicit atomistic symbol lists`)!',
          primarySource: 'Wheeler & Kiverstein (2008), Ch. 1; Charles Taylor (1993), pp. 317–336; Evan Thompson (2007), Mind in Life, Chs. 2–3',
          recallAnchor: '**Phenomenology + Enaction:** **Heidegger/Wheeler** (`Zuhandenheit` coping precedes `Vorhandenheit` breakdown) + **Taylor** (`Engaged Agency` & holistic `Background`) + **Thompson** (`Autopoiesis + Adaptivity ⇒ Enacted Sense-Making`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Searle’s Chinese Room Argument Against Strong AI',
          proponent: 'John R. Searle',
          sourceWork: '"Minds, brains, and programs," Behavioral and Brain Sciences (1980), 3(3): 417–457',
          premises: [
            '**P1 (`Formal Nature of Programs`):** Digital computer programs (`Strong AI / Classical GOFAI`) are defined entirely in terms of formal syntactic symbol manipulation.',
            '**P2 (`Chinese Room Thought Experiment`):** A monolingual English speaker locked inside a room using an English rulebook correlates Chinese characters purely by shape (`passing the Chinese Turing Test`) while understanding **zero Chinese**.',
            '**P3 (`Mind Requires Semantics`):** Genuine human cognition and understanding possess **semantic content (`intrinsic intentionality`)**, not mere uninterpreted symbol shapes.',
          ],
          bridgeRule:
            'If running the formal program completely (`even passing behavioral tests`) fails to produce semantic understanding (`Syntax ≠ Semantics`), formal computation alone is insufficient for mind.',
          conclusion:
            '**Strong AI is false**: instantiating a computer program by itself is never sufficient for understanding or intentionality (`requiring instead biological causal brain powers`).',
          classicObjection:
            '**The Systems Reply & Robot Reply (`1980`):** Even if the lone English-speaking operator doesn’t understand Chinese, **the whole Room system** (`person + rulebook + scratchpad + robotic sensorimotor loop`) understands Chinese at the system level!',
          counterReply:
            '**Searle’s Rebuttal:** Let the operator **memorize the entire rulebook and run all calculations in his head** (`internalizing the entire system!`) and hook robot cameras feeding symbols into his room—he *still* processes meaningless syntactic squiggles with zero Chinese semantics!',
        },
        {
          id: 'u1_a2',
          title: 'The Heideggerian–Enactive Argument Against Atomistic Representationalism',
          proponent: 'Charles Taylor (1993), Michael Wheeler & Julian Kiverstein (2008), Evan Thompson (2007)',
          sourceWork: 'Taylor (1993), pp. 317–336; Wheeler & Kiverstein (2008 Ch. 1); Thompson (2007 Chs. 2–3)',
          premises: [
            '**P1 (`Primacy of Engaged Coping`):** Everyday human intelligence unfolds primarily as **absorbed, bodily coping (`Zuhandenheit`)** embedded in practical significance (`Taylor 1993`; `Wheeler & Kiverstein 2008`), rather than detached object inspection (`Vorhandenheit`).',
            '**P2 (`Holistic Background Unformalizability`):** Explicit representations and beliefs only become intelligible against an unarticulated, holistic, bodily-cultural **Background** (`Taylor 1993`) that resists decomposition into finite context-free GOFAI rules (`Frame Problem`).',
            '**P3 (`Biological Sense-Making`):** Meaning originates dynamically in **autopoietic, adaptive living systems (`Thompson 2007`)** regulating viability through active environmental coupling (`operational closure + sense-making`), not detached syntactic lookup.',
          ],
          bridgeRule:
            'Any cognitive architecture that treats context-free internal symbol manipulation as foundational presupposes—yet fails to capture—engaged Background know-how and living sense-making.',
          conclusion:
            '**Classical Cartesian Cognitivism (`RTM/GOFAI`) misconstrues human cognition**; cognitive science must reconceptualize mind as **embodied, situated, and enactive**.',
          classicObjection:
            '**Classical & Moderate Computationalists (`Wheeler 2005` / `Fodor`):** While absorbed hammering or bacterial taxis needs zero Mentalese, **higher-order offline planning, language, and scientific abstraction** require compositional internal representations (`pushing toward Wheeler’s moderate Heideggerianism rather than Dreyfus’s pure anti-representationalism`).',
          counterReply:
            '**Enactivists (`Thompson 2007`) & Taylor (`1993`)** reply that even scientific abstraction and mathematical reflection remain **anchored in bodily habits, shared linguistic practices, and living sense-making**—never returning to disembodied Cartesian internalism!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Syntactic Engine vs. Semantic Engine (RTM)',
          tradition: 'Classical Cognitivism / Philosophy of Mind (Heil 2013; Searle 1980)',
          literalMeaning: 'Shape-driven rule processor mimicking meaning-driven reasoning',
          technicalMeaning:
            'In **RTM (`Fodor / Heil Ch. 7`)**, minds act as **syntactic engines** transforming physical Mentalese symbol shapes purely via formal rules in ways that preserve external truth (`mimicking semantic engines`); **Searle (`1980`)** denies syntax suffices for genuine semantics.',
          contrastTerm: 'Intrinsic Intentionality / Biological Naturalism',
          sourceAnchor: 'John Heil (2013), Ch. 7; John R. Searle (1980)',
        },
        {
          term: 'The Symbol Grounding Problem',
          tradition: 'Philosophy of AI & Cognitive Science (Harnad 1990)',
          literalMeaning: 'Tethering arbitrary symbols to non-symbolic sensory experience',
          technicalMeaning:
            'The challenge of making the meanings of formal symbols **intrinsic** (`rather than parasitic on outside interpreters or circular symbol-only dictionaries`) via bottom-up **iconic** projections and **connectionist categorical** invariants.',
          contrastTerm: 'Purely Symbolic / Amodal Dictionary Loop',
          sourceAnchor: 'Stevan Harnad (1990), Physica D 42: 335–346',
        },
        {
          term: 'Zuhandenheit vs. Vorhandenheit (Background)',
          tradition: 'Heideggerian Cognitive Science (Wheeler & Kiverstein 2008; Taylor 1993)',
          literalMeaning: 'Ready-to-hand smooth use vs. present-at-hand detached inspection',
          technicalMeaning:
            '**Ready-to-hand (`Zuhandenheit`)** designates transparent absorbed skill (`using a hammer seamlessly within Taylor’s holistic Background`); **Present-at-hand (`Vorhandenheit`)** marks detached theoretical contemplation arising after equipment breakdown.',
          contrastTerm: 'Cartesian Mediational Epistemology',
          sourceAnchor: 'Wheeler & Kiverstein (2008), Ch. 1; Charles Taylor (1993)',
        },
        {
          term: 'Autopoiesis & Enactive Sense-Making',
          tradition: 'Enactive Cognitive Science (Evan Thompson 2007)',
          literalMeaning: 'Self-producing living organization enacting significance',
          technicalMeaning:
            '**Autopoiesis** is a self-producing biochemical network maintaining its own boundary via **operational closure** (`while open thermodynamically`); paired with **adaptivity**, it generates **sense-making**—grounding **Life–Mind Continuity**.',
          contrastTerm: 'Disembodied Functionalism / Software Mind',
          sourceAnchor: 'Evan Thompson (2007), Mind in Life, Chs. 2–3',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: ARCHITECTURE & PARADIGMS OF HUMAN COGNITION: EMBODIMENT & DST
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Architecture & Paradigms of Human Cognition: Embodiment & DST',
      whatThisUnitCovers:
        'Explores second-generation cognitive architectures centered on **Grounded Cognition & Embodied Representation (`Barsalou 2008`; `Prinz & Barsalou 2000`)** and **Dynamical Systems Theory (`Keijzer 2002`; `Clark 2014 Ch. 7`; `Smith & Thelen 2003`)**.',
      simpleIntro:
        'Think about how a child learns to walk or how you recall the smell of fresh rain—you do not just read dry text files in your head; you re-live sensations and move in rhythm with gravity and ground. This unit explores two major alternatives to the computer metaphor. Grounded cognition argues that concepts use the brain’s actual sensory and movement systems. Dynamical Systems Theory (DST) models mind, body, and world as continuously coupled loops—like two dancers adjusting to each other in real time—challenging whether we even need internal symbols for every smart action.',
      readingGuides: [
        {
          citation: 'Barsalou, L. W. (2008) — Grounded Cognition (Part 1: Perceptual Simulation)',
          simpleTakeaway:
            'When someone mentions a juicy lemon, your mouth may water slightly because your brain partially replays real tasting and seeing experiences rather than looking up an abstract word definition. Barsalou shows that thought is built from modal simulations—mini sensory, motor, and emotional replays.',
          deepInsight:
            'Barsalou reviews behavioral and neuroimaging evidence against amodal symbol systems, detailing how Perceptual Symbol Systems (PSS) capture, store, and re-enact multimodal brain states across perception, memory, and conceptual reasoning.',
        },
        {
          citation: 'Barsalou, L. W. (2008) — Grounded Cognition (p. 645 / Social & Abstract Grounding)',
          simpleTakeaway:
            'Even abstract ideas like justice or pride are not floating in pure thin air. In the concluding section of his landmark review, Barsalou highlights how bodily postures, social situations, and real-world environments anchor even our most complex concepts and future research in cognitive science.',
          deepInsight:
            'Barsalou addresses the standard objection from abstract concepts by showing how situated simulations, introspective states, and social-situational frames ground non-concrete categories without reverting to classical amodal transduction.',
        },
        {
          citation: 'Keijzer, F. (2002) — Representation in Dynamical and Embodied Cognition',
          simpleTakeaway:
            'If a thermostat keeps a room warm without picturing temperature in its head, how much of human behavior happens without inner pictures or symbols? Keijzer carefully sorts out when we really need the idea of mental representation and when smooth body-world loops explain behavior better.',
          deepInsight:
            'Keijzer critiques the inflation of representation across embodied cognitive science, distinguishing genuine inner stand-ins from mere causal covariation and proposing a scale-sensitive dynamical account of sensorimotor coordination.',
        },
        {
          citation: 'Prinz, J., & Barsalou, L. (2000) — Steering a Course for Embodied Representation',
          simpleTakeaway:
            'Some thinkers say we should throw out the idea of mental representation altogether, while traditionalists say representations must be abstract code. Prinz and Barsalou take a middle road: representations do exist, but they are deeply rooted in bodily perception and action rather than cold computer symbols.',
          deepInsight:
            'Responding to radical anti-representationalist dynamical models, Prinz and Barsalou defend a middle-way embodied representationalism in which tracking, perceptual simulation, and situated action work together without disembodied symbolic modules.',
        },
        {
          citation: 'Clark, A. (2014) — Mindware (Ch. 7: Dynamics)',
          simpleTakeaway:
            'James Watt’s steam-engine governor regulates speed smoothly through spinning weights and steam feedback—no computer chip required. Clark uses this famous machine to show how Dynamical Systems Theory views thinking as continuous, coupled change across brain, body, and environment.',
          deepInsight:
            'Clark evaluates van Gelder’s dynamical hypothesis against computationalism, analyzing whether continuous coupled differential systems eliminate representation or merely shift explanatory focus onto representation-hungry tasks.',
        },
        {
          citation: 'Smith, L. B., & Thelen, E. (2003) — Development as a Dynamic System',
          simpleTakeaway:
            'Why do babies keep reaching to an old hiding spot for a toy even after watching you move it to a new spot? Smith and Thelen show this is not because babies lack a concept of object permanence, but because reaching habits, posture, memory, and sight dynamically pull their hands together in real time.',
          deepInsight:
            'Using the infant A-not-B error as a model system, Smith and Thelen replace innate cognitive modules with multi-causal dynamical field equations where motor history, visual input, and bodily state co-construct developmental change.',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Barsalou (2008) & Prinz & Barsalou (2000): Grounded Cognition & Modal Perceptual Symbols',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *"Grounded Cognition"* (`Annual Review of Psychology`, 2008) and *"Steering a Course for Embodied Representation"* (`Prinz & Barsalou 2000`), **Lawrence Barsalou** and **Jesse Prinz** replace Classical Cognitivism’s **amodal arbitrary symbols** (`abstract computer-like feature lists divorced from brain sensory areas`) with **Perceptual Symbol Systems (`PSS`)**: concepts are **simulators** stored across brain association zones that **reactivate modal sensorimotor, bodily, and introspective simulations** during thought, memory, and language comprehension.',
          layer2_whyItMattersAndAnalogy:
            'Think quickly: *"Does a blender make noise?"* vs. *"Is a cranberry tart?"* Under Classical GOFAI, your mind scans neutral abstract encyclopedia words (`BLENDER: [LOUD, KITCHEN]`) at uniform speed regardless of modality! Yet **Barsalou’s experiments (`2008`)** reveal an unmistakable **Modality-Switching Cost**: answering an *auditory* property (`"loud"`) slows slightly right after answering a *visual* or *taste* question (`"tart"`), because your brain is literally **re-enacting auditory cortex vs. gustatory cortex simulations**! Similarly, understanding the sentence *"Andy gave you the pizza"* makes pushing a button *toward* your body faster (`Action–Sentence Compatibility Effect`)! Crucially, **Prinz & Barsalou (2000)** steer a **middle course**: refusing *disembodied amodal symbols* on the left while refusing *extreme anti-representationalism* (`claiming zero internal mental representations exist`) on the right—defending **embodied modal representations** capable of productivity and abstract thought!',
          layer3_deepMechanism:
            'Trace **Barsalou’s (`2008`) and Prinz & Barsalou’s (`2000`) cognitive architecture**:\n**(1) Why "Grounded Cognition" (`Barsalou 2008`) Over Narrow "Embodied Cognition":** Cognition isn’t grounded *only* in limbs/posture; it spans **modal simulations** (`perceptual, motor, introspective states`), **bodily states** (`posture, facial feedback`), and **situated action / physical-social environments**.\n**(2) Two-Phase Perceptual Symbol System (`PSS`):**\n- *Storage Phase:* Experiencing `CAR` activates visual, auditory, motor, and emotional brain areas; higher **conjunctive association neurons** capture coherent multi-modal patterns.\n- *Simulation Phase:* Thinking about `CAR` later reactivates partial **sensorimotor patterns** (`simulators` generating dynamic `simulations` tailored to current situations—e.g. driving vs. fixing tires!).\n**(3) Steering a Middle Course (`Prinz & Barsalou 2000`):** Answers classical critiques (`Fodor/Pylyshyn`) that modal simulations are *"mere rigid photographs"* incapable of abstraction: **schematic, selective, combinatorial simulations** support **type–token distinction, negation, abstract concepts (`grounded via introspective emotional/event simulations like "truth" or "anger"`), and productivity** without reverting to amodal Mentalese!',
          layer4_dialecticalObjections:
            '**Amodal Defenders (`Machery 2007`, `Mahon & Caramazza 2008`)** object powerfully: *Wait—couldn’t motor/sensory cortex illumination during reading simply be downstream **spreading activation (`"epiphenomenal accompaniment"`)** occurring AFTER an abstract amodal core concept already did the real semantic work?!* **Barsalou (2008)** counters using **lesion/TMS causal disruption studies** (`transcranial magnetic stimulation over hand vs. leg motor areas selectively slows corresponding action-verb processing!`), showing modal simulation plays a **constitutive**, not merely decorative, role!',
          layer5_expertFrontierAndTrap:
            '**#1 Conceptual Trap (`Mental Imagery ≠ Perceptual Symbols!`):** NEVER equate **Barsalou’s modal simulation (`2008`)** with *conscious vivid daydreaming*! Perceptual symbols are predominantly **unconscious, schematic, partial neural re-enactments** across sensory-motor systems, NOT full voluntary conscious mental pictures!',
          primarySource: 'Lawrence W. Barsalou (2008), Annual Review of Psychology 59: 617–645; Prinz & Barsalou (2000), "Steering a course for embodied representation"',
          recallAnchor: '**Barsalou (2008) & Prinz/Barsalou (2000):** Reject **amodal symbols** (`not anti-representation altogether!`) in favor of **modal sensorimotor simulations (`PSS`)**, **bodily states**, and **situated action**.',
        },
        {
          id: 'u2_c2',
          name: 'Dynamical Systems Theory (DST), Watt Governors & Representation Debates (Clark 2014 Ch. 7; Keijzer 2002)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *Mindware* Ch. 7 (`"Dynamics"`, 2014) and *"Representation in Dynamical and Embodied Cognition"* (`2002`), **Andy Clark** and **Fred Keijzer** examine **Dynamical Systems Theory (`DST`)**: replacing static digital symbol-crunching (`"clockware"`) with **coupled differential equations** tracking continuous, real-time reciprocal trajectories (`state spaces, attractors`) spanning **brain, body, and environment (`Continuous Reciprocal Causation`)**, sparking intense debate over whether **mental representation** disappears entirely or gets radically transformed.',
          layer2_whyItMattersAndAnalogy:
            'Compare two ways to keep a steam engine spinning at constant speed (**Tim van Gelder’s celebrated Watt Centrifugal Governor**, **Clark 2014 Ch. 7**):\n- **The Computational Designer:** Installs a sensor measuring RPM → feeds binary number into a CPU → computes `IF RPM > Target THEN reduce valve` → outputs command (`sequential, discrete, internally representational`).\n- **James Watt’s Genius (`1788`):** Bolts two weighted metal arms straight onto the vertical spindle linked mechanically to the throttle valve! Faster steam swings arms outward via centrifugal force, directly throttling down steam; slower steam drops arms, opening throttle! Zero measurements, zero symbolic encoding, zero internal CPU steps—**arm angle and engine speed co-evolve continuously (`Continuous Reciprocal Causation`)**! **Keijzer (2002)** presses the deeper conceptual consequence: trying to force old **static `"end-station"` representation labels** onto such coupled sensorimotor loops breeds massive conceptual confusion!',
          layer3_deepMechanism:
            'Master **Clark’s (`2014 Ch. 7`) and Keijzer’s (`2002`) dynamical architecture & debate**:\n**(1) Core Vocabulary of DST (`Clark 2014 Ch. 7`):**\n- **State Space & Trajectory:** Geometric space of all possible quantitative system values (`angles, velocities, activations`) evolving smoothly over time (`dx/dt = f(x)`).\n- **Attractors & Coupled Systems:** Stable states/cycles a system settles into naturally, where **brain, body, and world form one coupled system** via **Continuous Reciprocal Causation (`CRC`)** (`each simultaneously drives and responds to the others`).\n**(2) Keijzer’s (`2002`) Critique of Representational Reconciliation:** Many moderate researchers claim DST easily reconciles with traditional representations. **Keijzer** disagrees sharply: **traditional representation** assumes static internal codes acting as passive **sensory end-stations / action start-points**, whereas **embodied dynamical systems** run on temporally extended sensorimotor couplings! Keeping the same word `"representation"` obscures a deep **paradigm shift** (`requiring new non-representational dynamical terminology`!).\n**(3) Clark’s (`2014 Ch. 7`) Representation-Hungry Boundary:** While applauding DST for fast online walking, catching, and governors, **Clark** defends **action-oriented / minimal representations** (`closer to Prinz & Barsalou`) whenever tasks become **"representation-hungry"**—reasoning about **absent, counterfactual, distal, or abstract items** (`e.g. planning tomorrow’s lecture when nothing relevant is physically present to couple with!`).',
          layer4_dialecticalObjections:
            '**Radical Dynamicists (`van Gelder`, `Chemero`, `Keijzer 2002`)** retort that even *"representation-hungry"* memory or planning might reflect **higher-order dynamical attractors and bodily/cultural scaffolding (`external notes, speech`)** rather than internal code-words; conversely, **Classicists (`Fodor`)** dismiss Watt governors as *mere non-cognitive control engineering*, claiming true cognition begins precisely where representation-hungry decoupling starts!',
          layer5_expertFrontierAndTrap:
            '**#1 DST Trap (`Mere Causal Dependence vs. CRC`):** Notice the difference between **simple feed-forward causation** (`Input → Process → Output`) and **Continuous Reciprocal Causation (`CRC`, Clark 2014 Ch. 7)**: in CRC, component `A` (`body/spindle`) continuously modulates `B` (`steam/world`) *at the exact same moment* `B` reshapes `A`, rendering rigid internal input–output stages obsolete!',
          primarySource: 'Andy Clark (2014), Mindware, Ch. 7 ("Dynamics"); Fred Keijzer (2002), Cognitive Systems Research 3(3): 275–288',
          recallAnchor: '**Clark (2014 Ch. 7) & Keijzer (2002):** **DST (`Watt Governor`, `CRC`, `Attractors`)** models continuous brain–body–world coupling; **Keijzer** urges ditching static representation talk, while **Clark** reserves representation for **representation-hungry** offline tasks.',
        },
        {
          id: 'u2_c3',
          name: 'Smith & Thelen (2003): Development as a Dynamic System & The Infant A-not-B Error',
          tier: 'Advanced',
          layer1_whatIsIt:
            'In *"Development as a Dynamic System"* (*Trends in Cognitive Sciences*, 2003), **Linda B. Smith & Esther Thelen** dismantle traditional stage-theories (`which blame infant errors on missing innate "object concepts" or pre-written genetic blueprints`) by explaining cognitive development—and specifically Piaget’s famous **A-not-B reaching error**—as **soft assembly**: emergent patterns arising from **multi-causal, real-time interactions across neural motor memory, posture, visual attention, and bodily context**.',
          layer2_whyItMattersAndAnalogy:
            'Watch a classic **8-to-10-month-old infant** in Piaget’s lab (**Smith & Thelen 2003**): You hide a shiny toy under lid **`A`** four times—the baby reaches happily to **`A`** and finds it. Now, right before the baby’s watching eyes, you hide the toy clearly under lid **`B`**! After a tiny 3-second delay, the baby stares straight at **`B`**... yet **reaches straight back into empty `A`** (**The A-not-B Error**)! Piaget declared: *"Aha! The baby lacks a stable internal **Object-Permanence Concept**!"* Wait—watch **Smith & Thelen’s astonishing embodied trick (`2003`)**: simply **tie light 100g wrist-weights** onto the baby’s arms OR **stand the baby upright** between Trials `A` and Trial `B`! **Instantly the A-not-B error VANISHES—without teaching the baby a single new concept!** Why?! Because `"object knowledge"` wasn’t a missing software module in the skull; **reaching emerged dynamically from posture, arm inertia, visual input at `B`, and motor-memory trace at `A`!**',
          layer3_deepMechanism:
            'Master **Smith & Thelen’s (`2003, pp. 343–348`) four revolutionary DST developmental claims**:\n**(1) Soft Assembly vs. Hardwired Blueprints:** Behavior is **softly assembled** on the fly from **heterogeneous cooperating components** (`muscle stiffness, arm weight, visual salience, motor memory, sitting posture`)—zero central executive programmer!\n**(2) Multi-Timescale Dynamic Field for A-not-B:**\n  - *Slow/Longer Timescale (`Motor Habit Memory`):* Repeated reaches to `A` build a strong **pre-motor directional attractor peak at `A`**.\n  - *Fast/Immediate Timescale (`Perceptual Cue`):* Hiding at `B` spikes a brief activation at `B` (`which decays rapidly during the 3-second waiting delay, letting the deeper motor-memory peak at `A` win!`)\n  - *Bodily Boundary Conditions:* Changing posture (`sit → stand`) or changing arm-weights alters proprioceptive inputs, disrupting the `A`-attractor and liberating accurate `B` reaches!\n**(3) Variability as an Engine of Change (`Not Noise!`):** Classical psychology discarded erratic infant variation as nuisance `"measurement noise"`. **Smith & Thelen** prove behavioral **instability & fluctuation** signify phase transitions where old attractors break down so new developmental skills emerge!\n**(4) Embodiment & Context-Sensitivity:** Knowledge is **inseparable from body and task dynamics**—dissolving sharp mind/body/action boundaries.',
          layer4_dialecticalObjections:
            '**Nativists & Classical Cognitive Developmentalists (`Spelke, Baillargeon`)** counter using **looking-time violation-of-expectation experiments**: even 4-month-old infants who *cannot reach yet* look longer when hidden toys magically vanish behind screens—arguing an abstract **core-knowledge representation of object permanence** exists early, while *motor inhibition failures* merely mask it during `A-not-B` reaching! **Smith & Thelen (2003)** respond that *even looking* is a dynamic embodied motor action governed by visual-attention attractors, never a pure window into disembodied concepts!',
          layer5_expertFrontierAndTrap:
            '**#1 Developmental Exam Trap (`Piaget vs. Smith & Thelen`):** NEVER answer that Smith & Thelen attribute the A-not-B error to *"immature prefrontal inhibition blocking an innate object module"* OR *"lack of Piagetian object permanence"*! Their signature DST claim is that **no independent static "object concept" needs invoking at all**: the error emerges dynamically from **coupled perception, posture, and motor-memory fields**!',
          primarySource: 'Linda B. Smith & Esther Thelen (2003), "Development as a dynamic system," Trends in Cognitive Sciences 7(8): 343–348',
          recallAnchor: '**Smith & Thelen (2003):** Development = **soft assembly** across timescales (`not genetic blueprints`); **A-not-B error** emerges from **motor memory at A + decaying cue at B + posture/arm-weight dynamics**, turning **variability into transition fuel**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Barsalou & Prinz’s Modal Simulation Argument Against Purely Amodal Symbols',
          proponent: 'Lawrence W. Barsalou & Jesse J. Prinz',
          sourceWork: 'Barsalou (2008), Annual Review of Psychology 59: 617–645; Prinz & Barsalou (2000)',
          premises: [
            '**P1 (`Amodal Prediction`):** If concepts consist strictly of arbitrary, amodal symbols divorced from sensorimotor cortices (`GOFAI/Fodor`), conceptual property verification and sentence comprehension should show **zero modality-switching costs** and **zero motor-compatibility interference**.',
            '**P2 (`Converging Behavioral & Neural Evidence`):** Empirical studies repeatedly reveal **modality-switching costs** (`auditory vs. visual verification`), **Action–Sentence Compatibility Effects (`ACE`)**, and somatotopic **motor/gustatory cortical activation** during purely conceptual/linguistic tasks (`Barsalou 2008`).',
            '**P3 (`Schematic Compositionality`):** Selective, schematic modal simulations (`simulators`) can recombine productively across novel contexts and ground abstract concepts via introspective/situational events (`Prinz & Barsalou 2000`).',
          ],
          bridgeRule:
            'Because purely amodal models lack principled explanations for systematic sensorimotor interference/facilitation while schematic modal simulations account for both empirical patterns and conceptual productivity, cognition is grounded in modal simulations.',
          conclusion:
            'Human conceptual knowledge operates via **Grounded Modal Representations (`Perceptual Symbol Systems`)**, not disembodied amodal symbol tables.',
          classicObjection:
            '**Amodal Defenders (`Mahon & Caramazza 2008`):** Motor and visual cortical activation during word comprehension is merely **downstream spreading activation (`post-semantic imagery`)** triggered *after* an amodal concept has already retrieved meaning!',
          counterReply:
            '**Barsalou (`2008`) & Prinz** cite **TMS and neurological lesion evidence** showing that disrupting or stimulating primary motor/sensory areas causally impairs or speeds conceptual and linguistic comprehension—establishing constitutive, not merely epiphenomenal, involvement.',
        },
        {
          id: 'u2_a2',
          title: 'The Dynamical Hypothesis vs. Representation-Hungry Limits',
          proponent: 'Tim van Gelder / Fred Keijzer (2002) & Andy Clark’s Dialectical Assessment (2014 Ch. 7)',
          sourceWork: 'Clark (2014), Mindware, Ch. 7 ("Dynamics"); Keijzer (2002), Cognitive Systems Research 3(3): 275–288',
          premises: [
            '**P1 (`Coupled Continuous Dynamics`):** Adaptive real-time behavior (`e.g. Watt’s centrifugal governor, infant stepping, A-not-B reaching`) arises from **continuous reciprocal causation (`CRC`)** across coupled neural, bodily, and environmental variables described by differential equations (`Clark 2014 Ch. 7`; `Smith & Thelen 2003`).',
            '**P2 (`Failure of Static Representational Fit`):** Traditional representation presupposes static internal codes sitting as detached sensory end-stations before output (`Keijzer 2002`), mischaracterizing fluid coupled sensorimotor trajectories.',
            '**P3 (`Representation-Hungry Exception`):** Conversely, abstract counterfactual thought, future planning, and absent-object reasoning (`Clark 2014 Ch. 7`) decouple from immediate physical feedback loops (`lacking continuous environmental targets to couple with`).',
          ],
          bridgeRule:
            'While online sensorimotor coordination favors non-representational dynamical explanation (`P1–P2`), offline decoupled tasks require internal stand-ins (`P3`).',
          conclusion:
            '**DST replaces GOFAI for real-time embodied coupling** (`urging new dynamical concepts over static "representations"`, **Keijzer 2002**), yet points toward **pluralistic integration (`Dynamics + Action-Oriented / Embodied Representations`)** on representation-hungry cognition (**Clark 2014 Ch. 7**; **Prinz & Barsalou 2000**).',
          classicObjection:
            '**Radical Anti-Representationalists (`Keijzer 2002` / `Chemero`):** Allowing *"embodied"* or *"action-oriented representations"* back into DST dilutes the conceptual revolution and smuggles Cartesian inner surrogates back in.',
          counterReply:
            '**Clark (`2014`) & Prinz & Barsalou (`2000`)** respond that refusing *all* internal representations leaves offline planning and abstract counterfactual thought unexplained; **action-oriented / modal representations** strip away disembodied GOFAI baggage while preserving genuine decoupling.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Perceptual Symbol Systems (Modal Simulation)',
          tradition: 'Grounded & Embodied Cognition (Barsalou 2008; Prinz & Barsalou 2000)',
          literalMeaning: 'Concepts as partial sensorimotor neural re-enactments',
          technicalMeaning:
            'Modal neural representations stored in association areas (`simulators`) that partially re-enact visual, auditory, motor, bodily, and introspective states (`simulations`) to implement conceptual thought without amodal symbols.',
          contrastTerm: 'Amodal / Arbitrary Symbolic Representation',
          sourceAnchor: 'Lawrence W. Barsalou (2008), pp. 617–645; Prinz & Barsalou (2000)',
        },
        {
          term: 'Continuous Reciprocal Causation (CRC)',
          tradition: 'Dynamical Systems Theory / Mindware (Clark 2014 Ch. 7)',
          literalMeaning: 'Simultaneous mutual co-determination across coupled parts',
          technicalMeaning:
            'Causal dynamics where brain, body, and environment continuously and simultaneously modulate each other’s trajectories (`like Watt’s governor arms and steam throttle`), resisting discrete sequential `Input → Compute → Output` stages.',
          contrastTerm: 'Sequential Sense–Think–Act Pipeline',
          sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 7',
        },
        {
          term: 'Static "End-Station" Representation vs. Behavioral Dynamics',
          tradition: 'Dynamical & Embodied Critique (Keijzer 2002)',
          literalMeaning: 'Passive internal copies vs. extended sensorimotor coupling',
          technicalMeaning:
            '**Keijzer (2002)** argues classical representation assumes passive internal world-reflections sitting between input and output, whereas dynamical cognition shifts explanation to temporally extended **sensorimotor behavioral dynamics** demanding distinct vocabulary.',
          contrastTerm: 'Moderate Representational Reconciliation',
          sourceAnchor: 'Fred Keijzer (2002), Cognitive Systems Research 3(3): 275–288',
        },
        {
          term: 'Soft Assembly & The A-not-B Error',
          tradition: 'Developmental Dynamic Systems (Smith & Thelen 2003)',
          literalMeaning: 'Emergent transient coordination across body, memory, and cue',
          technicalMeaning:
            '**Soft assembly** builds behaviors transiently from interacting bodily, neural, and environmental factors (`no rigid master program`); **A-not-B reaching errors** arise from competition between motor habit traces (`A`) and decaying visual cues (`B`), modifiable by posture or wrist-weights.',
          contrastTerm: 'Hardwired Stage / Missing Object-Permanence Module',
          sourceAnchor: 'Smith & Thelen (2003), TICS 7(8): 343–348',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: ARCHITECTURE & PARADIGMS OF HUMAN COGNITION: PDP
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Architecture & Paradigms of Human Cognition: PDP (Parallel Distributed Processing)',
      whatThisUnitCovers:
        'Analyzes **Connectionism / Parallel Distributed Processing (`PDP`)** via **Andy Clark (2014 Ch. 4, *Mindware*)** and **James L. McClelland & Axel Cleeremans (2009, *Oxford Companion to Consciousness*)**, contrasting subsymbolic distributed neural networks with Classical GOFAI across learning, graceful degradation, consciousness, and systematicity.',
      simpleIntro:
        'How do you recognize your grandmother’s face in half a second, even in dim light or from a new angle, without running through a checklist of facial measurements? This unit introduces Connectionism—also called Parallel Distributed Processing (PDP)—which models the mind after webs of interconnected neurons rather than step-by-step computer rules. Instead of storing facts in separate memory boxes, these networks store knowledge across connection strengths, letting them handle messy, incomplete clues gracefully. Yet we also ask the tough counter-question: can web-like networks explain our ability to combine ideas systematically in language and logic?',
      readingGuides: [
        {
          citation: 'Clark, A. (2014) — Mindware (Ch. 4: Connectionism)',
          simpleTakeaway:
            'Instead of one central processor following rigid instructions one line at a time, connectionist networks work like a team of simple units adjusting their links through practice. Clark explains why these webs excel at pattern matching, survive minor damage gracefully, and spark a debate over whether they replace or merely implement classical rules.',
          deepInsight:
            'Clark unpacks distributed weight-space representation, backpropagation, graceful degradation, and Fodor and Pylyshyn’s systematicity challenge, framing the crucial debate between eliminative connectionism and mere classical implementation.',
        },
        {
          citation: 'McClelland, J. L., & Cleeremans, A. (2009) — Connectionist Models',
          simpleTakeaway:
            'Why does a partial clue—like three notes of a song—instantly bring back the whole melody? McClelland and Cleeremans show how neural-style networks satisfy many soft clues at once, settling into a stable pattern that sheds light on memory, learning, and graded levels of conscious awareness.',
          deepInsight:
            'The authors detail parallel constraint satisfaction, attractor dynamics, and emergent subsymbolic representations, explaining how continuous activation settling accounts for graded consciousness and implicit-to-explicit learning transitions.',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Subsymbolic Distributed Architecture & Weight-Space Learning (Clark 2014 Ch. 4; McClelland & Cleeremans 2009)',
          tier: 'Basic',
          layer1_whatIsIt:
            '**Parallel Distributed Processing (`PDP` / Connectionism)** models cognition not as a single fast CPU shuffling discrete rules (`GOFAI`), but as **vast networks of simple, neuron-like processing units firing simultaneously (`Parallel`)** where concepts and memories reside **across shared overlapping patterns of activation (`Distributed`)** and knowledge is encoded inside **adaptable connection weights** tuned gradually by experience (**Clark 2014 Ch. 4**; **McClelland & Cleeremans 2009**).',
          layer2_whyItMattersAndAnalogy:
            'Compare finding a friend’s phone number in two systems: in a **Classical Hard Drive (`GOFAI`)**, *"Riya = 9811..."* sits at one exact memory address (`localist storage`) manipulated by an explicit `IF–THEN` rule; scratch that one address bit, and the record crashes completely! In a **Connectionist PDP Network (`McClelland & Cleeremans 2009`)**, there is **no separate Riya folder and no rulebook**: `"Riya"` is an **activation wave rippling simultaneously across thousands of simple units** (`voice, face, humor, shared context`), shaped by tiny positive (`excitatory`) and negative (`inhibitory`) synaptic **weights**! Every time you experience life, **learning algorithms (`like Backpropagation / Hebbian adaptation`)** nudge those weights subtly by fractions—extracting statistical structure from the world without anyone programming explicit rules!',
          layer3_deepMechanism:
            'Master **the structural anatomy of PDP (`Clark 2014 Ch. 4`; `McClelland & Cleeremans 2009`)**:\n**(1) Three Layer Topology:**\n- **Input Units:** Encode raw environmental/sensory features (`pixels, phonemes, traits`).\n- **Hidden Units:** Intermediate nonlinear units learning **abstract compressed feature combinations** (`internal distributed representations` — e.g. `NETtalk` mapping English letters to spoken phonemes!).\n- **Output Units:** Emit motor commands, classifications, or predicted patterns.\n**(2) Knowledge in Weights vs. Activation:** **Short-term active thought** corresponds to momentary **activation vectors** (`how strongly units fire right now`), whereas **long-term memory/knowledge** resides inside **inter-unit connection weights** (`how strongly unit i excites/inhibits unit j`).\n**(3) Mechanisms of Change (`McClelland & Cleeremans 2009`):** Unlike static hand-coded GOFAI logic, PDP places **developmental & experiential learning (`error-driven weight adjustment`)** at the very heart of cognition—matching how biological brains acquire language past-tense morphology, implicit grammar, and visual categories statistically!',
          layer4_dialecticalObjections:
            '**Classical Symbolic Critics (`Pinker & Prince`, `Fodor`)** target two weaknesses in pure feed-forward PDP nets: *(1)* **Biologically Implausible Backpropagation?** Real biological axons don’t pass exact backward error derivatives cleanly across layers (`prompting local Hebbian / predictive-coding PDP variants`); *(2)* **Catastrophic Interference:** Naive networks abruptly learning task `B` can overwrite weights storing task `A` unless protected by **complementary learning systems (`hippocampus + slow neocortex`, McClelland)**!',
          layer5_expertFrontierAndTrap:
            '**#1 Architecture Trap (`Localist vs. Distributed Nets`):** Not every neural-style graph is genuinely *distributed*! A **localist ("grandmother cell") net** dedicates one single unit per concept (`1 unit = "cat"`), whereas genuine **PDP (`Clark 2014 Ch. 4`)** uses **distributed subsymbolic patterns (`every unit participates in representing many different concepts via overlapping activation patterns`)**!',
          primarySource: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism"); McClelland & Cleeremans (2009), "Connectionist models," pp. 155–159',
          recallAnchor: '**PDP (`Clark Ch. 4`; `McClelland & Cleeremans`):** Simple parallel units + **activation vectors (`current thought`)** + **connection weights (`long-term knowledge`)** adjusted statistically through experience.',
        },
        {
          id: 'u3_c2',
          name: 'Graceful Degradation, Parallel Constraint Satisfaction & Graded Consciousness (McClelland & Cleeremans 2009; Clark 2014 Ch. 4)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'Because PDP networks distribute knowledge across weighted micro-connections firing together, they exhibit biological signatures utterly alien to brittle GOFAI (**Clark 2014 Ch. 4**; **McClelland & Cleeremans 2009**): **Graceful Degradation** under noise or damage, **Content-Addressable Pattern Completion**, **Parallel Constraint Satisfaction (`solving soft multiple clues simultaneously`)**, and a natural **graded continuum between unconscious implicit learning and stable conscious representations**.',
          layer2_whyItMattersAndAnalogy:
            'Look at an ambiguous smudged word (`C _ T` where the middle ink blot blurs between `A` and `O`) OR look at the classic **Necker Cube / Jets-and-Sharks** memory puzzle (**McClelland**): a rigid sequential computer freezes waiting for an exact ASCII character (`Syntax Error!`), whereas your brain smoothly uses **contextual echoes simultaneously (`letter shape + sentence meaning + word frequency`)** to snap instantly onto `CAT` (**Parallel Constraint Satisfaction**)! Now knock out 10% of the network’s neurons (**Graceful Degradation**): a classical computer crashes completely (`blue screen`), whereas a distributed PDP net still gets `"CAT"` mostly right—just slightly slower or fuzzier, exactly like human aging or minor stroke! Better still, **McClelland & Cleeremans (2009)** illuminate **Consciousness**: consciousness isn’t an arbitrary "on/off spotlight box"; **weak unstable activations influence behavior unconsciously (`implicit priming/learning`), while strong, coherent, sustained coalitions across layers become globally available to consciousness**!',
          layer3_deepMechanism:
            'Unpack **the four hallmark properties of PDP (`Clark 2014 Ch. 4`; `McClelland & Cleeremans 2009`)**:\n**(1) Parallel Constraint Satisfaction:** Unlike rigid binary rules (`all-or-nothing`), weighted connections encode **soft statistical constraints** (`"has wings" weakly favors "bird"`, `"lives in ocean" weakens "bird"`, `"is penguin" wins via competitive settling`).\n**(2) Content-Addressable Memory & Pattern Completion:** Given any **partial or noisy cue** (`e.g. a melody snippet or half-obscured face`), the network flows downhill into the nearest **attractor pattern**, reconstructing the complete memory without address-lookup indices.\n**(3) Graceful Degradation & Prototype Extraction:** Damage or noise reduces precision smoothly (`no catastrophic cliff`) while overlapping weights automatically compute **central prototypes** (`even if never explicitly shown the pure prototype!`).\n**(4) Consciousness & Implicit Cognition (`McClelland & Cleeremans 2009`):** Bridges **unconscious (`sub-threshold / transient weak representations driving implicit statistical sequence learning`)** and **conscious (`high-quality, stable, meta-represented coalitions supporting cognitive control & report`)** along graded representational quality!',
          layer4_dialecticalObjections:
            'Wait—philosophers of consciousness (**Chalmers**, **Block**) ask **McClelland & Cleeremans (2009)** a sharp question: *Does explaining how neural patterns achieve **high stability, strength, and global access (`Access Consciousness`)** actually solve the Hard Problem of **Phenomenal Consciousness (`why settling into a stable attractor FEELS like vivid red!`)**?* Furthermore, **Dynamicists (`Unit 2`: `Clark Ch. 7`)** note that standard static feed-forward PDP nets still snap frozen snapshots unless **recurrent time-loops** are added!',
          layer5_expertFrontierAndTrap:
            '**#1 Consciousness Trap (`McClelland & Cleeremans 2009`):** Watch out for rigid dichotomies! In PDP models of consciousness, **implicit vs. conscious** is **graded (`not an isolated separate Cartesian module`)**: even **weak, sub-threshold distributed weight changes** measurably alter behavior (`implicit learning`) long before activations gain stability and duration needed for conscious awareness!',
          primarySource: 'McClelland & Cleeremans (2009), "Connectionist models," pp. 155–159; Andy Clark (2014), Mindware, Ch. 4',
          recallAnchor: '**PDP Strengths:** **Parallel Constraint Satisfaction** (`soft statistical settling`) + **Content-Addressable Pattern Completion** + **Graceful Degradation** + **Graded Consciousness (`weak/transient implicit → strong/stable conscious`)**.',
        },
        {
          id: 'u3_c3',
          name: 'Fodor & Pylyshyn’s Systematicity Challenge & The Implementation Debate (Clark 2014 Ch. 4)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'In *Mindware* Ch. 4 (`2014`), **Andy Clark** dissects cognitive science’s fiercest clash between Classicists and Connectionists: **Jerry Fodor & Zenon Pylyshyn’s (1988) Systematicity & Compositionality Challenge**, arguing that genuine human thought possesses **combinatorial syntactic structure** (`if you can think "John loves Mary", you can systematically think "Mary loves John"`), which standard associative neural nets fail to guarantee unless they collapse into **mere hardware "implementation" of a Classical symbol machine**!',
          layer2_whyItMattersAndAnalogy:
            'Suppose you train a simple classical associative net on 1,000 sentences like *"Cats chase mice"* and *"Dogs chase cats"*, never showing it *"Mice chase lions"*. Ask **Fodor & Pylyshyn**: Any human who grasps *"A loves B"* **automatically (`systematically`)** grasps *"B loves A"*—because Language of Thought (`Unit 1`) puts reusable **discrete constituent slots (`[Subject] [Verb] [Object]`)** together like Lego bricks! Now look at a simple unstructured neural network (`where "John-loving-Mary" is just one blended smoothie vector`): **blend ingredients together, and you lose the separate `John` and `Mary` bricks (`failing Systematicity!`)**—OR if you rebuild separate structured role-slots inside the network, Classicists grin triumphantly: *"Congratulations! You just proved Connectionism isn’t a rival cognitive architecture—it’s **merely implementing our Classical symbol system (`Mere Implementation`)**!"*',
          layer3_deepMechanism:
            'Master **Clark’s (`2014 Ch. 4`) three-way map of the Systematicity Debate**:\n**(1) The Classical Argument (`Fodor & Pylyshyn`):**\n  - *Premise A:* Human cognition exhibits **Productivity, Compositionality, and Systematicity**.\n  - *Premise B:* Explaining these non-accidentally requires **combinatorially structured internal representations** (`constituent part–whole syntax`).\n  - *Dilemma:* Either PDP lacks combinatorial structure (**empirically false as a model of thought**) OR PDP builds combinatorial structure (**collapsing into mere brain-wiring implementation of Classicism**).\n**(2) Three Connectionist Responses Analyzed by Clark:**\n- **Radical / Eliminative Connectionism (`Challenging Classical Idealization`):** Argues real human reasoning is actually *less* purely systematic and far more **context-sensitive and prototype-driven** than Fodor’s idealized logic (`quasi-systematicity`!).\n- **Structured Subsymbolic Representations (`Smolensky’s Tensor Products` / Recurrent Nets):** Encodes **role–filler bindings (`[Agent: John] + [Patient: Mary]`)** right inside distributed vector geometry—achieving genuine compositional structure *without* Classical discrete token-copying (`preserving holistic distributed interference & soft similarity effects!`).\n- **Hybrid / Complementary Synthesis (`Clark`):** Real minds blend **PDP pattern-recognition/intuition** (`fast holistic constraint satisfaction`) with **external/linguistic symbolic scaffolding (`Language & public symbols`)**!',
          layer4_dialecticalObjections:
            '**Die-hard Classicists** object that **Smolensky’s Tensor Products** suffer **combinatorial explosion** (`tensor dimensionality explodes exponentially as recursive sentence nesting deepens!`) and still secretly mimic classical role-slots; **Embodied Dynamicists (`Unit 2`)** counter from the opposite direction that **both** Fodor (`Mentalese`) and pure PDP (`static vector inputs`) ignore **real-time bodily action and external linguistic tools (`notebooks, spoken language`)** that actually lend humans systematicity!',
          layer5_expertFrontierAndTrap:
            '**#1 PDP Exam Trap (`"Mere Implementation"` Dilemma):** NEVER state that *"Fodor & Pylyshyn proved neural networks cannot physically run human thought"*! Their exact famous trap is subtler: they grant neural nets can **implement** Classical minds (`just as silicon circuits implement Python`), **denying only that PDP constitutes an *autonomous non-classical cognitive-level architecture***!',
          primarySource: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism"); McClelland & Cleeremans (2009), pp. 155–159',
          recallAnchor: '**Systematicity (`Clark Ch. 4`):** **Fodor & Pylyshyn** force a dilemma (**No structure = fails Systematicity; Add structure = Mere Implementation of GOFAI**); **Smolensky (`Tensor Products`) & Hybrid/Quasi-Systematic PDP** forge a genuine third way.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'The Connectionist PDP Advantage Over Classical GOFAI',
          proponent: 'James L. McClelland, Axel Cleeremans & Andy Clark',
          sourceWork: 'McClelland & Cleeremans (2009), pp. 155–159; Clark (2014), Mindware, Ch. 4',
          premises: [
            '**P1 (`Biological & Soft-Constraint Realism`):** Real human perception, categorization, and language comprehension require simultaneously weighing **dozens of noisy, partial, competing statistical cues (`Parallel Constraint Satisfaction`)** and recovering gracefully after noise or cell loss.',
            '**P2 (`GOFAI Brittleness`):** Serial, discrete, rule-governed symbolic programs (`GOFAI`) rely on brittle localist memory addresses and explicit crisp conditions (`crashing on corrupted input or missing rules and ignoring developmental weight adaptation`).',
            '**P3 (`Distributed Subsymbolic Power`):** PDP networks store knowledge inside **weighted overlapping connections** adjusted via learning algorithms—automatically yielding **graceful degradation, content-addressable pattern completion, prototype generalization, and graded implicit-to-conscious activation**.',
          ],
          bridgeRule:
            'Architectural adequacy for biological cognition favors processing models that naturally explain soft statistical constraint satisfaction, noise tolerance, and developmental learning without ad-hoc patches.',
          conclusion:
            '**Parallel Distributed Processing (`PDP`) provides a vastly more biologically plausible and flexible foundational architecture** than rigid Classical GOFAI for pattern recognition, learning, and graded consciousness.',
          classicObjection:
            '**Classical Symbolic Theorists (`Fodor & Pylyshyn`):** Graceful degradation and statistical smoothing are useful for low-level sensory recognition, yet fail completely to explain **crisp logical deduction, variable binding, and arbitrary compositional systematicity**.',
          counterReply:
            '**Clark (`2014 Ch. 4`) & McClelland (`2009`)** emphasize **recurrent PDP models, tensor-product bindings, and language-scaffolded hybrid architectures**—arguing soft subsymbolic dynamics come *first* biologically while crisp logic emerges as a specialized cultural/linguistic skill!',
        },
        {
          id: 'u3_a2',
          title: 'Fodor & Pylyshyn’s Systematicity Challenge Against Connectionism',
          proponent: 'Jerry Fodor & Zenon Pylyshyn (critically evaluated by Clark 2014 Ch. 4)',
          sourceWork: 'Clark (2014), Mindware, Ch. 4 ("Connectionism")',
          premises: [
            '**P1 (`Systematicity of Thought`):** Cognitive capacities are intrinsically **systematic** (`anyone genuinely capable of thinking "John loves Mary" can necessarily think "Mary loves John"`).',
            '**P2 (`Combinatorial Structure Requirement`):** Non-accidental systematicity is explained solely by mental representations with **combinatorial syntax and semantics** (`distinct movable constituent parts inside whole expressions`).',
            '**P3 (`Unstructured Associationism Failure`):** Pure associative PDP nets linking unstructured atomic nodes (`blended vectors lacking explicit part–whole constituents`) fail to enforce systematic recombination across novel pairs.',
          ],
          bridgeRule:
            'If PDP fails to implement combinatorial constituency, it cannot model human thought; if PDP builds combinatorial constituency, it becomes merely a low-level **implementation** of Classical RTM.',
          conclusion:
            '**Either Connectionism is empirically inadequate as a theory of cognition, or it reduces to mere hardware implementation of Classical Cognitivism (`no true paradigm shift`)**.',
          classicObjection:
            '**Smolensky & Moderate Connectionists (`Clark 2014 Ch. 4`):** **Tensor-product distributed representations** encode compositional structure directly in continuous vector spaces *while retaining* distributed metric similarity, prototype effects, and graceful degradation absent from Classical Mentalese!',
          counterReply:
            '**Clark (`2014`)** concludes that **structured/recurrent PDP** successfully escapes the *"mere implementation"* trap—because vector-space compositionality displays distinctively **subsymbolic causal properties (`context-sensitivity & similarity clustering`)** invisible at the Classical level!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Parallel Distributed Processing (PDP)',
          tradition: 'Connectionist Cognitive Science (McClelland & Cleeremans 2009; Clark 2014 Ch. 4)',
          literalMeaning: 'Simultaneous computation across overlapping neural weights',
          technicalMeaning:
            'Cognitive architecture modeling intelligence via **networks of simple interconnected units**, where current states are **distributed activation patterns** and long-term knowledge lives in **adaptable connection weights** tuned by learning.',
          contrastTerm: 'Serial Rule-Governed GOFAI / Localist Symbolism',
          sourceAnchor: 'McClelland & Cleeremans (2009), pp. 155–159; Clark (2014), Ch. 4',
        },
        {
          term: 'Graceful Degradation & Content-Addressable Memory',
          tradition: 'Connectionist Architecture (Clark 2014 Ch. 4)',
          literalMeaning: 'Smooth performance drop under damage & cue-based recall',
          technicalMeaning:
            'Because distributed representations overlap across many weights, **unit loss degrades output gradually** (`not catastrophically`) and **partial/noisy cues restore whole patterns** directly by similarity.',
          contrastTerm: 'Brittle Address-Indexed Storage',
          sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4',
        },
        {
          term: 'Parallel Constraint Satisfaction',
          tradition: 'Connectionist Modeling of Cognition & Consciousness (McClelland & Cleeremans 2009)',
          literalMeaning: 'Settling into coherent patterns by weighing many soft clues together',
          technicalMeaning:
            'Interactive updating across excitatory/inhibitory connections allowing multiple competing contextual constraints to converge rapidly onto a best-fitting global interpretation (`e.g. disambiguating blurred letters or sustaining stable conscious coalitions`).',
          contrastTerm: 'Rigid Sequential Binary Branching',
          sourceAnchor: 'McClelland & Cleeremans (2009), pp. 155–159',
        },
        {
          term: 'Systematicity & Mere-Implementation Thesis',
          tradition: 'Classicism vs. Connectionism Debate (Fodor & Pylyshyn via Clark 2014 Ch. 4)',
          literalMeaning: 'Recombinable thought capacities vs. neural hardware substrate',
          technicalMeaning:
            '**Systematicity** denotes the linked capacity to entertain structural permutations (`"aRb ↔ bRa"`); **Mere Implementation** claims PDP merely wires Classical symbolic architectures at a sub-cognitive biological level (`challenged by Smolensky’s Tensor Products`).',
          contrastTerm: 'Subsymbolic Tensor-Product Compositionality',
          sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: CONCRETE CASES IN HUMAN COGNITION
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Concrete Cases in Human Cognition',
      whatThisUnitCovers:
        'Tests second-generation embodied, dynamical, and social architectures across four empirical-philosophical domains: **Cognitive Penetration in Visual Perception (`Vetter & Newen 2014`)**, **Intersubjectivity (`Ratcliffe 2008`)**, **Mirror Neurons & Language (`Arbib & Rizzolatti 1997`; `Gallese 2008`)**, and **Social-Cultural Origins (`Seyfarth & Cheney 2018`; `Tomasello 1999`)**.',
      simpleIntro:
        'Our abstract theories of the mind only matter if they illuminate how real humans perceive, feel, and talk together. In this final unit, we put cognitivism, embodiment, and neural networks to the test across three vivid areas of human life. Can what you believe or expect literally change what your eyes see? How do we understand another person’s feelings directly—through brain mirroring or shared lived experience? And how did human language and culture grow into a cumulative snowball that lets each generation stand on the shoulders of the last?',
      readingGuides: [
        {
          citation: 'Vetter, P., & Newen, A. (2014) — Cognitive Penetration in Visual Perception',
          simpleTakeaway:
            'If you are afraid of snakes, a curled garden hose at dusk might briefly look like a snake before you even think about it. Vetter and Newen examine whether beliefs, moods, and expectations genuinely reach down to reshape early visual seeing, or only influence how we interpret what we see afterward.',
          deepInsight:
            'Vetter and Newen distinguish genuine cognitive penetration of early perceptual processing from post-perceptual judgment or attentional shifts, integrating top-down predictive feedback loops with neurophysiological evidence.',
        },
        {
          citation: 'Ratcliffe, M. (2008) — Phenomenology, Neuroscience, and Intersubjectivity',
          simpleTakeaway:
            'When you see a friend wince in pain, you do not have to run a logical deduction to guess she hurts—you perceive her distress right in her expression and posture. Ratcliffe brings philosophy and brain science together to show how understanding others begins in direct, embodied connection rather than detached mindreading.',
          deepInsight:
            'Ratcliffe challenges standard Theory-Theory and Simulation-Theory models of social cognition, drawing on phenomenological empathy and neuroscientific resonance to argue that primary intersubjectivity is perceptual and world-embedded.',
        },
        {
          citation: 'Arbib, M. A., & Rizzolatti, G. (1997) — Language Within Grasp',
          simpleTakeaway:
            'Why do people talk with their hands? Arbib and Rizzolatti suggest human speech evolved out of hand-and-grasping brain circuits. Neurons that fire both when you grab an object and when you watch someone else grab it created a shared action code that later scaled up into gestures and spoken language.',
          deepInsight:
            'The authors propose the Mirror System Hypothesis: Broca’s area evolved as an exaptation of primate premotor area F5’s hand-grasping mirror system, linking manual action recognition to protosign and compositional speech.',
        },
        {
          citation: 'Gallese, V. (2008) — Mirror Neurons and the Social Nature of Language',
          simpleTakeaway:
            'When you hear the word kick, your brain’s foot-movement areas quietly light up as if simulating the kick. Gallese argues that language is not an abstract code detached from the body; shared mirror mechanisms let speakers and listeners physically resonate with the same actions and meanings.',
          deepInsight:
            'Gallese advances embodied simulation theory in linguistics, showing how motor-somatosensory mirror circuits ground action semantics, syntax-motor parallels, and intersubjective attunement prior to explicit propositional inference.',
        },
        {
          citation: 'Seyfarth, R. M., & Cheney, D. L. (2018) — The Social Origins of Language',
          simpleTakeaway:
            'Wild baboons have rich social lives—tracking friendships, ranks, and alliances—even without words. Seyfarth and Cheney argue that before our ancestors ever spoke a sentence, primate social brains already organized complex mental thoughts about who did what to whom, giving language its evolutionary launchpad.',
          deepInsight:
            'Drawing on primate vocal communication and social cognition, Seyfarth and Cheney argue that structured social knowledge—tracking hierarchical triadic relationships—provided the pre-linguistic representational scaffolding for recursive syntax.',
        },
        {
          citation: 'Tomasello, M. (1999) — The Cultural Origins of Human Cognition (Ch. 8)',
          simpleTakeaway:
            'No single human could invent a smartphone or even a stone axe from scratch in one lifetime, yet children inherit centuries of accumulated know-how through shared attention and imitation. Tomasello calls this the cultural ratchet effect—the uniquely human superpower that turns small inventions into lasting collective wisdom.',
          deepInsight:
            'Tomasello synthesizes biological adaptation for shared intentionality with ontogenetic cultural learning, explaining how cumulative cultural evolution (the ratchet effect) transforms modest primate cognition into uniquely human symbolic thinking.',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Vetter & Newen (2014): Cognitive Penetration in Visual Perception & Predictive Cascades',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *"Varieties of Cognitive Penetration in Visual Perception"* (*Consciousness and Cognition* 27: 62–75, 2014), **Petra Vetter & Albert Newen** challenge strict **Fodorian Cognitive Impenetrability (`Informational Encapsulation`)** by marshaling neuroanatomical and psychophysical evidence that **top-down cognitive expectations, concepts, and contextual knowledge modulate early visual processing (`even down to primary visual cortex V1`)**—while proposing a **partially independent multi-level processing cascade** (`aligned with Predictive Coding`) so perception doesn’t simply dissolve into wishful thinking!',
          layer2_whyItMattersAndAnalogy:
            'In Classical Modularity (`Jerry Fodor`), visual perception resembles a sealed armored submarine (`bottom-up only`): photons hit the eye → early V1 extracts edges → V4 extracts color → ONLY at the very end do your high-level beliefs (`"that’s a banana"`) inspect the finished photo! Thus, no matter how firmly you know **Müller-Lyer lines** are equal, your beliefs never alter what your eyes see. Wait—now look at **Vetter & Newen’s neuroscientific reality (`2014`)**: anatomically, **feedback fibers descending from higher cortical areas back down to V1 outnumber bottom-up feed-forward connections**! When subjects view grayscale images of **bananas**, top-down learned color knowledge (`"bananas are yellow"`) subtly shifts perceived hue toward faint yellow—and cross-modal/contextual expectations measurably alter **early V1 firing** within milliseconds! Rather than erasing the Perception/Cognition boundary entirely, **Vetter & Newen** map perception as a **structured cascade** admitting top-down predictive constraints.',
          layer3_deepMechanism:
            'Master **Vetter & Newen’s (`2014, pp. 62–75`) three analytical distinctions**:\n**(1) Defining Cognitive Penetration vs. Confounds:** Genuine **Cognitive Penetration** occurs when higher cognitive states (`beliefs, expectations, concepts, semantic context`) **directly alter early perceptual processing or visual experience**—*distinct from* merely shifting **overt spatial eye gaze/attention** (`looking somewhere else`) OR changing **post-perceptual cognitive judgment** (`still seeing grey while deciding to call it yellow`).\n**(2) Converging Empirical & Neural Evidence:**\n- *Structural Anatomy:* Massive **reciprocal top-down feedback loops** spanning prefrontal/temporal/parietal cortex directly back into V4, V2, and **V1**.\n- *Temporal & Functional Dynamics:* Rapid top-down contextual modulation (`expecting objects/scenes`) altering early V1 decoding (`consistent with **Bayesian Predictive Coding**: top-down predictions meet bottom-up error signals continuously`).\n**(3) Multi-Level Cascade Architecture:** Instead of a binary *"100% isolated Fodorian wall vs. total collapse into belief"*, **Vetter & Newen** model **partially independent processing levels** in a bidirectional **cascade**—explaining why *some* illusions (`Müller-Lyer`) resist beliefs (`strong low-level geometric priors`) while *other* ambiguous/degraded stimuli exhibit genuine cognitive penetration!',
          layer4_dialecticalObjections:
            '**Strict Modularists (`Pylyshyn`, `Firestone & Scholl`)** raise fierce methodological objections: *(1)* **Attention & Judgment Confounds:** Any apparent `"yellow banana"` effect might arise either from **feature-based internal attention** (`amplifying faint yellow-channel noise prior to perception`) OR **memory/response bias** at report time! *(2)* **Epistemic Circularity Threat:** If beliefs literally paint what we *see*, doesn’t empirical observation lose objectivity (`"seeing whatever we already believe"`)? **Vetter & Newen (2014)** reply that **bottom-up sensory prediction errors** in predictive cascades strongly constrain top-down priors whenever reality contradicts expectations!',
          layer5_expertFrontierAndTrap:
            '**#1 Penetration Trap (`Collapse vs. Cascade`):** NEVER claim *"Vetter & Newen (2014) prove there is NO distinction whatsoever between Perception and Cognition"*! Their explicit positive proposal is a **nuanced cascade of partially independent processing levels** that accommodates documented early visual feedback (`e.g. V1 modulation`) without collapsing perception wholly into belief!',
          primarySource: 'Petra Vetter & Albert Newen (2014), "Varieties of cognitive penetration in visual perception," Consciousness and Cognition 27: 62–75',
          recallAnchor: '**Vetter & Newen (2014):** Refutes strict **Fodorian impenetrability** via **early top-down V1 feedback & predictive coding**, defending a **partially independent multi-level cascade** (`distinct from overt attention & post-judgment bias`).',
        },
        {
          id: 'u4_c2',
          name: 'Intersubjectivity, Embodied Simulation & Mirror-Neuron Language Origins (Ratcliffe 2008; Arbib & Rizzolatti 1997; Gallese 2008)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'Uniting **Phenomenology** and **Social Neuroscience**, **Matthew Ratcliffe (2008)** dismantles detached **"Theory-Theory (`TT`) / Simulation-Theory (`ST`)"** accounts of other minds in favor of **direct embodied, second-personal perceptual intersubjectivity**—while **Arbib & Rizzolatti (1997)** and **Vittorio Gallese (2008)** discover its motor-neural backbone in **Area F5 / Broca’s Mirror Neurons**, proposing that human **language evolved out of manual action parity (`Language Within Grasp`)** and remains grounded in **Embodied Simulation (`Neural Exploitation Hypothesis`)**!',
          layer2_whyItMattersAndAnalogy:
            'Watch two contrasting portraits of understanding your smiling or angry friend (**Ratcliffe 2008**):\n- **Standard Mindreading (`Theory-Theory` / `Simulation-Theory`):** Treats minds as locked behind neutral opaque skin—forcing you to play detective (`inferring hidden beliefs via folk-psychology axioms`, **TT**) OR run a private inner pretend-routine inside your skull (`"what would I feel if my mouth bent upward?"`, **ST**).\n- **Phenomenological Intersubjectivity (`Ratcliffe 2008`, drawing on Husserl, Heidegger, Merleau-Ponty, Scheler):** Nonsense! Just as you don’t infer *"hidden pain"* behind crying—**you directly perceive anger in a clenched jaw and joy in an open smile** inside a shared **lived bodily world (`Leib`)**! Now jump straight into **Parma’s neurophysiology lab (`Arbib & Rizzolatti 1997`; `Gallese 2008`)**: electrodes inside macaque ventral premotor **Area F5** fire both when the monkey **grasps a peanut** AND when the monkey merely **watches someone else grasp a peanut** (**Mirror Neurons**)! Because Area F5 is evolutionary homologue to human **Broca’s speech area**, language began **"within grasp"**—using shared motor-recognition parity (`sending = receiving`) to build communication from hand gestures to speech, while **Gallese (2008)** shows hearing *"grasp"* or *"kick"* literally activates covert **Embodied Simulation** in premotor cortex!',
          layer3_deepMechanism:
            'Trace all three Unit 4 intersubjectivity & mirror-system pillars cleanly:\n**(1) Ratcliffe (2008 — *Phenomenology, Neuroscience, and Intersubjectivity*):**\n- Critiques **TT and ST** for sharing a **Cartesian assumption** (`other minds are hidden inner entities inferred behind meaningless physical bodies`).\n- Shows phenomenological structures (`Heidegger’s Mitsein / being-with, Merleau-Ponty’s intercorporeality, second-person affective interaction`) clarify *what* social neuroscience experiments actually measure—preventing reductive conflation of sub-personal mirror spikes with full interpersonal rapport!\n**(2) Arbib & Rizzolatti (1997 — *Language Within Grasp*):**\n- Macaque **Area F5 mirror neurons** match **action execution** directly to **action observation (`parity requirement`: sender and receiver share motor meaning)**.\n- Because **macaque F5 = homologue of human Broca’s area (`BA 44/45`)**, **The Mirror System Hypothesis** proposes human spoken language evolved exaptively from **manual/orofacial gesture-recognition** (`pantomime → protosign → protospeech`), NOT from rigid primate vocal cries!\n**(3) Gallese (2008 — *Mirror Neurons & The Social Nature of Language*):**\n- **Embodied Simulation & Intentional Attunement:** Automatic sub-personal resonance across mirror circuits constructs a shared **"we-centric space"** (`bridging self and other prior to explicit TT inference`).\n- **Neural Exploitation Hypothesis:** Evolution co-opted ancient sensorimotor circuits for hand–mouth goal tracking to ground **linguistic syntax & semantic comprehension** (`hearing action verbs evokes somatotopic motor simulation` — linking directly to **Barsalou 2008**!).',
          layer4_dialecticalObjections:
            '**Critics (`Greg Hickok`, `Pierre Jacob`, plus Ratcliffe’s own phenomenological caution!)** challenge sweeping mirror-neuron claims: *(1)* **Action Goal vs. Full Mental State:** Mirror neurons fire for simple transitive grasping (`"reaching for cup"`), yet how do motor circuits distinguish identical physical reaches driven by **ironic joking vs. angry theft** (`context-rich propositional intentions`)? *(2)* **Phenomenological Anti-Reductionism (`Ratcliffe 2008`):** Mirror firing alone doesn’t capture *second-personal ethical recognition of the Other as an autonomous subject* (`avoiding naive "mirror neuron = empathy" reductionism`)!',
          layer5_expertFrontierAndTrap:
            '**#1 Evolution-of-Language Trap (`Arbib & Rizzolatti 1997`):** NEVER state that *"human speech evolved directly from monkey alarm calls!"* **Arbib & Rizzolatti (`1997`)** emphasize precisely the **opposite**: primate vocalizations are largely rigid/limbic (`hard to modulate`), whereas **macaque F5 (`manual grasping` — homologue to Broca’s speech area)** supplied the flexible **gestural-action parity scaffold** from which language emerged!',
          primarySource: 'Matthew Ratcliffe (2008), pp. 329–345; Michael Arbib & Giacomo Rizzolatti (1997), TINS 20(5): 188–194; Vittorio Gallese (2008), "Mirror neurons and the social nature of language"',
          recallAnchor: '**Ratcliffe + Mirror Systems:** **Ratcliffe (`2008`)** rejects detached **TT/ST** for **direct embodied intersubjectivity**; **Arbib & Rizzolatti (`1997`)** trace language to **F5/Broca’s manual mirror parity**; **Gallese (`2008`)** grounds action semantics in **Embodied Simulation (`Neural Exploitation`)**.',
        },
        {
          id: 'u4_c3',
          name: 'Social Origins & Cumulative Cultural Ratchet Evolution (Seyfarth & Cheney 2018; Tomasello 1999)',
          tier: 'Expert',
          layer1_whatIsIt:
            'Closing **DSE 16**, **Robert Seyfarth & Dorothy Cheney (2018)** and **Michael Tomasello (1999)** anchor human language and unique cognition in **evolutionary sociality and culture**: **Seyfarth & Cheney’s** primate fieldwork proves **discrete, combinatorial, rule-governed *social cognition* preceded speech** (`providing pre-linguistic syntactic structure`), while **Tomasello’s** three-timescale framework (**phylogenetic, cultural-historical, ontogenetic**) explains how a single biological adaptation—**understanding conspecifics as intentional agents**—ignites **joint attention, imitative learning, and the cumulative Cultural Ratchet Effect**.',
          layer2_whyItMattersAndAnalogy:
            'Listen inside a wild **Botswana baboon troop (`Seyfarth & Cheney 2018`)**: A dominant matriline female grunts threateningly at a subordinate female—nothing strange. Now researchers play hidden speakers flipping the script: **a *low-ranking* female’s threat-grunt paired with a *high-ranking* female’s submissive scream**! Instantly, every baboon freezes and stares intently! Why? Without speaking a single word, baboons mentally combine **Individual Identity + Matrilineal Kinship + Linear Dominance Rank** in structured, hierarchical causal expectations (`"Wait—low-rank X can’t dominate high-rank Y!"`)! Thus **structured social thought came BEFORE language** (`contradicting claims that syntax had to exist before structured concepts`)! Now ask **Michael Tomasello (`1999`)**: if primates are already so socially clever, why don’t baboons or chimpanzees invent calculus, symphonies, or Boeing jets across millennia? Because **chimps learn individually or by crude emulation (`losing innovations when elders die`)**—whereas human infants at **9–12 months** grasp **others as intentional mental agents (`Joint Attention`)**, turning culture into a **one-way Ratchet (`preserving & upgrading inventions across generations without sliding backward!`)**!',
          layer3_deepMechanism:
            'Master the two complementary evolutionary mechanisms concluding **Unit 4**:\n**(1) Seyfarth & Cheney (2018 — *The Social Origins of Language*, pp. 15–24):**\n- **Production vs. Perception Asymmetry:** Monkey/ape vocal **production** is genetically fixed and emotionally driven (`failing speech`), yet primate auditory **social perception** computes rich mental representations!\n- **Pre-Linguistic Combinatorial Social Thought:** Navigating troop alliances requires representing **discrete categories (`individuals, kin groups`), hierarchical rules (`linear rank dominance`), and open-ended combinations (`who grooms whom + who allied with whom`)**—demonstrating that **social selection pressure preadapted primate cognition for linguistic syntax & semantics** long before articulate speech evolved!\n**(2) Tomasello (1999 — *The Cultural Origins of Human Cognition*):**\n- **Three Interacting Timescales:** *(i)* **Phylogenetic (`Biological`)** time (`millions of years`); *(ii)* **Historical (`Cultural`)** time (`centuries/millennia`); *(iii)* **Ontogenetic (`Developmental`)** time (`childhood learning`).\n- **The Pivotal Biological Adaptation (`9-Month Revolution`):** Understanding conspecifics as **intentional/mental agents like the self** unlocks **Triadic Joint Attention** (`child + adult + shared object`) and **True Imitative / Instructed Cultural Learning** (`copying intentional means–ends, not mere object outcomes`).\n- **The Cultural Ratchet Effect:** Faithful social transmission locks innovations into place (`preventing slippage backward`), enabling **cumulative cultural evolution**—so language, grammar, and tools don’t need pre-wired Chomskyan **Universal Grammar**, because children construct linguistic conventions dynamically across **ontogeny (`usage-based cultural artifacts`)**!',
          layer4_dialecticalObjections:
            '**Chomskyan Nativists (`Hauser, Chomsky & Fitch`)** challenge both theorists strongly: *Even granting baboons compute social hierarchies (`Seyfarth & Cheney`) and toddlers engage in joint attention (`Tomasello`), why couldn’t chimpanzees raised with humans acquire recursive syntax—unless humans also evolved a dedicated **domain-specific biological syntax/recursion module (`Merge / Faculty of Language Narrow`)**?* **Tomasello & Seyfarth/Cheney** counter that combining **rich primate social-combinatorial cognition** with **shared intentionality & cooperative communication** generates grammatical conventions culturally across historical–ontogenetic time without innate Universal Grammar!',
          layer5_expertFrontierAndTrap:
            '**#1 Evolutionary Synthesis Trap (`Chimps vs. Humans in Tomasello`):** NEVER say *"Tomasello claims human infants have 100 completely separate biological instincts for grammar, math, and tools!"* **Tomasello’s (`1999`) exact parsimonious claim** is that **six million years of hominin evolution wasn’t long enough for dozens of separate complex cognitive modules**—instead, **ONE pivotal social-cognitive adaptation (`shared intentionality / reading conspecifics as intentional agents`)** harnessed **historical cultural time (`The Ratchet Effect`)** to multiply cognitive powers exponentially!',
          primarySource: 'Seyfarth & Cheney (2018), The Social Origins of Language, pp. 15–24; Michael Tomasello (1999), The Cultural Origins of Human Cognition (DU syllabus Ch. 8)',
          recallAnchor: '**Seyfarth & Cheney (`2018`) + Tomasello (`1999`):** Primate **combinatorial social cognition** preadapted thought for syntax; human **shared intentionality (`9-month joint attention`)** triggers the **Cultural Ratchet Effect** across **phylogenetic, historical, and ontogenetic timescales**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Vetter & Newen’s Predictive-Cascade Argument Against Strict Cognitive Impenetrability',
          proponent: 'Petra Vetter & Albert Newen (2014)',
          sourceWork: '"Cognitive penetration in visual perception," Consciousness and Cognition 27 (2014): 62–75',
          premises: [
            '**P1 (`Modularist Impenetrability Claim`):** Classical Fodorian modularity predicts early visual cortex (`V1–V4`) processes retinal inputs strictly bottom-up, completely insulated from top-down beliefs, semantic categories, and expectations.',
            '**P2 (`Anatomical & Early Functional Feedback`):** Neuroimaging and psychophysics demonstrate dense **reciprocal feedback connections descending down to V1**, producing ultra-early category/expectation modulation of visual representations even with retinal input and overt spatial attention controlled (`Vetter & Newen 2014`).',
            '**P3 (`Bottom-Up Error Constraint`):** Because early visual areas continuously confront bottom-up prediction errors (`Predictive Coding`), top-down cognitive influences constrain rather than overwrite sensory input indiscriminately (`preserving illusions like Müller-Lyer`).',
          ],
          bridgeRule:
            'Verified early top-down modulation of visual processing refutes absolute encapsulation (`P2`), while persistent bottom-up error signaling blocks total collapse into belief (`P3`).',
          conclusion:
            'Visual perception admits **genuine Varieties of Cognitive Penetration** within a **partially independent, multi-level predictive cascade**—rejecting both rigid Fodorian encapsulation and radical perception–cognition collapse.',
          classicObjection:
            '**Strict Encapsulationists (`Firestone & Scholl`):** Alleged top-down color or category penetrations vanish once subtle **feature-based internal attention** and **post-perceptual response biases** are filtered out.',
          counterReply:
            '**Vetter & Newen (`2014`)** distinguish overt spatial attention cleanly from **semantic/contextual feedback modulation occurring rapidly in V1** without overt eye shifts—insisting multiple varieties of penetration merit graded investigation rather than wholesale denial.',
        },
        {
          id: 'u4_a2',
          title: 'The Embodied–Social–Cultural Argument for the Evolution of Human Language',
          proponent: 'Arbib & Rizzolatti (1997), Vittorio Gallese (2008), Seyfarth & Cheney (2018), Michael Tomasello (1999)',
          sourceWork: 'Arbib & Rizzolatti (1997); Gallese (2008); Seyfarth & Cheney (2018); Tomasello (1999)',
          premises: [
            '**P1 (`Pre-Linguistic Social & Motor Foundations`):** Non-human primates already compute **discrete, combinatorial, rule-governed social knowledge** (`kin × rank`, **Seyfarth & Cheney 2018**) and possess **Area F5 mirror neurons** linking manual grasping observation with execution (`homologue to Broca’s area`, **Arbib & Rizzolatti 1997**).',
            '**P2 (`Neural Exploitation & Embodied Semantics`):** Human language co-opts sensorimotor mirror networks (**Gallese 2008**) so linguistic comprehension activates covert **embodied simulations** in shared *"we-centric"* intersubjective space (**Ratcliffe 2008**).',
            '**P3 (`Shared Intentionality & Ratchet Accumulation`):** Understanding conspecifics as intentional agents unlocks **joint attention and cultural learning (`Tomasello 1999`)**, triggering the **Cultural Ratchet Effect** that accumulates grammatical conventions across historical and ontogenetic timescales.',
          ],
          bridgeRule:
            'When combinatorial social intelligence (`P1`), sensorimotor mirror parity (`P1–P2`), and cumulative cultural ratcheting (`P3`) converge, complex symbolic language emerges continuously without an ex-nihilo genetic grammar miracle.',
          conclusion:
            'Human language is **neither a disembodied syntactic module nor an isolated vocal mutation**, but an **embodied, socially scaffolded, culturally ratcheted cognitive system**.',
          classicObjection:
            '**Chomskyan Biolinguists:** Non-human primates possess mirror neurons and social hierarchies yet utterly lack recursive human syntax—proving **innate biological recursion (`Universal Grammar`)**, not social-cultural ratcheting, must carry the explanatory burden.',
          counterReply:
            '**Tomasello (`1999`) & Gallese (`2008`)** reply that **chimps crucially lack human *shared intentionality* (`joint attention & cooperative communication`)**; once mirror-parity and primate social categorization enter a cooperative ratchet across millennia, **abstract grammar evolves culturally and gets learned ontogenetically via pattern-finding**!',
        },
      ],
      technicalLexicon: [
        {
          term: 'Cognitive Penetration (Multi-Level Cascade)',
          tradition: 'Empirical Philosophy of Perception (Vetter & Newen 2014)',
          literalMeaning: 'Top-down beliefs and expectations altering visual processing',
          technicalMeaning:
            'Direct top-down modulation of early visual processing and conscious visual experience (`down to V1`) by cognitive states (`expectations, concepts`), modeled via **partially independent cascading levels** rather than Fodorian encapsulation.',
          contrastTerm: 'Informational Encapsulation / Spatial Attention Shift',
          sourceAnchor: 'Vetter & Newen (2014), Consciousness and Cognition 27: 62–75',
        },
        {
          term: 'Embodied Intersubjectivity (vs. TT / ST)',
          tradition: 'Phenomenology & Cognitive Neuroscience (Ratcliffe 2008)',
          literalMeaning: 'Direct perceptual encounter with others in shared bodily space',
          technicalMeaning:
            '**Ratcliffe (2008)** argues social understanding occurs primarily via direct, second-personal perception of embodied others (`Heidegger’s Mitsein / Merleau-Ponty`), rejecting **Theory-Theory (`TT`)** and **Simulation-Theory (`ST`)** models treating minds as hidden unobservables.',
          contrastTerm: 'Detached Mindreading (TT / ST)',
          sourceAnchor: 'Matthew Ratcliffe (2008), pp. 329–345',
        },
        {
          term: 'Mirror Neurons & Neural Exploitation Hypothesis',
          tradition: 'Social Neuroscience & Embodied Language (Arbib & Rizzolatti 1997; Gallese 2008)',
          literalMeaning: 'Execution–observation motor neurons co-opted for language',
          technicalMeaning:
            'Neurons in macaque **Area F5** (`homologue of human Broca’s area`) firing during both action performance and observation (**Arbib & Rizzolatti**); **Gallese (2008)** argues evolution co-opted these sensorimotor simulation circuits (**Neural Exploitation**) to ground social meaning and language.',
          contrastTerm: 'Disembodied Amodal Linguistic Module',
          sourceAnchor: 'Arbib & Rizzolatti (1997), TINS 20: 188–194; Gallese (2008)',
        },
        {
          term: 'Social Preadaptation & The Cultural Ratchet Effect',
          tradition: 'Evolutionary & Cultural Psychology (Seyfarth & Cheney 2018; Tomasello 1999)',
          literalMeaning: 'Combinatorial social thought & irreversible cultural accumulation',
          technicalMeaning:
            '**Seyfarth & Cheney (2018)** show primate social tracking (`kin × rank`) supplies pre-linguistic combinatorial structure; **Tomasello (1999)** shows **shared intentionality** drives faithful imitative transmission (**Ratchet Effect**) across **phylogenetic, historical, and ontogenetic timescales**.',
          contrastTerm: 'Individual Trial-and-Error / Genetic Universal Grammar',
          sourceAnchor: 'Seyfarth & Cheney (2018), pp. 15–24; Michael Tomasello (1999)',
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
        topic: 'Heil (2013) & Searle (1980): Syntax vs. Semantics',
        sourceAnchor: 'John Heil (2013), Ch. 7; John R. Searle (1980), BBS 3(3)',
        stem: 'In **John Heil’s (2013, Ch. 7)** reconstruction of the **Representational Theory of Mind (`RTM`)** and **John Searle’s (1980)** *Chinese Room*, why does **Strong AI** fail according to Searle?',
        options: [
          'Formal computer programs operate purely via **syntactic manipulation (`symbol shapes`)**, whereas genuine minds require **semantic content (`intrinsic intentionality`)** that syntax alone never supplies.',
          'Digital computers cannot store sufficient memory lists to pass any behavioral Turing Test in any natural language.',
          'Human brains process thoughts without using any biological causal mechanisms whatsoever.',
          'Mental representations inside **Fodor’s Language of Thought** lack syntactic structure altogether.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Searle (1980)** grants computers might simulate human dialogue flawlessly (`passing the Turing Test`, **Weak AI**), yet insists formal symbol-pushing (**syntax**) never automatically generates genuine meaning or understanding (**semantics / intrinsic intentionality**).',
        teachingTakeaway: '**Searle (1980):** **Syntax ≠ Semantics**; passing the Turing Test does not prove genuine intentional understanding.',
        distractorAnalysis: {
          1: {
            trapName: 'Behavioral Failure Confusion',
            whyTempting: 'Assumes Searle attacks computers for bad typing or tiny memory.',
            refutation: 'Searle *grants* for the sake of argument that the Chinese Room passes the Turing Test flawlessly—his critique strikes deeper at semantics!',
          },
          2: {
            trapName: 'Anti-Biological Inversion',
            whyTempting: 'Misreads Searle’s critique of computers as Cartesian immaterialism.',
            refutation: 'Searle champions **Biological Naturalism**: intentionality depends causally on the specific neurobiological properties of brains!',
          },
          3: {
            trapName: 'LOT Syntax Reversal',
            whyTempting: 'Mixes up syntax vs. semantics inside RTM.',
            refutation: 'In **Heil (2013 Ch. 7)**, Fodor’s Language of Thought (`Mentalese`) explicitly posits **combinatorial syntactic structure** mimicking semantic relations.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Harnad (1990): The Symbol Grounding Problem',
        sourceAnchor: 'Stevan Harnad (1990), Physica D 42: 335–346',
        stem: 'How does **Stevan Harnad’s (1990)** proposed solution to **The Symbol Grounding Problem** fundamentally differ from **Searle’s (1980)** *Chinese Room* verdict?',
        options: [
          'Harnad argues that a purely monolingual dictionary of arbitrary symbols already grounds itself without any sensory contact.',
          'While agreeing pure symbol-to-symbol systems lack intrinsic meaning, Harnad argues **hybrid systems grounding elementary symbols bottom-up in iconic projections and connectionist categorical invariants** *can* achieve intrinsic symbol grounding.',
          'Harnad rejects all symbolic computation completely in favor of Heideggerian hammering without internal representations.',
          'Harnad endorses **Cartesian Substance Dualism** as the sole source of linguistic semantics.',
        ],
        correctIndex: 1,
        correctExplanation:
          'Unlike **Searle** (who dismisses the Robot Reply as mere extra meaningless input), **Harnad (1990)** constructs a **bottom-up hybrid model**: nonsymbolic **iconic representations** feed **connectionist categorical invariants**, directly grounding elementary symbols from which compositional symbols (`"zebra = horse + stripes"`) inherit meaning.',
        teachingTakeaway: '**Harnad (1990):** Solves the dictionary merry-go-round via **Iconic → Categorical (PDP) → Grounded Symbols**.',
        distractorAnalysis: {
          0: {
            trapName: 'Merry-Go-Round Acceptance',
            whyTempting: 'Echoes the setup analogy rather than the critique.',
            refutation: 'Harnad explicitly uses the **Chinese–Chinese dictionary merry-go-round** to prove ungrounded symbol loops are *hopeless* without sensory anchoring!',
          },
          2: {
            trapName: 'Anti-Symbolic Overgeneralization',
            whyTempting: 'Lumps Harnad together with radical Heideggerians.',
            refutation: 'Harnad builds a **hybrid symbolic–connectionist** architecture preserving genuine compositional symbols once grounded!',
          },
          3: {
            trapName: 'Dualist Misattribution',
            whyTempting: 'Treats "intrinsic meaning" as necessarily non-physical.',
            refutation: 'Harnad’s solution relies entirely on physical transducers, neural invariant detectors, and symbolic robotics.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Wheeler & Kiverstein (2008) & Taylor (1993): Heideggerian Coping',
        sourceAnchor: 'Wheeler & Kiverstein (2008), Ch. 1; Charles Taylor (1993), pp. 317–336',
        stem: 'According to **Wheeler & Kiverstein (2008 Ch. 1)** and **Charles Taylor (1993)**, when do explicit **present-at-hand (`Vorhandenheit`)** mental representations typically arise in human agency?',
        options: [
          'Continuously during every millisecond of unconscious muscle contraction and smooth hammering.',
          'Solely before birth inside Fodor’s innate Language of Thought module.',
          'Upon **practical breakdown (`Unzuhandenheit`)** or detached theoretical reflection, resting derivatively upon primary absorbed coping (**ready-to-hand / *Zuhandenheit***) and a holistic **Background**.',
          'Exclusively inside artificial digital Turing machines running backpropagation.',
        ],
        correctIndex: 2,
        correctExplanation:
          'In Heideggerian cognitive science (**Wheeler & Kiverstein 2008**; **Taylor 1993**), fluent engaged skill (**ready-to-hand / *Zuhandenheit***) operates transparently without explicit representations; detached objectifying awareness (**present-at-hand / *Vorhandenheit***) emerges derivatively upon **malfunction/breakdown** against an unformalizable **Background**.',
        teachingTakeaway: '**Ready-to-hand (`smooth coping`)** is primary; **Present-at-hand (`detached representation`)** is derivative upon **breakdown**.',
        distractorAnalysis: {
          0: {
            trapName: 'Cartesian Ubiquity Mistake',
            whyTempting: 'Applies Classical Cognitivism directly onto Heidegger.',
            refutation: 'Heideggerian cognitive science specifically denies that absorbed smooth hammering runs via detached explicit object-representations!',
          },
          1: {
            trapName: 'Nativist LOT Confusion',
            whyTempting: 'Links primary structures to Fodorian innateness.',
            refutation: 'Both **Taylor (1993)** and **Wheeler & Kiverstein (2008)** critique Fodorian innate atomism as derivative of engaged bodily practice.',
          },
          3: {
            trapName: 'AI-Only Restriction',
            whyTempting: 'Associates `Vorhandenheit` with computers.',
            refutation: '*Vorhandenheit* describes *human* theoretical attitude when equipment breaks or when scientists reflect abstractly.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Thompson (2007): Autopoiesis, Operational Closure & Sense-Making',
        sourceAnchor: 'Evan Thompson (2007), Mind in Life, Chs. 2–3',
        stem: 'Evaluate the following propositions from **Evan Thompson (2007, *Mind in Life*, Chs. 2–3)**:\n1. An **autopoietic** cell maintains **operational closure** by recursively regenerating its own biochemical network and boundary (`while remaining thermodynamically open to matter and energy`).\n2. **Sense-making** emerges when an autonomous system exhibits **adaptivity**—regulating interactions relative to viability norms (`e.g. bacteria swimming up sugar gradients`).\n3. **Life–Mind Continuity** asserts that cognition could easily run identically in detached inorganic software with zero biological autonomy.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 2',
          'Only 1 and 3',
          '1 and 2 only',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements **1** (`operational closure ≠ thermodynamic isolation`) and **2** (`autopoiesis + adaptivity = enacted sense-making`) capture **Thompson (2007 Chs. 2–3)** accurately! Statement **3** reverses **Life–Mind Continuity**, which explicitly ties mind’s organizational roots to autonomous living systems (`against disembodied functionalism`).',
        teachingTakeaway: '**Thompson (2007):** **Autopoiesis + Operational Closure + Adaptivity (`1, 2`)** ground **Enactive Sense-Making** (`NOT software functionalism, 3`).',
        distractorAnalysis: {
          0: {
            trapName: 'Skipped Adaptivity Link',
            whyTempting: 'Stops at Ch. 2 autopoiesis without Ch. 3 sense-making.',
            refutation: 'Statement `(2)` accurately captures Thompson’s crucial Chapter 3 transition from bare autopoiesis to adaptive **sense-making**.',
          },
          1: {
            trapName: 'Missed Operational Closure',
            whyTempting: 'Fears "closure" implies isolation from food/energy.',
            refutation: 'Statement `(1)` explicitly notes operational closure coexists with **thermodynamic openness**—exactly Thompson’s point!',
          },
          2: {
            trapName: 'Functionalism Inversion',
            whyTempting: 'Confuses Life–Mind Continuity with Putnam’s substrate-neutrality.',
            refutation: 'Statement `(3)` states **disembodied software functionalism**, the exact orthodoxy Thompson’s **Enactivism** rejects!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Taylor (1993): Engaged Agency & Holistic Background vs. GOFAI',
        sourceAnchor: 'Charles Taylor (1993), "Engaged agency and background in Heidegger," pp. 317–336',
        stem: '**Assertion (`A`):** According to **Charles Taylor (1993)**, Classical Cognitivism cannot capture everyday human intelligence merely by expanding its database of explicit propositional rules.\n**Reason (`R`):** Explicit beliefs and representations only make sense against **The Background**—a holistic, unarticulated horizon of bodily know-how and cultural significance that cannot be atomistically decomposed into finite context-free facts.',
        options: [
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Both `A` and `R` state Taylor’s (`1993`) central Heideggerian critique of Mediational Epistemology and GOFAI**: because **The Background** is bodily, tacit, and non-atomistically holistic (`R`), trying to serialize every contextual relevance rule explicitly triggers endless regress (`A`, echoing Dreyfus’s Frame Problem).',
        teachingTakeaway: 'Holistic **Background** (`R`) explains why adding endless propositional facts cannot rescue GOFAI (`A`).',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Reasoning Slip',
            whyTempting: 'Sees both statements as true without linking Background to rule-regress.',
            refutation: 'The holistic, non-explicit nature of the Background (`R`) is *precisely why* expanding explicit rule lists fails (`A`).',
          },
          2: {
            trapName: 'Atomistic Reduction Error',
            whyTempting: 'Assumes Background is merely unconscious propositional memory easily listed.',
            refutation: 'Taylor (`1993`) stresses that the Background is **holistic and bodily-engaged**, not a hidden list of stored assertions.',
          },
          3: {
            trapName: 'GOFAI Optimism Slip',
            whyTempting: 'Claims giant databases eventually solve contextual relevance effortlessly.',
            refutation: 'Taylor explicitly diagnoses the failure of context-free atomistic rule expansion.',
          },
        },
      },

      // UNIT 2 (1, 2, 3, 0, 1 -> A:1, B:2, C:1, D:1)
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Barsalou (2008): Grounded Cognition & Perceptual Symbol Systems',
        sourceAnchor: 'Lawrence W. Barsalou (2008), Annual Review of Psychology 59: 617–645',
        stem: 'Why does **Lawrence Barsalou (2008)** argue that **Modality-Switching Costs** and the **Action–Sentence Compatibility Effect (`ACE`)** challenge standard Classical theories of concepts?',
        options: [
          'They prove human concepts are completely hardwired in the retina without cortical memory.',
          'They demonstrate that conceptual retrieval and language comprehension **reactivate modal sensorimotor brain simulations (`Perceptual Symbol Systems`)**, rather than consulting detached **amodal symbol lists**.',
          'They show human beings are incapable of thinking about abstract ideas like justice or negation.',
          'They confirm that consciousness operates identically inside disembodied digital lookup tables.',
        ],
        correctIndex: 1,
        correctExplanation:
          'Under amodal theories, verifying `"loud"` after `"tart"` (`sensory modality switch`) or moving an arm toward vs. away while reading `"give you pizza"` should produce **no systematic interference**. **Barsalou (2008)** shows these effects occur because concepts run via **modal sensorimotor simulations**.',
        teachingTakeaway: '**Modality-switching costs + ACE** empirically confirm **modal simulations** over neutral **amodal symbol tables**.',
        distractorAnalysis: {
          0: {
            trapName: 'Peripheral Retina Error',
            whyTempting: 'Confuses "perceptual symbols" with eyeballs.',
            refutation: 'Barsalou locates simulators inside **cortical sensorimotor & conjunctive association areas**, not passive retinal transducers.',
          },
          2: {
            trapName: 'Abstract-Concept Failure Myth',
            whyTempting: 'Repeats the classical caricature against embodied cognition.',
            refutation: 'Both **Barsalou (2008)** and **Prinz & Barsalou (2000)** carefully explain abstract concepts via introspective, emotional, and situational event simulations!',
          },
          3: {
            trapName: 'Amodal Reversal',
            whyTempting: 'Misidentifies the rival theory under critique.',
            refutation: 'Disembodied amodal lookup tables predict *zero* modality-switching interference—contrary to the data!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Prinz & Barsalou (2000): Steering a Course for Embodied Representation',
        sourceAnchor: 'Prinz & Barsalou (2000), "Steering a course for embodied representation"',
        stem: 'In **"Steering a course for embodied representation"** (**Prinz & Barsalou 2000**), between WHICH two theoretical extremes do the authors deliberately chart a middle path?',
        options: [
          'Between Cartesian Dualism and Berkeleyan Subjective Idealism.',
          'Between Connectionist Backpropagation and Freudian Psychoanalysis.',
          'Between **Classical Disembodied Amodal Symbolism** (`ignoring sensorimotor grounding`) and **Extreme Anti-Representationalism** (`denying internal mental representations altogether`).',
          'Between Macaque Vocal Calls and Human Written Orthography.',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Prinz & Barsalou (2000)** defend **embodied, modal representations**: rejecting **amodal cognitivism** (`which strips out sensorimotor roots`) while ALSO warning against **extreme dynamicist anti-representationalism** (`which loses productive offline conceptual thought`).',
        teachingTakeaway: '**Prinz & Barsalou (2000):** Steers between **disembodied amodal symbols** and **zero-representation extremism** by defending **embodied representations**.',
        distractorAnalysis: {
          0: {
            trapName: 'Early-Modern Metaphysics Drift',
            whyTempting: 'Imports 17th-century labels into cognitive science.',
            refutation: 'The paper addresses 20th/21st-century representational architecture debates (`amodal vs. embodied vs. anti-representational`), not Berkeleyan idealism.',
          },
          1: {
            trapName: 'Off-Syllabus Pair',
            whyTempting: 'Mentions Connectionism plausibly alongside an alien pairing.',
            refutation: 'Freudian psychoanalysis plays zero role in Prinz & Barsalou (2000).',
          },
          3: {
            trapName: 'Unit-4 Conflation',
            whyTempting: 'Borrows language-evolution contrast from Unit 4.',
            refutation: 'Primate vocalization debates belong to **Seyfarth & Cheney / Arbib & Rizzolatti (`Unit 4`)**, not Prinz & Barsalou (`Unit 2`).',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Clark (2014 Ch. 7) & Keijzer (2002): Dynamical Cognition & Representation',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 7; Fred Keijzer (2002)',
        stem: 'Assess these propositions regarding **Dynamical Systems Theory (`DST`)** in **Unit 2**:\n1. **Andy Clark (2014 Ch. 7)** uses the **Watt Centrifugal Governor** to illustrate **Continuous Reciprocal Causation (`CRC`)**—where variables co-evolve smoothly without discrete sense–compute–act stages.\n2. **Fred Keijzer (2002)** warns that stretching classical *"representation"* labels onto coupled dynamical sensorimotor loops obscures a fundamental paradigm shift toward **behavioral dynamics**.\n3. **Clark (2014 Ch. 7)** concludes that purely non-representational DST trivially solves **"representation-hungry" tasks** (`e.g. reasoning about distant counterfactual futures`) better than any representational model.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 2 and 3',
          'Only 3',
          '1 and 2 only',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements **1** (`Watt governor / CRC`) and **2** (`Keijzer’s terminological warning against stretching static representation concepts`) are spot-on! Statement **3** reverses **Clark’s (2014 Ch. 7)** central caveat: Clark explicitly highlights **"representation-hungry"** offline tasks as the exact zone where pure anti-representational DST struggles!',
        teachingTakeaway: '**CRC (`1`) + Keijzer’s dynamical shift (`2`)** hold; **representation-hungry tasks challenge pure DST (`NOT 3`)**.',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Keijzer Thesis',
            whyTempting: 'Focuses solely on Clark’s Mindware chapter.',
            refutation: 'Statement `(2)` accurately states **Keijzer’s (`2002`)** core claim against effortless representational reconciliation.',
          },
          1: {
            trapName: 'Representation-Hungry Reversal',
            whyTempting: 'Assumes Clark defends total anti-representationalism in Ch. 7.',
            refutation: 'Clark (`2014 Ch. 7`) explicitly invents **"representation-hungry"** (`absent/counterfactual problems`) to mark pure DST’s boundary!',
          },
          2: {
            trapName: 'Total Inversion',
            whyTempting: 'Mistakes Clark’s warning for Clark’s endorsement.',
            refutation: 'Statement `(3)` is false while `(1)` and `(2)` are verified.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Smith & Thelen (2003): Infant A-not-B Error',
        sourceAnchor: 'Linda B. Smith & Esther Thelen (2003), TICS 7(8): 343–348',
        stem: 'According to **Smith & Thelen (2003)**, why does changing an infant’s posture (`standing vs. sitting`) or adding light wrist-weights dramatically alter the classic **A-not-B reaching error**?',
        options: [
          'Because reaching emerges dynamically from **soft assembly** across coupled motor-memory traces (`at A`), decaying visual cues (`at B`), and real-time **bodily/proprioceptive dynamics**—rather than reflecting a missing abstract `"object concept"` module.',
          'Because tying wrist-weights instantaneously injects mature Chomskyan propositional grammar into infant motor cortex.',
          'Because standing upright permanently erases visual memory of the toy’s physical color and size.',
          'Because experimental variability is meaningless measurement noise that disappears once posture stays constant.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Smith & Thelen (2003)** prove the **A-not-B error** is a **multi-causal dynamic field phenomenon**: changing posture or arm weights perturbs the proprioceptive/motor-memory attractor toward `A`, letting the weaker visual cue at `B` guide correct reaching without any new conceptual teaching!',
        teachingTakeaway: '**A-not-B error (`Smith & Thelen`)** = **soft assembly (`motor trace at A + decaying cue at B + posture`)**, not a missing static concept.',
        distractorAnalysis: {
          1: {
            trapName: 'Nativist Non-Sequitur',
            whyTempting: 'Uses technical language to explain sudden skill gain.',
            refutation: 'Smith & Thelen reject innate symbolic blueprints altogether; wrist-weights shift *physical motor-field inertia*, not grammar.',
          },
          2: {
            trapName: 'Perceptual Erasure Error',
            whyTempting: 'Assumes changed posture somehow blinds the infant.',
            refutation: 'Standing makes infants *succeed* more accurately at `B` by breaking the seated motor-reach habit toward `A`!',
          },
          3: {
            trapName: 'Classical Noise Fallacy',
            whyTempting: 'Echoes pre-DST developmental assumptions.',
            refutation: '**Smith & Thelen (2003)** explicitly overturn the view that variability is mere noise—treating variability as a **crucial diagnostic mechanism of developmental transition**!',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Behavioral Variability & Phase Transitions in Developmental DST',
        sourceAnchor: 'Linda B. Smith & Esther Thelen (2003), TICS 7(8): 343–348',
        stem: '**Assertion (`A`):** Unlike traditional developmental psychology, **Dynamic Systems Theory (`Smith & Thelen 2003`)** treats high **behavioral variability** across infant trials as valuable explanatory data rather than nuisance noise.\n**Reason (`R`):** In coupled dynamical systems, rising instability and fluctuation signify weakening of an existing **attractor state** (`enabling soft assembly to shift into a new stable skill`).',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Both `A` and `R` capture Smith & Thelen’s (`2003`) dynamical methodology**: spikes in trial-to-trial variability (`A`) reveal moments when old motor/cognitive attractors destabilize (`R`), making phase transitions into crawling, walking, or overcoming `A-not-B` possible!',
        teachingTakeaway: '**Variability = Signal (`A`)** because instability marks **attractor transition points (`R`)**.',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected Reasoning Slip',
            whyTempting: 'Accepts both claims while missing the causal dynamic link.',
            refutation: 'Attractor destabilization (`R`) directly explains *why* DST treats variability as developmental fuel (`A`).',
          },
          2: {
            trapName: 'Rigid Attractor Misread',
            whyTempting: 'Assumes attractors never destabilize across growth.',
            refutation: 'Developmental shifts in DST literally require old attractors to lose stability so new skills soft-assemble.',
          },
          3: {
            trapName: 'Classical Noise Bias',
            whyTempting: 'Maintains standard statistical assumption that all variance equals experimental error.',
            refutation: 'Smith & Thelen explicitly criticize treating developmental variability as mere measurement noise.',
          },
        },
      },

      // UNIT 3 (2, 3, 0, 1, 2 -> A:1, B:1, C:2, D:1)
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Clark (2014 Ch. 4) & McClelland & Cleeremans (2009): PDP Architecture',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4; McClelland & Cleeremans (2009)',
        stem: 'In a **Connectionist / Parallel Distributed Processing (`PDP`)** model (**Clark 2014 Ch. 4**; **McClelland & Cleeremans 2009**), where do **short-term active mental states** versus **long-term acquired knowledge** respectively reside?',
        options: [
          'Short-term thought lives inside a single CPU clock register; long-term knowledge lives inside explicit IF–THEN rules.',
          'Both short-term thought and long-term knowledge live exclusively inside isolated `"grandmother neuron"` localist units.',
          'Short-term states exist as **distributed patterns of activation across units**, whereas long-term knowledge is encoded in the **weighted connections between units** tuned by learning.',
          'Knowledge lives outside the network strictly inside non-physical Sense-Data.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Unlike GOFAI (`explicit rule files + address registers`), PDP stores **current active representations** in **distributed activation vectors**, while **long-term statistical knowledge** resides inside **inter-unit synaptic connection weights** modified gradually through experience.',
        teachingTakeaway: '**PDP Core Split:** **Activations** = fleeting active patterns; **Weights** = long-term learned knowledge.',
        distractorAnalysis: {
          0: {
            trapName: 'GOFAI Hardware Confusion',
            whyTempting: 'Describes classical von Neumann digital architecture.',
            refutation: 'Explicit `IF–THEN` rule lists and central CPU registers define **GOFAI**, the very model PDP replaces.',
          },
          1: {
            trapName: 'Localist Grandmother-Cell Error',
            whyTempting: 'Confuses simple illustrative graphs with true PDP.',
            refutation: 'Distributed PDP specifically avoids single-unit `"grandmother cell"` encoding in favor of overlapping multi-unit activation vectors.',
          },
          3: {
            trapName: 'Perceptual Sense-Datum Intrusion',
            whyTempting: 'Borrows alien vocabulary from philosophy of perception.',
            refutation: 'Sense-Data belong to early empiricist perception theory, not connectionist computational architecture.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Graceful Degradation & Content-Addressable Memory (Clark 2014 Ch. 4)',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism")',
        stem: 'Which pair of functional properties most clearly distinguishes distributed **PDP networks** from brittle **Classical Symbolic (`GOFAI`)** programs under noisy input or partial unit loss (**Clark 2014 Ch. 4**)?',
        options: [
          'Absolute resistance to any error during arithmetic and strict serial step-by-step execution.',
          'Inability to generalize across novel examples and reliance on hand-coded propositional axioms.',
          'Complete independence from connection weights and zero statistical sensitivity.',
          '**Graceful degradation** (`smooth performance decline rather than catastrophic crashes`) and **content-addressable pattern completion** (`recovering full patterns from partial noisy cues`).',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Clark (2014 Ch. 4)** spotlights **Graceful Degradation**, **Content-Addressable Pattern Completion**, and **Prototype Generalization** as hallmark advantages flowing naturally from distributed overlapping weight spaces (`unlike brittle GOFAI memory pointers`).',
        teachingTakeaway: '**Distributed Overlap (`PDP`) ⇒ Graceful Degradation + Content-Addressable Pattern Completion**.',
        distractorAnalysis: {
          0: {
            trapName: 'GOFAI Virtues Swap',
            whyTempting: 'Lists genuine computational strengths—just of the *rival* paradigm!',
            refutation: 'Crisp exact serial execution belongs to **Classical GOFAI**, whereas PDP specializes in parallel soft statistical approximation.',
          },
          1: {
            trapName: 'Generalization Blindness',
            whyTempting: 'Reverses PDP’s signature learning advantage.',
            refutation: 'PDP excels precisely at statistical generalization without hand-coded rules!',
          },
          2: {
            trapName: 'Weightless Architecture Fallacy',
            whyTempting: 'Mischaracterizes how neural networks compute.',
            refutation: 'Connection weights and statistical sensitivity are the very engine of every PDP architecture.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'McClelland & Cleeremans (2009): Consciousness & Implicit Processing',
        sourceAnchor: 'McClelland & Cleeremans (2009), "Connectionist models," pp. 155–159',
        stem: 'In **McClelland & Cleeremans (2009)**, how do connectionist models illuminate the relation between **unconscious (`implicit`)** and **conscious (`explicit`)** cognitive processing?',
        options: [
          'Both emerge along a **graded continuum of representational quality**: weak, transient activations influence behavior implicitly (`statistical learning`), whereas strong, stable, sustained coalitions achieved via **parallel constraint satisfaction** support conscious availability and control.',
          'Consciousness resides in a completely separate, non-neural Cartesian module detached from connection weights.',
          'Connectionist models prove unconscious implicit learning is physically impossible in neural networks.',
          'Conscious awareness instantaneously vanishes whenever any parallel constraint satisfaction occurs.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**McClelland & Cleeremans (2009, pp. 155–159)** reject a rigid all-or-nothing box separating conscious vs. unconscious processing: **graded subsymbolic representations** drive subtle implicit priming/learning when weak/transient and reach conscious availability as patterns stabilize, strengthen, and persist over cycles.',
        teachingTakeaway: '**McClelland & Cleeremans (`2009`):** Implicit vs. conscious is **graded (`weak transient activation → stable strong coalition`)**.',
        distractorAnalysis: {
          1: {
            trapName: 'Dualist Module Myth',
            whyTempting: 'Imagines a separate `"consciousness box"` bolted beside neural weights.',
            refutation: 'PDP explains consciousness emergently from **representational stability, strength, and global constraint settling** within the network itself.',
          },
          2: {
            trapName: 'Implicit Denial Error',
            whyTempting: 'Equates all neural processing with explicit awareness.',
            refutation: 'PDP famously models *implicit* statistical learning (`gradual sub-threshold weight shifts`) even prior to conscious verbalization!',
          },
          3: {
            trapName: 'Constraint-Inhibition Confusion',
            whyTempting: 'Assumes parallel settling suppresses consciousness.',
            refutation: 'On the contrary, parallel constraint satisfaction helps coalitions **stabilize** into coherent conscious states.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Fodor & Pylyshyn’s Systematicity Challenge (Clark 2014 Ch. 4)',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism")',
        stem: 'Let `Sys(x)` denote possessing systematic combinatorial thought (`Thinking "R(a,b)" ⇒ Capable of thinking "R(b,a)"`), `Comp(x)` denote possessing combinatorial syntactic constituency, and `Impl(x)` denote being merely a low-level hardware implementation of Classical RTM. Which exact **dilemma** do **Fodor & Pylyshyn** (`analyzed in Clark 2014 Ch. 4`) pose against Connectionist network `N`?',
        options: [
          '`Sys(N) ∧ ¬Comp(N) ∧ ¬Impl(N)`: Connectionism achieves full systematicity easily without any combinatorial structure or classical overlap.',
          '`(¬Comp(N) → ¬Sys(N)) ∧ (Comp(N) → Impl(N))`: Either `N` lacks combinatorial constituency (`and therefore fails systematicity`) OR `N` builds constituency (`collapsing into mere implementation of Classical RTM`).',
          '`¬Impl(N) → Comp(N)`: Denying implementation automatically forces Classical Mentalese.',
          '`Sys(N) ↔ ¬Weight(N)`: Having connection weights logically destroys every human language.',
        ],
        correctIndex: 1,
        correctExplanation:
          'That exact fork captures **Fodor & Pylyshyn’s famous Dilemma** (`Clark 2014 Ch. 4`): if PDP omits structured constituent slots (`¬Comp`), it fails to guarantee systematic thought (`¬Sys`); if it builds constituent slots (`Comp`), Classicists claim it reduces to **Mere Implementation** (`Impl`) rather than an alternative cognitive paradigm!',
        teachingTakeaway: '**Classicist Dilemma:** `(¬Comp → ¬Sys) ∧ (Comp → Mere Implementation)` — escaped via **Smolensky’s Tensor Products / Hybrid PDP**!',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Horn #1',
            whyTempting: 'States what *radical connectionists* hope rather than Fodor & Pylyshyn’s challenge.',
            refutation: 'Fodor & Pylyshyn specifically assert `¬Comp(N) → ¬Sys(N)`, denying non-combinatorial nets can be truly systematic.',
          },
          2: {
            trapName: 'Inverted Conditional Logic',
            whyTempting: 'Mixes implication direction.',
            refutation: 'Classicists argue `Comp(N) → Impl(N)`, NOT that denying implementation produces constituency.',
          },
          3: {
            trapName: 'Weight-Elimination Hyperbole',
            whyTempting: 'Treats weights as incompatible with language.',
            refutation: 'Classicists gladly allow neural weights to *implement* symbolic architectures at the biological hardware layer!',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Escaping the "Mere Implementation" Trap (Clark 2014 Ch. 4)',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism")',
        stem: 'Assess how **Andy Clark (2014 Ch. 4)** evaluates **Connectionist replies** to Fodor & Pylyshyn’s *"Mere Implementation"* dilemma:\n1. **Smolensky’s Tensor-Product Representations** encode compositional role–filler structure (`e.g. [Agent: John] + [Patient: Mary]`) directly inside continuous distributed vector spaces—yielding structure *without* Classical discrete token-copying.\n2. **Radical / Quasi-Systematicity Connectionists** note real human reasoning isn’t purely formalistic (`exhibiting context-sensitivity and prototype effects predicted better by subsymbolic similarity metrics than rigid Mentalese`).\n3. **Clark** concludes that because neural networks run on silicon computers in simulations, Connectionism belongs strictly inside **GOFAI** without genuine explanatory novelty.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 2 and 3',
          '1 and 2 only',
          '1, 2, and 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **1** (`Smolensky’s distributed vector-space compositionality`) and **2** (`context-sensitive quasi-systematicity`) show *why* PDP isn’t just passive hardware wiring for Mentalese! Statement **3** confuses running a *simulation* on digital hardware with sharing *Classical symbolic cognitive architecture*.',
        teachingTakeaway: '**Tensor-Product Structure (`1`) + Context-Sensitive Quasi-Systematicity (`2`)** prove PDP offers distinct cognitive-level explanations (`NOT 3`).',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Context-Sensitivity',
            whyTempting: 'Focuses solely on Smolensky’s technical math.',
            refutation: 'Statement `(2)` captures the vital empirical point that human thought displays subsymbolic prototype/context effects absent from ideal Mentalese.',
          },
          1: {
            trapName: 'Simulator–Architecture Confusion',
            whyTempting: 'Assumes running a PDP model on a laptop makes PDP equivalent to GOFAI.',
            refutation: 'Simulating differential equations or neural nets on a MacBook simulates a *parallel distributed cognitive level* (`3` is false!).',
          },
          3: {
            trapName: 'Included Simulator Error',
            whyTempting: 'Over-accepts all three technical claims.',
            refutation: 'Statement `(3)` commits the exact level-confusion Clark explicitly warns students against in *Mindware*!',
          },
        },
      },

      // UNIT 4 (3, 0, 1, 2, 3 -> A:1, B:1, C:1, D:2)
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Vetter & Newen (2014): Cognitive Penetration vs. Collapse',
        sourceAnchor: 'Petra Vetter & Albert Newen (2014), Consciousness and Cognition 27: 62–75',
        stem: 'What balanced architectural conclusion do **Petra Vetter & Albert Newen (2014)** draw from neuroscientific evidence of **top-down feedback loops modulating early visual cortex (`V1`)**?',
        options: [
          'Early visual processing is 100% Fodorian-encapsulated and completely immune to any top-down expectation or category influence.',
          'Every distinction between **Perception** and **Cognition** must be discarded completely so that seeing literally becomes indistinguishable from believing.',
          'Top-down expectations alter vision solely by shifting eyeballs toward different physical light sources (`overt gaze shifts`).',
          'Strict **cognitive impenetrability fails**, yet rather than collapsing the border, vision operates as a **multi-level cascade of partially independent processing stages** responsive to top-down predictive constraints.',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Vetter & Newen (2014)** reject extreme **Fodorian impenetrability** (`citing structural/early V1 feedback & semantic context effects`) while avoiding radical collapse via a **cascade of partially independent processing levels** constrained by bottom-up error signals.',
        teachingTakeaway: '**Vetter & Newen (`2014`):** No strict encapsulation wall (`top-down V1 feedback exists`), yet **multi-level cascade** preserves partial perceptual autonomy.',
        distractorAnalysis: {
          0: {
            trapName: 'Orthodox Modularist Reversal',
            whyTempting: 'States Fodor’s traditional position before Vetter & Newen’s critique.',
            refutation: 'Vetter & Newen explicitly argue that strict cognitive impenetrability fails against anatomical and functional evidence.',
          },
          1: {
            trapName: 'Total Collapse Hyperbole',
            whyTempting: 'Assumes any penetration destroys perception vs. cognition altogether.',
            refutation: 'Vetter & Newen explicitly propose **partially independent cascade levels** specifically to avoid erasing the distinction!',
          },
          2: {
            trapName: 'Overt-Attention Conflation',
            whyTempting: 'Confuses genuine cognitive penetration with eye-movement confounds.',
            refutation: 'Looking elsewhere changes retinal input—**Vetter & Newen** target top-down modulation with fixed retinal inputs!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Ratcliffe (2008): Phenomenology vs. Theory-Theory & Simulation-Theory',
        sourceAnchor: 'Matthew Ratcliffe (2008), "Phenomenology, neuroscience, and intersubjectivity," pp. 329–345',
        stem: 'In **Matthew Ratcliffe’s (2008)** phenomenological critique, what hidden **Cartesian presupposition** unites **Theory-Theory (`TT`)** and **Simulation-Theory (`ST`)** of social cognition?',
        options: [
          'Both assume that other minds are hidden, unobservable inner states behind neutral physical bodies, requiring detached inference (`TT`) or inner private mimicry (`ST`) rather than **direct embodied perceptual encounter**.',
          'Both deny that human beings have biological brains or mirror neurons.',
          'Both claim non-human primates already speak fully recursive grammatical languages.',
          'Both treat intersubjectivity as identical to Chomsky’s Universal Grammar.',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Ratcliffe (2008, pp. 329–345)** exposes how **TT** (`folk-psychology axioms`) and **ST** (`mental pretense`) both presuppose detached spectators trying to infer unseen inner minds—missing primary **embodied, perceptual, second-personal relatedness** emphasized by Husserl, Heidegger, and Merleau-Ponty.',
        teachingTakeaway: '**Ratcliffe (2008):** **TT & ST** both treat minds as hidden inner ghosts behind meat; **Phenomenology** begins with **direct embodied perceptual intersubjectivity**.',
        distractorAnalysis: {
          1: {
            trapName: 'Brain-Denial Caricature',
            whyTempting: 'Assumes philosophical theories ignore neuroscience.',
            refutation: 'Standard Simulation Theory explicitly cites mirror neurons—Ratcliffe critiques their *Cartesian framing*, not brain biology!',
          },
          2: {
            trapName: 'Primate-Speech Confusion',
            whyTempting: 'Imports Unit 4 language-evolution questions prematurely.',
            refutation: 'TT and ST concern *mindreading / social understanding*, not primate vocal syntax.',
          },
          3: {
            trapName: 'Chomskyan Crossover Error',
            whyTempting: 'Blends theory-of-mind with linguistic nativism.',
            refutation: 'Universal Grammar is a thesis about syntactic acquisition, distinct from TT/ST debates over other minds.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Arbib & Rizzolatti (1997) & Gallese (2008): Mirror System Hypothesis',
        sourceAnchor: 'Arbib & Rizzolatti (1997), TINS 20: 188–194; Vittorio Gallese (2008)',
        stem: 'How do **Arbib & Rizzolatti (1997, *"Language within grasp"*)** and **Vittorio Gallese (2008)** connect macaque **Area F5 mirror neurons** directly to human **language**?',
        options: [
          'They claim macaque Area F5 already produces full phonetic human speech vowels effortlessly.',
          'Because macaque **Area F5** (`matching grasping execution & observation`) is homologous to **Broca’s area**, **manual gesture-recognition parity** scaffolded language evolution (`Arbib & Rizzolatti`), and **Neural Exploitation (`Gallese`)** co-opts those motor simulation circuits for linguistic meaning.',
          'They argue mirror neurons confirm Classical GOFAI’s thesis that language understanding uses zero sensorimotor brain regions.',
          'They locate human Broca’s area strictly inside the retinal ganglion cells of the eye.',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Arbib & Rizzolatti (1997)** establish **Area F5 ↔ Broca’s Area homology** (`Mirror System Hypothesis`: language evolved from manual grasping parity `"within grasp"` rather than fixed monkey calls); **Gallese (2008)** extends this via **Neural Exploitation & Embodied Simulation** (`grounding action language in somatotopic motor simulation`).',
        teachingTakeaway: '**Macaque F5 ↔ Human Broca’s:** Manual action parity (`Arbib & Rizzolatti`) + **Neural Exploitation / Embodied Simulation** (`Gallese`).',
        distractorAnalysis: {
          0: {
            trapName: 'Monkey-Speech Overreach',
            whyTempting: 'Overstates F5 mirror homology into actual monkey speech.',
            refutation: 'Macaques lack human vocal control and speech; F5 controls **manual/orofacial grasping**, serving as an evolutionary *precursor*!',
          },
          2: {
            trapName: 'Disembodied Reversal',
            whyTempting: 'Flips Gallese’s entire embodied framework upside down.',
            refutation: '**Gallese (2008)** explicitly refutes disembodied GOFAI symbol models by demonstrating premotor cortex involvement during sentence understanding!',
          },
          3: {
            trapName: 'Anatomical Nonsense',
            whyTempting: 'Tests basic neuroanatomical placement.',
            refutation: 'Broca’s area (`BA 44/45`) resides in the **inferior frontal gyrus (`premotor/frontal lobe`)**, not the eye!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Seyfarth & Cheney (2018) & Tomasello (1999): Social-Cultural Origins',
        sourceAnchor: 'Seyfarth & Cheney (2018), pp. 15–24; Michael Tomasello (1999)',
        stem: 'Assess the following claims synthesizing **Seyfarth & Cheney (2018)** and **Michael Tomasello (1999)**:\n1. **Seyfarth & Cheney (2018)** demonstrate from wild baboon playback studies that non-human primates possess **discrete, combinatorial, rule-governed *social cognition*** (`kin × dominance rank`) long before articulate speech evolved.\n2. **Tomasello (1999)** identifies understanding conspecifics as **intentional agents** (`enabling joint attention & imitative learning`) as the biological adaptation driving **cumulative cultural evolution (`The Ratchet Effect`)**.\n3. Both **Seyfarth & Cheney (2018)** and **Tomasello (1999)** maintain that non-human primates lack *all* structured social cognition until after memorizing an explicit Chomskyan Universal Grammar.\n\nWhich are **CORRECT**?',
        options: [
          'Only 1',
          'Only 2',
          '1 and 2 only',
          '1, 2, and 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **1** (`primate combinatorial social knowledge precedes speech`, **Seyfarth & Cheney 2018**) and **2** (`shared intentionality triggers the Cultural Ratchet Effect`, **Tomasello 1999**) capture Unit 4’s evolutionary climax! Statement **3** reverses **both** authors cleanly (`social thought precedes grammar; language is culturally acquired usage, not innate Universal Grammar`).',
        teachingTakeaway: '**Combinatorial Social Thought (`1`) + Shared Intentionality / Ratchet (`2`)** stand together; **NO innate UG prerequisite (`NOT 3`)**.',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Tomasello Ratchet',
            whyTempting: 'Stops after primate fieldwork without human cultural accumulation.',
            refutation: 'Statement `(2)` states Tomasello’s exact signature thesis on **intentionality + Ratchet Effect**.',
          },
          1: {
            trapName: 'Missed Primate Preadaptation',
            whyTempting: 'Focuses strictly on human ontogeny.',
            refutation: 'Statement `(1)` summarizes Seyfarth & Cheney’s (`2018`) core finding in *The Social Origins of Language*.',
          },
          3: {
            trapName: 'Inverted Chomskyan Attribution',
            whyTempting: 'Attaches Universal Grammar nativism onto anti-nativist social evolutionists.',
            refutation: 'Statement `(3)` diametrically opposes both Seyfarth & Cheney (`who show social cognition precedes speech`) and Tomasello (`who argues grammar is constructed culturally without UG`)!',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Tomasello (1999): Three Timescales & Why Only Humans Ratchet Culture',
        sourceAnchor: 'Michael Tomasello (1999), The Cultural Origins of Human Cognition (DU syllabus Ch. 8)',
        stem: '**Assertion (`A`):** According to **Michael Tomasello (1999)**, humans achieved vast cognitive differences from other great apes (`tools, mathematics, complex grammar`) across relatively brief evolutionary time **without** evolving dozens of separate genetic modules for each cultural domain.\n**Reason (`R`):** A single biological adaptation—**understanding conspecifics as intentional mental agents**—unlocked **historical cultural time (`The Ratchet Effect`)** and **ontogenetic cultural learning**, allowing innovations to accumulate faithfully across generations.',
        options: [
          'Both `A` and `R` are true, yet `R` is NOT the correct explanation of `A`.',
          '`A` is true, yet `R` is false.',
          '`A` is false, yet `R` is true.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Both `A` and `R` articulate Tomasello’s (`1999`) celebrated temporal synthesis (`Phylogenetic × Historical × Ontogenetic`)**: biological evolution (`~6 million years`) lacked time to hand-wire separate math or grammar modules (`A`), because **one pivotal adaptation for shared intentionality** harnessed **cultural ratcheting** across generations (`R`)!',
        teachingTakeaway: '**Too little time for dozens of gene modules (`A`) ⇒ Solved by ONE social-cognitive key unlocking the Cultural Ratchet (`R`)**!',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected Reasoning Slip',
            whyTempting: 'Sees both facts without grasping Tomasello’s timescale puzzle.',
            refutation: 'Harnessing historical cultural accumulation via intentionality (`R`) directly solves the biological timescale puzzle (`A`).',
          },
          1: {
            trapName: 'Emulation-Equivalence Error',
            whyTempting: 'Assumes apes already perform full human-grade cumulative ratcheting.',
            refutation: 'Tomasello contrasts primate **individual learning / emulation** sharply against human **imitative cultural ratcheting**.',
          },
          2: {
            trapName: 'Massive Modularity Assumption',
            whyTempting: 'Presumes hundreds of isolated evolutionary psychology modules.',
            refutation: 'Tomasello (`1999`) argues precisely *against* massive isolated evolutionary modules via his single-key cultural ratchet model!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Classical Cognitivism vs. Phenomenological-Enactive Critiques',
        instruction: 'Match each **Unit 1 theorist or concept** (`Column A`) to its exact **core thesis** (`Column B`).',
        columnAHeader: 'Unit 1 Theorist / Concept',
        columnBHeader: 'Exact Philosophical Thesis',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Heil (2013 Ch. 7): RTM / Mentalese',
            right: 'Beliefs and thoughts are computational relations to combinatorial internal symbols acting as syntactic engines mimicking semantic engines',
            rationale: 'Summarizes Classical **Representational & Computational Theory of Mind (`Fodor`)**.',
          },
          {
            id: 'u1_m1_p2',
            left: 'Searle (1980): Chinese Room',
            right: 'Formal syntactic symbol manipulation never generates semantic understanding (`refuting Strong AI while preserving Weak AI`)',
            rationale: 'Establishes **Syntax ≠ Semantics** and **Biological Naturalism**.',
          },
          {
            id: 'u1_m1_p3',
            left: 'Harnad (1990): Hybrid Grounding',
            right: 'Tethering arbitrary symbols bottom-up via nonsymbolic iconic projections and connectionist categorical feature invariants',
            rationale: 'Escapes the **Chinese–Chinese dictionary merry-go-round** through sensorimotor grounding.',
          },
          {
            id: 'u1_m1_p4',
            left: 'Taylor (1993) & Wheeler (2008): Background / Zuhandenheit',
            right: 'Absorbed bodily coping against an unformalizable holistic horizon precedes detached theoretical Vorhandenheit reflection',
            rationale: 'Inverts Cartesian mediational epistemology using Heideggerian engaged agency.',
          },
          {
            id: 'u1_m1_p5',
            left: 'Thompson (2007): Autopoiesis & Sense-Making',
            right: 'Self-producing operationally closed living systems regulate viability adaptively, anchoring Life–Mind Continuity',
            rationale: 'Grounds Enactive cognition in biological autonomy (`Chs. 2–3`).',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Grounded Simulation & Dynamical Systems Theory',
        instruction: 'Match each **Unit 2 construct** (`Column A`) to its exact **explanatory mechanism** (`Column B`).',
        columnAHeader: 'Unit 2 Construct',
        columnBHeader: 'Explanatory Mechanism',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Barsalou (2008): Perceptual Symbol Systems',
            right: 'Concepts function as simulators reactivating partial modal sensorimotor, bodily, and introspective states rather than amodal codes',
            rationale: 'Explains **modality-switching costs** and **Action–Sentence Compatibility Effects**.',
          },
          {
            id: 'u2_m1_p2',
            left: 'Prinz & Barsalou (2000): Embodied Steering',
            right: 'Charting a middle path defending schematic modal representations against both disembodied amodalism and zero-representation extremism',
            rationale: 'Reconciles productive conceptual representation with sensorimotor grounding.',
          },
          {
            id: 'u2_m1_p3',
            left: 'Clark (2014 Ch. 7): Watt Governor & CRC',
            right: 'Coupled mechanical variables co-evolving continuously over time without sequential sense–compute–act representational stages',
            rationale: 'Illustrates **Continuous Reciprocal Causation** (`alongside representation-hungry caveats`).',
          },
          {
            id: 'u2_m1_p4',
            left: 'Keijzer (2002): Dynamical Terminological Critique',
            right: 'Warning that applying static internal end-station "representation" concepts to coupled dynamical agents obscures a true paradigm shift',
            rationale: 'Champions **behavioral dynamics** over confused representational compromises.',
          },
          {
            id: 'u2_m1_p5',
            left: 'Smith & Thelen (2003): A-not-B Dynamics',
            right: 'Perseverative infant reaching emerging from competing motor habit traces, decaying visual cues, posture, and wrist-weights',
            rationale: 'Demonstrates **soft assembly** and **variability as transition fuel**.',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Connectionism / PDP & The Classicist Debate',
        instruction: 'Match each **Unit 3 PDP principle or debate term** (`Column A`) to its exact **cognitive role** (`Column B`).',
        columnAHeader: 'Unit 3 Principle / Term',
        columnBHeader: 'Exact Cognitive Role',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Weighted Connections vs. Activations',
            right: 'Long-term statistical memory stored across inter-unit synaptic strengths versus transient active patterns across units',
            rationale: 'Defines **PDP memory architecture** (`Clark 2014 Ch. 4`; `McClelland & Cleeremans 2009`).',
          },
          {
            id: 'u3_m1_p2',
            left: 'Graceful Degradation',
            right: 'Smooth, gradual decline in performance under neural damage or noisy inputs due to overlapping distributed encoding',
            rationale: 'Contrasts sharply against brittle localist GOFAI memory pointers.',
          },
          {
            id: 'u3_m1_p3',
            left: 'Parallel Constraint Satisfaction',
            right: 'Simultaneous weighted settling across competing contextual cues to recover complete patterns or coherent interpretations',
            rationale: 'Models ambiguous disambiguation and **graded conscious coalitions**.',
          },
          {
            id: 'u3_m1_p4',
            left: 'Systematicity & Mere Implementation',
            right: 'Fodor & Pylyshyn’s dilemma claiming associative nets either fail combinatorial thought or merely wire up Classical RTM',
            rationale: 'Central philosophical obstacle addressed in **Clark (2014 Ch. 4)**.',
          },
          {
            id: 'u3_m1_p5',
            left: 'Tensor-Product Representations (Smolensky)',
            right: 'Encoding combinatorial role–filler bindings directly inside continuous vector spaces while keeping distributed similarity metrics',
            rationale: 'Allows structured PDP to escape **Mere Implementation** cleanly.',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Penetration, Intersubjectivity, Mirror Language & Cultural Ratchet',
        instruction: 'Match each **Unit 4 theorist/mechanism** (`Column A`) to its exact **empirical-philosophical breakthrough** (`Column B`).',
        columnAHeader: 'Unit 4 Theorist / Mechanism',
        columnBHeader: 'Empirical-Philosophical Breakthrough',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Vetter & Newen (2014): Predictive Cascade',
            right: 'Early top-down feedback to V1 refutes strict Fodorian encapsulation while partially independent cascade levels preserve perception',
            rationale: 'Balances empirical **Cognitive Penetration** against radical collapse.',
          },
          {
            id: 'u4_m1_p2',
            left: 'Ratcliffe (2008): Embodied Intersubjectivity',
            right: 'Rejecting hidden-mind Cartesian premises of Theory-Theory and Simulation-Theory in favor of direct perceptual relatedness',
            rationale: 'Synthesizes phenomenology (`Husserl/Heidegger/Merleau-Ponty`) with social neuroscience.',
          },
          {
            id: 'u4_m1_p3',
            left: 'Arbib & Rizzolatti (1997): Area F5 Parity',
            right: 'Macaque manual grasping mirror neurons homologous to Broca’s area suggest language evolved from action-gesture parity',
            rationale: 'Foundational **Mirror System Hypothesis** (`"Language within grasp"`).',
          },
          {
            id: 'u4_m1_p4',
            left: 'Gallese (2008): Neural Exploitation',
            right: 'Co-opting ancient premotor simulation circuits to ground social attunement and somatotopic linguistic comprehension',
            rationale: 'Links mirror neurons directly to **Embodied Simulation** semantics.',
          },
          {
            id: 'u4_m1_p5',
            left: 'Seyfarth & Cheney (2018) + Tomasello (1999)',
            right: 'Pre-linguistic primate combinatorial social tracking (`kin × rank`) plus human shared intentionality driving the Cultural Ratchet Effect',
            rationale: 'Completes the evolutionary–developmental–cultural synthesis of human language.',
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
          'Contrast **John Searle’s (1980)** *Chinese Room* critique of Strong AI with **Stevan Harnad’s (1990)** proposed solution to **The Symbol Grounding Problem**.',
        keyTermsToInclude: [
          'Weak AI vs. Strong AI',
          'Syntax ≠ Semantics (Intrinsic Intentionality)',
          'Chinese–Chinese Dictionary Merry-Go-Round',
          'Iconic & Categorical Representations (Connectionist Invariants)',
          'Hybrid Bottom-Up Grounding',
        ],
        answerOutline: [
          'State **Searle’s (`1980`) thesis**: formal syntactic rule manipulation (`even passing Turing Tests`) never creates semantic understanding (**Strong AI false; Weak AI useful**), resisting Systems and Robot replies via **Biological Naturalism**.',
          'Present **Harnad’s (`1990`) Symbol Grounding Problem**: ungrounded symbol-to-symbol lookup resembles learning Chinese solely from a monolingual Chinese–Chinese dictionary (`circular regress`).',
          'Highlight the decisive divergence: whereas **Searle** denies *any* computational robot captures meaning, **Harnad** proposes **hybrid bottom-up grounding**—nonsymbolic **iconic projections** → **connectionist categorical invariants** → **elementary grounded symbols** supporting **compositional symbols (`"zebra = horse + stripes"`)**.',
        ],
        modelAnswer:
          'Both **John Searle (1980)** and **Stevan Harnad (1990)** expose a fatal semantic deficit inside Classical Cognitivism (**Heil 2013 Ch. 7**): pure formal symbol manipulation (`syntax`) lacks intrinsic meaning (`semantics`). In Searle’s **Chinese Room**, an English speaker following an English rulebook matches Chinese characters perfectly without understanding Chinese—refuting **Strong AI** (`running a program = having a mind`) while leaving **Weak AI** (`computers as simulation tools`) intact. Even attaching robotic cameras (**Robot Reply**) merely pipes extra uninterpreted symbols inside the room; Searle concludes genuine **intrinsic intentionality** requires specific causal powers of **biological brains**.\n\n**Stevan Harnad (1990)** sharpens this impasse as **The Symbol Grounding Problem** via his **Chinese–Chinese dictionary merry-go-round**: looking up meaningless symbols solely in terms of other arbitrary symbols traps meaning outside the system (`parasitic on human interpreters`). Crucially, however, Harnad **rejects Searle’s biological pessimism**! Instead, Harnad outlines a **hybrid connectionist–symbolic solution** that grounds symbols bottom-up: **(1)** sensory transducers capture nonsymbolic **iconic representations**; **(2)** **connectionist neural nets** extract invariant **categorical representations** (`e.g. horse, stripes`); and **(3)** elementary symbols attach causally to those invariants, allowing higher compositional strings (`"zebra = horse + stripes"`) to inherit genuine grounded meaning.',
        examinerNote:
          'Reward sharp precision distinguishing **Searle’s categorical rejection of computational robotics** from **Harnad’s optimistic hybrid bottom-up grounding (`Iconic + Categorical PDP + Symbolic`)**.',
        sourceAnchor: 'John R. Searle (1980), BBS 3(3): 417–457; Stevan Harnad (1990), Physica D 42: 335–346',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the shift from **Classical Cognitivism (`Heil 2013 Ch. 7`, `Searle 1980`, `Harnad 1990`)** to **Heideggerian and Enactive Cognitive Science (`Wheeler & Kiverstein 2008 Ch. 1`, `Taylor 1993`, `Thompson 2007 Chs. 2–3`)**, assessing whether **engaged coping and biological autopoiesis** can account for abstract offline cognition.',
        keyTermsToInclude: [
          'Representational Theory of Mind (Mentalese / Syntactic Engine)',
          'Chinese Room & Symbol Grounding Regress',
          'Ready-to-Hand (Zuhandenheit) vs. Present-at-Hand (Vorhandenheit)',
          'Engaged Agency & Holistic Background (Taylor 1993)',
          'Autopoiesis, Operational Closure & Adaptive Sense-Making (Thompson 2007)',
          'Dreyfus vs. Wheeler (Action-Oriented Representation & Offline Scaling)',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 1’s paradigm crisis**—how Classical Computationalism’s computer metaphor runs aground on semantics, context, and disembodiment.',
          '**Part 1 — Classical Architecture & Internal Crises**: Outline **Heil (`2013 Ch. 7`)** (`RTM`, `Mentalese`, syntactic engine mimicking semantic engine), **Searle (`1980`)** (`Syntax ≠ Semantics`), and **Harnad (`1990`)** (`Symbol Grounding dictionary loop`).',
          '**Part 2 — Heideggerian Engaged Agency (`Wheeler & Kiverstein 2008`; `Taylor 1993`)**: Contrast Cartesian mediational spectator models with **Dasein’s smooth coping (`Zuhandenheit`)**, breakdown-driven **present-at-hand (`Vorhandenheit`)**, and **Taylor’s holistic Background** (`explaining GOFAI’s Frame Problem`).',
          '**Part 3 — Biological Enactivism (`Thompson 2007 Chs. 2–3`)**: Reconstruct **Autopoiesis**, **Operational Closure (`thermodynamically open`)**, **Adaptivity**, and **Sense-Making**, anchoring **Life–Mind Continuity**.',
          '**Part 4 — Critical Evaluation (`Offline Scaling & Wheeler’s Middle Way`)**: Assess Classical objections (`abstract planning, mathematics, systematic thought`) via the **Dreyfus vs. Wheeler (`2008`)** split (`radical anti-representationalism vs. action-oriented representations`).',
        ],
        modelAnswer:
          '**1. First-Generation Foundations and the Semantic Crisis (`Heil 2013`, `Searle 1980`, `Harnad 1990`):** First-generation cognitive science modeled human intelligence directly on the digital computer—a paradigm given canonical philosophical articulation in **John Heil’s (2013, Ch. 7)** account of the **Representational Theory of Mind (`RTM`)**. Under RTM (`developed prominently by Jerry Fodor`), propositional attitudes such as believing or desiring consist in functional-computational relations to discrete internal mental representations written in a **Language of Thought (`Mentalese`)**. Minds act as **syntactic engines mimicking semantic engines**: purely physical neural or computational mechanisms transform symbol shapes (`syntax`) according to formal algorithmic rules in ways that systematically preserve external truth and reference (`semantics`), thereby accounting for the **productivity** (`infinite novel thoughts from finite primitives`) and **systematicity** (`"John loves Mary" ↔ "Mary loves John"`) of rational thought.\n\nYet two devastating internal critiques revealed that formal symbol shuffling fails to secure genuine **meaning (`intentionality`)**. First, **John Searle’s (1980)** celebrated *Chinese Room* thought experiment imagines a monolingual English speaker locked inside a room using an English rulebook to correlate Chinese characters purely by physical shape. Although the room passes the Chinese **Turing Test** indistinguishably, the operator understands nothing of the stories. Searle concludes that **syntax alone is never sufficient for semantics**, refuting **Strong AI** (`the claim that instantiating a computer program literally constitutes a mind`) while endorsing **Weak AI** (`computers as empirical simulation tools`). Against the **Systems Reply** (`"the whole room understands"`) and **Robot Reply** (`"hook cameras and limbs to the computer"`), Searle insists that even memorizing the rulebook or feeding digitized camera signals still delivers only uninterpreted syntactic inputs; genuine **intrinsic intentionality** requires the specific biological causal powers of living brains (**Biological Naturalism**).\n\nSecond, **Stevan Harnad (1990)** diagnosed **The Symbol Grounding Problem**: if a formal system defines symbols strictly in terms of other arbitrary symbols, meaning stays trapped in an endless **Chinese–Chinese dictionary merry-go-round**, dependent parasitically on outside human interpreters. Unlike Searle’s biological pessimism, however, Harnad proposed a **hybrid connectionist–symbolic escape**: sensory transducers generate continuous nonsymbolic **iconic representations**; **connectionist neural networks** learn invariant **categorical representations** (`distinguishing horses from stripes`); and elementary symbols tether causally onto those invariants so higher-order compositional strings (`"zebra = horse + stripes"`) inherit intrinsic bottom-up grounding.\n\n**2. The Heideggerian Phenomenological Inversion (`Wheeler & Kiverstein 2008`; `Taylor 1993`):** While Searle and Harnad exposed semantic emptiness within computationalism, **Heideggerian Cognitive Science** attacks the deeper **Cartesian mediational premise** uniting classical philosophy and GOFAI alike. In *"Engaged Agency and Background in Heidegger"* (**1993, pp. 317–336**), **Charles Taylor** dismantles **mediational epistemology**—the picture of an isolated subject accessing an objective external world solely via internal representational intermediaries. Taylor shows that basic spatial orientations (`up/down`, `near/far`) and practical meanings (`graspable`, `threatening`) exist constitutively for **bodily engaged agents** coping within an environment. Crucially, explicit propositional beliefs and representations remain intelligible *only* against **The Background**: an unarticulated, holistic horizon of bodily skills, social norms, and shared practices (`Heidegger’s pre-understanding / Wittgenstein’s forms of life`). Because the Background is fundamentally **holistic and tacit**, it resists atomistic decomposition into finite lists of context-free GOFAI facts and rules—illuminating why classical AI stalls repeatedly on contextual relevance (**The Frame Problem**).\n\n**Michael Wheeler & Julian Kiverstein (2008, Ch. 1)** translate Heidegger’s *Being and Time* directly into architectural cognitive science through the contrast between **ready-to-hand (`Zuhandenheit`)** and **present-at-hand (`Vorhandenheit`)**. In everyday **Dasein** (`Being-in-the-world`), primary intelligence unfolds as **smooth, absorbed practical coping**: a skilled carpenter hammering a nail does not mentally calculate detached physical properties of a wooden-and-steel object (`IF handle angle = 30° THEN strike`). Instead, the hammer withdraws into **phenomenological transparency**, acting seamlessly alongside the hand within an integrated field of **affordances**. Detached thematic representations of isolated objects bearing context-independent predicates (**present-at-hand / `Vorhandenheit`**) emerge **derivatively** only upon **equipmental breakdown (`Unzuhandenheit`)**—when the hammer head flies off or goes missing—or during detached scientific reflection. Classical Cognitivism thus inverts human phenomenology by treating rare, breakdown-induced *present-at-hand* inspection as the primary engine of cognition.\n\n**3. Biological Autonomy and Enactive Sense-Making (`Thompson 2007 Chs. 2–3`):** **Evan Thompson’s *Mind in Life* (`2007, Chs. 2–3`)** anchors this phenomenological turn inside **autonomous living biology** via the **Enactive Life–Mind Continuity Thesis**, decisively rejecting substrate-neutral software functionalism. In Chapter 2, Thompson characterizes living organisms (`down to single biological cells`) as **autopoietic systems**: self-producing networks of biochemical processes that continuously regenerate their own internal components and semi-permeable spatial boundary. Crucially, **operational closure** denotes internal self-specifying recursive organization (`network processes produce the very network that maintains them`), which **requires continuous thermodynamic openness** to environmental matter and energy rather than solipsistic isolation.\n\nIn Chapter 3, Thompson demonstrates how autopoiesis coupled with **adaptivity**—an organism’s capacity to sense and regulate its internal and interactive dynamics relative to norms of metabolic viability—generates **intrinsic teleology, agency, and sense-making**. When a motile bacterium swims up a sucrose gradient while avoiding noxious toxins (**chemotaxis**), it transforms chemically neutral molecules into **meaningful biological valence (`food vs. poison`)**. Cognition is therefore neither passive representational mirroring of a pre-given world nor arbitrary symbol pushing; it is **embodied, autonomous, enacted sense-making** continuous with the self-organizing dynamics of life itself.\n\n**4. Critical Evaluation: Offline Scaling and the Representation Compromise:** Critics from **Classical RTM (`Fodor`)** and contemporary **Extended / Situated Cognitive Science (`Wheeler 2005`, `Clark`)** raise a formidable **scale-up objection**: smooth hammering, engaged Background coping, and bacterial chemotaxis operate in tightly coupled real-time environments, yet humans also prove abstract mathematical theorems, plan distant future careers, and reason about absent counterfactual worlds (`"representation-hungry"` tasks). Here **Wheeler & Kiverstein (2008 Ch. 1)** spotlight a decisive internal debate within Heideggerian cognitive science itself: **Radical Dreyfusians** (`Hubert Dreyfus`) insist absorbed skilled coping leaves zero room for neural representations or computational modeling, whereas **Wheeler’s Naturalized Heideggerianism** argues that integrating **action-oriented representations**, **embodied simulations (`Unit 2`)**, and **dynamical systems** preserves Heidegger’s anti-Cartesian insights while empowering cognitive science to explain both fluid online engagement and abstract offline thought.',
        examinerNote:
          'Top-band essays seamlessly weave **all six Unit 1 texts** (`Heil, Searle, Harnad, Wheeler & Kiverstein, Taylor, Thompson`), clarify **operational closure ≠ thermodynamic isolation**, and address the **Dreyfus vs. Wheeler representation debate**.',
        sourceAnchor: 'Unit 1 Full Synthesis: Heil (2013); Searle (1980); Harnad (1990); Wheeler & Kiverstein (2008); Taylor (1993); Thompson (2007)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Lawrence Barsalou’s (`2008`) *Grounded Cognition / Perceptual Symbol Systems*** and clarify why **Prinz & Barsalou (`2000`)** steer a middle course for *embodied representation*.',
        keyTermsToInclude: [
          'Amodal Symbols vs. Modal Simulations',
          'Simulators & Conjunctive Association Zones',
          'Modality-Switching Costs & Action–Sentence Compatibility Effect',
          'Bodily States & Situated Action',
          'Middle Course (Against Both Amodalism & Anti-Representationalism)',
        ],
        answerOutline: [
          'Define **Grounded Cognition (`Barsalou 2008`)**: rejects arbitrary **amodal symbols** (`GOFAI`), rooting thought in **modal neural simulations**, **bodily states**, and **situated action**.',
          'Explain **Perceptual Symbol Systems (`PSS`)**: conjunctive association neurons record sensorimotor/introspective patterns as **simulators** that dynamically generate partial **simulations** (`distinct from conscious daydreaming!`), backed by **Modality-Switching Costs** and **ACE**.',
          'State **Prinz & Barsalou’s (`2000`) middle course**: preserving **embodied representations** capable of schematic abstraction and productivity while avoiding both disembodied Mentalese and extreme anti-representationalism.',
        ],
        modelAnswer:
          'In *"Grounded Cognition"* (`2008`), **Lawrence Barsalou** challenges standard cognitive theories claiming concepts are stored as **amodal, arbitrary symbol structures** completely divorced from the brain’s sensory and motor regions. Instead, **Grounded Cognition** encompasses **modal neural simulations (`Perceptual Symbol Systems / PSS`)**, **bodily states**, and **situated environmental action**. During experience, sensory, motor, and introspective cortices activate together while **conjunctive association areas** capture patterns into dynamic **simulators**; later conceptual processing or word comprehension triggers partial, predominantly unconscious **modal re-enactments (`simulations`)**. Empirical signatures—such as **modality-switching costs** (`slowing when shifting from visual to auditory property verification`) and the **Action–Sentence Compatibility Effect (`ACE`)**—directly contradict amodal predictions.\n\nCrucially, **Jesse Prinz & Lawrence Barsalou (`2000`)** steer a careful **middle course** between two extremes: rejecting **disembodied amodal symbols** on one side, while resisting **radical anti-representationalists** (`who deny internal representations exist altogether`) on the other. By defending **schematic, selective, combinatorial modal representations**, they show embodied simulations support abstraction, type–token distinction, and conceptual productivity.',
        examinerNote:
          'Verify accurate separation of **modal simulations** from *conscious mental pictures*, plus the **two poles** avoided in Prinz & Barsalou (2000).',
        sourceAnchor: 'Barsalou (2008), Annual Review of Psychology 59: 617–645; Prinz & Barsalou (2000)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'How does **Dynamic Systems Theory (`Clark 2014 Ch. 7`; `Keijzer 2002`)** transform classical cognitive explanation, and how do **Smith & Thelen (`2003`)** apply it to resolve Piaget’s **A-not-B Error**?',
        keyTermsToInclude: [
          'Watt Centrifugal Governor & Differential Equations',
          'Continuous Reciprocal Causation (CRC) & State Space / Attractors',
          'Keijzer’s Critique of Static Representation',
          'Representation-Hungry Tasks (Clark 2014 Ch. 7)',
          'Soft Assembly & Multi-Causal A-not-B Dynamics (Smith & Thelen 2003)',
        ],
        answerOutline: [
          'Contrast **GOFAI** (`discrete sequential computation over internal representations`) against **DST (`Clark 2014 Ch. 7`)**: **Watt Governor**, differential equations, **state space / attractors**, and **Continuous Reciprocal Causation (`CRC`)** across brain–body–world.',
          'Examine the **Representation Debate**: **Keijzer (`2002`)** warns against blurring static *"end-station"* representations with dynamical behavioral coupling, while **Clark (`2014 Ch. 7`)** flags **"representation-hungry"** decoupled tasks (`counterfactuals / future planning`).',
          'Reconstruct **Smith & Thelen’s (`2003`) A-not-B analysis**: perseverative infant reaching emerges from **soft assembly** (`motor-memory peak at A` competing against decaying `visual cue at B` + **posture & wrist-weight dynamics**), turning **variability into transition mechanism**.',
        ],
        modelAnswer:
          'Whereas Classical Cognitivism pictures intelligence as a serial digital computer executing discrete `Sense → Represent → Compute → Act` algorithms over internal symbols, **Dynamical Systems Theory (`DST`)** models cognition as a set of quantitative variables evolving continuously in real time across brain, body, and environment (**Andy Clark 2014, Ch. 7**). Drawing on Tim van Gelder’s celebrated **Watt Centrifugal Governor**, Clark illustrates **Continuous Reciprocal Causation (`CRC`)**: weighted governor arms bolted to a steam spindle and engine throttle speed co-evolve smoothly through coupled physical feedback governed by **differential equations**, regulating steam velocity reliably without sensors encoding numbers, internal memories, or symbolic `IF–THEN` rules. Rather than discrete rule steps, DST explains behavior geometrically through **state spaces**, **trajectories**, and **attractor basins** spanning the entire coupled organism–environment system.\n\n**1. The Dynamical Representation Debate (`Keijzer 2002` vs. `Clark 2014 Ch. 7`):** Does embracing DST eliminate mental representations completely? **Fred Keijzer (`2002, pp. 275–288`)** warns sharply against smoothing over this conceptual rupture: traditional cognitive science defines representations as static internal codes serving as passive sensory end-stations and motor starting points (`mirroring external facts inside the skull`). In dynamical and embodied systems, however, internal neural activity operates inside temporally extended **sensorimotor behavioral dynamics** coupled continuously to action. Stretching the word `"representation"` to cover coupled dynamical trajectories hides a genuine **paradigm shift**, prompting Keijzer to advocate fresh non-representational dynamical terminology. **Andy Clark (`2014 Ch. 7`)**, by contrast, defends a more pluralistic boundary: while pure coupled dynamics captures fluid real-time sensorimotor skills brilliantly, higher human thought regularly tackles **"representation-hungry" problems**—reasoning about **absent, distal, abstract, or counterfactual states** (`e.g. planning tomorrow’s travel or recalling last year’s mistake`, where continuous physical coupling with the target is impossible)—requiring internal **action-oriented or minimal representations** alongside DST (`aligning with Prinz & Barsalou 2000`).\n\n**2. Developmental Dynamics & Resolving the A-not-B Error (`Smith & Thelen 2003`):** **Linda Smith & Esther Thelen (`2003, pp. 343–348`)** demonstrate DST’s empirical explanatory power by overturning Piaget’s classical interpretation of the infant **A-not-B reaching error**. In Piaget’s task, 8-to-10-month-old infants repeatedly uncover a toy hidden at location `A`, then watch attentively as the toy is visibly hidden at location `B`, yet after a brief 3-second delay reach mistakenly straight back to empty `A`. Classical cognitivism blamed a missing static `"object-permanence concept"` or immature prefrontal inhibition module.\n\nSmith & Thelen instead explain reaching as **soft assembly**: emergent coordination across heterogeneous, multi-causal bodily and environmental processes unfolding across nested timescales. Repeated successful reaches build a strong **slow-timescale motor-habit attractor peak at `A`**, which competes in a dynamic neural–motor field against the **fast-decaying visual perceptual cue at `B`** (`fading over the 3-second delay`). Decisively, simply **standing the infant upright** (`changing posture between A and B trials`) or **strapping light weights onto the infant’s wrists** alters proprioceptive dynamics enough to disrupt the `A` motor bias and **eliminate the error immediately** without teaching any new abstract concept! Equally, DST reframes **behavioral trial-to-trial variability** not as experimental `"noise"`, but as essential **destabilizing energy** marking attractor transitions where novel developmental skills emerge.',
        examinerNote:
          'Check for accurate integration of **CRC / Watt Governor (`Clark`)**, **Keijzer’s terminological warning (`2002`)**, **representation-hungry caveats**, and **posture/wrist-weight perturbation (`Smith & Thelen 2003`)**.',
        sourceAnchor: 'Clark (2014), Mindware, Ch. 7; Keijzer (2002); Smith & Thelen (2003), TICS 7(8): 343–348',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Outline the core architectural differences between **Classical Symbolic AI (`GOFAI`)** and **Parallel Distributed Processing (`PDP / Connectionism`)**, highlighting **graceful degradation** and **parallel constraint satisfaction** (**Clark 2014 Ch. 4**; **McClelland & Cleeremans 2009**).',
        keyTermsToInclude: [
          'Serial Rule Manipulation vs. Parallel Distributed Units',
          'Localist Address Storage vs. Connection Weights',
          'Graceful Degradation & Content-Addressable Memory',
          'Parallel Constraint Satisfaction',
          'Experience-Driven Weight Learning & Graded Consciousness',
        ],
        answerOutline: [
          'Contrast **GOFAI** (`serial execution of explicit discrete symbol rules in address-indexed memory`) with **PDP (`Clark 2014 Ch. 4`; `McClelland & Cleeremans 2009`)**: simple parallel units storing active states in **distributed activation patterns** and long-term knowledge in **adaptable connection weights**.',
          'Explain **Graceful Degradation** (`smooth tolerance to damage/noise`) and **Content-Addressable Pattern Completion** (`retrieving whole patterns from partial cues`).',
          'Explain **Parallel Constraint Satisfaction** (`simultaneous settling across soft competing cues`) and **McClelland & Cleeremans’s (`2009`)** emphasis on **mechanisms of learning & graded consciousness**.',
        ],
        modelAnswer:
          '**Classical Symbolic AI (`GOFAI`)** processes discrete language-like symbols sequentially (`one rule at a time`) using explicit programmer-coded `IF–THEN` instructions and isolated local memory addresses. By contrast, **Parallel Distributed Processing (`PDP` / Connectionism)** models human cognition as networks of simple, interconnected neuron-like units firing simultaneously (**Clark 2014 Ch. 4**; **McClelland & Cleeremans 2009**): active mental states consist of **distributed patterns of activation**, while long-term knowledge resides across **weighted connections** adjusted gradually through experience (`learning algorithms`).\n\nThis subsymbolic distributed design yields biological properties alien to brittle GOFAI: *(1)* **Graceful Degradation**—because no single unit monopolizes a concept, losing neurons or adding noise degrades output smoothly rather than crashing catastrophically; *(2)* **Content-Addressable Pattern Completion**—partial or noisy cues restore full prototypes automatically; and *(3)* **Parallel Constraint Satisfaction**—soft excitatory and inhibitory weights integrate competing cues simultaneously (`e.g. disambiguating blurred letters`), while **McClelland & Cleeremans (`2009`)** show how weak transient activations drive implicit learning whereas strong, sustained coalitions underpin conscious awareness.',
        examinerNote:
          'Reward crisp architectural contrast (`Activations vs. Weights`, `Parallel Constraint Satisfaction`, `Graceful Degradation`) grounded accurately in both Unit 3 readings.',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4; McClelland & Cleeremans (2009), pp. 155–159',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Reconstruct **Fodor & Pylyshyn’s Systematicity Challenge** against Connectionism and critically evaluate how **Andy Clark (`2014 Ch. 4`)** assesses connectionist attempts to escape the **"Mere Implementation"** dilemma.',
        keyTermsToInclude: [
          'Systematicity, Productivity & Compositionality',
          'Combinatorial Constituent Syntax',
          'The "Mere Implementation" Dilemma',
          'Radical / Quasi-Systematicity Connectionism',
          'Smolensky’s Tensor-Product Representations & Language Scaffolding',
        ],
        answerOutline: [
          'Define **Systematicity** (`if a thinker can entertain "John loves Mary", she can systematically entertain "Mary loves John"`), showing why **Fodor & Pylyshyn** claim it requires **combinatorial constituency**.',
          'Present the **Dilemma (`Clark 2014 Ch. 4`)**: either PDP lacks combinatorial structure (`failing Systematicity`) OR it constructs structure (`becoming Mere Implementation of Classical RTM`).',
          'Evaluate **three Connectionist replies (`Clark 2014 Ch. 4`)**: *(1)* **Quasi-Systematicity / Prototype Sensitivity** (`real cognition isn’t pure rigid logic!`); *(2)* **Smolensky’s Tensor Products** (`encoding structured role–filler bindings directly in distributed vectors without Classical token-copying`); *(3)* **Hybrid / External Linguistic Scaffolding**.',
        ],
        modelAnswer:
          'In *Mindware* Chapter 4 (`2014`), **Andy Clark** dissects cognitive science’s most rigorous theoretical dispute between **Classical Symbolic Cognitivism (`RTM`)** and **Parallel Distributed Processing (`PDP`)**: **Jerry Fodor & Zenon Pylyshyn’s (1988) Systematicity & Compositionality Challenge**.\n\n**1. The Classicist Dilemma (`Fodor & Pylyshyn`):** Human thought exhibits **Productivity** (`generating infinitely many novel thoughts from finite ingredients`) and **Systematicity**—cognitive capacities come intrinsically bound in structured families, such that any thinker genuinely capable of entertaining *"John loves Mary"* automatically understands *"Mary loves John"*. According to Fodor & Pylyshyn, explaining systematicity non-accidentally requires **combinatorially structured internal representations** (`Mentalese`) composed of discrete, movable constituent symbols assigned to syntactic slots (`Subject – Relation – Object`). Because simple unstructured associative networks merely link global input vectors to output patterns (`blending constituents together into holistic superpositions without discrete slot-separability`), Fodor & Pylyshyn force a lethal **two-horned dilemma** onto Connectionism:\n- **Horn 1 (`Eliminative Failure`):** If PDP networks reject combinatorial constituency (`claiming no symbolic slots exist`), they fail systematically to generalize across unseen permutations (`empirically falsified as models of human thought`).\n- **Horn 2 (`Mere Implementation`):** If PDP networks construct internal machinery that faithfully mirrors syntactic constituent structure, then Connectionism ceases to be a **rival cognitive architecture**—becoming merely a **low-level biological hardware implementation** of Classical Mentalese (`just as silicon gates implement Python without altering computational theory`)!\n\n**2. Connectionist Escapes Evaluated by Clark (`2014 Ch. 4`):** Rather than conceding defeat, Clark examines three sophisticated PDP counter-strategies—drawing alongside **McClelland & Cleeremans (`2009`)** on adaptive statistical representation:\n- **Quasi-Systematicity & Empirical Realism:** Radical connectionists challenge Fodor’s idealized portrait of human thought as uniformly logical and context-free. Real human comprehension exhibits strong **prototype grading, statistical bias, and context-sensitivity** (`e.g. understanding "The child kicked the ball" vs. "The toddler kicked the bucket"`)—behaving *"quasi-systematically"* exactly as subsymbolic **parallel constraint satisfaction** predicts rather than rigid syntactic rules.\n- **Structured Subsymbolic Representations (`Smolensky’s Tensor Products` & Recurrent Nets):** Most decisively, **Paul Smolensky** proves continuous vector spaces can mathematically bind fillers to structural roles (`[Agent ⊗ John] + [Patient ⊗ Mary]`) inside distributed superposed patterns! Crucially, tensor-product networks escape **"Mere Implementation"** because their representations retain distinctively **subsymbolic causal properties** (`similarity metrics, graceful degradation, and prototype interference`) completely invisible at the classical symbol level.\n- **Hybrid Cultural Scaffolding (`Clark`):** Finally, Clark suggests biological brains operate primarily via subsymbolic **PDP pattern completion and weight-space learning** (`McClelland & Cleeremans 2009`), acquiring crisp classical systematicity **culturally** by learning and manipulating **external public language**—bridging Unit 3 seamlessly into Unit 4’s cultural evolution!',
        examinerNote:
          'Ensure crystal-clear statement of **both horns of Fodor & Pylyshyn’s dilemma** and why **Smolensky’s Tensor Products** avoid collapsing into *Mere Implementation*.',
        sourceAnchor: 'Andy Clark (2014), Mindware, Ch. 4 ("Connectionism"); McClelland & Cleeremans (2009)',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize **Petra Vetter & Albert Newen’s (`2014`)** empirical-philosophical case for **Cognitive Penetration in Visual Perception**, explaining how their **multi-level cascade** avoids erasing the Perception/Cognition boundary.',
        keyTermsToInclude: [
          'Cognitive Impenetrability / Fodorian Encapsulation',
          'Top-Down Feedback to Early Visual Cortex (V1)',
          'Predictive Coding',
          'Attention & Post-Perceptual Judgment Confounds',
          'Partially Independent Multi-Level Cascade',
        ],
        answerOutline: [
          'Define **Cognitive Penetration (`Vetter & Newen 2014`)**: top-down cognitive expectations, categories, or beliefs directly modulating early visual processing (`challenging Fodorian bottom-up encapsulation`).',
          'Cite key neuroscientific/empirical evidence: **dense anatomical feedback loops back to V1**, rapid temporal top-down modulation, and **predictive coding** (`expectation shifting perception of ambiguous or familiar stimuli like color/categories`).',
          'Explain their **theoretical safeguard**: rejecting strict impenetrability does **not** collapse perception into belief, because vision works via a **cascade of partially independent processing levels** disciplined by bottom-up prediction errors (`preserving stubborn illusions like Müller-Lyer`).',
        ],
        modelAnswer:
          'In *"Cognitive Penetration in Visual Perception"* (`Consciousness and Cognition 27: 62–75`, 2014), **Petra Vetter & Albert Newen** directly challenge classical **Fodorian cognitive impenetrability**—the claim that early visual modules process retinal input strictly bottom-up without influence from beliefs, expectations, or concepts. Marshaling structural neuroanatomy and psychophysics, they highlight **extensive top-down feedback fibers projecting downward from higher cortical regions back to early visual cortex (`including primary visual cortex V1`)**, showing temporally rapid semantic and contextual modulation (`aligning closely with **Bayesian Predictive Coding**`).\n\nCrucially, Vetter & Newen carefully separate genuine **cognitive penetration** from **overt spatial eye-attention shifts** (`which alter retinal input`) and **post-perceptual judgment bias**. Even more importantly, they reject the false dilemma between *"total Fodorian encapsulation"* and *"perception collapsing into wishful believing"*: instead, they propose a **multi-level cascade of partially independent processing stages**. Because bottom-up prediction errors continually constrain top-down cognitive priors, strong structural illusions (`like Müller-Lyer`) stay stubbornly intact while ambiguous or context-sensitive features admit genuine top-down penetration.',
        examinerNote:
          'Look for clean distinction from attention/judgment confounds plus accurate account of the **partially independent cascade** model.',
        sourceAnchor: 'Petra Vetter & Albert Newen (2014), Consciousness and Cognition 27: 62–75',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesize **Unit 4’s concrete case studies on Intersubjectivity and Language (`Ratcliffe 2008`, `Arbib & Rizzolatti 1997`, `Gallese 2008`, `Seyfarth & Cheney 2018`, `Tomasello 1999`)**, evaluating how they fulfill the **second-generation embodied–enactive–social paradigm** developed across **Units 1–3**.',
        keyTermsToInclude: [
          'Cartesian Mindreading (TT / ST) vs. Embodied Intersubjectivity (Ratcliffe 2008)',
          'Area F5 / Broca’s Homology & Mirror System Hypothesis (Arbib & Rizzolatti 1997)',
          'Embodied Simulation & Neural Exploitation Hypothesis (Gallese 2008)',
          'Pre-Linguistic Combinatorial Social Thought (Seyfarth & Cheney 2018)',
          'Shared Intentionality, Three Timescales & Cultural Ratchet Effect (Tomasello 1999)',
          'Cross-Unit Links (Harnad, Thompson, Barsalou, Clark/PDP)',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 4** as the empirical testbed proving human cognition (`perception, empathy, language`) isn’t an isolated computational module (`Unit 1`), but embodied, predictive, social, and cultural (`Units 2–3`).',
          '**Part 1 — Direct Intersubjectivity vs. Mindreading (`Ratcliffe 2008`)**: Critique **TT & ST** for assuming hidden inner minds behind neutral bodies; establish **phenomenological bodily perceptual relatedness (`Husserl, Heidegger, Merleau-Ponty`)** and caution against naive neuro-reductionism.',
          '**Part 2 — Mirror Neurons, Action Parity & Embodied Simulation (`Arbib & Rizzolatti 1997`; `Gallese 2008`)**: Present macaque **F5 ↔ Broca’s** manual gesture-to-language parity (`"Language within grasp"`) and Gallese’s **Neural Exploitation Hypothesis** (`grounding action verbs in motor simulation — solving Harnad’s Symbol Grounding via Barsalou’s Unit 2 simulations!`).',
          '**Part 3 — Social Preadaptations & Cultural Ratcheting (`Seyfarth & Cheney 2018`; `Tomasello 1999`)**: Reconstruct baboon **discrete combinatorial social cognition (`kin × rank`)** preceding speech and Tomasello’s **three timescales (`phylogenetic, historical, ontogenetic`)** where **shared intentionality** drives the **Ratchet Effect**.',
          '**Conclusion & Cross-Course Synthesis**: Integrate **Vetter & Newen (`2014`)** and Units 1–3 (`Heideggerian Background, Enactive Sense-Making, Grounded Simulation, DST, PDP`) into a unified portrait of human cognition.',
        ],
        modelAnswer:
          '**1. From Detached Symbol Machines to Social-Embodied Minds (`Units 1–4`):** Across Units 1–3, **DSE 16** systematically deconstructed Classical Cognitivism’s portrait of mind as an isolated digital computer manipulating amodal Mentalese syntax (`Heil 2013 Ch. 7; Searle 1980; Harnad 1990`). In its place, second-generation cognitive science built a continuous biological–dynamical–connectionist architecture: **Heideggerian engaged agency & holistic Background (`Wheeler & Kiverstein 2008; Taylor 1993`)**, **autopoietic sense-making (`Thompson 2007 Chs. 2–3`)**, **modal perceptual simulations (`Barsalou 2008; Prinz & Barsalou 2000`)**, **coupled continuous dynamics (`Clark 2014 Ch. 7; Keijzer 2002; Smith & Thelen 2003`)**, and **adaptive PDP neural weights (`Clark 2014 Ch. 4; McClelland & Cleeremans 2009`)**. **Unit 4** tests this embodied, dynamic architecture across concrete human capacities—**visual perception (`Vetter & Newen 2014`)**, **intersubjectivity (`Ratcliffe 2008`)**, and **the evolution and grounding of language (`Arbib & Rizzolatti 1997; Gallese 2008; Seyfarth & Cheney 2018; Tomasello 1999`)**—revealing human cognition as fundamentally predictive, motor-grounded, intersubjective, and culturally cumulative.\n\n**2. Intersubjectivity Beyond Detached Mindreading (`Ratcliffe 2008`):** Traditional analytic social cognition split between **Theory-Theory (`TT` — attributing hidden beliefs and desires via folk-psychological laws)** and **Simulation-Theory (`ST` — projecting private inner pretend-states onto others)**. In *"Phenomenology, Neuroscience, and Intersubjectivity"* (`2008, pp. 329–345`), **Matthew Ratcliffe** diagnoses their shared **Cartesian presupposition**: both assume other minds lurk unseen behind meaningless physical bodies (`forcing detached spectator inference`), echoing the exact mediational epistemology **Taylor (1993)** attacked in Unit 1! Drawing on **Husserl, Heidegger (`Mitsein` / being-with), Scheler, and Merleau-Ponty**, Ratcliffe argues primary intersubjectivity is **direct, embodied, second-personal perceptual encounter**: we directly perceive anger in a clenched posture or sorrow in a voice within a shared bodily world (`Leib`), prior to explicit theorizing. Simultaneously, Ratcliffe models rigorous interdisciplinary balance—warning neuroscientists against simplistic reductionism that equates sub-personal neural firing directly with lived second-person recognition.\n\n**3. Mirror Systems, Action Parity & Embodied Language (`Arbib & Rizzolatti 1997`; `Gallese 2008`):** Social neuroscience furnishes the sub-personal substrate for this embodied intersubjectivity through the discovery of **mirror neurons**. In *"Language within grasp"* (`1997, pp. 188–194`), **Michael Arbib & Giacomo Rizzolatti** show that neurons in macaque ventral premotor **Area F5** discharge both when a monkey executes a goal-directed manual grasp and when it passively observes another agent perform that grasp. Because **macaque Area F5 is the evolutionary homologue of human Broca’s area (`BA 44/45`)**, their **Mirror System Hypothesis** argues human language did *not* emerge directly from rigid, genetically constrained primate vocal cries; rather, it evolved from a **manual action-recognition parity system** bridging physical grasping (`"within grasp"`) through pantomime and protosign into spoken symbolic communication.\n\n**Vittorio Gallese (`2008`)** deepens this neuro-phenomenological synthesis through **Embodied Simulation** and **The Neural Exploitation Hypothesis**. First, automatic mirror-circuit resonance generates **intentional attunement** within a shared pre-reflective **"we-centric space"** (`supplying empirical grounding for Ratcliffe’s embodied relatedness`). Second, through **Neural Exploitation**, evolutionary adaptation co-opted ancient sensorimotor hand–mouth control networks to support linguistic semantics and syntax without losing their motor character: hearing action verbs such as `"grasp"`, `"bite"`, or `"kick"` triggers covert **somatotopic motor simulations** in premotor cortex! Notice how powerfully Gallese’s neurophysiology unifies Units 1, 2, and 4: **Embodied Simulation provides the concrete neural engine behind Barsalou’s (`2008`) Perceptual Symbol Systems (`Unit 2`) while grounding arbitrary linguistic tokens in sensorimotor experience—resolving Harnad’s (`1990`) Symbol Grounding Problem (`Unit 1`)**!\n\n**4. Primate Social Cognition & The Cultural Ratchet (`Seyfarth & Cheney 2018`; `Tomasello 1999`):** Yet how do mirror parity and motor simulations scale upward into recursive human syntax and cumulative science? **Robert Seyfarth & Dorothy Cheney (`2018, pp. 15–24`)** close the apparent chasm between animal calls and grammar through decades of wild vervet monkey and baboon playback experiments. While non-human primate vocal *production* remains relatively fixed and emotional, primate social *perception* tracks **individual identity, matrilineal kinship, and linear dominance rank** simultaneously—evaluating third-party social interactions through **discrete, combinatorial, rule-governed conceptual structures**. Consequently, **complex structured social cognition preceded and preadapted primate brains for language**, rather than language first creating combinatorial thought!\n\n**Michael Tomasello (`1999`)** completes the evolutionary–developmental picture by integrating **three timescales**: **phylogenetic (`biological`), historical (`cultural`), and ontogenetic (`individual development`)**. Why did only *Homo sapiens* generate calculus, complex institutions, and recursive grammar over just six million years since diverging from chimpanzees—far too brief for dozens of separate Chomskyan genetic modules? Tomasello identifies **one pivotal biological adaptation**: **understanding conspecifics as intentional mental agents like oneself**, emerging around **9–12 months** in **triadic joint attention** and true **imitative cultural learning**. Unlike apes’ individual trial-and-error or goal emulation, human cultural learning preserves innovations faithfully without slippage (**The Cultural Ratchet Effect**). Over historical millennia, the Ratchet transforms shared communication into diverse grammatical conventions—which human toddlers then construct dynamically during ontogeny via pattern-finding and intention-reading without innate Universal Grammar.\n\n**5. Critical Tensions and Comprehensive Verdict Across DSE 16:** Crucially, Unit 4’s synthesis does not gloss over remaining philosophical disputes. Modularists (`Firestone & Scholl`) press **Vetter & Newen (`2014`)** to ensure alleged top-down color or category effects do not secretly stem from subtle feature-based attention or post-perceptual reporting bias; phenomenologists (`Ratcliffe 2008`) caution against reducing genuine interpersonal moral recognition to blind F5 mirror discharges; and Chomskyan biolinguists counter **Tomasello (`1999`)** and **Seyfarth & Cheney (`2018`)** by asking why human children acquire recursive syntax effortlessly where ape peers fail. Yet **Vetter & Newen’s (`2014`)** multi-level **predictive visual cascade** (`top-down feedback to V1 balanced against bottom-up error constraint`), **Gallese’s (`2008`)** somatotopic motor simulation, and **Tomasello’s (`1999`)** single shared-intentionality key powering cultural ratcheting answer these challenges coherently. Taken as a whole, Units 1–4 demonstrate that human cognition is neither an ungrounded Mentalese dictionary inside a skull nor an isolated von Neumann chip, but a **living autopoietic (`Thompson`), practically engaged (`Wheeler/Taylor`), dynamically coupled (`Clark/Keijzer/Smith & Thelen`), plastically weighted (`McClelland & Cleeremans`), motor-simulating (`Barsalou/Gallese`), socially preadapted (`Seyfarth & Cheney`), and culturally ratcheted (`Tomasello`) mind**.',
        examinerNote:
          'First-class 20-mark essays integrate **all six Unit 4 essential texts** (`Vetter & Newen` included cleanly alongside `Ratcliffe`, `Arbib & Rizzolatti`, `Gallese`, `Seyfarth & Cheney`, `Tomasello`) and explicitly link **Embodied Simulation (`Gallese/Barsalou`)**, **Symbol Grounding (`Harnad`)**, and **Cultural Scaffolding (`Tomasello/Clark`)**.',
        sourceAnchor: 'Unit 4 & Full DSE 16 Synthesis: Vetter & Newen (2014); Ratcliffe (2008); Arbib & Rizzolatti (1997); Gallese (2008); Seyfarth & Cheney (2018); Tomasello (1999)',
      },
    ],
  },
};

export default suite;
