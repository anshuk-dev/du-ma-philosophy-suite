import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem3_dse_45',
  code: 'DSE 45',
  semester: 3,
  title: 'Ethics in Public Life',
  guideWords: 'DHARMA — INTEGRITY — ACCOUNTABILITY',
  orientation: {
    simpleOverview:
      'When someone steps into a position of public trust—as a civil servant, doctor, engineer, or manager—private goodwill is no longer enough. How do personal conscience, psychology, and public rules meet when real power is on the line? This course connects classic moral philosophy with everyday public service and workplace realities. First, we build a moral toolkit from Western ethical theories and Indian traditions like dharma (ethical duty) and niṣkāma karma (selfless action). Next, we study why people form biased attitudes, how moral reasoning matures, and why emotional intelligence matters for leaders. Then, we examine honesty, accountability, and global climate ethics in government, finishing with real workplace dilemmas like whistleblowing and conflicts of interest.',
    whatIsIt:
      'Ethics in Public Life investigates how classical moral philosophy, empirical moral psychology, and institutional governance converge whenever private conscience meets public power. Rather than treating ethics as an abstract parlor game about isolated dilemmas, this course traces an unbroken continuum from **human agency**—how intention, means, consequences, freedom, and *dharma* constitute moral action—through **moral psychology**—how attitudes, prejudices, developmental stages of justice reasoning, and emotional intelligence shape real decisions—into **public governance and professional workplaces**, where administrators, policy-makers, engineers, and corporate actors wield discretion affecting millions of lives and future generations.',
    whyItMatters:
      'Public institutions rarely fail solely because officials lack technical competence or statutory rules; they fail when **attitudes rationalize bias**, **administrative discretion drifts into corruptibility**, **individualist moral habits blind policy-makers to planetary harms like global warming**, and **workplace pressures divorce corporate roles from personal virtue**. Mastering both Indian (*dharma*, *puruṣārthas*, *niṣkāma karma*, *lokasaṅgraha*) and Western (virtue, deontology, utilitarianism, social contract) frameworks—alongside Katz’s attitude functions, Kohlberg’s moral stages, Goleman’s emotional intelligence, Sheeran’s administrative probity, Jamieson’s climate-policy critique, and Naagarazan’s professional codes—equips students and future public servants to diagnose ethical failures structurally and design accountable, humane institutions.',
    unitArc:
      '**Unit 1** (*Foundations of Ethics and Human Interface*) lays the normative and psychological bedrock: Rachels & Rachels establish the minimum conception of morality (reason + impartiality) across utilitarianism, Kantian autonomy/respect for persons, social contract, and Aristotelian virtue; Jadunath Sinha dissects the psychological determinants of voluntary action (motive vs. intention, means vs. ends, freedom and moral consciousness); and K. N. Tiwari synthesizes classical Indian ethics (*sādhāraṇa dharma* vs. *svadharma*, the four *puruṣārthas*, and the *Bhagavad Gītā*’s *niṣkāma karma* and *lokasaṅgraha*). **Unit 2** (*Attitude and Moral Psychology*) asks why moral knowledge often fails to produce moral behavior: Daniel Katz’s functional theory explains how attitudes serve utilitarian, ego-defensive, value-expressive, and knowledge needs (and how prejudice locks into ego-defense); Lawrence Kohlberg maps six invariant stages from pre-conventional self-interest to post-conventional universal principles; and Daniel Goleman demonstrates how self-awareness, self-regulation, empathy, and social skill convert abstract principles into emotionally intelligent leadership. **Unit 3** (*Ethics in Public Governance*) scales moral agency to statecraft and global policy: Patrick J. Sheeran philosophicaly grounds public values (integrity, empathy, impartiality, honesty, accountability), ethical discretion, and anti-corruption probity, while Dale Jamieson reveals why global warming shatters individualist causation models and demands a collective public-value paradigm shift. **Unit 4** (*Professional and Workplace Ethics*) brings public ethics into daily organizational practice: R. S. Naagarazan maps human values, professional inquiry, codes of conduct, conflicts of interest, whistleblowing, confidentiality, safety/risk, and CSR, reinforced by Robert C. Solomon’s Aristotelian corporate virtue, Rajendra Prasad’s levels of ethical commitment, Ashwani Peetush’s interconnected toleration, and Boxill & Boxill’s affirmative-action justice.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Moral, Psychological, and Administrative Vocabulary',
        competency:
          'Distinguish clearly between motive and intention (Sinha), *sādhāraṇa dharma* and *svadharma* (Tiwari), cognitive/affective/behavioral attitude components (Katz), pre-conventional vs. conventional reasoning (Kohlberg), core public values (Sheeran), and workplace conflicts of interest vs. whistleblowing (Naagarazan).',
        diagnosticCheck:
          'Can you explain why an agent’s *intention* encompasses both the chosen means and foreseen end whereas *motive* is the inner spring of desire, and define integrity vs. impartiality in public service?',
      },
      {
        tier: 'Intermediate',
        focus: 'Theoretical Mechanisms & Functional Diagnostics',
        competency:
          'Apply Rachels’s minimum conception of morality across utilitarian, Kantian, contractarian, and virtue tests; diagnose prejudice via Katz’s four attitude functions; map Kohlberg’s six stages and Goleman’s five EQ domains; and explain Sheeran’s institutional vs. personal safeguards against administrative corruption.',
        diagnosticCheck:
          'Can you show why supplying factual statistics fails to dislodge an *ego-defensive* prejudice in Katz’s framework, and explain why administrative discretion cannot be eliminated by rigid statutes alone?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Tradition Synthesis & Policy Paradigm Critiques',
        competency:
          'Reconstruct debates between *sādhāraṇa dharma* and *svadharma* in calamity prevention (Majumdar), evaluate ends–means coherence in sustainable development (Shastri), analyze Jamieson’s critique of individualist responsibility under global warming, and integrate Solomon’s Aristotelian virtues with Naagarazan’s professional codes.',
        diagnosticCheck:
          'Can you reconstruct Jamieson’s exact argument for why “Jack intentionally steals Jill’s bike” cannot serve as the moral paradigm for global climate policy, and contrast Kantian respect with *niṣkāma karma*?',
      },
      {
        tier: 'Expert',
        focus: 'Doctoral Nuances, Institutional Architecture & Exam Trap Shields',
        competency:
          'Navigate subtle theoretical boundaries: Prasad’s distinction among modes, norms, and levels of ethical commitment; Peetush’s Indian pluralist model of toleration vs. bare Western non-interference; Kohlberg’s structuralist cognitive-developmentalism vs. emotion-led EQ; and Boxill & Boxill’s compensatory vs. forward-looking justifications of affirmative action.',
        diagnosticCheck:
          'Can you explain why Katz classifies stereotypes primarily under cognitive shortcuts (*knowledge* function) yet links entrenched bigotry to the *ego-defensive* function, and why Solomon rejects “role-morality” divorce in corporate ethics?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: FOUNDATIONS OF ETHICS AND HUMAN INTERFACE
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Foundations of Ethics and Human Interface',
      whatThisUnitCovers:
        'Unit 1 establishes the philosophical foundations of moral agency across Western and Indian traditions. Drawing on James and Stuart Rachels (*The Elements of Moral Philosophy*, Chs. 1, 8, 9, 10, 12, 13), it articulates the “minimum conception of morality” (reason and impartiality) and evaluates utilitarianism, Kantian categorical imperatives and autonomy, social contract theory, and Aristotelian virtue ethics toward a modest pluralist synthesis. Turning to Jadunath Sinha (*A Manual of Ethics*, Chs. 4 & 20), it dissects the psychological anatomy of voluntary action—separating desire, wish, will, motive, intention, means, and consequences—and grounds moral consciousness and responsibility in self-determined freedom. Finally, through K. N. Tiwari (*Classical Indian Ethical Thought*, Chs. 8 & 10) alongside Majumdar (2010) and Shastri (2015), it examines *dharma* (*sādhāraṇa* vs. *svadharma*), the four *puruṣārthas*, and the *Bhagavad Gītā*’s twin ideals of *niṣkāma karma* and *lokasaṅgraha*.',
      simpleIntro:
        'Suppose you see a shortcut at work that helps a friend but bends a fair rule—how do you decide what’s right? This unit lays the foundations of moral judgment. James and Stuart Rachels explain what all serious ethics shares: careful reasoning and treating everyone’s interests fairly, comparing duty-based rules, consequences, and good character. Jadunath Sinha sharpens our understanding of free choice by separating inner motives from outward actions. Finally, K. N. Tiwari introduces Indian ethical wisdom: balancing universal human duties (sādhāraṇa dharma) with personal roles (svadharma), acting without selfish attachment, and working for the welfare of the whole world (lokasaṅgraha).',
      readingGuides: [
        {
          citation: 'Rachels & Rachels (2019), Sinha (1973), & Tiwari (1998) — Moral Theory, Action, and Indian Ethics',
          simpleTakeaway:
            'The Rachels text shows that ethics starts with two simple habits: give good reasons and avoid playing favorites. Sinha clarifies that you are morally judged on choices you knowingly and freely make—not accidents. Tiwari adds Indian insights: pursuing wealth and pleasure must stay anchored by dharma (duty), acting sincerely without obsessing over personal rewards, for everyone’s shared good.',
          deepInsight:
            'This unit integrates metaethical clarity, action theory, and comparative normativity. Rachels’s "minimum conception of morality" grounds debates across utilitarianism, Kantian deontology, and virtue ethics. Sinha analyzes voluntary action through desire, motive, intention, and responsibility. Tiwari bridges the puruṣārthas (four life-aims) with Gītā ethics: harmonizing universal sādhāraṇa dharma and role-specific svadharma through niṣkāma karma (desireless duty) aimed at lokasaṅgraha (world-maintenance).',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Minimum Conception of Morality and Comparative Western Frameworks',
          tier: 'Basic',
          layer1_whatIsIt:
            'James and Stuart Rachels (*The Elements of Moral Philosophy*, Ch. 1) define the **minimum conception of morality** as a baseline core that every plausible moral theory must honor: **the effort to guide one’s conduct by reason**—doing what there are the best reasons for doing—while **giving equal weight to the interests of each individual affected by one’s action** (**impartiality**). Across Chapters 8–13, the major Western theories represent competing ways of elaborating this shared core: **Utilitarianism** (Ch. 8) maximizes impartial overall happiness; **Kantian Deontology** (Chs. 9–10) grounds inviolable moral rules and respect for rational persons in autonomy; and **Virtue Ethics** (Ch. 12) shifts focus from isolated rule-following to enduring excellences of character (*aretē*).',
          layer2_whyItMattersAndAnalogy:
            'In public life, partisans routinely disguise self-interest, group loyalty, or visceral disgust as “moral intuition.” Without Rachels’s minimum conception, public debate degenerates into a shouting match of arbitrary feelings. Think of a referee on a playing field: a competent referee does not invent verdicts from team bias or mood swings, but consults shared evidence (*reason*) and applies the identical standard to home and visiting players alike (*impartiality*). Yet knowing you must be reasonable and impartial still leaves open *what* makes an outcome or rule right—requiring us to compare consequentialist, deontological, contractarian, and virtue lenses.',
          layer3_deepMechanism:
            'Rachels & Rachels systematically test each framework’s internal logic and limits across the prescribed chapters: **(1) Utilitarianism (Ch. 8):** Guided by three principles—actions are judged right or wrong solely by consequences, only happiness/unhappiness matters in assessing consequences, and each person’s happiness counts equally—utilitarianism delivers bold social reform (evaluating animal welfare, poverty, and punitive policy impartially), yet struggles when maximizing utility appears to permit framing an innocent person or breaking sacred promises. **(2) Kantian Absolute Rules & Respect for Persons (Chs. 9–10):** Kant rejects consequence-chasing through the **Categorical Imperative**—requiring universalizability of one’s maxim without contradiction (Ch. 9) and treating humanity in oneself and others **always as an end, never merely as a means** (Ch. 10). Because rational agents possess **autonomy** (capacity for self-legislation) and dignity rather than mere market price, Kant condemns manipulative coercion and grounds retributive desert rather than rehabilitative manipulation. **(3) Virtue Ethics (Ch. 12):** Drawing on Aristotle, virtue ethics corrects the obsessive focus of modern rules-ethics on “what ought I to do?” by asking **“what kind of person ought I to be?”**, defining moral virtues (courage, honesty, generosity, loyalty) as habituated character traits occupying a mean between deficiency and excess that make human life flourish. **(4) Toward a Satisfactory Moral Theory (Ch. 13):** Recognizing that pure act-utilitarianism neglects justice/desert, rigid Kantianism falters on tragic rule conflicts, and pure virtue theory lacks crisp decision procedures for strangers, Rachels sketches a **multiple-strategies / modest pluralist model** treating humans as rational, social, feeling beings whose equal interests, autonomous rights, special obligations, and virtuous dispositions all constrain public action.',
          layer4_dialecticalObjections:
            'Critics charge Rachels’s minimum conception with **over-rationalism** and **over-impartiality**: feminist care ethicists and particularists object that universal impartiality cannot explain why a parent owes urgent priority to their own child, while radical relativists deny that cross-cultural “best reasons” exist outside power. Rachels (Chs. 1, 12, 13) counters both charges internally: *impartiality* forbids arbitrary privilege (such as racism or nepotism in public office), **not** every special relationship—impartial reason itself can justify special duties of parental care or civic trust provided similar parents/officials enjoy the same normative standing. Likewise, moral disagreement proves difficulty, not absence of rational standards.',
          layer5_expertFrontierAndTrap:
            'Three crucial exam nuances in Rachels & Rachels: **(1)** Never confuse **impartiality** with “indifference to special ties” or “equal treatment in every outcome”—Rachels defines impartiality strictly as **no arbitrary privileging of one person’s interests over another’s without good reason** (e.g., punishing the guilty differently from the innocent *is* impartial!). **(2)** Notice the syllabus includes **Ch. 9 AND Ch. 10** separately: Ch. 9 analyzes the **Universal Law** formulation and absolute moral rules (such as the inquiring murderer dilemma), whereas Ch. 10 focuses specifically on **Respect for Persons, Autonomy, and Punishment** (*Ends-in-Themselves*). **(3)** In Ch. 13, Rachels does **not** discard impartial rules or consequences for pure virtue; he defends an integrated **Multiple-Strategies Utilitarianism / Moral Pluralism** recognizing desert, rights, and character together.',
          primarySource: 'Rachels, J., & Rachels, S. (2019), The Elements of Moral Philosophy (9th ed.), Chs. 1, 8, 9, 10, 12, 13',
          recallAnchor: 'Minimum Conception = Reason + Impartiality → Utilitarianism (equal welfare) vs. Kant (Universal Law + Ends/Autonomy) vs. Virtue (character) → Ch. 13 Pluralist Integration.',
        },
        {
          id: 'u1_c2',
          name: 'Determinants of Voluntary Action: Motive, Intention, Means, Freedom, and Responsibility',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In Jadunath Sinha’s *A Manual of Ethics* (Chs. 4 & 20), **moral judgment attaches strictly to voluntary (*volitional*) actions** of self-conscious rational agents—never to involuntary reflexes, instincts, or purely external physical events. Dissecting the inner anatomy of voluntary action (Ch. 4), Sinha distinguishes **motive** (the moving desire/feeling that prompts action toward an end) from **intention** (the complete cognitive plan encompassing **both the chosen end and the selected means**, together with foreseen consequences), and grounds **moral responsibility** (Ch. 20) in **self-determined freedom** (*self-determinism*) rather than either fatalistic determinism or lawless indeterminism.',
          layer2_whyItMattersAndAnalogy:
            'Two citizens donate money to a public relief fund: one genuinely wants to relieve flood victims; the other secretly seeks tax favors and political publicity. Outwardly their physical acts and immediate results look identical—so how can ethics judge them differently? Or suppose a surgeon performs a risky operation knowing pain is an unavoidable means to save life, whereas a terrorist bombs a crowd as a means to political fear. Imagine an arrow in flight: **motive** is the bowstring tension propelling the shot, **intention** is the archer’s entire aimed trajectory including the path through obstacles (*means*), and **consequence** is where the arrow lands. Public ethics collapses if law evaluates only blind physical outcomes without probing intention, means, and culpable agency.',
          layer3_deepMechanism:
            'Sinha’s psychological-ethical analysis proceeds systematically across Chapters 4 and 20: **(1) Stages of Voluntary Action (Ch. 4):** Voluntary action unfolds across three phases: (a) **Mental stage**—a spring of action (organic need or ideal desire) generates an idea of an end, conflicts with competing desires during **deliberation**, and culminates in **choice/decision (*resolution*)**; (b) **Bodily/Executive stage**—execution through muscular movement; (c) **External consequence stage**. **(2) Desire, Wish, and Will:** A mere *wish* yearns vaguely without committing to means; genuine *desire* involves felt want plus awareness of an object; *will* selects one desire as the self’s active end and deploys means toward it. **(3) Motive vs. Intention and Means vs. Ends:** **Motive** is the internal emotional/desiderative spring moving the agent (e.g., compassion, greed, envy), whereas **Intention** is far broader: it includes the **desired end + chosen means + foreseen collateral consequences**. Hence two agents can share the same end (saving a sick relative) while having radically different intentions (one works honestly to earn money; the other embezzles public funds—the *means* enters the *intention* and vitiates it!). **(4) Moral Consciousness and Freedom vs. Determinism (Ch. 20):** Moral obligation (*“ought”*) presupposes *“can”*. **Mechanical Determinism** (reducing human choice to blind physical/hereditary necessity) destroys responsibility, turning punishment into mere animal conditioning. Conversely, **Extreme Indeterminism / Liberty of Indifference** (uncaused, motiveless caprice) equally destroys responsibility, because an arbitrary uncaused act is not *mine*—it cannot express character! Sinha therefore defends **Self-Determinism**: the agent’s free choice is **self-caused**, determined from within by the agent’s own rational character, ideals, and reflective deliberation.',
          layer4_dialecticalObjections:
            'Hard utilitarians (such as Bentham and Mill in *Utilitarianism* Ch. 2) counter that **intention determines the *moral worth of the agent*, whereas *consequences* alone determine the *rightness of the act***—saving a drowning person solely for a reward is still the *right act* even if the motive is mercenary. Similarly, hard determinists argue that “character” itself was shaped by genetics and upbringing beyond the agent’s original control. Sinha anticipates both points (Chs. 4 & 20): first, while external utility assesses *physical outcome*, ethics proper judges **voluntary conduct as a whole**—and because chosen means and foreseen results are *inside intention*, bad means corrupt the moral quality of the action itself (resonant with Gandhi and Shastri 2015 on ends–means unity); second, self-determinism acknowledges external influences yet insists self-conscious reflection enables the moral self to critique, re-educate, and reshape its own character over time.',
          layer5_expertFrontierAndTrap:
            'Guard against three classic conceptual confusions from Sinha Chs. 4 & 20: **(1) “Motive vs. Intention” Trap:** Never equate motive with intention! **Intention = End + Means + Foreseen Consequences**; **Motive = the propelling feeling/desire toward the end**. Thus an agent can have a noble motive (loyalty to family) yet a corrupt intention (forging public records as the *means*). **(2) “Unforeseen Consequences” Boundary:** Only *foreseen* (or negligently ignored) consequences belong to intention and moral culpability; sheer unforeseeable accidents fall outside moral guilt. **(3) “Freedom ≠ Indeterminism” Trap:** In Sinha Ch. 20, **Indeterminism** (*uncaused whim*) is rejected almost as sharply as **Hard Determinism**—moral responsibility requires **Self-Determinism** (determination by the rational self’s character and ideals).',
          primarySource: 'Sinha, J. (1973), A Manual of Ethics, Ch. 4 & Ch. 20',
          recallAnchor: 'Voluntary Action (Mental → Bodily → Consequence) | Intention = End + Means + Foreseen Effects ≠ Motive | Freedom = Self-Determinism (rejects both Hard Determinism & Capricious Indeterminism).',
        },
        {
          id: 'u1_c3',
          name: 'Indian Ethics: Dharma (Sādhāraṇa vs. Svadharma), Puruṣārthas, Niṣkāma Karma, and Lokasaṅgraha',
          tier: 'Advanced',
          layer1_whatIsIt:
            'As expounded in K. N. Tiwari’s *Classical Indian Ethical Thought* (Chs. 8 & 10), classical Indian ethics embeds public and personal duty within a cosmic-moral order (**dharma**, from root *dhṛ*, “that which sustains and upholds”) and an integral theory of four human aims (**puruṣārthas**: *dharma*, *artha*, *kāma*, *mokṣa*). It balances **universal duties binding all humans regardless of station (*sādhāraṇa dharma*)** with **station- and role-specific duties (*svadharma* / *varṇāśrama-dharma*)**, culminating in the *Bhagavad Gītā*’s ethic of **niṣkāma karma** (dedicated action performed without selfish attachment to fruits) oriented toward **lokasaṅgraha** (the welfare, cohesion, and uplift of the world).',
          layer2_whyItMattersAndAnalogy:
            'Modern public life is torn between two extremes: sterile rule-worship where officials merely “follow procedures” without inner integrity, and cynical ambition where leaders pursue wealth (*artha*) and power (*kāma*) unbound by moral restraint. The *puruṣārtha* framework refuses to demonize material prosperity (*artha*) or legitimate desire (*kāma*)—treating economic governance and human enjoyment as indispensable pillars of flourishing—yet subjects both to *dharma* as moral rudder and *mokṣa* as ultimate spiritual freedom. Think of a river: *artha* and *kāma* are the surging water powering life’s mills, *dharma* is the twin riverbanks preventing destructive flooding, and *niṣkāma karma* keeps the public servant rowing wholeheartedly without poisoning decisions through anxiety over personal applause or spoils.',
          layer3_deepMechanism:
            'Tiwari (Chs. 8 & 10) alongside Majumdar (2010) and Shastri (2015) unpacks four interlocking Indian ethical mechanisms: **(1) Taxonomy of *Dharma*:** *Sādhāraṇa dharma* (or *sāmānya dharma*—e.g., *ahiṃsā*, *satya*, *asteya*, *śauca*, *indriya-nigraha*, compassion, forbearance) binds **every human being universally** irrespective of class, office, or stage of life. By contrast, *svadharma* (contextual/vocational duty tied to *varṇa*, *āśrama*, and institutional role—such as a ruler’s duty to protect citizens or a soldier’s duty in righteous defense) specifies **how** an agent serves society according to concrete capacity and station. **(2) Integral *Puruṣārthas*:** Rather than ascetic world-negation, Indian social ethics coordinates four ends: *dharma* (moral/socio-cosmic law), *artha* (economic/political resources), *kāma* (aesthetic/emotional fulfillment), and *mokṣa* (liberation from egoic bondage). Wealth and pleasure pursued *outside* *dharma* become destructive *adharma*; *dharma* practiced responsibly stabilizes society while purifying consciousness toward *mokṣa*. **(3) *Niṣkāma Karma* (*Gītā* 2.47–48, 3.19–25):** *Niṣkāma karma* does **NOT** mean action without any purpose or rational goal (*niṣprayojana*); it means **renouncing egoistic craving for personal reward (*phalāsakti*) and agency-arrogance (*ahaṅkāra*)**, acting with **equanimity (*samatva*)** in success and failure while dedicating full competence (*karmasu kauśalam*) to duty. **(4) *Lokasaṅgraha* (*Gītā* 3.20, 3.25):** Even an enlightened sage or ideal public leader continues acting vigorously—not for private gain, which they no longer need—but for *lokasaṅgraha*: maintaining moral cohesion, setting an ethical exemplar for society, and preventing civic disintegration. Majumdar (2010) sharply analyzes how *sādhāraṇa dharma* (preventing universal calamity/harm) and *svadharma* (role-bound obligation) collide in crisis moments, while Shastri (2015) bridges classical means–ends purity to contemporary Sustainable Development Goals.',
          layer4_dialecticalObjections:
            'Two serious critiques challenge classical Indian ethics in public life: **(a) Historical Caste Rigidity:** Critics argue that tying *svadharma* to birth-determined *varṇa* legitimized hereditary hierarchy and violated *sādhāraṇa dharma*’s egalitarian spirit. **(b) Psychological Impossibility of *Niṣkāma Karma*:** Critics ask how human psychology can sustain strenuous public action if all desire for results is extinguished. Tiwari (Chs. 8 & 10) and modern Indian interpreters answer both: first, philosophically, the *Gītā* itself grounds *svadharma* in *guṇa–karma* (aptitude and function) rather than mere privilege, and *sādhāraṇa dharma* (non-violence, truthfulness, universal compassion) stands as a non-negotiable ethical check whenever narrow social custom breeds cruelty (cf. Majumdar 2010); second, *niṣkāma karma* does **not** abolish intention toward a public goal (such as building a hospital or defending justice)—it purifies **personal ego-attachment** (*“what do I get out of this?”*) so that objective public welfare (*lokasaṅgraha*) replaces vanity and partisan bribery.',
          layer5_expertFrontierAndTrap:
            'Avoid three high-stakes errors in Indian ethics essays and MCQs: **(1) *Niṣkāma Karma* ≠ Aimless Action or Inaction:** *Gītā* 2.47 explicitly forbids *both* craving personal fruit (*mā phaleṣu kadācana*) *and* laziness/inaction (*mā te saṅgo ’stv akarmaṇi*). A public administrator performing *niṣkāma karma* still sets concrete policy targets (e.g., eliminating famine)—what is renounced is **personal possessive ego-attachment to praise, promotion, or outcome-obsession**. **(2) *Sādhāraṇa* vs. *Svadharma* Hierarchy:** Whenever narrow role-rules conflict with preventing severe general calamity (*ahiṃsā* / *lokasaṅgraha*), *sādhāraṇa dharma* and universal human preservation override rigid sectarian formalism (Majumdar 2010). **(3) *Artha* and *Kāma* Are *Puruṣārthas*, Not Sins:** Never misstate Indian ethics as condemning wealth or pleasure unconditionally—they are legitimate human ends **when regulated by *dharma***!',
          primarySource: 'Tiwari, K. N. (1998), Classical Indian Ethical Thought, Chs. 8 & 10; Suggested: Majumdar (2010); Shastri (2015)',
          recallAnchor: 'Dharma (Sādhāraṇa universal vs. Svadharma role-specific) + 4 Puruṣārthas (Dharma regulates Artha & Kāma toward Mokṣa) + Niṣkāma Karma (samatva, no ego-fruit attachment) → Lokasaṅgraha (world-welfare).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'Kant’s Respect-for-Persons (Humanity as End-in-Itself) Argument Against Instrumental Manipulation',
          proponent: 'Immanuel Kant (expounded by James & Stuart Rachels)',
          sourceWork: 'Rachels & Rachels (2019), The Elements of Moral Philosophy, Ch. 10 ("Kant and Respect for Persons")',
          premises: [
            'P1 (Unique Worth of Rational Agency): Non-rational things have only conditional value dependent on human desires (mere “price”), whereas rational beings possess intrinsic worth (“dignity”) because they are capable of self-directed moral reasoning and free choice (*autonomy*).',
            'P2 (Necessity of Ultimate Ends): If anything has non-arbitrary moral value, rational agents themselves must serve as objective ends-in-themselves rather than mere instruments.',
            'P3 (Deception & Coercion Test): Treating a person merely as a means occurs whenever an agent deceives, coerces, or manipulates another’s rational choice so that the victim could not rationally consent to the interaction.',
            'P4 (Distinction from Mutual Cooperation): Using another person’s services voluntarily with full transparency (e.g., paying a fair wage or hiring a courier honestly) uses them *as a means*, yet **not merely** as a means, because their autonomous agency is respected.',
          ],
          bridgeRule:
            'By the Humanity Formulation of the Categorical Imperative, any public policy or personal maxim that bypasses rational consent for aggregate gain violates intrinsic dignity.',
          conclusion:
            'Therefore, one must always treat humanity, whether in one’s own person or in that of another, **always as an end and never merely as a means**—barring manipulative deceit, scapegoating, and utilitarian exploitation even for good outcomes.',
          classicObjection:
            'Consequentialists object that refusing to deceive or coerce even one person when doing so would prevent catastrophic harm to thousands (e.g., lying to a murderer or sacrificing one innocent hostage) turns deontological respect into reckless rule-fetishism.',
          counterReply:
            'Rachels (Chs. 9–10, 13) notes that while absolutism faces extreme emergency puzzles, Kant’s deeper insight remains indispensable for public life: institutional trust, human rights, and non-manipulative criminal justice (treating offenders as accountable moral agents rather than broken machines) depend on refusing to reduce citizens to disposable means.',
        },
        {
          id: 'u1_arg2',
          title: 'Sinha’s Self-Determinism Argument Grounding Moral Responsibility',
          proponent: 'Jadunath Sinha',
          sourceWork: 'Sinha, J. (1973), A Manual of Ethics, Ch. 20 ("Freedom of Will and Moral Responsibility")',
          premises: [
            'P1 (“Ought” Implies “Can”): Moral consciousness experiences unconditional obligation, praise, blame, and remorse, which are intelligible only if the agent genuinely possesses freedom of choice among real alternatives.',
            'P2 (Refutation of Hard Determinism): If every human volition were strictly necessitated by external physical forces, heredity, and environment without self-initiated control, the agent could never have acted otherwise, collapsing moral accountability into mechanical inevitability.',
            'P3 (Refutation of Extreme Indeterminism): Conversely, if human choice were an uncaused, motiveless accident (“liberty of indifference”) disconnected from the agent’s character and desires, actions would be random events rather than expressions of the agent’s self, equally destroying responsibility.',
            'P4 (Self-Conscious Character Integration): Human agents possess reflective self-consciousness capable of deliberating over desires, identifying with rational ideals, and actively reshaping character over time.',
          ],
          bridgeRule:
            'Moral responsibility requires an agency model that avoids both external mechanical compulsion (determinism) and internal chaos (indeterminism).',
          conclusion:
            'Therefore, moral freedom consists in **self-determinism**—determination of action from within by the agent’s own rational, self-conscious character—which alone sustains moral consciousness and accountability.',
          classicObjection:
            'Hard determinists reply that the “self” and its “rational character” are themselves causal products of prior genetics and childhood conditioning, so self-determination merely pushes external determinism one step further back.',
          counterReply:
            'Sinha argues that self-conscious reason is not a passive billiard ball merely transmitting earlier impacts: by reflecting on past habits, evaluating ideals, and deliberately redirecting attention, a moral agent progressively appropriates and transforms inherited tendencies into autonomous character.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Minimum Conception of Morality',
          tradition: 'Contemporary Normative Ethics (Rachels)',
          literalMeaning: 'The bare essential core common to all sound moral theories',
          technicalMeaning:
            'Guiding one’s conduct by the **best available reasons** while giving **equal weight to the interests of every affected individual** (reason + impartiality).',
          contrastTerm: 'Moral Subjectivism / Arbitrary Group Partiality',
          sourceAnchor: 'Rachels & Rachels (2019), Ch. 1',
        },
        {
          term: 'Intention vs. Motive',
          tradition: 'Moral Psychology & Ethics (Sinha)',
          literalMeaning: 'Aimed plan (intentio) vs. moving emotional spring (motivum)',
          technicalMeaning:
            '**Motive** is the inner desire/feeling propelling an act; **Intention** is the entire willed plan encompassing the chosen **end**, the selected **means**, and **foreseen consequences**.',
          contrastTerm: 'Unforeseen Accidental Consequence / Bare Wish',
          sourceAnchor: 'Sinha (1973), A Manual of Ethics, Ch. 4',
        },
        {
          term: 'Sādhāraṇa Dharma vs. Svadharma',
          transliteration: 'साधारण धर्म / स्वधर्म',
          tradition: 'Classical Indian Ethics',
          literalMeaning: 'Common/universal duty vs. one’s own station/role duty',
          technicalMeaning:
            '**Sādhāraṇa dharma** comprises universal virtues binding all humans (truth, non-violence, non-stealing, compassion); **svadharma** designates specific vocational/civic duties attached to one’s station and role (*varṇāśrama* / public office).',
          contrastTerm: 'Adharma (moral disorder) / Paradhama (appropriating another’s unsuited role)',
          sourceAnchor: 'Tiwari (1998), Ch. 8 & 10; Majumdar (2010)',
        },
        {
          term: 'Niṣkāma Karma & Lokasaṅgraha',
          transliteration: 'निष्काम कर्म / लोकसंग्रह',
          tradition: 'Bhagavad Gītā / Classical Indian Ethics',
          literalMeaning: 'Desireless action & holding-together/welfare of the world',
          technicalMeaning:
            '**Niṣkāma karma** is dedicated duty performed with equanimity (*samatva*) free of egoistic attachment to personal fruits; **lokasaṅgraha** is the social-cosmic welfare and moral stability toward which enlightened action is directed.',
          contrastTerm: 'Sakāma Karma (egoistic fruit-seeking action) / Akarma (shirking duty)',
          sourceAnchor: 'Tiwari (1998), Ch. 10 (Bhagavad Gītā 2.47–48, 3.20–25)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: ATTITUDE AND MORAL PSYCHOLOGY
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Attitude and Moral Psychology',
      whatThisUnitCovers:
        'Unit 2 shifts from abstract moral standards to the psychological machinery governing how human beings perceive, feel, stereotype, reason, and act in moral situations. Through Daniel Katz’s landmark functional theory (*“The Functional Approach to the Study of Attitudes”*, *Public Opinion Quarterly* 24(2): 163–204), it dissects attitude components (affective, cognitive, behavioral) and the four motivational functions—utilitarian/adjustive, ego-defensive, value-expressive, and knowledge—explaining how stereotypes and prejudice crystallize and why persuasion must match an attitude’s underlying function. Through Lawrence Kohlberg (*Essays on Moral Development*, Vol. I, Part 3), it charts six developmental stages across Pre-conventional, Conventional, and Post-conventional moral reasoning. Finally, through Daniel Goleman (*Emotional Intelligence*, Parts 2 & 3), it demonstrates why cognitive IQ and rule-knowledge fail without emotional self-awareness, impulse regulation, empathy, and relational skill.',
      simpleIntro:
        'Knowing what is right on paper is one thing; actually doing it when peer pressure, prejudice, or stress kicks in is quite another. Why do smart people sometimes stick stubbornly to unfair beliefs, or panic under pressure? This unit explores the psychology behind moral behavior. Daniel Katz explains why our attitudes stick around—they protect our ego, express our identity, or simplify a messy world. Lawrence Kohlberg traces how our sense of fairness grows from fearing punishment to principled justice. Finally, Daniel Goleman shows how emotional intelligence—knowing your own feelings and reading others’—helps public leaders stay calm, empathetic, and fair.',
      readingGuides: [
        {
          citation: 'Katz (1960), Kohlberg (1981), & Goleman (1995) — Attitudes, Moral Stages, and Emotional Intelligence',
          simpleTakeaway:
            'Katz shows that you can’t change someone’s prejudice with facts alone if that prejudice makes them feel safe or respected in their group. Kohlberg maps how children grow from obeying out of fear to caring about universal fairness. Goleman explains that managing your own anger and truly listening to others is just as vital for good leadership as IQ.',
          deepInsight:
            'These psychological frameworks illuminate the gap between moral cognition and public conduct. Katz’s functional theory classifies attitudes by instrumental, ego-defensive, value-expressive, and knowledge roles—explaining why persuasion must match underlying motives. Kohlberg’s six cognitive-developmental stages anchor justice reasoning from preconventional obedience to postconventional universal principles, while Goleman supplements rationalistic ethics with self-regulation, empathy, and affective competence.',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Katz’s Functional Theory of Attitudes, Belief Systems, and Prejudice',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *“The Functional Approach to the Study of Attitudes”* (1960), Daniel Katz defines an **attitude** as the predisposition of an individual to evaluate a symbol, object, or aspect of the world in a favorable or unfavorable manner, integrating **affective (feeling)**, **cognitive (belief)**, and **behavioral (action-tendency)** components into organized value/belief systems. Katz’s decisive breakthrough is asking **not merely *what* attitudes people hold, but *what psychological need* holding them serves**—identifying four functions: **Utilitarian (Adjustive)**, **Ego-Defensive**, **Value-Expressive**, and **Knowledge**.',
          layer2_whyItMattersAndAnalogy:
            'Why do anti-corruption campaigns, diversity workshops, or public-health fact sheets fail even when citizens understand the statistics? Suppose two officials both oppose an affirmative-action policy: Official A fears losing personal promotion (*Utilitarian*), whereas Official B secretly projects his own career anxieties onto minority groups (*Ego-Defensive*). Sending Official B a rational policy memo is like prescribing eyeglasses for a toothache! Katz shows that attitudes persist or change strictly according to the motivational fuel powering them.',
          layer3_deepMechanism:
            'Katz (1960, pp. 163–204) constructs a comprehensive diagnostic architecture: **(1) Structure & Belief Systems:** Attitudes possess intensity, specificity, and centrality inside broader **value systems**; when organized hierarchically around core ideologies or self-concepts, changing peripheral beliefs leaves deep moral orientations untouched unless core functions are addressed. **(2) Four Motivational Functions:** **(a) Instrumental / Adjustive / Utilitarian Function:** People adopt favorable attitudes toward objects that yield rewards and unfavorable attitudes toward objects associated with penalties (rooted in behavioral learning—e.g., praising policies that benefit one’s sector). Change requires altering actual reward/penalty contingencies. **(b) Ego-Defensive Function:** People construct protective illusions—via **repression, projection, and rationalization**—to shield self-esteem from harsh internal truths or status anxiety. **Social prejudice and scapegoating** thrive here: hating an out-group lets insecure individuals feel superior without confronting personal inadequacy! Crucially, external facts *intensify* ego-defense rather than curing it; change requires **removing threat**, catharsis, or self-insight. **(c) Value-Expressive Function:** Attitudes positively express cherished personal values and identity (e.g., wearing civic integrity badges or championing human rights to affirm who one aspires to be). Change occurs only when current behavior appears inconsistent with the person’s own central self-ideal. **(d) Knowledge Function:** Humans crave cognitive order, predictability, and meaningful frames of reference. Attitudes—and rigid **stereotypes**—act as mental shorthand organizing a complex world; stereotypes become morally toxic when premature cognitive closure resists disconfirming evidence, yet unlike ego-defensive bigotry, pure knowledge-based misconceptions *do* respond to clear, credible, non-threatening information.',
          layer4_dialecticalObjections:
            'Purely cognitivist psychologists and rationalist ethicists object that reducing moral beliefs to psychological “functions” (utility or ego-defense) risks **psychologism**—treating principled moral opposition as mere emotional coping rather than tracking objective truth. Katz’s framework avoids reductive cynicism precisely through its **Value-Expressive** and **Knowledge** categories: not every conviction is disguised ego-defense or reward-seeking! Some moral stances genuinely express coherent ethical identities or truth-seeking frames of reference. What Katz supplies to ethics in public life is a **diagnostic filter**: distinguishing genuine principled disagreement (requiring rational dialogue) from ego-defensive prejudice (requiring institutional de-threatening and psychological self-reflection).',
          layer5_expertFrontierAndTrap:
            'Watch three razor-sharp exam traps in Katz (1960): **(1) Stereotype vs. Prejudice Function Trap:** Do not dump every bias blindly into one box! As cognitive generalizations simplifying complexity, **stereotypes** often begin under the **Knowledge function** (cognitive economy), whereas **entrenched, hostile prejudice and scapegoating** that resist counter-evidence are classic **Ego-Defensive** mechanisms! **(2) Persuasion-Mismatch Trap:** Providing logical facts changes attitudes serving the **Knowledge** function, fails utterly against **Ego-Defensive** attitudes (often triggering defensive backlash), and works poorly against **Utilitarian** attitudes unless incentives change. **(3) Attitude vs. Value:** In Katz’s hierarchy, **attitudes** target specific objects/symbols, whereas **values** (and broader belief systems) are deeper, generalized normative standards uniting whole clusters of attitudes.',
          primarySource: 'Katz, D. (1960), “The Functional Approach to the Study of Attitudes”, Public Opinion Quarterly, 24(2), 163–204',
          recallAnchor: 'Attitude = Affect + Cognition + Behavior | 4 Functions: Utilitarian (rewards), Ego-Defensive (shielding self / prejudice), Value-Expressive (identity), Knowledge (order / stereotypes) → Match cure to function.',
        },
        {
          id: 'u2_c2',
          name: 'Kohlberg’s Six Stages of Moral Development and Justice Reasoning',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *Essays on Moral Development: Vol. I* (Part 3, 1981), Lawrence Kohlberg advances a cognitive-developmental theory holding that moral judgment matures through an **invariant, universal sequence of six stages grouped into three levels**: **Pre-conventional** (Stages 1–2: external punishment and instrumental exchange), **Conventional** (Stages 3–4: interpersonal approval and social-system law-and-order), and **Post-conventional / Principled** (Stages 5–6: social contract rights and universal ethical principles of justice). Crucially, Kohlberg grades *the underlying structure of moral reasoning* (“why?”), not the surface yes/no verdict.',
          layer2_whyItMattersAndAnalogy:
            'Two civil servants both refuse a bribe. Official X refuses solely because an anti-corruption camera might catch him; Official Y refuses because “everyone relies on public trust and fair rules”; Official Z refuses because equal human dignity forbids selling justice even if no statute could punish him. Outwardly all three appear identical—yet place Official X in an unmonitored crisis and he folds! Like mastering mathematics—where memorizing answers differs radically from grasping algebraic proof—moral maturity measures the **structural universality and reversibility** of reasons guiding public judgment.',
          layer3_deepMechanism:
            'Kohlberg’s three-level, six-stage architecture (Part 3) unfolds structurally: **(1) Level I — Pre-conventional Morality:** Morality is external to the self; rules are obeyed to avoid pain or win favors. **Stage 1 (Heteronomous / Punishment-and-Obedience):** Right equals literal obedience to superior power and avoiding physical punishment; authority’s commands are absolute. **Stage 2 (Individualistic / Instrumental Purpose & Exchange):** Right serves one’s own concrete interests and fair scratch-my-back reciprocity (*“you help me, I help you”*). **(2) Level II — Conventional Morality:** The individual internalizes social expectations of family, peers, and nation. **Stage 3 (Mutual Interpersonal Expectations / “Good Boy–Nice Girl”):** Right means living up to trusted close roles—being loyal, well-intentioned, and earning peer approval. **Stage 4 (Social System and Conscience / “Law and Order”):** Right shifts from personal affection to **impartial maintenance of the social order**, obeying laws, fulfilling institutional duties, and preventing societal breakdown (“what if everyone broke the rule?”). **(3) Level III — Post-conventional / Principled Morality:** The moral agent differentiates valid universal principles from existing positive laws. **Stage 5 (Social Contract / Utility and Individual Rights):** Laws are valued as democratically agreed instruments protecting basic prior rights (life, liberty) and general welfare; unjust laws should be changed through legal/democratic procedures. **Stage 6 (Universal Ethical Principles):** The highest stage appeals to self-chosen, **universally reversible principles of justice, reciprocity, and equal respect for human dignity** (explicitly echoing Kant and Rawls’s veil of ignorance)—where universal human rights override unjust statutory decrees.',
          layer4_dialecticalObjections:
            'Two monumental critiques challenge Kohlberg: **(a) Carol Gilligan’s Care Critique:** Arguing that Kohlberg’s justice-centered scale relies heavily on male samples and elevates detached Stage 4–6 rule-universality over relational **care and responsibility**, Gilligan contends care-oriented moral voices get misclassified around Stage 3. **(b) Emotional Intuition & Cross-Cultural Objections:** Moral psychologists (and Goleman 1995) note that abstract Stage 5/6 reasoning frequently fails under real-world stress without emotional self-regulation and empathy, while communitarians question whether Western liberal individualism biases Stage 6. Kohlberg’s defense clarifies that **Stage 6 justice incorporates universal empathy and reversibility (“moral musical chairs”)** rather than cold legalism, while cross-cultural longitudinal data support the invariant *sequence* of structural complexity across diverse societies—though few adults consistently inhabit Stage 6.',
          layer5_expertFrontierAndTrap:
            'Three razor-sharp Kohlberg exam traps: **(1) Verdict vs. Structure Trap:** On the famous Heinz dilemma (stealing an overpriced drug to save a dying wife), **“Heinz should steal” and “Heinz should NOT steal” can BOTH occur at any stage!** Kohlberg scores the *justificatory structure* (e.g., “Steal so his wife won’t be mad” = Stage 3; “Steal because human life outweighs property rights” = Stage 5/6; “Don’t steal because he’ll go to jail” = Stage 1). **(2) Stage 4 vs. Stage 5 Trap:** Stage 4 treats existing **law as final**, asking “what if everyone broke the law?”; Stage 5 evaluates **laws critically against prior human rights and social contract utility**! **(3) Stage Sequence Rule:** Stages are **invariant and hierarchical** (you cannot leap from Stage 2 straight to Stage 5), and moral education advances best via **cognitive moral disequilibrium** (exposing learners to reasoning one stage higher, `+1`).',
          primarySource: 'Kohlberg, L. (1981), Essays on Moral Development: Vol. I (The Philosophy of Moral Development), Part 3',
          recallAnchor: 'Pre-conventional (S1 Punishment / S2 Exchange) → Conventional (S3 Peer Approval / S4 Law-and-Order) → Post-conventional (S5 Social Contract Rights / S6 Universal Justice Principles).',
        },
        {
          id: 'u2_c3',
          name: 'Daniel Goleman’s Emotional Intelligence in Moral Psychology and Public Leadership',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *Emotional Intelligence* (1995, Parts 2 & 3), Daniel Goleman demonstrates that cognitive intellect (IQ) and abstract moral rules alone cannot secure ethical conduct or effective public leadership without **Emotional Intelligence (EQ)**: the capacity to recognize, understand, regulate, and constructively channel emotions in oneself and others across five core domains—**Self-Awareness**, **Self-Regulation (Managing Emotions)**, **Self-Motivation**, **Empathy**, and **Social Skill (Handling Relationships)**.',
          layer2_whyItMattersAndAnalogy:
            'Think of an administrator who scored top marks on ethics exams yet explodes in defensive rage at whistleblowers, freezes under crisis pressure, or remains tone-deaf to citizens’ trauma during disaster relief. Neurobiologically, an acute **amygdala hijack** overwhelms the rational neocortex before deliberate ethical reasoning even boots up! Like a pilot whose navigation instruments (Kohlbergian moral principles) work accurately on calm days yet become unreadable if cabin turbulence disables the stabilizer, ethical judgment in public life depends on emotional self-mastery and empathetic attunement.',
          layer3_deepMechanism:
            'Goleman builds the ethical relevance of EQ across **Part 2** (*The Nature of Emotional Intelligence*) and **Part 3** (*Emotional Intelligence Applied*): **(1) Self-Awareness (Know Thyself):** Meta-mood monitoring—noticing anger, bias, or fear *as it arises* without being swept away—prevents hidden ego-defensive impulses from masquerading as principled judgment. **(2) Self-Regulation (Managing Emotions):** Controlling destructive impulses, delaying gratification, and recovering from distress prevents “emotional hijacking,” enabling an official to respond thoughtfully to provocation rather than retaliating vindictively. **(3) Self-Motivation:** Channeling zeal, optimism, and resilience toward long-term public service goals sustains ethical perseverance amid bureaucratic resistance and slow reform. **(4) Empathy (Root of Altruism):** Grounded in attunement to subtle nonverbal cues and perspective-taking, empathy lets an agent *feel with* another person’s distress—transforming abstract rules against harm into visceral moral responsiveness (directly echoing why lack of empathy characterizes manipulative and callous abuse of power). **(5) Social Skill (Managing Relationships):** Coordinating teams, de-escalating conflict, and inspiring shared ethical norms converts private integrity into constructive **workplace and civic culture** (Part 3 applications in management, prejudice reduction, and health).',
          layer4_dialecticalObjections:
            'Deontologists and strict rationalists raise a sharp warning: **can Emotional Intelligence be weaponized?** A charismatic demagogue or manipulative corporate lobbyist may possess formidable “social skill” and tactical “cognitive empathy” (reading people’s vulnerabilities precisely in order to exploit them!) while lacking any moral principle. Goleman acknowledges this boundary implicitly and contemporary ethics sharpens it: **EQ is an enabling capacity, not a self-sufficient normative standard**. Without Unit 1’s impartial reason (*dharma* / Kantian respect) and Kohlberg’s principled justice, social cleverness degrades into Machiavellian manipulation; conversely, without Goleman’s empathy and self-regulation, principled ethics remains brittle and alienated from human reality.',
          layer5_expertFrontierAndTrap:
            'Guard against three common misunderstandings of Goleman (1995): **(1) EQ ≠ “Always Being Nice” or Suppressing Emotion:** Self-regulation does **not** mean robotic repression; it means calibrated emotional expression (righteous, measured indignation at injustice vs. blind rage). **(2) Empathy vs. Emotional Contagion:** Healthy empathy requires strong **self-awareness** boundaries so the official understands another’s suffering *without* collapsing into helpless panic or partisan bias. **(3) Syllabus Scope Note:** Notice the syllabus prescribes **Parts 2 and 3** (*Nature of EQ* and *EQ Applied*—covering self-awareness, managing emotions, empathy, social arts, and workplace/social applications), linking directly to Unit 3’s administrative empathy and Unit 4’s moral leadership.',
          primarySource: 'Goleman, D. (1995), Emotional Intelligence, Parts 2 & 3',
          recallAnchor: '5 EQ Domains: Self-Awareness + Self-Regulation + Motivation + Empathy (moral altruism root) + Social Skill → Prevents amygdala hijack & enables principled public leadership.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Katz’s Functional Diagnosis Argument Against One-Size-Fits-All Persuasion',
          proponent: 'Daniel Katz',
          sourceWork: 'Katz, D. (1960), “The Functional Approach to the Study of Attitudes”, POQ 24(2): 163–204',
          premises: [
            'P1 (Motivational Plurality): Identical outward attitudes (e.g., opposing a public reform or holding a stereotype) can arise from fundamentally different psychological needs: utilitarian reward-seeking, ego-defense against inner anxiety, value-expression, or cognitive ordering (*knowledge*).',
            'P2 (Conditions of Arousal and Change): An attitude changes only when either (a) its current function is blocked/frustrated, or (b) new conditions/information address the specific motivational base sustaining it.',
            'P3 (Ego-Defensive Resistance to Fact): When an attitude serves the **ego-defensive** function (such as scapegoating prejudice protecting fragile self-esteem), presenting threatening factual contradictions provokes deeper defensive rationalization rather than revision.',
            'P4 (Knowledge vs. Utility Sensitivity): By contrast, attitudes serving the **knowledge** function yield to clearer, credible information, while **utilitarian** attitudes shift when reward/penalty structures change.',
          ],
          bridgeRule:
            'Because persuasion mechanisms succeed only when matched to the attitude’s active motivational function, ignoring functional diagnosis guarantees communication failure.',
          conclusion:
            'Therefore, public ethics campaigns cannot eliminate prejudice or unethical attitudes through uniform factual lectures alone; effective intervention must diagnose and target the specific underlying function (utility, ego-defense, value-expression, or knowledge).',
          classicObjection:
            'Rationalist philosophers object that treating moral attitudes as psychological defense mechanisms risks ignoring genuine normative reasons citizens offer for their views.',
          counterReply:
            'Katz preserves room for authentic normative commitment via the **Value-Expressive** and **Knowledge** functions, using functional psychology not to dismiss moral arguments, but to explain why genuinely rational arguments fail when ego-defense or material incentives quietly hijack public discourse.',
        },
        {
          id: 'u2_arg2',
          title: 'Kohlberg’s Cognitive-Developmental Argument for Principled (Post-Conventional) Moral Autonomy',
          proponent: 'Lawrence Kohlberg',
          sourceWork: 'Kohlberg, L. (1981), Essays on Moral Development: Vol. I, Part 3',
          premises: [
            'P1 (Inadequacy of External Conformity): Pre-conventional compliance (Stages 1–2) collapses whenever surveillance disappears or self-interest shifts, offering no reliable moral anchor.',
            'P2 (Limits of Conventional Law-and-Order): While Stage 4 social-system loyalty stabilizes everyday civic peace, equating “right” with existing positive law leaves the citizen helpless when a legal regime itself institutionalizes injustice (e.g., apartheid or genocidal statutes).',
            'P3 (Progressive Reversibility & Universalizability): Each higher cognitive-moral stage widens role-taking capacity and resolves conflicts that lower stages cannot adjudicate consistently—culminating in Stage 5 (prior human rights / social contract) and Stage 6 (universally reversible principles of justice and equal dignity).',
            'P4 (Philosophical–Psychological Convergence): Higher stages are not merely statistically later; they are morally more adequate because they satisfy formal criteria of prescriptivity and universalizability.',
          ],
          bridgeRule:
            'A moral framework that resolves conflicts across competing social systems while honoring every person’s reversible claim is structurally superior to conventional conformity.',
          conclusion:
            'Therefore, mature moral psychology culminates in **Post-conventional principled reasoning**, empowering citizens and public officials to critique and reform unjust positive laws in light of universal justice.',
          classicObjection:
            'Carol Gilligan and virtue ethicists object that equating moral maturity exclusively with abstract Stage 6 justice marginalizes relational care, situational empathy, and habitual emotional virtue.',
          counterReply:
            'Kohlberg maintains that Stage 6 justice is not bloodless legalism—it relies on universal empathetic role-taking (“moral musical chairs”)—while contemporary public ethics integrates Kohlberg’s principled justice with Goleman’s EQ and care responsiveness.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ego-Defensive Function',
          tradition: 'Social & Moral Psychology (Katz 1960)',
          literalMeaning: 'Protecting the ego from threatening internal truths',
          technicalMeaning:
            'The attitude function that shields self-image against repressed insecurity, guilt, or status anxiety through projection, rationalization, and out-group scapegoating; resistant to pure factual refutation.',
          contrastTerm: 'Knowledge Function / Value-Expressive Function',
          sourceAnchor: 'Katz, D. (1960), POQ 24(2): 163–204',
        },
        {
          term: 'Stereotype vs. Prejudice',
          tradition: 'Social Psychology of Bias',
          literalMeaning: 'Rigid mental mold (*stereos + typos*) vs. premature adverse judgment (*praejudicium*)',
          technicalMeaning:
            'A **stereotype** is a rigidified cognitive generalization about a group (often linked to cognitive economy / knowledge shortcuts); **prejudice** is an entrenched, typically negative affective-evaluative attitude resisting evidence (often powered by ego-defense).',
          contrastTerm: 'Differentiated Evidence-Responsive Belief',
          sourceAnchor: 'Katz (1960); Unit 2 Topic 2',
        },
        {
          term: 'Post-Conventional Morality (Stages 5–6)',
          tradition: 'Cognitive Moral Development (Kohlberg 1981)',
          literalMeaning: 'Moral reasoning beyond inherited social conventions',
          technicalMeaning:
            'Moral orientation differentiating universal ethical principles (Stage 6) and prior social-contract rights/utility (Stage 5) from blind obedience to positive laws (Stage 4) or peer approval (Stage 3).',
          contrastTerm: 'Pre-Conventional (S1–2) & Conventional (S3–4) Morality',
          sourceAnchor: 'Kohlberg, L. (1981), Essays on Moral Development, Vol. I, Part 3',
        },
        {
          term: 'Emotional Intelligence & Amygdala Hijack',
          tradition: 'Affective Moral Psychology (Goleman 1995)',
          literalMeaning: 'Intelligent integration of emotion with reasoned agency',
          technicalMeaning:
            'The fivefold competency of **self-awareness, self-regulation, motivation, empathy, and social skill**; prevents acute limbic *amygdala hijacking* that overrides reflective moral judgment.',
          contrastTerm: 'Purely Cognitive IQ / Impulsive Emotional Hijacking',
          sourceAnchor: 'Goleman, D. (1995), Emotional Intelligence, Parts 2 & 3',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: ETHICS IN PUBLIC GOVERNANCE
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Ethics in Public Governance',
      whatThisUnitCovers:
        'Unit 3 brings ethical theory and moral psychology into the heart of public administration, civic institutions, and planetary public policy. Anchored in Patrick J. Sheeran (*Ethics in Public Administration: A Philosophical Approach*, Chs. 1, 4, 5, 6, 10), it challenges the myth of “value-neutral” bureaucracy, defining core public values—**integrity, empathy, impartiality, honesty, and accountability**—and analyzing administrative discretion, institutional corruptibility, and the twin pillars (structural rules + virtuous character) for strengthening ethical governance. Complementing Sheeran, Dale Jamieson (*“Ethics, Public Policy, and Global Warming”*, 1993, pp. 313–328) exposes why global environmental crises exceed traditional individualist ethics of localized intentional harm, demanding new collective public-value paradigms, further enriched by Rajendra Prasad (2010), Ashwani Peetush (2015), and M. Shastri (2015).',
      simpleIntro:
        'Imagine a district officer choosing who receives disaster relief, or a policymaker deciding how to cut carbon emissions. Unlike private friendships, public power affects thousands of strangers at once. This unit examines ethics inside government and public policy. Patrick Sheeran breaks down the core virtues that keep institutions trustworthy—integrity, impartiality, empathy, and accountability—and warns how unchecked discretion can quietly open the door to corruption. Then Dale Jamieson tackles climate change, showing why our old rules about "person A harming person B" break down when billions of everyday habits slowly warm the entire planet, demanding courageous public values instead.',
      readingGuides: [
        {
          citation: 'Sheeran (2007) & Jamieson (1993) — Public Administration Ethics and Climate Responsibility',
          simpleTakeaway:
            'Sheeran argues that public officials carry a double duty: follow fair procedures without playing favorites, yet show human empathy toward vulnerable citizens—and stay transparent so power doesn’t rot into corruption. Jamieson explains why global warming confuses our moral instincts: driving one car seems harmless, yet together we injure future generations, meaning individual guilt isn’t enough without bold public policy.',
          deepInsight:
            'Sheeran bridges deontological rule-fidelity and Aristotelian virtue within bureaucratic discretion, showing how institutional checks and cultivated integrity counteract administrative corruptibility. Jamieson exposes a structural crisis in moral philosophy: classical ethics presupposes identifiable individual perpetrators and localized harms, whereas climate change is collective, diffuse, and intergenerational—requiring value-transformation and collective public institutions over purely individualistic moralism.',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Foundational Public Values: Integrity, Impartiality, Empathy, Honesty, and Accountability',
          tier: 'Basic',
          layer1_whatIsIt:
            'Drawing on Patrick J. Sheeran (*Ethics in Public Administration*, Chs. 1, 4, 5, 6), public governance is never a purely mechanical execution of statutes; it rests on foundational **public values** that define democratic trusteeship: **Integrity** (wholeness and consistency between ethical principles and action across public and private spheres), **Impartiality / Neutrality** (non-partisan, fair treatment of all citizens without fear or favor), **Honesty** (truthfulness and transparency in public records and communication), **Empathy** (compassionate responsiveness to vulnerable citizens behind policy files), and **Accountability** (answerability to citizens, law, and moral standards for both decisions and omissions).',
          layer2_whyItMattersAndAnalogy:
            'A brilliant civil servant who applies statutes strictly yet treats desperate pensioners with cold disdain lacks **empathy**; a warm-hearted official who bends procurement rules for loyal friends lacks **impartiality** and **integrity**; an efficient technocrat who hides cost overruns lacks **honesty** and **accountability**. Think of a bridge’s suspension cables: no single cable carries the span alone. Without integrity, power corrupts; without impartiality, public office becomes partisan loot; without empathy, rules turn cruel; without accountability, mistakes never self-correct.',
          layer3_deepMechanism:
            'Sheeran grounds these public values philosophically across his prescribed chapters: **(1) Critique of Administrative Value-Neutrality (Ch. 1 & 4):** Classical Weberian or Wilsonian caricatures imagined administrators as neutral machines merely executing politicians’ value choices. Sheeran demonstrates why this separation fails: **every act of policy implementation, budgeting, priority-setting, and enforcement involves normative value judgments**. Because statutes are general and ambiguous, **administrative discretion** is unavoidable—making philosophical ethics core to administration rather than an optional ornament. **(2) Moral Anchoring of Public Values (Ch. 5–6):** Sheeran links public values to established ethical traditions (deontological duty, utilitarian public interest, justice/fairness, and Aristotelian character): **Integrity** fuses personal moral wholeness with public trust; **Impartiality** implements Rachels/Rawlsian fairness so neither partisan pressure nor social bias skews public goods; **Honesty** sustains democratic consent through truthful disclosure; **Empathy** prevents bureaucratic alienation by recognizing citizens as vulnerable ends-in-themselves; **Accountability** operationalizes **probity**—requiring transparent reasons, audit trails, and willingness to face scrutiny. **(3) Levels of Commitment (Prasad 2010) & Pluralist Toleration (Peetush 2015):** Rajendra Prasad shows that applying public norms requires calibrating commitment levels across minimal civic rules vs. aspirational public ideals, while Ashwani Peetush argues that democratic governance in diverse societies like India requires not merely cold Western non-interference, but **interconnected toleration** respecting deep multiplicity.',
          layer4_dialecticalObjections:
            'Hard-nosed administrative realists raise the **“Tension of Values” and “Dirty Hands” objection**: in crisis governance, impartiality and strict honesty can collide with empathy or urgent public welfare (e.g., withholding panic-inducing intelligence or prioritizing vulnerable districts amid scarcity), and neutral civil servants sometimes face elected ministers demanding partisan compliance. Sheeran (Chs. 5, 6, 10) replies that philosophical ethics does **not** promise friction-free checklists: rather, moral reflection equips administrators to **rank and justify trade-offs transparently**—recognizing that **impartiality means political non-partisanship toward constitutional justice, NOT blind obedience to illegal or corrupt orders**, and that empathy works *within* impartial criteria (e.g., universal vulnerability rules) rather than arbitrary favoritism.',
          layer5_expertFrontierAndTrap:
            'Keep three precision distinctions sharp for exams: **(1) “Neutrality” ≠ “Moral Indifference”:** In public life, **political neutrality** means serving lawful constitutional governments without partisan bias—**not** remaining neutral between honesty and embezzlement, or between human rights and atrocities! **(2) “Probity” vs. “Mere Legality”:** **Probity** (a core syllabus keyword) demands positive moral uprightness, incorruptibility, and fidelity to the spirit of public trust—going *beyond* merely avoiding technical criminal indictments. **(3) Integrity ≠ Stubbornness:** Integrity is coherence with *sound ethical principles*, including willingness to admit error and uphold accountability, not rigid ego-defense.',
          primarySource: 'Sheeran, P. J. (2007), Ethics in Public Administration: A Philosophical Approach, Chs. 1, 4, 5, 6, 10; Suggested: Prasad (2010); Peetush (2015)',
          recallAnchor: 'Public Administration ≠ Value-Neutral → Discretion needs Integrity + Impartiality + Honesty + Empathy + Accountability → Probity exceeds bare legality.',
        },
        {
          id: 'u3_c2',
          name: 'Corruptibility, Administrative Discretion, and Strengthening Ethical Conduct',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In Chapters 4, 6, and 10 of *Ethics in Public Administration*, Patrick J. Sheeran defines public **corruption** as the **abuse or subversion of entrusted public authority, discretion, or resources for private, familial, or partisan gain**, and **corruptibility** as the institutional and psychological vulnerability that normalizes such abuse. Strengthening ethical governance requires an integrated **two-pronged architecture**: **external institutional safeguards** (transparency, conflict-of-interest rules, independent audits, whistleblower protection) combined with **internal moral agency** (virtue formation, principled discretion, and ethical leadership).',
          layer2_whyItMattersAndAnalogy:
            'Why do strict anti-corruption laws alone so often fail—or merely push bribery from overt cash envelopes into subtle procurement loopholes? Imagine trying to stop leaks in a rotten dam purely by posting warning signs (“Do Not Leak!”) while leaving pressurized cracks unsealed and inspectors untrained. Rules without moral culture invite creative evasion (*compliance minimalism*), whereas preaching virtue without transparent checks leaves honest officials exposed to systemic extortion and peer pressure.',
          layer3_deepMechanism:
            'Sheeran diagnoses corruptibility and its remedies across three interlocking levels (Chs. 4, 6, 10): **(1) Structural Roots of Corruptibility:** Corruption flourishes wherever **wide unmonitored discretion** combines with **low transparency, weak accountability, and permissive organizational culture** (“everyone takes a cut”). Psychological rationalizations—echoing Katz’s ego-defense (“I’m underpaid,” “this speeds up development,” “it’s just a cultural gift”)—gradually erode moral sensitivity from minor favors to systemic capture. **(2) The Discretion Dilemma:** Removing *all* administrative discretion via hyper-rigid rules paralyzes governance and harms citizens in unforeseen cases; yet unchecked discretion breeds nepotism and bribery. Sheeran’s solution is **principled, reasoned discretion**: officials must ground discretionary choices in articulable public values, document rationales openly, and submit to ex-post review. **(3) Twin Pillars of Ethical Strengthening (Ch. 10):** Sustainable ethical governance unites **(a) Institutional / Compliance Mechanisms**—enforceable codes of conduct, open data/transparency portals, asset disclosure, separation of adjudicative roles, and protected **whistleblowing** channels—with **(b) Moral / Integrity Mechanisms**—continuous ethics education emphasizing philosophical reasoning (Kohlberg’s Stage 5–6 principles), cultivating Aristotelian character/empathy (Goleman), and visible **ethical leadership** from senior administrators who reward probity over sycophancy.',
          layer4_dialecticalObjections:
            'Cynical public-choice theorists object that administrators are inherently self-interested utility maximizers (*homo economicus*), so moral character training is naive window-dressing: only harsh surveillance and economic incentives deter corruption. Conversely, pure virtue theorists warn that excessive surveillance breeds distrust and bureaucratic paralysis (“defensive administration,” where officials refuse to sign any risky file to protect themselves). Sheeran balances both critiques: incentives and audits are indispensable guardrails against opportunistic abuse, **yet without internalized civic integrity, clever insiders always outsmart external monitors—and without ethical trust, no complex public agency can exercise courageous judgment under uncertainty**.',
          layer5_expertFrontierAndTrap:
            'Watch three critical distinctions in governance ethics: **(1) Bribery vs. Coercive vs. Collusive Corruption:** Distinguishing *extortion* (official blocks rightful citizen service until paid) from *collusion* (official and private firm split public funds together, leaving no immediate complaining victim!) explains why citizen-complaint boxes alone fail to catch high-level procurement corruption. **(2) Compliance Approach vs. Integrity Approach:** Compliance sets minimal legal floors (“don’t break the rule”); Integrity cultivates aspirational public service excellence (“serve the public good transparently”). **(3) Defensive Bureaucracy Trap:** Over-punishing honest mistakes creates **decision paralysis**; accountable governance must distinguish **corrupt self-dealing** from **good-faith administrative error**.',
          primarySource: 'Sheeran, P. J. (2007), Ethics in Public Administration: A Philosophical Approach, Chs. 4, 6, 10',
          recallAnchor: 'Corruption = Abuse of public trust for private/partisan gain | Discretion Dilemma → Principled Reasoned Discretion | Cure = Institutional Transparency + Moral Character & Leadership.',
        },
        {
          id: 'u3_c3',
          name: 'Dale Jamieson’s Global Warming Critique: Exceeding Individualist Ethics via Public Values',
          tier: 'Expert',
          layer1_whatIsIt:
            'In his seminal essay *“Ethics, Public Policy, and Global Warming”* (*Applied Ethics: A Reader*, 1993, pp. 313–328), Dale Jamieson argues that global climate change represents **not merely a scientific or economic policy challenge, but a profound crisis for inherited everyday morality**. Our classical moral paradigm—modeled on **an identifiable individual intentionally inflicting immediate, localized harm upon an identifiable victim**—breaks down when confronted by anthropogenic climate change, forcing humanity to construct new **global, intergenerational, and institution-centered public values**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose Jack intentionally steals Jill’s bicycle: cause, agent, malicious intent, victim, and remedy are crystal clear. Now consider driving a car, heating a home, or setting national energy policy: millions of ordinary, well-meaning actions across decades mix invisibly in the atmosphere to trigger droughts, floods, and coastal displacement harming unidentifiable people across borders and future centuries! Trying to govern climate policy solely through “Jack-stole-Jill’s-bike” individual guilt—or pure market cost-benefit analysis—is like trying to navigate an ocean hurricane using a backyard fence rulebook.',
          layer3_deepMechanism:
            'Jamieson’s argument unfolds in four sharp steps (pp. 313–328): **(1) Failure of Economic & Managerial Fixes Alone:** Conventional policy treats global warming purely as a technical problem of economic valuation (cost-benefit analysis) or geo-engineering management. Yet deep scientific uncertainties, catastrophic tail risks, non-linear ecological thresholds, and priceless non-market goods (biodiversity, human cultures, future lives) resist neat monetary pricing, while **discounting the future** systematically devalues unborn generations. **(2) Collapse of the Traditional Moral Responsibility Paradigm:** Jamieson shows our folk and classical moral vocabulary evolved for cases where **(a) an individual acts intentionally, (b) causation is direct and traceable, (c) harm is localized in space and time, and (d) perpetrator and victim are clearly identifiable**. Global warming breaks **all four** conditions simultaneously: emissions are incremental, collective, largely unintentional by-products of ordinary living, and dispersed globally across centuries. **(3) Why Neither Pure Individual Guilt Nor Fatalism Works:** Because any single commuter’s emission barely alters global climate trajectories, individualist ethics risks either paralyzing guilt or cynical abdication (“my action makes zero difference”). Yet treating climate harm as a mere natural “act of God” ignores collective moral agency! **(4) Imperative of a Public-Value Paradigm Shift:** Jamieson concludes that public policy must deliberately cultivate **new public values**: humility before ecological complexity, **intergenerational and global justice** (shared yet differentiated responsibility), non-anthropocentric respect for nature, and **collective institutional virtue**—redesigning political, legal, and cultural norms so sustainable conduct becomes structurally supported rather than left to heroic individual sacrifice. M. Shastri (2015) reinforces this by framing Sustainable Development Goals as an obligation binding ends *and* sustainable means.',
          layer4_dialecticalObjections:
            'Individualist virtue ethicists and carbon-footprint advocates object that letting individuals off the hook until global institutions act breeds **moral complacency**: surely consumers and citizens bear *some* direct moral duty to curb wasteful consumption and pressure governments? Likewise, welfare economists argue that shadow carbon pricing and global cap-and-trade *can* translate ethical commitments into enforceable incentives without discarding cost-benefit tools. Jamieson’s reply is nuanced: he does **not** excuse individual carelessness; rather, he argues that **personal lifestyle virtues must be paired with, and reoriented toward, collective political and institutional transformation**—because transforming energy grids, urban transport, and international treaties is a quintessential **public-value and governance task**, not a private consumer hobby.',
          layer5_expertFrontierAndTrap:
            'Guard against three subtle exam traps on Jamieson (1993): **(1) “Jack-and-Jill” Paradigm Trap:** Remember Jamieson’s exact diagnosis—inherited ethics focuses on *intentional, immediate, localized, individual* harm; global warming is *unintentional, delayed, diffuse, and collective*. **(2) Not Anti-Science or Anti-Economics, But Anti-Reductionism:** Jamieson does **not** reject climate science or economic instruments; he shows that **economics and management presuppose prior normative value choices** (such as how we value future persons and non-human ecosystems), so value questions cannot be dodged as “purely technical.” **(3) Policy Link:** In DU exams, Jamieson is frequently paired with **Shastri (2015)** on Sustainable Development Goals and **Sheeran** on public accountability to bridge local administration with global environmental justice.',
          primarySource: 'Jamieson, D. (1993), “Ethics, Public Policy, and Global Warming”, in Applied Ethics: A Reader, pp. 313–328; Suggested: Shastri (2015)',
          recallAnchor: 'Traditional Ethics (Intentional, Direct, Local, Individual) Breaks on Climate Change (Unintentional, Diffuse, Global, Intergenerational) → Reject Pure CBA/Discounting → Build Collective Public Values.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Sheeran’s Philosophical Argument Against Administrative Value-Neutrality',
          proponent: 'Patrick J. Sheeran',
          sourceWork: 'Sheeran, P. J. (2007), Ethics in Public Administration: A Philosophical Approach, Chs. 1, 4, 5',
          premises: [
            'P1 (Limits of Statutory Specificity): Legislative statutes and executive mandates are necessarily general and cannot anticipate every concrete social conflict, resource scarcity, or emergency.',
            'P2 (Unavoidability of Administrative Discretion): Public administrators must routinely interpret vague standards (“public interest,” “reasonable care,” “equitable relief”), allocate scarce budgets, and prioritize enforcement.',
            'P3 (Value-Ladenness of Choice): Every interpretive or allocative choice privileges certain moral and social values (fairness, efficiency, mercy, security) over competing values.',
            'P4 (Democratic Accountability): Denying the value-ladenness of administration under the myth of mechanical “neutrality” hides real value judgments from public scrutiny and weakens moral accountability.',
          ],
          bridgeRule:
            'If administrative action necessarily involves discretionary value-choices that profoundly affect citizens’ rights and welfare, then ethical reasoning is constitutive of competent public administration.',
          conclusion:
            'Therefore, public administration is **inherently normative and value-laden**, requiring administrators grounded in explicit public values (integrity, impartiality, empathy, honesty, accountability) rather than false claims of value-neutrality.',
          classicObjection:
            'Classical Weberian theorists warn that inviting bureaucrats to make explicit moral value judgments undermines democratic legitimacy, allowing unelected officials to substitute private conscience for elected law.',
          counterReply:
            'Sheeran clarifies that **ethical discretion operates *inside* constitutional accountability**, not above it: public values like impartiality and legality forbid partisan freelancing, while honest philosophical reasoning prevents administrators from hiding arbitrary bias behind “just following orders.”',
        },
        {
          id: 'u3_arg2',
          title: 'Jamieson’s Argument That Global Warming Demands a Public-Value Paradigm Shift',
          proponent: 'Dale Jamieson',
          sourceWork: 'Jamieson, D. (1993), “Ethics, Public Policy, and Global Warming”, pp. 313–328',
          premises: [
            'P1 (Structure of Traditional Moral Responsibility): Ordinary Western moral concepts assign blame cleanly when an identifiable individual intentionally causes immediate, localized harm to an identifiable victim.',
            'P2 (Causal Structure of Climate Change): Anthropogenic global warming arises from billions of routine, individually negligible, largely unintentional actions whose cumulative harm impacts dispersed global populations and unborn future generations across centuries.',
            'P3 (Inadequacy of Economic Cost-Benefit Reduction): Attempting to resolve climate policy solely through economic valuation fails because irreversible ecological losses, deep uncertainty, and future human lives cannot be neutrally priced or fairly discounted.',
            'P4 (Collective Agency Imperative): Without revising our moral vocabulary, individuals oscillate between helplessness and denial while institutions delay structural transformation.',
          ],
          bridgeRule:
            'When an existential planetary threat exceeds both individualist causal blame and purely economic pricing, effective policy requires restructuring collective moral norms.',
          conclusion:
            'Therefore, climate policy cannot succeed as mere technical management; it demands a **fundamental shift in public values** prioritizing global equity, intergenerational stewardship, institutional responsibility, and humility toward non-human nature.',
          classicObjection:
            'Market economists argue that once societies agree on an emission cap or social cost of carbon, market pricing achieves climate targets far more efficiently than preaching abstract “new values.”',
          counterReply:
            'Jamieson replies that *setting* the carbon cap, choosing the discount rate for future lives, and deciding global burden-sharing *already* presuppose the very ethical value commitments that technical economics cannot generate on its own.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Probity in Governance',
          tradition: 'Public Administration Ethics',
          literalMeaning: 'Tested uprightness, honesty, and moral soundness (*probitas*)',
          technicalMeaning:
            'Strict adherence to the highest principles of integrity, incorruptibility, transparency, and fiduciary fidelity to public trust—demanding more than mere avoidance of technical illegality.',
          contrastTerm: 'Bare Legal Compliance / Corruptibility',
          sourceAnchor: 'Sheeran (2007), Chs. 5–6, 10; Course Keywords',
        },
        {
          term: 'Administrative Discretion',
          tradition: 'Philosophy of Public Administration',
          literalMeaning: 'Sound judgment within statutory boundaries',
          technicalMeaning:
            'The unavoidable interpretive latitude exercised by public officials where laws leave gaps or competing priorities; requires principled public-value reasoning and transparent accountability to prevent arbitrary bias or corruption.',
          contrastTerm: 'Mechanical Value-Neutrality / Arbitrary Caprice',
          sourceAnchor: 'Sheeran (2007), Chs. 4 & 6',
        },
        {
          term: 'Intergenerational & Global Climate Justice',
          tradition: 'Environmental & Policy Ethics (Jamieson 1993)',
          literalMeaning: 'Fairness across nations and across present vs. future generations',
          technicalMeaning:
            'The ethical demand to protect distant peoples and unborn generations from cumulative, non-localized climate harms rather than discounting their welfare in short-term economic cost-benefit calculations.',
          contrastTerm: 'Localized Individualist Harm Model / Pure Temporal Discounting',
          sourceAnchor: 'Jamieson, D. (1993), pp. 313–328',
        },
        {
          term: 'Interconnected Political Toleration',
          tradition: 'Cross-Cultural Political Ethics (Peetush 2015)',
          literalMeaning: 'Respectful coexistence grounded in relational multiplicity',
          technicalMeaning:
            'An Indian pluralist model of toleration and human rights rooted in **multiplicity and interconnectedness of selves**, contrasting with atomistic liberal non-interference.',
          contrastTerm: 'Indifferent Atomistic Toleration / Cultural Homogenization',
          sourceAnchor: 'Peetush, A. (2015), pp. 205–228 (Suggested Reading)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: PROFESSIONAL AND WORKPLACE ETHICS
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Professional and Workplace Ethics',
      whatThisUnitCovers:
        'Unit 4 applies ethical theory and governance probity to professions, corporations, and modern workplaces. Grounded in R. S. Naagarazan (*A Textbook on Professional Ethics and Human Values*, Chs. 1, 2, 5), it links personal **human values** (integrity, work ethic, civic virtue, caring, honesty, empathy, character) to structured **professional ethics**—covering types of inquiry (normative, conceptual, factual), moral autonomy, engineering/professional roles, ethical dilemmas, **codes of conduct**, **conflicts of interest**, **confidentiality**, **whistleblowing**, **safety and risk**, and **corporate social responsibility (CSR)** across fields (engineering, business, medicine, law, media, and technology). It deepens workplace theory via Robert C. Solomon (*“Corporate Roles, Personal Virtues”*, 1993, pp. 201–221) on Aristotelian corporate community and Bernard & Jan Boxill (*“Affirmative Action”*, 2003, pp. 118–127) on workplace justice.',
      simpleIntro:
        'Almost all of us will spend years working inside teams, hospitals, companies, or offices. What should you do if your boss asks you to hide a safety flaw, or if a client offers an expensive "thank-you" gift that compromises your judgment? This final unit brings philosophy straight into the modern workplace. R. S. Naagarazan explores what makes a profession ethical—combining personal human values with clear professional codes. We tackle tough real-world choices: navigating conflicts of interest, protecting confidential trust, knowing when to blow the whistle on wrongdoing, and understanding why businesses owe genuine care to their surrounding communities.',
      readingGuides: [
        {
          citation: 'Naagarazan (2006) — Professional Ethics and Human Values',
          simpleTakeaway:
            'Being a true professional means more than technical skill—it means putting public safety and honesty ahead of easy profit. Naagarazan walks through everyday workplace tests: turning down gifts that buy bias, keeping private records safe, speaking up ethically as a whistleblower when lives are at risk, and treating companies as good neighbors through social responsibility.',
          deepInsight:
            'Naagarazan grounds professional ethics in the interplay between internal moral autonomy and external codes of conduct. Rather than reducing workplace ethics to legal compliance, he integrates Aristotelian character virtues with concrete institutional dilemmas—conflicts of interest, confidentiality, justified whistleblowing, and corporate social responsibility (CSR)—framing professions as moral communities accountable to public trust.',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Human Values, Professional Moral Autonomy, and Codes of Conduct',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *A Textbook on Professional Ethics and Human Values* (Chs. 1 & 2), R. S. Naagarazan grounds workplace competence in **human values** (truth, integrity, work ethic, civic virtue, caring, respect for others, courage, empathy, and character) and defines **professional ethics** as the morally justified standards guiding specialized practitioners who hold public trust. Rather than passive rule-obedience, mature professionalism cultivates **moral autonomy**—the skill and habit of thinking independently about moral issues using **normative, conceptual, and factual inquiry**—supported (but never replaced) by **professional codes of conduct**.',
          layer2_whyItMattersAndAnalogy:
            'Why can a brilliant software engineer or physician still commit disastrous workplace harm? Because technical expertise answers “can we build or prescribe this?”—never “ought we deploy it at this risk to users or patients?” Imagine a ship’s navigation chart and maritime code: the printed code provides indispensable shared lanes, warnings, and disciplinary standards (*roles of codes*), yet no printed manual anticipates every sudden reef or fogbank—for that, the captain needs **moral autonomy** and sound human character.',
          layer3_deepMechanism:
            'Naagarazan systematically unpacks professional foundations across Chapters 1, 2, and 5: **(1) Human Values & Work Ethic (Ch. 1):** Work is not mere drudgery traded for a paycheck; a healthy **work ethic** unites diligence, fairness, punctuality, accountability, and **civic virtue** with empathy, honesty, and respect for human dignity—creating an ethical **work culture** rather than toxic compliance or cutthroat rivalry. **(2) Three Modes of Professional Inquiry (Ch. 2):** Resolving workplace dilemmas requires separating **(a) Normative Inquiry** (identifying which moral standards and public obligations ought to govern), **(b) Conceptual Inquiry** (clarifying ambiguous terms like “safety,” “bribe vs. hospitality gift,” or “confidentiality”), and **(c) Factual / Descriptive Inquiry** (verifying engineering data, test results, organizational history, and causal risk). **(3) Roles & Limits of Codes of Conduct (Ch. 2 & 5):** Codes of ethics serve vital functions—providing **inspiration and guidance**, **support** for employees resisting unethical orders, **deterrence and discipline**, **education**, and **protecting the profession’s public image**. Yet Naagarazan warns of **strict limitations**: codes are necessarily general, sometimes internally inconsistent, unable to capture every novel technological risk, and legally toothless unless backed by institutional enforcement and personal **moral autonomy**. **(4) Models of Professional Roles:** Beyond being mere “hired guns,” professionals act as **saviors, guardians, bureaucratic servants, social enablers, or game players**—demanding balance between client loyalty and paramount public safety.',
          layer4_dialecticalObjections:
            'Two opposing workplace temptations threaten professional ethics: **(a) “Role-Morality” / Hired-Gun Legalism** (“my sole duty is loyalty to the employer or client; ethics belongs to regulators”), and **(b) Anti-Code Skepticism** (“codes of conduct are hypocritical PR banners used by corporations to look virtuous while cutting corners”). Naagarazan (Chs. 2 & 5) and Solomon (1993) dismantle both: first, **paramountcy clauses** in engineering, medical, and public codes explicitly subordinate employer loyalty to **public health, safety, and welfare**—being an employee never strips away moral autonomy; second, while hypocritical “paper codes” deserve critique, well-crafted codes backed by protection for dissenters empower courageous employees to say *no* to unsafe orders with collective professional backing.',
          layer5_expertFrontierAndTrap:
            'Watch three pinpoint exam nuances in Naagarazan: **(1) Three Inquiries Trap:** Do not confuse **Normative** (*what ought to be done*), **Conceptual** (*what does “conflict of interest” or “safe” mean?*), and **Factual** (*what are the empirical stress-test numbers?*). Often an apparent “moral disagreement” collapses once factual or conceptual confusion is cleared! **(2) Moral Autonomy ≠ Moral Relativism:** For Naagarazan (following Kohlberg/Kant), moral autonomy means **reasoned self-reflection guided by universal human values**, NOT doing whatever an individual arbitrarily feels. **(3) Codes Cannot Replace Conscience:** Every standard exam question on codes of conduct expects **both** their positive functions (guidance, support, deterrence, public trust) **and** their inherent limits (vagueness, potential conflicts, lack of self-enforcement).',
          primarySource: 'Naagarazan, R. S. (2006), A Textbook on Professional Ethics and Human Values, Chs. 1, 2, 5',
          recallAnchor: 'Human Values + Work Ethic → 3 Inquiries (Normative / Conceptual / Factual) → Moral Autonomy + Codes of Conduct (Guidance & Support, never substitute for conscience).',
        },
        {
          id: 'u4_c2',
          name: 'Workplace Dilemmas: Conflicts of Interest, Confidentiality, Whistleblowing, and Risk',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In Chapters 2 and 5, R. S. Naagarazan analyzes the recurring ethical flashpoints across engineering, business, medicine, law, and public-sector workplaces: **Conflicts of Interest** (when personal, financial, or familial interests compromise—or reasonably appear to compromise—impartial professional judgment), **Confidentiality** (fiduciary duty to protect proprietary or client/patient information), **Whistleblowing** (disclosing serious illegal, unsafe, or fraudulent organizational practices to internal or external authorities), and **Occupational Safety, Risk, and Informed Consent** (managing uncertain hazards transparently rather than imposing hidden dangers on workers or the public).',
          layer2_whyItMattersAndAnalogy:
            'Imagine a structural engineer hired to certify a city bridge who discovers a fatal weld defect, while her supervisor orders silence to avoid delaying a lucrative bonus—and her brother-in-law owns the steel supplier! Four workplace tensions explode at once: **conflict of interest** (family equity), **confidentiality** (company trade data), **safety/risk** (commuter lives), and **whistleblowing** (speaking out when internal channels fail). Without clear ethical criteria, loyalty to the boss overrides public life, or reckless leaks destroy legitimate trust.',
          layer3_deepMechanism:
            'Naagarazan specifies rigorous operational distinctions for each dilemma: **(1) Conflicts of Interest:** Distinguishes **Actual** (judgment is genuinely distorted by side-interest), **Potential** (interest could distort future judgment), and **Apparent** (reasonable outsiders suspect bias, damaging institutional trust even if the official acts honestly). Includes gift-giving vs. bribery, moonlighting, and insider information; resolved via **disclosure, recusal, or divestment**. **(2) Confidentiality Limits:** Applies to trade secrets, privileged medical/legal records, and sensitive public files—yet confidentiality is **prima facie, never absolute**: it yields when overriding duties to **prevent grave physical harm, illegal fraud, or public danger** take priority. **(3) Criteria for Justified Whistleblowing:** Distinguishing *internal* (reporting up the hierarchy) vs. *external* (regulators/media) and *open* vs. *anonymous* whistleblowing, Naagarazan outlines strict moral conditions (building on classical engineering ethics standards): **(i) serious, substantial threat/harm** to the public, **(ii) verified factual evidence** (not rumor or personal vendetta), **(iii) exhaustion of internal channels** (unless futile or urgent), and **(iv) reasonable likelihood of preventing the harm** without disproportionate reckless damage. **(4) Safety, Risk, and Informed Consent:** Because absolute zero risk is impossible, “safe” means **risks are judged acceptable by informed parties** after transparent disclosure—condemning hidden corner-cutting, manipulated risk thresholds, and shifting unconsented hazards onto vulnerable workers or communities.',
          layer4_dialecticalObjections:
            'Corporate managers frequently object that **external whistleblowing betrays organizational loyalty and chills open internal candor**, while rigid **conflict-of-interest** bans exclude seasoned experts from advisory boards. Ethical analysis turns this objection on its head: true organizational loyalty seeks the institution’s long-term integrity and survival, not short-term cover-ups that lead to catastrophic recalls, lawsuits, and fatalities; when management suppresses internal dissent, external whistleblowing becomes a **last-resort rescue of public safety**, not treason. Similarly, transparent **recusal and disclosure** preserve expert participation without secret bias.',
          layer5_expertFrontierAndTrap:
            'Avoid three costly errors on workplace dilemmas: **(1) “Apparent” Conflict of Interest Is Still an Ethical Failure:** Even if an official insists “I didn’t let my spouse’s contract affect my grading,” **failing to disclose and recuse** still violates workplace ethics because public trust depends on *visible* impartiality. **(2) Whistleblowing Exhaustion Rule:** Skipping directly to media leaks over a minor grievance or unverified suspicion fails moral justification—internal reporting and solid factual documentation come first unless imminent catastrophe or top-level cover-up blocks internal channels. **(3) Affirmative Action & Workplace Equity Link (Boxill & Boxill 2003):** Workplace fairness also involves structural inclusion—distinguishing **backward-looking compensatory** arguments (repairing historical exclusion) from **forward-looking** arguments (role models, diverse perspectives, breaking entrenched caste/gender/racial glass ceilings).',
          primarySource: 'Naagarazan, R. S. (2006), Chs. 2 & 5; Suggested: Boxill, B., & Boxill, J. (2003), “Affirmative action”, pp. 118–127',
          recallAnchor: 'COI (Actual/Potential/Apparent → Disclose/Recuse) | Confidentiality (Prima facie, yields to grave public harm) | Whistleblowing (Grave harm + Evidence + Internal exhaustion + Effectiveness).',
        },
        {
          id: 'u4_c3',
          name: 'Corporate Community, Aristotelian Virtue, and CSR Across Professions',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Synthesizing R. S. Naagarazan (Ch. 5 on global corporate issues, environmental/cyber ethics, and moral leadership) with Robert C. Solomon (*“Corporate Roles, Personal Virtues: An Aristotelian Approach to Business Ethics”*, 1993, pp. 201–221), contemporary workplace ethics rejects the myth that business and professions are amoral jungles (“business is business”). Instead, Solomon conceives the corporation as a **human community** of shared practices whose members thrive when **corporate roles align with Aristotelian personal virtues** (honesty, fairness, trustworthiness, toughness tempered by compassion), reinforced by **Corporate Social Responsibility (CSR)** toward workers, communities, and the environment.',
          layer2_whyItMattersAndAnalogy:
            'If a manager tells herself, “At home I’m compassionate and honest, but at work my corporate role demands ruthless deception,” she suffers moral schizophrenia—splitting one human life into warring masks. Compare a great symphony orchestra or hospital surgical team: while competition with rival teams exists, the internal life of the organization depends on mutual trust, craftsmanship, pride in excellence, and serving the public good. As Solomon argues, profitability is a necessary condition of corporate survival—just as breathing is necessary for human life—**not** the sole meaning or purpose of the enterprise!',
          layer3_deepMechanism:
            'Combining Solomon (1993) and Naagarazan (Ch. 5) establishes a cross-professional architecture across four domains: **(1) Solomon’s Aristotelian Critique of Atomism & Role-Divorce:** Mainstream business ideology borrows two false pictures: **individualist atomism** (treating employees as isolated self-interested contractors) and **pure instrumentalism** (treating profit maximization as the sole corporate end). Drawing on Aristotle (*polis*, *ergon*, *aretē*), Solomon argues corporations are **communal practices** embedded in wider society; personal integrity requires harmonizing **corporate role-duties** with **personal virtues** (*honesty, fairness, trustworthiness, care, civic responsibility*) so workplace excellence builds character rather than eroding it. **(2) Moral Leadership & CSR (Naagarazan Ch. 5):** Across multinational corporations, leaders exercise **moral leadership** by embedding ethical values into corporate strategy—upholding labor dignity, fair supply chains, environmental stewardship (preventing pollution dumping across weak jurisdictions), and genuine **Corporate Social Responsibility (CSR)** beyond superficial charity. **(3) Cross-Field Professional Ethics:** Different professions share core fiduciary trusteeship over asymmetric power—**Medicine** (patient autonomy, informed consent, non-maleficence), **Law** (justice, zealous representation bounded by truthfulness to court), **Engineering & Tech/Cyber** (public safety, data privacy, algorithmic fairness, anti-surveillance responsibility), and **Media/Academia** (truthful reporting, intellectual honesty, non-plagiarism). **(4) Workplace Inclusion (Boxill & Boxill 2003):** Fair workplaces proactively counter systemic discrimination through defensible affirmative-action policies balancing merit, desert, and equal opportunity.',
          layer4_dialecticalObjections:
            'Milton Friedman’s famous shareholder-primacy doctrine objects that corporate managers are fiduciary agents of owners whose sole social responsibility is to **increase profits** within legal rules—spending corporate funds on CSR or social virtues amounts to unauthorized “taxation” of shareholders! Solomon (1993) and Naagarazan (Ch. 5) refute this sharply: **(a) Confusion of Means and Purpose:** Profit is an essential **enabling measure** of corporate viability (like oxygen), not an exclusive moral end that authorizes degrading workers, communities, or ecosystems; **(b) Social License:** Corporations exist by legal charter granted by society precisely to create useful goods and services responsibly; **(c) Empirical Self-Defeat:** Trustworthy, virtue-driven workplaces inspire loyalty, retain talent, and avert catastrophic reputational and regulatory ruin far better than cynical profit-only extraction.',
          layer5_expertFrontierAndTrap:
            'Pinpoint three subtle traps in Unit 4 essays: **(1) Solomon’s Exact Target:** Solomon is **NOT** attacking business or profit; he attacks **abstracted role-morality and atomistic “cowboy capitalism”** by showing that business *already* presupposes Aristotelian community, trust, and personal virtues! **(2) CSR ≠ Late-Stage Philanthropy:** Genuine CSR means ethical responsibility **inside core operations** (safe factories, honest marketing, ecological sustainability), NOT merely donating 2% of profits gained through unsafe labor or toxic dumping! **(3) Cross-Reading Synthesis:** In 10- and 20-mark Unit 4 essays, weaving **Naagarazan (Chs. 1, 2, 5)** together with **Solomon (1993)**, **Boxill & Boxill (2003)**, and **Peetush/Prasad** demonstrates true doctoral synthesis of the official Essential and Suggested Readings.',
          primarySource: 'Naagarazan, R. S. (2006), Ch. 5; Suggested: Solomon, R. C. (1993), “Corporate roles, personal virtues”, pp. 201–221; Boxill & Boxill (2003)',
          recallAnchor: 'Solomon: Corporation = Aristotelian Human Community (Profit = Oxygen, not Sole Purpose; Unite Corporate Role & Personal Virtue) + Naagarazan: CSR, Global/Cyber Ethics & Moral Leadership.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Solomon’s Aristotelian Argument Against Corporate Role–Personal Virtue Divorce',
          proponent: 'Robert C. Solomon',
          sourceWork: 'Solomon, R. C. (1993), “Corporate roles, personal virtues: An Aristotelian approach to business ethics”, pp. 201–221',
          premises: [
            'P1 (Rejection of Atomistic Instrumentalism): Corporations are not mere legal fictions or disconnected collections of profit-maximizing atoms; they are real human communities embedded within wider civic life.',
            'P2 (Profit as Sustaining Condition, Not Ultimate Telos): Just as breathing sustains biological life without being life’s sole purpose, profit sustains a corporation without exhausting its human and social *telos* (providing valuable goods, meaningful work, and civic contribution).',
            'P3 (Unity of Moral Character): Aristotelian *aretē* (virtue) requires an integrated character across life; splitting “ruthless corporate role” from “decent private self” breeds alienation, bad faith, and systemic unethical behavior.',
            'P4 (Trust as Market Foundation): Cooperative enterprise itself collapses without basic personal virtues—honesty, fairness, trustworthiness, and mutual care.',
          ],
          bridgeRule:
            'Because corporate practices are social institutions sustained by virtue and civic purpose rather than amoral machines, personal virtue and corporate role-responsibility must cohere.',
          conclusion:
            'Therefore, sound business and workplace ethics must reject “amoral role-morality” and ground corporate conduct in **Aristotelian personal virtues cultivated within a responsible corporate community**.',
          classicObjection:
            'Shareholder-primacy theorists argue that managers are hired purely to maximize shareholder returns, so importing Aristotelian civic virtues compromises fiduciary efficiency.',
          counterReply:
            'Solomon replies that shareholders themselves are citizens inhabiting the same social world, and long-term enterprise value depends on public trust, employee loyalty, and social legitimacy rather than predatory short-termism.',
        },
        {
          id: 'u4_arg2',
          title: 'Naagarazan’s Paramountcy & Conditional Justification Argument for Whistleblowing',
          proponent: 'R. S. Naagarazan',
          sourceWork: 'Naagarazan, R. S. (2006), A Textbook on Professional Ethics and Human Values, Chs. 2 & 5',
          premises: [
            'P1 (Paramountcy of Public Safety and Welfare): Specialized professionals (engineers, physicians, auditors, public managers) hold asymmetric technical knowledge creating a fiduciary duty to prioritize public health, safety, and welfare above employer convenience.',
            'P2 (Prima Facie Confidentiality & Loyalty): Employees ordinarily owe confidentiality and cooperative loyalty to employers so organizations can function smoothly without reckless leaks.',
            'P3 (Conflict Override Condition): When an organization persists in illegal fraud or grave, preventable harm to public safety despite internal warnings, confidential obedience becomes complicity in severe harm.',
            'P4 (Proportionality & Evidentiary Safeguards): To protect organizations from malicious or reckless accusations, external disclosure must be supported by documented evidence, exhaustion of accessible internal remedies, and reasonable prospect of preventing harm.',
          ],
          bridgeRule:
            'When higher fiduciary duty to prevent serious public harm overrides prima facie loyalty—and strict evidentiary and procedural safeguards are met—disclosing wrongdoing becomes morally permissible or obligatory.',
          conclusion:
            'Therefore, **external whistleblowing is morally justified** (and protected in ethical governance) whenever grave public harm, verified evidence, internal exhaustion, and preventive efficacy are established.',
          classicObjection:
            'Management critics warn that legitimizing whistleblowing encourages disloyal vigilantes, undermines team trust, and exposes proprietary trade secrets to competitors.',
          counterReply:
            'Naagarazan notes that requiring verified evidence and internal-channel exhaustion screens out frivolous vigilantes—while building genuinely receptive internal ethics ombudsmen removes the need for external leaks altogether.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Moral Autonomy (Professional)',
          tradition: 'Professional & Engineering Ethics (Naagarazan 2006)',
          literalMeaning: 'Self-governed moral reasoning in professional practice',
          technicalMeaning:
            'The skill and habit of thinking rationally and independently about ethical issues using normative, conceptual, and factual inquiry—resisting blind employer pressure or mere conformity.',
          contrastTerm: 'Hired-Gun Compliance / Heteronomous Obedience',
          sourceAnchor: 'Naagarazan (2006), Ch. 2',
        },
        {
          term: 'Conflict of Interest (Actual, Potential, Apparent)',
          tradition: 'Workplace & Governance Ethics',
          literalMeaning: 'Clash between secondary private interest and primary fiduciary duty',
          technicalMeaning:
            'A situation where personal, financial, or familial ties either impair (**actual**), could impair (**potential**), or reasonably seem to impair (**apparent**) impartial professional judgment; resolved via disclosure and recusal.',
          contrastTerm: 'Disinterested Fiduciary Impartiality',
          sourceAnchor: 'Naagarazan (2006), Ch. 5; Sheeran (2007)',
        },
        {
          term: 'Whistleblowing (Internal vs. External)',
          tradition: 'Organizational & Professional Ethics',
          literalMeaning: 'Sounding an alarm on institutional misconduct',
          technicalMeaning:
            'Disclosure by an organization member of illegal, corrupt, or gravely unsafe practices to internal authorities (**internal**) or external regulators/public (**external**) when public safety overrides prima facie confidentiality.',
          contrastTerm: 'Complicit Silence / Unverified Malicious Leaking',
          sourceAnchor: 'Naagarazan (2006), Ch. 5',
        },
        {
          term: 'Corporate Community & CSR',
          tradition: 'Aristotelian Business & Workplace Ethics (Solomon 1993; Naagarazan 2006)',
          literalMeaning: 'Corporation as moral practice; Corporate Social Responsibility',
          technicalMeaning:
            'Solomon’s view of the firm as a human community uniting corporate roles with Aristotelian virtues, paired with **CSR**: integrating worker dignity, community welfare, and environmental sustainability into core operations.',
          contrastTerm: 'Amoral Shareholder Atomism / Role-Morality Divorce',
          sourceAnchor: 'Solomon (1993), pp. 201–221; Naagarazan (2006), Ch. 5',
        },
      ],
    },
  ],

  assessments: {
    // =========================================================================
    // 20 MCQs (5 PER UNIT · BALANCED A:5, B:5, C:5, D:5)
    // =========================================================================
    mcqs: [
      // --- UNIT 1 MCQs ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Rachels’s Minimum Conception of Morality',
        sourceAnchor: 'Rachels & Rachels (2019), Ch. 1',
        stem: 'According to James and Stuart Rachels in *The Elements of Moral Philosophy* (Ch. 1), what constitutes the **minimum conception of morality**?',
        options: [
          'Guiding one’s conduct by the best available reasons while giving equal weight to the interests of each individual affected',
          'Following the traditional customs and statutory laws of one’s community without questioning their rational basis',
          'Maximizing personal happiness first and helping strangers only when surplus resources remain',
          'Treating every human being identically in outcome regardless of guilt, merit, or special relationship',
        ],
        correctIndex: 0,
        correctExplanation:
          'In Chapter 1, Rachels & Rachels define the minimum conception of morality through two twin pillars: **reason** (acting on the best moral reasons rather than raw prejudice or feelings) and **impartiality** (counting each affected individual’s interests equally without arbitrary privileging).',
        teachingTakeaway:
          'Reason + Impartiality form the baseline shared across utilitarian, Kantian, contractarian, and virtue theories.',
        distractorAnalysis: {
          1: {
            trapName: 'Cultural Relativism Conflation',
            whyTempting:
              'Ordinary civic life often equates morality with obeying prevailing cultural norms and laws.',
            refutation:
              'Rachels explicitly rejects equating morality with unexamined custom: reason must critique unfair social traditions.',
          },
          2: {
            trapName: 'Ethical Egoism Intrusion',
            whyTempting:
              'Prudential self-interest frequently masquerades as common-sense “realism.”',
            refutation:
              'Putting oneself first violates the **impartiality** condition at the core of the minimum conception.',
          },
          3: {
            trapName: 'Naive Sameness Fallacy',
            whyTempting:
              'Students often mistake “impartiality” for “treating everyone identically in every circumstance.”',
            refutation:
              'Impartiality forbids *arbitrary* discrimination; treating a criminal differently from an innocent bystander *for good moral reasons* fully satisfies impartiality.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Motive, Intention, and Means in Voluntary Action',
        sourceAnchor: 'Sinha, J. (1973), A Manual of Ethics, Ch. 4',
        stem: '**Assertion [A]:** In Jadunath Sinha’s analysis of voluntary action (*A Manual of Ethics*, Ch. 4), two agents aiming at the identical philanthropic end can still possess morally distinct intentions if one raises money honestly while the other embezzles public funds.\n**Reason [R]:** For Sinha, **intention** encompasses not merely the ultimate desired end, but also the **chosen means** and foreseen consequences, whereas **motive** designates the inner desire or feeling prompting action toward the end.',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both statements are true and logically connected: because Sinha defines **intention** as the complete cognitive plan covering **End + Means + Foreseen Consequences** (distinct from bare **motive**), adopting corrupt means (embezzlement) enters directly into the agent’s intention and corrupts its moral quality.',
        teachingTakeaway:
          'Motive = inner propelling desire; Intention = Desired End + Chosen Means + Foreseen Consequences.',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Link Blindness',
            whyTempting:
              'Students recognize both claims individually yet miss that [R]’s definition of intention *including means* is the exact reason [A] holds.',
            refutation:
              'Without means belonging inside intention, sharing the same philanthropic end would leave both intentions identical.',
          },
          2: {
            trapName: 'Motive–Intention Swap',
            whyTempting:
              'Ordinary speech blurs “motive” and “intention” interchangeably.',
            refutation:
              'Sinha Ch. 4 rigorously separates the propelling emotional spring (*motive*) from the entire end-plus-means cognitive plan (*intention*).',
          },
          3: {
            trapName: 'End-Justifies-Means Reduction',
            whyTempting:
              'Crude consequentialist intuitions judge intention solely by the final goal.',
            refutation:
              'In Sinha’s voluntary-action ethics (echoed in Gandhi and Shastri 2015), unethical means are willed parts of the intention itself.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Indian Ethics: Dharma, Puruṣārthas, and Niṣkāma Karma',
        sourceAnchor: 'Tiwari (1998), Chs. 8 & 10; Majumdar (2010)',
        stem: 'Consider the following statements regarding classical Indian ethical thought (K. N. Tiwari, Chs. 8 & 10):\nI. *Sādhāraṇa dharma* comprises universal duties (such as truthfulness, non-violence, and compassion) binding on all human beings irrespective of social station.\nII. Within the *puruṣārtha* framework, *artha* (wealth/power) and *kāma* (desire/pleasure) are inherently sinful obstacles that must be eliminated from civic life.\nIII. *Niṣkāma karma* in the *Bhagavad Gītā* requires abandoning selfish attachment to personal fruits (*phalāsakti*) while continuing vigorous action for world-welfare (*lokasaṅgraha*).\nWhich of the above statements are correct?',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and III accurately capture Tiwari’s exposition of universal *sādhāraṇa dharma* vs. contextual *svadharma* and the *Gītā*’s synthesis of non-attached duty (*niṣkāma karma*) with civic welfare (*lokasaṅgraha*). Statement II is false: *artha* and *kāma* are recognized as legitimate human *puruṣārthas* when regulated by *dharma*.',
        teachingTakeaway:
          'Indian ethics integrates *artha* and *kāma* under *dharma* toward *mokṣa*, rejecting both hedonistic license and lazy world-flight.',
        distractorAnalysis: {
          0: {
            trapName: 'Ascetic Distortion of Puruṣārthas',
            whyTempting:
              'Popular stereotypes paint Indian philosophy as purely world-denying asceticism.',
            refutation:
              'Classical social ethics explicitly affirms *artha* and *kāma* as essential *puruṣārthas* when subordinated to *dharma*.',
          },
          1: {
            trapName: 'Particularism Overreach',
            whyTempting:
              'Over-emphasizing *svadharma* can make students forget the universal bedrock of *sādhāraṇa dharma*.',
            refutation:
              'Tiwari Ch. 8 (and Majumdar 2010) emphasizes *sādhāraṇa dharma* as the universal moral floor binding all humans.',
          },
          3: {
            trapName: 'Uncritical All-True Bias',
            whyTempting:
              'Both I and III sound canonical, luring readers into overlooking the false characterization of *artha* and *kāma* in II.',
            refutation:
              'Calling *artha* and *kāma* “inherently sinful” contradicts the very fourfold *puruṣārtha* synthesis.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Kant’s Respect for Persons vs. Utilitarianism',
        sourceAnchor: 'Rachels & Rachels (2019), Chs. 8, 9, 10',
        stem: 'In Rachels & Rachels’s comparison of Kantian ethics and Utilitarianism (*The Elements of Moral Philosophy*, Chs. 8–10), why does Kant reject using deception or framing an innocent person even when doing so maximizes overall happiness?',
        options: [
          'Because framing an innocent person inevitably causes negative long-term social consequences that reduce net utility',
          'Because moral rules are mere conventions of one’s local culture that forbid perjury',
          'Because empirical inclinations naturally incline human beings toward sympathy rather than deceit',
          'Because rational beings possess intrinsic dignity as autonomous ends-in-themselves and must never be used merely as manipulative means',
        ],
        correctIndex: 3,
        correctExplanation:
          'In Chapter 10 (*“Kant and Respect for Persons”*), Kant grounds human dignity in rational **autonomy**. Deceiving, coercing, or framing an innocent person bypasses their rational consent and reduces them to a **mere instrument (*means*)** for others’ welfare—violating the Humanity Formulation of the Categorical Imperative regardless of utility calculations.',
        teachingTakeaway:
          'Deontology bars treating autonomous persons *merely* as means—separating Kant fundamentally from consequence-based utilitarianism.',
        distractorAnalysis: {
          0: {
            trapName: 'Rule-Utilitarian Redescription',
            whyTempting:
              'Rule-utilitarians genuinely oppose framing innocent people *for long-term utility reasons*.',
            refutation:
              'That is a *utilitarian* rationale (Ch. 8), NOT Kant’s non-consequentialist ground of intrinsic dignity and autonomy (Ch. 10).',
          },
          1: {
            trapName: 'Conventionalist Reduction',
            whyTempting:
              'Links legal rules like perjury to social custom.',
            refutation:
              'Kant grounds absolute moral rules in *a priori* practical reason, never variable cultural convention.',
          },
          2: {
            trapName: 'Sentimentalist Substitution',
            whyTempting:
              'Confuses Kantian rational respect with Humean/sentimentalist sympathy.',
            refutation:
              'Kant explicitly separates unconditional moral duty from variable empirical inclinations.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Sinha on Self-Determinism vs. Determinism and Indeterminism',
        sourceAnchor: 'Sinha, J. (1973), A Manual of Ethics, Ch. 20',
        stem: 'Reconstruct Jadunath Sinha’s logical argument in *A Manual of Ethics* (Ch. 20) on moral freedom:\n- **P1:** Moral responsibility is intelligible iff the agent’s act is neither externally necessitated (*Hard Determinism*) nor an uncaused motiveless caprice (*Extreme Indeterminism*).\n- **P2:** Self-determinism holds that an act arises freely from within through the agent’s reflective rational character (*¬ExternalNecessitation ∧ ¬UncausedCaprice*).\nWhich conclusion follows validly under Sinha’s framework?',
        options: [
          'Self-determinism preserves moral responsibility by satisfying both negative conditions required for accountable agency',
          'Hard determinism secures moral responsibility whenever social laws reinforce external conditioning',
          'Extreme indeterminism (“liberty of indifference”) is the sole logical foundation of moral accountability',
          'Moral responsibility is an illusion because character itself negates freedom of choice',
        ],
        correctIndex: 0,
        correctExplanation:
          'From P1 (`Resp ↔ (¬ExtNec ∧ ¬UncausedCaprice)`) and P2 (`SelfDet → (¬ExtNec ∧ ¬UncausedCaprice)`), it follows validly that **self-determinism** satisfies the exact joint condition preserving moral responsibility while refuting both hard determinism and capricious indeterminism.',
        teachingTakeaway:
          'Sinha’s Ch. 20 steers between Hard Determinism (no ownership) and Indeterminism (randomness) via Self-Determinism.',
        distractorAnalysis: {
          1: {
            trapName: 'Compatibilist-Behaviorist Slip',
            whyTempting:
              'External rewards/punishments can shape behavior even under determinism.',
            refutation:
              'Sinha argues animal-style conditioning is *not* genuine moral responsibility, which requires inner self-determination.',
          },
          2: {
            trapName: 'Indeterminism Fallacy',
            whyTempting:
              'Students equate “free will” crudely with “completely uncaused randomness.”',
            refutation:
              'P1 explicitly excludes uncaused caprice: if an act pops out unrelated to my character, *I* am not morally responsible for it.',
          },
          3: {
            trapName: 'Hard Fatalist Denial',
            whyTempting:
              'Assumes any causal link to character equals unfreedom.',
            refutation:
              'In Sinha’s self-determinism, determination *by one’s own reflective self* IS freedom, not its negation.',
          },
        },
      },

      // --- UNIT 2 MCQs ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Components and Structure of Attitude',
        sourceAnchor: 'Katz, D. (1960), POQ 24(2): 163–204',
        stem: 'In Daniel Katz’s functional theory (*“The Functional Approach to the Study of Attitudes”*, 1960), what are the three classic dimensions integrated within an individual’s attitude toward an object or symbol?',
        options: [
          'Utilitarian, ego-defensive, and bureaucratic dimensions',
          'Affective (feeling), cognitive (belief), and behavioral (action-tendency) components',
          'Pre-conventional, conventional, and post-conventional structures',
          'Self-awareness, amygdala hijack, and social skill',
        ],
        correctIndex: 1,
        correctExplanation:
          'Katz analyzes attitudes as predispositions to evaluate symbols/objects favorably or unfavorably, comprising **affective** (feelings/emotions toward the object), **cognitive** (beliefs/attributes ascribed to it), and **behavioral/conative** (action tendencies) components organized within broader belief/value systems.',
        teachingTakeaway:
          'Distinguish **components** of attitude (Affect–Cognition–Behavior) from **functions** of attitude (Utilitarian, Ego-Defensive, Value-Expressive, Knowledge).',
        distractorAnalysis: {
          0: {
            trapName: 'Functions-for-Components Swap',
            whyTempting:
              'Uses Katz’s famous functional labels (“utilitarian,” “ego-defensive”).',
            refutation:
              'Those are *motivational functions* attitudes serve (plus value-expressive and knowledge), NOT structural components.',
          },
          2: {
            trapName: 'Kohlberg Cross-Unit Intrusion',
            whyTempting:
              'Belongs to Unit 2 Topic 3 (Moral Development).',
            refutation:
              'Pre-conventional, conventional, and post-conventional are Kohlberg’s levels of moral judgment, not Katz’s attitude components.',
          },
          3: {
            trapName: 'Goleman EQ Cross-Mix',
            whyTempting:
              'Appears in Unit 2 Topic 4 (Emotional Intelligence).',
            refutation:
              'Those derive from Goleman (1995), not Katz’s tri-component attitude architecture.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Katz’s Four Attitude Functions and Prejudice',
        sourceAnchor: 'Katz, D. (1960), POQ 24(2): 163–204',
        stem: 'According to Daniel Katz (1960), why does presenting clear factual counter-evidence frequently **fail** (and sometimes backfire) when attempting to dislodge deeply entrenched social prejudice or scapegoating?',
        options: [
          'Because prejudice is strictly genetic and immune to any psychological intervention',
          'Because prejudice serves purely the *utilitarian* function of maximizing workplace bonuses',
          'Because hostile prejudice commonly serves the **ego-defensive function**, shielding fragile self-esteem from inner anxieties via projection and rationalization',
          'Because attitudes lack any cognitive component capable of processing factual data',
        ],
        correctIndex: 2,
        correctExplanation:
          'Katz (1960) demonstrates that while attitudes serving the **knowledge** function update when clearer facts arrive, **ego-defensive** attitudes (such as projection and out-group scapegoating) protect the ego from threatening internal truths; threatening facts trigger defensive backlash unless psychological threat is lowered and self-insight fostered.',
        teachingTakeaway:
          'Ego-defensive prejudice resists bare facts because its goal is protecting the ego, not mapping reality accurately.',
        distractorAnalysis: {
          0: {
            trapName: 'Biological Fatalism Trap',
            whyTempting:
              'Prejudice’s stubbornness can look permanent or innate.',
            refutation:
              'Katz treats attitudes as functionally learned and modifiable once the specific motivating function is addressed.',
          },
          1: {
            trapName: 'Pure Economic Reduction',
            whyTempting:
              'Some discrimination indeed involves material competition (*utilitarian*).',
            refutation:
              'Katz specifically singles out *ego-defensive* mechanisms (repression, projection) to explain why bigotry persists even when factually refuted and economically irrational.',
          },
          3: {
            trapName: 'Zero-Cognition Caricature',
            whyTempting:
              'Prejudice feels intensely emotional.',
            refutation:
              'Prejudicial attitudes do contain cognitive stereotypes, yet those cognitions are selectively filtered by *ego-defensive* motivation.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Kohlberg’s Structural Scoring and Stage 4 vs. Stage 5',
        sourceAnchor: 'Kohlberg, L. (1981), Essays on Moral Development, Vol. I, Part 3',
        stem: '**Assertion [A]:** On Kohlberg’s Heinz dilemma, a respondent who argues “Heinz should NOT steal the drug because stealing violates established law and society collapses if everyone breaks laws” demonstrates **Stage 4** (Law-and-Order) reasoning, whereas a respondent arguing “Heinz SHOULD steal because the universal human right to life outweighs property law” demonstrates **Post-conventional** reasoning.\n**Reason [R]:** Kohlberg classifies moral stages strictly by whether the respondent chooses “yes” or “no” on the dilemma rather than by the underlying justificatory structure of their reasoning.',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
          '[A] is true, but [R] is false',
        ],
        correctIndex: 3,
        correctExplanation:
          '[A] is completely true: Stage 4 treats positive social law as the decisive moral horizon, whereas Post-conventional Stages 5–6 subordinate statutory property laws to prior human rights and universal justice. [R] is **false**: Kohlberg famously scores **the structural reasoning (“why?”)**, NOT the surface yes/no choice—both “steal” and “do not steal” occur across multiple stages!',
        teachingTakeaway:
          'Kohlberg measures **moral reasoning structure**, never surface verdict; Stage 4 absolutizes law, Stage 5–6 evaluates law against universal rights.',
        distractorAnalysis: {
          0: {
            trapName: 'Verdict-Bias Oversight',
            whyTempting:
              'In [A], the Stage 4 quote says “no” and the Post-conventional quote says “yes,” creating a false impression that verdict determines stage.',
            refutation:
              'A Stage 1 respondent can also say “no” (“he’ll go to jail”) and a Stage 2 respondent can say “yes” (“he wants his wife to cook for him”); only *structure* determines stage.',
          },
          1: {
            trapName: 'Partial Verification Slip',
            whyTempting:
              'Students verify [A] accurately and skim [R] carelessly.',
            refutation:
              '[R] directly contradicts Kohlberg’s core cognitive-developmental methodology in Vol. I Part 3.',
          },
          2: {
            trapName: 'Stage Reversal Error',
            whyTempting:
              'Confuses Law-and-Order (Stage 4) with Social Contract (Stage 5).',
            refutation:
              '[A] assigns Stage 4 and Post-conventional reasoning with textbook precision.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Goleman’s Emotional Intelligence Domains in Public Life',
        sourceAnchor: 'Goleman, D. (1995), Emotional Intelligence, Parts 2 & 3',
        stem: 'Evaluate the following propositions regarding Daniel Goleman’s *Emotional Intelligence* (Parts 2 & 3):\nI. **Self-awareness** enables an administrator to recognize emerging bias, fear, or anger in real time before an “amygdala hijack” overrides reflective ethics.\nII. **Self-regulation** requires suppressing all moral emotions completely so public decisions resemble unfeeling arithmetic.\nIII. **Empathy** attunes leaders to others’ distress and serves as a psychological root of altruistic responsiveness and prejudice reduction.\nWhich statements accurately reflect Goleman’s framework?',
        options: [
          'I and III only',
          'I and II only',
          'II and III only',
          'I, II, and III',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and III accurately represent Goleman’s Parts 2 & 3: meta-mood **self-awareness** checks limbic hijacking, and **empathy** anchors moral care and workplace sensitivity. Statement II is false: Goleman explicitly distinguishes healthy emotional **regulation** (proportionate, reflective channeling) from robotic emotional suppression.',
        teachingTakeaway:
          'Emotional intelligence integrates emotion with reason; it never demands cold suppression of all feeling.',
        distractorAnalysis: {
          1: {
            trapName: 'Stoic-Robot Conflation',
            whyTempting:
              '“Managing emotions” is easily misread as “eliminating emotions.”',
            refutation:
              'Goleman explicitly argues emotions carry indispensable moral wisdom (like empathy and righteous concern) when properly regulated.',
          },
          2: {
            trapName: 'Anti-Self-Awareness Slip',
            whyTempting:
              'Underestimates the meta-cognitive foundation of EQ.',
            refutation:
              'Self-awareness is Domain 1 in Goleman’s model, making self-regulation and genuine empathy possible.',
          },
          3: {
            trapName: 'All-True Inclusion Trap',
            whyTempting:
              'Statements I and III are clearly true, tempting hasty selection of all three.',
            refutation:
              'Statement II’s “suppressing all moral emotions completely” directly contradicts Goleman’s central thesis.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Sufficiency vs. Necessity of EQ and Principled Reasoning',
        sourceAnchor: 'Kohlberg (1981), Part 3; Goleman (1995), Parts 2–3',
        stem: 'Consider a conceptual synthesis of Unit 2’s moral psychology:\n- **Premise 1:** Genuine ethical leadership in crisis requires *both* principled universal justice (*Kohlberg Stage 5–6*) and emotional self-regulation/empathy (*Goleman EQ*).\n- **Premise 2:** Tactical “social skill” and cold cognitive reading of others’ emotions without universal moral principles (*¬Principle*) can serve manipulative exploitation.\nWhich inference is strictly valid?',
        options: [
          'High Emotional Intelligence alone is a sufficient condition for ethical public leadership',
          'Emotional Intelligence is a vital enabling condition for ethical leadership, yet **not sufficient** without normative moral principles',
          'Principled Stage 6 reasoning guarantees ethical action even during severe amygdala hijacking',
          'Because social skill can be misused, empathy and self-regulation are irrelevant to public ethics',
        ],
        correctIndex: 1,
        correctExplanation:
          'From P1 (`EthicalLead → (Principle ∧ EQ)`) and P2 (`(SocialSkill ∧ ¬Principle) → PossibleManipulation`), EQ alone is **necessary/enabling** (`EthicalLead → EQ`) yet **not sufficient** (`¬(EQ → EthicalLead)`) without normative ethical principles.',
        teachingTakeaway:
          'EQ empowers ethical agency in real time, while normative moral principles supply its moral direction—neither suffices alone.',
        distractorAnalysis: {
          0: {
            trapName: 'Sufficiency Fallacy',
            whyTempting:
              'Popular management books sometimes sell EQ as the whole of ethics.',
            refutation:
              'P2 directly proves EQ/social skill detached from moral principle can power manipulation.',
          },
          2: {
            trapName: 'Intellectualist Overconfidence',
            whyTempting:
              'Kohlberg emphasizes cognitive reasoning.',
            refutation:
              'P1 explicitly establishes that crisis ethics requires *both* principle *and* emotional self-regulation.',
          },
          3: {
            trapName: 'Throwing Baby Out With Bathwater',
            whyTempting:
              'Noting a capacity can be abused sometimes leads skeptics to reject the capacity.',
            refutation:
              'By P1, EQ remains indispensable for overcoming impulse hijacking and translating principle into humane action.',
          },
        },
      },

      // --- UNIT 3 MCQs ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Public Values and Value-Laden Governance',
        sourceAnchor: 'Sheeran, P. J. (2007), Chs. 1, 4, 5, 6',
        stem: 'In Patrick J. Sheeran’s *Ethics in Public Administration: A Philosophical Approach* (Chs. 1, 4, 5), why is the classical doctrine of a strictly “value-neutral” bureaucracy philosophically untenable?',
        options: [
          'Because civil servants should openly campaign for the ruling political party’s electoral victory',
          'Because statutes in modern states are so short that administrators invent entire constitutions daily',
          'Because statutory mandates leave unavoidable **administrative discretion**, requiring officials to make normative value choices affecting public equity, accountability, and rights',
          'Because administrative efficiency renders moral categories like honesty and empathy obsolete',
        ],
        correctIndex: 2,
        correctExplanation:
          'Sheeran argues (Chs. 1 & 4) that administrative rules cannot exhaust concrete circumstances; hence **administrative discretion** is inevitable, and every choice regarding enforcement, priority, and interpretation embodies value commitments—demanding explicit grounding in integrity, impartiality, honesty, empathy, and accountability.',
        teachingTakeaway:
          'Political **non-partisanship** (impartiality) is required of civil servants, whereas **moral value-neutrality** is a dangerous myth.',
        distractorAnalysis: {
          0: {
            trapName: 'Partisan Spoils Confusion',
            whyTempting:
              'Rejecting “value-neutrality” might seem to invite political partisanship.',
            refutation:
              'Sheeran distinguishes *normative ethical commitment* (integrity, fairness) from *partisan bias*, which impartiality strictly forbids.',
          },
          1: {
            trapName: 'Exaggerated Discretion Strawman',
            whyTempting:
              'Overstates discretionary latitude beyond constitutional bounds.',
            refutation:
              'Discretion operates *within* statutory gaps and interpretive ambiguity, not by inventing constitutions.',
          },
          3: {
            trapName: 'Technocratic Reductionism',
            whyTempting:
              'Efficiency is often marketed as replacing messy moral debate.',
            refutation:
              'Sheeran explicitly critiques hyper-technocratic efficiency stripped of empathy, honesty, and justice.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Corruptibility and Strengthening Ethical Governance',
        sourceAnchor: 'Sheeran, P. J. (2007), Chs. 4, 6, 10',
        stem: 'Examine the following claims regarding corruptibility and strengthening ethical conduct in public governance (Sheeran, Chs. 4, 6, 10):\nI. **Probity** in public life demands positive moral uprightness and fiduciary transparency, extending beyond merely avoiding criminal prosecution.\nII. Relying exclusively on ever-stricter punitive rules without ethical leadership or character formation often breeds compliance minimalism and “defensive bureaucracy.”\nIII. Collusive corruption (where public officials and private contractors mutually profit) is easily eliminated simply by waiting for individual bribes to be reported by victims.\nWhich of the above statements are correct?',
        options: [
          'I only',
          'II and III only',
          'I, II, and III',
          'I and II only',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and II accurately reflect Sheeran’s dual emphasis on **probity** (beyond bare legality) and combining external accountability with character/leadership (Ch. 10). Statement III is false: in **collusive corruption**, both contracting parties profit at the public’s diffuse expense, leaving no immediate complaining victim—making independent audits, transparency, and whistleblower protection essential.',
        teachingTakeaway:
          'Probity exceeds bare legality, and combating collusive corruption requires proactive transparency plus moral leadership.',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Selection',
            whyTempting:
              'Statement I is obviously true.',
            refutation:
              'Statement II captures Sheeran’s vital critique of rule-only compliance minimalism (Ch. 10).',
          },
          1: {
            trapName: 'Collusion Blind Spot',
            whyTempting:
              'Extortion victims naturally complain, so students assume all corruption generates vocal complainants.',
            refutation:
              'Collusive corruption binds official and contractor in mutual secrecy against taxpayers, requiring proactive institutional audits.',
          },
          2: {
            trapName: 'Over-Optimistic Complaint Reliance',
            whyTempting:
              'I and II are strong, hiding the flaw in III.',
            refutation:
              'Waiting passively for victim complaints fails precisely against *collusive* corruption.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Jamieson on Individualist Ethics vs. Global Warming',
        sourceAnchor: 'Jamieson, D. (1993), “Ethics, Public Policy, and Global Warming”, pp. 313–328',
        stem: 'In *“Ethics, Public Policy, and Global Warming”* (1993), why does Dale Jamieson use the everyday example of “Jack intentionally stealing Jill’s bicycle”?',
        options: [
          'To contrast traditional individualist morality (identifiable agent intentionally causing localized immediate harm) with global climate change (diffuse, largely unintentional, collective, and intergenerational harm)',
          'To prove that global warming is morally trivial compared to everyday property crimes like theft',
          'To argue that carbon taxes should be replaced entirely by criminal prosecution of individual commuters',
          'To defend purely economic cost-benefit analysis as the sole rational tool for environmental policy',
        ],
        correctIndex: 0,
        correctExplanation:
          'Jamieson (pp. 313–328) illustrates our inherited moral paradigm through simple individual harms (identifiable perpetrator, clear malicious intent, immediate local victim). Anthropogenic global warming shatters all four parameters—demanding collective, intergenerational **public values** rather than individualist blame or narrow cost-benefit economism.',
        teachingTakeaway:
          'Climate ethics breaks the “Jack steals Jill’s bike” individualist paradigm, requiring systemic public-value reform.',
        distractorAnalysis: {
          1: {
            trapName: 'Trivialization Inversion',
            whyTempting:
              'Because individual commuters feel harmless, one might misread the contrast as minimizing climate change.',
            refutation:
              'Jamieson treats climate change as an existential civilizational challenge *far exceeding* traditional moral tools.',
          },
          2: {
            trapName: 'Punitive Individualism Error',
            whyTempting:
              'Assumes the moral fix is treating commuters like thieves.',
            refutation:
              'Jamieson explicitly warns against forcing collective ecological crises into crude individual criminal blame.',
          },
          3: {
            trapName: 'Economistic Misreading',
            whyTempting:
              'Policy debates heavily feature cost-benefit analysis.',
            refutation:
              'Jamieson extensively critiques reducing climate ethics to economic valuation and future-discounting.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Jamieson, Shastri, and Economic Cost-Benefit Limits',
        sourceAnchor: 'Jamieson, D. (1993), pp. 313–328; Shastri (2015)',
        stem: '**Assertion [A]:** Dale Jamieson argues that conventional cost-benefit analysis and pure managerial-technical fixes cannot alone resolve global warming policy without prior ethical transformation of public values.\n**Reason [R]:** Assigning monetary discount rates to future generations, pricing irreversible ecological losses, and distributing global burdens among unequal nations already presuppose normative value judgments that technical economics cannot supply on its own.',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both [A] and [R] are true and tightly linked: technical/economic models quietly smuggle in controversial ethical assumptions about intergenerational discounting, non-market nature, and global equity; hence Jamieson insists public policy must confront **public values** explicitly.',
        teachingTakeaway:
          'Economic climate models are value-laden, not value-free—confirming Jamieson’s call for explicit public-value deliberation.',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected-Truth Trap',
            whyTempting:
              'Treats [R] as merely a side remark about economics.',
            refutation:
              '[R] supplies the exact conceptual reason *why* economics cannot displace ethical value-shifts in [A].',
          },
          2: {
            trapName: 'Value-Free Economics Myth',
            whyTempting:
              'Textbook welfare economics often claims neutrality.',
            refutation:
              'Choosing a discount rate for unborn lives is inherently an ethical choice of intergenerational justice.',
          },
          3: {
            trapName: 'Technocratic Optimism Trap',
            whyTempting:
              'Believes geo-engineering or pricing solves climate change without cultural/value change.',
            refutation:
              'Jamieson (1993) directly refutes purely technical/economic sufficiency.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Cross-Cultural Public Ethics: Peetush & Prasad',
        sourceAnchor: 'Peetush (2015), pp. 205–228; Prasad (2010), pp. 5–32',
        stem: 'Synthesizing Suggested Readings for Unit 3:\n- **Ashwani Peetush (2015)** argues that democratic toleration in plural societies like India rests on *multiplicity and interconnectedness of selves*, rather than isolated atomistic non-interference.\n- **Rajendra Prasad (2010)** distinguishes *modes, norms, and levels of commitment* when applying ethics to concrete public realities.\nWhich policy posture strictly aligns with **both** thinkers?',
        options: [
          'Enforcing total cultural uniformity so citizens no longer need toleration',
          'Treating all ethical norms as identical rigid absolutes detached from contextual levels of commitment',
          'Designing public institutions that protect minority rights through relational mutual recognition while calibrating civic norms to realistic yet aspirational levels of public commitment',
          'Restricting human rights discourse exclusively to private market contracts between atomistic individuals',
        ],
        correctIndex: 2,
        correctExplanation:
          'Option C unites Peetush’s **interconnected pluralist toleration** (mutual recognition across diverse communities rather than atomistic indifference or forced uniformity) with Prasad’s **contextual calibration of modes, norms, and levels of commitment** in applied public ethics.',
        teachingTakeaway:
          'Public ethics in pluralist democracies combines relational toleration (Peetush) with calibrated normative commitment (Prasad).',
        distractorAnalysis: {
          0: {
            trapName: 'Homogenization Fallacy',
            whyTempting:
              'Mistakes unity for uniformity.',
            refutation:
              'Peetush explicitly grounds Indian political toleration in *multiplicity*, rejecting cultural erasure.',
          },
          1: {
            trapName: 'Zero-Calibration Rigorism',
            whyTempting:
              'Assumes “principled” means ignoring levels of commitment.',
            refutation:
              'Prasad (2010) specifically differentiates *levels of commitment* (baseline duties vs. supererogatory ideals) in applied ethics.',
          },
          3: {
            trapName: 'Atomistic Contract Reduction',
            whyTempting:
              'Echoes narrow libertarian models of rights.',
            refutation:
              'Peetush contrasts Indian *interconnectedness* directly against atomistic Western minimalism.',
          },
        },
      },

      // --- UNIT 4 MCQs ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Three Modes of Professional Inquiry',
        sourceAnchor: 'Naagarazan, R. S. (2006), Ch. 2',
        stem: 'In R. S. Naagarazan’s *A Textbook on Professional Ethics and Human Values* (Ch. 2), clarifying the exact boundary between a lawful “hospitality gesture” and an unethical “bribe” primarily exemplifies which type of professional inquiry?',
        options: [
          'Factual (Descriptive) Inquiry',
          'Experimental Engineering Inquiry',
          'Astrological / Speculative Inquiry',
          'Conceptual Inquiry',
        ],
        correctIndex: 3,
        correctExplanation:
          'Naagarazan (Ch. 2) divides professional ethics analysis into three inquiries: **Normative** (what ought to be done), **Conceptual** (clarifying the exact meaning and boundaries of key ethical terms such as “safety,” “confidentiality,” or “bribe vs. gift”), and **Factual** (gathering empirical evidence on risk, intent, and institutional practices).',
        teachingTakeaway:
          'Defining boundaries of terms like “conflict of interest” or “bribe” = **Conceptual Inquiry**; checking facts = **Factual**; judging right/wrong = **Normative**.',
        distractorAnalysis: {
          0: {
            trapName: 'Factual-Data Confusion',
            whyTempting:
              'Investigating *whether* someone gave a watch is factual.',
            refutation:
              'Clarifying the *criteria separating* hospitality from bribery is **conceptual** analysis, not empirical fact-gathering.',
          },
          1: {
            trapName: 'Technical-Method Spillover',
            whyTempting:
              'Naagarazan’s Ch. 2 uses engineering examples.',
            refutation:
              'The textbook’s three canonical ethical inquiries are Normative, Conceptual, and Factual—not “experimental engineering.”',
          },
          2: {
            trapName: 'Distractor Non-Canonical Term',
            whyTempting:
              'Tests careful reading of Ch. 2 vocabulary.',
            refutation:
              'Speculative inquiry is absent from Naagarazan’s three-tier professional methodology.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Conflicts of Interest and Confidentiality Limits',
        sourceAnchor: 'Naagarazan, R. S. (2006), Chs. 2 & 5',
        stem: 'Consider these statements on workplace ethics (Naagarazan, Chs. 2 & 5):\nI. Even an **apparent** conflict of interest (where a professional acts honestly yet holds undisclosed family ties to a vendor) compromises workplace integrity and requires disclosure or recusal.\nII. Professional **confidentiality** is an absolute, unbreakable rule that forbids disclosing imminent lethal danger to innocent third parties.\nIII. **Codes of conduct** provide indispensable guidance, deterrence, and institutional backing for employees resisting unethical orders, yet cannot replace personal **moral autonomy**.\nWhich statements are correct?',
        options: [
          'I and III only',
          'I and II only',
          'II and III only',
          'I, II, and III',
        ],
        correctIndex: 0,
        correctExplanation:
          'I and III are true: **apparent** conflicts erode public trust and demand transparent disclosure/recusal; **codes of conduct** support yet never replace **moral autonomy**. II is false: confidentiality is *prima facie* and yields when preventing grave, imminent harm to innocent lives.',
        teachingTakeaway:
          'Disclose/recuse even for *apparent* COI; treat confidentiality as *prima facie*; pair codes of conduct with *moral autonomy*.',
        distractorAnalysis: {
          1: {
            trapName: 'Confidentiality Absolutism Trap',
            whyTempting:
              'Physicians, lawyers, and engineers swear strict confidentiality vows.',
            refutation:
              'Paramountcy of public safety overrides prima facie confidentiality in grave danger (e.g., lethal defects or imminent violence).',
          },
          2: {
            trapName: 'Subjective-Honesty Excuse',
            whyTempting:
              'Professionals often protest “I knew I wouldn’t be biased!”',
            refutation:
              'In workplace and public ethics, *visible* impartiality matters alongside subjective intent—making undisclosed *apparent* COI unethical.',
          },
          3: {
            trapName: 'Uncritical Trio Selection',
            whyTempting:
              'I and III are strongly worded truths.',
            refutation:
              'Statement II’s “absolute, unbreakable rule” directly violates the paramountcy of human safety.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Solomon’s Aristotelian Approach to Corporate Ethics',
        sourceAnchor: 'Solomon, R. C. (1993), “Corporate roles, personal virtues”, pp. 201–221',
        stem: 'In *“Corporate roles, personal virtues: An Aristotelian approach to business ethics”* (1993), how does Robert C. Solomon characterize profitability and corporate identity?',
        options: [
          'Profitability is an unethical illusion that corporations must abolish in favor of state charity',
          'Profitability is a necessary sustaining condition of business (like breathing for life), NOT its sole ultimate purpose; corporations are human communities uniting corporate roles with personal virtues',
          'Corporate roles strictly override personal virtues, requiring managers to leave private honesty outside the office door',
          'Business ethics should adopt pure Benthamite hedonic calculus while rejecting Aristotelian character traits',
        ],
        correctIndex: 1,
        correctExplanation:
          'Solomon (1993, pp. 201–221) famously compares profit to **breathing**: essential to stay alive, yet absurd to mistake for the *purpose* of life. Viewing firms as **Aristotelian communities**, he rejects “role-morality” divorce and integrates corporate roles with personal virtues (honesty, fairness, trustworthiness, care).',
        teachingTakeaway:
          'Solomon: Profit = oxygen (sustaining condition), not telos; Corporations = moral communities uniting roles and virtues.',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Business Caricature',
            whyTempting:
              'Critiques of Friedmanite greed are sometimes misread as anti-commerce.',
            refutation:
              'Solomon affirms healthy business enterprise and profit as vital—only rejecting profit-worship as the *sole* corporate end.',
          },
          2: {
            trapName: 'Role-Morality Inversion',
            whyTempting:
              'Captures the very “cowboy capitalism / hired-gun” mindset widely heard in workplaces.',
            refutation:
              'That is the exact error Solomon writes the entire essay to refute!',
          },
          3: {
            trapName: 'Utilitarian Substitution',
            whyTempting:
              'Utilitarian cost-benefit dominates corporate finance.',
            refutation:
              'Solomon explicitly champions an **Aristotelian** virtue approach over atomistic utilitarianism.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Whistleblowing Justification Conditions',
        sourceAnchor: 'Naagarazan, R. S. (2006), Ch. 5',
        stem: '**Assertion [A]:** Under standard professional ethics (Naagarazan, Ch. 5), an engineer who immediately leaks unverified office rumors of minor budget waste to national newspapers without using internal review channels acts ethically as a courageous whistleblower.\n**Reason [R]:** Morally justified external whistleblowing ordinarily requires a **grave threat of public harm**, **documented factual evidence**, **exhaustion of accessible internal channels** (unless futile or urgent), and a reasonable prospect of preventing the harm.',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
          '[A] is true, but [R] is false',
        ],
        correctIndex: 2,
        correctExplanation:
          '[R] states the exact four criteria governing justified external whistleblowing in Naagarazan Ch. 5. Precisely because those four safeguards (grave harm, verified evidence, internal exhaustion, efficacy) are violated in [A] (“minor waste,” “unverified rumors,” “skipping internal channels”), [A] is **false**.',
        teachingTakeaway:
          'Justified external whistleblowing is a disciplined last resort backed by verified evidence, not reckless leaking of rumors.',
        distractorAnalysis: {
          0: {
            trapName: 'Romanticized-Whistleblower Trap',
            whyTempting:
              'Students instinctively root for anyone labeled a “whistleblower” against management.',
            refutation:
              'If you apply [R] carefully, [A] violates *every* criterion listed in [R]!',
          },
          1: {
            trapName: 'Contradiction Oversight',
            whyTempting:
              'Fails to check whether [A] actually passes the test stated in [R].',
            refutation:
              '[A] and [R] directly contradict each other on evidence, gravity, and internal channels.',
          },
          3: {
            trapName: 'Unconstrained-Leak Fallacy',
            whyTempting:
              'Assumes any public leak is automatically virtuous.',
            refutation:
              'Reckless false leaks harm innocent coworkers and destroy legitimate internal trust without serving public safety.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Boxill & Boxill on Affirmative Action & Workplace CSR',
        sourceAnchor: 'Boxill & Boxill (2003), pp. 118–127; Naagarazan (2006), Ch. 5',
        stem: 'Integrating Bernard and Jan Boxill’s *“Affirmative Action”* (2003) with Naagarazan’s workplace ethics (Ch. 5), what distinguishes the **backward-looking** from the **forward-looking** ethical defense of affirmative action in professions and public institutions?',
        options: [
          'Backward-looking arguments reject equal opportunity altogether, while forward-looking arguments forbid hiring qualified minority candidates',
          'Both arguments claim merit plays zero role in professional competence',
          'Backward-looking arguments focus strictly on corporate profits, while forward-looking arguments defend hereditary patronage',
          'Backward-looking arguments justify affirmative action as **compensation/rectification** for past systemic injustice, whereas forward-looking arguments justify it by **future societal benefits**—such as diverse perspectives, role models, and dismantling entrenched inequality',
        ],
        correctIndex: 3,
        correctExplanation:
          'Boxill & Boxill (2003, pp. 118–127) clearly distinguish **backward-looking** (compensatory/reparative justice for historical discrimination and its lingering handicaps) from **forward-looking** (creating inclusive institutions, epistemic diversity, mentorship role models, and equal future opportunity) arguments—addressing workplace equity alongside CSR.',
        teachingTakeaway:
          'Affirmative action debates turn on separating **compensatory rectification** (backward-looking) from **inclusive institutional utility/fairness** (forward-looking).',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Merit Strawman',
            whyTempting:
              'Polemical debates often caricature affirmative action as abolishing equal opportunity.',
            refutation:
              'Both justifications aim precisely to *realize* genuine equal opportunity against structural barriers.',
          },
          1: {
            trapName: 'Competence-Denial Caricature',
            whyTempting:
              'Critics routinely equate inclusion policies with hiring unqualified staff.',
            refutation:
              'Boxill & Boxill examine affirmative action among *qualified* candidates and question biased narrow definitions of “merit.”',
          },
          2: {
            trapName: 'Corporate-Profit Flip',
            whyTempting:
              'Diversifying teams sometimes correlates with market advantage.',
            refutation:
              'Backward-looking justice concerns *moral reparation for past wrong*, never corporate profit or hereditary patronage.',
          },
        },
      },
    ],

    // =========================================================================
    // 4 MATCHING SETS (1 PER UNIT · 5 PAIRS EACH)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Match: Foundations of Western & Indian Ethics',
        instruction:
          'Match each ethical concept or framework in Column A with its precise philosophical characterization in Column B.',
        columnAHeader: 'Concept / Thinker',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Minimum Conception of Morality (*Rachels* Ch. 1)',
            right: 'Guiding conduct by best reasons while counting each person’s interests impartially',
            rationale:
              'Rachels establishes reason + impartiality as the shared baseline across sound normative theories.',
          },
          {
            id: 'u1_m1_p2',
            left: 'Respect for Persons (*Rachels* Ch. 10 / Kant)',
            right: 'Treating rational agents as autonomous ends-in-themselves, never merely as tools',
            rationale:
              'Grounds human dignity in rational autonomy, barring deceptive or manipulative instrumentalization.',
          },
          {
            id: 'u1_m1_p3',
            left: 'Intention vs. Motive (*Sinha* Ch. 4)',
            right: 'Full willed plan (end + chosen means + foreseen effects) vs. propelling inner desire',
            rationale:
              'Explains why unethical means corrupt the agent’s moral intention even when the final goal sounds noble.',
          },
          {
            id: 'u1_m1_p4',
            left: 'Self-Determinism (*Sinha* Ch. 20)',
            right: 'Moral freedom as determination by one’s own reflective rational character',
            rationale:
              'Avoids both external mechanical fatalism (*hard determinism*) and random caprice (*indeterminism*).',
          },
          {
            id: 'u1_m1_p5',
            left: '*Niṣkāma Karma* & *Lokasaṅgraha* (*Tiwari* Ch. 10)',
            right: 'Equanimous duty freed of personal fruit-craving, aimed at world-welfare',
            rationale:
              'Synthesizes inner non-attachment (*samatva*) with active civic responsibility in the *Bhagavad Gītā*.',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Match: Attitudes, Kohlberg’s Stages & Emotional Intelligence',
        instruction:
          'Match each moral-psychological construct in Column A (Katz, Kohlberg, Goleman) with its exact diagnostic profile in Column B.',
        columnAHeader: 'Psychological Construct',
        columnBHeader: 'Operational Profile',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Ego-Defensive Function (*Katz* 1960)',
            right: 'Shielding fragile self-esteem via projection/prejudice; resists bare facts',
            rationale:
              'Threatening evidence often deepens ego-defense unless emotional threat is reduced and insight gained.',
          },
          {
            id: 'u2_m1_p2',
            left: 'Knowledge Function (*Katz* 1960)',
            right: 'Providing cognitive order and predictability; includes revise-able stereotypes',
            rationale:
              'Unlike ego-defensive bigotry, knowledge-based misconceptions respond constructively to clear information.',
          },
          {
            id: 'u2_m1_p3',
            left: 'Value-Expressive Function (*Katz* 1960)',
            right: 'Affirming core personal ideals and self-identity through attitudes',
            rationale:
              'Shifts only when new actions or norms better align with the agent’s cherished central values.',
          },
          {
            id: 'u2_m1_p4',
            left: 'Stage 4 vs. Stage 6 (*Kohlberg* 1981)',
            right: 'Social-system law obedience vs. universally reversible principles of justice',
            rationale:
              'Conventional Stage 4 treats positive law as final; Post-conventional Stage 6 evaluates laws against human dignity.',
          },
          {
            id: 'u2_m1_p5',
            left: 'Self-Awareness & Empathy (*Goleman* 1995)',
            right: 'Real-time meta-mood tracking and attunement to others’ moral distress',
            rationale:
              'Prevents limbic amygdala hijacking while transforming abstract rules into compassionate responsiveness.',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Public Governance, Probity & Climate Policy',
        instruction:
          'Match each governance and policy concept in Column A with its exact anchor in Sheeran, Jamieson, Peetush, or Prasad.',
        columnAHeader: 'Governance / Policy Concept',
        columnBHeader: 'Theoretical Anchor & Role',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Administrative Discretion (*Sheeran* Chs. 1, 4)',
            right: 'Unavoidable interpretive judgment in statutory gaps requiring explicit ethics',
            rationale:
              'Refutes mechanical “value-neutral” bureaucracy; discretion must be reasoned and publicly accountable.',
          },
          {
            id: 'u3_m1_p2',
            left: 'Probity in Governance (*Sheeran* Chs. 5–6, 10)',
            right: 'Positive moral uprightness and fiduciary trust exceeding bare legality',
            rationale:
              'Unites integrity, impartiality, honesty, empathy, and accountability against institutional corruptibility.',
          },
          {
            id: 'u3_m1_p3',
            left: '“Jack Steals Jill’s Bike” Contrast (*Jamieson* 1993)',
            right: 'Exposes why individualist intentional-harm ethics breaks on global warming',
            rationale:
              'Climate change is diffuse, unintentional, collective, and intergenerational—demanding new public values.',
          },
          {
            id: 'u3_m1_p4',
            left: 'Interconnected Toleration (*Peetush* 2015)',
            right: 'Indian pluralist human-rights model rooted in relational multiplicity',
            rationale:
              'Surpasses cold atomistic non-interference by grounding toleration in shared civic interconnectedness.',
          },
          {
            id: 'u3_m1_p5',
            left: 'Levels of Commitment (*Prasad* 2010)',
            right: 'Calibrating applied norms across minimal obligations and aspirational ideals',
            rationale:
              'Bridges abstract ethical principles to realistic, actionable policy commitments in public life.',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Intermediate',
        title: 'Unit 4 Match: Professional Ethics, Workplace Dilemmas & CSR',
        instruction:
          'Match each workplace ethics concept in Column A with its precise operational criterion in Column B.',
        columnAHeader: 'Professional Ethics Term',
        columnBHeader: 'Criterion & Workplace Application',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Moral Autonomy (*Naagarazan* Ch. 2)',
            right: 'Independent reasoned moral judgment beyond blind employer conformity',
            rationale:
              'Supported by normative, conceptual, and factual inquiry; codes assist autonomy without replacing it.',
          },
          {
            id: 'u4_m1_p2',
            left: 'Apparent Conflict of Interest (*Naagarazan* Ch. 5)',
            right: 'Undisclosed private tie creating reasonable suspicion of bias even without malice',
            rationale:
              'Public and professional trust demands visible impartiality via disclosure and recusal.',
          },
          {
            id: 'u4_m1_p3',
            left: 'Justified External Whistleblowing (*Naagarazan* Ch. 5)',
            right: 'Last-resort disclosure backed by grave harm, hard evidence, and internal exhaustion',
            rationale:
              'Balances prima facie organizational loyalty against the paramount duty to protect public safety.',
          },
          {
            id: 'u4_m1_p4',
            left: 'Corporate Community & Virtue (*Solomon* 1993)',
            right: 'Profit as oxygen (condition), not telos; uniting corporate roles with personal virtues',
            rationale:
              'Rejects amoral “role-morality” divorce via an Aristotelian model of shared organizational practice.',
          },
          {
            id: 'u4_m1_p5',
            left: 'Backward vs. Forward Affirmative Action (*Boxill & Boxill* 2003)',
            right: 'Compensatory rectification of past exclusion vs. future inclusive institutional fairness',
            rationale:
              'Clarifies the dual moral logic supporting equitable representation in modern workplaces.',
          },
        ],
      },
    ],

    // =========================================================================
    // 8 WRITTEN Q&AS (2 PER UNIT: 4 SHORT 5M, 2 MEDIUM 10M, 2 LONG 20M)
    // =========================================================================
    writtenQAs: [
      // --- UNIT 1 WRITTEN Q&As ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish clearly between **motive** and **intention** in Jadunath Sinha’s *A Manual of Ethics* (Ch. 4), and explain why unethical **means** morally vitiate even a noble end.',
        keyTermsToInclude: ['Voluntary action', 'Motive', 'Intention', 'Means and ends', 'Foreseen consequences'],
        answerOutline: [
          'Situate moral judgment strictly in **voluntary action** (Mental → Bodily → Consequence stages).',
          'Define **motive** as the inner desire/feeling propelling action vs. **intention** as **End + Chosen Means + Foreseen Consequences**.',
          'Illustrate how bad means enter intention directly and corrupt the act, linking to ends–means ethics.',
        ],
        modelAnswer:
          'In *A Manual of Ethics* (Chapter 4), Jadunath Sinha establishes that moral judgment applies exclusively to **voluntary actions** of self-conscious rational agents—not involuntary reflexes or blind accidents. Analyzing the mental stage of volition, Sinha draws a decisive distinction between **motive** and **intention**.\n\nA **motive** is the internal emotional or desiderative spring that moves an agent to act toward a goal (such as compassion, ambition, or loyalty). **Intention**, by contrast, is far broader and cognitive: it comprises the complete willed plan—namely, the **desired end**, the **selected means** to realize that end, and all **foreseen collateral consequences**. Only entirely unforeseen accidents fall outside moral culpability.\n\nBecause the **means** are deliberately willed inside the agent’s **intention**, an unethical means directly corrupts the moral worth of the action regardless of how noble the ultimate goal appears. For example, two officials may share the identical motive of helping flood-hit citizens and the identical end of raising relief funds; yet if one collects lawful contributions while the other extorts bribes or falsifies accounts, their intentions—and moral guilt—differ radically. Thus Sinha refutes “the end justifies the means,” anticipating modern sustainability and governance ethics (cf. Shastri 2015) on ends–means moral unity.',
        examinerNote:
          'Credit exact inclusion of *End + Means + Foreseen Consequences* inside *Intention*, clear contrast with *Motive*, and a concrete governance/public-life example.',
        sourceAnchor: 'Sinha, J. (1973), A Manual of Ethics, Ch. 4',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Compare and evaluate how Western normative frameworks (Utilitarianism, Kantian Respect for Persons, and Virtue Ethics in Rachels & Rachels, Chs. 8–13) and Classical Indian Ethics (*Dharma*, *Puruṣārthas*, *Niṣkāma Karma*, and *Lokasaṅgraha* in Tiwari, Chs. 8 & 10) resolve conflicts between personal duty, public welfare, and moral character.',
        keyTermsToInclude: [
          'Minimum conception of morality',
          'Impartial utility vs. Dignity/Autonomy',
          'Virtue Ethics / Pluralism',
          'Sādhāraṇa dharma vs. Svadharma',
          'Puruṣārthas',
          'Niṣkāma karma & Lokasaṅgraha',
        ],
        answerOutline: [
          'Introduction: The shared challenge of coordinating inner character, universal duty, and collective human welfare.',
          'Western Normative Frameworks (Rachels Chs. 1, 8–10, 12–13): minimum conception (reason + impartiality), utilitarian welfare maximization, Kantian absolute respect/autonomy, Aristotelian character virtue, and Ch. 13 pluralist synthesis.',
          'Classical Indian Synthesis (Tiwari Chs. 8 & 10; Majumdar 2010): *sādhāraṇa dharma* vs. *svadharma*, integral *puruṣārthas*, and *Bhagavad Gītā*’s *niṣkāma karma* + *lokasaṅgraha*.',
          'Critical Cross-Tradition Dialogue: Kantian duty vs. *niṣkāma karma*; Utilitarianism vs. *lokasaṅgraha*; Aristotle vs. *puruṣārtha* character cultivation.',
          'Conclusion: Balanced ethical governance requires cross-cultural synthesis uniting impartial rights, public welfare, and non-attached character.',
        ],
        modelAnswer:
          '**1. Introduction: The Core Architectural Problem of Public Ethics:** Every enduring ethical tradition must reconcile three demands that frequently collide in public life: **(i) impartial concern for collective welfare**, **(ii) inviolable respect for universal moral duties and human dignity**, and **(iii) inner cultivation of moral character**. Putting James and Stuart Rachels’s exposition of Western normative theories (*The Elements of Moral Philosophy*, Chs. 1, 8, 9, 10, 12, 13) into rigorous dialogue with K. N. Tiwari’s account of classical Indian ethics (*Classical Indian Ethical Thought*, Chs. 8 & 10) reveals both profound philosophical convergences and complementary corrective strengths.\n\n**2. The Western Trajectory: From Minimum Conception to Modest Pluralism (Rachels & Rachels):** Rachels begins (Ch. 1) by anchoring all genuine ethics in the **minimum conception of morality**: guiding conduct by the best reasons while giving equal weight to each affected individual’s interests (**impartiality**). Yet Western schools split sharply on how to operationalize this core: **(a) Utilitarianism (Ch. 8)** evaluates actions purely by impartial consequences—requiring public policies to maximize net happiness and minimize suffering without privileging elites. Its power lies in fearless social reform; its danger lies in sacrificing innocent minorities, breaking trust, or eroding personal justice when aggregate utility demands it. **(b) Kantian Deontology (Chs. 9–10)** counters consequentialism through the **Categorical Imperative**—testing maxims for universal consistency (Ch. 9) and grounding inviolable **respect for persons** in rational **autonomy** (Ch. 10). Because rational beings possess dignity rather than price, Kant bars deceiving, coercing, or framing individuals *merely as means* even for benevolent ends—yet strict rule absolutism struggles when duties themselves collide in crises. **(c) Virtue Ethics (Ch. 12)** shifts the center of gravity from isolated action-rules to enduring character excellences (*aretē*—courage, honesty, generosity, justice), explaining *why* moral motivation, friendship, and practical wisdom matter, though struggling to furnish crisp rules for adjudicating strangers’ competing rights. Consequently, in **Ch. 13**, Rachels advocates a **satisfactory pluralist / multiple-strategies theory** combining impartial welfare, autonomous respect, fair desert, and virtuous character.\n\n**3. The Classical Indian Synthesis: Dharma, Puruṣārthas, and Lokasaṅgraha (Tiwari):** Rather than fragmenting duty, welfare, and character into rival camps, Tiwari (Chs. 8 & 10) highlights an integral teleological-deontological architecture. First, Indian ethics pairs **sādhāraṇa dharma** (universal human duties—*ahiṃsā*, *satya*, *asteya*, purity, compassion—binding all regardless of station) with **svadharma** (role- and station-specific obligations matching one’s capacity and civic office). When acute crises pit narrow institutional custom against universal human preservation, M. Majumdar (2010) argues *sādhāraṇa dharma*’s mandate to prevent greater calamity acts as an overriding ethical check. Second, the four **puruṣārthas** (*dharma, artha, kāma, mokṣa*) refuse false war between material prosperity and morality: economic power (*artha*) and legitimate enjoyment (*kāma*) are affirmed as vital social goods **so long as they remain anchored in *dharma*** and oriented ultimately toward liberation from egoic bondage (*mokṣa*). Third, the *Bhagavad Gītā*’s twin ideals of **niṣkāma karma** and **lokasaṅgraha** address inner motivation and public consequence simultaneously: *niṣkāma karma* commands steadfast excellence in duty (*karmasu kauśalam*) with **equanimity (*samatva*)** free of possessive ego-attachment to personal reward (*phalāsakti*), while **lokasaṅgraha** directs that selfless action outward toward **holding society together and advancing collective welfare**.\n\n**4. Comparative Evaluation: Convergences and Tensions:** Three sharp philosophical insights emerge when we cross-examine both traditions:\n- **Kant vs. *Niṣkāma Karma*:** Both reject mercenary reward-chasing and demand acting from duty itself rather than selfish desire. However, whereas Kant’s autonomous agent wrestles anxiously with empirical inclination, the *Gītā*’s *karma-yogin* transforms desire itself through *samatva* and dedication to *lokasaṅgraha*—avoiding cold legalism while resisting selfish bias. Yet Kant’s explicit focus on **individual rational consent and universalizability** supplies a crucial critical safeguard against uncritical acceptance of hereditary *varṇa* distortions of *svadharma*.\n- **Utilitarianism vs. *Lokasaṅgraha*:** Both treat the welfare of all beings as morally decisive. Yet *lokasaṅgraha* never authorizes corrupt means (*adharma*) to boost aggregate pleasure—harmonizing with Jadunath Sinha’s insistence (Ch. 4) that unethical means enter *intention* and vitiate the act.\n- **Aristotelian Virtue vs. *Puruṣārtha*–Character Ethics:** Both recognize that statutes fail unless citizens cultivate habituated excellence (*hexis* / *śīla* / *sattva-śuddhi*). Indian ethics extends Aristotle’s civic horizon into ecological and spiritual self-transcendence (*mokṣa*), while Western social contract and rights theory sharpen institutional checks on administrative power.\n\n**5. Conclusion:** Neither tradition alone exhausts public ethics, yet together they converge on Rachels’s pluralist ideal: sound public life demands **impartial welfare (*lokasaṅgraha*/utility)** bounded by **inviolable dignity and universal *sādhāraṇa dharma***, executed by **selfless, virtuous agents** whose means remain as pure as their public ends.',
        examinerNote:
          '20-mark scripts must explicitly engage ALL specified chapters: Rachels (Chs. 1, 8, 9, 10, 12, 13) AND Tiwari (Chs. 8, 10) with accurate IAST and substantive comparative critique rather than parallel summaries.',
        sourceAnchor: 'Rachels & Rachels (2019), Chs. 1, 8, 9, 10, 12, 13; Tiwari (1998), Chs. 8 & 10; Majumdar (2010)',
      },

      // --- UNIT 2 WRITTEN Q&As ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain Daniel Katz’s distinction between the **Knowledge function** and the **Ego-Defensive function** of attitudes (*POQ*, 1960), and show why this distinction matters for tackling stereotypes and prejudice.',
        keyTermsToInclude: ['Functional approach', 'Knowledge function', 'Ego-defensive function', 'Stereotypes vs. prejudice', 'Persuasion mismatch'],
        answerOutline: [
          'State Katz’s core premise: attitudes serve underlying psychological functions.',
          'Contrast **Knowledge** (need for cognitive order/clarity; rigidified into stereotypes) vs. **Ego-Defensive** (shielding fragile self-image via projection/scapegoating).',
          'Explain the practical diagnostic consequence: factual education shifts Knowledge attitudes, whereas Ego-Defensive prejudice requires reducing threat and fostering self-insight.',
        ],
        modelAnswer:
          'In *“The Functional Approach to the Study of Attitudes”* (1960), Daniel Katz argues that changing an attitude depends less on its surface label than on diagnosing **which motivational need** it fulfills. Two of Katz’s four functions explain why stereotypes and prejudice behave very differently under public persuasion.\n\nThe **Knowledge function** satisfies the human need for cognitive structure, predictability, and a meaningful frame of reference. When overloaded by social complexity, minds rely on mental shortcuts—generating **stereotypes** (over-generalized group labels). Although inaccurate and unfair, attitudes rooted primarily in the knowledge function remain **evidence-responsive**: presenting clear, credible, non-threatening information can update the person’s cognitive map.\n\nBy contrast, the **Ego-Defensive function** protects the self from acknowledging internal insecurities, repressed guilt, or status anxiety through defense mechanisms like **projection and rationalization**. Deep-seated **prejudice and scapegoating** thrive here: demeaning an out-group artificially inflates fragile self-esteem. Crucially, bombarding an ego-defensive bigot with factual statistics **backfires**, triggering defensive denial because the facts threaten the ego’s armor. Effective ethical intervention must first lower psychological threat, foster empathetic self-insight, and dismantle permissive institutional scapegoating.',
        examinerNote:
          'Reward sharp contrast between evidence-responsive *Knowledge* shortcuts and threat-resistant *Ego-Defensive* projection.',
        sourceAnchor: 'Katz, D. (1960), “The Functional Approach to the Study of Attitudes”, POQ 24(2): 163–204',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Lawrence Kohlberg’s six stages of moral development (*Essays on Moral Development*, Vol. I, Part 3) and evaluate how Daniel Goleman’s **Emotional Intelligence** (Parts 2 & 3) supplements cognitive moral reasoning in public life.',
        keyTermsToInclude: [
          'Pre-conventional (Stages 1–2)',
          'Conventional (Stages 3–4)',
          'Post-conventional (Stages 5–6)',
          'Reasoning structure vs. verdict',
          'Amygdala hijack',
          'Empathy & self-regulation',
        ],
        answerOutline: [
          'Outline Kohlberg’s cognitive-developmental thesis: invariant 6 stages across 3 levels scored by reasoning *structure*, not surface verdict.',
          'Detail Stages 1–6 concisely, highlighting the decisive leap from Stage 4 (law-and-order) to Stages 5–6 (universal rights and reversible justice).',
          'Identify the implementation gap: why high moral reasoning often fails under real-time pressure, fear, or anger.',
          'Show how Goleman’s 5 EQ domains (especially self-awareness, self-regulation, empathy, social skill) operationalize principled ethics without replacing normative justice.',
        ],
        modelAnswer:
          '**1. Kohlberg’s Six-Stage Cognitive-Developmental Architecture:** In *Essays on Moral Development*, Vol. I (Part 3), Lawrence Kohlberg demonstrates that moral maturity evolves through an invariant sequence of six structural stages across three levels—graded strictly by the **logical-moral justification (“why?”)** rather than a surface yes/no verdict:\n- **Level I — Pre-Conventional:** Morality is external and self-interested. **Stage 1** (*Punishment and Obedience*) equates right with avoiding physical penalty from superior power; **Stage 2** (*Instrumental Exchange*) treats fairness as calculated scratch-my-back reciprocity.\n- **Level II — Conventional:** Morality internalizes social norms. **Stage 3** (*Interpersonal Concordance*) seeks peer approval and loyalty inside close roles; **Stage 4** (*Social System / Law and Order*) upholds impartial statutory rules and institutional order as the ultimate moral horizon.\n- **Level III — Post-Conventional / Principled:** Moral reason distinguishes valid ethical principles from positive law. **Stage 5** (*Social Contract & Rights*) evaluates laws critically by prior human rights and democratic utility; **Stage 6** (*Universal Ethical Principles*) appeals to self-chosen, universally reversible justice and equal human dignity—empowering officials and citizens to resist unjust laws.\n\n**2. The Cognition–Action Gap in Real-World Public Life:** While Kohlberg explains *how* principled officials critique corrupt statutes, empirical psychology reveals an urgent gap: highly educated agents capable of Stage 5–6 abstract reasoning frequently capitulate to retaliatory anger, conformity pressure, or bureaucratic callousness during crises.\n\n**3. Goleman’s Emotional Intelligence as Moral Enabler (Parts 2 & 3):** Daniel Goleman (*Emotional Intelligence*, 1995, Parts 2–3) diagnoses and bridges this gap across five competencies. First, **self-awareness** detects rising bias, fear, or defensiveness in real time before a limbic **amygdala hijack** disables reflective prefrontal judgment. Second, **self-regulation** curbs vindictive impulses against critics or whistleblowers, enabling calm, principled composure. Third, **self-motivation** sustains ethical resilience amid slow institutional reform. Fourth, **empathy**—tuning into citizens’ lived suffering—prevents Stage 4–6 principles from degenerating into cold, detached legalism. Fifth, **social skill** transforms private integrity into collaborative, psychologically safe workplace cultures.\n\n**4. Synthesis:** Crucially, EQ is an **enabling capacity**, not a standalone moral standard—without Kohlberg’s principled justice, social skill can degenerate into smooth manipulation. Together, Kohlberg supplies the **normative moral compass**, while Goleman supplies the **emotional self-mastery and empathy** required to steer by that compass under pressure.',
        examinerNote:
          'Ensure accurate naming of all 6 Kohlberg stages, explicit contrast between Stage 4 and Stages 5–6, and balanced evaluation showing both EQ’s necessity and its dependence on normative justice.',
        sourceAnchor: 'Kohlberg (1981), Vol. I, Part 3; Goleman (1995), Parts 2 & 3',
      },

      // --- UNIT 3 WRITTEN Q&As ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Why does Patrick J. Sheeran (*Ethics in Public Administration*, Chs. 1, 4, 6) reject the doctrine of “value-neutral” administration, and how do **impartiality**, **empathy**, and **accountability** work together in exercising administrative discretion?',
        keyTermsToInclude: ['Value-neutrality myth', 'Administrative discretion', 'Impartiality', 'Empathy', 'Accountability / Probity'],
        answerOutline: [
          'Explain why statutory generality makes **administrative discretion** unavoidable, refuting mechanical value-neutrality.',
          'Define how **impartiality** (non-partisan fairness), **empathy** (humane responsiveness), and **accountability** (transparent justification) jointly discipline discretion.',
        ],
        modelAnswer:
          'In *Ethics in Public Administration: A Philosophical Approach* (Chs. 1, 4, 6), Patrick J. Sheeran dismantles the classical illusion that public administrators act as purely “value-neutral” technicians executing political orders. Because legislative statutes are written in general terms, officials face unavoidable **administrative discretion** whenever they allocate scarce welfare funds, prioritize enforcement, or interpret ambiguous clauses like “reasonable care” or “public interest.” Every such decision inherently privileges certain social values over others; pretending to be value-neutral merely conceals hidden biases from democratic scrutiny.\n\nResponsible discretion therefore requires uniting three foundational public values: **(1) Impartiality** ensures political non-partisanship and equal treatment without nepotism or fear/favor; **(2) Empathy** prevents impersonal rule-application from turning blind or cruel toward vulnerable citizens’ concrete distress; and **(3) Accountability** operationalizes **probity** by obligating officials to record transparent reasons and submit discretionary decisions to public, legal, and audit review. Together, they keep public power both humane and incorruptible.',
        examinerNote:
          'Look for crisp distinction between *political non-partisanship* (required) and *moral value-neutrality* (impossible/dangerous).',
        sourceAnchor: 'Sheeran, P. J. (2007), Chs. 1, 4, 5, 6',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine Dale Jamieson’s thesis in *“Ethics, Public Policy, and Global Warming”* (1993) that climate change exceeds traditional individualist ethics and economic management, and evaluate how his call for a **public-value paradigm shift** connects with Sheeran’s institutional probity and Shastri’s ends–means sustainability.',
        keyTermsToInclude: [
          'Individualist harm paradigm',
          'Diffuse / intergenerational causation',
          'Cost-benefit & discounting limits',
          'Public-value paradigm shift',
          'Institutional accountability (Sheeran)',
          'Sustainable ends–means (Shastri)',
        ],
        answerOutline: [
          'Introduction: Why global warming is fundamentally an ethical crisis of public life, not merely atmospheric science.',
          'Jamieson’s critique of economic/managerial reductionism (uncertainty, non-market goods, future discounting).',
          'Breakdown of the “Jack steals Jill’s bike” individualist moral paradigm across space, time, and intention.',
          'Jamieson’s constructive proposal: global, intergenerational, non-anthropocentric public values & institutional reform.',
          'Synthesis with Unit 3 governance (Sheeran’s probity/anti-corruption, Shastri 2015 ends–means obligation, Peetush 2015 global interconnectedness) + critical evaluation of individual vs. collective agency.',
        ],
        modelAnswer:
          '**1. Introduction: Climate Policy as a Crisis of Moral Vocabulary:** Public policy discussions routinely treat anthropogenic global warming as an engineering problem for climate modelers or a pricing problem for welfare economists. In his landmark essay *“Ethics, Public Policy, and Global Warming”* (*Applied Ethics: A Reader*, 1993, pp. 313–328), Dale Jamieson overturns this technocratic framing: climate change exposes a **structural failure in our inherited moral concepts and public values**. Reading Jamieson alongside Patrick J. Sheeran (*Ethics in Public Administration*, Chs. 1, 4–6, 10), M. Shastri (2015), and Ashwani Peetush (2015) illuminates how local governance probity must scale up to planetary and intergenerational justice.\n\n**2. Limits of Purely Managerial and Economic Fixes:** Jamieson first shows why treating climate policy purely as economic cost-benefit analysis (CBA) or geo-engineering management fails on its own terms. CBA assumes all gains and losses can be translated cleanly into monetary preferences and discounted over time. Yet global warming entails **irreversible ecological tipping points**, non-linear catastrophic risks, profound scientific uncertainty, and losses to priceless non-market realities—indigenous homelands, biodiversity, and the survival of **unborn future generations**. Choosing a discount rate that treats lives a century hence as negligible is not a neutral mathematical operation; it is a disguised, deeply contested **ethical value judgment**.\n\n**3. Collapse of the Individualist Harm Paradigm:** At the philosophical heart of his essay, Jamieson contrasts climate harm with everyday Western morality’s paradigm case: **“Jack intentionally steals Jill’s bicycle.”** Inherited ethics assigns responsibility smoothly whenever **(i) an identifiable individual acts, (ii) with clear intention, (iii) causing direct, immediate, localized harm, (iv) to an identifiable victim**. Anthropogenic climate change violates all four criteria at once: greenhouse emissions emerge as routine, largely unintentional by-products of billions of ordinary lives; causal chains disperse invisibly through planetary atmospheres; and grave consequences strike distant nations and unborn future generations decades or centuries later. Consequently, individualist ethics oscillates helplessly between paralyzing personal guilt and cynical fatalism (*“my single commute changes nothing”*).\n\n**4. The Imperative of a Public-Value Paradigm Shift:** Rather than surrendering to moral nihilism, Jamieson concludes that public policy must deliberately cultivate **new collective public values**: global and **intergenerational justice** (recognizing shared yet differentiated historical burdens), humility before complex ecological systems, non-anthropocentric respect for non-human nature, and institutional responsibility. Ethical transformation requires restructuring energy, transport, and legal norms so sustainable living becomes the shared civic default rather than a lonely private sacrifice.\n\n**5. Integration with Governance Probity and Cross-Cultural Sustainability:** Connecting Jamieson to **Sheeran (2007)** exposes why public-value transformation depends on **ethical public administration**: climate treaties, carbon funds, and green transitions fail immediately if regulatory agencies succumb to **corruptibility**, regulatory capture by extractive lobbies, or opaque discretion. Strengthening probity, transparent environmental impact audits, and whistleblower protections (Sheeran Chs. 6, 10) is thus the institutional backbone of climate justice. Equally, **M. Shastri (2015)** reinforces Jamieson by arguing that Sustainable Development Goals bind humanity to **ends–means moral coherence**—prosperity achieved through ecologically destructive means violates moral obligation itself—while **Peetush (2015)** shows how relational **interconnectedness** grounds cross-border solidarity better than atomistic nationalism.\n\n**6. Critical Evaluation:** Critics fairly warn that overstating the impotence of individual ethics can excuse consumer extravagance; virtuous citizens must still model restraint and vote conscientiously. Yet Jamieson’s decisive insight stands: private virtue without **collective public-value institutions** cannot stabilize a planetary commons. Ethics in public life must therefore bridge local integrity (Sheeran) with global, intergenerational stewardship (Jamieson).',
        examinerNote:
          '20-mark essays must accurately articulate Jamieson’s 4-way contrast against individualist harm, his critique of CBA/discounting, AND thoughtfully integrate Unit 3 governance ethics (Sheeran) and Suggested Readings (Shastri / Peetush).',
        sourceAnchor: 'Jamieson, D. (1993), pp. 313–328; Sheeran (2007), Chs. 1, 4–6, 10; Shastri (2015); Peetush (2015)',
      },

      // --- UNIT 4 WRITTEN Q&As ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Outline the positive functions and inherent limitations of **codes of conduct** in R. S. Naagarazan’s *A Textbook on Professional Ethics and Human Values* (Chs. 2 & 5), explaining why they must be paired with **moral autonomy**.',
        keyTermsToInclude: ['Codes of conduct', 'Inspiration & guidance', 'Support & deterrence', 'Limitations of codes', 'Moral autonomy'],
        answerOutline: [
          'List key positive roles (guidance, inspiration, employee support against pressure, deterrence/discipline, education, public trust).',
          'Specify key limitations (general vagueness, internal clause conflicts, inability to anticipate novel tech risks, weak self-enforcement).',
          'Conclude why **moral autonomy** (critical rational judgment) remains indispensable.',
        ],
        modelAnswer:
          'In *A Textbook on Professional Ethics and Human Values* (Chs. 2 & 5), R. S. Naagarazan evaluates **professional codes of conduct** as vital yet incomplete instruments of workplace ethics.\n\nOn the positive side, codes serve six essential functions: **(1) Inspiration and Guidance** clarifying shared duties toward public safety and clients; **(2) Support**, giving vulnerable employees institutional backing to refuse unsafe or corrupt orders; **(3) Deterrence and Discipline** against fraud or negligence; **(4) Education** for trainees entering a profession; **(5) Mutual Trust** protecting the profession’s public credibility; and **(6) Shared Standards** for fair business/professional competition.\n\nHowever, Naagarazan warns against treating codes as moral autopilot because they carry clear **limitations**: their rules are necessarily general and vague, different clauses can conflict (e.g., confidentiality vs. public safety), rapid technological changes outpace static codes, and paper codes become hollow PR banners without enforcement. Therefore, professionals must cultivate **moral autonomy**—independent, reasoned ethical judgment across normative, conceptual, and factual inquiry—to interpret and apply codes faithfully in complex real-world dilemmas.',
        examinerNote:
          'Strong answers balance *both* positive roles (especially employee *support* and public *paramountcy*) and *limitations*, culminating in *moral autonomy*.',
        sourceAnchor: 'Naagarazan, R. S. (2006), Chs. 2 & 5',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Evaluate how Robert C. Solomon’s *“Corporate roles, personal virtues”* (1993) and R. S. Naagarazan’s analysis of **conflicts of interest, safety/risk, and CSR** (2006, Ch. 5) together dismantle the doctrine of “amoral corporate role-morality.”',
        keyTermsToInclude: ['Role-morality divorce', 'Corporate community', 'Profit as oxygen', 'Aristotelian virtues', 'Conflicts of interest', 'Safety & CSR'],
        answerOutline: [
          'State the challenge of “amoral role-morality” / Friedmanite profit-only atomism in modern workplaces.',
          'Explicate Solomon’s Aristotelian response: corporation as human community; profit as sustaining condition (*oxygen*), not sole *telos*; integrating roles with personal virtues.',
          'Connect Naagarazan Ch. 5 operational safeguards: disclosure/recusal for actual/potential/apparent conflicts of interest, transparent risk & informed safety consent, and operational CSR.',
          'Synthesize how inner corporate virtue (Solomon) and concrete workplace standards (Naagarazan) mutually reinforce ethical workplaces.',
        ],
        modelAnswer:
          '**1. The Trap of Amoral Role-Morality:** A pervasive pathology in modern workplaces is the doctrine of **“amoral role-morality”**—the claim that while honesty, compassion, and fairness govern private family life, corporate or professional roles authorize ruthless instrumentalism (“business is business,” “I’m just maximizing shareholder returns”). Both Robert C. Solomon (*“Corporate roles, personal virtues: An Aristotelian approach to business ethics”*, 1993, pp. 201–221) and R. S. Naagarazan (*A Textbook on Professional Ethics and Human Values*, 2006, Ch. 5) dismantle this artificial split.\n\n**2. Solomon’s Aristotelian Community Model (1993):** Drawing on Aristotle’s civic ethics, Solomon diagnoses two root errors behind amoral business ideology: **atomistic individualism** (picturing firms as disconnected mercenaries) and **profit-instrumentalization** (treating profit as the exclusive purpose of enterprise). In reality, a corporation is a **human community** embedded in society whose daily survival depends on shared practices of trust, craftsmanship, and civic legitimacy. Solomon’s famous analogy captures the proper place of profit: **profitability is like breathing**—an indispensable sustaining condition of organizational life, **never** the whole meaning or moral *telos* of human work. Consequently, managers and employees thrive only when **corporate roles align with personal Aristotelian virtues**—honesty, fairness, trustworthiness, courage, and tough-minded care—rather than fracturing character into warring private and office masks.\n\n**3. Naagarazan’s Operational Workplace Architecture (Ch. 5):** While Solomon supplies the philosophical soul of organizational culture, Naagarazan operationalizes those virtues against recurring workplace temptations:\n- **Conflicts of Interest:** Protecting institutional fairness requires identifying and disclosing/recusing from **actual, potential, and apparent** conflicts—preventing secret vendor ties or gifts from corrupting judgment.\n- **Safety, Risk, and Informed Consent:** Rejecting hidden cost-cutting, Naagarazan insists professionals never impose concealed hazards on workers or consumers; “acceptable risk” demands transparent disclosure and **informed consent**.\n- **Corporate Social Responsibility (CSR) & Moral Leadership:** True CSR is not decorative charity tacked onto exploitative operations; it integrates fair labor practices, environmental stewardship (including global supply chains), and cyber/data ethics directly into core corporate strategy.\n\n**4. Synthesis:** Together, Solomon and Naagarazan show why ethical workplaces cannot run on cynicism or paper rules alone. Solomon’s Aristotelian virtue prevents compliance rules from decaying into mechanical loopholes, while Naagarazan’s concrete frameworks (conflicts of interest, safety transparency, whistleblowing protection, and CSR) give personal virtue institutional teeth—turning workplaces into communities worthy of public trust.',
        examinerNote:
          'Reward vivid deployment of Solomon’s “profit as breathing/oxygen” analogy alongside Naagarazan’s exact triple distinction of conflicts of interest and CSR.',
        sourceAnchor: 'Solomon, R. C. (1993), pp. 201–221; Naagarazan, R. S. (2006), Ch. 5',
      },
    ],
  },
};

export default suite;
