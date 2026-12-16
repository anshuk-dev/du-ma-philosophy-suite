import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_sbc_4',
  code: 'SBC 4',
  semester: 1,
  title: 'Applying Ethics to Climate Change',
  guideWords: 'MORAL STORM — CLIMATE JUSTICE — GEOENGINEERING',
  orientation: {
    simpleOverview:
      'Climate change is often presented through melting glaciers and carbon graphs, yet the hardest questions are moral: Who owes whom for past emissions? Why is it so tempting for today’s voters to push costs onto unborn children who cannot vote back? And what counts as fair climate action across rich and developing nations? This course applies clear philosophical tools directly to the climate crisis and the UN’s Sustainable Development Goal 13. In Unit 1, we explore why global warming creates a uniquely tricky moral trap—stretching across borders, across generations, and across gaps in our moral theories—and why human rights help clarify our duties. In Unit 2, we test competing ideas of climate justice, look at real governance obstacles facing global agreements, weigh risky geoengineering fixes like dimming sunlight, and ask what Hindu and Jain traditions of restraint add to modern climate ethics.',
    whatIsIt:
      '**Applying Ethics to Climate Change (`DU SBC 4`, NEP 2025–26, 2 Credits)** brings cutting-edge analytical, political, and cross-cultural ethics straight into humanity’s greatest existential challenge. Moving deliberately beyond purely scientific charts (`climate PPMs`) or cost-efficiency models, Unit 1 dissects why climate crisis triggers **Stephen M. Gardiner’s (2004/2006)** paralyzing **"Perfect Moral Storm"** alongside **Tim Hayward’s (2012)** climate–human-rights framework; Unit 2 tackles applied governance through **Dale Jamieson’s (2015)** nuanced *"Two Cheers for Climate Justice"*, **Marquardt & Schreurs’s (2024)** *Three Challenges for UN SDG 13*, and the explosive **Geoengineering Debate (`Jamieson 1996`; `Pankaj Jain 2019` from Hindu–Jain Perspectives)**.',
    whyItMatters:
      'Why have thirty years of urgent climate science failed to trigger decisive decarbonization? Look closely at four applied ethical traps SBC 4 unpacks: *(1)* When carbon emitted today lingers centuries harming strangers across oceans and unborn grandchildren, how does **Gardiner’s Tripartite Moral Storm (`Global, Intergenerational, Theoretical`)** seduce governments into self-deceptive **"Moral Corruption"**? *(2)* Why does **Tim Hayward (2012)** separate *"luxury emissions"* cleanly from *"subsistence emissions"* inside fair carbon budgets? *(3)* Why does **Dale Jamieson (2015)** give **"Two Cheers"** (`NOT three!`) to backward-looking courtroom-blame models of **Climate Justice**, and what three institutional bottlenecks stall **UN SDG 13 (`Marquardt & Schreurs 2024`)**? *(4)* Should desperate governments inject reflective sulfur aerosols into the stratosphere (**Geoengineering**), or do **Jamieson (1996)** and **Hindu–Jain *Ahiṃsā/Aparigraha* ethics (`Pankaj Jain 2019`)** warn against playing arrogant planetary sorcerer?',
    unitArc:
      '**Unit 1 (*Introduction to Theory*)** anchors the structural moral challenge via **Tim Hayward (2012)** (*"Climate Change and Ethics"*, *Nature Climate Change* 2: 843–848 — *equity, human rights, carbon budgets, luxury vs. subsistence emissions*) and **Stephen M. Gardiner (2004)** (*"Ethics and Global Climate Change"*, *Ethics* 114(3): 555–600 — *Global, Intergenerational, & Theoretical Storms, plus Moral Corruption and discounting critiques*). **Unit 2 (*Climate Justice and SDG 13*)** tests real-world governance and technological risk through **Dale Jamieson (2015)** (*"Two Cheers for Climate Justice"* — *limits of individual blame models*), **Jens Marquardt & Miranda Schreurs (2024)** (*"Three Challenges for SDG 13"* — *sovereign fragmentation, North–South equity, coordination*), **Dale Jamieson (1996)** (*"Ethics and Intentional Climate Change"*), and **Pankaj Jain (2019)** (*"Climate Engineering From Hindu–Jain Perspectives"*).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Concepts: Moral Storm, Carbon Equity & SDG 13',
        competency:
          'Define **Hayward’s (2012)** distinction between **subsistence vs. luxury emissions**, explain **Gardiner’s (2004) Perfect Moral Storm** (`Global, Intergenerational, Theoretical`), outline the three core challenges facing **UN SDG 13 (`Marquardt & Schreurs 2024`)**, and define **Intentional Climate Engineering (`SRM / Geoengineering`)**.',
        diagnosticCheck:
          'Why does **Gardiner** call climate breakdown a **"Perfect Moral Storm"** rather than merely an ordinary engineering shortage?',
      },
      {
        tier: 'Intermediate',
        focus: 'Institutional Paradoxes, Discounting & Justice Limits',
        competency:
          'Trace **Tyranny of the Contemporary (`Gardiner 2004`)** across generational buck-passing, critique high economic **Social Discount Rates (`devaluing future human lives`)**, explain why **Dale Jamieson (2015)** gives *"Two Cheers"* rather than unconditional three to legalistic blame models, and analyze **Geoengineering’s Moral Hazard (`Jamieson 1996`)**.',
        diagnosticCheck:
          'Why does **Gardiner (2004)** expose **Moral Corruption** as an even subtler danger than simple selfishness?',
      },
      {
        tier: 'Advanced',
        focus: 'North–South Governance & Cross-Cultural Bio-Engineering Critiques',
        competency:
          'Evaluate **Marquardt & Schreurs’s (2024)** governance triad (`ambition gap in NDCs, reconciling SDG 13 climate action with SDG 1/7 poverty eradication, implementation politics`) alongside **Pankaj Jain’s (2019)** application of **Hindu–Jain *Ahiṃsā*, *Aparigraha*, *Karma*, and *Bhūmi* respect** to **Climate Engineering (`Jamieson 1996` dialogue)**.',
        diagnosticCheck:
          'How do **Hindu–Jain commitments to *Ahiṃsā* and *Aparigraha*** diagnose planetary geoengineering (`SRM`) as treating symptoms while protecting human greed (`Pankaj Jain 2019`)?',
      },
      {
        tier: 'Expert',
        focus: 'Subtle Analytical Nuances & Exam Traps',
        competency:
          'Hold sharp distinctions cleanly: **Jamieson (2015) strongly endorses fair North–South climate action (`Two Cheers!`), doubting only *backward-looking individual blame-punishment* pragmatically**; **Gardiner’s "Moral Corruption" specifically describes disguising intergenerational selfishness behind fake noble moral excuses (`not open admitted malice`)**; **Pankaj Jain (2019) contrasts emergency harm-reduction nuances carefully against unchecked ecological tampering**.',
        diagnosticCheck:
          'Can you immediately spot why claiming **"Dale Jamieson (2015) opposes helping climate-vulnerable poor nations"** misreads *"Two Cheers for Climate Justice"* completely?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION TO THEORY
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction to Theory',
      whatThisUnitCovers:
        'Explores why climate disruption constitutes a unique global and intergenerational ethical crisis through **Tim Hayward (2012)** (*"Climate Change and Ethics"*, *Nature Climate Change* 2: 843–848) and **Stephen M. Gardiner (2004)** (*"Ethics and Global Climate Change"*, *Ethics* 114(3): 555–600).',
      simpleIntro:
        'If you borrow a friend’s bicycle and break it, fixing it feels obviously fair. Now imagine billions of drivers and factories slowly altering the atmosphere over two centuries, hurting coastal villagers and great-grandchildren who had nothing to do with it. Suddenly our usual sense of blame and fairness feels stretched to the limit. This unit examines why climate change acts like a perfect moral storm: it tempts every country to pass the buck globally, tempts the present generation to pass costs onto the future, and strains our everyday moral ideas—making it crucial to frame a stable climate around basic human rights.',
      readingGuides: [
        {
          citation: 'Hayward, T. (2012). Climate Change and Ethics.',
          simpleTakeaway:
            'Hayward cuts straight to the moral heart of climate change: burning fossil fuels is not just an engineering headache—it threatens basic human rights to food, water, health, and a livable home. Treating a safe climate as a shared human right helps decide fairly who must cut emissions first and who deserves help adapting.',
          deepInsight:
            'Hayward frames climate mitigation and adaptation around basic subsistence rights and equitable carbon-budget allocation. He argues that historical cumulative emissions, disproportionate per-capita footprints, and differentiated economic capabilities ground asymmetric duties between wealthy industrialized emitters and climate-vulnerable developing populations.',
        },
        {
          citation: 'Gardiner, S. M. (2004). Ethics and Global Climate Change.',
          simpleTakeaway:
            'Gardiner calls climate change a perfect moral storm because three traps hit at once: rich countries pollute while poor ones suffer most, today’s adults enjoy cheap energy while future kids pay the bill, and our moral theories struggle with huge, scattered harms. Worse, this storm tempts us into clever excuses to delay action.',
          deepInsight:
            'Gardiner diagnoses the convergence of global spatial dispersion, intergenerational buck-passing, and theoretical gaps—compounded by Parfit’s Non-Identity Problem and contested social discount rates. Together these storms foster moral corruption: using sophisticated yet distorted ethical rationalizations to disguise self-interested procrastination and inaction.',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Tim Hayward (2012): Climate Change as Human Rights & Carbon Equity Problem',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *"Climate Change and Ethics"* (*Nature Climate Change*, 2012, pp. 843–848), political philosopher **Tim Hayward** explains why climate stabilization cannot rely solely on economic cost-efficiency spreadsheets: destabilizing Earth’s climate threatens foundational **human rights (`life, health, subsistence`)**, forcing ethics to arbitrate **fair sharing of finite planetary "Ecological Space" (`Carbon Budgets`)**—above all separating essential **Subsistence Emissions** (`cooking, village heating, basic clinics`) cleanly from dispensable **Luxury Emissions** (`private jets, excess SUV consumption`)!',
          layer2_whyItMattersAndAnalogy:
            'Imagine four roommates sharing one sealed emergency oxygen tank (`Earth’s remaining safe carbon budget before 1.5°C/2°C tipping points`). Roommate A spent decades firing loud luxury engines burning 75% of the shared tank already, while Roommate B barely uses 5% keeping newborns warm in winter! Now an economist shouts: *"Wait—just charge flat uniform carbon fees so everyone cuts 20% equally!"* **Tim Hayward (2012)** blows the whistle: **treating historic high-emitting luxury consumption identically to poor subsistence survival cooking commits massive injustice!** Fairness demands distinguishing *historical responsibility (`Polluter Pays`)*, *current ability to pay*, and *non-negotiable human subsistence thresholds*!',
          layer3_deepMechanism:
            'Master **Hayward’s (`2012, Nature Climate Change 2: 843–848`) four structural ethical questions**:\n**(1) Human Rights Minimum Floor (`Caney / Hayward`):** Unchecked warming violates non-negotiable rights to life (`deadly heatwaves`), bodily health (`vector diseases`), and food/water subsistence (`droughts, submerged deltas`)—rights never tradable casually against luxury consumer surplus.\n**(2) Subsistence vs. Luxury Emissions (`Shue / Hayward`):** Ethical priority shields poor nations’ basic developmental **subsistence emissions** while compressing wasteful **luxury emissions** aggressively first.\n**(3) Distributive Burden-Sharing Principles:** Balancing **Historical Responsibility (`Polluter Pays`)** against **Ability to Pay (`wealthiest economies bearing mitigation/adaptation finance`)** and **Equal Per-Capita Ecological Space**.\n**(4) Intergenerational Equity:** Preventing cost–benefit models from discounting unborn children’s survival cleanly toward zero.',
          layer4_dialecticalObjections:
            'Positivist economists and wealthy-nation realists counter-argue: *"Holding living citizens financially liable for 1850s Victorian coal factories isn’t fair—Victorian emitters didn’t *know* greenhouse physics (`Excusable Ignorance`!) and are long dead!"* **Hayward** and **Caney (Suggested Reading)** answer cleanly: **(a)** Modern scientific awareness existed decisively since at least **1990 IPCC (`three+ decades of *non-ignorable* excess emissions!`)**; and **(b)** Living wealthy citizens inherited vast industrial infrastructure wealth directly forged from those uncompensated emissions (**Beneficiary Pays + Ability to Pay**)!',
          layer5_expertFrontierAndTrap:
            '**Key Conceptual Trap (`Subsistence vs. Flat Equality`):** Notice **Tim Hayward (2012)** warns against flat uniform cuts (`"everyone freeze emissions equally today!"`), insisting **Subsistence Emissions (`meeting basic human rights`)** occupy an ethically shielded baseline while **Luxury Emissions** absorb swift cuts!',
          primarySource: 'Tim Hayward (2012), "Climate Change and Ethics," Nature Climate Change 2: 843–848',
          recallAnchor: '**Hayward (2012):** Shared `Carbon Budget` ethics protects basic **Human Rights** & **Subsistence Emissions** against **Luxury Emissions**, uniting *Polluter-Pays* and *Beneficiary/Ability-to-Pay*.',
        },
        {
          id: 'u1_c2',
          name: 'Stephen M. Gardiner (2004): The Perfect Moral Storm (Global, Intergenerational, Theoretical)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In his landmark treatise *"Ethics and Global Climate Change"* (*Ethics*, 2004, pp. 555–600; expanded into *A Perfect Moral Storm*), **Stephen M. Gardiner** diagnoses why climate change triggers catastrophic ethical paralysis: **three independent moral storms (`Dispersion, Fragmentation, Institutional Inadequacy`) converge simultaneously across Global Space, Intergenerational Time, and Theoretical Tools**, creating overwhelming temptation for each living generation to pass toxic devastation onto future generations!',
          layer2_whyItMattersAndAnalogy:
            'Imagine three separate bad storms colliding over one fragile boat simultaneously: **Storm 1 (`The Global Storm`)** — **I burn coal in City A (`keeping 100% immediate electric profit`), while climate floodwater sinks islands 8,000 miles away** (`sovereign nations locked inside Tragedy of the Commons where cooperating unilaterally costs me while others freeload!`). **Storm 2 (`The Intergenerational Storm`)** — **Today’s voters enjoy cheap fossil comfort right now while carbon stays warming the sky for 300–1,000 years**, dumping catastrophe onto **unborn great-grandchildren who hold ZERO votes or protests today (`Tyranny of the Contemporary`)**! **Storm 3 (`The Theoretical Storm`)** — Our inherited moral tools (`utilitarian discounting, Rawlsian reciprocity, individual harm blame`) collapse across multi-century deep complexity (`Parfit’s Non-Identity Problem` + uncertain tipping thresholds)!',
          layer3_deepMechanism:
            'Master **all three Storms (`Gardiner 2004, Ethics 114(3): 555–600`)**:\n**(1) The Global Storm (`Spatial Asymmetry`):** Back-loaded dispersion of causes/effects + fragmented nation-states (`each rational state tempted by **Prisoner’s Dilemma** freeloading`) + weak international enforcement (`though note richer states hold disproportionate leverage`).\n**(2) The Intergenerational Storm (`Temporal Asymmetry — FAR WORSE!`):** Unlike spatial neighbors who can retaliate economically or militarily, **the future cannot trade with, bribe, or sanction the present!** Each sequential generation **Generation 1, 2, 3...** enjoys unilateral temptation to burn fossils now (`keeping gains, externalizing long-lag heating onto defenseless unborn generations`)—creating **iterated Prisoner’s Dilemma buck-passing (`Tyranny of the Contemporary`)**!\n**(3) The Theoretical Storm (`Analytical Failure`):** Traditional economic discounting (`treating lives 100 years ahead as worth virtually zero today!`), **Derek Parfit’s Non-Identity Puzzle** (`climate policies change *which exact individual future babies* get conceived!`), and uncertainty over abrupt climate collapse paralyze standard cost–benefit ethics.',
          layer4_dialecticalObjections:
            'Policy optimists argue **technological clean-energy drops (`cheaper solar/wind`)** dissolve Gardiner’s Prisoner’s Dilemma (`turning green power *profitable*, not self-sacrificing!`). **Gardiner** welcomes cheaper renewables while warning sharply: **even when clean electricity drops in price, vast sunk fossil infrastructure, aviation, concrete/agriculture emissions, and already-locked historical warming still leave the Intergenerational Storm raging over delayed sacrifice and massive global adaptation debt!**',
          layer5_expertFrontierAndTrap:
            '**Exact Terminology Check (`Gardiner 2004`):** Know *why* Gardiner judges the **Intergenerational Storm (`Temporal Buck-Passing`)** even more treacherous structurally than the Spatial **Global Storm**: **spatial nations inhabit the same present (`capable of reciprocal trade, diplomacy, and retaliation`)**, whereas **unborn future generations hold zero bargaining power over us (`strictly one-way asymmetric dominance!`)**.',
          primarySource: 'Stephen M. Gardiner (2004), "Ethics and Global Climate Change," Ethics 114(3): 555–600',
          recallAnchor: '**Gardiner’s 3 Storms:** **Global** (`spatial Prisoner’s Dilemma`), **Intergenerational** (`Tyranny of Contemporary — future has ZERO vote!`), **Theoretical** (`discounting + Non-Identity + uncertainty`).',
        },
        {
          id: 'u1_c3',
          name: 'Moral Corruption & Critiquing High Social Discount Rates (Gardiner 2004 / 2006)',
          tier: 'Advanced',
          layer1_whatIsIt:
            'Building cleanly out of his Perfect Moral Storm (`2004` & `2006` *Suggested Reading*), **Stephen Gardiner** isolates two lethal traps inside policy economics and psychology: **(1) High Economic Discounting**, which mathematically shrinks future deaths a century away into pocket change today (`justifying stalling climate cuts`), and **(2) The Problem of Moral Corruption**, where living generations **cover up intergenerational selfishness behind fake noble-sounding moral excuses (`"cutting emissions today would actually hurt poor grandparents!"` / `"scientific certainty isn’t 100% yet!"`)**—corrupting moral discourse itself!',
          layer2_whyItMattersAndAnalogy:
            'Suppose an economist uses a **5% annual Social Discount Rate** (`Nordhaus style`): under compound exponential math, **saving 1,000,000 human lives 200 years from now calculates on spreadsheets as worth *less* than saving 60 lives today (`1,000,000 × 1.05⁻²⁰⁰ ≈ 58`!)**—justifying ignoring terrifying sea-level disaster! Notice how **Moral Corruption** then enters subtly: almost no leader shouts openly *"Haha, let future grandchildren drown so I enjoy extra winter SUV trips!"* Instead, leaders disguise evasion behind selective skepticism, empty non-binding pledges (`COP summits`), or fake sudden concern strictly for the poor used selectively *only* to block climate action without ever funding actual poverty relief!',
          layer3_deepMechanism:
            'Unpack **both analytical critiques (`Gardiner 2004, pp. 570–596`)**:\n**(1) Why Pure Time Discounting (`ρ > 0`) Fails Future Rights:** Economists rightly discount **money/wealth** assuming future citizens grow richer (`if richer, extra $1 matters less`), **yet mistakenly apply positive pure time-preference (`treating later humans as less morally real simply because they are born later!`)**—and notice runaway climate ruin actively **impoverishes** future economies (`invalidating optimistic growth assumptions!`).\n**(2) Anatomy of *Moral Corruption*:** Because the Three Storms create acute cognitive tension (`feeling guilt without wanting immediate sacrifice`), societies drift unconsciously into **selective attention, distraction, complacency, unreasonable doubt-mongering, and distorted moral framing (`"we don’t owe strangers anything"`)**—subverting even the language of ethics itself!',
          layer4_dialecticalObjections:
            'Some economists (`William Nordhaus`) counter fiercely that choosing *zero* discount rate (`like Nicholas Stern’s near-zero pure time preference`) absurdly forces the *current* poorer generation to live at bare starvation saving virtually 100% of wages for infinitely many trillion wealthier unborn future generations! **Gardiner** and climate ethicists reply crisply: **you avoid absurd endless current pauperization NOT by treating future lives as mathematically worthless, but by capping current sacrifice democratically *outside* infinite utility summing while protecting non-negotiable basic ecological thresholds (`human rights floor`)**!',
          layer5_expertFrontierAndTrap:
            '**Subtle Concept Guard (`Moral Corruption ≠ Open Villainy`):** Never define **Gardiner’s "Moral Corruption"** simply as `"oil companies bribing politicians"`! Specifically, **Moral Corruption** names **the distortion of *moral reasoning and public excuses* under temptation (`fooling OURSELVES and disguising buck-passing behind noble-sounding pseudo-ethical smokescreens`)**!',
          primarySource: 'Stephen M. Gardiner (2004), Ethics 114(3): 570–596; Gardiner (2006, Suggested)',
          recallAnchor: '**Gardiner (`pp. 570+`):** Exponential **Pure Time Discounting** shrinks future disasters falsely toward zero; **Moral Corruption** disguises present selfishness behind pseudo-ethical excuses.',
        },
        {
          id: 'u1_c4',
          name: 'Derek Parfit’s Non-Identity Puzzle & Theoretical Paralysis in Climate Ethics (Unit 1 Bridge)',
          tier: 'Expert',
          layer1_whatIsIt:
            'Featured directly inside **Gardiner (2004)** as a flagship element of the **Theoretical Storm**, **Derek Parfit’s Non-Identity Problem** poses a bizarre philosophical riddle threatening standard person-affecting ethics: because drastic energy policies change daily jobs, commutes, weddings, and conception timing (`when specific sperm meets specific egg!`), **choosing reckless high-carbon fossil energy brings into existence *different future individuals* (`say Sara-B born on a hot 2150 planet`) who would NEVER have existed at all had humanity chosen clean solar (`which brings Mary-A cleanly into existence instead`)!** So can Sara-B complain we "harmed" her compared to non-existence?!',
          layer2_whyItMattersAndAnalogy:
            'Test this eerie riddle: Suppose a careless polluting regime makes 2150 hotter and stormier—yet *simultaneously* alters every dating app, bus schedule, and migration pattern on Earth across the next 120 years! Statistically, **practically zero individual babies born in 2150 after clean-energy transition would overlap genetically with the babies conceived under dirty coal** (`even shifting conception by 1 hour creates a completely distinct zygote!`). If "harming someone" strictly requires making *that specific numerical person* worse off than they otherwise would have been, high-carbon choices seemingly **harm nobody individually** (`since dirty coal gave Sara-B life worth living above non-existence`)! Obviously that conclusion feels **monstrous**—showing **Theory must evolve beyond narrow individual comparative harm**!',
          layer3_deepMechanism:
            'Track **three crisp philosophical cures (`discussed via Gardiner 2004`)**:\n**(1) Aggregate / Impersonal Welfare (`Non-Person-Affecting Principle`):** It is wrong knowingly to create a future cohort suffering degraded misery (`2.8°C heat catastrophes`) when reasonable action yields thriving clean worlds (`even if distinct individuals populate each branch!`).\n**(2) Threshold Human Rights Approach (`Hayward / Caney`):** Anyone born into existence (`whoever they genetically turn out to be`) immediately holds baseline human rights against unlivable climate ruin (`rights-violation without needing counterfactual alternative identity!`).\n**(3) Virtue / Integrity (`Gardiner`):** Even leaving aside legal complaints, wanton intergenerational vandalism violates foundational virtues of parental/civilizational care.',
          layer4_dialecticalObjections:
            'Ultra-strict person-affecting theorists bite bullets arguing non-identity genuinely cancels individual reparations claims across centuries (`shifting action strictly onto current citizens`). Ethicists respond that **human rights owed universally to future populations (`regardless of exact DNA identity`)** dissolve the puzzle smoothly.',
          layer5_expertFrontierAndTrap:
            '**Exam Precision Trap (`Non-Identity`):** NEVER describe the Non-Identity Problem simply as `"we don’t know future people’s names"` (`epistemic anonymity`)! It is specifically a **metaphysical identity contingency**: major planetary policies **causally determine *WHICH unique people* are even conceived**, breaking crude counterfactual *"worse off than if we hadn’t polluted"* comparisons!',
          primarySource: 'Stephen M. Gardiner (2004), Ethics 114(3): 580–595; Hayward (2012)',
          recallAnchor: '**Non-Identity Puzzle:** Policy alters timing of births (`who gets conceived!`), defeating naive individual counterfactual harm tests → Solved via **Future Human Rights / Thresholds** & Impersonal Welfare.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Stephen Gardiner’s Perfect Moral Storm Diagnosis of Climate Inaction',
          proponent: 'Stephen M. Gardiner (2004)',
          sourceWork: '"Ethics and Global Climate Change," Ethics 114(3): 555–600',
          premises: [
            'P1 (Global Storm): Carbon disperses globally across fragmented sovereign nations, locking rational states inside a spatial collective-action **Prisoner’s Dilemma** (`encouraging freeloading`).',
            'P2 (Intergenerational Storm): Because greenhouse warming lags centuries while current voters keep immediate fossil gains, each living generation faces severe asymmetry (**Tyranny of the Contemporary** — unborn posterity holds zero voting or retaliatory leverage!).',
            'P3 (Theoretical Storm & Moral Corruption): Inadequate discounting tools, **Parfit’s Non-Identity Puzzle**, and uncertainty weaken resolve, breeding self-deceptive pseudo-moral rationalizations (**Moral Corruption**).',
          ],
          bridgeRule:
            'Where fragmented global bargaining, unilateral temporal domination over powerless unborn futures, and conceptual gaps converge, weak voluntary appeals fail systematically.',
          conclusion:
            'Therefore, climate change creates a **Perfect Moral Storm** requiring robust constitutional/intergenerational safeguards, clear moral accountability, and relentless anti-corruption vigilance.',
          classicObjection:
            'Clean-tech optimists argue tumbling solar/wind costs dissolve both spatial and temporal Prisoner’s Dilemmas automatically without deeper institutional moral reform.',
          counterReply:
            'Gardiner notes vast legacy fossil systems, non-electricity emissions, and irreversible locked adaptation harms mean ethical burden-sharing and intergenerational justice remain urgent even alongside cheap renewables.',
        },
        {
          id: 'u1_a2',
          title: 'Tim Hayward’s Carbon Equity Argument Separating Subsistence from Luxury Emissions',
          proponent: 'Tim Hayward (2012)',
          sourceWork: '"Climate Change and Ethics," Nature Climate Change 2: 843–848',
          premises: [
            'P1 (Human-Rights Baseline): Severe global heating violates fundamental human rights to life, bodily health, and basic subsistence (`disproportionately striking low-emitting vulnerable populations`).',
            'P2 (Finite Ecological Space): Limiting catastrophic planetary temperature forces a strict finite global **carbon budget** (`shrinking zero-sum emissions headroom`).',
            'P3 (Normative Asymmetry): Basic **Subsistence Emissions** (`cooking, rural clinics, developmental basics`) protect core human dignity, whereas high per-capita **Luxury Emissions** reflect discretionary excess.',
          ],
          bridgeRule:
            'In distributing a scarce survival resource, safeguarding fundamental human subsistence rights holds strict moral priority over protecting affluent discretionary luxuries.',
          conclusion:
            'Therefore, fair climate policy must reject flat uniform reduction percentages, shielding Southern **subsistence** space while imposing rapid cuts and **Polluter/Beneficiary-Pays** finance on wealthy emitters.',
          classicObjection:
            'Critics argue early historical emitters acted under excusable pre-1990 scientific ignorance and cannot face retroactive guilt.',
          counterReply:
            'Hayward highlights both post-1990 *knowing excess* and the **Beneficiary/Ability-to-Pay** principles (`living rich populations retain enormous compound industrial wealth forged via uncompensated emissions`).',
        },
      ],
      technicalLexicon: [
        {
          term: 'Subsistence vs. Luxury Emissions',
          tradition: 'Climate Equity & Human Rights (Tim Hayward 2012; Henry Shue)',
          literalMeaning: 'Carbon needed for basic survival dignity versus discretionary affluent excess.',
          technicalMeaning: 'Distinguishes protected survival/poverty-alleviation emissions (`cooking, rural clinics`) from expendable high-footprint luxury consumption inside scarce global carbon budgets.',
          contrastTerm: 'Flat Uniform Percentage Emissions Cuts',
          sourceAnchor: 'Tim Hayward (2012), Nature Climate Change 2: 843–848',
        },
        {
          term: 'Tyranny of the Contemporary',
          tradition: 'Intergenerational Climate Ethics (Stephen M. Gardiner 2004)',
          literalMeaning: 'Absolute structural powerlessness of unborn future generations.',
          technicalMeaning: 'Each living generation enjoys full power to reap immediate energy gains while passing centuries of irreversible climate chaos onto defenseless unborn generations who hold zero vote, voice, or retaliation.',
          contrastTerm: 'Reciprocal Spatial Trade Bargaining',
          sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 555–600',
        },
        {
          term: 'Moral Corruption (Gardiner)',
          tradition: 'Climate Moral Psychology (Gardiner 2004/2006)',
          literalMeaning: 'Corrupting ethical discourse itself into deceptive excuses for evasion.',
          technicalMeaning: 'Subtle tendency across the Perfect Moral Storm to disguise selfish buck-passing (`complacency, fake doubt, sham concern for poor solely to halt decarbonization`) as principled moral reasoning.',
          contrastTerm: 'Candid Moral Accountability',
          sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 570–596',
        },
        {
          term: 'Non-Identity Problem (Derek Parfit)',
          tradition: 'Population & Future-Generations Ethics (Gardiner 2004)',
          literalMeaning: 'Policies reshape *which* unique individuals exist in the future.',
          technicalMeaning: 'Because major policy shifts alter timing of births (`conceiving wholly different genetic persons`), high-carbon choices break naive individual `"worse off than non-existence"` harm tests—requiring **Threshold Rights / Impersonal ethics**.',
          contrastTerm: 'Counterfactual Same-Person Harm Test',
          sourceAnchor: 'Gardiner (2004), pp. 580–595',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: CLIMATE JUSTICE AND SDG 13
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Climate Justice and SDG 13',
      whatThisUnitCovers:
        'Tests applied political action, governance bottlenecks, and planetary geoengineering ethics through **Dale Jamieson (2015)** (*"Two Cheers for Climate Justice"*), **Jens Marquardt & Miranda Schreurs (2024)** (*"Governing the Climate Crisis: Three Challenges for SDG 13"*), **Dale Jamieson (1996)** (*"Ethics and Intentional Climate Change"*), and **Pankaj Jain (2019)** (*"Climate Engineering From Hindu–Jain Perspectives"*).',
      simpleIntro:
        'Everyone agrees we need climate justice, yet nations sharply disagree on what justice actually requires—cutting emissions equally, paying climate reparations, or building cleaner tech fast? Even more controversial: what if warming gets so severe that scientists propose cooling Earth artificially by spraying reflective particles into the upper sky? This unit moves from theory into action under UN Sustainable Development Goal 13. We examine why global climate promises often stall, weigh the risks of intentionally engineering the planet’s climate, and bring Hindu and Jain insights on non-harm and restraint into the conversation.',
      readingGuides: [
        {
          citation: 'Jamieson, D. (2015). Two Cheers for Climate Justice.',
          simpleTakeaway:
            'Jamieson cheers for putting fairness at the center of climate policy, yet adds a realistic warning: classic courtroom ideas of justice—finding one clear villain and one victim—struggle when billions of ordinary people contribute tiny amounts of carbon. Alongside justice, we need greener political institutions and everyday virtues like humility and care.',
          deepInsight:
            'Jamieson exposes how paradigm models of retributive and corrective justice—designed for localized, intentional harms between identifiable agents—falter on diffuse, cumulative climate harms. He argues for a pragmatic synthesis pairing global distributive norms and structural governance reform with cultivated green virtues.',
        },
        {
          citation: 'Marquardt, J., & Schreurs, M. (2024). Governing the Climate Crisis: Three Challenges for SDG 13.',
          simpleTakeaway:
            'Passing a global goal like UN SDG 13 sounds inspiring on paper, yet turning promises into clean power grids hits three stubborn roadblocks: short-term national politics, clash of priorities with rapid economic growth, and uneven resources between countries. Understanding these traps helps design realistic climate action.',
          deepInsight:
            'Marquardt and Schreurs analyze institutional implementation gaps in SDG 13 across multilevel climate governance. They highlight polycentric coordination failures, entrenched fossil-fuel infrastructure lock-in, and persistent tensions between North–South equity demands and fragmented, non-binding national pledges.',
        },
        {
          citation: 'Jamieson, D. (1996). Ethics and Intentional Climate Change.',
          simpleTakeaway:
            'Suppose engineers could cool the planet quickly by mimicking a volcanic eruption with sky-dimming aerosols. Sounds tempting—until you ask who controls the global thermostat! Jamieson warns that intentional climate engineering could trigger droughts elsewhere, create moral laziness about cutting emissions, and leave us worse off if stopped abruptly.',
          deepInsight:
            'In a foundational critique of solar radiation management, Jamieson argues that intentional climate engineering fails ethical scrutiny due to deep systemic uncertainty, undemocratic unilateral governance risks, and moral hazard—weakening mitigation resolve while turning Earth’s atmospheric commons into an irreversible experiment.',
        },
        {
          citation: 'Jain, P. (2019). Climate Engineering From Hindu–Jain Perspectives & Unit 1 Exercises Header.',
          simpleTakeaway:
            'Jain asks how Hindu and Jain traditions—which revere nature as alive and practice ahimsa (non-harm) and aparigraha (non-greed)—view schemes to engineer Earth’s sky. Rather than rushing into risky technological fixes, these traditions urge humility, simpler living, and stopping harm at the source. Classroom workshops then put Unit 1’s ideas into group projects.',
          deepInsight:
            'Jain brings Dharmic ethics—karma, cosmic interdependence, ahimsa, and Jain anekāntavāda (epistemic humility)—into dialogue with modern geoengineering. He contends that manipulative planetary interventions risk deepening ecological violence compared with demand-side restraint, simpler living, and conscientious dharmic stewardship.',
        },
        {
          citation: 'Unit 1 Activity 1: Group Project on Sustainability, Biodiversity or Greenhouse Effect.',
          simpleTakeaway:
            'Working in teams with digital tools, you investigate real local issues like biodiversity loss or urban heat islands, turning abstract climate numbers into concrete stories you can explain clearly.',
          deepInsight:
            'Collaborative inquiry grounds ethical reflection in empirical ecological systems, counteracting abstract moral paralysis with place-based analysis.',
        },
        {
          citation: 'Unit 1 Activity 2: Group Presentations.',
          simpleTakeaway:
            'Each team shares its findings with the class, practicing how to communicate complex climate facts and moral trade-offs plainly without losing accuracy.',
          deepInsight:
            'Peer presentation cultivates civic deliberation and tests whether ethical claims survive public scrutiny and diverse perspectives.',
        },
        {
          citation: 'Unit 1 Activity 3: Expert Lecture.',
          simpleTakeaway:
            'Hearing from a practitioner or scientist connects classroom ethics directly to fieldwork, policy hurdles, and real-world climate research.',
          deepInsight:
            'Interdisciplinary dialogue bridges normative philosophical theory with active atmospheric, ecological, or policy expertise.',
        },
        {
          citation: 'Unit 1 Activity 4: Film on Climate Change.',
          simpleTakeaway:
            'Watching a documentary brings real human faces, flooded homes, and disappearing forests into the room—reminding us that climate ethics is about lived lives, not abstract puzzles.',
          deepInsight:
            'Narrative cinema bypasses psychological distancing, counteracting what Gardiner calls theoretical insulation from tangible ecological suffering.',
        },
        {
          citation: 'Unit 1 Activity 5: Group Discussion on Lecture and Film.',
          simpleTakeaway:
            'Right after the talk and film, you unpack what hit hardest, spot where scientific facts meet moral choices, and hear classmates’ varied reactions.',
          deepInsight:
            'Guided discussion converts emotional resonance into reasoned ethical inquiry, testing individual intuitions against collective argument.',
        },
        {
          citation: 'Unit 1 Activity 6: Debating Misinformation, Avoidance & Emotional Toll.',
          simpleTakeaway:
            'Why do people deny obvious warming or shut down from climate anxiety? Debating misinformation and emotional burnout helps you recognize denial tactics while staying hopeful and resilient.',
          deepInsight:
            'Examining epistemic denial and eco-anxiety directly operationalizes Gardiner’s concept of moral corruption and Jamieson’s call for psychological resilience.',
        },
        {
          citation: 'Unit 2 Activity 1: Expert Lecture.',
          simpleTakeaway:
            'A specialist session on climate justice and SDG 13 shows how international treaties, city plans, and grassroots campaigns actually negotiate fairness.',
          deepInsight:
            'Grounded policy analysis connects abstract distributive principles to concrete governance bottlenecks in SDG 13 implementation.',
        },
        {
          citation: 'Unit 2 Activity 2: Short Film and Written Review.',
          simpleTakeaway:
            'After watching a focused short film on climate impacts, writing a brief review sharpens your ability to judge arguments, evidence, and ethical framing cleanly.',
          deepInsight:
            'Critical film reviewing trains evaluative synthesis—dissecting implicit justice frameworks in public climate media.',
        },
        {
          citation: 'Unit 2 Activity 3: Group Presentation on Social Impact.',
          simpleTakeaway:
            'Teams trace how heatwaves, crop failures, and floods hit farmworkers, women, and low-income neighborhoods hardest—making climate inequality visible close to home.',
          deepInsight:
            'Mapping intersectional vulnerability links climate impacts to structural socio-economic inequality rather than treating harm as uniform.',
        },
        {
          citation: 'Unit 2 Activity 4: Project on Environmental Justice / SDG 13.',
          simpleTakeaway:
            'You design a focused mini-project tackling one concrete justice challenge under SDG 13, weighing fair solutions for all stakeholders involved.',
          deepInsight:
            'Applied policy design integrates Hayward’s rights baseline with Marquardt and Schreurs’s institutional realism.',
        },
        {
          citation: 'Unit 2 Activity 5: Telling Stories About the Climate Crisis.',
          simpleTakeaway:
            'Sharing personal or community stories shows how changing seasons and weather touch ordinary lives, building empathy where dry statistics often fail.',
          deepInsight:
            'Storytelling activates moral imagination across temporal and spatial distance, countering abstract collective-action apathy.',
        },
        {
          citation: 'Unit 2 Activity 6: Reading Popular Climate Literature.',
          simpleTakeaway:
            'Reading short essays or fiction about climate change reveals how writers help everyday readers picture future worlds and moral dilemmas vividly.',
          deepInsight:
            'Literary engagement bridges conceptual ethics and cultural imagination, illuminating lived human–ecological entanglements.',
        },
        {
          citation: 'Unit 2 Activity 7: Debate on Climate Education & Awareness.',
          simpleTakeaway:
            'You debate why simple fact-sheets rarely change behavior and brainstorm honest, creative ways to spark real climate awareness on campus and beyond.',
          deepInsight:
            'Evaluating pedagogical and communication strategies probes the gap between cognitive awareness and collective behavioral transformation.',
        },
        {
          citation: 'Unit 2 Activity 8: Awareness Drive / Field Trip.',
          simpleTakeaway:
            'Stepping outside the classroom—whether visiting a local watershed, waste plant, or running a campus drive—grounds big theories in tangible neighborhood action.',
          deepInsight:
            'Experiential fieldwork translates abstract civic responsibility into situated ecological praxis.',
        },
        {
          citation: 'Unit 2 Activity 9: Student-Organized Solutions & Activism Workshop.',
          simpleTakeaway:
            'In the capstone workshop, students take the lead—designing practical, fair campus or community initiatives that turn ethical understanding into real momentum.',
          deepInsight:
            'Student-led deliberative action synthesizes normative ethics, governance literacy, and civic agency into constructive climate engagement.',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Dale Jamieson (2015): "Two Cheers for Climate Justice" & Beyond Paradigm Harms',
          tier: 'Basic',
          layer1_whatIsIt:
            'In *"Two Cheers for Climate Justice"* (*Social Research* 82(3), 2015, pp. 791–809), philosopher **Dale Jamieson** asks a bracingly honest pragmatic question: *Why hasn’t moral outrage over **"Climate Justice"** produced transformative global climate treaties?* Giving Climate Justice **two enthusiastic cheers** (`applauding its spotlight on unequal North–South exposure, poverty equity, and rights!`), Jamieson withholds a **third cheer** because **climate disruption shatters our inherited "Paradigm Moral Harm" (`Jack intentionally stealing Jill’s bicycle right now!`)**—meaning narrow backward-looking legal blame/punishment narratives frequently stall rather than spark pragmatic global transformation!',
          layer2_whyItMattersAndAnalogy:
            'Look closely at **Jamieson’s famous Paradigm Harm (`Jack & Jill`)**: *"Jack deliberately walks over, snaps Jill’s bicycle lock cleanly, and rides away!"* Look how clear moral responsibility sits: **One identifiable villain (`Jack`), one intentional act (`snapped lock`), one clear present victim (`Jill`)**! Now compare **climate change**: you drove safely to take an exam (`burning 2 liters fuel`), joining billions of dispersed historical acts (`many dead ancestors, unaware farmers, commuters`) whose swirling atmospheric molecules indirectly nudge a lethal monsoon 80 years hence onto unidentifiable children! **Trying purely to force chaotic diffuse systems into angry criminal "Jack vs. Jill" blame lawsuits fails to unlock cooperative emission solutions!**',
          layer3_deepMechanism:
            'Trace **Jamieson’s (`2015, pp. 791–809`) balanced argument**:\n**(1) Why Climate Justice Earns TWO Cheers:** Exposes glaring injustice cleanly (`wealthiest emitters contributed ~70%+ historical carbon while low-income coastal/tropical communities suffer catastrophic flooding first`) and anchors adaptation/loss-and-damage solidarity.\n**(2) Why Jamieson Withholds the THIRD Cheer (`Four Cracks in Rigid Judicial Blame`):**\n  - *Breakdown of Jack-and-Jill Paradigm Harm:* Climate harms lack crisp singular intentional villainy, linear direct proximity, and narrow timeframe.\n  - *Political Backfire in Sovereignty Politics:* Framing climate talks exclusively as punitive criminal restitution hardens wealthy electorates inside defensive denial rather than shared innovation!\n  - *Need for Forward-Looking Pragmatism & Green Virtues:* Shifting focus toward **institutional transformation, green virtue ethics (`humility, mindfulness, restraint`), carbon pricing, and practical adaptation cooperation** delivers better outcomes for victims than endless legalistic blame trials!',
          layer4_dialecticalObjections:
            'Global South justice scholars (`Sunita Narain / Simon Caney / Hayward`) push back fiercely on Jamieson’s third-cheer caution: *"Wait—softening historical blame precisely when developing nations face crushing adaptation bills risks letting rich industrial polluters wipe the slate clean scot-free (`exonerating colonialism and carbon theft`!)!"* **Jamieson** acknowledges historical inequity explicitly (`hence **Two Cheers**, not zero!`) while warning pragmatists **never confuse moral righteousness inside academic journals with politically effective emission-cutting treaties**.',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Trap (`"Two Cheers"` Meaning):** NEVER summarize **Dale Jamieson (2015)** as rejecting Climate Justice or ignoring North–South unfairness! **"Two Cheers"** explicitly affirms **substantive equity (`protecting vulnerable Global South communities`)**, reserving critique *strictly* for over-relying on **backward-looking individual blame/criminal-retribution framing (`Jack vs. Jill`)** when forward-looking collective innovation/virtues work faster!',
          primarySource: 'Dale Jamieson (2015), "Two Cheers for Climate Justice," Social Research 82(3): 791–809',
          recallAnchor: '**Jamieson (2015):** **Two Cheers ✅** (`highlights Global South fairness & power disparity`); **No 3rd Cheer** (`climate breaks "Jack-steals-Jill’s-bike" intentional harm → blend equity with forward-looking pragmatism & green virtues!`).',
        },
        {
          id: 'u2_c2',
          name: 'Marquardt & Schreurs (2024): Governing the Climate Crisis — Three Challenges for SDG 13',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'In *"Governing the Climate Crisis: Three Challenges for SDG 13"* (2024, pp. 21–46), political scientists **Jens Marquardt and Miranda Schreurs** examine **UN Sustainable Development Goal 13 (`"Take urgent action to combat climate change and its impacts"`)**—revealing why even universal diplomatic applause (`the 2015 Paris Agreement & Agenda 2030`) stalls inside **three entrenched global governance challenges**: **(1) The Ambition & Sovereign-Fragmentation Gap**, **(2) Tension Between Climate Action (`SDG 13`) and Socio-Economic Development Goals (`No Poverty SDG 1 / Clean Energy SDG 7`)**, and **(3) Multi-Level Coordination & Political Contestation**!',
          layer2_whyItMattersAndAnalogy:
            'Think of how **SDG 13** reads on bright UN posters: *every nation voluntarily pledges clean targets (`Nationally Determined Contributions / NDCs`)!* Now peek backstage inside real ministries (`Marquardt & Schreurs 2024`): **(1)** Because treaties remain **voluntary non-binding promises (`zero binding penalties`)**, summed national pledges still head toward dangerous ~2.5°C+ warming (`Challenge 1: Ambition–Implementation Gap`)! **(2)** When climate finance falls short, poor states ask furiously *"How can SDG 13 force us to shut coal electricity right away when millions still lack hospital power (`SDG 1 & 7`)?!"* (`Challenge 2: Development Equity Friction`). **(3)** Powerful fossil lobbies, city mayors, national courts, and youth movements pull climate governance in clashing directions (`Challenge 3: Multi-Level Coordination`)!',
          layer3_deepMechanism:
            'Master **all three governance barriers (`Marquardt & Schreurs 2024, pp. 21–46`)**:\n  1. **Sovereign Fragmentation & Ambition–Implementation Deficit:** Paris shifted from top-down Kyoto binding caps toward bottom-up voluntary **NDCs** (`boosting universal sign-on yet weakening compliance enforcement`—echoing **Gardiner’s Global Storm**!).\n  2. **Navigating Trade-Offs Across SDGs (`Just Transition`):** **SDG 13** never operates in a vacuum: aggressive carbon restrictions without massive **Northern climate finance (`Loss & Damage, Green Climate Fund`)** and green tech transfer can squeeze livelihoods (`violating Hayward’s subsistence emissions`), requiring **co-beneficial "Just Transitions"** harmonizing mitigation with poverty alleviation!\n  3. **Polycentric Multi-Level Contestation (`Beyond Pure State Diplomacy`):** Effective governance transcends lonely nation-state diplomats by integrating **subnational cities, citizen litigation, transnational NGOs, financial regulation, and democratic participation**—turning SDG 13 from toothless poster slogans into binding accountability.',
          layer4_dialecticalObjections:
            'Realpolitik critics ask whether multiplying governance layers (*polycentric cities + NGOs + UN targets*) simply blurs responsibility further (`let national capitals point fingers downward while delaying federal coal phase-outs!`). **Marquardt & Schreurs** emphasize polycentric city and youth court mobilization *pressures* national sovereignty from below—complementing rather than replacing enforceable national and international commitments.',
          layer5_expertFrontierAndTrap:
            '**Reading Precision (`SDG 13 — Marquardt & Schreurs 2024`):** Notice their signature insight tying Agenda 2030 together: **SDG 13 (`Climate`) explicitly notes UNFCCC primacy AND collides sharply with SDG 1/7/8 (`Poverty/Growth`) unless paired with *Just Transition finance and polycentric accountability*** (`avoiding "green austerity" hitting Global South workers!`).',
          primarySource: 'Jens Marquardt & Miranda Schreurs (2024), "Governing the Climate Crisis: Three Challenges for SDG 13," Bristol UP, pp. 21–46',
          recallAnchor: '**Marquardt & Schreurs (2024):** **3 SDG 13 Challenges:** **1.** *Voluntary NDC Ambition–Compliance Gap*; **2.** *Equity friction with Poverty/Energy SDGs (`Just Transition`)*; **3.** *Polycentric Multi-Level Coordination*.',
        },
        {
          id: 'u2_c3',
          name: 'Dale Jamieson (1996): Ethics of Intentional Climate Change (`Geoengineering` Hazards)',
          tier: 'Intermediate',
          layer1_whatIsIt:
            'Decades before Silicon Valley hype revived stratospheric sulfate spraying (**Solar Radiation Management / `SRM`**), **Dale Jamieson (1996)** (*"Ethics and Intentional Climate Change"*, *Climatic Change* 33: 323–336) pioneered **Geoengineering Ethics**, distinguishing *unintended* accidental carbon warming from **Intentional Climate Engineering**—warning fiercely against treating planetary aerosol injections as an easy rescue pill across **four acute moral perils**: **Scientific Uncertainty/Regional Harm**, **Governance Monopoly**, **Moral Hazard (`Mitigation Laziness`)**, and **Anthropocentric Hubris**!',
          layer2_whyItMattersAndAnalogy:
            'Imagine humanity’s fever keeps spiking (`greenhouse blanket thickening`) because patients refuse to kick toxic smoking (`fossil fuel phase-out`). Suddenly an ambitious technician yells: *"Why change diets?! Shoot giant reflective **sulfate mirror particles into the upper stratosphere (`Pinatubo volcano imitation`)** to bounce sunlight back into space!"* Wait a second (`Jamieson 1996`): *(1)* **Who picks the global thermostat setting?!** Cooling averages might abruptly stall the **Indian Summer Monsoon**, starving a billion Asian farmers while cooling Europe pleasantly! *(2)* Worse yet: **Termination Shock**! Stratospheric mirrors only mask CO₂ without removing a single molecule—so if war or budget collapse ever pauses spraying for two years, **decades of pent-up heat slam Earth almost overnight!** *(3)* Worst of all: promising cheap `"tech band-aids"` hands coal/oil lobbies an irresistible excuse to quit cutting emissions altogether (**Moral Hazard**)!',
          layer3_deepMechanism:
            'Master **Jamieson’s (`1996, Climatic Change 33`) four decisive ethical objections**:\n**(1) Epistemic Ignorance & Unpredictable Regional Redistribution (`Winners vs. Losers`):** Deliberate engineering converts natural weather disasters into **intentional political injury**—if aerosols disrupt the South Asian monsoon, who pays reparations?\n**(2) Undemocratic "Rogue Actor" Governance Crisis:** Unlike global decarbonization (`requiring all states`), single wealthy billionaires or superpowers could deploy cheap stratospheric balloons *unilaterally* (`lacking global democratic consent`!).\n**(3) The *Moral Hazard* (`Gardiner 2010` "Arming the Future" echo):** Believing geoengineering rescues us reduces urgent political willpower to slash real carbon emissions cleanly (`leaving ocean acidification raging unhindered too!` — sulfur blocks sunlight yet NEVER stops oceans turning acidic!).\n**(4) Violation of Respect / Hubris:** Replaces humility inside complex Earth systems with total instrumental planetary manipulation.',
          layer4_dialecticalObjections:
            'Emergency *"Lesser Evil"* proponents (`like Nobel chemist Paul Crutzen or Keith`) argue cautiously: *if catastrophic West Antarctic collapse or fatal 50°C tropical heatwaves hit mid-century despite slow mitigation, shouldn’t humanity carefully research bounded emergency `SRM` solely as a temporary emergency tourniquet rather than ruling out life-saving research blindly?!* **Jamieson (1996)** refuses rigid dismissal of *transparent, democratically governed climate research* (`yet demands locking mitigation FIRST so geoengineering never substitutes for fossil decarbonization!`).',
          layer5_expertFrontierAndTrap:
            '**Science–Ethics Trap (`Geoengineering & Oceans`):** Remember **Solar Radiation Management (`SRM` aerosol spraying)** fails on **BOTH** **Termination Shock (`sudden warming rebound if stopped`)** AND **Ocean Acidification (`reflecting sunlight cools heat *without removing dissolved oceanic CO₂ carbonic acid* that dissolves coral reefs/shellfish!`)**!',
          primarySource: 'Dale Jamieson (1996), "Ethics and Intentional Climate Change," Climatic Change 33: 323–336; Gardiner (2010, Suggested)',
          recallAnchor: '**Jamieson (1996):** Geoengineering (`SRM`) threatens **Unilateral Rogue Control**, **Regional Monsoon Disruption**, **Moral Hazard (`cuts mitigation drive`)**, **Termination Shock**, & unchecked **Ocean Acidification**.',
        },
        {
          id: 'u2_c4',
          name: 'Pankaj Jain (2019): Climate Engineering From Hindu–Jain Perspectives & SBC 4 Cross-Synthesis',
          tier: 'Expert',
          layer1_whatIsIt:
            'In *"Climate Engineering From Hindu–Jain Perspectives"* (*Zygon* 54(4), 2019, pp. 826–836), scholar **Pankaj Jain** puts contemporary planetary **Geoengineering (`SRM` / Intentional Climate Manipulation)** directly into critical conversation with classical **Hindu and Jain dharma frameworks** (`Ahiṃsā, Aparigraha, Karma, Vedic Bhūmi sanctity, and Bishnoi / sacred-grove traditions`): arguing that *trying to engineer planetary skies mechanically while leaving unlimited consumer greed (`parigraha`) untouched* deepens ecological violence (**hiṃsā**), yet probing carefully whether emergency compassion (**karuṇā / lokasaṃgraha**) permits bounded protective action without arrogant hubris!',
          layer2_whyItMattersAndAnalogy:
            'Compare two contrasting philosophical instincts toward **Earth-engineering (`Pankaj Jain 2019`)**: Imagine someone repeatedly overeating poison sugar daily (`industrial greed / *parigraha*`) and then inventing an invasive experimental blood-radiation machine (`stratospheric sulfur`) specifically to keep gorging without changing habits! From a **Jain *Ahiṃsā–Aparigraha*** lens (`remembering subtle life forms permeating air, water, and stratosphere, and banning greedy over-hoarding!`) and **Hindu *Bhūmi–Ṛta*** cosmic humility, hijacking atmospheric cycles solely to subsidize modern fossil-fuel appetite commits **twofold violence (`hiṃsā` against living ecosystems + spiritual arrogance)**! Only deep internal restraint (**Aparigraha** + *Vasudhaiva Kuṭumbakam*) cures climate ruin at its psychological–karmic root!',
          layer3_deepMechanism:
            'Master **Pankaj Jain’s (`2019, Zygon 54(4): 826–836`) four Dharmic benchmarks on Geoengineering**:\n**(1) *Aparigraha* (`Non-Hoarding / Voluntary Simplicity`):** Directly challenges **Geoengineering’s Moral Hazard (`Jamieson 1996`)**—any technical shield protecting excess material hoarding (**parigraha**) treats climate crisis strictly externally while perpetuating root greed.\n**(2) *Ahiṃsā* & Living *Bhūmi* (`No Violation of Earth’s Vital Spots`):** Echoing *Bhūmi-Sūkta* (`"let me not pierce Thy vital organs"`) and Jain care across **five elemental life-bodies (`earth, water, fire, air, plants`)**, reckless global chemical alteration risks immense unforeseen harm (*hiṃsā*) on Asian monsoons and non-human organisms.\n**(3) *Karma* & Ecological Humility:** Reminds modern technologists (`echoing Gardiner’s Moral Storm`) that manipulating intertwined cosmic systems generates inescapable moral karmic blowback (`Termination Shock, monsoon loss`) across generations.\n**(4) Nuanced Emergency *Karuṇā* Check:** At the same time, Jain notes Hindu–Jain traditions prize pragmatic compassionate protection of vulnerable suffering life (**Lokasaṃgraha / Karuṇā**)—meaning **if** emergency intervention ever stood cleanly governed without feeding luxury greed (`pure emergency famine shield vs. fossil cover-up`), strict **non-violent precaution** rather than dogmatic blind taboo applies carefully!',
          layer4_dialecticalObjections:
            'Secular policy pragmatists question whether **Jain *Aparigraha* (`voluntary lifestyle asceticism`)** can possibly convince 8 billion modern industrial citizens fast enough before 2°C coral/glacier tipping points snap! **Pankaj Jain (2019)** harmonizes cleanly with **Tim Hayward (`Unit 1`)** and **Marquardt & Schreurs (`SDG 13`)**: traditional dharmic simplicity doesn’t ask starving households to stay poor (`Hayward’s Subsistence emissions`); rather, it dismantles affluent consumer greed while energizing decentralized grassroots ecological guardianship (`Bishnoi, Chipko, solar equity`) ahead of reckless planetary sky-tampering!',
          layer5_expertFrontierAndTrap:
            '**Capstone Integration Trap (`Pankaj Jain 2019`):** NEVER paint **Pankaj Jain** as an anti-scientific mystic rejecting all modern solar/clean tech! His Hindu–Jain ethical laser targets specifically **Hubristic *Geoengineering (`SRM`)* acting as greedy excuse (`Parigraha`) to avoid *Aparigraha* and fossil phase-out**, pairing seamlessly with **Jamieson (1996)** and **Gardiner (2004/2010)**!',
          primarySource: 'Pankaj Jain (2019), "Climate Engineering From Hindu–Jain Perspectives," Zygon 54(4): 826–836',
          recallAnchor: '**Pankaj Jain (2019):** **Hindu–Jain critique of Geoengineering** applies **Aparigraha** (`curb greed, not just cover skies`), **Ahiṃsā** (`monsoon/biosphere harm`), & **Bhūmi humility** alongside Jamieson (1996) & SDG 13.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Dale Jamieson’s Argument Behind "Two Cheers for Climate Justice"',
          proponent: 'Dale Jamieson (2015)',
          sourceWork: '"Two Cheers for Climate Justice," Social Research 82(3): 791–809',
          premises: [
            'P1 (Equity Validity — Two Cheers): Climate impacts fall heavily upon low-emitting impoverished regions while wealthy industrialized economies hold disproportionate historic cumulative emissions and adaptation capacity (`justifying North–South equity support`).',
            'P2 (Collapse of Paradigm Harm): Traditional moral blame relies cleanly on proximate individual villainy (`"Jack intentionally steals Jill’s bicycle"`), whereas climate damages emerge through complex, spatially/temporally dispersed collective routines spanning dead ancestors and unconscious daily habits.',
            'P3 (Strategic Backfire Hazard): Over-relying exclusively on angry backward-looking punitive litigation hardens wealthy-state electoral resistance without generating urgent decarbonization compliance.',
          ],
          bridgeRule:
            'Whenever an ethical vocabulary preserves vital distributive fairness yet struggles politically/conceptually on individual intentional causation, supplementing equity with forward-looking pragmatism and green virtues yields stronger real-world protection.',
          conclusion:
            'Therefore, climate ethics should offer **Two Cheers** to Climate Justice (`honoring Global South equity & vulnerability`) while expanding action toward **institutional decarbonization, democratic resilience, and green virtues** rather than strictly backward-looking punitive blame.',
          classicObjection:
            'Global South justice theorists worry downplaying historical blame lets rich polluters escape binding loss-and-damage financial restitution.',
          counterReply:
            'Jamieson clarifies **Two Cheers** strongly backs binding wealthy finance (`via progressive ability-to-pay + forward mitigation treaties`), warning solely against *naive expectation* that shaming alone unlocks treaties.',
        },
        {
          id: 'u2_a2',
          title: 'Convergent Case Against Unchecked Stratospheric Geoengineering (`Jamieson 1996` & `Pankaj Jain 2019`)',
          proponent: 'Dale Jamieson (1996) & Pankaj Jain (2019)',
          sourceWork: 'Climatic Change 33 (1996); Zygon 54(4) (2019), pp. 826–836',
          premises: [
            'P1 (Technical & Distributive Hazard — Jamieson 1996): Injecting global reflective sulfate aerosols (`SRM`) threatens regional monsoon failure (`harming Asian crops while cooling elsewhere`), creates **Termination Shock** if spraying pauses, leaves **Ocean Acidification** untouched, and empowers **unilateral rogue actors**.',
            'P2 (Moral Hazard — Jamieson / Gardiner): Promising cheap climate masking drains political resolve to retire fossil fuels cleanly.',
            'P3 (Dharmic Root Analysis — Pankaj Jain 2019): From Hindu–Jain **Aparigraha** (`non-greed`), **Ahiṃsā** (`non-injury`), and Vedic **Bhūmi** humility, violently re-engineering planetary skies to protect unchecked luxury hoarding treats symptoms while entrenching ecological violence (*hiṃsā*).',
          ],
          bridgeRule:
            'Interventions imposing non-consensual systemic hazards across vulnerable billions while discouraging root elimination of fossil greed fail secular, governance, and Dharmic ethical scrutiny alike.',
          conclusion:
            'Therefore, intentional **Stratospheric Geoengineering (`SRM`)** cannot substitute for rapid equitable decarbonization (`SDG 13`) and **Aparigraha**-guided ecological restraint (`remitted solely to strictly transparent precautionary limits`).',
          classicObjection:
            'Emergency triage defenders argue that if runaway tipping points hit vulnerable tropics fatally, temporary cooling shields might save millions of lives while mitigation catches up (`"Lesser Evil"`).',
          counterReply:
            'Both Jamieson and Jain concede emergency crisis humility (`non-dogmatic scrutiny`), yet insist *moral hazard guarantees*—demanding aggressive fossil phase-outs and global democratic veto treaties **before** engineering skies.',
        },
      ],
      technicalLexicon: [
        {
          term: 'Paradigm Moral Harm (`Jack & Jill`) vs. Climate Causation',
          tradition: 'Climate Philosophy & Blame Ethics (Dale Jamieson 2015)',
          literalMeaning: 'Clear intentional personal theft versus diffuse collective systemic harm.',
          technicalMeaning: 'Shows why standard individual blame (`one actor breaking one bike intentionally`) struggles on climate change (`billions of dispersed small emissions harming distant unborn populations`), prompting **Two Cheers** pragmatism.',
          contrastTerm: 'Backward-Looking Criminal Liability Only',
          sourceAnchor: 'Dale Jamieson (2015), Social Research 82(3): 791–809',
        },
        {
          term: 'UN SDG 13 Three Governance Challenges',
          tradition: 'Global Climate Politics (Marquardt & Schreurs 2024)',
          literalMeaning: 'Ambition gap, socio-economic trade-offs, and polycentric coordination.',
          technicalMeaning: 'Diagnostic summary of SDG 13 hurdles: *(1)* weak voluntary NDC enforcement, *(2)* friction between fossil cuts and poverty/energy access (`Just Transition`), and *(3)* multi-level coordination beyond state summits.',
          contrastTerm: 'Frictionless UN Resolution Compliance',
          sourceAnchor: 'Marquardt & Schreurs (2024), pp. 21–46',
        },
        {
          term: 'Geoengineering Moral Hazard & Termination Shock',
          tradition: 'Ethics of Climate Engineering (Dale Jamieson 1996 / Gardiner 2010)',
          literalMeaning: 'Technological Band-Aid discouraging emission cuts + abrupt warming rebound risk.',
          technicalMeaning: 'Belief in cheap aerosol masking (`SRM`) tempts politicians to delay cutting fossil CO₂ (**Moral Hazard**); halting spraying abruptly releases decades of masked CO₂ heat violently (**Termination Shock**).',
          contrastTerm: 'Genuine Carbon Decarbonization (`Mitigation`)',
          sourceAnchor: 'Dale Jamieson (1996), Climatic Change 33: 323–336',
        },
        {
          term: 'Hindu–Jain Dharma & Climate Engineering (`Aparigraha / Ahiṃsā`)',
          tradition: 'Cross-Cultural Comparative Climate Ethics (Pankaj Jain 2019)',
          literalMeaning: 'Non-hoarding restraint and non-violence applied to planetary manipulation.',
          technicalMeaning: 'Evaluates atmospheric tinkering via `Aparigraha` (`curbing luxury greed`), `Ahiṃsā` (`avoiding reckless disruption of monsoons/elemental life`), and `Bhūmi` sacred reverence over imperial hubris.',
          contrastTerm: 'Techno-Dominionist Sky Manipulation',
          sourceAnchor: 'Pankaj Jain (2019), Zygon 54(4): 826–836',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // --- UNIT 1 (Targets: 0, 1, 2, 3, 0, 1, 2, 3) ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Tim Hayward (2012): Subsistence vs. Luxury Emissions',
        sourceAnchor: 'Tim Hayward (2012), Nature Climate Change 2: 843–848',
        stem: 'Why does **Tim Hayward (2012)** insist climate equity must sharply separate **Subsistence Emissions** from **Luxury Emissions** inside shared global **carbon budgets**?',
        options: [
          'Because emissions sustaining basic **human rights (`cooking, healthcare, poverty relief`)** deserve ethical protection ahead of discretionary affluent **luxury consumption** (`rejecting unfair flat percentage cuts`).',
          'Because luxury carbon molecules warm Earth strictly faster physically than identical village cooking CO₂ molecules.',
          'Because poor villages are forbidden from burning any energy ever under environmental ethics.',
          'Because affluent wealthy countries contribute zero per-capita carbon globally.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Text-book **Tim Hayward (2012)** & **Henry Shue**: atmospheric chemistry treats every CO₂ molecule identically (`disproving option 1!`), yet **morality** differentiates sharply between emissions protecting **basic human-rights survival (`Subsistence`)** vs. unnecessary **discretionary consumption (`Luxury`)**—shielding Global South developmental dignity!',
        teachingTakeaway:
          '**Hayward (2012):** CO₂ physics is blind; **Climate Ethics** prioritizes protected **Subsistence Rights** ahead of cuts on **Luxury Excess**!',
        distractorAnalysis: {
          1: {
            trapName: 'Physics–Ethics Mix-Up',
            whyTempting:
              'Guesses molecular difference.',
            refutation:
              'Molecule-for-molecule, all CO₂ traps equal heat—the distinction is **strictly normative human-rights justice**!',
          },
          2: {
            trapName: 'Green Austerity Flip',
            whyTempting:
              'Reverses Hayward’s Global South protection completely.',
            refutation:
              'Hayward fiercely *defends* poor populations’ essential energy space!',
          },
          3: {
            trapName: 'Factual Inversion',
            whyTempting:
              'Contradicts global per-capita data.',
            refutation:
              'Rich industrial states generate hugely higher cumulative and per-capita footprints.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Stephen M. Gardiner (2004): Three Elements of the Perfect Moral Storm',
        sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 555–600',
        stem: 'Which **three converging asymmetries** define **Stephen M. Gardiner’s (2004) "Perfect Moral Storm"** paralyzing global climate action?',
        options: [
          'Purely low solar radiation, cold Arctic winds, and volcanic ash clouds.',
          '**(1) The Global Storm** (`spatial dispersion & fragmented nation Prisoner’s Dilemma`), **(2) The Intergenerational Storm** (`temporal buck-passing / Tyranny of the Contemporary`), and **(3) The Theoretical Storm** (`weak discounting, Non-Identity, and institutional uncertainty`)—breeding **Moral Corruption**.',
          'Lack of atmospheric thermometers, absence of wind sensors, and non-existence of oceans.',
          'Excess global generosity, identical international currencies, and unanimous climate compliance.',
        ],
        correctIndex: 1,
        correctExplanation:
          'Verbatim mastery of **Gardiner (2004)**! Notice why calling climate a `"Perfect Moral Storm"` hits so forcefully: *each* storm alone (`spatial collective action`, *or* `unborn intergenerational asymmetry`, *or* `theoretical paradoxes`) hampers policy; **colliding simultaneously**, they amplify temptation into **Moral Corruption**!',
        teachingTakeaway:
          '**Perfect Moral Storm:** `Global (Spatial)` + `Intergenerational (Temporal)` + `Theoretical (Conceptual)` ⇒ **Moral Corruption** risk!',
        distractorAnalysis: {
          0: {
            trapName: 'Meteorological Literalism',
            whyTempting:
              'Reads "storm" purely as physical hail/clouds!',
            refutation:
              'Gardiner uses **"Moral Storm"** strictly as an analytical metaphor for *three colliding ethical challenges*!',
          },
          2: {
            trapName: 'Scientific Ignorance Myth',
            whyTempting:
              'Pretends atmospheric science is missing.',
            refutation:
              'Gardiner proves science already screams loudly—*moral & institutional architecture* fails!',
          },
          3: {
            trapName: 'Utopian Denial',
            whyTempting:
              'Fantasy world.',
            refutation:
              'Literally opposite of Gardiner’s fragmented state diagnosis.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Gardiner (2004): Why Intergenerational Asymmetry Beats Even the Global Storm',
        sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 562–575',
        stem: 'Why does **Stephen M. Gardiner (2004)** judge the **Intergenerational Storm (`Tyranny of the Contemporary`)** structurally *even harder* to break than the **Global Spatial Storm**?',
        options: [
          'Because fossil fuel factories physically vanish automatically after 10 years.',
          'Because distant nations live on separate planets completely disconnected from world trade.',
          'Because contemporaneous states (`Global Storm`) inhabit shared time capable of trade sanctions, mutual fear, and reciprocal treaties, whereas **unborn future generations (`Intergenerational Storm`) possess zero voting power, economic leverage, or retaliation against the living!**',
          'Because future children automatically prefer burning toxic coal deserts over stable harvests.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Signature insight in **Gardiner (2004)**! In spatial politics, injured neighbors (`or trade blocs`) can push back cleanly via tariffs, alliances, and sanctions. In **iterated intergenerational time**, **Generation `G1` passes carbon onto powerless `G2, G3, G4...` with zero reciprocal threat**—generating an acute asymmetric **Tyranny of the Contemporary**!',
        teachingTakeaway:
          '**Temporal Asymmetry:** Living nations bargain bilaterally; **Unborn posterity can NEVER sanction or bribe us (`100% asymmetric dominance`)**!',
        distractorAnalysis: {
          0: {
            trapName: 'Short-Residence Error',
            whyTempting:
              'Forgets CO₂ atmospheric persistence.',
            refutation:
              'CO₂ remains altering planetary heat across **centuries to millennia**!',
          },
          1: {
            trapName: 'Isolation Fallacy',
            whyTempting:
              'Hyperbole.',
            refutation:
              'Present nations actively interact via trade and diplomacy.',
          },
          3: {
            trapName: 'Preference Absurdity',
            whyTempting:
              'Nonsensical.',
            refutation:
              'Future survival requires hospitable climate stability.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Gardiner (2004): Defining "Moral Corruption"',
        sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 570–596',
        stem: 'In **Stephen M. Gardiner’s (2004)** usage, what specifically constitutes **Moral Corruption** inside climate debates?',
        options: [
          'Physical erosion of coral reefs caused exclusively by rising ocean pH levels.',
          'Future generations sending angry protest letters backward across history.',
          'Simply openly admitting *"Yes, I love my SUV more than grandchildren drowning!"*',
          'The subtle distortion of our **own ethical language and judgment** (`selective attention, fake doubt, sham slogans claiming to protect poor elderly citizens solely to dodge decarbonization without actually aiding the poor`) **disguising intergenerational selfishness behind righteous-sounding excuses**.',
        ],
        correctIndex: 3,
        correctExplanation:
          'Razor-sharp reading (`Gardiner 2004/2006`)! Openly bragging *"Let grandkids drown"* is brutal bluntness, NOT corruption of moral logic. **Moral Corruption** hijacks **ethics itself**—turning selective worry (`"carbon laws might hurt working families!"` from politicians who refuse welfare support anyway) into sophisticated smokescreens enabling guilt-free procrastination!',
        teachingTakeaway:
          '**Gardiner’s Moral Corruption:** Disguising **generational selfishness** behind polished, fake-righteous **moral excuses** (`corrupting ethics itself`).',
        distractorAnalysis: {
          0: {
            trapName: 'Chemistry Confusion',
            whyTempting:
              'Confuses ocean coral erosion with moral philosophy.',
            refutation:
              'Coral erosion is physical ocean acidification—Moral Corruption is *cognitive/moral self-deception*!',
          },
          1: {
            trapName: 'Time-Travel Absurdity',
            whyTempting:
              'Obviously impossible.',
            refutation:
              'Unborn populations hold zero retroactive voice.',
          },
          2: {
            trapName: 'Bluntness vs. Corruption',
            whyTempting:
              'Confuses naked malice with corrupt rationalization.',
            refutation:
              'Moral Corruption works **deceptively**, wrapping self-interest inside fake noble moral robes!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Critique of High Pure Time Discount Rates (`Gardiner 2004`)',
        sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 570–585',
        stem: 'Why do climate ethicists (`Gardiner 2004; Hayward 2012`) challenge applying steep **pure time preference discount rates (`e.g. 5–6% annually`)** cleanly onto multi-century catastrophic climate damages?',
        options: [
          'Because compound exponential discounting shrinks **trillion-dollar catastrophes 200 years away down near trivial pocket change today**—arbitrarily downgrading future human rights solely by birth-date while assuming endless future wealth growth despite climate collapse.',
          'Because compound percentage math only works properly on bank car loans below 5 years.',
          'Because future humans automatically evolve immunity against 50°C wet-bulb heatwaves.',
          'Because economic models never factor monetary numbers anywhere inside climate treaties.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Exponential discounting (`1 / (1+r)^t`) fits short-term capital allocation nicely, **yet crashes ethically across centuries**: valuing a child born in 2180 at tiny fractions (`<0.01%`) of a living commuter’s life simply via temporal distance (`pure time-bias`) violates basic human-rights impartiality (`especially when climate shocks shrink rather than expand future GDP!`).',
        teachingTakeaway:
          '**Discounting Trap:** Exponential `5%` discounting wipes out **22nd-century survival** mechanically—ignoring non-substitutable **Future Rights**!',
        distractorAnalysis: {
          1: {
            trapName: 'Math Limit Error',
            whyTempting:
              'Confuses algebra with ethics.',
            refutation:
              'The compound formula works identically over 200 years—which is *precisely why* it erases future lives disastrously!',
          },
          2: {
            trapName: 'Biological Fantasy',
            whyTempting:
              'Absurd.',
            refutation:
              'Wet-bulb thermodynamics kill unprotected human physiology directly.',
          },
          3: {
            trapName: 'Economic Erasure',
            whyTempting:
              'Opposite reality.',
            refutation:
              'Integrated Assessment Models (`IAMs like Nordhaus DICE`) drive vast global climate debates via discount rates.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Derek Parfit’s Non-Identity Puzzle inside Gardiner (2004)',
        sourceAnchor: 'Stephen M. Gardiner (2004), pp. 580–595',
        stem: 'How does **Derek Parfit’s Non-Identity Problem (`discussed in Gardiner 2004`)** challenge simplistic **"harming specific future individuals"** complaints against high-carbon energy policies?',
        options: [
          'It argues burning fossil fuels immediately freezes human birth rates down to zero worldwide.',
          'Because switching drastically between coal vs. solar **alters work schedules, migrations, and the exact timing of human conceptions**, leaving *entirely different future people born in 2150* (`so individuals born in a hot polluted world wouldn’t exist at all under the clean path!`)—forcing ethics beyond single-person counterfactual harm onto **Threshold Rights / Impersonal Principles**.',
          'It proves unborn generations have zero physical organs and feel zero physical pain.',
          'It proves current citizens cannot possibly imagine alternative renewable technologies.',
        ],
        correctIndex: 1,
        correctExplanation:
          'Exact **Parfit Non-Identity insight (`Gardiner 2004`)**: if Person-X wouldn’t have been conceived *except* in the dirty-coal timeline (`still holding a marginally livable life`), narrow person-affecting comparison (`"Am I worse off than had you passed the clean law?"`) turns paradoxical! **Human Rights baselines (`Hayward/Caney`)** & **Impersonal Principles** resolve it smoothly: **bringing future people into avoidable ecological misery remains wrong regardless of identity shifts!**',
        teachingTakeaway:
          '**Non-Identity Metaphysics:** Policy flips **WHO** gets born; solve via **Human Rights Thresholds** (`every person deserves safe biosphere`) rather than narrow identity counterfactuals!',
        distractorAnalysis: {
          0: {
            trapName: 'Demographic Invention',
            whyTempting:
              'False claim.',
            refutation:
              'Population grows in *both* branches—it is **genetic identity** of individuals that shifts!',
          },
          2: {
            trapName: 'Sensory Denial',
            whyTempting:
              'Absurd.',
            refutation:
              'Future bodies suffer severe heat and storms acutely.',
          },
          3: {
            trapName: 'Imagination Distractor',
            whyTempting:
              'Unrelated.',
            refutation:
              'The puzzle is **metaphysical identity dependency**, not lack of engineering blueprints.',
          },
        },
      },
      {
        id: 'u1_q7',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Polluter-Pays vs. Excusable Ignorance (`Hayward / Caney`)',
        sourceAnchor: 'Tim Hayward (2012); Simon Caney (2005, Suggested)',
        stem: 'When rich industrial nations reject historical climate responsibility by claiming *"Our 1880s coal-factory ancestors didn’t know greenhouse physics (`Excusable Ignorance`),"* how do climate ethicists (`Hayward 2012; Caney 2005`) answer effectively?',
        options: [
          'By asserting 1880s factory owners possessed modern NASA satellites secretly.',
          'By completely banning poor developing countries from installing hospital solar panels.',
          'By pointing to **(a) post-1990 *knowing* massive emissions** (`long after clear IPCC warning!`), alongside **(b) the *Beneficiary Pays* & *Ability-to-Pay* principles** (`affluent citizens inherit vast industrial wealth generated via uncompensated atmospheric dumping`).',
          'By excusing all carbon polluters permanently from any adaptation funding whatsoever.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Ironclad **Hayward/Caney** synthesis! Even if strict pre-1990 ignorance softens personal Victorian blame, **over half of all industrial greenhouse gases were emitted *since* 1990 (`zero ignorance excuse!`)**, AND **Beneficiary/Ability-to-Pay** principles prevent wealthy heirs from pocketing uncompensated fossil infrastructure profits while passing flood bills onto destitute deltas!',
        teachingTakeaway:
          '**Beyond 1880s Ignorance:** `>50% CO₂ emitted post-1990` + **`Beneficiary-Pays` + `Ability-to-Pay`** anchors wealthy climate finance obligations!',
        distractorAnalysis: {
          0: {
            trapName: 'Anachronistic Absurdity',
            whyTempting:
              'Joke.',
            refutation:
              'Ethicists grant pre-industrial ignorance while defeating the excuse decisively post-1990!',
          },
          1: {
            trapName: 'Absurd Reversal',
            whyTempting:
              'Opposite equity.',
            refutation:
              'Rich climate finance specifically *funds* Southern solar adaptation.',
          },
          3: {
            trapName: 'Capitulation Error',
            whyTempting:
              'Accepts wealthy dodge.',
            refutation:
              'Excusable-ignorance evasion collapses immediately once Beneficiary/Ability principles apply.',
          },
        },
      },
      {
        id: 'u1_q8',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Complete Synthesis: Hayward (2012) & Gardiner (2004)',
        sourceAnchor: 'Tim Hayward (2012); Stephen M. Gardiner (2004)',
        stem: 'Evaluate three authoritative propositions from **Unit 1 (*Introduction to Theory*)**:\n(I) **Tim Hayward (2012)** shows global climate policy inherently raises **distributive equity and human-rights obligations** (`separating subsistence from luxury emissions`), never merely neutral atmospheric engineering.\n(II) In **Gardiner’s (2004)** Perfect Moral Storm, *all* nations face identical stakes symmetrically (`small submerged islands hold exact same carbon leverage and emissions share as fossil superpowers`).\n(III) **Moral Corruption (`Gardiner`)** operates subtly by reshaping seemingly reasonable ethical arguments into self-serving delaying excuses.\nWhich statements are valid?',
        options: [
          '(I) only',
          '(II) only',
          '(I), (II), and (III)',
          '(I) and (III) only',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (III) accurately capture **Hayward (2012)** and **Gardiner (2004)**! Notice Statement (II)’s huge error: **power and vulnerability are wildly *asymmetrical*** across the Global Storm (`rich high emitters hold massive leverage while impoverished island/delta states absorb first lethal floods with almost zero cumulative carbon footprint!`).',
        teachingTakeaway:
          '**Storm Asymmetry Guard:** Nations do **NOT** share equal emissions or equal climate harm—extreme **Power vs. Vulnerability Asymmetry** defines climate injustice!',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Corruption Concept',
            whyTempting:
              'Focused solely on Hayward.',
            refutation:
              '(III) states Gardiner’s signature Moral Corruption diagnosis verbatim.',
          },
          1: {
            trapName: 'Symmetry Illusion in (II)',
            whyTempting:
              'Confused "Everyone lives under one sky" with equal power/blame.',
            refutation:
              'Submerged small-island states hold zero equal leverage with top fossil economies!',
          },
          2: {
            trapName: 'Included False Symmetry in (II)',
            whyTempting:
              'Didn’t spot the parenthetical exaggeration.',
            refutation:
              'Always audit parenthetical explanations carefully—(II) is factually and ethically false!',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Dale Jamieson (2015): "Two Cheers for Climate Justice"',
        sourceAnchor: 'Dale Jamieson (2015), Social Research 82(3): 791–809',
        stem: 'Why does **Dale Jamieson (2015)** award **"Two Cheers" (`rather than Three`)** to the dominant **Climate Justice** movement?',
        options: [
          'Because Jamieson asserts impoverished Global South floods hold zero unfair moral significance.',
          'Because while Climate Justice rightly spotlights **structural global inequality and vulnerability (`earning Two Cheers`)**, its heavy reliance on **"Jack-steals-Jill’s-bicycle" intentional personal blame** breaks down conceptually across diffuse multi-century emissions (`requiring pragmatic action & green virtues`).',
          'Because Jamieson argues only criminal prison lawsuits against individual commuters will stabilize global warming.',
          'Because solar geoengineering already completely solved global climate instability cleanly.',
        ],
        correctIndex: 1,
        correctExplanation:
          'Text-book precision on **Jamieson (2015, pp. 791–809)**: **Two Cheers ✅** honors its crucial anti-imperial equity focus (`protecting vulnerable Global South victims`); halting at **Two Cheers** reflects **Jamieson’s pragmatic warning**: trying to stretch `"Jack intentionally breaks Jill’s lock"` courtroom blame across unconscious billions of diffuse historical actions triggers defensive political stalls instead of mobilizing bold forward-looking mitigation and **green virtue habits**!',
        teachingTakeaway:
          '**Two Cheers Split:** Affirm **Climate Equity** ✅, yet look **beyond backward legalistic Jack-and-Jill blame** toward pragmatic green transition + virtues!',
        distractorAnalysis: {
          0: {
            trapName: 'Equity Denial Misreading',
            whyTempting:
              'Reads withholding a 3rd cheer as hostility toward justice.',
            refutation:
              'Two cheers explicitly endorse Global South vulnerability concerns!',
          },
          2: {
            trapName: 'Exact Opposite Prescription',
            whyTempting:
              'Flips Jamieson upside-down.',
            refutation:
              'Individual criminal-blame fixation is *precisely* what Jamieson warns fails!',
          },
          3: {
            trapName: 'Geoengineering Fantasy',
            whyTempting:
              'Contradicts Jamieson (1996) too.',
            refutation:
              'Jamieson himself pioneered deep ethical skepticism against careless geoengineering!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Marquardt & Schreurs (2024): Three Challenges Facing UN SDG 13',
        sourceAnchor: 'Jens Marquardt & Miranda Schreurs (2024), pp. 21–46',
        stem: 'According to **Marquardt & Schreurs (2024)**, which **three structural governance challenges** directly undermine effective implementation of **UN Sustainable Development Goal 13 (`Climate Action`)**?',
        options: [
          'Complete lack of international climate diplomats, zero clean energy inventions globally, and no municipal cities.',
          'Excessive coercive UN world police enforcing 100% fossil elimination globally overnight.',
          '**(1) Sovereign Ambition–Compliance Gap (`weak voluntary Paris NDCs`)**, **(2) Equity friction trading off climate cuts against poverty/energy SDGs (`demanding a Just Transition`)**, and **(3) Multi-level Polycentric Coordination & political contestation**.',
          'Over-funding of rural Southern adaptation clinics exhausting Northern fossil budgets.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Verbatim synthesis of **Marquardt & Schreurs (`2024, pp. 21–46`)**: **SDG 13** suffers not from diplomatic silence, **but** from *(1)* non-binding voluntary sovereign NDC gaps, *(2)* unresolved equity tensions linking climate urgency (`SDG 13`) with poverty/electricity access (`SDGs 1 & 7` — needing fair Northern finance), and *(3)* coordination across national states, cities, courts, and social movements!',
        teachingTakeaway:
          '**SDG 13 Triad (`Marquardt & Schreurs`):** `Voluntary NDC Deficit` + `Just-Transition SDG Trade-Offs` + `Polycentric Contestation`.',
        distractorAnalysis: {
          0: {
            trapName: 'Total Vacuum Myth',
            whyTempting:
              'Ignores UNFCCC/Paris.',
            refutation:
              'Massive UN diplomacy exists (`UNFCCC / Agenda 2030`)—the problem is *ambition & coordination gaps*!',
          },
          1: {
            trapName: 'World-Government Fiction',
            whyTempting:
              'Opposite problem.',
            refutation:
              'Paris operates specifically on **bottom-up voluntary NDCs** lacking coercive world police!',
          },
          3: {
            trapName: 'Finance Inversion',
            whyTempting:
              'Contradicts chronic climate-finance shortfalls.',
            refutation:
              'Wealthy nations repeatedly fall *far short* of promised Southern adaptation transfers!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Dale Jamieson (1996): Geoengineering Ethical Perils & Ocean Acidification',
        sourceAnchor: 'Dale Jamieson (1996), Climatic Change 33: 323–336',
        stem: 'What **physical and ethical failures** explain why **Dale Jamieson (1996)** warns against treating **Stratospheric Aerosol Geoengineering (`SRM` reflecting sunlight)** as an adequate substitute for cutting CO₂ emissions (`SDG 13` mitigation)?',
        options: [
          'It immediately turns planetary night skies bright green indefinitely.',
          'It stops agricultural photosynthesis permanently within twenty-four hours globally.',
          'It instantly eliminates all dissolved carbon dioxide cleanly inside deep oceans.',
          'It threatens **unequal regional disasters (`monsoon collapse`)**, empowers **unilateral rogue actors**, creates **Moral Hazard (`weakening drive to cut fossils`)**, risks catastrophic **Termination Shock** if paused, and leaves **Ocean Acidification** raging untouched!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Complete mastery of **Geoengineering Ethics (`Jamieson 1996`; `Gardiner 2010`)**: bouncing away sunlight (`SRM`) merely paints over heat symptoms! It fails to remove a single molecule of CO₂ (**Ocean Acidification keeps dissolving coral reefs**), disrupts monsoons unevenly (`creating intense geopolitical blame`), risks sudden heat-rebound catastrophe if funding/war halts spraying (**Termination Shock**), and feeds **Moral Hazard**!',
        teachingTakeaway:
          '**Geoengineering Check (`SRM`):** `Masks heat` ≠ `Removes CO₂`! Risks **Monsoon failure**, **Rogue action**, **Moral Hazard**, **Termination Shock**, and **Acid Oceans**.',
        distractorAnalysis: {
          0: {
            trapName: 'Sci-Fi Color Fantasy',
            whyTempting:
              'Random fabrication.',
            refutation:
              'Sulfate haze subtly whitens blue daylight (`no green night skies`).',
          },
          1: {
            trapName: 'Exaggerated Apocalypse',
            whyTempting:
              'Overstates plant freeze.',
            refutation:
              'True hazards track monsoon shift, moral hazard, and termination shock rather than instant 24h plant death.',
          },
          2: {
            trapName: 'Carbon-Removal Conflation',
            whyTempting:
              'Confuses `SRM` sunlight reflection with Carbon Dioxide Removal (`CDR`).',
            refutation:
              '**Crucial physics check:** Stratospheric `SRM` leaves dissolved oceanic carbonic acid (`Ocean Acidification`) untouched!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Pankaj Jain (2019): Climate Engineering From Hindu–Jain Perspectives',
        sourceAnchor: 'Pankaj Jain (2019), Zygon 54(4): 826–836',
        stem: 'How does **Pankaj Jain (2019)** deploy traditional **Hindu and Jain ethical principles (`Aparigraha`, `Ahiṃsā`, `Bhūmi sanctity`)** to evaluate modern planetary **Climate Engineering (`Geoengineering`)**?',
        options: [
          'He argues sky manipulation preserving unchecked **consumer greed (*parigraha*)** violates ***Aparigraha* (`voluntary restraint`), *Ahiṃsā* (`risking monsoons & subtle life forms`), and Vedic humility toward sacred *Bhūmi***—calling first for ethical self-restraint before reckless planetary tampering (`while carefully weighing emergency Lokasaṃgraha/karuṇā duties`).',
          'He writes that Jain non-violence mandates pumping toxic sulfuric acids urgently to protect billionaire luxury yachts.',
          'He declares *Atharvaveda’s Bhūmi-Sūkta* commands humanity to treat Earth purely as dead inert clockwork.',
          'He rejects solar conservation completely as incompatible with ancient Indian dharma.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Accurate nuanced synthesis of **Pankaj Jain (2019, pp. 826–836)**: uniting **Jain *Ahiṃsā / Aparigraha*** with **Hindu *Bhūmi / Lokasaṃgraha***, Jain diagnoses high-tech planetary climate-hacking as a **karmic extension of unchecked *Parigraha* (`hoarding greed`)** risking grave **Hiṃsā** against Asian rainfall & living worlds—though recognizing **compassionate emergency triage (*karuṇā*)** must never devolve into luxury cover-ups!',
        teachingTakeaway:
          '**Pankaj Jain (2019):** **Aparigraha** (`curb greed`) + **Ahiṃsā** (`non-injury to monsoons/elemental life`) + **Bhūmi reverence** reject reckless **Geoengineering cover-ups**.',
        distractorAnalysis: {
          1: {
            trapName: 'Parigraha Inversion',
            whyTempting:
              'Complete mockery.',
            refutation:
              'Jainism explicitly targets unchecked greed (`parigraha`) as fundamental spiritual violence!',
          },
          2: {
            trapName: 'Cartesian Flip',
            whyTempting:
              'Projects European dualism onto *Bhūmi-Sūkta*.',
            refutation:
              '*Atharvaveda XII.1* reveres Earth passionately as sacred nurturing Mother (`"pierce not Thy vital spots!"`).',
          },
          3: {
            trapName: 'Anti-Renewable Error',
            whyTempting:
              'Conflates criticizing `SRM` aerosol hacking with solar energy.',
            refutation:
              'Clean solar transition embodies **Ahiṃsā** directly (`distinct from high-risk stratospheric SRM tampering`)!',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Moral Hazard in Climate Policy (`Jamieson 1996` / `Gardiner 2010`)',
        sourceAnchor: 'Dale Jamieson (1996), Climatic Change 33: 323–336; Gardiner (2010)',
        stem: 'Why do climate ethicists label promising easy future **Solar Geoengineering (`SRM`)** a dangerous **"Moral Hazard"** inside current political negotiations?',
        options: [
          'Because atmospheric technicians require multi-million-dollar liability insurance.',
          'Because clean solar mirrors automatically generate toxic fossil petroleum inside oceans.',
          'Because believing an illusory cheap `"Plan B sky-mirror"` exists tempts reluctant politicians and fossil corporations to **slacken urgent real-world decarbonization (`mitigation`) today—locking Earth deeper into dangerous atmospheric carbon!**',
          'Because Moral Hazard ensures 100% of governments eliminate all oil production immediately.',
        ],
        correctIndex: 2,
        correctExplanation:
          'Exact economic–ethical term (`Jamieson 1996; Gardiner 2010`): just as reckless drivers drive faster knowing invincible airbags exist, believing an easy **"Geoengineering rescue button"** awaits makes fossil-dependent voters delay painful coal/oil phase-outs—making catastrophic dependence vastly worse later (**Moral Hazard**)!',
        teachingTakeaway:
          '**Geoengineering Moral Hazard:** `"Don’t worry—we’ll spray mirrors later!"` kills immediate urgency to quit fossil carbon today!',
        distractorAnalysis: {
          0: {
            trapName: 'Insurance Literalism',
            whyTempting:
              'Knows term came from insurance economics.',
            refutation:
              'In climate ethics, "Moral Hazard" specifically refers to **weakened mitigation incentives**, not broker contracts.',
          },
          1: {
            trapName: 'Chemistry Fiction',
            whyTempting:
              'Nonsensical.',
            refutation:
              'Geoengineering does not synthesize petroleum physically.',
          },
          3: {
            trapName: 'Opposite Effect',
            whyTempting:
              'Inverts term meaning completely.',
            refutation:
              'Moral Hazard **delays** decarbonization rather than accelerating it!',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Climate Action (SDG 13) vs. Poverty Eradication (SDG 1/7) (`Marquardt & Schreurs 2024`)',
        sourceAnchor: 'Marquardt & Schreurs (2024), pp. 21–46',
        stem: '**Assertion (A):** In **Marquardt & Schreurs’s (2024)** governance analysis, achieving **UN SDG 13 (`Climate Action`)** requires addressing equity trade-offs seamlessly with poverty and energy goals (`SDG 1 & 7`) through a funded **Just Transition**.\n**Reason (R):** Forcing low-income populations or developing regions to abandon affordable power without massive **Northern climate finance (`adaptation, green tech transfer, loss & damage`)** produces justified resistance and undermines **Tim Hayward’s** distinction between *subsistence* and *luxury* emissions.',
        options: [
          'Both (A) and (R) are true, yet (R) undermines international equity completely.',
          '(A) is false because SDG 13 orders canceling all poverty reduction programs permanently.',
          'Both (A) and (R) are false.',
          'Both (A) and (R) are true, and (R) unites **SDG 13 governance** seamlessly with **Hayward’s (2012) Subsistence Rights**!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Cleanest cross-unit integration uniting **Unit 1 (`Hayward 2012`)** directly onto **Unit 2 (`Marquardt & Schreurs 2024`)**: decarbonizing humanity cannot succeed via cruel **"green austerity"** hitting poor energy access! Only financed **Just Transitions** marrying Northern technology/finance with Southern human-rights uplift harmonize SDG 13 with SDG 1 and SDG 7!',
        teachingTakeaway:
          '**Just Transition Equation (`SDG 13 + Hayward`):** Cut **Luxury Carbon** rapidly + Fund **Clean Subsistence Access** ⇒ Fair durable global decarbonization!',
        distractorAnalysis: {
          0: {
            trapName: 'Conclusion Polarity Flip',
            whyTempting:
              'Misread (R).',
            refutation:
              '(R) explicitly grounds equity and Just Transition directly inside (A)!',
          },
          1: {
            trapName: 'SDG Contradiction Myth',
            whyTempting:
              'Invents UN conflict.',
            refutation:
              'Agenda 2030 treats all 17 SDGs as indivisible mutually reinforcing commitments!',
          },
          2: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Ignores textbook findings.',
            refutation:
              'Verified directly across `Marquardt & Schreurs (2024)` and `Hayward (2012)`.',
          },
        },
      },
      {
        id: 'u2_q7',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Dale Jamieson (2015): Alternative Beyond Pure Punitive Blame',
        sourceAnchor: 'Dale Jamieson (2015), Social Research 82(3): 791–809',
        stem: 'Once **Dale Jamieson (2015)** critiques relying purely on backward-looking **Jack-and-Jill criminal blame**, which constructive orientations does he highlight (`alongside global fairness`) to drive real climate breakthroughs?',
        options: [
          'Embracing **forward-looking pragmatic solutions (`carbon pricing, energy R&D, democratic resilience`) paired with non-manipulative "Green Virtues" (`humility, mindfulness, restraint, cooperative respect for nature`)**.',
          'Doing literally zero mitigation while waiting passively for asteroids.',
          'Installing compulsory billionaire private geoengineering domes exclusively for elites.',
          'Abolishing every environmental treaty worldwide immediately.',
        ],
        correctIndex: 0,
        correctExplanation:
          'Jamieson (`2015`, building on *Reason in a Dark Time*): since complex diffuse global heating defeats tidy individual legal blame trials, progress multiplies by pairing **practical policy reforms (`clean infrastructure, adaptation aid`)** with cultivating **green character virtues (`humility, temperance, mindfulness — echoing Pankaj Jain’s Aparigraha!`)**!',
        teachingTakeaway:
          '**Jamieson’s Constructive Move:** Combine **Global South Equity (`Two Cheers`)** + **Forward Pragmatic Policy** + **Green Virtues (`Humility, Restraint`)**!',
        distractorAnalysis: {
          1: {
            trapName: 'Fatalist Quit Caricature',
            whyTempting:
              'Mistakes strategic critique of blame for climate apathy.',
            refutation:
              'Jamieson is fiercely engaged clinically in halting runaway heating!',
          },
          2: {
            trapName: 'Dystopian Fantasy',
            whyTempting:
              'Invented.',
            refutation:
              'Opposed cleanly by Jamieson’s egalitarian critique of unilateral control (`1996`).',
          },
          3: {
            trapName: 'Anti-Treaty Trap',
            whyTempting:
              'Exaggerated skepticism.',
            refutation:
              'He urges *smarter, politically effective* international agreements beyond moral posturing.',
          },
        },
      },
      {
        id: 'u2_q8',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full SBC 4 Synthesis: Moral Storm, Justice, SDG 13 & Geoengineering',
        sourceAnchor: 'Full SBC 4 (Hayward, Gardiner, Jamieson 1996/2015, Marquardt & Schreurs 2024, Pankaj Jain 2019)',
        stem: 'Audit three cross-unit principles integrating **SBC 4 (*Applying Ethics to Climate Change*)**:\n(I) **Stephen Gardiner’s (2004)** **Intergenerational Storm** (`where present actions trigger centuries-long consequences`) reappears sharply in **Geoengineering (`Jamieson 1996` / `Gardiner 2010`)** as **Termination Shock** (`forcing future children into endless aerosol dependency or sudden fatal rebound heat`).\n(II) **Pankaj Jain’s (2019)** **Hindu–Jain *Aparigraha* (`non-hoarding`)** directly reinforces **Tim Hayward’s (2012)** critique of affluent **Luxury Emissions** (`both demanding lifestyle restraint at the top while honoring basic earthly subsistence`).\n(III) **Stratospheric Aerosol `SRM`** removes oceanic carbonic acid instantaneously, curing **Ocean Acidification** faster than cutting CO₂.\nWhich statements are accurate?',
        options: [
          '(I) only',
          '(I) and (II) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) and (II) present razor-sharp synthesis connecting **Units 1 & 2** seamlessly (`Termination Shock = generational lock-in`; `Aparigraha ↔ cutting Luxury Emissions`). Statement (III) fails basic climate chemistry: **`SRM` only bounces solar sunlight away from space—it removes ZERO dissolved CO₂ from oceans, leaving Ocean Acidification raging untouched**!',
        teachingTakeaway:
          '**SBC 4 Master Guard:** `Termination Shock` traps unborn children (`Gardiner–Jamieson`); `Aparigraha` cuts affluent `Luxury` greed (`Jain–Hayward`); **`SRM` NEVER fixes Ocean Acidification**!',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Dharma–Hayward Link',
            whyTempting:
              'Caught Termination Shock link cleanly.',
            refutation:
              '(II) draws the vital bridge uniting Indian *Aparigraha* ethics with Western luxury/subsistence carbon equity.',
          },
          2: {
            trapName: 'Ocean Chemistry Error in (III)',
            whyTempting:
              'Assumed any cooling cure fixes oceans too.',
            refutation:
              '**Crucial physics check:** Coral reefs keep dissolving in carbonic acid under `SRM` because atmospheric CO₂ keeps rising!',
          },
          3: {
            trapName: 'Included False Physics Claim (III)',
            whyTempting:
              'Missed `(III)`’s chemistry blunder.',
            refutation:
              'Only **mitigation / carbon removal (`CDR`)** cures Ocean Acidification—never aerosol mirrors!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Theoretical Foundations — Hayward (2012) & Gardiner (2004)',
        instruction: 'Match each theoretical climate-ethics concept precisely with its diagnostic meaning.',
        columnAHeader: 'Concept / Diagnosis',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Subsistence vs. Luxury Emissions (Hayward 2012)',
            right: 'Shields carbon budgets needed for basic survival rights while aggressively cutting excess consumer luxuries',
            rationale: 'Rejects unfair uniform percentage cuts across radically unequal global footprints.',
          },
          {
            id: 'p2',
            left: 'Global Storm (Gardiner 2004)',
            right: 'Sovereign states caught in spatial Prisoner’s Dilemma over dispersed warming harms and weak compliance',
            rationale: 'Incentivizes national freeloading while poorer vulnerable deltas absorb disasters.',
          },
          {
            id: 'p3',
            left: 'Tyranny of the Contemporary (Intergenerational Storm)',
            right: 'Living generations seize immediate fossil perks while passing centuries of damage onto powerless unborn future',
            rationale: 'Harder than spatial politics because future people cannot sanction or bargain today.',
          },
          {
            id: 'p4',
            left: 'Moral Corruption (Gardiner)',
            right: 'Distorting moral language into noble-sounding fake excuses to disguise selfish emission delay',
            rationale: 'Turns selective worry or manufactured doubt into self-deceptive procrastination.',
          },
          {
            id: 'p5',
            left: 'Non-Identity Problem (Parfit via Gardiner)',
            right: 'Policy shifts alter which genetic individuals exist, pushing harm accountability onto threshold human rights',
            rationale: 'Solves paradoxical individual counterfactual complaints without weakening ecological duties.',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Climate Justice, SDG 13 & Geoengineering Debates',
        instruction: 'Match each Unit 2 debate term cleanly to Jamieson (1996/2015), Marquardt & Schreurs (2024), or Pankaj Jain (2019).',
        columnAHeader: 'Term / Debate Position',
        columnBHeader: 'Analytical Position',
        pairs: [
          {
            id: 'p1',
            left: 'Two Cheers for Climate Justice (Jamieson 2015)',
            right: 'Affirms Global South fairness while cautioning against stretching personal Jack-and-Jill blame endlessly',
            rationale: 'Pairs distributive equity with forward-looking policy pragmatism and green virtues.',
          },
          {
            id: 'p2',
            left: 'SDG 13 Governance Gap (Marquardt & Schreurs 2024)',
            right: 'Voluntary NDC pledges, Just-Transition tension with poverty goals, and multi-level coordination hurdles',
            rationale: 'Highlights why diplomatic UN consensus still stalls in binding delivery.',
          },
          {
            id: 'p3',
            left: 'Geoengineering Moral Hazard (Jamieson 1996)',
            right: 'Illusion of cheap reflective sky-mirrors weakens urgency to retire fossil fuels cleanly today',
            rationale: 'Leaves ocean acidification and long-term carbon buildup steadily worsening.',
          },
          {
            id: 'p4',
            left: 'Termination Shock & Monsoon Hazard',
            right: 'Risk of sudden catastrophic heat jump if spraying halts alongside uneven regional precipitation failures',
            rationale: 'Turns intentional climate engineering into unilateral geopolitical redistribution.',
          },
          {
            id: 'p5',
            left: 'Hindu–Jain Geoengineering Critique (Pankaj Jain 2019)',
            right: 'Applies Aparigraha non-greed, Ahiṃsā non-harm, and Bhūmi humility against hubristic sky-hacking',
            rationale: 'Insists curbing luxury hoarding at the root rather than masking emissions violently.',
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
          'Explain **Stephen M. Gardiner’s (2004)** diagnosis of climate change as a **"Perfect Moral Storm,"** clarifying why the **Intergenerational Storm (`Tyranny of the Contemporary`)** creates **Moral Corruption**.',
        keyTermsToInclude: [
          'Global Storm (spatial Prisoner’s Dilemma)',
          'Intergenerational Storm (Tyranny of the Contemporary)',
          'Theoretical Storm (Discounting & Non-Identity)',
          'Asymmetric temporal powerlessness',
          'Moral Corruption (disguised rationalizations)',
        ],
        answerOutline: [
          'Outline all **three storms**: *(1)* **Global** (`spatial sovereign freeriding`), *(2)* **Intergenerational** (`present profits vs. centuries of delayed carbon misery`), and *(3)* **Theoretical** (`steep discounting + Parfit’s Non-Identity Puzzle + deep uncertainty`).',
          'Explain **Tyranny of the Contemporary**: unlike contemporaneous trade partners, **unborn posterity has zero voice, vote, or sanctions**, giving every living generation structural temptation to buck-pass.',
          'Define **Moral Corruption**: rather than confess open cruelty, societies **distort ethical discourse (`selective doubt, sham excuses`)** so procrastination masquerades as virtue.',
        ],
        modelAnswer:
          'In *"Ethics and Global Climate Change"* (*Ethics* 114(3), 2004), **Stephen M. Gardiner** argues humanity stalls on carbon mitigation because three independent ethical obstacles collide simultaneously into a **"Perfect Moral Storm"**:\n\n1. **The Global Storm (`Spatial`):** Emissions disperse globally across fragmented sovereign nations—entangling countries inside a **Prisoner’s Dilemma** while affluent polluters dump floods onto vulnerable Southern deltas.\n2. **The Intergenerational Storm (`Temporal`):** Carbon persists across centuries, letting living populations pocket immediate fossil convenience while dumping terrible heating onto defenseless unborn generations (**Tyranny of the Contemporary**). Even worse than spatial diplomacy, **future children hold zero voting leverage, economic trade, or military sanction** to stop present buck-passing!\n3. **The Theoretical Storm (`Conceptual`):** Steep pure-time discounting shrinks future tragedies falsely toward zero, while **Parfit’s Non-Identity Puzzle** strains narrow individual-harm law.\n\nCrucially, Gardiner warns this overwhelming temptation breeds **Moral Corruption**: instead of cynically admitting indifference toward grandkids, societies unconsciously **warp moral vocabulary itself**—hiding self-indulgence behind pseudo-noble excuses (`manufactured scientific doubt` or sudden hollow concern for poor energy bills without funding fair alternatives).',
        examinerNote:
          'Ensure **all 3 Storms** appear clearly and highlight **why future generations hold zero retaliatory leverage (`unlike spatial states`)** + exact definition of **Moral Corruption**.',
        sourceAnchor: 'Stephen M. Gardiner (2004), Ethics 114(3): 555–600',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Tim Hayward’s (2012)** case for embedding climate policy within **Human Rights** and **Carbon Budget Equity**, explaining how separating **Subsistence vs. Luxury Emissions** answers objections around **Excusable Historical Ignorance**.',
        keyTermsToInclude: [
          'Human Rights baseline (life, health, subsistence)',
          'Ecological Space / Global Carbon Budget',
          'Subsistence vs. Luxury Emissions',
          'Polluter-Pays vs. Post-1990 Knowing Emissions',
          'Beneficiary-Pays & Ability-to-Pay remedies',
        ],
        answerOutline: [
          'Show why **Hayward (2012)** shifts climate out of flat utilitarian cost–benefit efficiency into **Human Rights (`preventing violations of life, health, subsistence`)**.',
          'Explain **Subsistence vs. Luxury Emissions**: why flat equal % emission cuts penalize basic cooking/development unfairly while protecting wealthy excess—demanding safeguarded Southern ecological space.',
          'Answer wealthy nations’ **"Excusable Pre-Industrial Ignorance"** dodge cleanly using *(a)* massive **post-1990 *knowing* cumulative carbon** (`IPCC consciousness`), *(b)* **Beneficiary Pays** (`inheriting uncompensated industrial wealth`), and *(c)* progressive **Ability to Pay**.',
        ],
        modelAnswer:
          'In *"Climate Change and Ethics"* (*Nature Climate Change* 2, 2012, pp. 843–848), **Tim Hayward** proves fair planetary stewardship demands human-rights prioritization over flat technocratic formulas.\n\n**1. Human Rights Floor & Finite Ecological Space:** Left unchecked, global warming directly undermines basic rights to life, bodily health (`heat stress, vector epidemics`), and subsistence (`crop failure, sea-level loss`). Because limiting catastrophic warming locks humanity inside a strict global **Carbon Budget**, distributing scarce remaining **Ecological Space** symmetrically (`"all nations cut 20% equally today!"`) inflicts grave injustice upon energy-poor populations.\n\n**2. Protecting Subsistence Over Luxury Emissions:** Drawing cleanly on Henry Shue’s celebrated split, Hayward prioritizes **Subsistence Emissions** (`essential clean cooking, rural clinics, basic developmental heating`) inside non-negotiable human rights, demanding steep accelerated compression upon affluent **Luxury Emissions** (`oversized SUVs, private aviation, disposable consumption`) alongside massive wealthy-state adaptation transfers.\n\n**3. Defeating "Excusable Ignorance":** When wealthy nations protest paying historical climate debt claiming 19th-century coal pioneers lacked greenhouse awareness, Hayward and cosmopolitan ethicists (`Caney 2005`) dismantle that dodge three ways: *(i)* over half of historic cumulative emissions occurred **post-1990 under blatant IPCC warnings** (`zero ignorance!`); *(ii)* living rich citizens reap **inherited industrial infrastructure** forged through uncompensated pollution (**Beneficiary Pays**); and *(iii)* superior economic capacity mandates bearing cleanup investment (**Ability to Pay**).',
        examinerNote:
          'Anchor *both* **post-1990 factual knowing emissions** and **Beneficiary / Ability-to-Pay** principles clearly alongside **Subsistence vs. Luxury** contrast.',
        sourceAnchor: 'Tim Hayward (2012), Nature Climate Change 2: 843–848; Caney (2005)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize **Marquardt & Schreurs’s (2024)** three governance challenges confronting **UN SDG 13 (`Climate Action`)**, and explain **Dale Jamieson’s (2015)** rationale behind awarding only **"Two Cheers"** to **Climate Justice**.',
        keyTermsToInclude: [
          'UN SDG 13 (Climate Action)',
          'Voluntary NDC Ambition–Compliance Gap',
          'Just Transition trade-off (SDGs 1/7 vs. SDG 13)',
          'Polycentric Multi-Level Coordination',
          'Jamieson’s Jack-and-Jill Paradigm Harm vs. Green Virtues',
        ],
        answerOutline: [
          'List **Marquardt & Schreurs’s 3 challenges for SDG 13**: *(1)* weak voluntary Paris **NDC** ambition–compliance gap; *(2)* equity collision between fossil reductions and poverty/electricity SDGs (`requiring Just Transition finance`); *(3)* multi-level polycentric alignment across states, cities, and movements.',
          'Clarify **Jamieson’s (2015) "Two Cheers"**: strongly honors **distributive North–South justice (`2 cheers`)**, while noting climate breakdown breaks **"Jack-steals-Jill’s-bike" individual intentional blame** (`needing pragmatic action + green virtues instead of stalled courtroom shaming alone`).',
        ],
        modelAnswer:
          'In *"Governing the Climate Crisis: Three Challenges for SDG 13"* (`2024, pp. 21–46`), **Jens Marquardt and Miranda Schreurs** pinpoint **three critical governance obstacles** frustrating **UN Sustainable Development Goal 13**:\n1. **Ambition & Sovereignty Gap:** Bottom-up Paris pledges (**NDCs**) secured wide diplomatic signatures purely at the cost of remaining voluntary and non-punitive—falling drastically short of safe 1.5°C pathways.\n2. **SDG Equity Trade-Offs:** Tightening coal/carbon limits without Northern finance threatens energy access and poverty alleviation (`SDG 1 & 7`), making equitable **Just Transitions** non-negotiable.\n3. **Multi-Level Contestation:** Harmonizing fragmented nation-states alongside ambitious cities, courts, business lobbies, and civic activists demands resilient polycentric governance.\n\nComplementing this institutional realism, **Dale Jamieson (2015)** awards **"Two Cheers for Climate Justice"**: he champions global equity and Southern protection (`first two cheers`), yet holds back a third cheer because climate disruption violates standard **intentional single-agent harm (`"Jack breaks Jill’s bike lock"`)**. Pairing structural justice calmly with **pragmatic forward decarbonization policies and green virtues (`restraint, humility`)** achieves real protection where rigid punitive blame deadlocks.',
        examinerNote:
          'Make sure both **all 3 Marquardt–Schreurs SDG 13 hurdles** and **Jamieson’s Two Cheers exact nuance** appear concisely.',
        sourceAnchor: 'Marquardt & Schreurs (2024), pp. 21–46; Dale Jamieson (2015), pp. 791–809',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Conduct an overarching evaluation of **Climate Geoengineering (`Solar Radiation Management / SRM`)** and **Integrated Climate Ethics (`SBC 4 Units 1 & 2`)**—combining **Dale Jamieson’s (1996)** *Intentional Climate Change* warning and **Pankaj Jain’s (2019)** *Hindu–Jain Perspectives (`Ahiṃsā, Aparigraha, Bhūmi`)* directly with **Gardiner’s Perfect Moral Storm**, **Hayward’s Subsistence Equity**, and **UN SDG 13 (`Marquardt & Schreurs 2024`)**.',
        keyTermsToInclude: [
          'Intentional SRM Geoengineering vs. Carbon Mitigation',
          'Moral Hazard, Termination Shock, Unilateral Control & Ocean Acidification',
          'Hindu–Jain Aparigraha, Ahiṃsā & Sacred Bhūmi (Pankaj Jain 2019)',
          'Gardiner’s Intergenerational Buck-Passing & Moral Corruption',
          'Hayward Luxury/Subsistence Equity & SDG 13 Just Transition',
          'Two Cheers Pragmatism & Green Virtues',
        ],
        answerOutline: [
          '**Introduction**: Confronting humanity’s most tempting technological gamble (`injecting stratospheric reflective aerosols / SRM`) through philosophical, political, and cross-cultural ethical analysis.',
          '**Part 1 — The Secular & Scientific Critique (`Jamieson 1996`; `Gardiner 2010`)**: Analyze four concrete hazards—*(i)* **Monsoon Redistribution & Regional Injury**, *(ii)* **Unilateral Rogue Deployment** (`democratic governance crisis`), *(iii)* **Moral Hazard** (`slacking fossil mitigation`) & unchecked **Ocean Acidification**, and *(iv)* **Termination Shock** (`worsening Gardiner’s **Intergenerational Storm**`).',
          '**Part 2 — Dharmic Ecological Diagnostics (`Pankaj Jain 2019`)**: Unpack **Hindu–Jain principles**—showing how **Aparigraha** (`curbing hoarding greed`) aligns seamlessly with **Tim Hayward’s (2012)** targeting of **Luxury Emissions**, while **Ahiṃsā** and Vedic **Bhūmi reverence** expose planetary aerosol hacking as symptomatic violence (*hiṃsā*) bypassing root ethical transformation (`while carefully weighing extreme emergency **Karuṇā** criteria`).',
          '**Part 3 — Grounding Policy Through SDG 13 & Pragmatic Ethics (`Marquardt & Schreurs 2024`; `Jamieson 2015`)**: Connect decarbonization urgency directly to solving SDG 13’s voluntary NDC gap, Just-Transition Northern–Southern finance, and Jamieson’s green virtues beyond sterile blame loops.',
          '**Conclusion**: Strict global hierarchy placing **Equitable Mitigation + Aparigraha Restraint (`SDG 13`) FIRST**, binding adaptation debt **SECOND**, and placing **unilateral SRM geoengineering under tight democratic moratoriums**.',
        ],
        modelAnswer:
          '**1. The Technological Temptation Inside the Storm:** When **Stephen Gardiner’s (2004)** **Perfect Moral Storm**—fragmented national Prisoner’s Dilemmas, **Tyranny of the Contemporary** against powerless unborn generations, and self-deceptive **Moral Corruption**—stalls genuine decarbonization decade after decade, policy elites turn anxiously toward a seductive shortcut: **Stratospheric Aerosol Geoengineering (`SRM`)**. Injecting reflective sulfate droplets high into Earth’s upper atmosphere to bounce back incoming solar radiation promises cheap temporary global cooling without retiring profitable oil wells immediately. Examining this technological gamble through **Dale Jamieson (1996, 2015)**, **Pankaj Jain (2019)**, **Tim Hayward (2012)**, and **Marquardt & Schreurs (2024)** reveals why geoengineering threatens catastrophic failure across physical, political, and civilizational ethics alike—unless chained strictly beneath root ethical transformation.\n\n**2. Secular, Governance & Intergenerational Perils (`Jamieson 1996` & `Gardiner`):** In his pioneering ethical blueprint (*Climatic Change* 1996), **Dale Jamieson** exposes why moving from accidental pollution to **intentional planetary climate engineering** multiplies ethical hazards:\n- **Atmospheric Physics Trap (`Ocean Acidification`):** Unlike genuine emission cuts (`mitigation`), bouncing solar photons off stratospheric sulfates **leaves every ton of CO₂ inside the sky and seawater**—meaning **Ocean Acidification keeps dissolving coral reefs and marine food webs unchecked**!\n- **Regional Weaponization (`Whose Thermostat?`):** Global averages hide violent regional swings: aerosols stabilizing European summers risk severely weakening the **South Asian Monsoon**, inflicting famine across billions (`turning weather into non-consensual interstate assault`).\n- **Unilateral Rogue Risk:** Unlike **UN SDG 13** cooperation, spraying sulfates sits cheap enough for a single billionaire or desperate state to execute unilaterally (`shattering global democracy`).\n- **Moral Hazard & Intergenerational Termination Shock:** Worst of all, promising an easy sky-mirror feeds **Moral Corruption (`Gardiner 2004/2010`)**, draining political pressure to cut carbon (`Moral Hazard`)—and locking future generations inside **Termination Shock**: if war or budget failure ever pauses aerosol upkeep for just two years, decades of hidden pent-up heat explode onto Earth almost overnight!\n\n**3. Dharmic Root-Cause Audit (`Pankaj Jain 2019` ↔ `Tim Hayward 2012`):** Putting **Jamieson (1996)** beside **Pankaj Jain’s (2019)** *Hindu–Jain Perspectives* unmasks the spiritual illusion driving geoengineering. From Jain and Hindu metaphysics:\n- **Aparigraha vs. Luxury Emissions (`Hayward 2012`):** Treating planetary atmospheric engineering solely as cover so wealthy societies retain wasteful **Luxury Emissions** (`SUVs, excess energy hoarding`) directly offends **Aparigraha** (*non-possessiveness*). As Hayward insists, scarce global **Carbon Budgets** must protect poor humanity’s **Subsistence Emissions** (`cooking, rural clinics`), compressing overconsumption at the top (`aided by Post-1990 Polluter & Beneficiary-Pays obligations`)—never hiring tech Band-Aids to preserve greed!\n- **Ahiṃsā & Sacred *Bhūmi* Humility:** Remembering Jain concern across elemental air/water life-forms (*ekendriya*) and the Vedic *Bhūmi-Sūkta* plea (*"pierce not Thy vital spots"*), hijacking global rainfall patterns without total ecological foresight inflicts systemic violence (**hiṃsā**) and arrogant karmic rebound (**karma**). Notably, Jain treats compassionate protection (**Karuṇā / Lokasaṃgraha**) carefully rather than dogmatically: even if emergency scientific study keeps guardrails open strictly against non-survivable crises, engineering can **never** mask unchecked greed.\n\n**4. Constructive Path Through SDG 13 & Jamieson’s Pragmatism (`2015`, `2024`):** How do societies escape *both* stalled voluntary pledges and dangerous sky-tinkering? **Marquardt & Schreurs (2024)** pinpoint the concrete battlegrounds inside **UN SDG 13**: closing the **voluntary Paris NDC compliance deficit**, financing equitable **Just Transitions (`eliminating false trade-offs between SDG 13 climate action and SDG 1/7 poverty–electricity relief`)**, and empowering **polycentric cities, courts, and civic coalitions** against fossil stagnation. Simultaneously, **Dale Jamieson’s (2015)** **"Two Cheers for Climate Justice"** shows why balancing **Global South distributive equity** cleanly alongside **forward-looking clean transitions and Green Virtues (`humility, mindfulness, restraint`)** bypasses fruitless Jack-and-Jill courtroom blame stalemates.\n\n**5. Ethical Verdict:** True planetary safety lies **not** in blind aerosol mirrors hiding carbon beneath fragile clouds, but in uniting **Hayward’s subsistence-first equity**, **Marquardt & Schreurs’s polycentric Just-Transition SDG 13 governance**, **Jamieson’s anti-hubris pragmatism**, and **Pankaj Jain’s *Aparigraha* humility**—curing the crisis by transforming both fossil infrastructure and unchecked human appetite together.',
        examinerNote:
          'Top 20-mark essays integrate **all prescribed thinkers smoothly**: `SRM physics limit (Ocean Acidification + Termination Shock + Monsoon harm)` + `Jamieson 1996/2015` + `Pankaj Jain 2019 (Aparigraha/Ahiṃsā/Karuṇā)` + `Gardiner Storm/Corruption` + `Hayward Subsistence` + `Marquardt & Schreurs SDG 13 Just Transition`.',
        sourceAnchor: 'Full SBC 4 Synthesis: Hayward (2012), Gardiner (2004), Jamieson (1996 & 2015), Marquardt & Schreurs (2024), Pankaj Jain (2019)',
      },
    ],
  },
};

export default suite;
