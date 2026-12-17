import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dse_1',
  code: 'DSE 1',
  semester: 1,
  title: 'Social and Political Philosophy (Western)',
  guideWords: 'CONTRACT — PROPERTY — DIFFERENCE',
  orientation: {
    simpleOverview:
      'Why should anyone obey a government, why do some people own vast property while others have none, and can society protect both individual freedom and marginalized groups? Social and Political Philosophy (Western) explores how modern thinkers answer these urgent everyday questions. First, Thomas Hobbes and Jean-Jacques Rousseau explain political authority through a ’social contract’—either trading freedom for safety under a strong ruler, or obeying laws we make together. Next, John Locke justifies private property through labor, sparking debates over money and inequality. Then Karl Marx and Michael Sandel challenge liberal ideas of fairness and isolated selves. Finally, Foucault, Charles Mills, and Iris Marion Young expose hidden power, racial ideology, and structural injustice.',
    simpleOverviewHi:
      'किसी को सरकार की बात क्यों माननी चाहिए, कुछ लोगों के पास बहुत सारी संपत्ति और दूसरों के पास कुछ न होना क्यों सही या गलत माना जाता है, और क्या समाज व्यक्तिगत आज़ादी के साथ-साथ पिछड़े समूहों की भी रक्षा कर सकता है? **Social and Political Philosophy (Western)** आज के इन्हीं बड़े सवालों से टकराती है। इस course की चार units में पहले **Hobbes** और **Rousseau** **Social Contract** से राज्य की ताकत समझाते हैं; फिर **John Locke** मेहनत के आधार पर private property और पैसे से होने वाली असमानता पर बात करते हैं। इसके बाद **Karl Marx** और **Michael Sandel** उदारवादी न्याय और अकेले ’मैं’ की तस्वीर को चुनौती देते हैं, और अंत में **Foucault, Charles Mills** व **Iris Marion Young** छिपी सत्ता, नस्लीय विचारधारा और संरचनात्मक अन्याय को उजागर करते हैं।',
    whatIsIt:
      'Social and Political Philosophy (Western)—DU M.A. Elective DSE 1—traces modern European and contemporary theories explaining **why political authority exists, what makes property and capitalism legitimate or exploitative, how individual freedom collides with community goods, and why abstract "colorblind" justice often conceals structural domination**. Spanning **Hobbes, Rousseau, Locke, Marx, Sandel, Foucault, Mills, and Iris Marion Young**, it asks who counts as a free political subject and how societies ought to be structured.',
    whyItMatters:
      'Every constitutional debate, welfare policy, climate treaty, and anti-discrimination movement rests on competing answers from this syllabus. When governments claim security overrides dissent (*Hobbes*), defend private billionaires’ accumulation (*Locke*), debate progressive redistribution vs. needs (*Marx*), clash over cultural roots vs. liberal neutrality (*Sandel vs. Rawls*), deregulate markets in the name of truth-efficiency (*Foucault*), or demand non-ideal racial and structural justice (*Mills, Young*), they speak inside the exact vocabulary analyzed in DSE 1.',
    unitArc:
      '**Unit 1** establishes modern sovereignty via **Social Contract Theory**: **Thomas Hobbes’s *Leviathan*** (Ch. 17–18, 21: Mortal God formed by mutually covenanted authorization where Sovereign stands outside the pact, and *negative* liberty amidst laws) contrasted with **Jean-Jacques Rousseau’s *Social Contract*** (Bk. II: inalienable, indivisible **General Will** distinct from the *Will of All*). **Unit 2** turns to **Property & Natural Rights** in **John Locke’s *Second Treatise*** (Ch. 5: labor-mixing justification of private property from common earth, its three natural provisos, and how the tacit invention of **money** unlocks unlimited unequal capitalist accumulation). **Unit 3** stages the clash between **Individual and Common Good** via **Karl Marx’s *Critique of the Gotha Programme*** (refuting *"labor is the sole source of wealth"*, exposing bourgeois *"equal right"* in lower communism, and envisaging *"to each according to need"*) alongside **Michael Sandel’s** communitarian assault in *Liberalism and the Limits of Justice* (Ch. 1: exposing Rawls’s disembodied **"unencumbered self"**). **Unit 4** confronts contemporary **Politics of Difference & Recognition** via **Michel Foucault’s *Birth of Biopolitics*** (liberalism as *governmental rationality* making the market a site of *veridiction*), **Charles Mills’s *"Ideal Theory as Ideology"*** (exposing idealized silence over oppression), and **Iris Marion Young** (structural injustice and positional difference beyond distributive blindness).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Frameworks & Political Vocabulary',
        competency:
          'Distinguish Hobbesian authorization from Lockean trusteeship, Rousseau’s *General Will* from *Will of All*, Locke’s three natural property provisos, Marx’s two phases of communism, and Young’s *structural injustice*.',
        diagnosticCheck:
          'Can you state why Hobbes’s Sovereign cannot break the covenant (*Ch. 18*), how money defeats Locke’s spoilage limit (*Ch. 5*), and what *"from each according to ability, to each according to need"* requires?',
      },
      {
        tier: 'Intermediate',
        focus: 'Structural Mechanisms & Textual Arguments',
        competency:
          'Explain Hobbes’s *negative liberty* ("absence of external impediments" compatible with fear), Marx’s critique of Lasallean *"undiminished proceeds of labor,"* Sandel’s critique of Rawls’s priority of *the Right over the Good*, and Foucault’s shift from *sovereignty* to *liberal governmentality*.',
        diagnosticCheck:
          'Can you explain why **tossing goods overboard in a storm** still counts as *free voluntary action* for Hobbes (*Ch. 21*), and why Marx insists *"equal right"* under socialism remains **bourgeois right**?',
      },
      {
        tier: 'Advanced',
        focus: 'Critical Intersections & Dialectical Polemics',
        competency:
          'Evaluate Macpherson/Locke on the rise of wage-labor capitalism (*"the turfs my servant has cut"*), Sandel’s charge that Rawls’s *original position* presupposes an impossible *"unencumbered self,"* Mills’s indictment of Rawlsian *ideal theory* as white bourgeois ideology, and Young’s vs. Fraser’s *politics of difference vs. redistribution*.',
        diagnosticCheck:
          'Can you reconstruct **Charles Mills’s three distortions** inside "ideal theory" (`idealized socio-ontology`, `idealized capacities`, `silence on oppression`), and contrast Foucault’s market *veridiction* with classical Marxism?',
      },
      {
        tier: 'Expert',
        focus: 'Primary-Text Precision & Classic Exam Traps',
        competency:
          'Spot subtle pitfalls: why Hobbesian subjects retain the inalienable right to resist killing/wounding themselves (*Ch. 21*), why Rousseau’s *General Will* isn’t simple 51% majority vote, why Marx never reduced wealth purely to human labor, and why Young still includes material inequality inside structural injustice.',
        diagnosticCheck:
          'Can you catch why calling Hobbes *"totalitarian over inner conscience"* or claiming Lockean property remains egalitarian after money misses exact chapters of *Leviathan* and the *Second Treatise*?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: SOCIAL CONTRACT THEORY & THE THEORY OF STATE
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Social Contract Theory & the Theory of State',
      whatThisUnitCovers:
        'This unit examines the two rival foundations of modern state sovereignty: **Thomas Hobbes’s *Leviathan*** (Part II, Ch. 17, 18, 21, Macpherson ed.)—deriving an undivided, irresistible **Mortal God** via mutual covenants among fearful equals—and **Jean-Jacques Rousseau’s *The Social Contract*** (Book II, Frankel trans.)—grounding legitimate republic law in the **inalienable, indivisible General Will (*volonté générale*)** where obeying public law means obeying oneself.',
      simpleIntro:
        'Imagine living in a town with zero laws, zero police, and nobody to settle fights—how safe would you feel, and what would you give up for peace? That thought experiment powers social contract theory. Thomas Hobbes paints life without government as fearful and violent, arguing rational people empower a strong sovereign just to stay alive—while still keeping the right to defend their lives where the law stays silent. Jean-Jacques Rousseau flips the script: true freedom means obeying laws made by the General Will of the community aiming at everyone’s common good.',
      simpleIntroHi:
        'सोचिए आप एक ऐसे शहर में रहते हैं जहाँ न कोई कानून है, न पुलिस और न झगड़ा निपटाने वाला कोई—वहाँ आप कितने सुरक्षित महसूस करेंगे, और शांति के लिए अपनी कितनी आज़ादी छोड़ने को तैयार होंगे? यही सोच **social contract theory** की जान है। **Thomas Hobbes** बिना सरकार के जीवन को डरावना और हिंसक दिखाते हैं, जहाँ लोग जान बचाने के लिए एक मजबूत **Leviathan** (sovereign) चुनते हैं—पर कानून चुप हो तो वे आजाद भी रहते हैं। **Jean-Jacques Rousseau** पासा पलटते हैं: सच्ची आज़ादी अपनी ही बनाई **General Will** के कानून मानने में है।',
      readingGuides: [
        {
          citation: 'Thomas Hobbes — Leviathan (Part II, Chs. 17, 18, 21, Macpherson Ed., 1985)',
          simpleTakeaway:
            'Hobbes argues that because frightened, self-interested humans cannot trust one another on their own, they agree to empower a single sovereign—the Leviathan—to enforce peace. Yet he doesn’t endorse total tyranny: in Chapter 21, he explains that subjects stay free wherever the law makes no rule, and no one can ever give up the right to defend their own life.',
          deepInsight:
            'In Chapters 17–18, Hobbes constructs political obligation through covenantal authorization, deriving near-absolute sovereign rights (indivisibility, censorship, legislation) as the logical remedy to collective-action insecurity in the state of nature. Chapter 21 sharpens his concept of negative liberty (’absence of external impediments’) and establishes the inalienable right of self-preservation, creating a lasting tension inside absolutism.',
          simpleTakeawayHi:
            'Hobbes कहते हैं कि डरे हुए और स्वार्थी इंसान अकेले आपस में भरोसा नहीं कर सकते, इसलिए वे शांति बनाए रखने के लिए एक साझा शासक (**Leviathan**) को पूरी ताकत सौंप देते हैं। फिर भी वे अंधी तानाशाही का समर्थन नहीं करते: Chapter 21 में वे साफ करते हैं कि जहाँ कानून कोई रोक न लगाए वहाँ नागरिक आजाद हैं, और कोई भी अपनी जान बचाने का अधिकार कभी नहीं छोड़ सकता।',
          deepInsightHi:
            'Chapters 17–18 में Hobbes covenantal authorization के ज़रिए राजनीतिक दायित्व रचते हैं और **state of nature** की असुरक्षा के इलाज के रूप में अखंड और व्यापक **sovereign rights** निकालते हैं। Chapter 21 **negative liberty** (’बाहरी बाधाओं की अनुपस्थिति’) को पैना करता है और आत्मरक्षा के **inalienable right** को सुरक्षित रखता है, जिससे absolutism के भीतर ही एक स्थायी तनाव पैदा होता है।',
        },
        {
          citation: 'Jean-Jacques Rousseau — The Social Contract (Book II, Frankel Trans., 1947)',
          simpleTakeaway:
            'Instead of handing your freedom to a king, Rousseau asks how we can join a community and remain just as free as before. His answer is the General Will: when citizens vote asking ’What is best for all of us?’ rather than ’What helps just me?’ (the mere Will of All), obeying that shared law is obeying your own higher civic voice.',
          deepInsight:
            'Book II articulates the sovereignty of the volonté générale (General Will) as inalienable, indivisible, and strictly distinct from the volonté de tous (mere aggregate of private preferences). Rousseau confronts the paradox of democratic founding—how unformed citizens can recognize wise laws—by introducing the extraordinary Lawgiver (législateur) who persuades without coercive force.',
          simpleTakeawayHi:
            'अपनी आज़ादी किसी राजा को सौंपने के बजाय Rousseau पूछते हैं कि हम समाज में शामिल होकर भी पहले जितने आजाद कैसे रह सकते हैं। उनका जवाब है **General Will**: जब नागरिक वोट देते समय यह पूछते हैं कि ’हम सबके लिए क्या बेहतर है?’ न कि ’सिर्फ मुझे क्या फायदा होगा?’ (जो केवल **Will of All** है), तो उस साझा कानून को मानना खुद अपनी ही समझदार आवाज़ को मानने जैसा है।',
          deepInsightHi:
            'Book II **volonté générale** (General Will) की संप्रभुता को **inalienable** और **indivisible** बताता है, और उसे **volonté de tous** (निजी स्वार्थों के जोड़) से साफ अलग करता है। Rousseau लोकतांत्रिक शुरुआत के इस विरोधाभास से भी जूझते हैं कि अनगढ़ नागरिक अच्छे कानून कैसे पहचानेंगे—जिसके लिए वे बिना दबाव के प्रेरित करने वाले **Lawgiver (législateur)** को लाते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Hobbes: Generation of Leviathan & Sovereign Rights (Ch. 17–18)',
          tier: 'Basic',
          simpleBasicsHi:
            '**Leviathan** (Ch. 17–18) में Hobbes पूछते हैं कि बिना कानून वाली खूनी हालत (’war of all against all’) से इंसान बाहर कैसे निकलें। मान लीजिए दो दुश्मन हथियार ताने बैठे हैं: दोनों शांति चाहते हैं, पर कोई पहले चाकू नीचे नहीं रखेगा क्योंकि बिना पुलिस के वादा टूटना तय है—याद रखिए, *’covenants, without the sword, are but words’*! इसलिए दोनों एक साथ एक तीसरे ताकतवर शासक (**Sovereign**) को अपने सारे अधिकार दे देते हैं।',
          simpleDeepHi:
            'Hobbes चींटियों और मधुमक्खियों से अलग बताते हैं कि इंसान मान-सम्मान के झगड़ों और स्वार्थी भाषण के कारण बिना डर के मिलजुल कर नहीं रह सकते। इसमें **Sovereign** खुद किसी अनुबंध का पक्ष नहीं होता (इसलिए वह करार तोड़ने का दोषी नहीं हो सकता), बल्कि सभी नागरिक आपस में एक-दूसरे से **authorization** का करार करके अखंड अधिकारों (**indivisible rights**) वाला राज्य बनाते हैं।',
          layer1_whatIsIt:
            'In *Leviathan* (Chapters 17–18), Thomas Hobbes asks how naturally fearful, competitive humans escape the violent state of nature (*"war of all against all"*). Unlike bees or ants whose instincts naturally align private good with hive good, humans need a **"visible power to keep them in awe"** because *"covenants, without the sword, are but words."* They therefore covenant **with each other**—not with the ruler!—to **authorize** one Sovereign (**that great Leviathan / Mortal God**) bearing everyone’s collective person and sword.',
          layer2_whyItMattersAndAnalogy:
            'Imagine two exhausted rivals holding weapons across a campfire: both *want* peace, yet neither dares put down their knife first because promising peace without an enforcer simply invites betrayal! So *both* simultaneously hand their weapons to a **third arbiter standing beside the circle**, saying: *"I give this arbiter authority to enforce peace against whichever of us breaks it first!"* Notice the genius of Hobbes’s legal structure in **Chapter 18**: because the two campers covenanted **with each other** (`I authorize him *provided you do too*`)—NOT with the arbiter—neither camper can later accuse the arbiter of breaking the contract!',
          layer3_deepMechanism:
            'Trace Hobbes’s exact legal architecture in **Ch. 17 & Ch. 18**:\n**(1) Humans vs. Social Insects (Ch. 17):** Bees and ants require no artificial covenant because they lack honor-envy, rational criticism (*thinking oneself wiser*), and misleading persuasive speech (`calling good evil`); human covenants fail without coercive awe.\n**(2) Formula of Authorization (Ch. 17):** Every individual declares to every other: **"I authorize and give up my right of governing myself, to this man, or to this assembly of men, on this condition, that thou give up thy right to him, and authorize all his actions in like manner."** This creates real **unity of person** (not mere temporary consensus!), whether forged by mutual vote (**Commonwealth by Institution**) or surrender before conquerors (**Commonwealth by Acquisition**).\n**(3) Twelve Non-Forfeitable Sovereign Rights (Ch. 18):** Because the **Sovereign is NOT a covenanting party**, subjects **(i)** cannot abolish sovereignty without unanimous release, **(ii)** cannot accuse the Sovereign of *injustice* (since by **authorization**, subjects themselves are legal **authors** of the Sovereign’s public acts!), **(iii)** cannot divide legislative, judicial, military, and censoring powers (**indivisible sovereignty**: *"a kingdom divided in itself cannot stand"*), and **(iv)** lose only when the Sovereign loses power to **protect** them.',
          layer4_dialecticalObjections:
            '**John Locke** (*Second Treatise*) strikes directly at Hobbes’s Ch. 18 asymmetry: putting one absolute armed ruler **outside the social contract** without neutral judges leaves subjects defenseless against a predatory tyrant—like trading polecats and foxes for a roaring **lion**! And **Rousseau** counters that transferring personal self-governance blindly to a master is **voluntary slavery**, not civil freedom—mere force can never generate legitimate *right*.',
          layer5_expertFrontierAndTrap:
            'Two Classic Hobbes Exam Traps:\n1. **Sovereign Is NOT a Party to the Covenant (`Ch. 18`):** Never write *"The King signed a contract with citizens to protect them"*! In Commonwealth by Institution, **citizens contract strictly with EACH OTHER** to empower the Sovereign—which is *precisely why* the Sovereign cannot formally commit a breach of covenant!\n2. **Acquisition Counts as Valid Contract (`Ch. 20` note / Ch. 17):** Even submission out of fear (*conquest*) creates valid sovereignty for Hobbes because **fear and liberty are wholly compatible**!',
          primarySource: 'Thomas Hobbes, Leviathan (Part II, Ch. 17–18, C. B. Macpherson Ed., 1985)',
          recallAnchor: 'Hobbes Ch. 17–18: *"Covenants without the sword are but words"* → mutual **Authorization** (`Sovereign ≠ contracting party`, `indivisible rights`).',
        },
        {
          id: 'u1_c2',
          name: 'Hobbes on the Liberty of Subjects (Chapter 21): Silence of the Law & Self-Defense',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Chapter 21** में Hobbes एक बेहद ताकतवर शासक के होते हुए भी नागरिकों की आज़ादी को समझाते हैं। उनके लिए **Liberty** का सीधा मतलब है **’बाहरी रुकावटों का न होना’ (absence of external impediments)**। जैसे तूफान में जहाज डूबने से बचाने के लिए कप्तान डर के मारे खुद सामान फेंक देता है, तो वह पूरी तरह आजाद काम था—क्योंकि बाहर से किसी ने हाथ नहीं बांधे थे; वैसे ही जहाँ कानून चुप हो (**Silence of the Law**), नागरिक अपनी मर्जी से जीने को आजाद हैं।',
          simpleDeepHi:
            'Hobbes की **negative liberty** डर और नियति (**compatibilism**) के साथ भी काम करती है। लेकिन उनकी राजसत्ता की अपनी एक बड़ी सीमा है: कोई भी नागरिक अपनी खुद की जान बचाने (**self-preservation**) का अधिकार कभी नहीं त्याग सकता—इसलिए फांसी की सजा पाने वाले को भागने या विरोध करने का हक है, और जिस दिन राजा रक्षा करने में नाकाम हो जाए, उस दिन प्रजा की आज्ञा मानने की जिम्मेदारी खत्म हो जाती है।',
          layer1_whatIsIt:
            'In **Chapter 21 (*"Of the Liberty of Subjects"*)** of *Leviathan*, Hobbes reconciles absolute sovereign power with human freedom by giving a strictly **mechanistic (negative) definition of liberty**: **"Liberty, or freedom, signifieth properly the absence of opposition (by opposition, I mean external impediments of motion)."** Therefore, acting out of fear of punishment—or obeying sovereign laws—leaves human freedom intact, alongside wide spheres where the Sovereign’s laws remain silent and one **inalienable core of bodily self-preservation**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a merchant ship hits a violent hurricane, and the captain voluntarily hurls precious cargo overboard so the vessel doesn’t sink! Was the captain **free**? Commonsense moralists might say *"No—the storm forced him!"* Hobbes replies sharply: **Yes—completely free!** Nobody tied the merchant’s arms with chains; choosing survival over bankruptcy in fear of drowning is still an **unimpeded voluntary act of the will** (`compatible with fear AND causal necessity!`). Likewise, paying taxes because you fear jail leaves you just as free as choosing tea over coffee!',
          layer3_deepMechanism:
            'Master **all three dimensions** of Hobbes’s Ch. 21 theory of subject-liberty:\n**(1) Physical / Negative Liberty & Determinism (Compatibilism):** Water flowing freely down a clear riverbed vs. blocked by a dam (`external impediment`) defines liberty—no metaphysical free-will detachment from causal necessity is required; **liberty and fear** (`storm cargo` / obeying sovereign out of dread) and **liberty and necessity** coexist seamlessly.\n**(2) The "Silence of the Law":** Why isn’t a Hobbesian subject a helpless puppet? Because **where the Sovereign prescribes no rule** (buying groceries, choosing a profession, educating children, dwelling location), subjects retain complete everyday liberty—laws act like **hedges alongside a highway**, guiding rather than paralyzing traffic!\n**(3) Inalienable Right of Self-Preservation (Limits to Obedience):** Paradoxically inside an absolutist treatise, Ch. 21 sets an unbreakable boundary: because the **end (purpose)** of the covenant is strictly **protecting one’s own life**, **covenants NOT to defend one’s own body are void**! A condemned convict may lawfully resist executioners, refuse commands to kill/starve himself, refuse self-incrimination, and desert battle when protection collapses—and **"the obligation of subjects to the sovereign is understood to last as long, and no longer, than the power lasteth by which he is able to protect them."**',
          layer4_dialecticalObjections:
            '**Quentin Skinner (*Suggested Reading: Liberty Before Liberalism*)** exposes the ideological revolution inside Hobbes’s Chapter 21: before Hobbes, the neo-Roman republican tradition (*Cicero, Machiavelli, Milton*) held that living at the **arbitrary mercy** of a master—even a kind master who passes zero interfering laws today!—already renders you unfree (**dependency = slavery**). By narrowing liberty purely to *"absence of physical chains / silence of laws,"* Hobbes tried to silence republican resistance against monarchy!',
          layer5_expertFrontierAndTrap:
            'Subtle Exam Distinction in Ch. 21: **Contrast "Liberty of the Commonwealth" with "Liberty of Particular Men"!** Hobbes mocks republics like Lucca for engraving `"LIBERTAS"` on city towers: what `"liberty"` inscriptions truly celebrate is the **state’s collective independence from foreign conquerors** (`every commonwealth retains the state-of-nature liberty against other states`), NOT whether private citizens enjoy less sovereign taxation than subjects in Constantinople!',
          primarySource: 'Thomas Hobbes, Leviathan, Ch. 21 (Macpherson Ed., 1985); cf. Skinner (1998)',
          recallAnchor: 'Ch. 21: Liberty = **absence of external impediments** (compatible with *fear* & *necessity*); lived via **Silence of the Law**; ends when **Self-Preservation / Protection** ends!',
        },
        {
          id: 'u1_c3',
          name: 'Rousseau: The General Will vs. Will of All, Inalienability & the Lawgiver (Bk. II)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Rousseau Hobbes की बात पलटते हुए कहते हैं कि जनता अपनी संप्रभुता कभी किसी राजा को नहीं दे सकती—यह हमेशा पूरी नागरिक सभा (**General Will**) के पास रहती है, न इसे बांटा जा सकता है (`Ch. 2`) और न किसी को सौंपा जा सकता है (`Ch. 1`)। ध्यान रहे: **General Will** का मतलब सिर्फ ’मेरा फायदा’ जोड़कर निकाला गया बहुमत (**Will of All**) नहीं है, बल्कि वह साझा भलाई है जो निजी स्वार्थों के आपस में कटने के बाद बचती है।',
          simpleDeepHi:
            'Rousseau दिखाते हैं कि कार्यपालिका (government) को सिर्फ ताकत दी जा सकती है, कानून बनाने की **legislative sovereignty** नहीं। Ch. 7 में वे लोकतंत्र की शुरुआत का विरोधाभास उठाते हैं—अच्छे कानून अच्छे नागरिक बनाते हैं, और अच्छे नागरिक ही अच्छे कानून चुन सकते हैं! इस चक्र को तोड़ने के लिए एक असाधारण **Lawgiver (législateur)** आता है जो बिना राजसत्ता लिए जनता को दूरदृष्टि वाले संविधान के लिए राजी करता है।',
          layer1_whatIsIt:
            'In **Book II** of *The Social Contract* (Frankel trans.), Jean-Jacques Rousseau overturns Hobbes’s alienation of sovereignty to a ruler: **sovereignty belongs permanently to the collective citizen-body (*the General Will*)** and is therefore strictly **inalienable (`Ch. 1`)** and **indivisible (`Ch. 2`)**. Crucially, **Ch. 3** distinguishes the **General Will (*volonté générale*)**—which looks solely to the **common interest**—from the **Will of All (*volonté de tous*)**, which is merely a noisy sum of competing private selfish wills.',
          layer2_whyItMattersAndAnalogy:
            'Think of ten citizens voting on clean-water funding: if everyone votes after privately calculating *"Will this raise my cousin’s construction stock?"* and happens by fluke to pass a narrow 6–4 tax, that tally is merely the **Will of All**—a marketplace balance of private greed! By contrast, when every citizen steps into the assembly asking **"Which rule best preserves equal health and liberty for *every* member of our community, myself included?"**, the minor selfish biases (`pluses and minuses`) cancel out, revealing the **General Will**—meaning obeying a law you genuinely co-authored makes you **truly free (`moral autonomy`)**!',
          layer3_deepMechanism:
            'Map the core propositions across **Book II (Ch. 1–7)** cleanly:\n- **Ch. 1–2 (Inalienable & Indivisible Sovereignty):** Power (*executive force*) may be delegated to magistrates/governments, **NEVER will (*legislative sovereignty*)**—a citizen cannot promise blind future obedience to any ruler’s arbitrary whims without destroying moral personhood (**Ch. 1**). Treating executive decrees (war, taxes) as separate fragments mistakes **emanations** of sovereignty for separate sovereignty (**Ch. 2**).\n- **Ch. 3 (Can the General Will Err?):** The *General Will* is always upright in intention (`aiming at common preservation`), though the people can be **deceived** (*"The people is never corrupted, but often deceived"*)—especially when **factions / partial associations** hijack deliberation rather than isolated equal citizens deliberating publicly.\n- **Ch. 4 (Limits of Sovereign Power):** Though absolute over what touches public life, the General Will must **preserve absolute generality** (`making general laws applying equally to all, NEVER judging a particular individual dispute—which belongs strictly to executive judges!`).\n- **Ch. 6–7 (Law & The Paradox of the Lawgiver):** Why does founding a free republic need an extraordinary semi-external **Lawgiver (*Législateur*)** (like Lycurgus or Solon)? Because ordinary bruised, selfish individuals lack the foresight to accept transformative laws—**requiring an effect (civic virtue) to precede its cause (wise laws)**! Hence the Lawgiver frames foundational institutions **without possessing coercive executive power**.',
          layer4_dialecticalObjections:
            '**Liberal critics** (**Isaiah Berlin**, Jacob Talmon) recoil at Rousseau’s famous claim (*Bk. I Ch. 7*, deepened through *Bk. II*) that someone rejecting the General Will shall be **"forced to be free,"** warning that claiming an abstract *"General Will"* stays right even when actual voters disagree paves the road to **totalitarian Jacobin terror** (`Robespierre claiming to represent the General Will over living dissenters`). Defenders reply (**Joshua Cohen, Rawlsonians**) that Book II **expressly forbids sovereign tyranny over particular individuals (`Ch. 4`)** and requires **strictly equal general laws applying identically to the rulers themselves**!',
          layer5_expertFrontierAndTrap:
            'Surgical Book II Trap: **NEVER identify the General Will simply with a 51% numeric vote (`majoritarianism`), nor call Parliament/Monarchy "Sovereign" for Rousseau!** A 90% vote driven by bribes or polarized party factions is purely **Will of All**; true **General Will** is defined by its **universalizable *quality* (general form + common interest)**, and **Government (*Executive Prince*)** is strictly an *agent/clerk* subordinate to the assembled citizens (**Sovereign**)!',
          primarySource: 'Jean-Jacques Rousseau, The Social Contract (Book II, Ch. 1–7, C. Frankel trans., 1947)',
          recallAnchor: 'Rousseau Bk. II: Sovereignty = **Inalienable (`Ch. 1`) & Indivisible (`Ch. 2`)**. **General Will** (`common interest, plus/minus cancel`) ≠ **Will of All** (`sum of private wills`). Lawgiver resolves cause/effect paradox (`Ch. 7`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Hobbes’s Derivation of Undivided Authorization & Non-Forfeitable Sovereignty',
          proponent: 'Thomas Hobbes',
          sourceWork: 'Leviathan (Part II, Ch. 17–18, Macpherson Ed.)',
          premises: [
            'P1: Without an overarching coercive power keeping competing fearful equals in awe, verbal agreements collapse under mutual distrust (*"covenants, without the sword, are but words"*).',
            'P2: Unlike instinctive bees/ants, humans possess linguistic persuasion, envy, and competitive pride—requiring each subject to covenant **with every other subject** to *authorize* one Sovereign’s public actions.',
            'P3: Because the Sovereign never signs a reciprocal contract *with* subjects (*Ch. 18*) and every subject owns authorship of sovereign acts, dividing sovereign power destroys peacekeeping unity.',
          ],
          bridgeRule: 'Transfer-by-Authorization Principle: Any attempt to accuse or resist a lawful sovereign decree constitutes legal self-contradiction (un-authoring one’s own authorized peace-agent), except where physical self-preservation is directly threatened (*Ch. 21*).',
          conclusion: 'C: Legitimate Commonwealth requires an undivided, non-forfeitable Sovereign possessing unified legislative, judicial, and military powers.',
          classicObjection: 'Locke asks how empowering one unchecked mortal with all swords solves the state of nature when the ruler himself keeps state-of-nature power over helpless subjects.',
          counterReply: 'Hobbes responds in Ch. 18 that the worst inconveniences of unruly monarchy pale beside the infinite terror of civil war (*masterless disorder*).',
          simpleSummaryHi:
            'बिना किसी सर्वोच्च दंडात्मक शक्ति के, आपसी डर और शक की वजह से केवल बोलचाल के समझौते टिक नहीं सकते। इसलिए इंसान किसी मक्खी-चींटी की तरह नहीं बल्कि हर नागरिक को हर दूसरे नागरिक से समझौता करके (*covenant with one another*) अपनी ताकत एक ऐसे Sovereign को सौंपनी होती है जो खुद उस समझौते का हिस्सा नहीं बनता (`Ch. 18`)। चूंकि हर नागरिक खुद Sovereign के कामों का लेखक होता है, इसलिए Sovereign पर समझौता तोड़ने का आरोप लगाना या उसकी शक्तियों को बांटना आत्म-विरोधाभास होगा—और Locke के इस डर पर कि इससे एक निरंकुश शासक ऊपर बैठ जाएगा, Hobbes जवाब देते हैं कि राजतंत्र की छोटी-मोटी कमियां गृहयुद्ध की अनंत भयावहता के आगे कुछ भी नहीं हैं।',
        },
        {
          id: 'u1_a2',
          title: 'Rousseau’s Distinction Between General Will and Will of All',
          proponent: 'Jean-Jacques Rousseau',
          sourceWork: 'The Social Contract (Book II, Ch. 1–4, Frankel Ed.)',
          premises: [
            'P1: Moral liberty consists in obedience to a law one prescribes to oneself—making any total alienation of legislative judgment to another person (*Hobbes*) illegitimate.',
            'P2: **Will (*sovereign legislation*)** cannot be alienated (`Ch. 1`) or fragmented into rival partial powers (`Ch. 2`), whereas sheer executive power can be delegated.',
            'P3: When citizens deliberate independently aiming solely at shared common preservation (`general object + universal application, Ch. 4`), petty private deviations cancel each other out—yielding the **General Will** rather than the noisy sum of private faction interests (**Will of All**, `Ch. 3`).',
          ],
          bridgeRule: 'Generality Principle (`Ch. 4`): Sovereign power remains strictly bounded to general laws binding *all* equally (`never attacking a single named citizen`), preventing majority factions from enslaving minorities.',
          conclusion: 'C: True political sovereignty resides inalienably in the collective **General Will**, harmonizing universal law with individual civic autonomy.',
          classicObjection: 'Isaiah Berlin warns that decoupling *"what the General Will objectively requires"* from *"what empirical voters actually want"* invites paternalistic authoritarian coercion.',
          counterReply: 'Rousseau anchors the General Will firmly in equal public assemblies freed of organized private factions (`Ch. 3`) and limited strictly to general, universalizable statutes (`Ch. 4`).',
          simpleSummaryHi:
            'नैतिक आज़ादी का मतलब अपने ही बनाए कानून का पालन करना है, इसलिए अपनी विधायी इच्छा को Hobbes की तरह किसी दूसरे को हमेशा के लिए बेच देना गुलामी है। कार्यपालिका (*executive power*) भले ही अधिकारियों को दी जाए, पर कानून बनाने वाली संप्रभु इच्छा (*General Will*) न तो किसी को सौंपी जा सकती है और न ही बांटी जा सकती है (`Ch. 1–2`)। जब नागरिक निजी गुटों के बिना साझा भलाई सोचकर वोट करते हैं तो छोटे-मोटे निजी स्वार्थ आपस में कटकर **General Will** निकलता है, और `Ch. 4` सुनिश्चित करता है कि कानून हमेशा सब पर बराबर लागू हों; Isaiah Berlin के इस डर पर कि इससे जबरदस्ती (‘forced to be free’) बढ़ सकती है, Rousseau इसे बराबर सभाओं और सामान्य कानूनों की सख्त सीमा में बांधते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Commonwealth by Institution vs. Acquisition',
          tradition: 'Hobbesian Contractarianism (Leviathan Ch. 17–20)',
          literalMeaning: 'Sovereign created by mutual vote vs. conquest-submission',
          technicalMeaning: 'Whether created peacefully out of mutual fear of each other (**Institution**) or out of fear of a conqueror’s sword (**Acquisition**), both generate equally valid Sovereign authority through fear-compatible authorization.',
          simpleMeaningHi:
            'आपसी डर से मिलकर बनाया गया राज्य (*Institution*) या विजेता की तलवार के डर से समर्पण द्वारा बना राज्य (*Acquisition*)—Hobbes के अनुसार डर से जन्मी सहमति भी पूरी तरह वैध संप्रभु बनाती है, जो बेड़ियों में जकड़ी अधिकारहीन गुलामी से अलग है।',
          contrastTerm: 'Rightless Slavery (Bound in Physical Chains)',
          sourceAnchor: 'Hobbes, Leviathan, Ch. 17–18 & Ch. 21',
        },
        {
          term: 'Negative Liberty ("Absence of Impediments")',
          tradition: 'Hobbesian Political Theory (Ch. 21)',
          literalMeaning: 'Unimpeded physical motion (silence of law)',
          technicalMeaning: 'Freedom defined strictly as lack of external physical obstacles (`compatible with both necessity and fear`), experienced practically in realms where sovereign statutes remain **silent**—distinct from neo-Roman *non-domination*.',
          simpleMeaningHi:
            'बाहरी शारीरिक रुकावटों का न होना—जो डर और अनिवार्यता के साथ भी पूरी तरह निभ सकती है और असल जीवन में वहां मिलती है जहां राज्य का कानून चुप (*silence of the law*) है। यह वर्चस्व से मुक्ति मानने वाली neo-Roman रिपब्लिकन आज़ादी से बिल्कुल अलग है।',
          contrastTerm: 'Republican Liberty as Non-Domination (Skinner 1998)',
          sourceAnchor: 'Hobbes, Leviathan, Ch. 21; Skinner (1998)',
        },
        {
          term: 'General Will (volonté générale) vs. Will of All',
          tradition: 'Rousseauian Republicanism (Social Contract Bk. II)',
          literalMeaning: 'Common civic good vs. aggregate of selfish desires',
          technicalMeaning: '**General Will** seeks the shared universalizable public interest (`general in both source and object`); **Will of All** merely totals private factional interests.',
          simpleMeaningHi:
            '**General Will** हमेशा पूरे समाज की साझा भलाई देखता है (स्रोत और लक्ष्य दोनों में सामान्य), जबकि **Will of All** केवल अलग-अलग लोगों के निजी और गुटीय स्वार्थों का जोड़ भर होता है।',
          contrastTerm: 'Majoritarian Mob Factionalism',
          sourceAnchor: 'Rousseau, The Social Contract, Bk. II, Ch. 3–4',
        },
        {
          term: 'Inalienable & Indivisible Sovereignty',
          tradition: 'Rousseauian Political Theory (Bk. II, Ch. 1–2)',
          literalMeaning: 'Non-transferable collective legislative authority',
          technicalMeaning: 'While executive *power* is assigned to magistrates, legislative *Will* cannot be represented, transferred, or sliced into separate masters (`Ch. 1–2`).',
          simpleMeaningHi:
            'कार्यकारी शक्ति भले मंत्रियों को दी जाए, पर कानून बनाने वाली संप्रभु इच्छा को न तो किसी प्रतिनिधि को सौंपा जा सकता है और न ही हिस्सों में बांटा जा सकता है (`Ch. 1–2`)। यह Hobbes की प्रतिनिधि-सत्ता और संसदीय हस्तांतरण के ठीक विपरीत है।',
          contrastTerm: 'Hobbesian Authorization / Parliamentary Alienation',
          sourceAnchor: 'Rousseau, The Social Contract, Bk. II, Ch. 1–2',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: PROPERTY & NATURAL RIGHTS
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Property & Natural Rights',
      whatThisUnitCovers:
        'This unit centers on **John Locke’s *Second Treatise of Civil Government*** (Chapter 5, *"Of Property"*, C. L. Sherman ed.) and its political-economic significance for **natural rights and the emergence of capitalism**—unpacking Locke’s **labor-mixing justification**, his three natural **provisos**, and how **the tacit invention of durable money** overturns spoilage limits and justifies vast unequal accumulation and wage labor (*alongside Macpherson/Engels critical perspectives*).',
      simpleIntro:
        'If the earth originally belonged to everyone in common, how can one person put a fence around an acre of land and say, ’This is mine, keep out’? John Locke offers an answer that feels instantly familiar: if you pick wild apples, clear weeds, and sweat to grow wheat, you have mixed your own labor with the earth, making that harvest rightfully yours! Yet there is a catch: you shouldn’t hoard more than you can use before it spoils. Then Locke shows how inventing gold and silver coins changes everything—allowing huge wealth accumulation without rotting, fueling capitalism and colonial debates.',
      simpleIntroHi:
        'अगर धरती शुरू में सबकी साझी थी, तो कोई एक व्यक्ति जमीन के चारों तरफ बाड़ लगाकर यह कैसे कह सकता है, ’यह मेरी है, बाहर रहो’? **John Locke** इसका एक बहुत सहज जवाब देते हैं: जब आप जंगल से सेब तोड़ते हैं या पसीना बहाकर गेहूँ उगाते हैं, तो आप अपनी खुद की मेहनत (**labor**) प्रकृति में मिला देते हैं—इसलिए फसल आपकी हो जाती है! लेकिन एक शर्त थी: उतना ही लें जितना खराब होने से पहले काम आए। फिर Locke दिखाते हैं कि सोने-चांदी के सिक्कों (**money**) के आविष्कार ने कैसे सारा खेल बदल दिया और बड़े पूंजीवाद की नींव रखी।',
      readingGuides: [
        {
          citation: 'John Locke — Second Treatise of Civil Government (Ch. 5, Sherman Ed., 1937)',
          simpleTakeaway:
            'Locke starts with a puzzle: God gave the world to all humanity, so how does private ownership become fair? Since you own your own body and work, mixing your sweat with unowned nature makes the product yours—provided you leave ’enough and as good’ for others and nothing spoils. Once people agree to use money, which never rots, unequal fortunes become morally acceptable to Locke.',
          deepInsight:
            'Chapter 5 (’Of Property’) transforms natural-law original communism into a foundational defense of capitalist accumulation. By treating tacit consent to non-perishable money as bypassing the spoilage proviso and invoking productivity gains over ’unimproved’ land, Locke enables C. B. Macpherson’s critique of ’possessive individualism’ and postcolonial critiques of terra nullius and colonial enclosure.',
          simpleTakeawayHi:
            'Locke इस पहेली से शुरू करते हैं: ईश्वर ने जमीन सबको दी, तो निजी मालिकाना हक सही कैसे हो सकता है? चूंकि आपका अपने शरीर और मेहनत पर पूरा हक है, अनछुई प्रकृति में पसीना मिलाने से वह चीज़ आपकी हो जाती है—बशर्ते दूसरों के लिए ’enough and as good’ बचे और कुछ सड़े नहीं। लेकिन जब लोग पैसे पर सहमत हो जाते हैं जो कभी नहीं सड़ता, तो असमान दौलत जमा करना भी Locke के हिसाब से जायज बन जाता है।',
          deepInsightHi:
            'Chapter 5 (’Of Property’) natural-law के शुरुआती साझेपन को capitalist accumulation के मजबूत बचाव में बदल देता है। कभी न सड़ने वाले **money** के लिए **tacit consent** को spoilage proviso का तोड़ मानकर और ’unimproved’ जमीन के मुकाबले ज्यादा पैदावार का तर्क देकर, Locke C. B. Macpherson के **possessive individualism** और **terra nullius** जैसी औपनिवेशिक आलोचनाओं के निशाने पर आते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Locke’s Problem of Original Communism & the Labor-Mixing Theory (Ch. 5)',
          tier: 'Basic',
          simpleBasicsHi:
            'Sir Robert Filmer के इस सवाल का जवाब देने के लिए कि साझी धरती में से कोई एक व्यक्ति बिना पूरी दुनिया की इजाजत लिए जमीन कैसे ले सकता है, Locke **Self-Ownership** और **Labor-Mixing** का सिद्धांत देते हैं। हर इंसान अपने शरीर और अपने हाथों की मेहनत का खुद मालिक है। जब आप जंगल के किसी पेड़ से सेब तोड़ते हैं या बंजर जमीन जोतते हैं, तो आप उसमें अपनी मेहनत मिला देते हैं—और इस तरह वह हिस्सा आपका बन जाता है।',
          simpleDeepHi:
            'Locke के Ch. 5 (§§25–30) में यह निजीकरण शुरू में दो कड़े नियमों से बंधा था: (1) **Enough and as good** (दूसरों के लिए भी उतनी ही अच्छी जमीन बचे) और (2) **No Spoilage** (जितना इस्तेमाल कर सको उससे ज्यादा जमा करके सड़ाना पाप है)। हालांकि §28 में एक चौंकाने वाली बात दिखती है जहाँ Locke ’मेरे नौकर की काटी हुई घास’ को भी मेरी ही संपत्ति मान लेते हैं—जो आगे मजदूरी और पूंजीवाद का रास्ता खोलती है।',
          layer1_whatIsIt:
            'In Chapter 5 (*"Of Property"*) of the *Second Treatise*, John Locke confronts an explosive riddle posed by royalist Sir Robert Filmer: if **God originally gave the Earth to all humanity in common** (*"original common"*), how can a single individual fence off apples, acorns, or farmland as *exclusive private property* **without asking every other human on Earth for express consent**? Locke solves this through his **Labor-Mixing Theory**: every person owns **their own person and bodily labor**, so mixing that labor with unowned natural goods extracts them from the common and makes them rightful private property.',
          layer2_whyItMattersAndAnalogy:
            'Picture walking in an unowned wild apple orchard shared freely by humanity: before you reach up, pick an apple, wash it, and take a bite, everyone else had an equal claim on that branch. Once you climb the tree and expend **your own sweat and effort** gathering those apples, if a lazy stranger snatches the basket out of your hands claiming *"Wait—you didn’t ask six billion humans for written permission before touching common acorns!"*, human survival would starve to death awaiting global sign-off! Mixing **your owned labor** stamps a clear moral boundary around the gathered harvest.',
          layer3_deepMechanism:
            'Follow Locke’s **three-step deduction** in Chapter 5 (§§25–30):\n**(1) Self-Ownership Foundation (§27):** Although Earth and wild fruits are given in common, **"every man has a property in his own person: this no body has any right to but himself. The labour of his body, and the work of his hands, we may say, are properly his."**\n**(2) Labor-Mixing Annexation:** Whatsoever a person removes out of Nature’s common state and **"hath mixed his labour with, and joined to it something that is his own, thereby makes it his property"**—adding economic *value* (Locke argues 99% of cultivated land’s worth comes from **human labor**, not raw wild soil!).\n**(3) Law of Reason (Pre-Monetary Equality & Three Limits):** Crucially, Nature initially bounds appropriation strictly via **three moral limits/provisos**:\n  - *(a) Sufficiency Proviso:* Leave **"enough, and as good"** in common for others.\n  - *(b) No-Spoilage Limit (§31):* Take only **"as much as any one can make use of to any advantage of life before it spoils"** (*God made nothing for man to waste or destroy!*).\n  - *(c) Labor Limit (Pre-Wage Qualification):* You rightly acquire only what *your own* labor mixes with—Wait: observe Locke’s famous early twist in **§28**: *"the grass my horse has bit; **the turfs my servant has cut**; and the ore I have digged"* already assumes **transferable wage labor** (*servant’s labor counts as mine*!) even before formal currency!',
          layer4_dialecticalObjections:
            '**Robert Nozick** (*Anarchy, State, and Utopia*) pokes sharp fun at literal "mixing" metaphors: *"If I own a can of tomato juice and pour it into the Atlantic Ocean so its molecules mingle thoroughly, do I thereby come to **own the ocean**, or have I simply foolishly **lost my tomato juice**?!"* Modern Lockean defenders reply that "mixing labor" is shorthand for **value-creation and productive desert** (*expanding available sustenance*), NOT mystical fluid contagion—yet **Marxists and Macpherson** press harder, pointing straight to **"the turfs my servant has cut"** as proof Locke quietly imports wage-exploitation into natural law!',
          layer5_expertFrontierAndTrap:
            'Classic Locke Exam Precision: **NEVER say Locke claims private land requires the explicit unanimous contract of humanity!** Solving Filmer’s dilemma *without requiring universal consent* is literally the **whole point** of Ch. 5 (§28–29): **labor-mixing creates an individual natural right BEFORE any government or social contract forms**, which is why protecting pre-political **Property** (`Life, Liberty, Estate`) becomes the supreme purpose constraining government!',
          primarySource: 'John Locke, Second Treatise of Civil Government, Ch. 5 ("Of Property", §§25–35, Sherman Ed.)',
          recallAnchor: 'Problem: Original Common without global consent? → **Self-ownership** + **Labor-mixing** bounded initially by **Enough-and-as-good**, **No Spoilage**, and labor (`watch "turfs my servant has cut"` in §28!).',
        },
        {
          id: 'u2_c2',
          name: 'The Invention of Money and Locke’s Legitimation of Capitalism',
          tier: 'Intermediate',
          simpleBasicsHi:
            'शुरुआती नियम में कोई भी किसान दस हजार एकड़ में स्ट्रॉबेरी नहीं उगा सकता था क्योंकि वे चार दिन में सड़ जातीं। लेकिन Chapter 5 के दूसरे हिस्से में इंसान चुपचाप **Money** (सोने-चांदी) की कीमत पर सहमत हो जाते हैं। चूंकि सोना कभी नहीं सड़ता, अब कोई भी अपनी अतिरिक्त फसल बेचकर तिजोरी में सोना जमा कर सकता है—और इस तरह Locke के पहले की बराबरी टूटकर बड़ी **inequality** को नैतिक मंजूरी मिल जाती है।',
          simpleDeepHi:
            'Locke पैसे से तीन बड़ी बातें साबित करते हैं: पहली, **spoilage proviso** बिना किसी का नुकसान किए टूट जाता है; दूसरी, खेती व व्यापार से जमीन की पैदावार इतनी बढ़ जाती है कि इंग्लैंड का एक गरीब दिहाड़ी मजदूर (**day-labourer**) भी अमेरिकी आदिवासी राजा से बेहतर खाता-पहनता है; और तीसरी, पैसा अपनाने के साथ लोगों ने असमान संपत्ति रखने पर **tacit consent (§50)** दे दिया है।',
          layer1_whatIsIt:
            'In the second half of Chapter 5 (§§36–51), Locke dramatically **overturns the egalitarian limits** of his initial state of nature through one decisive human agreement: **the tacit, mutual invention of Money (gold, silver, and durable shells)**. Because gold coins never rot like apples or plums, a landlord can legitimately accumulate **vast estates and fortunes** without violating God’s **"no-spoilage" prohibition**—and by silently using money, humanity implicitly **consents to disproportionate, unequal possession** (**the philosophical birth of capitalism**).',
          layer2_whyItMattersAndAnalogy:
            'Think of how **refrigeration** or **banknotes** completely changed small village farming: if every farmer could store only fresh strawberries that rotted in four days, grabbing ten thousand acres would be pointless cruelty—extra berries would literally spoil on the vine! The instant villagers agree that **tiny shiny yellow pebbles (*gold coins*) never rot** and can always trade for fresh berries tomorrow, hoarding wealth suddenly breaks *zero* spoilage rules! Notice the catch pointed out sharply by **C. B. Macpherson**: once durable money fuels land enclosures across England (`while "America" sits imagined as wild waste`), latecomers wake up to find **all fertile land already fenced off**—leaving them nothing to mix labor with except selling their hands as **wage-laborers**!',
          layer3_deepMechanism:
            'Trace how **Money transforms Nature’s limits into Capitalist Accumulation** across Ch. 5 (§§36–51):\n**(1) Shattering the Spoilage Proviso:** By mutually putting value on **durable, non-perishable gold and silver** (*which do no physical harm even if hoarded in locked chests*), exchanging surplus wheat for permanent metal coins bypasses **§31’s waste limit**.\n**(2) Circumventing "Enough and as Good" via Productivity Argument (§37, §41):** How does Locke justify enclosing vast private farms even when wild open commons shrink? He claims **privatized commercial agriculture boosts total yield tenfold to a hundredfold**: *"a day-labourer in England feeds, lodges, and is clad better than a king of a large fruitful territory in America"*! Even propertyless English wage-workers allegedly benefit from rising overall productivity!\n**(3) Tacit Consent to Inequality (§50):** Crucially, *"it is plain, that men have agreed to a **disproportionate and unequal possession of the earth**, they having, by a tacit and voluntary consent, found out a way how a man may fairly possess more land than he himself can use the product of, by receiving in exchange for the overplus **gold and silver**"*—*before* forming civil government (**pre-political capitalism**)!',
          layer4_dialecticalObjections:
            '**C. B. Macpherson (*The Political Theory of Possessive Individualism*)** delivers the landmark critical reading of Ch. 5: Locke’s genius—and hidden class bias—lies in silently turning **labor itself into alienable property** (*"turfs my servant has cut"*), naturalizing unequal **class society** inside the pre-political State of Nature so civil government must permanently protect uneven property! Meanwhile, **Friedrich Engels** (*Suggested Reading: Origin of the Family, Private Property and the State*) and postcolonial critics (**James Tully, Bhikhu Parekh**) condemn §37–41’s portrayal of indigenous North American commons as *"unimproved waste"* ripe for **European colonial dispossession**!',
          layer5_expertFrontierAndTrap:
            'Major Ch. 5 Contrast Trap: **Wait—does Locke say inequality begins *after* Parliament passes laws?** **NO!** In **§50**, Locke expressly proves that **disproportionate unequal accumulation arises *inside the State of Nature* via *tacit consent to money***—**independent of and prior to political society**, forcing government afterward merely to regulate and secure already-unequal property rights!',
          primarySource: 'John Locke, Second Treatise of Civil Government, Ch. 5 (§§36–51, Sherman Ed.)',
          recallAnchor: 'Invention of **non-spoilable Money** + **higher commercial yield (`day-labourer vs. King`)** + **tacit consent to inequality (§50)** → justifies **pre-political capitalist accumulation**.',
        },
        {
          id: 'u2_c3',
          name: 'Possessive Individualism, Colonial Enclosure & Natural Rights Debates',
          tier: 'Advanced',
          simpleBasicsHi:
            'Locke के Chapter 5 के एक ही सिक्के के दो पहलू हैं: एक तरफ यह निरंकुश राजाओं से आम नागरिकों की संपत्ति बचाने वाली ढाल बना, तो दूसरी तरफ इसी ने **agrarian capitalism** और **colonial enclosure** को सही ठहराने के तर्क दिए। यह कहकर कि जो जमीन ’खेती से सुधारी’ (**improved**) नहीं गई वह अभी भी खाली पड़ी है, यूरोपीय विचारकों ने दुनिया भर के मूल निवासियों की जमीनों पर कब्जे को जायज ठहराया।',
          simpleDeepHi:
            'बीसवीं सदी के सिद्धांत इसे तीन कोणों से परखते हैं: **C. B. Macpherson** इसे **’Possessive Individualism’** कहते हैं क्योंकि Locke पहले मेहनत की बराबरी से शुरू करके अंत में बिना मेहनत किए वेतन पर काम कराने वाले पूंजीवाद को सही ठहराते हैं। वहीं **Tully** और postcolonial आलोचक दिखाते हैं कि Locke के **’waste land’** (`§37`) के तर्क ने **terra nullius** की औपनिवेशिक नीति को मजबूत वैचारिक हथियार दिया।',
          layer1_whatIsIt:
            'Examining Unit 2’s twin themes (**Concept of Property** + **Emergence of Capitalism**) through twentieth-century political theory reveals how **Locke’s Chapter 5** simultaneously laid the cornerstone for **liberal limited government** (*natural rights curbing royal confiscation*) AND provided the ideological engine for **agrarian capitalism and settler colonialism** via **"possessive individualism"** and **"agricultural improvement."**',
          layer2_whyItMattersAndAnalogy:
            'Look at two sides of one coin stamped in 1689: **Side A (Anti-Tyranny Shield)** told King James II and authoritarian monarchs, *"Hands off citizens’ homes, farms, and bodies—property existed by human labor BEFORE you sat on the throne!"* **Side B (Enclosure & Empire)** told English cottagers losing common grazing fields and Indigenous Americans practicing seasonal hunting-gardening, *"Unless you fence soil into European commercial farms yielding money-rent, it remains ’unimproved waste’ up for our taking!"* Seeing *both* sides together unlocks modern capitalism’s deepest legal paradox.',
          layer3_deepMechanism:
            'Synthesize three critical frameworks illuminating Locke’s Chapter 5 (**DU Unit 2 Topics & Suggested Readings**):\n**(1) Macpherson’s "Possessive Individualism":** Locke starts out sounding fiercely egalitarian (*"each owns his own labor, leave enough for all"*), yet steadily removes **all three natural barriers**: wage-labor transfers (`§28`), infinite money-hoarding (`§46–50`), and productivity multipliers (`§37`) transform Locke’s individual from a modest self-sufficient tiller into a **rational market-accumulator** alongside a growing class of landless wage-workers.\n**(2) Colonial Logic of "Waste" & *Terra Nullius*:** Locke repeatedly invokes **"the wild woods and uncultivated waste of America"** (`§37–49`) where *"an acre in Devonshire yields more than a thousand acres in America"*—defining **"improvement"** exclusively through **settled European market agriculture**, invisibilizing indigenous land stewardship to morally authorize settler appropriation.\n**(3) Liberal Property Defenders vs. Left/Civic Critics (*Nozick, Rawls, Waldron, Tully*):** Contemporary libertarians (*Nozick*) tighten Locke’s *sufficiency proviso* to bar monopolies worsening others’ baseline, while **Marx (Unit 3)** and **Engels** prove once land and factories are privately monopolized, the "self-ownership" of a propertyless worker turns into formal coercion (*work for an owner or starve!*).',
          layer4_dialecticalObjections:
            'Revisionist historians like **Jeremy Waldron** and **A. John Simmons** push back against Macpherson’s "capitalist apologist" label: look closely at Locke’s *First Treatise* §42 (*principle of **Charity***: desperate starving people hold a natural right to surplus goods of the wealthy!) and Ch. 5’s repeated insistence on **useful social benefit**—arguing Locke was far more concerned with curbing feudal aristocratic laziness than endorsing ruthless laissez-faire exploitation. Even so, Ch. 5’s monetary transition (`§46–50`) unmistakably unleashes unlimited commercial inequality without democratic consent.',
          layer5_expertFrontierAndTrap:
            'Nuanced Synthesis for DU Exams: When asked whether Lockean property supports **capitalism** or **welfare limits**, never give a flat one-sided caricature! Anchor your answer cleanly in **Ch. 5’s two distinct stages**: **(Stage 1: Pre-Monetary)** strictly small-scale egalitarian limits (*no waste, enough-and-as-good*); **(Stage 2: Post-Monetary)** tacit consent unlocks unlimited commercial accumulation, servant wage-appropriation (`§28`), and imperial *"improvement"* claims (`§37–41`)—inviting the Macpherson/Engels critique.',
          primarySource: 'Locke (Ch. 5); Engels (Suggested Reading Ch. V); Macpherson & Tully critiques of capitalist enclosure',
          recallAnchor: 'Stage 1 (**Pre-Money**: bounded egalitarian labor) vs. Stage 2 (**Post-Money**: unequal accumulation, `§28` wage-transfer, `§37` colonial "improvement").',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Locke’s Two-Stage Argument From Original Common to Unequal Accumulation',
          proponent: 'John Locke',
          sourceWork: 'Second Treatise of Civil Government, Ch. 5 ("Of Property", Sherman Ed.)',
          premises: [
            'P1: Every individual holds an innate property right in **their own person and bodily labor** (`§27`); mixing owned labor with unowned nature creates exclusive right without requiring humanity’s impossible global consent (`§28`).',
            'P2: Prior to currency, natural morality limits appropriation strictly by **non-spoilage (`§31`)** and leaving **"enough and as good"** (`§27`).',
            'P3: Humanity’s **tacit, voluntary consent to durable money (gold/silver)** removes perishability barriers while privatized commercial farms vastly expand absolute societal sustenance (*even for English day-laborers*, `§37–41`).',
          ],
          bridgeRule: 'Tacit Monetary Consent Principle (`§50`): Accepting money in exchange automatically validates the inevitable consequence of money—unequal, unlimited accumulation prior to political legislation.',
          conclusion: 'C: Pre-political private property originates legitimately through labor and evolves legitimately into large-scale **unequal commercial ownership**, which civil governments exist fundamentally to protect.',
          classicObjection: 'Nozick ridicules "labor-mixing" (`tomato juice in the ocean`), while **C. B. Macpherson & Marxists** expose how `§28` (*"turfs my servant has cut"*) smuggles wage-exploitation directly into supposedly equal natural law.',
          counterReply: 'Lockean defenders interpret labor-mixing as **value-adding improvement** tied to human preservation (`First Treatise §42` charity curb), though its colonial erasure of non-European stewardship (`America as "waste"`) remains deeply problematic.',
          simpleSummaryHi:
            'हर इंसान अपने शरीर और अपनी मेहनत (*bodily labor*) का मालिक है (`§27`), इसलिए बिना सबकी लिखित इजाज़त लिए ही किसी साझा प्राकृतिक चीज़ में अपनी मेहनत मिलाने से उस पर निजी अधिकार बन जाता है। शुरुआत में इस पर दो नैतिक रोक थीं—कोई चीज़ सड़ने-बर्बाद न होने दी जाए (`§31`) और दूसरों के लिए ‘काफी और उतना ही अच्छा’ छोड़ दिया जाए (`§27`)। लेकिन जब लोगों ने बिना सड़े टिकने वाले सोने-चांदी (पैसे) की कीमत पर मौन सहमति (`tacit consent, §50`) दे दी, तो सड़ने की रोक खत्म हो गई और व्यावसायिक खेती की बढ़ी हुई पैदावार से भारी असमान संपत्ति का रास्ता खुल गया; Nozick के ‘समुद्र में टमाटर के रस’ वाले मज़ाक पर समर्थक इसे मूल्य बढ़ाने वाले सुधार के रूप में देखते हैं।',
        },
        {
          id: 'u2_a2',
          title: 'Marxist / Possessive-Individualist Critique of Naturalized Property Rights',
          proponent: 'C. B. Macpherson & Friedrich Engels (on Locke Ch. 5)',
          sourceWork: 'Macpherson, Possessive Individualism; Engels (DU Unit 2 Suggested Readings)',
          premises: [
            'P1: Pre-monetary Lockean equality depends entirely on open unappropriated commons where every able person can independently apply labor to natural resources.',
            'P2: Once money and enclosure exhaust common land (`converting "America" or rural commons into fenced private estates`), non-owners retain zero independent means to live by mixing labor with earth.',
            'P3: Locke’s `§28` formula treating **a servant’s cut turfs as the master’s property** presupposes alienated wage-labor as already natural—forcing propertyless citizens to sell labor-power to owners.',
          ],
          bridgeRule: 'Structural Transformation Rule: Formal equality in self-ownership (`"I own my hands"`) flips into substantive class domination once material resources (`land & capital`) are wholly monopolized privately.',
          conclusion: 'C: Locke’s natural-rights property theory quietly **naturalizes historical capitalist class relations** inside the State of Nature rather than expressing timeless neutral justice.',
          classicObjection: 'Liberal defenders note Locke’s productivity multiplier (`§37`) leaves landless workers materially wealthier in calories and shelter than independent non-commercial gatherers.',
          counterReply: 'Critics reply that absolute caloric output ignores **political dependency, loss of autonomy, and colonial dispossession**, proving money alters power asymmetry qualitatively rather than merely boosting grain.',
          simpleSummaryHi:
            'Locke के शुरुआती नियम तभी बराबरी दे सकते थे जब चारों ओर खाली साझा ज़मीन बची हो, लेकिन पैसे और बाड़बंदी ने जब आम ज़मीन और ‘America’ जैसे इलाकों को निजी जायदाद में बदल दिया तो बिना ज़मीन वालों के पास आज़ाद गुज़ारे का कोई रास्ता नहीं बचा। खासकर `§28` में जब Locke लिखते हैं कि *‘मेरे नौकर के काटे हुए घास के ढेर’* भी मेरी संपत्ति हैं, तो वे राज्य बनने से पहले ही मजदूरी की खरीद-फरोख्त को प्राकृतिक मान लेते हैं। भले ही उदारवादी कहें कि व्यावसायिक खेती से गरीब मजदूर को भी ज़्यादा कैलोरी मिलती है (`§37`), पर आलोचक दिखाते हैं कि इससे राजनीतिक निर्भरता, आज़ादी की हानि और उपनिवेशी बेदखली छिपाई जाती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Labor-Mixing Theory of Property',
          tradition: 'Lockean Natural Rights (Ch. 5, §§27–28)',
          literalMeaning: 'Extending self-ownership to external goods via effort',
          technicalMeaning: 'Because every agent owns their body and labor, mixing physical effort with unowned common goods creates valid private ownership without needing humanity’s express collective permission.',
          simpleMeaningHi:
            'चूंकि हर व्यक्ति अपने शरीर और श्रम का मालिक है, इसलिए अनमिली प्राकृतिक चीज़ों में अपनी मेहनत जोड़ देने से बिना पूरी दुनिया की लिखित मंजूरी लिए उन पर वैध निजी संपत्ति बन जाती है। यह Filmer या Grotius के सर्वसम्मति वाले सिद्धांत से अलग है।',
          contrastTerm: 'Express Universal Consent Theory (Filmer/Grotius)',
          sourceAnchor: 'Locke, Second Treatise, Ch. 5, §§25–30',
        },
        {
          term: 'The Lockean Provisos (Sufficiency & Non-Spoilage)',
          tradition: 'Lockean Natural Law (Ch. 5, §§27, 31)',
          literalMeaning: 'Moral ceilings on primitive private appropriation',
          technicalMeaning: 'Early limits requiring appropriators to leave **"enough, and as good"** for others and never let harvested goods **spoil or waste** (`both later transcended by durable money`).',
          simpleMeaningHi:
            'पैसे से पहले की दो प्राकृतिक सीमाएं: अपने इस्तेमाल के लिए उतना ही लो कि कुछ **सड़े-बर्बाद न हो** और दूसरों के लिए **‘काफी और उतना ही अच्छा’** बचा रहे—जिन्हें बाद में टिकाऊ पैसा पार कर जाता है।',
          contrastTerm: 'Unlimited Post-Monetary Accumulation',
          sourceAnchor: 'Locke, Second Treatise, Ch. 5, §§27, 31–36',
        },
        {
          term: 'Tacit Consent to Money',
          tradition: 'Lockean Political Economy (Ch. 5, §§46–50)',
          literalMeaning: 'Unspoken global agreement creating unequal wealth',
          technicalMeaning: 'Assigning durable exchange value to scarce gold/silver coins, enabling hoardable wealth that neither rots nor violates initial natural bounds—pre-politically legitimating inequality.',
          simpleMeaningHi:
            'सोने-चांदी के सिक्कों को टिकाऊ कीमत देने पर लोगों की अनकही वैश्विक सहमति, जिससे बिना अनाज सड़ाए असीमित दौलत जमा करना और राज्य बनने से पहले ही असमान संपत्ति रखना वैध बन जाता है।',
          contrastTerm: 'Explicit Express Political Contract',
          sourceAnchor: 'Locke, Second Treatise, Ch. 5, §§46–50',
        },
        {
          term: 'Possessive Individualism & Colonial "Waste"',
          tradition: 'Critical Political Economy (Macpherson / Postcolonial Readings)',
          literalMeaning: 'Self as proprietor + delegitimized non-commercial commons',
          technicalMeaning: 'Critique showing Locke treats humans fundamentally as self-owning market proprietors (`§28 servant-turfs`) while branding unenclosed Indigenous territories as `"waste"` (`§37–41`) open to commercial appropriation.',
          simpleMeaningHi:
            'यह आलोचना कि Locke इंसान को बाज़ार के मालिक की तरह देखते हैं (`§28` में नौकर के काटे घास का मालिक बनना) और गैर-यूरोपीय आदिवासियों की बिना बाड़ वाली ज़मीनों को ‘बेकार’ (*waste*, `§37–41`) बताकर उपनिवेशी कब्ज़े का रास्ता खोलते हैं।',
          contrastTerm: 'Civic Common Goods / Indigenous Stewardship',
          sourceAnchor: 'Locke Ch. 5; DU Unit 2 Topics & Engels Suggested Reading',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: INDIVIDUAL AND COMMON GOOD
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Individual and Common Good',
      whatThisUnitCovers:
        'This unit examines the profound debate over **labor, distributive justice, the moral subject, and the priority of Right over Common Good** through **Karl Marx’s *Critique of the Gotha Programme*** (1875; Carver ed., pp. 208–226) and **Michael Sandel’s *Liberalism and the Limits of Justice*** (Ch. 1, *"Justice and the Moral Subject"*, 1998)—confronting *both* naive socialist slogans and John Rawls’s liberal **"unencumbered self."**',
      simpleIntro:
        'When we judge whether a society is fair, should we picture an isolated individual choosing rules alone, or recognize that we are born inside families, histories, and shared work? This unit stages two powerful challenges to standard liberal individualism. First, Karl Marx criticizes a popular socialist slogan—’equal right to the full fruits of labor’—showing why measuring unequal people by one identical ruler still creates unfairness, and sketching a higher stage: ’From each according to ability, to each according to need!’ Then Michael Sandel challenges John Rawls’s theory of justice, arguing humans are not free-floating ghosts detached from community ties.',
      simpleIntroHi:
        'जब हम तय करते हैं कि कोई समाज न्यायपूर्ण है या नहीं, तो क्या हमें ऐसे अकेले व्यक्तियों की कल्पना करनी चाहिए जो बिना किसी रिश्ते के नियम चुनते हैं, या यह मानना चाहिए कि हम परिवार, इतिहास और साझा काम के बीच जन्म लेते हैं? यह unit उदारवाद को दो बड़ी चुनौतियाँ देती है। पहले **Karl Marx** इस नारे को काटते हैं कि ’मजदूर को पूरी कमाई मिले’, दिखाते हुए कि एक जैसे पैमाने से अलग लोगों को नापना भी अन्याय है—और असल लक्ष्य है ’अपनी क्षमता के अनुसार काम, अपनी जरूरत के अनुसार मिलना’। फिर **Michael Sandel** John Rawls के **’unencumbered self’** पर सवाल उठाते हैं।',
      readingGuides: [
        {
          citation: 'Karl Marx — Critique of the Gotha Programme (Carver Ed., 1996, pp. 208–226)',
          simpleTakeaway:
            'Marx slams lazy slogans claiming ’workers should get 100% of what they produce,’ pointing out that society must first set aside funds for repairs, schools, healthcare, and people unable to work. He even critiques ’equal pay for equal work,’ because a healthy single worker and a parent with three sick kids still end up unequally off—leading to his famous ideal based on ability and genuine need.',
          deepInsight:
            'Marx dismantles Lassallean distributionism by insisting that nature alongside labor is the source of use-values, detailing necessary social deductions before distribution. Crucially, he distinguishes the first phase of communism (still marked by bourgeois ’equal right,’ applying an abstract measure to unequal individuals) from the higher phase transcending the narrow horizon of bourgeois right altogether.',
          simpleTakeawayHi:
            'Marx उन अधूरे समाजवादियों के नारों को तोड़ते हैं जो कहते हैं कि मजदूर को अपनी पैदावार का 100% हिस्सा मिलना चाहिए। वे याद दिलाते हैं कि पहले मशीनों की मरम्मत, स्कूलों, अस्पतालों और काम न कर पाने वालों के लिए हिस्सा अलग रखना पड़ता है। यहाँ तक कि ’बराबर काम के बराबर पैसे’ भी अधूरा है, क्योंकि एक अकेले स्वस्थ मजदूर और तीन बीमार बच्चों वाले पिता की जरूरतें बराबर नहीं होतीं।',
          deepInsightHi:
            'Marx Lassalle के distributionism को यह कहकर खारिज करते हैं कि श्रम के साथ **nature** भी use-values का उतना ही बड़ा स्रोत है, और वितरण से पहले अनिवार्य **social deductions** गिनाते हैं। सबसे अहम, वे **first phase of communism** (जो अभी भी बुर्जुआ **equal right** यानी असमान लोगों पर एक समान मापदंड से बंधा है) को **higher phase** से अलग करते हैं जो इस संकीर्ण दायरे से आगे जाता है।',
        },
        {
          citation: 'Michael Sandel — Liberalism and the Limits of Justice (Ch. 1, 1998)',
          simpleTakeaway:
            'John Rawls famously asked us to imagine designing a fair society behind a ’veil of ignorance,’ where we don’t know our talents, family, or values. Sandel pushes back: can a real person strip away every friendship, heritage, and moral commitment and still be you? He argues that picturing an ’unencumbered self’ misses how deep community attachments shape who we are.',
          deepInsight:
            'Sandel’s communitarian critique targets Rawlsian deontological liberalism’s priority of the right over the good and its underlying Kantian philosophical anthropology. By diagnosing Rawls’s subject as an ’unencumbered self’—antecedently individuated prior to its ends—Sandel argues that moral identity and civic obligations like solidarity depend on constitutive attachments liberalism cannot coherently theorize.',
          simpleTakeawayHi:
            'John Rawls ने हमें एक **’veil of ignorance’** के पीछे बैठकर न्याय के नियम बनाने को कहा था—जहाँ हमें अपनी जाति, परिवार, हुनर या जीवन मूल्य कुछ न पता हों। Sandel पूछते हैं: क्या कोई असली इंसान अपनी सारी दोस्ती, संस्कृति और नैतिक जुड़ावों को उतारकर भी वही इंसान बचा रह सकता है? वे दिखाते हैं कि ऐसा **’unencumbered self’** उन सामुदायिक रिश्तों को नहीं समझ सकता जो हमें सच में गढ़ते हैं।',
          deepInsightHi:
            'Sandel की **communitarian critique** Rawls के deontological liberalism—खासकर ’good’ के ऊपर ’right’ की प्राथमिकता और उसके पीछे की Kantian anthropology—को निशाना बनाती है। Rawls के विषय को पहले से अलग बने हुए **’unencumbered self’** के रूप में पकड़ते हुए Sandel तर्क देते हैं कि नैतिक पहचान और **solidarity** जैसे कर्तव्य उन्हीं गहरे **constitutive attachments** पर टिकते हैं जिन्हें उदारवाद समझ नहीं पाता।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Marx: Critique of the Gotha Programme — Nature, Value & Necessary Deductions',
          tier: 'Basic',
          simpleBasicsHi:
            '**Critique of the Gotha Programme** में Marx पहले ही वाक्य से सुधार शुरू करते हैं: सारा धन केवल मेहनत से नहीं बनता—**Nature** भी उतनी ही जरूरी है, वरना बिना जमीन और औजारों के मजदूर भूखा मरेगा। साथ ही, कोई भी समाज पूरी कमाई (’undiminished proceeds’) नहीं बांट सकता: सोचिए अगर एक बेकरी सहकारी समिति सारी कमाई बांट दे, तो ओवन टूटने पर मरम्मत, आटे, स्कूल या बूढ़े-बीमार लोगों के लिए पैसा कहाँ से आएगा?',
          simpleDeepHi:
            'Section I (pp. 208–216) में Marx Lassalle के दोहरे भ्रम को तोड़ते हैं: पहला, श्रम को कोई ’अलौकिक शक्ति’ मानना पूंजीपतियों के नियंत्रण वाले प्राकृतिक संसाधनों को अनदेखा करना है। दूसरा, वितरण से पहले दो बड़े **social deductions** अनिवार्य हैं—आर्थिक (खराब मशीनें बदलना, विस्तार, आपदा फंड) और सामाजिक (प्रशासन, **schools, healthcare**, और असमर्थ लोगों की देखभाल)।',
          layer1_whatIsIt:
            'In his razor-sharp 1875 marginal notes (*"Critique of the Gotha Programme"*, Carver ed., pp. 208–226), Karl Marx tears apart the sloppy draft platform uniting German socialists around Ferdinand Lassalle’s slogans. Opening immediately on sentence one, Marx rejects **"Labor is the source of all wealth"**: **Nature is just as much the source of use-values** (raw soil, sunlight, minerals) as labor, which itself is simply a natural force! Equally, he explodes the naive demand for **"the undiminished proceeds of labor,"** proving any viable socialist society *must* deduct capital replacement, disaster insurance, schools, healthcare, and solidarity funds first.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a cooperative bakery workers’ council declaring: *"From tomorrow, every baker keeps 100% of the undiminished bread money—zero deductions!"* Sounds wonderfully generous until week two, when the oven breaks with zero repair budget, flour isn’t bought, injured bakers starve without sick pay, and village schools close! Marx exposes how romantic *"undiminished proceeds"* slogans ignore basic economic reproduction: what gets taken from an individual worker’s direct pay envelope in **communal funds** returns indirectly to benefit the community as a social member.',
          layer3_deepMechanism:
            'Trace Marx’s surgical economic corrections in **Section I** (*pp. 208–216*):\n**(1) Nature + Labor (`Refuting Lassalle`):** Only someone crediting labor with *"supernatural creative power"* ignores that a worker owning zero land/tools (`no natural access`) must become the **slave** of whoever monopolized Nature’s material conditions!\n**(2) Six Mandatory Social Deductions Before Individual Consumption:**\n- *Economic/Production Deductions:* (i) replacing consumed means of production, (ii) expanding production, (iii) reserve/insurance funds against accidents and natural calamities.\n- *Collective Consumption Deductions:* (iv) general administration costs not directly tied to production, (v) funds for common satisfaction of needs (**schools, health services**—which grow dramatically vs. old society!), and (vi) funds for those unable to work.\n**(3) Critique of the "Iron Law of Wages" & *"Equal Distribution"* Talk:** Marx warns against obsessing strictly over *"distribution"* as if modes of production were fixed natural laws—distribution is **always a consequence of who owns the conditions of production**!',
          layer4_dialecticalObjections:
            'Reformist social democrats and market socialists argue that **Marx’s central planning deductions** overlook how large industrial economies allocate scarce capital efficiently without market pricing signals (Hayek’s calculation problem), while non-Marxists note *"administrative costs not belonging to production"* ballooned disastrously inside twentieth-century Soviet bureaucracy rather than *"steadily diminishing"* as Marx optimistically predicted!',
          layer5_expertFrontierAndTrap:
            'Classic *Gotha* Exam Trap: **NEVER attribute `"Labor is the source of ALL wealth"` to Karl Marx!** That famous sentence comes from **Ferdinand Lassalle’s *Gotha* draft**, and Marx opens his *Critique* specifically by refuting it (*"Labor is NOT the source of all wealth. Nature is just as much the source of use-values!"*)—distinguishing material **wealth (use-values)** from capitalist **exchange-value**!',
          primarySource: 'Karl Marx, "Critique of the Gotha Programme" (in Carver Ed., 1996, pp. 208–226)',
          recallAnchor: 'Marx corrects *Gotha* Day 1: **Nature + Labor** make wealth (`use-values`); **"Undiminished proceeds"** is economic nonsense—mandatory deductions fund **reproduction, schools, clinics, non-able care**.',
        },
        {
          id: 'u3_c2',
          name: 'Marx’s Two Phases of Communist Society & Critique of "Equal Right"',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Marx पूंजीवाद के बाद के समाज के **दो चरण** बताते हैं। **पहले चरण** में सबको काम के घंटों के हिसाब से बराबर मिलता है—पर सोचिए, दो मजदूर 8 घंटे काम करके `₹1000` पाते हैं, लेकिन एक अविवाहित और सेहतमंद है जबकि दूसरे पर चार बीमार बच्चों का बोझ है! यानी बराबर का हक (**Equal Right**) असमान लोगों पर लागू होकर फिर से असमानता ही पैदा करता है। इसलिए **दूसरे चरण** में समाज इस संकीर्ण नियम से आगे बढ़कर **’From each according to ability, to each according to need!’** तक जाता है।',
          simpleDeepHi:
            '**Lower Phase** अभी भी पूंजीवादी समाज के जन्मजात निशानों (’birthmarks’) से जुड़ा रहता है क्योंकि यहाँ एक जैसा श्रम-पैमाना (**bourgeois equal right**) लागू होता है, जो स्वाभाविक शारीरिक अंतरों और पारिवारिक जिम्मेदारियों को नजरअंदाज करता है। **Higher Phase** तब आता है जब मानसिक और शारीरिक श्रम का फर्क मिट जाता है, काम बोझ के बजाय जीवन की पहली जरूरत (**prime want**) बन जाता है और समृद्धि के साथ आवश्यकतानुसार वितरण संभव होता है।',
          layer1_whatIsIt:
            'In the culminating philosophical passage of Section I (*Gotha Programme*), Marx constructs an astonishingly subtle critique of **egalitarian "Equal Right"** across **two historical phases of post-capitalist society**: in the **first (lower) phase**, emerging freshly stained from capitalist birthmarks, workers receive vouchers proportional to labor contributed (**equal standard of labor**)—which Marx exposes as still **bourgeois right** in essence because unequal people yield unequal well-being! Only in a **higher phase** does society cross *"the narrow horizon of bourgeois right"* to inscribe: **"From each according to his ability, to each according to his needs!"**',
          layer2_whyItMattersAndAnalogy:
            'Suppose two factory coworkers work the exact same 8-hour shift for identical ₹1,000 pay (**strict "equal right"** applied identically!). Yet Worker A is physically rugged and single with zero dependents, while Worker B has chronic illness and four dependent children! Giving *both* identical ₹1,000 shares under one uniform yardstick actually leaves Worker B impoverished while Worker A thrives—proving **strict "equal measurement" produces real *inequality*** whenever applied to physically and family-unequal human beings! Real justice must measure **differently** according to **need**, not rigid identical meters!',
          layer3_deepMechanism:
            'Contrast Marx’s **Two Phases of Communism** cleanly:\n- **First / Lower Phase (Freshly Born From Capitalism):** Private capital ownership is abolished, yet society still bears old economic and moral *"birthmarks"*. Each producer receives back (after social deductions) a certificate proving `X` hours of labor contributed, withdrawing consumption goods costing equal labor (`exchange of equivalents`). Why is **even this triumph still flawed ("bourgeois right")**? Because **"right by its very nature can consist only in the application of an equal standard"**: treating individuals exclusively as abstract **"workers"** ignores unequal stamina, marital status, and family size—making equal right *"a right of inequality, in its content, like every right!"*\n- **Higher Phase of Communist Society (`Prerequisites`):** Crossing beyond *"bourgeois right"* requires **three transformed material and cultural preconditions**:\n  1. Disappearance of the **enslaving subordination of the individual to the division of labor** (*ending the rift between mental and physical labor*);\n  2. **Labor ceasing to be merely a means of life and becoming *"life’s prime want"*** (*creative flourishing*);\n  3. All-round development of individuals overflowing **the springs of cooperative wealth**.\n  Only *then* can society replace uniform contribution-metrics with: **"From each according to his ability, to each according to his needs!"**',
          layer4_dialecticalObjections:
            'Analytic political theorists (**G. A. Cohen**, **Allen Wood**) highlight a gripping internal paradox inside Marx’s view of **Justice**: if *"equal right"* is inevitably an instrument of inequality (`bourgeois horizon`), is Higher Communism *"beyond justice altogether"* (Hume’s *circumstances of justice* cured by super-abundance!) OR is *"to each according to need"* a **higher principle of socialist justice** that Marx misdescribed only because he equated `"right"` narrowly with bourgeois legal rules? Meanwhile, liberal economists warn scarcity never vanishes completely enough to retire allocation rules peacefully.',
          layer5_expertFrontierAndTrap:
            'Precision Quote & Concept Guard: **Notice TWO subtle *Gotha* facts students constantly get backwards:** **(1)** In the **First Phase** of communism, individuals do **NOT** receive whatever they need—they are still paid **strictly proportionally to labor contributed** (*after* collective deductions); **(2)** Marx explicitly proves why **every abstract "equal right" (`treating unequals identically`) structurally generates real inequality**—precisely why pure formal equality must eventually be transcended!',
          primarySource: 'Karl Marx, "Critique of the Gotha Programme" (1996, pp. 214–216)',
          recallAnchor: '**Phase 1**: Labor-equivalent vouchers = still **Bourgeois Equal Right** (`unequal people → unequal outcomes`). **Phase 2**: Ends mental/manual split, labor = **prime want** → **Ability to Needs**.',
        },
        {
          id: 'u3_c3',
          name: 'Michael Sandel: Communitarian Critique of Rawls’s "Unencumbered Self" (Ch. 1)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Rawls का प्रसिद्ध वाक्य है: ’न्याय सामाजिक संस्थाओं का पहला गुण है’ (**Priority of Right over Good**)। लेकिन Sandel पूछते हैं कि अगर एक प्यार करने वाले परिवार में भी हर भाई-बहन हर वक्त कोर्ट के नियम गिनाकर ’50% सोफे का हक’ मांगने लगे, तो क्या वह परिवार खुशहाल होगा या वहां कोई रिश्ता टूट चुका है? Sandel कहते हैं कि Rawls का नियम मानता है कि इंसान अपने रिश्तों और मूल्यों से पहले ही अकेला बना हुआ (**unencumbered self**) है।',
          simpleDeepHi:
            'Sandel Chapter 1 में दिखाते हैं कि Rawls का subject पहले से तय **antecedently individuated** है—जिसके लिए उसके उद्देश्य और सामुदायिक लगाव बस पहने जाने वाले कपड़ों की तरह हैं जिन्हें वह कभी भी उतार सकता है। लेकिन कई नैतिक जिम्मेदारियाँ (जैसे परिवार, देश या दोस्ती के प्रति निष्ठा) हमारी पहचान का अंदरूनी हिस्सा (**constitutive commitments**) होती हैं, और हर जगह कड़क न्याय को सबसे ऊपर रखने से आत्मीयता व उदारता की जगह छिन जाती है।',
          layer1_whatIsIt:
            'In Chapter 1 (*"Justice and the Moral Subject"*) of *Liberalism and the Limits of Justice* (1998), communitarian philosopher Michael Sandel attacks the philosophical bedrock of twentieth-century deontological liberalism—specifically **John Rawls’s *A Theory of Justice*** (*Suggested Reading*). Rawls famously declares *"Justice is the first virtue of social institutions"* and argues **"the Right is prior to the Good"** (rights cannot be traded away for collective happiness). Sandel demonstrates that prioritizing Justice so absolutely presupposes an incoherent theory of personhood: an **"unencumbered self"** standing entirely detached from its deepest attachments, roles, and community goods!',
          layer2_whyItMattersAndAnalogy:
            'Picture a loving family or deep lifelong civic friendship governed *exclusively* by strict courtroom legal contracts and Rawlsian justice claims (`"Excuse me, brother, Article 4 of the Fair Shares Principle entitles me to 50% of the sofa"`!). Sandel notes two sharp truths (**challenging Rawls following Hume’s *circumstances of justice***): **(1)** In a loving family overflowing with shared affection (*nobler common virtues*), insisting coldly on strict legal *rights* signals a **moral breakdown**, NOT society’s highest virtue! **(2)** Even worse, imagine trying to decide *"who you truly are"* stripped completely bare of your mother tongue, family history, moral convictions, and heritage (**Rawls’s Veil of Ignorance**): what remains is a ghostly empty chooser making completely arbitrary consumer whims!',
          layer3_deepMechanism:
            'Reconstruct Sandel’s **three incisive arguments** in Chapter 1 against **Deontological Liberalism**:\n**(1) Two Reasons Rawls Claims "Justice Is First Virtue":** First *morally* (**anti-utilitarianism**: sacrificing one innocent person to boost majority pleasure is wrong); second *epistemologically/metaphysically* (grounded in a Kantian *"subject prior to its ends"*).\n**(2) The "Unencumbered Self" Paradox (`Plurality vs. Unity`):** Rawls writes famously: *"The self is **prior to the ends** which are affirmed by it."* For an unencumbered agent inside the **Original Position** (choosing principles behind a Veil of Ignorance knowing *nothing* about their actual values, religious beliefs, class, or loves), values look like mere optional *"possessions"* (`like shirts I put on or take off without changing *who I am*`). Sandel counters with a devastating dilemma: **either** a person’s deepest commitments (`faith, solidarity, family`) are **constitutive** of their identity (*contradicting Rawls’s detached chooser!*), **or** an unattached chooser lacks *any* substantive criterion to prefer one life plan over another (*reductive voluntarism/arbitrariness*)!\n**(3) Justice as a "Remedial" Virtue, Not Absolute Crown:** Drawing on Hume’s *circumstances of justice* (scarcity + limited generosity), Sandel argues **Justice is only a *remedial* virtue**—needed most urgently when benevolence, fraternity, and shared **common goods** weaken! Making *"Justice without shared Good"* supreme mistakes repair-tools for the whole home.',
          layer4_dialecticalObjections:
            '**Rawlsians (*Political Liberalism*, 1993, and Kymlicka *Suggested Reading*)** answer Sandel briskly: **(1)** The *"Original Position"* is **strictly a political representation device**, NOT a weird metaphysical claim that humans actually float outside culture without mother tongues or loyalties! Saying *"I can step back and question any inherited belief"* does NOT mean *"I have zero attachments simultaneously."* **(2)** Even inside loving families and tight communities, oppressive patriarchal/caste injustices flourish whenever unchecked "benevolence" replaces enforceable **individual rights** (*Susan Moller Okin’s feminist critique supporting Rawls against communitarian nostalgia!*).',
          layer5_expertFrontierAndTrap:
            'Essential Chapter 1 Exam Distinction: **Sandel is NOT a Utilitarian criticizing Rawls!** Utilitarianism fails for Sandel *too* because it conflates all human beings into one giant pleasure-calculus (`failing to take the distinction between persons seriously`). Rather, Sandel rejects **BOTH** Utilitarianism (`the Good merely aggregates desire`) **AND** Deontological Liberalism (`Priority of Right via an Unencumbered Self`), proposing **Constitutive Community** where who I am includes *shared common goods* prior to contract!',
          primarySource: 'Michael Sandel, Liberalism and the Limits of Justice (1998, Ch. 1: "Justice and the Moral Subject")',
          recallAnchor: 'Rawlsian **Priority of Right over Good** requires an **"Unencumbered Self"** (`prior to its ends`). Sandel: strips **Constitutive Commitments** & turns **Justice** from remedial into tyrannical master.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Marx’s Two-Stage Critique of Equal Right in the Gotha Programme',
          proponent: 'Karl Marx',
          sourceWork: 'Critique of the Gotha Programme (1875; Carver Ed. 1996, pp. 208–226)',
          premises: [
            'P1: Wealth arises jointly from **Nature and Labor**; demanding *"undiminished proceeds of labor"* ignores unavoidable social deductions (capital replacement, insurance, schools, healthcare, non-working care).',
            'P2: In post-capitalist society’s **first phase**, individual consumption distributes via uniform labor-time equivalence (*each receives exact value of labor contributed after deductions*).',
            'P3: Yet human individuals differ radically in bodily health, family size, and stamina; applying **one identical equal yardstick (*bourgeois equal right*)** across unequal people necessarily produces **unequal real well-being**.',
          ],
          bridgeRule: 'Surpassing Formal Right Rule: Genuine equality beyond formal legal equivalence requires dismantling the enslaving division of labor and turning work into life’s prime creative need.',
          conclusion: 'C: True social liberation surpasses even equal labor-right in Communism’s **higher phase**: **"From each according to his ability, to each according to his needs!"**',
          classicObjection: 'Liberal and Austrian critics argue material abundance never removes scarcity cleanly, and centralized planning lacks market price signals (`Hayek`) while breeding unaccountable bureaucrats.',
          counterReply: 'Marx stresses democratic workers’ governance replacing state coercion while shrinking parasitic administration—treating the higher phase as historical horizon rather than an instant blueprint.',
          simpleSummaryHi:
            'संपत्ति केवल श्रम से नहीं बल्कि **प्रकृति और श्रम** दोनों से बनती है, और ‘श्रम का पूरा प्रतिफल’ मांगना अव्यावहारिक है क्योंकि बंटवारे से पहले मरम्मत, आपदा कोष, स्कूल, अस्पताल और बुजुर्गों के लिए कटौती करना ज़रूरी है। समाजवाद के पहले चरण में काम के घंटों के बराबर हक मिलता है, पर चूंकि इंसान सेहत, ताकत और परिवार के बोझ में अलग-अलग होते हैं, इसलिए एक जैसा बराबर पैमाना (*bourgeois equal right*) लगाने से असल जीवन फिर से असमान हो जाता है। इसलिए असली मुक्ति ऊंचे कम्युनिस्ट चरण में ही मिलेगी—जब श्रम जीवन की पहली ज़रूरत बन जाए और नियम बने: **‘हर किसी से उसकी क्षमता के अनुसार, हर किसी को उसकी ज़रूरत के अनुसार!’** (भले ही Hayek जैसे आलोचक इसे कमी और मूल्य-संकेतों के लिहाज से कठिन मानें)।',
        },
        {
          id: 'u3_a2',
          title: 'Sandel’s Argument Against Rawls’s Priority of the Right and Unencumbered Self',
          proponent: 'Michael Sandel',
          sourceWork: 'Liberalism and the Limits of Justice (1998, Ch. 1)',
          premises: [
            'P1: Deontological liberalism (*Rawls*) prioritizes **Right over Good** (`Justice as first virtue of institutions`) by requiring moral subjects to choose justice principles **strictly prior to knowing their personal ends, attachments, and values** (*Veil of Ignorance*).',
            'P2: A self radically detached from every constitutive attachment (**"unencumbered self"**) treats values merely as external possessions chosen arbitrarily rather than integral components of identity.',
            'P3: Moreover, under Humean *circumstances of justice*, calling in strict adversarial rights amidst loving families or deeply cohesive communities signals a **loss of higher communal virtues (*fraternity, shared love*)** rather than moral perfection.',
          ],
          bridgeRule: 'Constitutive Personhood Principle: If self-knowledge and deep moral agency depend partly on unchosen civic, familial, and historical commitments constituting *who we are*, neutral unencumbered choice cannot ground human solidarity.',
          conclusion: 'C: Justice is a vital **remedial** virtue rather than society’s absolute foundation; political philosophy must recognize **constitutive communities and shared common goods** alongside individual rights.',
          classicObjection: 'Kymlicka, Okin, and later Rawls (*Political Liberalism*) respond that **revisability of particular attachments** (*not total lack of attachments*) safeguards minorities and women from oppressive traditional "communities."',
          counterReply: 'Sandel agrees constitutive ties can become corrupt and demand critical scrutiny—yet argues meaningful moral critique draws upon *rival deeper shared goods*, never weightless procedural emptiness.',
          simpleSummaryHi:
            'Rawls का उदारवाद **Right को Good से ऊपर** रखता है और यह मानता है कि न्याय चुनने वाला व्यक्ति अपने सारे पारिवारिक, ऐतिहासिक और सामुदायिक बंधनों से बिल्कुल कटा हुआ एक **‘unencumbered self’** है। Sandel तर्क देते हैं कि अगर किसी व्यक्ति को उसके उन गहरे रिश्तों से काट दिया जाए जो उसे ‘वह’ बनाते हैं, तो उसकी पसंद मनमानी और खोखली हो जाएगी—और Hume की ‘circumstances of justice’ दिखाती है कि किसी प्यारे परिवार में जब लोग कठोर कानूनी अधिकारों की दुहाई देने लगें, तो वह नैतिक ऊंचाई नहीं बल्कि भाईचारे के टूटने की निशानी है। Kymlicka व बाद के Rawls के इस जवाब पर कि लोग अपने रिश्तों पर सवाल उठाकर उन्हें बदल भी सकते हैं, Sandel कहते हैं कि वह आलोचना भी हमारे ही गहरे साझा मूल्यों के भीतर से निकलती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Undiminished Proceeds of Labor (Critiqued)',
          tradition: 'Marx’s Critique of Lassalleanism (Gotha Programme)',
          literalMeaning: 'False demand for 100% raw wage return',
          technicalMeaning: 'Lassallean slogan demolished by Marx for ignoring essential collective deductions (**capital replacement, disaster reserves, education, healthcare, dependent care**) and erasing Nature’s share in wealth.',
          simpleMeaningHi:
            'Lassalle का वह नारा जिसे Marx यह दिखाकर खारिज करते हैं कि समाज को बांटने से पहले मशीनों की मरम्मत, आपदा कोष, शिक्षा, स्वास्थ्य और बुजुर्गों के लिए कटौती करना लाज़मी है—और दौलत में प्रकृति का हिस्सा भी बराबर होता है।',
          contrastTerm: 'Collective Social Deductions & Cooperative Returns',
          sourceAnchor: 'Marx, Critique of the Gotha Programme (1996, pp. 210–213)',
        },
        {
          term: 'Bourgeois "Equal Right" vs. Needs Principle',
          tradition: 'Marxist Political Theory (Gotha Section I)',
          literalMeaning: 'Uniform contribution metric vs. need-calibrated flourishing',
          technicalMeaning: 'Even Phase 1 socialism paying strictly per labor-hour remains trapped in **bourgeois right** because measuring *unequal* humans (health, dependents) by one uniform standard creates unequal lives—overcome only in Phase 2 (**Ability to Needs**).',
          simpleMeaningHi:
            'समाजवाद के पहले चरण में काम के घंटों के हिसाब से बराबर वेतन देना भी **bourgeois right** की छाप रखता है क्योंकि सेहत व परिवार में अलग-अलग लोगों पर एक ही पैमाना असमान नतीजे लाता है—जिसका हल ऊंचे चरण का ज़रूरत-सिद्धांत है।',
          contrastTerm: 'Formal Legal Symmetry',
          sourceAnchor: 'Marx, Critique of the Gotha Programme (1996, pp. 214–216)',
        },
        {
          term: 'Priority of the Right Over the Good',
          tradition: 'Deontological Liberalism (Rawls, analyzed by Sandel)',
          literalMeaning: 'Individual enforceable rights trump collective happiness goals',
          technicalMeaning: 'Kantian–Rawlsian tenet that fundamental principles of fair **Justice** constrain allowable pursuits of the **Good life**, resting on an autonomous subject prior to its ends.',
          simpleMeaningHi:
            'Kant और Rawls का सिद्धांत कि बुनियादी न्याय के अधिकार (*Right*) किसी भी सामूहिक खुशी या अच्छी ज़िंदगी की कल्पना (*Good*) से ऊपर और पहले आते हैं—जो किसी भी लक्ष्य से पहले खड़े स्वायत्त कर्ता की मांग करता है।',
          contrastTerm: 'Teleological Utilitarianism / Communitarian Common Good',
          sourceAnchor: 'Sandel, Liberalism and the Limits of Justice, Ch. 1 (1998)',
        },
        {
          term: 'The Unencumbered Self vs. Constitutive Community',
          tradition: 'Communitarian Critique (Michael Sandel)',
          literalMeaning: 'Detached chooser vs. embedded shared identity',
          technicalMeaning: 'Sandel’s diagnosis of Rawls’s moral agent behind the Veil of Ignorance—severed from constitutive loyalties (`family, culture, solidarity`), rendering Justice a purely **remedial** safeguard rather than relational fulfillment.',
          simpleMeaningHi:
            'Rawls के Veil of Ignorance के पीछे खड़े उस नैतिक कर्ता पर Sandel की टिप्पणी जिसे परिवार, संस्कृति और इतिहास जैसे गहरे बंधनों से काट दिया गया है—जिससे न्याय उच्चतम गुण के बजाय केवल एक मरम्मत करने वाला (*remedial*) उपाय रह जाता है।',
          contrastTerm: 'Thick Situated Selfhood',
          sourceAnchor: 'Sandel, Liberalism and the Limits of Justice, Ch. 1 (1998)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: POLITICS OF DIFFERENCE & RECOGNITION
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Politics of Difference & Recognition',
      whatThisUnitCovers:
        'This unit interrogates late-modern power, racialized abstraction, and structural marginalization via **three pathbreaking contemporary readings**: **Michel Foucault’s *"The Birth of Biopolitics"*** (1979 summary in Rabinow 1997, pp. 73–79—liberalism/neoliberalism as frugal *governmentality* and market *veridiction*), **Charles W. Mills’s *"Ideal Theory as Ideology"*** (*Hypatia* 2005, pp. 165–184—exposing Rawlsian abstraction over race and gender), and **Iris Marion Young’s *"Structural Injustice and the Politics of Difference"*** (2009, pp. 362–383).',
      simpleIntro:
        'Traditional political theories often imagine fair rules in an ideal world where everyone enters the room as equals. Yet look around real cities and clinics: why do market rules quietly steer how we see ourselves, why do polite ’ideal’ theories gloss over centuries of racial oppression, and why do people with disabilities or unpaid caregiving duties face unfair hurdles even when laws look neutral on paper? Here Michel Foucault shows how modern power manages populations through markets and health, Charles Mills exposes how ’ideal theory’ hides racial injustice, and Iris Marion Young argues for recognizing structural, group-based differences.',
      simpleIntroHi:
        'पुराने राजनीतिक सिद्धांत अक्सर एक ऐसी आदर्श दुनिया की कल्पना करते हैं जहाँ हर कोई बराबर खड़ा होकर नियम तय करता है। लेकिन असली शहरों और दफ्तरों में देखिए: बाजार के नियम हमारे जीने के तरीके को कैसे चलाते हैं, ’आदर्श न्याय’ की किताबें सदियों के नस्लीय अन्याय को क्यों अनदेखा कर देती हैं, और जब कानून कागज पर सबके लिए बराबर दिखता है तब भी दिव्यांग लोगों या देखभाल करने वालों के लिए रास्ते बंद क्यों मिलते हैं? यहाँ **Foucault**, **Charles Mills** और **Iris Marion Young** सत्ता और अन्याय के इन छिपे चेहरों को सामने लाते हैं।',
      readingGuides: [
        {
          citation: 'Michel Foucault — The Birth of Biopolitics (in Rabinow Ed., 1997, pp. 73–79)',
          simpleTakeaway:
            'Rather than asking simply whether liberalism gives us ’more freedom,’ Foucault treats it as a clever style of governing. Instead of a king shouting orders, modern society steers populations by watching birth rates, health, and especially market prices—turning the market into a judge of what counts as ’true’ or sensible policy, so governments manage lives while seeming to step back.',
          deepInsight:
            'In this 1979 Collège de France course summary, Foucault analyzes liberalism and neoliberalism not as timeless doctrines of liberty, but as historical arts of governmentality. He traces how political economy replaces juridical limits with the market as a site of veridiction (truth-production) and links these rationalities to biopolitics—the regulatory administration of population life.',
          simpleTakeawayHi:
            'यह पूछने के बजाय कि उदारवाद हमें ’ज्यादा आजादी’ देता है या नहीं, Foucault इसे **शासन करने की एक चतुर कला (governmentality)** की तरह देखते हैं। राजा की तरह हर बात पर हुक्म चलाने के बजाय, आधुनिक सरकारें जन्म दर, स्वास्थ्य और खासकर बाजार की कीमतों पर नजर रखकर लोगों को चलाती हैं—बाजार को यह तय करने वाला जज बना देती हैं कि कौन सी नीति ’सही’ है, ताकि पीछे हटने का दिखावा करते हुए भी जीवन पर पूरा काबू रहे।',
          deepInsightHi:
            '1979 के इस Collège de France सारांश में Foucault liberalism और neoliberalism को आज़ादी के शाश्वत सिद्धांतों के बजाय **arts of governmentality** के ऐतिहासिक रूप की तरह पढ़ते हैं। वे दिखाते हैं कि कैसे political economy ने कानूनी सीमाओं की जगह बाजार को **site of veridiction** (सत्य तय करने की जगह) बना दिया, और यही सोच आगे **biopolitics**—यानी पूरी आबादी के जीवन और सेहत के प्रबंधन—से जुड़ती है।',
        },
        {
          citation: 'Charles W. Mills — ’Ideal Theory as Ideology’ (Hypatia, 2005, pp. 165–184)',
          simpleTakeaway:
            'Imagine writing a guidebook for fair driving while pretending potholes, broken traffic lights, and reckless drivers don’t exist! Mills argues mainstream political philosophy does something similar: by focusing almost entirely on ’ideal’ societies, it ignores real histories of racism and patriarchy, quietly functioning as an ideology that protects privileged groups from fixing concrete injustices.',
          deepInsight:
            'Mills distinguishes legitimate abstraction from idealization—counterfactually assuming ideal capacities, absence of historical oppression, and strict compliance. He demonstrates how non-ideal theory is epistemologically and normatively indispensable for diagnosing white supremacy and patriarchy, arguing that Rawlsian ideal theory systematically sidelines rectificatory justice and naturalizes privileged social perspectives.',
          simpleTakeawayHi:
            'सोचिए कोई शहर में सही गाड़ी चलाने की ऐसी गाइडबुक लिखे जिसमें मान लिया जाए कि सड़क पर न कोई गड्ढा है, न टूटी लाइट और न कोई लापरवाह ड्राइवर! Charles Mills कहते हैं कि मुख्यधारा की political philosophy भी यही करती है: सिर्फ ’आदर्श’ समाजों की बात करके वह नस्लवाद और पितृसत्ता के असली इतिहास को दबा देती है, और अनजाने में एक ऐसी **ideology** बन जाती है जो ताकतवर लोगों को असली अन्याय सुधारने से बचाती है।',
          deepInsightHi:
            'Mills सही **abstraction** और खतरनाक **idealization** (जिसमें ऐतिहासिक उत्पीड़न की अनुपस्थिति और नियमों का पूरा पालन मान लिया जाता है) के बीच साफ लकीर खींचते हैं। वे साबित करते हैं कि white supremacy और patriarchy को समझने के लिए **non-ideal theory** जरूरी है, क्योंकि Rawlsian ideal theory सुधार और क्षतिपूर्ति के न्याय को हाशिये पर डालकर विशेषाधिकार प्राप्त नजरिए को सामान्य मान लेती है।',
        },
        {
          citation: 'Iris Marion Young — ’Structural Injustice and the Politics of Difference’ (2009, pp. 362–383)',
          simpleTakeaway:
            'Sometimes unfairness happens not because one villain broke a rule, but because housing costs, transit routes, and job norms stack up against certain groups—that is structural injustice. Young argues that pretending everyone is identical (’colorblind’ or ’gender-blind’) often worsens these gaps; genuine fairness requires noticing how people sit in different social positions and giving them real voice.',
          deepInsight:
            'Young differentiates two paradigms: the politics of positional difference (focusing on structural inequality tied to disability, gender, and the racialized division of labor) versus the politics of cultural difference (typified by Kymlicka’s liberal multiculturalism). Rejecting assimilationist ’difference-blind’ neutrality, she shows how group-conscious remedies address institutionalized norms that systematically disadvantage non-dominant bodies and roles.',
          simpleTakeawayHi:
            'कई बार अन्याय किसी एक बुरे आदमी के नियम तोड़ने से नहीं होता, बल्कि शहर की महंगी रिहायश, सीढ़ियों वाली इमारतें और नौकरी के पुराने नियम मिलकर कुछ समूहों के खिलाफ खड़े हो जाते हैं—यही **structural injustice** है। Young कहती हैं कि ’हम रंग या लिंग नहीं देखते’ वाला रवैया अक्सर खाई को और गहरा करता है; असली बराबरी के लिए हमें लोगों की अलग सामाजिक स्थिति (**positional difference**) को समझकर उन्हें असली मौका देना होगा।',
          deepInsightHi:
            'Young दो मॉडलों में फर्क करती हैं: **politics of positional difference** (जो दिव्यांगता, जेंडर और नस्लीय श्रम-विभाजन से जुड़ी संरचनात्मक असमानता देखती है) बनाम **politics of cultural difference** (जैसे Kymlicka का उदारवादी बहुसंस्कृतिवाद)। वे **difference-blind** समावेश को खारिज करके दिखाती हैं कि कैसे समूह-केंद्रित नीतियां ही संस्थागत मानकों से पैदा होने वाले नुकसान को ठीक कर सकती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Foucault: Liberalism as Governmentality, Market Veridiction & Biopolitics (1979)',
          tier: 'Basic',
          simpleBasicsHi:
            '1979 में **Michel Foucault** liberalism को सिर्फ किताबों में लिखे अधिकारों या आर्थिक नियमों के बजाय **’कम से कम शासन करने की कला’ (frugal governmentality)** के रूप में देखते हैं। पहले के राजा हर अनाज की कीमत खुद तय करते थे, पर 18वीं सदी के उदारवाद ने बाजार को एक ऐसी कसौटी (**site of veridiction**) बना दिया जो सरकार को बताती है कि वह ’बहुत ज्यादा शासन’ तो नहीं कर रही—और इसी फ्रेम में पूरी आबादी की सेहत व जीवन संभालने वाली **Biopolitics** पैदा होती है।',
          simpleDeepHi:
            'Foucault (1997, pp. 73–79) ’State’ या ’Society’ जैसे बड़े नामों से शुरू करने के बजाय **methodological nominalism** अपनाते हैं और देखते हैं कि शासन की असली प्रथाएं कैसे काम करती हैं। जब बाजार सच का पैमाना बन जाता है, तो जीवन की सुरक्षा, जन्म-मृत्यु और नस्ल से जुड़े मुद्दे **biopolitics** का हिस्सा बनकर आबादी को बिना सीधे डंडे के लगातार नियमित करते रहते हैं।',
          layer1_whatIsIt:
            'In his 1979 Collège de France course summary *"The Birth of Biopolitics"* (*Ethics, Subjectivity and Truth*, Rabinow Ed. 1997, pp. 73–79), Michel Foucault refuses to read **Liberalism** merely as an economic textbook theory (`Adam Smith`) or a legal doctrine about individual rights (`Locke`). Instead, he diagnoses liberalism—and later twentieth-century German **ordoliberalism** and American **neoliberalism**—as a radical **"art of governing" (*governmentality*)** built around the permanent suspicion: **"One always governs too much"** (*frugal government*), installing **the competitive Market as a privileged site of *veridiction* (truth-telling)** alongside **biopolitical population management**.',
          layer2_whyItMattersAndAnalogy:
            'Think of how governments once justified policy (**Reason of State / Police State**): *"The King knows every grain price and regulates everything from birth to burial!"* Suddenly, 18th-century political economy invented an invisible brake (**Liberal Governmentality**): instead of confronting the monarch with human rights pamphlets alone, economists whispered, *"Look—if you fix bread prices artificially, natural market dynamics punish you automatically with famine!"* Over time, the **Market** became society’s **supreme truth-test (*veridiction*)** judging whether state policies are `"true"` or `"false"`, while **Biopolitics** turned humans (`health, reproduction, race, human capital`) into managed biological/economic populations!',
          layer3_deepMechanism:
            'Extract **every key insight** from Foucault’s compact 7-page course summary (pp. 73–79):\n**(1) Nominalism Over Universals (*Methodological Caution*):** Rather than starting from timeless essences (`"The State"`, `"Society"`, `"Sovereignty"`), Foucault studies concrete **governing practices** (*rationalizing power’s exercise*).\n**(2) From *Raison d’État* to Liberal "Frugality of Government":** Where early modern states asked *"How can we govern intensely enough?"*, **Liberalism** operates as an internal **critical principle of restraint**: asking continuously *"Why must one govern?"* and checking whether action causes counterproductive interference—framing **civil society** as the indispensable concrete field linking rational economic actors with **population biopolitics** (`health, hygiene, birthrate, race`!).\n**(3) Market as Jurisdiction → Veridiction (*Truth-Site*):** Historically, medieval markets were places of **jurisdiction** (fair-price rules policing fraud). Eighteenth-century liberalism turned the market into a natural site of **veridiction**: *"supply–demand prices reveal economic truth"*—defining legitimate/illegitimate governance! Twisting this further in the twentieth century, **American Neoliberalism** (`Gary Becker / Chicago School` human capital theory, noted in Foucault’s course framing) dissolves even non-market life (*education, parenting, crime*) into market investment calculations (*homo oeconomicus* everywhere)!',
          layer4_dialecticalObjections:
            'Marxist critics (**Wendy Brown**, David Harvey) challenge Foucault’s neutral diagnostic tone: by treating neoliberalism simply as an inventive *"governmental rationality"* organizing *veridiction* without focusing centrally on capitalist crisis, class extraction, and corporate monopolies, Foucault risked underestimating naked **class power**—and even admiring market deregulation too sympathetically relative to bureaucratic welfare states! Defenders note Foucault’s lectures expose how deeply market metrics remake our very souls (*subjectivation*), equipping radical critique beyond simple anti-capitalist clichés.',
          layer5_expertFrontierAndTrap:
            'Major Syllabus Title Trap (`pp. 73–79`): **Students are often shocked reading Foucault’s *Birth of Biopolitics* summary because over 80% of the text discusses *Liberalism and Neoliberalism* rather than hospitals!** Explain *why* cleanly: Foucault realized **you cannot grasp modern *Biopolitics* (managing living populations’ health, fertility, hygiene, and race) WITHOUT first grasping the *Liberal framework of Frugal Governmentality & Civil Society* inside which biopolitical population problems were born!**',
          primarySource: 'Michel Foucault, "The Birth of Biopolitics" in Ethics, Subjectivity and Truth (Rabinow Ed., 1997, pp. 73–79)',
          recallAnchor: 'Liberalism = **Art of Frugal Governing** (`"always govern too much?"`) converting Market into **site of veridiction**; frame inside which **Biopolitics** (`population, health, race`) emerges.',
        },
        {
          id: 'u4_c2',
          name: 'Charles W. Mills: "Ideal Theory as Ideology" (Hypatia 2005)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'मान लीजिए एक बाढ़ से टूटे हुए, सीलन भरे घर की मरम्मत के लिए आपने आर्किटेक्ट बुलाया, और वह तीस साल तक किसी बादल पर बने कांच के महल का नक्शा बनाता रहे! **Charles Mills** यही आरोप John Rawls से प्रभावित **Ideal Theory** पर लगाते हैं: अच्छी नैतिक कसौटी (**Ideal-as-Norm**) होना जरूरी है, पर असली दुनिया के नस्लवाद, लिंगभेद और गुलामी को भूलकर ’बिल्कुल साफ समाज’ (**Ideal-as-Idealized-Model**) की कल्पना करना एक **ideology** बन जाता है जो असली बदलाव टालती है।',
          simpleDeepHi:
            'Mills (2005) **Ideal Theory** की छह बड़ी कमियाँ दिखाते हैं—जैसे यह मान लेना कि सभी की क्षमताएं बराबर हैं, किसी ऐतिहासिक अन्याय का कोई असर नहीं है, परिवार व सामाजिक संस्थाएं आदर्श हैं, और सभी लोग नियमों का पालन करते हैं। इससे न केवल **rectificatory justice** गायब हो जाती है, बल्कि कमज़ोर लोगों की निर्भरता और सफेद/पुरुष वर्चस्व का सच भी अदृश्य हो जाता है—जिसका इलाज केवल **Non-Ideal Theory** है।',
          layer1_whatIsIt:
            'In *"Ideal Theory as Ideology"* (*Hypatia* 20(3), 2005, pp. 165–184), Charles W. Mills mounts a scorching **non-ideal theory challenge** to post-1971 analytic political philosophy dominated by **John Rawls’s *A Theory of Justice***. Ideal theory invents imaginary perfectly compliant worlds (*zero racism, zero patriarchy, zero colonial theft*) before addressing real injustice. Drawing on **feminism, Marxism, and critical philosophy of race**, Mills proves that **ideal theory is NOT merely harmless simplification—it functions functionally as *class, race, and gender Ideology*** erasing real subordination!',
          layer2_whyItMattersAndAnalogy:
            'Imagine hiring an architect to renovate a crumbling, flood-damaged house with cracked foundations and toxic mold (**real society**), and the architect spends thirty years drafting blueprints exclusively for a pristine glass mansion on a frictionless cloud where rain never falls (**Ideal Theory**), telling suffering residents: *"First we must settle the blueprint of Cloud Mansion before anyone can even analyze fixing mold!"* Notice what that polite delay accomplishes for people already living comfortably upstairs: **it indefinitely postpones naming and repairing historic racial, gendered, and class exploitation!**',
          layer3_deepMechanism:
            'Master **all six exact distorting features** Mills diagnoses inside Ideal Theory (pp. 168–169, 172–181):\n**(1) Contrast *Ideal-as-Norm* vs. *Ideal-as-Model*:** Every moral critic needs ideals (`justice values`). What Mills attacks specifically is **"ideal-as-idealized-descriptive-model"** (`pretending actual humans/societies start roughly fair, whitewashing violence`)!\n**(2) Six Ideological Pillars of Ideal Theory:**\n- *(a) Idealized Social Ontology:* Treating society as a cooperative venture among abstract equal atoms—erasing systemic group hierarchies (`patriarchy, white supremacy, caste/class`).\n- *(b) Idealized Capacities:* Attributing unrealistic rationality/independence to everyone—erasing dependency, disability, and exploited labor (**Kittay/feminist care ethics**).\n- *(c) Silence on Oppression:* Remarkably, *A Theory of Justice* mentions historical **white supremacy and gender subordination virtually nowhere**!\n- *(d) Idealized Social Institutions:* Modeling family, market, and state as smoothly just rather than sites of entrenched violence.\n- *(e) Idealized Cognitive Sphere:* Assuming zero pervasive ideological bias distorting privileged thinkers’ own intuitions (`why white affluent theorists rarely noticed racial bias!`).\n- *(f) Strict Compliance:* Assuming everyone obeys just principles effortlessly—ignoring how to fight entrenched *non-compliance*!\n**(3) Mills’s Counter-Method — Non-Ideal Theory (*Naturalized / Subaltern Critique*):** Start from real historical **ill-ordered societies** (*The Racial Contract* / feminist critique), **representing oppression explicitly inside conceptual models** rather than brushing it aside as *"merely empirical noise!"*',
          layer4_dialecticalObjections:
            '**Rawlsian defenders** (Zofia Stemplowska, Adam Swift, Ingrid Robeyns) reply: **(1)** Ideal theory is a crucial **compass** (*"Without knowing what an ideal non-racist society looks like, how do we tell which non-ideal reform actually moves upward rather than sideways?"*); **(2)** Blaming the tool (`idealization`) confuses a theoretical method with *privileged academics ignoring race* (*surely feminist/anti-racist theorists can ALSO practice ideal theory cleanly!*). **Mills answers sharply** on pp. 176–182: **historically, privileged demographic homogeneity + abstract idealization reinforced one another**, and real non-ideal critique already knows clear **paradigm injustices** (*Jim Crow, gender violence, slavery*) cleanly *without* first needing a pristine fantasy utopia (**Amartya Sen**’s comparative *Idea of Justice* point too!).',
          layer5_expertFrontierAndTrap:
            'Critical Nuance in Mills (2005): **Mills does NOT reject all normative moral ideals or abstraction (`ideal-as-idealized-model ≠ ideal-as-normative-value`)!** Every emancipatory movement holds fierce ideals (*human dignity, racial equality*). What Mills dismantles is **abstracting *away* from structural oppression inside our basic models of society**—which mathematically guarantees silence about rectificatory justice (`reparations, desegregation, affirmative action`)!',
          primarySource: 'Charles W. Mills, "Ideal Theory as Ideology" (Hypatia 20(3), 2005, pp. 165–184)',
          recallAnchor: '**Ideal-as-Norm** (`good/necessary`) vs. **Ideal-as-Idealized-Model** (`toxic Ideology` silencing **Oppression, Dependency, & Cognitive Bias**). Needs explicit **Non-Ideal Theory** starting from actual subordination.',
        },
        {
          id: 'u4_c3',
          name: 'Iris Marion Young: Structural Injustice & the Politics of Positional Difference (2009)',
          tier: 'Advanced',
          simpleBasicsHi:
            'भेदभाव के दो रूप देखिए: पहला, दरवाजे पर बोर्ड लगा देना कि ’फलां समूह अंदर नहीं आ सकता’ (सीधी नफरत); दूसरा, हर सरकारी दफ्तर में सिर्फ संकरी सीढ़ियाँ बनाना और कोई रैंप न रखना—इसमें किसी एक का बुरा इरादा नहीं, पर व्हीलचेयर वाले व्यक्ति के लिए पूरा सिस्टम बंद है! **Iris Marion Young** इसी को **Structural Injustice** कहती हैं और **’difference-blind’** समानता के बजाय **politics of positional difference** की वकालत करती हैं।',
          simpleDeepHi:
            'Young (2009) दिखाती हैं कि **structural injustice** कानूनों, शहरों के नक्शों, श्रम के विभाजन और अनजाने पूर्वाग्रहों के मिल जाने से पैदा होता है। वे इसे सांस्कृतिक पहचान (**cultural difference**, जैसे भाषा या धर्म) की बहस से आगे ले जाती हैं ताकि **disability, gender care-labor** और नस्लीय विभाजन जैसी **positional** स्थितियों में सम्मान (**recognition**) और संसाधनों का बंटवारा (**redistribution**) एक साथ मिल सके।',
          layer1_whatIsIt:
            'In *"Structural Injustice and the Politics of Difference"* (2009, pp. 362–383), **Iris Marion Young** rejects the standard liberal **"politics of difference-blind assimilation"** (assuming equal justice simply means erasing group identity into neutral citizens), proposing instead a **politics of positional difference** anchored in **structural injustice**—contrasting it subtly with Charles Taylor’s *"politics of cultural recognition"* AND engaging Nancy Fraser’s critique (**Suggested Reading**).',
          layer2_whyItMattersAndAnalogy:
            'Think of two unfair hurdles in city architecture and hiring: **Type 1 (*Direct Hate*):** A racist sign barking *"No Disabled or Dalit Applicants Allowed."* **Type 2 (*Structural Injustice*):** Every public office uses only steep narrow staircases (`no ramps`), schools grade exclusively in dominant dialect, and unpaid family care work falls uncompensated on women—so even with **zero bigoted hatred inside anyone’s heart today**, standardized "neutral rules" systematically lock disabled citizens, women, and marginalized minorities out of equal life chances! Pretending society is *"colorblind / disability-blind"* cements that invisible structural privilege permanently in place.',
          layer3_deepMechanism:
            'Trace Young’s **three essential conceptual distinctions** (pp. 362–383):\n**(1) Defining "Structural Injustice":** Exists when cumulative social processes—laws, zoning, normalized divisions of labor, physical built environments, unconscious cultural stereotypes—put **large categories of persons under systematic threat of domination or deprivation** (*of capabilities and opportunities*) while empowering other groups with unearned privilege—even when individual citizens violate *no* explicit criminal statutes!\n**(2) Politics of Positional Difference vs. Politics of Cultural Difference (*Taylor*):** While liberal theorists (**Kymlicka, Taylor**) focused mainly on protecting *ethnic/linguistic cultural survival* (**cultural difference**), Young centers **positional difference** rooted in **structural socio-economic inequality** along **three sharp fronts**:\n  - **Racial Inequality** (*residential segregation, wealth gaps*—not merely cultural dance festivals!),\n  - **Gender Division of Labor** (*unpaid care-work, occupational glass ceilings*), and\n  - **Disability** (*social model: stairs disable wheelchair users, not biological bodies alone!*).\n**(3) Answer to Assimilationist Liberals (`Brian Barry`):** Critics (*Barry, Culture and Equality*) accuse difference politics of balkanizing society and neglecting economic class redistribution. Young demonstrates **group-conscious institutional remedies** (`wheelchair accessibility, multilingual ballots, affirmative action, care-leave parity`) are **indispensable *prerequisites* for substantive material equality**—never an enemy of redistribution!',
          layer4_dialecticalObjections:
            '**Nancy Fraser (*Suggested Reading, 1995: "Recognition or Redistribution?"*)** famously probes a sharp tension in Young’s model: doesn’t lumping together **economic class exploitation** (best cured by *abolishing* the class distinction via **Redistribution**) and **cultural/status stigma** (often cured by *affirming* identity via **Recognition**) blur two conflicting political remedies (*"Should we affirm poor working-class identity forever, or dissolve poverty?"*)? **Young answers directly in this 2009 essay**: **structural positional groups** (`gender, race, disability`) are **simultaneously cultural *and* material-economic**—fighting racialized poverty or disability exclusion requires *both* changing humiliating norms *and* redistributing structural resources together!',
          layer5_expertFrontierAndTrap:
            'Surgical Young Distinction: **Keep "Cultural Difference" (multicultural heritage preservation) clearly distinct from Young’s "Positional Difference"!** Young warns expressly that reducing race, gender, and disability merely to *"exotic cultural tastes requiring polite Recognition"* (**"trivializing difference as culture"**) masks **material political-economic structures** (*segregation, unpaid care labor, architectural exclusion*) that cause real **Structural Injustice**!',
          primarySource: 'Iris Marion Young, "Structural Injustice and the Politics of Difference" (2009, pp. 362–383); cf. Fraser (1995), Taylor (1994)',
          recallAnchor: '**Structural Injustice** = impersonal institutional processes disadvantaging groups without individual malice. **Positional Difference** (`race, gender care-labor, disability`) unites **Recognition + Material Redistribution** beyond bare assimilation!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Charles Mills’s Indictment of Ideal Theory as Ideological Mystification',
          proponent: 'Charles W. Mills',
          sourceWork: '"Ideal Theory as Ideology" (Hypatia 20(3), 2005, pp. 165–184)',
          premises: [
            'P1: Analytic political philosophy (*Rawlsian Ideal Theory*) models justice around frictionless, strictly compliant societies populated by idealized equal individuals possessing un-distorted rationality.',
            'P2: By methodologically erasing systemic **patriarchy, white supremacy, disability dependency, and cognitive bias**, ideal models treat historical subordination as mere accidental anomalies outside philosophical theory.',
            'P3: Any theoretical discourse disproportionately produced by privileged demographics that systematically obscures entrenched structural domination functions sociopolitically as **ideology** preserving existing hierarchy.',
          ],
          bridgeRule: 'Epistemic Realism in Political Ethics: Because moral concepts require accurate diagnosis of real-world obstacles (`non-compliance, institutionalized racism/sexism`), idealized descriptive models block rather than guide justice.',
          conclusion: 'C: Political philosophy must pivot from idealized descriptive modeling to **Non-Ideal Theory**, confronting historical oppression explicitly while retaining genuine normative ideals (*ideal-as-norm*).',
          classicObjection: 'Defenders (*Swift, Robeyns*) reply that knowing the ideal destination (*ideal justice*) remains logically indispensable before assessing practical incremental reforms.',
          counterReply: 'Mills counters that non-ideal diagnoses identify unmistakable evils (`slavery, disenfranchisement, segregation`) directly via **comparative non-ideal justice** without waiting on silent Cloud Castles.',
          simpleSummaryHi:
            'Rawls जैसा मुख्यधारा का राजनीतिक दर्शन **Ideal Theory** के नाम पर एक ऐसे काल्पनिक समाज का मॉडल बनाता है जहां सब लोग नियमों का पूरा पालन करते हैं और इतिहास का कोई अन्याय नहीं है। नस्लवाद, पितृसत्ता, विकलांगता और सामाजिक भेदभाव को पद्धतिगत रूप से गायब कर देने से यह सिद्धांत विशेषाधिकार प्राप्त वर्ग के लिए एक भ्रामक **विचारधारा** (*ideology*) की तरह काम करने लगता है। इसलिए Charles Mills मांग करते हैं कि दर्शन को कोरे काल्पनिक मॉडलों से हटकर **Non-Ideal Theory** की ओर मुड़ना चाहिए ताकि असली ऐतिहासिक उत्पीड़न को सुधारा जा सके—और Swift/Robeyns की इस दलील पर कि बिना आदर्श मंजिल जाने अन्याय कैसे मापेंगे, Mills कहते हैं कि गुलामी या रंगभेद जैसी बुराइयों को पहचानने के लिए किसी काल्पनिक आदर्श मॉडल की नहीं बल्कि तुलनात्मक गैर-आदर्श मानदंडों की ज़रूरत होती है।',
        },
        {
          id: 'u4_a2',
          title: 'Iris Marion Young’s Case for Politics of Positional Difference Against Assimilation',
          proponent: 'Iris Marion Young',
          sourceWork: '"Structural Injustice and the Politics of Difference" (2009, pp. 362–383)',
          premises: [
            'P1: Assimilationist liberalism (*"difference-blind equality"*) claims treating everyone identically under uniform public rules achieves full justice, blaming disparities on individual effort or outdated prejudice.',
            'P2: Yet macro-social **structures** (urban zoning, stairs-only infrastructure, privatized care-work, dominant linguistic standards) quietly privilege dominant positions (`able-bodied, male, racial majority`) while crippling marginalized positions without overt hatred.',
            'P3: Treating structurally unequal positions identically entrenches historical exclusion rather than removing it (`similarly reducing difference solely to "heritage culture" misses economic power`).',
          ],
          bridgeRule: 'Positional Justice Rule: Genuine equal participation requires institutional accommodation and restructuring specifically tailored to **structural group positionality** (*disability access, racial desegregation, gendered care redistribution*).',
          conclusion: 'C: Achieving substantial justice requires uniting **cultural/positional recognition** and **material redistribution** via a **Politics of Positional Difference**.',
          classicObjection: 'Brian Barry (*Egalitarianism*) warns difference-politics fractures civic solidarity and rewards essentialist group victimization over universal class redistribution.',
          counterReply: 'Young proves positional group structures **constitute** concrete class stratification (e.g., racialized zoning & gendered wage gaps)—difference-blindness merely protects invisible dominant norms disguised as "universal."',
          simpleSummaryHi:
            '‘भेद-रहित बराबरी’ (*difference-blind assimilation*) मानती है कि सबको एक जैसे नियम में रख देने से न्याय पूरा हो जाता है, लेकिन असलियत में शहरों की बनावट, सिर्फ सीढ़ियों वाले दफ्तर, देखभाल के काम का बंटवारा और भाषाई मानक पहले से ही खास वर्गों को दबाते हैं। जब ढांचागत रूप से असमान स्थितियों वाले लोगों से बिल्कुल एक जैसा बर्ताव किया जाता है, तो पुरानी गैर-बराबरी मिटने के बजाय और गहरी हो जाती है—और इसे केवल लोक-संस्कृति की पहचान तक सीमित कर देना भी नाकाफी है। Brian Barry की इस चिंता पर कि इससे वर्ग-एकता टूटती है, Iris Marion Young दिखाती हैं कि नस्लीय बंटवारा और लैंगिक श्रम-विभाजन ही असल में आर्थिक वर्ग-शोषण की नींव हैं, इसलिए पहचान और पुनर्वितरण दोनों को जोड़ने वाली **Politics of Positional Difference** ज़रूरी है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Liberal Governmentality & Market Veridiction',
          tradition: 'Foucauldian Political Philosophy (Birth of Biopolitics)',
          literalMeaning: 'Frugal art of ruling judged by market truth-telling',
          technicalMeaning: 'Foucault’s diagnosis of liberalism/neoliberalism not as neutral doctrine, but as an **art of governing** limiting state excess (`"govern too much"`) by transforming the **Market into a natural site of *veridiction*** alongside **biopolitics**.',
          simpleMeaningHi:
            'Foucault के अनुसार उदारवाद/नवउदारवाद केवल अधिकारों का सिद्धांत नहीं बल्कि ‘बहुत ज़्यादा शासन न करने’ की एक किफायती शासन-कला (*frugal governmentality*) है, जो बाज़ार को राज्य की नीतियां परखने की सच्चाई की कसौटी (*veridiction*) बना देती है।',
          contrastTerm: 'Early Modern *Raison d’État* / Mercantilist Police State',
          sourceAnchor: 'Foucault, "The Birth of Biopolitics" (Rabinow Ed. 1997, pp. 73–79)',
        },
        {
          term: 'Ideal Theory vs. Non-Ideal Theory',
          tradition: 'Critical Philosophy of Race & Feminism (Charles Mills)',
          literalMeaning: 'Frictionless utopia models vs. oppression-aware ethics',
          technicalMeaning: 'Mills separates legitimate normative ideals (`ideal-as-norm`) from ideological **idealized-model theory** (`erasing racism, patriarchy, non-compliance`), urging grounded **non-ideal theory**.',
          simpleMeaningHi:
            'Charles Mills सही नैतिक आदर्शों (*ideal-as-norm*) को उस भ्रामक **idealized-model theory** से अलग करते हैं जो नस्लवाद, पितृसत्ता और अन्याय को गायब मान लेती है—और जमीनी हकीकत से जुड़ी **Non-Ideal Theory** की वकालत करते हैं।',
          contrastTerm: 'Rawlsian Strict-Compliance Ideal Modeling',
          sourceAnchor: 'Charles W. Mills, "Ideal Theory as Ideology" (Hypatia 2005)',
        },
        {
          term: 'Structural Injustice',
          tradition: 'Feminist & Critical Political Theory (Iris M. Young)',
          literalMeaning: 'Institutionalized deprivation beyond personal malice',
          technicalMeaning: 'Systemic positioning produced when cumulative socio-legal rules, built environments, and norms constrain entire groups under domination/deprivation even without intentional individual discrimination.',
          simpleMeaningHi:
            'ऐसी संस्थागत स्थिति जहां किसी एक व्यक्ति के नफरत भरे इरादे के बिना भी पुराने कानूनों, इमारतों के ढांचे और सामाजिक नियमों के मेल से पूरे के पूरे समूह दबने या वंचित होने को मजबूर हो जाते हैं।',
          contrastTerm: 'Individual Moral Fault / Isolated Hate-Crime',
          sourceAnchor: 'Iris Marion Young, "Structural Injustice and the Politics of Difference" (2009)',
        },
        {
          term: 'Positional Difference vs. Cultural Recognition',
          tradition: 'Young vs. Taylor / Fraser Debates',
          literalMeaning: 'Socio-structural inequality vs. ethnic cultural survival',
          technicalMeaning: 'Young’s focus on group inequalities rooted in **race, gender labor divisions, and disability**—insisting structural remedies integrate **redistribution + recognition** against purely assimilationist or folkloric models.',
          simpleMeaningHi:
            'Young का ध्यान नस्ल, लैंगिक श्रम-विभाजन और विकलांगता से जुड़ी गहरी ढांचागत असमानताओं पर है—वे जोर देती हैं कि भेद-रहित उदारवादी एकरूपता के खिलाफ सांस्कृतिक पहचान और आर्थिक पुनर्वितरण दोनों को साथ जोड़ना होगा।',
          contrastTerm: 'Difference-Blind Liberal Assimilation (*Barry*)',
          sourceAnchor: 'Young (2009); cf. Taylor (1994), Fraser (1995)',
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
        topic: 'Hobbes: Covenant & Sovereign Party Status (Ch. 18)',
        sourceAnchor: 'Thomas Hobbes, Leviathan, Ch. 17–18',
        stem: 'According to Chapter 18 of Thomas Hobbes’s *Leviathan*, why can subjects **NEVER lawfully accuse the Sovereign of committing a breach of the social contract** in a Commonwealth by Institution?',
        stemHi: 'Thomas Hobbes के *Leviathan* के अध्याय 18 के अनुसार, संस्थापन से बने Commonwealth में नागरिक कभी भी Sovereign पर सामाजिक अनुबंध तोड़ने का कानूनी आरोप क्यों **नहीं** लगा सकते?',
        options: [
          'Because the Sovereign is **NOT a contracting party** to the covenant—subjects covenant strictly **with one another**, authorizing the Sovereign’s acts as their own.',
          'Because Hobbes insists monarchs possess mystical divine infallibility exempt from human observation.',
          'Because subjects retain complete constitutional authority to overthrow rulers every five years whenever displeased.',
          'Because humans naturally coordinate without covenants just as instinctively as bees and ants (*Ch. 17*).',
        ],
        optionsHi: [
          'क्योंकि Sovereign खुद उस अनुबंध का **पक्षकार नहीं** होता—नागरिक केवल **आपस में** अनुबंध करते हैं और Sovereign के कामों को अपना ही मान लेते हैं',
          'क्योंकि Hobbes मानते हैं कि राजाओं में ईश्वरीय अचूकता होती है जिसे इंसान परख नहीं सकता',
          'क्योंकि नागरिकों के पास हर पांच साल में असंतुष्ट होने पर शासक को हटाने का संवैधानिक हक रहता है',
          'क्योंकि इंसान मक्खियों और चींटियों की तरह बिना किसी समझौते के स्वाभाविक रूप से तालमेल बिठा लेते हैं (*Ch. 17*)',
        ],
        correctIndex: 0,
        correctExplanation:
          'Chapter 18 makes this legal asymmetry crystal clear: because every citizen covenants **with every other citizen** (*"I authorize this sovereign provided you do"*), the Sovereign never makes a reciprocal conditional promise *to* subjects—meaning **"there can happen no breach of covenant on the part of the Sovereign,"** and accusing the Sovereign of injustice accuses *oneself* as author!',
        teachingTakeaway:
          'Hobbes Ch. 18: **Citizens contract with EACH OTHER** → **Sovereign stands outside the covenant**!',
        explanationHi:
          'अध्याय 18 में Hobbes यह कानूनी पेंच साफ करते हैं कि हर नागरिक *दूसरे नागरिक* से वादा करता है (‘मैं इसे अधिकार देता हूं बशर्ते तुम भी दो’), खुद Sovereign किसी से शर्त वाला वादा नहीं करता। इसलिए Sovereign अनुबंध तोड़ ही नहीं सकता और नागरिक उसके कामों के खुद लेखक हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Divine-Right Confusion',
            whyTempting:
              'Hobbes defends strong monarchy like royalists.',
            refutation:
              'Hobbes’s argument is strictly **secular-geometric & contractual**, explicitly rejecting Robert Filmer’s mystical Divine Right!',
          },
          2: {
            trapName: 'Lockean Confusion',
            whyTempting:
              'Sounds like Lockean fiduciary trust and revolution.',
            refutation:
              'Rebels dissolving authority cleanly upon displeasure belongs to **Locke**, NEVER Hobbes Ch. 18!',
          },
          3: {
            trapName: 'Biological Analogy Reversal',
            whyTempting:
              'Bees and ants literally appear in Ch. 17!',
            refutation:
              'Ch. 17 uses bees and ants strictly as a **contrast** proving humans *lack* natural harmony and desperately need coercive covenants!',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Hobbes: Negative Liberty & Self-Preservation (Ch. 21)',
        sourceAnchor: 'Thomas Hobbes, Leviathan, Ch. 21',
        stem: 'In Chapter 21 of *Leviathan*, what do Hobbes’s examples of **(a) throwing cargo overboard in a storm** and **(b) resisting an executioner’s order to kill oneself** demonstrate?',
        stemHi: '*Leviathan* के अध्याय 21 में Hobbes के दो उदाहरण—**(a) तूफान में डर के मारे जहाज़ से सामान फेंकना** और **(b) खुद को मारने के जल्लाद के हुक्म का विरोध करना**—क्या साबित करते हैं?',
        options: [
          'They prove throwing cargo out of fear is strictly **unfree coercion**, making civil obedience slavery.',
          'They prove **(a) liberty is purely absence of external impediments** (*fully compatible with acting out of fear or necessity*), AND **(b) bodily self-preservation remains an inalienable boundary** where no subject is bound by covenant not to resist death or wounds.',
          'They prove Sovereign commands require citizens to commit suicide whenever laws demand it.',
          'They prove republican Lucca citizens possess greater individual freedom than Roman or English monarchs.',
        ],
        optionsHi: [
          'ये साबित करते हैं कि डर से सामान फेंकना पूरी तरह गुलामी है और नागरिक आज्ञाकारिता भी वैसी ही है',
          'ये साबित करते हैं कि **(a) आज़ादी केवल बाहरी शारीरिक रुकावटों का न होना है** (जो डर और अनिवार्यता के साथ भी रहती है), और **(b) अपनी जान बचाना एक ऐसा अखंड अधिकार है** जहां कोई नागरिक खुद को मारने या घायल करने का हुक्म मानने को बाध्य नहीं है',
          'ये साबित करते हैं कि कानून मांग करे तो नागरिकों को आत्महत्या कर लेनी चाहिए',
          'ये साबित करते हैं कि रिपब्लिकन लुक्का के नागरिकों को राजतंत्रों से ज़्यादा व्यक्तिगत आज़ादी मिली हुई है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Chapter 21 establishes **both** principles sharply: tossing cargo in fear of drowning illustrates **freedom + fear** (`nothing physically chained your hands`), while refusing commands to kill, wound, or starve oneself illustrates the **unalienable right of self-defense** baked into the very end (`security`) of the social pact!',
        teachingTakeaway:
          'Ch. 21: **Fear + Determinism** still allow **Liberty**; yet **Self-Preservation** remains an **unbreakable right against Sovereign violence**!',
        explanationHi:
          'अध्याय 21 दोनों बातें एक साथ स्थापित करता है: डूबने के डर से सामान फेंकते वक्त हाथ बंधे नहीं थे इसलिए वह काम *आज़ाद* था; और दूसरी तरफ अपनी शारीरिक रक्षा (*self-preservation*) के खिलाफ कोई समझौता बाध्यकारी नहीं हो सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Moralized-Freedom Error',
            whyTempting:
              'Everyday intuition says acting under storm/gunpoint threat isn’t "free."',
            refutation:
              'Hobbes expressly invents the storm-cargo case in Ch. 21 to prove **fear and liberty are wholly consistent**!',
          },
          2: {
            trapName: 'Unconditional Obedience Myth',
            whyTempting:
              'Overstates Hobbesian absolutism.',
            refutation:
              'Ch. 21 explicitly says a condemned criminal can **justly resist guards/executioners**—nobody can validly covenant not to defend their life!',
          },
          3: {
            trapName: 'Lucca Misreading',
            whyTempting:
              '`"LIBERTAS"` in Lucca literally appears in Ch. 21!',
            refutation:
              'Hobbes mocks Lucca’s `"LIBERTAS"` tower-inscription, proving individual subjects enjoy identical personal freedom whether in Constantinople or Lucca!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Rousseau: General Will vs. Will of All (Book II)',
        sourceAnchor: 'J. J. Rousseau, The Social Contract, Bk. II, Ch. 1–4',
        stem: 'How does Jean-Jacques Rousseau distinguish the **General Will (*volonté générale*)** from the **Will of All (*volonté de tous*)** in Book II, Chapter 3 of *The Social Contract*?',
        stemHi: 'Jean-Jacques Rousseau *The Social Contract* की पुस्तक II, अध्याय 3 में **General Will (*volonté générale*)** और **Will of All (*volonté de tous*)** में क्या फर्क करते हैं?',
        options: [
          'The General Will represents purely the monarch’s inherited personal desires; the Will of All is the Bible.',
          'They are wholly identical synonyms for any 51% majority vote regardless of private corruption or factions.',
          'The **General Will** attends strictly to the **common interest** (*emerging when isolated citizens’ minor private differences cancel each other out*), whereas the **Will of All** attends to private interests—merely a sum of particular selfish wills vulnerable to organized **factions**.',
          'The Will of All applies only to general laws, whereas the General Will adjudicates private property lawsuits against named individuals.',
        ],
        optionsHi: [
          'General Will केवल राजा की पैतृक इच्छा है और Will of All धार्मिक ग्रंथ है',
          'दोनों किसी भी 51% बहुमत के लिए बिल्कुल एक जैसे पर्यायवाची शब्द हैं',
          '**General Will** केवल **साझा सार्वजनिक हित** को देखती है (जब बिना गुटबाजी के लोगों के छोटे निजी अंतर आपस में कट जाते हैं), जबकि **Will of All** केवल निजी स्वार्थों का जोड़ है जो संगठित **गुटों** के कब्ज़े में आ सकती है',
          'Will of All केवल सामान्य कानून बनाती है जबकि General Will निजी संपत्ति के मुकदमे तय करती है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Book II, Ch. 3 draws this exact boundary: `volonté générale` always aims at the **shared common good**, whereas `volonté de tous` is an arithmetic sum of **particular self-interested desires**—which risks turning into a single tyrannical partial will whenever **factions/intrigues** prevent citizens from deliberating directly!',
        teachingTakeaway:
          '**General Will** (`common good, plus/minus cancel`) ≠ **Will of All** (`sum of private wills`)!',
        explanationHi:
          'पुस्तक II, अध्याय 3 में Rousseau साफ रेखा खींचते हैं कि *volonté générale* हमेशा सबकी साझा भलाई चाहती है, जबकि *volonté de tous* अलग-अलग स्वार्थों का महज़ जोड़ है—और अगर बड़े गुट बन जाएं तो यह सार्वजनिक हित को कुचल देती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anachronistic Royalism',
            whyTempting:
              'Random institutional confusion.',
            refutation:
              'Rousseau equates legitimate sovereignty strictly with the **collective people**, never hereditary kings.',
          },
          1: {
            trapName: 'Crude Majoritarianism Trap',
            whyTempting:
              'Students routinely equate General Will with *"majority rule."*',
            refutation:
              'Ch. 3 warns that even **unanimous or large majorities** corrupted by factional bribery express only *Will of All*, NOT *General Will*!',
          },
          3: {
            trapName: 'Generality Principle Reversal',
            whyTempting:
              'Confuses Ch. 4’s legislative/executive split.',
            refutation:
              'Ch. 4 rules **the General Will NEVER judges particular individuals**—it makes purely **general, universal rules**!',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Rousseau Bk. II: Inalienability, Indivisibility & Lawgiver',
        sourceAnchor: 'Rousseau, The Social Contract, Bk. II, Ch. 1–7',
        stem: 'Assess these three statements regarding Book II of Rousseau’s *The Social Contract*:\n(I) Sovereignty (**legislative Will**) is **inalienable (`Ch. 1`)** and **indivisible (`Ch. 2`)**, though executive *force/power* may safely be delegated to magistrates.\n(II) Rousseau’s **Lawgiver (*Ch. 7*)** needs extraordinary wisdom because founding civic institutions involves a circular paradox (*good citizens require wise laws, yet only wise laws can educate good citizens*)—requiring constitutional design **without legislative voting coercion**.\n(III) Under Ch. 4 (*Limits of Sovereign Power*), the General Will may arbitrarily arrest and sentence named individual dissidents without general laws.\nWhich combination is accurate?',
        stemHi: 'Rousseau की *The Social Contract* (पुस्तक II) के बारे में इन तीन कथनों को परखें:\n(I) संप्रभुता (**कानून बनाने की इच्छा**) न तो किसी को सौंपी जा सकती है (`Ch. 1`) और न बांटी जा सकती है (`Ch. 2`), हालांकि कार्यकारी शक्ति अधिकारियों को दी जा सकती है।\n(II) **Lawgiver (`Ch. 7`)** को असाधारण बुद्धि चाहिए क्योंकि अच्छी संस्थाएं बनाने में एक चक्रीय उलझन है (अच्छे नागरिकों के लिए अच्छे कानून चाहिए, और अच्छे कानून के लिए अच्छे नागरिक)—जिसमें वह बिना विधायी दबाव के संविधान रचता है।\n(III) `Ch. 4` के तहत General Will बिना सामान्य कानून के किसी एक नामित विरोधी को मनमाने ढंग से गिरफ्तार कर सजा दे सकती है।\nकौन-सा संयोजन सही है?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II) और (III) सभी',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) match Book II Ch. 1, 2, & 7 verbatim. (III) is **explicitly condemned** in **Ch. 4**: the Sovereign loses all rightful generality the instant it targets a *particular person or private fact* (*which belongs strictly to executive magistrates/courts, never the Sovereign General Will!*).',
        teachingTakeaway:
          'Rousseau’s General Will must be **general both in its source (*everyone*) AND its object (*universal laws applying equally*)** (`Bk. II Ch. 4`)!',
        explanationHi:
          'कथन (I) और (II) सीधे अध्याय 1, 2 और 7 से मेल खाते हैं। कथन (III) बिल्कुल गलत है क्योंकि अध्याय 4 में Rousseau सख्ती से कहते हैं कि संप्रभुता केवल सामान्य विषयों तक सीमित है—जिस पल वह किसी एक खास व्यक्ति को निशाना बनाएगी, वह अपनी वैधता खो देगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Omission',
            whyTempting:
              'Forgets Chapter 7’s famous Lawgiver paradox.',
            refutation:
              '(II) captures Chapter 7’s cause-and-effect paradox accurately.',
          },
          1: {
            trapName: 'Jacobin Caricature Acceptance',
            whyTempting:
              'Critics often paint Rousseau as endorsing targeted show trials.',
            refutation:
              'In **Ch. 4**, Rousseau builds an explicit constitutional wall prohibiting the Sovereign from pronouncing upon named individuals!',
          },
          2: {
            trapName: 'All-True Distractor',
            whyTempting:
              'Smooth text overall.',
            refutation:
              '(III) violates Ch. 4’s generality boundary directly.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Hobbes vs. Skinner: Neo-Roman Liberty Contrast',
        sourceAnchor: 'Hobbes Ch. 21; Skinner (1998)',
        stem: '**Assertion (A):** Political historian **Quentin Skinner** argues that Thomas Hobbes’s Chapter 21 definition of liberty (*"absence of external impediments"*) was a polemical move aimed at refuting English republicanism.\n**Reason (R):** Neo-Roman republicans held that living subject to the **arbitrary discretionary mercy** of an unaccountable ruler already counts as **slavery (unfreedom)** even if the ruler currently passes very few interfering laws (**silence of the law**).',
        stemHi: '**Assertion (A):** राजनीतिक इतिहासकार **Quentin Skinner** का तर्क है कि अध्याय 21 में Hobbes की स्वतंत्रता की परिभाषा (‘बाहरी रुकावटों का न होना’) अंग्रेजी रिपब्लिकनवाद को काटने की एक सोची-समझी चाल थी।\n**Reason (R):** Neo-Roman रिपब्लिकनों का मानना था कि किसी जवाबदेही-रहित शासक की **मनमानी दया** पर निर्भर रहकर जीना ही अपने आप में **गुलामी (गैर-आज़ादी)** है, भले ही वह शासक फिलहाल बहुत कम दखल देने वाले कानून बनाता हो।',
        options: [
          'Both (A) and (R) are true, and (R) provides the exact rationale of (A).',
          '(A) is false, because Hobbes agreed fully that subjects under benevolent kings remain slaves.',
          '(A) is true, but (R) is false because republicans cared only about lowering tax rates.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R), (A) की सटीक व्याख्या है',
          '(A) गलत है, क्योंकि Hobbes मानते थे कि दयालु राजाओं के अधीन प्रजा भी गुलाम होती है',
          '(A) सही है, पर (R) गलत है क्योंकि रिपब्लिकनों को सिर्फ टैक्स कम करने की चिंता थी',
          '(A) और (R) दोनों गलत हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'This bridges Hobbes’s primary text (`Ch. 21` Lucca polemic) directly with **Skinner’s *Liberty Before Liberalism*** (`Suggested Reading 9`): Hobbes narrowed liberty strictly to *actual physical interference* specifically so subjects under absolute monarchs would stop feeling unfree (*"Look—my laws are silent in private markets, so you are free!"*), erasing the republican demand for **non-domination**!',
        teachingTakeaway:
          '**Hobbesian Negative Liberty** (`no physical blocks today`) vs. **Republican Non-Domination** (`not subject to arbitrary unchecked power`)!',
        explanationHi:
          'यह सवाल Hobbes के `Ch. 21` (लुक्का उदाहरण) को सीधे Skinner की *Liberty Before Liberalism* से जोड़ता है: Hobbes ने आज़ादी को केवल ‘शारीरिक रुकावट न होने’ तक इसलिए समेटा ताकि निरंकुश राजतंत्र में जीने वाले लोग भी खुद को आज़ाद समझ सकें और रिपब्लिकन ‘non-domination’ की मांग कमजोर पड़े।',
        distractorAnalysis: {
          1: {
            trapName: 'Thesis Reversal',
            whyTempting:
              'Random inversion.',
            refutation:
              'Hobbes *fiercely denied* subjects under unchecked sovereignty are unfree!',
          },
          2: {
            trapName: 'Economistic Reduction of Republicanism',
            whyTempting:
              'Modern libertarians talk mainly of tax interference.',
            refutation:
              'Skinner shows classical republicans centered *non-arbitrary legal independence* (**non-domination**), not merely low taxes!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both Assertion and Reason capture Ch. 21 + Skinner cleanly.',
          },
        },
      },

      // --- UNIT 2 MCQs ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Locke: Solving the Original Common Problem',
        sourceAnchor: 'John Locke, Second Treatise, Ch. 5 (§§25–30)',
        stem: 'How does **John Locke** prove in Chapter 5 (*"Of Property"*) that an individual can legitimately privatize resources out of Earth’s **original common gift** *without obtaining express consent from all humanity*?',
        stemHi: '**John Locke** अध्याय 5 (*“Of Property”*) में यह कैसे साबित करते हैं कि कोई व्यक्ति पूरी मानवता की लिखित मंजूरी लिए बिना भी धरती के **साझा उपहार** से निजी संपत्ति बना सकता है?',
        options: [
          'By arguing absolute kings inherit exclusive title to Earth’s soil directly through Adam’s patriarchal lineage (*Filmer*).',
          'By deriving private right from **self-ownership**: every person owns their own person and **bodily labor**, so mixing that labor with unowned nature joins something private to it (*bounded initially by non-spoilage and leaving "enough and as good"*).',
          'By claiming God forbade private property entirely until Parliaments passed civil real-estate statutes.',
          'By appealing to Marx’s higher communist principle (*"to each according to his needs"*).',
        ],
        optionsHi: [
          'यह कहकर कि निरंकुश राजाओं को आदम के वंश के ज़रिए धरती का एकमात्र हक विरासत में मिला है (*Filmer*)',
          '**आत्म-स्वामित्व (*self-ownership*)** से निजी अधिकार निकालकर: हर व्यक्ति अपने शरीर और **शारीरिक श्रम** का मालिक है, इसलिए अनमिली प्रकृति में अपना श्रम मिलाते ही वह चीज़ उसकी निजी हो जाती है (शुरुआत में सड़ने न देने और ‘काफी व उतना ही अच्छा’ छोड़ने की सीमा के भीतर)',
          'यह दावा करके कि संसद के कानून बनने तक ईश्वर ने निजी संपत्ति पर पूरी तरह रोक लगाई थी',
          'Marx के ऊंचे कम्युनिस्ट सिद्धांत (‘हर किसी को उसकी ज़रूरत के अनुसार’) का सहारा लेकर',
        ],
        correctIndex: 1,
        correctExplanation:
          'Locke’s §§25–30 directly defeat **Sir Robert Filmer’s** royalist trap ("Wait—if Adam didn’t leave property to kings, wouldn’t common-gift require everyone’s signed permission before eating an acorn, starving humanity?"). Mixing one’s owned **labor** breaks the deadlock pre-politically!',
        teachingTakeaway:
          '**Original Common** + **No Global Consent Needed** = **Self-Ownership → Labor-Mixing** (**pre-political right**)!',
        explanationHi:
          'Locke के §§25–30 सीधे Robert Filmer के इस जाल को काटते हैं कि अगर राजा आदम के वारिस नहीं तो बिना सबकी सहमति के एक दाना खाना भी चोरी होगी: चूंकि हर कोई अपने श्रम का मालिक है, इसलिए मेहनत मिलाने से ही वैध निजी संपत्ति पैदा हो जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Filmerian Opponent Trap',
            whyTempting:
              'Sir Robert Filmer *was* the adversary motivating Locke’s whole Two Treatises!',
            refutation:
              'Locke’s *First* and *Second* Treatises completely demolish Filmer’s Adamic patriarchalism.',
          },
          2: {
            trapName: 'Hobbesian Legal-Positivism Error',
            whyTempting:
              'Hobbes held property depends entirely on civil sovereign laws!',
            refutation:
              'Contrary to Hobbes, Locke insists **property rights exist naturally BEFORE civil government**—so civil government exists specifically *to preserve* prior property!',
          },
          3: {
            trapName: 'Anachronistic Attribution',
            whyTempting:
              'Unit 3 terminology!',
            refutation:
              'Marx belongs two centuries later in Unit 3.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Locke: Role of Money & Spoilage Limit',
        sourceAnchor: 'John Locke, Second Treatise, Ch. 5 (§§36–50)',
        stem: 'What philosophical revolution does **the invention of Money (gold and silver)** perform inside Chapter 5 of Locke’s *Second Treatise*?',
        stemHi: 'Locke की *Second Treatise* के अध्याय 5 में **पैसे (सोने और चांदी) का आविष्कार** कौन-सी दार्शनिक क्रांति लाता है?',
        options: [
          'It immediately bans all private inequalities and redistributes estates equally every generation.',
          'It proves agricultural work creates zero value compared to untouched wild forests.',
          'Because durable metal currency never rots, trading perishable harvests for money **transcends the "no-spoilage" limit**, grounding **humanity’s tacit consent to vastly unequal private property and capital accumulation** before civil government forms.',
          'It forces people to obtain unanimous Parliament votes before trading wheat for silver coins.',
        ],
        optionsHi: [
          'यह तुरंत सभी निजी असमानताओं पर रोक लगाकर हर पीढ़ी में संपत्ति बराबर बांट देता है',
          'यह साबित करता है कि खेती के काम से जंगली इलाकों की तुलना में कोई मूल्य नहीं बनता',
          'क्योंकि टिकाऊ धातु की मुद्रा कभी सड़ती नहीं, इसलिए जल्दी खराब होने वाली फसल को पैसे से बदलना **‘न सड़ने’ की सीमा को पार कर जाता है**—और राज्य बनने से पहले ही **बहुत बड़ी व असमान निजी संपत्ति जमा करने पर मानवता की मौन सहमति** को वैध बना देता है',
          'यह लोगों को गेहूं के बदले चांदी के सिक्के लेने से पहले संसद के सर्वसम्मत वोट लेने को मजबूर करता है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Locke’s §46–50 hinge directly transforms Ch. 5 from small egalitarian foraging into commercial capitalism: non-perishable **gold/silver** lets one justly amass vast estates (*selling surplus grain for permanent coin without wasting food!*), establishing **tacit consent to disproportionate and unequal possession** (`§50`).',
        teachingTakeaway:
          'Money = **spoils-free store of value** → legitimates **disproportionate unequal accumulation (§50)** prior to State legislation!',
        explanationHi:
          '§§46–50 अध्याय 5 को छोटे बराबरी वाले गुज़ारे से निकालकर व्यावसायिक पूंजीवाद तक ले आते हैं: बिना सड़े टिकने वाले सोने-चांदी के चलते कोई भी बिना खाना बर्बाद किए बड़ी ज़मीन व दौलत जमा कर सकता है, और पैसे के इस्तेमाल का मतलब इस असमानता पर सबकी मौन सहमति (`§50`) मान लिया जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Egalitarian Inversion',
            whyTempting:
              'Confuses Stage 1 (pre-money) limits with Stage 2 (post-money)!',
            refutation:
              'Paragraph 50 literally declares money grounds **"a disproportionate and unequal possession of the earth."**',
          },
          1: {
            trapName: 'Physiocratic Inversion',
            whyTempting:
              'Nature gives raw gifts initially.',
            refutation:
              'Locke argues in §40–43 that **human labor/improvement accounts for 90%–99% of economic value**, making wild forests look near zero by comparison!',
          },
          3: {
            trapName: 'Formal-Consent Error',
            whyTempting:
              'Mixes express parliamentary contract with money.',
            refutation:
              'Locke states expressly in §50 that money rests on ***"tacit and voluntary consent... out of the bounds of society, and without compact."***',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Locke §28 & Macpherson: Wage-Labor & Capitalism',
        sourceAnchor: 'Locke Ch. 5 (§28, §37); C. B. Macpherson Critique',
        stem: 'Why do Marxist and critical readers (such as **C. B. Macpherson**) spotlight Locke’s apparently casual phrase in §28—**"the turfs my servant has cut"**—when analyzing the emergence of capitalism?',
        stemHi: 'मार्क्सवादी और आलोचनात्मक पाठक (जैसे **C. B. Macpherson**) पूंजीवाद के उदय को समझने के लिए `§28` में Locke के उस मामूली-से दिखने वाले वाक्य—**“मेरे नौकर ने जो घास के ढेर काटे हैं (*the turfs my servant has cut*)”**—पर इतना ध्यान क्यों देते हैं?',
        options: [
          'Because Locke thereby declares servant wage-labor strictly forbidden by natural law.',
          'Because it proves Locke intended `"Property"` strictly as equal worker cooperatives.',
          'Because it shows nobody in the seventeenth century ever traded labor for wages.',
          'Because even inside the supposedly egalitarian *pre-political State of Nature*, Locke treats **a wage-servant’s bodily labor as alienable property bought by the master**, quietly pre-legitimating capitalist wage extraction.',
        ],
        optionsHi: [
          'क्योंकि इसके ज़रिए Locke नौकरों की मजदूरी को प्राकृतिक कानून के तहत पूरी तरह गैर-कानूनी घोषित करते हैं',
          'क्योंकि इससे साबित होता है कि Locke ‘संपत्ति’ का मतलब केवल बराबर मजदूर सहकारी समितियां समझते थे',
          'क्योंकि इससे दिखता है कि सत्रहवीं सदी में कोई भी मजदूरी के बदले काम नहीं करता था',
          'क्योंकि तथाकथित बराबरी वाली *प्राग-राजनीतिक प्राकृतिक अवस्था* में ही Locke **एक मज़दूर की शारीरिक मेहनत को मालिक द्वारा खरीदी जा सकने वाली संपत्ति** मान लेते हैं, जिससे चुपचाप पूंजीवादी वेतन-श्रम वैध हो जाता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Section 28 says in one famous breath: *"Thus the grass my horse has bit; **the turfs my servant has cut**; and the ore I have digged in any place... become my property."* Macpherson highlights that quiet parallel (`horse` / `servant` / `I`): if labor truly belongs inalienably to the laborer’s person (`§27`), claiming **the servant’s cut turfs belong to the master** reveals wage-labor capitalism already normalized inside Locke’s State of Nature!',
        teachingTakeaway:
          '§28 (`"the turfs my servant has cut"`) = critical smoking gun showing **alienable wage-labor** already operating inside Locke’s pre-political nature!',
        explanationHi:
          '`§28` में एक ही सांस में ‘मेरे घोड़े की चरी घास, *मेरे नौकर के काटे ढेर* और मेरा खोदा खनिज’ मेरी संपत्ति कहे गए हैं—Macpherson दिखाते हैं कि Locke ने मालिक-मज़दूर के वर्गीय रिश्ते को राज्य बनने से पहले ही ‘प्राकृतिक’ मान लिया।',
        distractorAnalysis: {
          0: {
            trapName: 'Oppositional Misreading',
            whyTempting:
              'Seems implied by pure §27 self-ownership!',
            refutation:
              'That tension is *Macpherson’s exact point*: Locke’s `§28` **explicitly validates** appropriating a servant’s cut turfs!',
          },
          1: {
            trapName: 'Cooperative Projection',
            whyTempting:
              'Conflates Locke with cooperative anarchism.',
            refutation:
              '`"Master / servant"` signals clear wage hierarchy, never cooperative equality.',
          },
          2: {
            trapName: 'Historical Blindness',
            whyTempting:
              'Absurd denial.',
            refutation:
              'Locke’s own 17th-century England was transforming rapidly through agrarian enclosure and wage labor (`day-labourer in England, §41`).',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Locke §37–41: Productivity Argument & Colonial Waste',
        sourceAnchor: 'Locke, Second Treatise, Ch. 5 (§§37–43)',
        stem: '**Assertion (A):** Postcolonial political theorists argue that Locke’s Ch. 5 defense of agricultural enclosure simultaneously constructs an ideological justification for **European colonial dispossession of Indigenous North American lands**.\n**Reason (R):** By defining rightful *"improvement"* narrowly as fenced, market-oriented European tillage—calling fertile hunted territories **"unassisted waste"** where *"a king feeds worse than an English day-labourer"* (`§§37, 41`)—Locke treats enclosing indigenous commons as **adding wealth for all humanity** without requiring indigenous consent.',
        stemHi: '**Assertion (A):** उत्तर-औपनिवेशिक राजनीतिक चिंतक तर्क देते हैं कि Locke के अध्याय 5 का कृषि बाड़बंदी वाला बचाव एक ही साथ **उत्तरी अमेरिका के मूल निवासियों की ज़मीनों पर यूरोपीय औपनिवेशिक कब्ज़े** का वैचारिक आधार भी तैयार करता है।\n**Reason (R):** वैध ‘सुधार’ (*improvement*) को केवल बाज़ार के लिए की जाने वाली यूरोपीय बाड़बंदी वाली खेती तक सीमित करके—और शिकार वाली उपजाऊ ज़मीनों को **‘बेकार बंजर’ (*unassisted waste*)** बताकर जहां *‘वहां का राजा भी इंग्लैंड के दिहाड़ी मजदूर से बदतर खाता है’* (`§§37, 41`)—Locke मूल निवासियों की सहमति के बिना उनकी साझा ज़मीन घेरने को पूरी मानवता की दौलत बढ़ाना दिखाते हैं।',
        options: [
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          '(A) is false, because Locke praised Indigenous hunting stewardship as equal to British farms.',
          '(A) is true, but (R) is false because Locke insisted an acre in wild America yields 100× more than Devonshire.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R), (A) की सटीक व्याख्या है',
          '(A) गलत है, क्योंकि Locke ने मूल निवासियों के शिकार प्रबंधन को ब्रिटिश खेतों के बराबर बताया था',
          '(A) सही है, पर (R) गलत है क्योंकि Locke कहते हैं कि जंगली अमेरिका की एक एकड़ ज़मीन Devonshire से 100 गुना ज़्यादा अनाज देती है',
          '(A) और (R) दोनों गलत हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'Locke’s §§37–43 contrasts *"waste lands of America"* (*where "a king of a large and fruitful territory feeds, lodges, and is clad worse than a day-labourer in England"*) against enclosed Devonshire farms. Postcolonial scholars (`James Tully, Bhikhu Parekh`) demonstrate how this productivity criterion anchored *terra nullius* colonial dispossession.',
        teachingTakeaway:
          'Locke’s §37–41: **Commercial cultivation = Improvement**; **Indigenous hunting commons = "Waste"** → ideological backbone of settler enclosure!',
        explanationHi:
          '`§§37–43` में Locke ठीक यही तुलना करते हैं कि Devonshire की एक एकड़ खेती अमेरिका की हजार एकड़ जंगली ज़मीन से ज़्यादा मूल्य देती है—James Tully जैसे विद्वान दिखाते हैं कि इसी ‘सुधार बनाम बर्बादी’ के तर्क से यूरोपीय बसने वालों ने मूल निवासियों की ज़मीनों पर कब्ज़े को सही ठहराया।',
        distractorAnalysis: {
          1: {
            trapName: 'Multicultural Anachronism',
            whyTempting:
              'Wishes Locke held pluralistic respect for hunter-gatherer stewardship.',
            refutation:
              'Chapter 5 repeatedly invokes America solely as the backward baseline of unenclosed *"waste."* ',
          },
          2: {
            trapName: 'Numeric Inversion',
            whyTempting:
              'Memorized ratio (`100:1` or `1000:1`) backwards!',
            refutation:
              'Locke asserts the exact opposite in §37 & §43: cultivated **Devonshire** outproduces wild **America** by 10x–1000x!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) represent well-established scholarship on Ch. 5.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Nozick’s Critique of Locke’s Labor-Mixing Metaphor',
        sourceAnchor: 'Locke Ch. 5; Contemporary Property Debates',
        stem: 'What famous humorous objection did **Robert Nozick** raise against taking Locke’s **"mixing labor"** literally as the foundation of property rights?',
        stemHi: 'संपत्ति के अधिकार की नींव के रूप में Locke के **‘श्रम मिलाने’ (*mixing labor*)** को शाब्दिक मानने के खिलाफ **Robert Nozick** ने कौन-सा प्रसिद्ध मज़ाकिया तर्क दिया था?',
        options: [
          'If labor creates property, horses should gain voting citizenship in Parliament.',
          'Because humans possess infinite stamina, scarcity can never exist in nature.',
          'If I own a can of **tomato juice** and pour it into the ocean so its molecules mix throughout the sea, **do I come to own the ocean—or have I merely lost my tomato juice?**',
          'Because mixing labor physically destroys all atomic matter inside soil.',
        ],
        optionsHi: [
          'अगर श्रम से संपत्ति बनती है, तो घोड़ों को भी संसद में वोट का अधिकार मिल जाना चाहिए',
          'क्योंकि इंसानों में असीमित ताकत होती है, इसलिए प्रकृति में कभी कमी हो ही नहीं सकती',
          'अगर मेरे पास **टमाटर के रस** का एक डिब्बा है और मैं उसे समुद्र में उड़ेल दूं ताकि उसके कण पूरे समुद्र में मिल जाएं, तो **क्या मैं पूरे समुद्र का मालिक बन जाऊंगा—या मैंने बस अपना टमाटर का रस खो दिया?**',
          'क्योंकि श्रम मिलाने से मिट्टी के अंदर के सारे परमाणु नष्ट हो जाते हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'Nozick’s classic **"tomato juice in the ocean"** counterexample exposes why literal physical *"mixing"* cannot explain *why* extending what you own (`labor`) annexes what you don’t own (`land`) rather than simply dissipating your labor—forcing defenders to shift toward **value-creation** and the **Lockean sufficiency proviso**!',
        teachingTakeaway:
          'Nozick’s **Tomato Juice Test**: why does mixing owned `X` (`labor/juice`) capture unowned `Y` (`land/sea`) rather than losing `X`?',
        explanationHi:
          'Nozick का ‘समुद्र में टमाटर का रस’ वाला उदाहरण दिखाता है कि सिर्फ किसी अपनी चीज़ (श्रम या रस) को अनमिली बड़ी चीज़ (ज़मीन या समुद्र) में मिला देने से यह साफ नहीं होता कि हम उस बड़ी चीज़ के मालिक क्यों बनेंगे, बजाय इसके कि अपनी मेहनत को ही उसमें खो दें।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurdity Distractor',
            whyTempting:
              'Playfully echoes `"grass my horse has bit"` (`§28`).',
            refutation:
              'Fun wordplay on §28, NOT Nozick’s famous analytical objection.',
          },
          1: {
            trapName: 'Post-Scarcity Misfit',
            whyTempting:
              'Unrelated.',
            refutation:
              'Locks out property theory entirely.',
          },
          3: {
            trapName: 'Physics Nonsense',
            whyTempting:
              'Distractor.',
            refutation:
              'Nozick argues over **normative ownership transfer**, not destroying atoms.',
          },
        },
      },

      // --- UNIT 3 MCQs ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Marx: Critique of the Gotha Programme — Opening Sentence & Deductions',
        sourceAnchor: 'Karl Marx, Critique of the Gotha Programme (1996, pp. 208–214)',
        stem: 'Why does **Karl Marx** fiercely reject the *Gotha Programme’s* opening declaration **"Labor is the source of all wealth"** and its demand for **"the undiminished proceeds of labor"**?',
        stemHi: '**Karl Marx** *Gotha Programme* की शुरुआती घोषणा **‘श्रम ही सारी संपत्ति का स्रोत है’** और **‘श्रम का अखंडित पूरा प्रतिफल’** की मांग को कड़ाई से क्यों खारिज करते हैं?',
        options: [
          'Because Marx believes lazy owners generate 100% of industrial use-values without workers.',
          'Because Marx opposes public education and universal healthcare inside socialist planning.',
          'Because Marx argues Lassalle’s draft forgot to grant every worker a private gold mine.',
          'Because **(1) Nature is just as much the source of use-values (material wealth) as labor**, AND **(2) society *must* first deduct capital replacement, disaster reserves, administration, schools, healthcare, and non-worker care** before individual distribution!',
        ],
        optionsHi: [
          'क्योंकि Marx मानते हैं कि बिना मजदूरों के भी आलसी मालिक 100% उपयोग-मूल्य पैदा कर देते हैं',
          'क्योंकि Marx समाजवादी योजना के अंदर सार्वजनिक शिक्षा और मुफ्त स्वास्थ्य सेवा के खिलाफ हैं',
          'क्योंकि Marx कहते हैं कि Lassalle का मसौदा हर मजदूर को निजी सोने की खान देना भूल गया',
          'क्योंकि **(1) भौतिक संपत्ति (use-values) का स्रोत श्रम जितना ही प्रकृति भी है**, और **(2) व्यक्तिगत बंटवारे से पहले समाज को पूंजी की भरपाई, आपदा कोष, प्रशासन, स्कूल, स्वास्थ्य और असहाय लोगों के लिए *अनिवार्य रूप से* कटौती करनी ही होगी**',
        ],
        correctIndex: 3,
        correctExplanation:
          'Opening line by line in Section I, Marx exposes two catastrophic Lassallean errors: attributing supernatural creative power solely to **labor** ignores **Nature** (*so workers owning no natural means become slaves of land/factory monopolists!*), and demanding **"undiminished proceeds"** would bankrupt reproduction, schools, health clinics, and care for disabled/elderly citizens!',
        teachingTakeaway:
          '**Nature + Labor** = Material Wealth (`use-values`); **Six Necessary Deductions** precede personal pay in socialist cooperation!',
        explanationHi:
          'पहले ही खंड में Marx Lassalle की दो बड़ी गलतियां पकड़ते हैं: प्रकृति को भूलकर सिर्फ श्रम को सब कुछ मानना मज़दूरों के खिलाफ है (क्योंकि उत्पादन के प्राकृतिक साधन तो पूंजीपतियों के पास हैं), और बिना सामाजिक कटौतियों के ‘पूरा प्रतिफल’ देने से कोई समाज चल ही नहीं सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Pro-Capitalist Absurdity',
            whyTempting:
              'None—pure opposite!',
            refutation:
              'Marx proves capitalists appropriate surplus value produced by labor—yet material **use-values** still combine *Nature + Labor*.',
          },
          1: {
            trapName: 'Anti-Welfare Distortion',
            whyTempting:
              'Sounds like laissez-faire libertarianism.',
            refutation:
              'Marx specifically notes collective funds for **schools and health services** must grow *vastly* compared to capitalist society!',
          },
          2: {
            trapName: 'Silly Distractor',
            whyTempting:
              'Distractor.',
            refutation:
              'Zero relation to Marx’s *Gotha* critique.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Marx: Lower vs. Higher Phase of Communism & Bourgeois Equal Right',
        sourceAnchor: 'Karl Marx, Critique of the Gotha Programme (1996, pp. 214–216)',
        stem: 'Why does Marx diagnose the **first (lower) phase of communist society**—even though private capital exploitation is ended and workers receive vouchers proportional to labor hours—as still carrying the **"birthmark of bourgeois equal right"**?',
        stemHi: 'पूंजीवादी शोषण खत्म होने और काम के घंटों के हिसाब से वाउचर मिलने के बावजूद, Marx **कम्युनिस्ट समाज के पहले (निचले) चरण** को **‘बुर्जुआ समान अधिकार (*bourgeois equal right*) के जन्मचिह्न’** से ग्रस्त क्यों बताते हैं?',
        options: [
          'Because applying **one uniform equal standard (*"same pay per hour"*)** to human beings who differ naturally in health, physical stamina, and family dependents inevitably generates **unequal actual living standards**—overcome only in the higher phase (**"from each according to ability, to each according to needs"**).',
          'Because workers in Phase 1 still pay profits and rents directly to private hereditary billionaires.',
          'Because Marx argues equal pay per hour violates basic arithmetical equality.',
          'Because Phase 1 still forbids people from receiving any education or healthcare.',
        ],
        optionsHi: [
          'क्योंकि **एक जैसा समान पैमाना (‘प्रति घंटा बराबर वेतन’)** जब ऐसे लोगों पर लागू होता है जो सेहत, शारीरिक ताकत और आश्रित परिवार के आकार में प्राकृतिक रूप से अलग हैं, तो **असली जीवन स्तर असमान** बन जाता है—जो केवल ऊंचे चरण (**‘क्षमता के अनुसार योगदान, ज़रूरत के अनुसार प्राप्ति’**) में ही दूर होता है',
          'क्योंकि पहले चरण में भी मजदूर सीधे निजी अरबपतियों को मुनाफा और किराया देते रहते हैं',
          'क्योंकि Marx कहते हैं कि प्रति घंटा बराबर वेतन बुनियादी गणित की बराबरी को तोड़ता है',
          'क्योंकि पहले चरण में लोगों को शिक्षा या इलाज पाने की मनाही होती है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Marx’s subtle legal critique in Section I explains why **"equal right"** is ironically **"a right of inequality, in its content, like every right"**: measuring everyone strictly by *one dimension* (`hours worked`) treats people exclusively as identical workers while ignoring that one worker supports three kids or fights chronic illness! Only **Phase 2** (*transcending the enslaving division of labor until work becomes life’s prime want*) achieves genuine need-sensitive freedom.',
        teachingTakeaway:
          '**Equal metric on unequal people = Real inequality** (`Phase 1 bourgeois right`); **Higher Communism** aligns contribution with **Ability** and distribution with **Needs**!',
        explanationHi:
          'Marx का सूक्ष्म कानूनी तर्क यही है कि ‘समान अधिकार’ अपनी सामग्री में असमानता का अधिकार बन जाता है, क्योंकि वह इंसान को केवल ‘मजदूर’ के रूप में एक ही तराजू से तौलता है जबकि किसी के पास दो बच्चे हैं और किसी के पास नहीं—असली न्याय केवल ऊंचे चरण में ज़रूरत के आधार पर आएगा।',
        distractorAnalysis: {
          1: {
            trapName: 'Phase Confusion',
            whyTempting:
              'Confuses *capitalist transition* with Phase 1 cooperative ownership.',
            refutation:
              'Marx expressly specifies Phase 1 has **abolished private ownership of means of production** (*"nobody can give anything except his labor"*).',
          },
          2: {
            trapName: 'Arithmetic Misreading',
            whyTempting:
              'Focuses on math equivalence.',
            refutation:
              'The defect isn’t arithmetic—precisely *because* the labor-voucher exchange is arithmetically equal, **real unequal family needs produce unequal outcomes**!',
          },
          3: {
            trapName: 'Deduction Forgetfulness',
            whyTempting:
              'Missed the 6 deductions right before Phase 1!',
            refutation:
              'Collective schools and clinics *already expand sharply* inside Phase 1 via social deductions.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Michael Sandel: Priority of Right & The Unencumbered Self (Ch. 1)',
        sourceAnchor: 'Michael Sandel, Liberalism and the Limits of Justice (1998, Ch. 1)',
        stem: 'In Chapter 1 of *Liberalism and the Limits of Justice*, what fatal philosophical presupposition does **Michael Sandel** uncover beneath John Rawls’s famous thesis that **"the Right is prior to the Good"**?',
        stemHi: '*Liberalism and the Limits of Justice* के पहले अध्याय में **Michael Sandel**, John Rawls के प्रसिद्ध सिद्धांत **‘Right, Good से पहले आता है’** के नीचे किस बड़ी दार्शनिक मान्यता को उजागर करते हैं?',
        options: [
          'That all political institutions should sacrifice innocent minority individuals whenever doing so maximizes total social utility.',
          'That liberal theory presupposes an **"unencumbered self"**—a moral chooser existing strictly **prior to all constitutive attachments, heritage, and ends**, forcing Justice into a lonely *remedial* throne over higher communal virtues.',
          'That human beings possess zero capacity for voluntary choice and act purely via medieval feudal commands.',
          'That Rawls openly rejected the Original Position and Veil of Ignorance in *A Theory of Justice*.',
        ],
        optionsHi: [
          'कि जब भी कुल सामाजिक सुख बढ़ता दिखे तो सभी राजनीतिक संस्थाओं को निर्दोष अल्पसंख्यकों की बलि दे देनी चाहिए',
          'कि उदारवादी सिद्धांत एक **‘unencumbered self’** (बंधन-रहित कर्ता) मानकर चलता है—जो अपने सारे गहरे रिश्तों, विरासत और लक्ष्यों से *पहले* अलग खड़ा रहता है, जिससे न्याय ऊंचे सामुदायिक सद्गुणों के बजाय एक अकेली *मरम्मत करने वाली* गद्दी पर बैठ जाता है',
          'कि इंसानों में स्वेच्छा से चुनने की कोई क्षमता नहीं है और वे केवल मध्यकालीन सामंती आदेशों से चलते हैं',
          'कि Rawls ने *A Theory of Justice* में Original Position और Veil of Ignorance को खुलेआम खारिज कर दिया था',
        ],
        correctIndex: 1,
        correctExplanation:
          'Chapter 1 (*"Justice and the Moral Subject"*) argues Rawls’s deontological priority of **Justice** (*against Utilitarianism*) relies on a **Kantian subject standing strictly detached prior to its chosen ends**: an *"unencumbered self"* viewing loyalties and beliefs as external possessions rather than **constitutive** parts of *who we are*—simultaneously overlooking how Humean *circumstances of justice* make Justice **remedial** rather than highest human virtue!',
        teachingTakeaway:
          'Sandel Ch. 1: **Priority of Right** relies on **Unencumbered Self** (`self prior to ends`); ignores **Constitutive Community** & **Remedial nature of Justice**!',
        explanationHi:
          'अध्याय 1 (*‘Justice and the Moral Subject’*) में Sandel दिखाते हैं कि न्याय को सबसे ऊपर रखने के लिए Rawls को एक ऐसा Kantian कर्ता मानना पड़ता है जो अपने हर मूल्य और रिश्ते से पहले व बाहर खड़ा है—जिससे गहरे जुड़ाव और सामुदायिक पहचान की जड़ कट जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Utilitarian Mixup',
            whyTempting:
              'Sandel discusses Utilitarianism right alongside Rawls in Ch. 1.',
            refutation:
              'Sacrificing minorities for aggregate pleasure describes **Utilitarianism**—which *both* Rawls and Sandel fiercely oppose!',
          },
          2: {
            trapName: 'Communitarian Caricature',
            whyTempting:
              'Critics paint communitarians as hating personal agency.',
            refutation:
              'Sandel honors genuine moral reflection—his target is Rawls’s *weightless, attachment-free* self, never rejecting reflective choice altogether.',
          },
          3: {
            trapName: 'Factual Inversion',
            whyTempting:
              'Exact opposite!',
            refutation:
              'The Original Position and Veil of Ignorance *are* the exact Rawlsian foundations Sandel puts on trial in Ch. 1!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Sandel on Hume’s Circumstances of Justice & Fraternity',
        sourceAnchor: 'Michael Sandel, Liberalism and the Limits of Justice, Ch. 1 (1998)',
        stem: '**Assertion (A):** In Chapter 1, Sandel argues that elevating **Justice** as *"the first virtue of social institutions"* mistakes a **remedial safeguard** for human relational perfection.\n**Reason (R):** Applying Hume’s **circumstances of justice** (moderate scarcity + limited benevolence), Sandel notes that when an affectionate family or tight solidarity operates via **shared common goods and mutual generosity**, appealing coldly to legalistic Justice claims actually measures **moral deterioration**, not elevation.',
        stemHi: '**Assertion (A):** अध्याय 1 में Sandel तर्क देते हैं कि **न्याय** को *‘सामाजिक संस्थाओं का पहला सद्गुण’* मान बैठना एक **सुधारात्मक सुरक्षा-कवच (*remedial safeguard*)** को मानवीय रिश्तों की पूर्णता समझ लेने की भूल है।\n**Reason (R):** Hume की **circumstances of justice** (सीमित साधन + सीमित उदारता) का प्रयोग करते हुए Sandel बताते हैं कि जब कोई स्नेही परिवार या गहरा समुदाय **साझा भलाई और आपसी उदारता** से चलता है, तब वहां ठंडे कानूनी अधिकारों और न्याय की मांग करना **नैतिक पतन** दिखाता है, न कि ऊंचाई।',
        options: [
          '(A) is false, because Sandel insists cold legalistic Justice makes loving marriages stronger and warmer.',
          '(A) is true, but (R) is false because David Hume argued justice thrives *exclusively* under infinite paradise abundance.',
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Sandel जोर देते हैं कि ठंडे कानूनी अधिकार प्रेमपूर्ण विवाह को और मजबूत व गर्मजोशी भरा बनाते हैं',
          '(A) सही है, पर (R) गलत है क्योंकि David Hume ने कहा था कि न्याय केवल असीमित स्वर्गिक प्रचुरता में पनपता है',
          '(A) और (R) दोनों सही हैं, और (R), (A) की सटीक व्याख्या है',
          '(A) और (R) दोनों गलत हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'Sandel’s famous family analogy in Ch. 1 turns Rawls’s reading of **Hume’s circumstances of justice** upside down: Justice becomes urgent precisely when affection/generosity fails (`limited benevolence + scarcity`), so treating Justice as *"first virtue unconditionally"* confuses an emergency medicine with healthy community vitality!',
        teachingTakeaway:
          'Sandel’s Humean Twist: **Family relying solely on legal Rights = lost fraternity!** Justice is **remedial** upon declining shared Good.',
        explanationHi:
          'Sandel अध्याय 1 में Hume की परिस्थितियों को Rawls के खिलाफ मोड़ देते हैं: न्याय तब ज़रूरी होता है जब प्यार और उदारता कम पड़ जाएं—इसलिए अगर कोई परिवार सिर्फ अदालती अधिकारों के हिसाब से चलने लगे, तो वह न्याय की जीत नहीं बल्कि भाईचारे की हार होगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Inverted Family Example',
            whyTempting:
              'Literal misreading.',
            refutation:
              'Sandel explicitly uses the family to prove sudden appeals to strict justice signal **broken affection**.',
          },
          1: {
            trapName: 'Hume Misattribution',
            whyTempting:
              'Hume *does* discuss *"golden age of abundance"* in *Treatise/Enquiry*!',
            refutation:
              'Hume famously showed that under **infinite abundance OR boundless universal benevolence**, **Justice would be completely useless and absent**!',
          },
          3: {
            trapName: 'Double Negation Error',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) trace Sandel’s Ch. 1 argument accurately.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Cross-Unit 3: Marx & Sandel on Liberal Individualism',
        sourceAnchor: 'Marx (Gotha 1875); Sandel (Ch. 1, 1998)',
        stem: 'Compare **Marx (*Critique of the Gotha Programme*)** and **Sandel (*Liberalism and the Limits of Justice*, Ch. 1)**:\n(I) Both criticize **abstract liberal formalism** (*formal equal right* in Marx; *priority of abstract Right via an unencumbered self* in Sandel) for masking deeper concrete social relations and shared human needs.\n(II) Marx explicitly predicts that reaching Higher Communism requires abolishing the **enslaving subordination to the division of labor** and turning labor into **life’s prime want**.\n(III) Sandel accepts Rawls’s Veil of Ignorance wholly, arguing individuals *truly are* utterly unencumbered by family or language.\nWhich statements are accurate?',
        stemHi: '**Marx (*Critique of the Gotha Programme*)** और **Sandel (*Liberalism and the Limits of Justice*, Ch. 1)** की तुलना करें:\n(I) दोनों **अमूर्त उदारवादी औपचारिकता** (Marx में औपचारिक समान अधिकार; Sandel में बंधन-रहित कर्ता के ज़रिए अमूर्त Right की प्राथमिकता) की आलोचना करते हैं क्योंकि वह गहरे ठोस सामाजिक संबंधों और साझा मानवीय ज़रूरतों को छिपाती है।\n(II) Marx साफ कहते हैं कि ऊंचे कम्युनिस्ट चरण तक पहुंचने के लिए **श्रम विभाजन की गुलाम बनाने वाली अधीनता** को मिटाना होगा और श्रम को **जीवन की पहली ज़रूरत** बनाना होगा।\n(III) Sandel Rawls के Veil of Ignorance को पूरी तरह स्वीकार करते हैं कि इंसान सचमुच परिवार या भाषा से बिल्कुल बंधन-रहित होता है।\nकौन-से कथन सही हैं?',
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
          '(I), (II) और (III) सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) and (II) capture the shared anti-atomistic thread uniting Unit 3’s pairing (`Individual and Common Good`) while keeping Marx’s concrete material preconditions clear. (III) is **100% false**—it flips Sandel’s signature critique completely backwards!',
        teachingTakeaway:
          'Unit 3 Arc: Both **Marx** (`concrete needs/divided labor`) and **Sandel** (`constitutive community`) challenge **abstract liberal formalism**.',
        explanationHi:
          '(I) और (II) Unit 3 के दोनों चिंतकों के बीच के असली साझा सूत्र को पकड़ते हैं। (III) 100% गलत है क्योंकि Sandel की पूरी किताब इसी बात के खिलाफ है कि इंसान अपने सामुदायिक बंधनों से कटा हुआ ‘unencumbered’ नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Selection',
            whyTempting:
              'Overlooks Marx’s explicit Phase 2 prerequisites.',
            refutation:
              'Statement (II) quotes Marx’s exact preconditions for Higher Communism verbatim.',
          },
          2: {
            trapName: 'Direct Inversion of Sandel',
            whyTempting:
              'Uses `"unencumbered"` literally!',
            refutation:
              'Sandel coined **"unencumbered self"** strictly as a **term of critique** against Rawls!',
          },
          3: {
            trapName: 'Undiscriminating Distractor',
            whyTempting:
              'Accepted (III) casually.',
            refutation:
              '(III) directly contradicts Sandel’s entire Ch. 1.',
          },
        },
      },

      // --- UNIT 4 MCQs ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Foucault: Birth of Biopolitics & Market Veridiction (1979)',
        sourceAnchor: 'Michel Foucault, "The Birth of Biopolitics" (Rabinow Ed. 1997, pp. 73–79)',
        stem: 'In his course summary *"The Birth of Biopolitics"* (pp. 73–79), how does **Michel Foucault** reinterpret **Liberalism** in order to uncover the historical context of modern **Biopolitics**?',
        stemHi: 'अपने कोर्स सारांश *“The Birth of Biopolitics”* (pp. 73–79) में **Michel Foucault** आधुनिक **Biopolitics** का ऐतिहासिक संदर्भ खोजने के लिए **उदारवाद (*Liberalism*)** की नई व्याख्या कैसे करते हैं?',
        options: [
          'As a naive utopian fairy tale ignoring state institutions altogether.',
          'As an ancient medieval theological dogma enforcing royal divine right over bread prices.',
          'Not merely as economic ideology or rights-theory, but as a critical **art of governing (*governmentality*)** ruled by **"frugal government"** (*"always governing too much"*), converting the **Market into a site of *veridiction*** within **civil society** alongside population management.',
          'As strict authoritarian State socialism maximizing police surveillance over every factory price.',
        ],
        optionsHi: [
          'राज्य की संस्थाओं को पूरी तरह नजरअंदाज करने वाली एक भोली काल्पनिक परी-कथा के रूप में',
          'रोटी की कीमतों पर शाही दैवी अधिकार थोपने वाली एक प्राचीन मध्यकालीन धार्मिक रूढ़ि के रूप में',
          'केवल एक आर्थिक विचारधारा या अधिकार-सिद्धांत के बजाय, **‘किफायती शासन’** (*‘हमेशा ज़रूरत से ज़्यादा शासन करने’* से बचने वाली) की एक आलोचनात्मक **शासन-कला (*governmentality*)** के रूप में—जो जनसंख्या प्रबंधन के साथ **नागरिक समाज** के भीतर **बाज़ार को *veridiction* (सत्य-परीक्षा) की जगह** बनाती है',
          'हर कारखाने की कीमत पर पुलिस निगरानी बढ़ाने वाले एक सख्त सत्तावादी राज्य समाजवाद के रूप में',
        ],
        correctIndex: 2,
        correctExplanation:
          'Pages 73–79 demonstrate why Foucault’s lecture series named *"Birth of Biopolitics"* spends most pages dissecting **Liberalism**: understanding **Biopolitics** (`health, birthrate, race, population`) requires seeing how **Liberalism (`frugal government` + Market `veridiction` + `civil society`)** replaced top-down Police-State *raison d’État* with self-limiting market/population governance!',
        teachingTakeaway:
          'Liberalism = **Frugal Governmentality** + **Market as Veridiction Site** framing modern **Civil Society & Biopolitics**!',
        explanationHi:
          'Pp. 73–79 बताते हैं कि *Birth of Biopolitics* में Foucault उदारवाद पर इतना ज़ोर क्यों देते हैं: आबादी (सेहत, जन्मदर, नस्ल) के जैव-राजनीतिक प्रबंधन को समझने के लिए यह देखना ज़रूरी है कि उदारवाद एक किफायती शासन-कला बनकर बाज़ार की कीमतों को सरकारी नीति की सच्चाई परखने का पैमाना (*veridiction*) बनाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Utopian Dismissal',
            whyTempting:
              'Crude critique.',
            refutation:
              'Foucault treats Liberalism seriously as a real, powerful *practical rationality of governance*.',
          },
          1: {
            trapName: 'Chronological Inversion',
            whyTempting:
              'Mentions *"jurisdiction"* on medieval markets (`which Foucault contrasts against modern veridiction!`).',
            refutation:
              'Medieval royal regulation was *jurisdiction* (fair-price enforcement); modern liberalism transformed the market into **natural veridiction** (`truth-test`)!',
          },
          3: {
            trapName: 'Police-State Reversal',
            whyTempting:
              'Foucault analyzes *Polizeiwissenschaft* (*Police State*) in the text.',
            refutation:
              'He analyzes *Raison d’État / Police State* solely as the older system **opposed** by Liberal frugality!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Charles Mills: Ideal Theory as Ideology',
        sourceAnchor: 'Charles W. Mills, "Ideal Theory as Ideology" (Hypatia 2005, pp. 165–184)',
        stem: 'In *"Ideal Theory as Ideology,"* why does **Charles W. Mills** reject treating Rawlsian **ideal theory** as an innocent, helpful neutral starting point for curing racism and sexism?',
        stemHi: '*“Ideal Theory as Ideology”* में **Charles W. Mills** नस्लवाद और लिंगभेद मिटाने के लिए Rawls की **ideal theory** को एक निर्दोष, मददगार तटस्थ शुरुआत मानने से क्यों इनकार करते हैं?',
        options: [
          'Because Mills rejects *every* ethical value or ideal (`"ideal-as-norm"`) as harmful nonsense.',
          'Because Rawls openly celebrated white supremacy inside every chapter of *A Theory of Justice*.',
          'Because ideal theory proves formal logic cannot apply to mathematics or economics.',
          'Because constructing **idealized descriptive models** (`frictionless social ontology, idealized capacities, silence on actual oppression, strict compliance`) abstracts *away* from real systemic hierarchies—functioning functionally as **privileged ideology** delaying **non-ideal rectificatory justice**.',
        ],
        optionsHi: [
          'क्योंकि Mills हर नैतिक मूल्य या आदर्श (‘ideal-as-norm’) को नुकसानदेह बकवास मानकर खारिज करते हैं',
          'क्योंकि Rawls ने *A Theory of Justice* के हर अध्याय में खुलकर श्वेत वर्चस्व की तारीफ की थी',
          'क्योंकि ideal theory साबित करती है कि औपचारिक तर्कशास्त्र गणित या अर्थशास्त्र पर लागू नहीं हो सकता',
          'क्योंकि **आदर्शीकृत वर्णनात्मक मॉडल** (टकराव-रहित समाज, आदर्श क्षमताएं, असली उत्पीड़न पर चुप्पी, पूर्ण नियम-पालन) वास्तविक सामाजिक ऊंच-नीच को हटा देते हैं—और व्यावहारिक रूप से एक **विशेषाधिकार प्राप्त विचारधारा** बनकर **गैर-आदर्श सुधारात्मक न्याय (*non-ideal rectificatory justice*)** को टालते रहते हैं',
        ],
        correctIndex: 3,
        correctExplanation:
          'Mills cleanly separates **ideal-as-normative-value** (*indispensable!*) from **ideal-as-idealized-model** (*toxic ideology*!): pretending society starts nearly fair and strictly compliant leaves *zero* room in core political theory for race, gender subordination, care-dependency, and reparations!',
        teachingTakeaway:
          'Keep **Normative Ideals** (`YES`); reject **Idealized-Model Abstraction erasing Oppression** (`NO`) → **Non-Ideal Theory**!',
        explanationHi:
          'Mills बड़ी सफाई से दो बातों को अलग करते हैं: नैतिक आदर्श (*ideal-as-norm*) तो ज़रूरी हैं, पर काल्पनिक आदर्शीकृत मॉडल (*ideal-as-idealized-model*) में नस्लवाद और पितृसत्ता को गायब मान लेने से असली अन्याय को सुधारने की जगह ही खत्म हो जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Norm-vs.-Model Conflation',
            whyTempting:
              'Misses Mills’s explicit opening distinction on pp. 166–168!',
            refutation:
              'Mills expressly affirms **ideal-as-norm** (anti-racist/anti-sexist moral values); he attacks **ideal-as-idealized-descriptive-model**!',
          },
          1: {
            trapName: 'Intentionalist Misreading',
            whyTempting:
              'Confuses structural ideological *silence* with personal bigotry.',
            refutation:
              'Mills stresses the problem isn’t personal hatred in Rawls—it is **structural *silence* on race and gender** inside the theory’s model!',
          },
          2: {
            trapName: 'Logical Distractor',
            whyTempting:
              'Random confusion.',
            refutation:
              'Completely unrelated to Mills’s socio-political argument.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Iris Marion Young: Structural Injustice vs. Direct Bigotry',
        sourceAnchor: 'Iris Marion Young, "Structural Injustice and the Politics of Difference" (2009)',
        stem: 'According to **Iris Marion Young**, what distinguishes **structural injustice** from simple acts of individual discrimination or hatred?',
        stemHi: '**Iris Marion Young** के अनुसार, **ढांचागत अन्याय (*structural injustice*)** को व्यक्तिगत भेदभाव या नफरत की छिटपुट घटनाओं से कौन-सी बात अलग करती है?',
        options: [
          'Structural injustice occurs when **cumulative laws, built environments, divisions of labor, and cultural norms** systematically expose entire social groups (`by race, gender care-roles, or disability`) to domination or deprivation—even when individual actors commit zero illegal or malicious prejudice.',
          'Structural injustice only occurs when elected politicians announce explicitly hateful laws on television.',
          'Structural injustice means exclusively unfair architectural bridges built improperly by private civil engineers.',
          'Young argues structural injustice disappears automatically once all laws turn strictly "difference-blind."',
        ],
        optionsHi: [
          'ढांचागत अन्याय तब होता है जब **जमा हुए कानून, इमारतों-शहरों की बनावट, श्रम विभाजन और सामाजिक नियम** किसी एक व्यक्ति की गैर-कानूनी या नफरत भरी नीयत के बिना भी पूरे सामाजिक वर्गों (नस्ल, लैंगिक देखभाल-भूमिका या विकलांगता के आधार पर) को व्यवस्थित रूप से वंचना या वर्चस्व में धकेल देते हैं',
          'ढांचागत अन्याय केवल तभी होता है जब चुने हुए नेता टीवी पर खुलकर नफरत भरे कानूनों की घोषणा करें',
          'ढांचागत अन्याय का मतलब केवल निजी इंजीनियरों द्वारा गलत ढंग से बनाए गए पुलों से है',
          'Young तर्क देती हैं कि सभी कानूनों को ‘भेद-रहित’ (*difference-blind*) बनाते ही ढांचागत अन्याय अपने आप मिट जाएगा',
        ],
        correctIndex: 0,
        correctExplanation:
          'Young highlights how seemingly "neutral" social institutions (stairs-only offices disabling wheelchair users; gendered unpaid care assumptions; racially segregated housing markets) systematically restrict whole categories of people **even without intentional bad guys**—defeating simple "difference-blind" assimilation!',
        teachingTakeaway:
          'Structural Injustice = **Macro-Institutional Positioning** constraining group life-chances **without needing individual malice**!',
        explanationHi:
          'Young दिखाती हैं कि दिखने में ‘तटस्थ’ व्यवस्थाएं (जैसे सिर्फ सीढ़ियों वाले दफ्तर, महिलाओं पर बिना वेतन के देखभाल काम का बोझ, या नस्लीय आधार पर बंटे आवास बाज़ार) किसी एक व्यक्ति की बुरी नीयत के बिना भी पूरे समूहों के जीवन-अवसरों को सीमित करती हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Intentional-Prejudice Reduction',
            whyTempting:
              'Classic liberal definition of racism/sexism.',
            refutation:
              'Young coins *structural injustice* **precisely to explain inequalities surviving *after* overt hateful discrimination is outlawed**!',
          },
          2: {
            trapName: 'Literal Engineering Pun',
            whyTempting:
              'Plays on `"structural"` + stairs/infrastructure examples!',
            refutation:
              'Infrastructure illustrates **socio-institutional structure**, not defective bridge steel alone.',
          },
          3: {
            trapName: 'Assimilationist Thesis Trap',
            whyTempting:
              'States Brian Barry’s thesis rather than Young’s.',
            refutation:
              'Young writes explicitly to **refute difference-blind assimilation** (`showing why blind neutrality cements structural bias`)!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Young vs. Taylor/Fraser: Positional Difference vs. Cultural Heritage',
        sourceAnchor: 'Young (2009); Suggested Readings Taylor (1994) & Fraser (1995)',
        stem: '**Assertion (A):** In *"Structural Injustice and the Politics of Difference,"* Young carefully distinguishes a **politics of *positional* difference** from a narrower **politics of *cultural* difference**.\n**Reason (R):** Focusing purely on preserving linguistic or cultural customs (`as in narrow multiculturalism`) neglects the deep **structural material inequalities** built around **racialized stratification, gendered divisions of labor, and disability**—which require integrating **recognition and redistribution** simultaneously.',
        stemHi: '**Assertion (A):** *“Structural Injustice and the Politics of Difference”* में Young बड़े ध्यान से **स्थितिगत भिन्नता की राजनीति (*politics of positional difference*)** को संकीर्ण **सांस्कृतिक भिन्नता की राजनीति (*politics of cultural difference*)** से अलग रखती हैं।\n**Reason (R):** केवल भाषाई या सांस्कृतिक रीति-रिवाजों को बचाने पर ध्यान देना **नस्लीय श्रेणीकरण, लैंगिक श्रम-विभाजन और विकलांगता** के इर्द-गिर्द बनी गहरी **ढांचागत भौतिक असमानताओं** को अनदेखा करता है—जिनके लिए **मान्यता (recognition) और पुनर्वितरण (redistribution)** दोनों को एक साथ जोड़ना ज़रूरी है।',
        options: [
          '(A) is false, because Young insists race and disability are strictly artistic preferences unrelated to jobs or housing.',
          'Both (A) and (R) are true, and (R) provides the exact rationale of (A).',
          '(A) is true, but (R) is false because Young demands abolishing all economic redistribution completely.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Young जोर देती हैं कि नस्ल और विकलांगता का नौकरी या आवास से कोई संबंध नहीं है',
          '(A) और (R) दोनों सही हैं, और (R), (A) का सटीक आधार है',
          '(A) सही है, पर (R) गलत है क्योंकि Young आर्थिक पुनर्वितरण को पूरी तरह खत्म करने की मांग करती हैं',
          '(A) और (R) दोनों गलत हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'This captures Young’s crucial 2009 engagement with *both* **Charles Taylor** (*Cultural Recognition*) and **Nancy Fraser** (*Recognition vs. Redistribution*): treating women, disabled people, or racialized minorities solely as colorful cultural groups hides the **structural political-economic injustice** (`care-labor, zoning, built environments`) that unites cultural stigma with material deprivation!',
        teachingTakeaway:
          'Young’s **Positional Difference** (`race, gender labor, disability`) bridges **Taylor (Recognition)** and **Fraser (Redistribution)**!',
        explanationHi:
          'यह सवाल Young की Charles Taylor (सांस्कृतिक मान्यता) और Nancy Fraser (मान्यता बनाम पुनर्वितरण) दोनों के साथ बहस को पकड़ता है: महिलाओं, विकलांगों या नस्लीय अल्पसंख्यकों को सिर्फ सांस्कृतिक रूप से अलग दिखाना काफी नहीं, उनकी भौतिक ढांचागत स्थिति बदलनी होगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Aestheticized Culture Error',
            whyTempting:
              'Confuses identity politics with food/dress heritage.',
            refutation:
              'Young expressly warns *against* culturalizing race, gender, and disability at the expense of economic/spatial structures!',
          },
          2: {
            trapName: 'Anti-Redistribution Caricature',
            whyTempting:
              'Brian Barry’s accusation against multiculturalism.',
            refutation:
              'Young explicitly reaffirms economic **redistribution** as intertwined inside every positional justice struggle.',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) articulate Young’s 2009 thesis accurately.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Unit 4 Synthesis: Foucault, Mills & Young',
        sourceAnchor: 'Foucault (1997); Mills (2005); Young (2009)',
        stem: 'Examine these three insights spanning DU DSE 1 Unit 4 (*Politics of Difference & Recognition*):\n(I) **Foucault** analyzes **Liberalism** as transforming the competitive **Market** from a regulated medieval legal zone (*jurisdiction*) into an independent natural standard testing policy truth (**veridiction**).\n(II) **Charles Mills** defends **Non-Ideal Theory** precisely because traditional ideal theory routinely omits **oppression**, **dependency**, and **cognitive ideological bias**.\n(III) **Iris Marion Young** holds that removing disabled citizens’ barriers (`ramps, accommodations`) makes society unfairly "unequal," praising uniform staircases as neutral justice.\nWhich statements are accurate?',
        stemHi: 'DU DSE 1 Unit 4 (*Politics of Difference & Recognition*) से जुड़े इन तीन बिंदुओं को जांचें:\n(I) **Foucault** उदारवाद को इस तरह पढ़ते हैं कि वह प्रतिस्पर्धी **बाज़ार** को मध्यकालीन सरकारी नियंत्रण वाले क्षेत्र (*jurisdiction*) से बदलकर नीतियों की सच्चाई जांचने वाले प्राकृतिक पैमाने (**veridiction**) में बदल देता है।\n(II) **Charles Mills** **Non-Ideal Theory** का समर्थन ठीक इसलिए करते हैं क्योंकि पारंपरिक ideal theory अक्सर **उत्पीड़न**, **निर्भरता** और **वैचारिक पक्षपात** को छोड़ देती है।\n(III) **Iris Marion Young** मानती हैं कि विकलांग नागरिकों के लिए बाधाएं हटाना (रैंप, सुविधाएं) समाज को गलत तरीके से ‘असमान’ बनाता है और वे एक जैसी सीढ़ियों को तटस्थ न्याय बताती हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II) और (III) सभी',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) capture Foucault (`pp. 73–79`) and Mills (`Hypatia 2005`) accurately. (III) is **100% false**: Young uses **disability infrastructure (`stairs vs. ramps`)** specifically to prove "uniform identical treatment" hides oppressive dominant bias—requiring **differentiated accommodations** for real equal liberty!',
        teachingTakeaway:
          'Check every clause cleanly: **Young’s Social Model of Disability** treats "uniform stairs" as *structural exclusion*, never neutral fairness!',
        explanationHi:
          '(I) और (II) Foucault और Mills के विचारों को ठीक-ठीक रखते हैं। (III) 100% गलत है क्योंकि Young सीढ़ियों बनाम रैंप का उदाहरण इसी बात को साबित करने के लिए देती हैं कि सबके साथ एक जैसा ‘तटस्थ’ व्यवहार ही विकलांग लोगों के लिए ढांचागत बहिष्कार पैदा करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Mills Summary',
            whyTempting:
              'Overlooked (II).',
            refutation:
              '(II) accurately summarizes Mills’s *Hypatia* diagnosis.',
          },
          1: {
            trapName: 'Formal-Equality Trap',
            whyTempting:
              'Exact mistake assimilationist critics make about accommodations!',
            refutation:
              'Young directly attacks treating uniform stairs as neutral justice in her positional disability analysis.',
          },
          2: {
            trapName: 'All-True Trap',
            whyTempting:
              'Missed the direct flip in (III).',
            refutation:
              '(III) completely reverses Young’s position on disability.',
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
        title: 'Unit 1 Match: Social Contract (Hobbes & Rousseau)',
        instruction:
          'Match each concept from Hobbes’s *Leviathan* (Ch. 17–18, 21) and Rousseau’s *Social Contract* (Bk. II) in List I with its exact definition in List II.',
        instructionHi:
          'List I में Hobbes के *Leviathan* (Ch. 17–18, 21) और Rousseau के *Social Contract* (Bk. II) की हर अवधारणा को List II में उसकी सही परिभाषा से मिलाएं।',
        columnAHeader: 'Contractarian Concept',
        columnBHeader: 'Precise Political Meaning',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Sovereign Outside Covenant (Hobbes Ch. 18)',
            right: 'Subjects contract strictly with one another freeing sovereign from breach accusations',
            rationale:
              'Because the Sovereign signs no covenant with subjects, subjects authorize his actions rather than holding him in breach.',
            rationaleHi:
              'चूंकि Sovereign नागरिकों के साथ किसी समझौते पर दस्तखत नहीं करता, इसलिए नागरिक उसके कामों के खुद लेखक होते हैं और उस पर अनुबंध तोड़ने का आरोप नहीं लगा सकते।',
          },
          {
            id: 'u1_m1_p2',
            left: 'Storm Cargo Example (Hobbes Ch. 21)',
            right: 'Proof that fear and deterministic causality remain compatible with negative liberty',
            rationale:
              'Absence of external chains makes fearful compliance or voluntary jettisoning genuinely free.',
            rationaleHi:
              'बाहरी जंजीर न होने से डर के मारे या मजबूरी में किया गया काम (जैसे तूफान में माल फेंकना) भी Hobbes के हिसाब से स्वतंत्र होता है।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Silence of the Law & Self-Defense',
            right: 'Private everyday spheres alongside the inalienable right to resist killing oneself',
            rationale:
              'Even absolutist Hobbesian covenants void any obligation to surrender bodily survival.',
            rationaleHi:
              'कठोर Hobbesian राज्य में भी जहां कानून चुप हो वहां आज़ादी रहती है और अपनी जान बचाने का अधिकार कभी छोड़ा नहीं जा सकता।',
          },
          {
            id: 'u1_m1_p4',
            left: 'General Will vs. Will of All (Rousseau Ch. 3)',
            right: 'Shared common good contrasted with an uncoordinated aggregate of private desires',
            rationale:
              'Requires independent civic deliberation uncorrupted by coercive factions.',
            rationaleHi:
              'Rousseau *volonté générale* (साझा भलाई) को निजी इच्छाओं के जोड़ (*volonté de tous*) से अलग रखते हैं, जिसके लिए गुटबाजी से मुक्त चर्चा ज़रूरी है।',
          },
          {
            id: 'u1_m1_p5',
            left: 'The Lawgiver Paradox (Rousseau Ch. 7)',
            right: 'Foundational institutional framing without executive coercion when laws educate citizens',
            rationale:
              'Resolves the circular tension that wise laws require civic virtue while civic virtue needs wise laws.',
            rationaleHi:
              'अच्छे कानून अच्छे नागरिकों के बिना नहीं बनते और अच्छे नागरिक अच्छे कानून के बिना—इस चक्कर को Lawgiver बिना जबरदस्ती के संविधान रचकर सुलझाता है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Match: Locke’s Ch. 5 Property & Capitalism',
        instruction:
          'Match each category from John Locke’s *Second Treatise* Ch. 5 and its critical appraisals in List I with its exact role in List II.',
        instructionHi:
          'List I में John Locke के *Second Treatise* Ch. 5 की हर श्रेणी और आलोचना को List II में उसकी सही भूमिका से मिलाएं।',
        columnAHeader: 'Lockean Concept / Critique',
        columnBHeader: 'Philosophical Role',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Self-Ownership & Labor-Mixing',
            right: 'Pre-political title over common resources without needing universal human consent',
            rationale:
              'Solves Robert Filmer’s objection cleanly in §§25–30 before governments even arise.',
            rationaleHi:
              '§§25–30 में अपने शरीर व मेहनत के मालिकाना हक को अनमिली चीज़ में जोड़कर Locke बिना पूरी दुनिया की सहमति के ही निजी संपत्ति सिद्ध करते हैं।',
          },
          {
            id: 'u2_m1_p2',
            left: 'No-Spoilage & Sufficiency Provisos',
            right: 'Early natural limits capping individual taking before perishable abundance',
            rationale:
              'Binds primitive foraging strictly until non-perishable currency emerges.',
            rationaleHi:
              'टिकाऊ पैसा आने से पहले तक ये दोनों प्राकृतिक सीमाएं किसी भी व्यक्ति को ज़रूरत से ज़्यादा इकट्ठा करने और बर्बाद करने से रोकती हैं।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Tacit Consent to Money (§50)',
            right: 'Voluntary metal valuation legitimating vastly unequal private wealth pre-politically',
            rationale:
              'Durable gold never spoils, permitting boundless accumulation prior to civil statutes.',
            rationaleHi:
              'सोना न सड़ने की वजह से राज्य बनने से पहले ही लोग मौन सहमति (`§50`) से असीमित और असमान दौलत जमा करने का हक पा लेते हैं।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Turfs My Servant Has Cut (§28)',
            right: 'Alienation of wage-labor embedded directly inside Locke’s state of nature',
            rationale:
              'Cited by C. B. Macpherson as proof Locke pre-legitimates possessive-individualist wage ownership.',
            rationaleHi:
              'C. B. Macpherson `§28` को यह सबूत मानकर उठाते हैं कि Locke ने प्राकृतिक अवस्था के भीतर ही खरीदे हुए वेतन-श्रम को जायज़ मान लिया था।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Devonshire vs. American Commons (§37–41)',
            right: 'Commercial productivity claim used to justify settler enclosure of non-farmed land',
            rationale:
              'Postcolonial critiques show narrow market-tillage standards erase Indigenous stewardship as waste.',
            rationaleHi:
              'उत्तर-औपनिवेशिक आलोचक दिखाते हैं कि बाज़ारू खेती को ही ‘सुधार’ मानकर Locke ने मूल निवासियों की ज़मीन को ‘waste’ बताकर कब्ज़े का रास्ता खोला।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Marx (Gotha) & Michael Sandel',
        instruction:
          'Match each argument from Marx’s *Critique of the Gotha Programme* and Sandel’s *Liberalism and the Limits of Justice* in List I with its exact thesis in List II.',
        instructionHi:
          'List I में Marx के *Critique of the Gotha Programme* और Sandel के *Liberalism and the Limits of Justice* के हर तर्क को List II में उसके सही सिद्धांत से मिलाएं।',
        columnAHeader: 'Concept / Critique',
        columnBHeader: 'Theoretical Position',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Nature and Labor as Joint Source',
            right: 'Refutation of Lassalle showing material wealth requires natural land alongside labor',
            rationale:
              'Exposes how propertyless workers monopolized out of nature fall into class servitude.',
            rationaleHi:
              'Marx Lassalle को याद दिलाते हैं कि उपयोग-मूल्य प्रकृति और श्रम दोनों से बनते हैं, वरना प्राकृतिक साधनों से वंचित मजदूर हमेशा गुलाम रहेंगे।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Refuting Undiminished Proceeds',
            right: 'Mandatory collective deductions for reproduction, disasters, schools, health, and care',
            rationale:
              'Directly consumed wages always exclude collective community investment returning indirectly.',
            rationaleHi:
              'सीधे मज़दूरी बांटने से पहले समाज के लिए मरम्मत, आपदा, शिक्षा, स्वास्थ्य और बुजुर्गों की देखभाल की कटौती ज़रूरी है—यही समुदाय को लौटती है।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Bourgeois Right in Phase 1 Socialism',
            right: 'Uniform hourly labor standard producing unequal lives among unequal dependents',
            rationale:
              'Demonstrates why formal legal equality still requires Higher Communism’s shift toward needs.',
            rationaleHi:
              'एक ही घंटा-मानक अलग-अलग सेहत व परिवार वाले लोगों में असल असमानता पैदा करता है, इसलिए ऊंचे कम्युनिज्म में ज़रूरत के आधार पर बंटवारा होगा।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Rawls’s Unencumbered Self (Sandel)',
            right: 'Detached moral chooser stripped of constitutive community loyalties and attachments',
            rationale:
              'Sandel exposes how prioritizing Right unconditionally leaves selfhood empty or arbitrary.',
            rationaleHi:
              'Sandel दिखाते हैं कि Rawls का ‘Right की प्राथमिकता’ वाला कर्ता अपने सारे सामुदायिक बंधनों से कटा हुआ और खोखला है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Justice as Remedial Virtue (Sandel)',
            right: 'Safeguard emerging when Humean benevolence and fraternity deteriorate inside institutions',
            rationale:
              'Warns against mistaking adversarial courtroom claims for society’s highest moral achievement.',
            rationaleHi:
              'Hume की परिस्थितियों के हिसाब से न्याय तब सामने आता है जब प्यार और भाईचारा कमजोर पड़ जाए—यह समाज की सबसे ऊंची सिद्धि नहीं बल्कि मरम्मत है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Match: Foucault, Charles Mills & Iris Marion Young',
        instruction:
          'Match each concept from Unit 4 (*Biopolitics, Ideal Theory, Positional Difference*) in List I with its exact diagnostic thesis in List II.',
        instructionHi:
          'List I में Unit 4 (*Biopolitics, Ideal Theory, Positional Difference*) की हर अवधारणा को List II में उसके सटीक विचार से मिलाएं।',
        columnAHeader: 'Contemporary Category',
        columnBHeader: 'Critical Diagnosis',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Liberal Frugal Governmentality',
            right: 'Art of ruling restrained by suspicion that the state governs too much',
            rationale:
              'Foucault reads liberalism/neoliberalism as governmental practice rather than abstract rights prose.',
            rationaleHi:
              'Foucault उदारवाद को अमूर्त अधिकारों के बजाय ‘बहुत ज़्यादा शासन न करने’ की किफायती शासन-कला के रूप में पढ़ते हैं।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Market as Veridiction Site (Foucault)',
            right: 'Supply-demand pricing acting as natural truth-test judging state interventions',
            rationale:
              'Contrasted sharply with medieval royal price regulation as a site of jurisdiction.',
            rationaleHi:
              'मध्यकालीन कीमत नियंत्रण के उलट, उदारवाद में बाज़ार मांग-आपूर्ति की कीमतों के ज़रिए सरकारी नीति की सच्चाई परखने का प्राकृतिक पैमाना बन जाता है।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Ideal-as-Idealized-Model (Mills)',
            right: 'Privileged ideological abstraction erasing real oppression, disability, and bias',
            rationale:
              'Separated from normative values (`ideal-as-norm`), driving Mills’s Non-Ideal Theory.',
            rationaleHi:
              'Mills नैतिक मूल्यों (*ideal-as-norm*) को बचाते हुए उस काल्पनिक मॉडल की आलोचना करते हैं जो असली उत्पीड़न और भेदभाव को गायब कर देता है।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Structural Injustice (Young)',
            right: 'Macro-social processes disadvantaging groups without needing personal hateful intent',
            rationale:
              'Demonstrated via segregated zoning, care-work norms, and wheelchair-inaccessible spaces.',
            rationaleHi:
              'Young दिखाती हैं कि नस्लीय आवास बंटवारे या सिर्फ सीढ़ियों वाले दफ्तरों में बिना किसी व्यक्ति की नफरत के भी समूहों के साथ अन्याय होता है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Politics of Positional Difference',
            right: 'Institutional remedies addressing race, gender labor, and disability beyond mere culture',
            rationale:
              'Bridges cultural recognition cleanly with material redistribution against difference-blind assimilation.',
            rationaleHi:
              'भेद-रहित एकरूपता के खिलाफ Young नस्ल, लैंगिक श्रम और विकलांगता के लिए सांस्कृतिक मान्यता और भौतिक पुनर्वितरण दोनों को जोड़ती हैं।',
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
          'Explain how **Thomas Hobbes** reconciles absolute Sovereign power with the **liberty of subjects** in Chapter 21 of *Leviathan*, citing his examples of **the storm cargo**, **silence of the law**, and **inalienable self-preservation**.',
        questionHi:
          'समझाएं कि **Thomas Hobbes** *Leviathan* के अध्याय 21 में **तूफान में सामान फेंकने**, **कानून की चुप्पी (*silence of the law*)** और **अखंड आत्म-रक्षा** के उदाहरणों से निरंकुश Sovereign सत्ता का **नागरिकों की आज़ादी** से तालमेल कैसे बिठाते हैं।',
        keyTermsToInclude: [
          'Absence of external impediments',
          'Fear and necessity compatibilism',
          'Silence of the law',
          'Inalienable self-preservation',
          'Protection limit',
        ],
        answerOutline: [
          'Define Hobbesian liberty mechanically (`absence of external impediments to motion`).',
          'Show via the **merchant-ship storm cargo** why fear (`coercion`) and physical necessity never erase liberty.',
          'Clarify practical freedom (**silence of the law**) and the **inalienable boundary of bodily survival** (*obligation ends when Sovereign protection ends*).',
        ],
        modelAnswer:
          'In **Chapter 21 (*"Of the Liberty of Subjects"*)** of *Leviathan*, Thomas Hobbes strips "liberty" of romantic republican slogans and defines it mechanistically as **"the absence of opposition (external impediments of motion)."** Just as water flows freely down an unblocked riverbed, a human agent acts freely whenever no physical chain or wall blocks their voluntary motion—making liberty wholly compatible with both **fear** and **causal necessity**.\n\nHobbes proves this vividly with a sea-captain throwing valuable merchandise overboard during a storm: nobody tied the merchant’s arms, so sacrificing cargo out of **fear of drowning** remains fully voluntary and free—just like obeying civil laws out of fear of punishment! Practically, citizens enjoy vast everyday **liberty wherever the Sovereign’s laws keep silent** (marrying, choosing occupations, buying bread), since laws serve merely as roadside hedges rather than barriers.\n\nCrucially, however, Chapter 21 sets an unbreakable boundary rooted in the covenant’s sole end (**security**): **no covenant can bind a subject not to defend their own body**. A condemned prisoner may lawfully resist executioners, refuse self-harm or self-incrimination, and reclaim full liberty the instant the Sovereign loses power to protect them.',
        simpleAnswerHi:
          '1. **आज़ादी की यांत्रिक परिभाषा:** अध्याय 21 में Hobbes आज़ादी को ‘बाहरी शारीरिक रुकावटों का न होना’ कहते हैं—जैसे बिना बांध के बहती नदी आज़ाद है। इसी वजह से तूफान में डूबने के **डर** से जहाज़ का सामान फेंकने वाला व्यापारी भी पूरी तरह *आज़ाद* है क्योंकि किसी ने उसके हाथ नहीं पकड़े थे।\n2. **कानून की चुप्पी (*Silence of the Law*):** नागरिक की व्यावहारिक आज़ादी उन सारे रोज़मर्रा के कामों (पेशा, खाना, बच्चों की शिक्षा) में बची रहती है जिन पर Sovereign का कानून चुप है।\n3. **अखंड आत्म-रक्षा:** फिर भी अगर Sovereign किसी को खुद को मारने, घायल करने या भूखा रखने का हुक्म दे, तो नागरिक को इनकार करने का पूरा हक है क्योंकि कोई भी अनुबंध अपनी ही जान गवाने के लिए नहीं किया जा सकता।',
        examinerNote:
          'Highlight the three Ch. 21 pillars cleanly: mechanical **non-obstruction** (`storm-cargo compatibilism`), **silence of the law**, and **non-forfeitable bodily survival**.',
        sourceAnchor: 'Thomas Hobbes, Leviathan, Ch. 21 (Macpherson Ed., 1985)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Compare the theories of **Sovereignty and the Social Contract** in **Thomas Hobbes’s *Leviathan* (Ch. 17, 18, 21)** and **Jean-Jacques Rousseau’s *The Social Contract* (Book II)**, evaluating how each balances **authority, indivisibility, law, and human freedom**.',
        questionHi:
          '**Thomas Hobbes के *Leviathan* (Ch. 17, 18, 21)** और **Jean-Jacques Rousseau के *The Social Contract* (Book II)** में संप्रभुता और सामाजिक अनुबंध के सिद्धांतों की तुलना करें—यह जांचते हुए कि दोनों **सत्ता, अविभाज्यता, कानून और मानवीय स्वतंत्रता** का संतुलन कैसे बनाते हैं।',
        keyTermsToInclude: [
          'Authorization vs. Alienation',
          'Sovereign outside covenant',
          'General Will vs. Will of All',
          'Inalienable & Indivisible sovereignty',
          'Generality of law (Ch. 4) & Lawgiver',
          'Negative liberty vs. Moral autonomy',
        ],
        answerOutline: [
          'Introduction: The shared contractarian pivot—abandoning feudal/divine right to ground state legitimacy in human covenant.',
          '**Hobbes (*Ch. 17–18, 21*)**: mutual covenant among fearful equals authorizing an external Sovereign (`non-contracting party`); undivided powers; security as end; *negative liberty* compatibilism.',
          '**Rousseau (*Book II, Ch. 1–7*)**: repudiating Hobbesian subjugation (*slavery is not contract*); retaining **legislative Will** inalienably in the collective citizens (**General Will vs. Will of All**); constitutional limits (`Ch. 4`) and **Lawgiver paradox (`Ch. 7`)**.',
          'Head-to-Head Structural Contrast: Indivisibility (both agree!) vs. *Who* holds sovereignty (Ruler vs. Citizen Body); *Negative Non-Interference* vs. *Moral Self-Legislation* (*and Skinner / Berlin critiques of both*).',
        ],
        modelAnswer:
          '**1. The Contractarian Revolution:** Both **Thomas Hobbes** and **Jean-Jacques Rousseau** break cleanly with medieval hierarchical politics by rejecting "natural divine kingship": legitimate state power cannot fall from bloodlines—it must be constructed rationally by **human covenant**. Yet from identical contractarian starting premises, *Leviathan* (Ch. 17–18, 21) and *The Social Contract* (Book II) build diametrically opposed architectures of sovereignty and liberty.\n\n**2. Hobbes’s Leviathan — Security Through Alienated Authorization (Ch. 17–18, 21):** Hobbes starts in terror (*"covenants, without the sword, are but words"*). Unlike instinctive bees or ants, envious, prideful humans cannot sustain cooperative harmony without *"a common power to keep them in awe."* Consequently, every individual covenants strictly **with every other individual**—not with the ruler—to **authorize** one Sovereign (*"I authorize and give up my right of governing myself..."*). Because **the Sovereign is NOT a party to the covenant (`Ch. 18`)**:\n- **No Breach & Zero Rebellious Accusation:** The Sovereign can never commit contractual injustice—accusing the Sovereign means condemning one’s own authorized public agent.\n- **Indivisibility (`Ch. 18`):** Splitting taxation, legislation, and army control fractures peace into civil war.\n- **Negative Liberty (`Ch. 21`):** Liberty shrinks to physical non-interference (`storm-cargo compatibilism`), enjoyed silently where laws don’t regulate (`silence of the law`), terminating **strictly** when the Sovereign loses power to defend survival.\n\n**3. Rousseau’s Republic — Freedom Through Inalienable Sovereignty (Book II, Ch. 1–7):** Rousseau confronts Hobbes directly: surrendering legislative self-direction blindly to a single master doesn’t create civil liberty—it installs **peaceful dungeon tyranny** (*"tranquility inside dungeons"*). Book II anchors legitimacy in two strict principles:\n- **Inalienable & Indivisible Will (`Ch. 1–2`):** While executive force (*government/magistrates*) can be delegated temporarily, **legislative Sovereignty (Will)** belongs **inalienably** to the collective citizen assembly! Splitting will into checks-and-balances mistakes executive branches (*"emanations"*) for shattered sovereignty.\n- **General Will vs. Will of All (`Ch. 3`):** Far from naive mob majority rule (`Will of All`: sum of private factional selfishness), the **General Will** exists strictly when equal citizens ask *what advances universal common good* (`minor private biases cancel out`), strictly bounded by **Ch. 4’s Generality Rule** (*sovereign law applies equally to all, NEVER judging particular named defendants!*). Even founders face **Ch. 7’s Lawgiver paradox**—requiring a non-coercive institutional architect (*Solon, Lycurgus*) before wise laws shape citizens!\n\n**4. Comparative Evaluation & Modern Debates:** Remarkably, **both Hobbes and Rousseau defend indivisible, unified Sovereignty** against feudal parcelization! Yet they split decisively over **where Sovereignty sits** (*monarch/assembly outside contract* vs. *collective citizenry inside lawmaking*) and **what Freedom means**:\n- **Hobbes** defends **Negative Liberty** (`unimpeded motion`), which **Quentin Skinner** exposes as an ideological shield letting absolute monarchs dominate private subjects smoothly (`ignoring non-domination`).\n- **Rousseau** defends **Civic Autonomy** (`obeying universal self-authored laws`), which **Isaiah Berlin** warns risks justifying coercive paternalism whenever leaders claim superior access to the true *"General Will"* over dissenting citizens—a hazard only mitigated by honoring Book II Ch. 4’s strict ban on targeting individuals and keeping open citizen assemblies free of coercive factions.',
        simpleAnswerHi:
          '1. **साझा अनुबंधवादी मोड़ और अविभाज्यता:** दोनों दैवी राजतंत्र को खारिज कर राज्य को मानवीय अनुबंध से जोड़ते हैं और आश्चर्यजनक रूप से दोनों मानते हैं कि **संप्रभुता अविभाज्य (indivisible)** होनी चाहिए (Hobbes `Ch. 18`, Rousseau `Bk. II Ch. 2`)।\n2. **सत्ता किसके पास और अनुबंध का फर्क:** Hobbes में नागरिक आपस में समझौता कर सारी सत्ता एक बाहरी Sovereign को सौंप देते हैं जो अनुबंध का पक्षकार ही नहीं होता (`Ch. 18`), जिससे प्रजा का विद्रोह आत्म-विरोधाभास बन जाता है; वहीं Rousseau (`Bk. II Ch. 1, 4`) इसे गुलामी कहकर खारिज करते हैं—उनके अनुसार संप्रभु **General Will** खुद पूरे नागरिक समुदाय के पास अखंड और अहस्तांतरणीय रहती है, जबकि कार्यपालिका अलग रहती है।\n3. **कानून और स्वतंत्रता:** Hobbes की आज़ादी बाहरी रुकावटों के न होने (*negative liberty* और *silence of the law*, `Ch. 21`) तक सीमित है, जबकि Rousseau में आज़ादी खुद बनाए गए सामान्य कानूनों के पालन (*moral autonomy*, जहां कानून सब पर बराबर लागू हो और *Lawgiver* `Ch. 7` शुरुआत में राह दिखाए) में बसती है।',
        examinerNote:
          'Top comparative essays highlight the surprising **shared ground** (**both demand indivisible sovereignty**) while pinning down exact textual contrasts on **covenant party status (`Ch. 18`)**, **negative vs. moral liberty (`Ch. 21 vs. Bk. II`)**, and **Skinner / Berlin critical debates**.',
        sourceAnchor: 'Hobbes, Leviathan (Ch. 17, 18, 21); Rousseau, The Social Contract (Bk. II)',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Outline **John Locke’s** three natural limits on original appropriation in *Second Treatise* Chapter 5, and explain how the **invention of money** bypasses them.',
        questionHi:
          '*Second Treatise* अध्याय 5 में मूल अधिकार-ग्रहण पर **John Locke** की तीन प्राकृतिक सीमाओं की रूपरेखा दें और समझाएं कि **पैसे का आविष्कार** उन्हें कैसे पार कर जाता है।',
        keyTermsToInclude: [
          'Enough and as good',
          'No spoilage limit (§31)',
          'Labor limitation',
          'Tacit consent to money (§50)',
          'Unequal accumulation',
        ],
        answerOutline: [
          'State Locke’s initial problem: appropriating out of the original Earth-common via self-owned **labor-mixing**.',
          'List the three initial moral provisos (**Enough-and-as-good**, **No-spoilage**, and **Self-labor reach**).',
          'Explain **tacit consent to durable money (`§46–50`)**: gold coins never rot, shattering the spoilage check while productivity gains (`§37`) offset open commons—pre-politically legitimating unequal capitalism.',
        ],
        modelAnswer:
          'In Chapter 5 (*"Of Property"*) of his *Second Treatise*, **John Locke** argues individuals acquire private title out of Earth’s common resources without global permission by **mixing owned bodily labor** (`§27`)—yet binds initial gathering strictly under **three natural law boundaries**:\n1. **Sufficiency Proviso:** Leaving **"enough, and as good"** in common for others.\n2. **No-Spoilage Proviso (`§31`):** Taking *only* what can be usefully consumed before rotting (*preventing wasteful hoarding*).\n3. **Labor Ceiling:** Appropriating only within reach of one’s productive effort (*though `§28` quietly allows appropriating "turfs my servant has cut"*).\n\nLocke dramatically dissolves these egalitarian barriers via **humanity’s tacit, voluntary invention of Money (gold and silver, `§§46–50`)**. Unlike plums or venison, durable coins **never spoil**—letting landlords legitimately trade surplus wheat for hoarded silver without wasting resources! Coupled with Locke’s claim (`§37–41`) that fenced commercial cultivation increases yield hugely (*benefiting even English day-laborers over Indigenous "kings"*), **§50** concludes humanity **tacitly consented pre-politically to disproportionate, unequal capitalist possession**.',
        simpleAnswerHi:
          '1. **प्रारंभिक तीन प्राकृतिक सीमाएं:** बिना सबकी लिखित इजाज़त के श्रम-मिश्रण (`§27`) से साझा धरती पर निजी संपत्ति बनाने पर Locke तीन नैतिक रोक लगाते हैं—(1) **पर्याप्तता सीमा (*enough, and as good*)**: दूसरों के लिए काफी अच्छा बचा रहे, (2) **न सड़ने की सीमा (*no-spoilage*, `§31`)**: उतना ही लो जितना बिना खराब हुए इस्तेमाल कर सको, और (3) अपने खुद के श्रम की सीमा।\n2. **पैसे से इन सीमाओं का टूटना (`§§37, 46–50`):** जब इंसान टिकाऊ सोने-चांदी के सिक्कों पर मौन सहमति (*tacit consent*) दे देते हैं, तो खराब होने वाले अनाज को पैसे से बदलने पर **सड़ने की रोक खत्म** हो जाती है, और व्यावसायिक खेती से पैदावार बढ़ने (`§37`) के कारण **पर्याप्तता की शर्त भी बदल जाती है**—जिससे राज्य बनने से पहले ही असमान संपत्ति वैध हो जाती है।',
        examinerNote:
          'Ensure you cite **both mechanisms** unlocking inequality in Ch. 5: **non-perishable Money (`spoilage`)** AND **commercial productivity (`§37` offsetting sufficiency)**.',
        sourceAnchor: 'John Locke, Second Treatise of Civil Government, Ch. 5 (Sherman Ed.)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Critically assess how **John Locke’s Chapter 5 ("Of Property")** laid philosophical foundations for **the emergence of capitalism**, engaging **C. B. Macpherson’s** *"possessive individualism"* thesis and **postcolonial critiques** of agricultural "waste."',
        questionHi:
          'आलोचनात्मक मूल्यांकन करें कि **John Locke का अध्याय 5 (‘Of Property’)** **पूंजीवाद के उदय** की दार्शनिक नींव कैसे रखता है—**C. B. Macpherson** के *‘possessive individualism’* और कृषि संबंधी ‘waste’ पर **उत्तर-औपनिवेशिक आलोचनाओं** को जोड़ते हुए।',
        keyTermsToInclude: [
          'Possessive individualism',
          'Servant cut turfs (§28)',
          'Tacit consent to inequality (§50)',
          'Colonial "waste" (§37–43)',
          'Nozick / Waldron counterpoints',
        ],
        answerOutline: [
          'Trace Ch. 5’s structural pivot from small subsistence labor into unlimited unequal market ownership.',
          'Apply **Macpherson’s Possessive Individualism**: alienable wage-labor (`§28 servant turfs`) + endless accumulation via money (`§50`) converting natural law into class property protection.',
          'Examine the **colonial logic of "waste"** (`Devonshire vs. wild America`, `§37–43`): delegitimizing non-European hunting commons to validate settler enclosure.',
          'Balance with **Waldron/Simmons** (`First Treatise §42` charity duty) and **Nozick’s tomato-juice critique**.',
        ],
        modelAnswer:
          'Few chapters in modern political philosophy wielded greater world-historical force than **Chapter 5 (*"Of Property"*) of John Locke’s *Second Treatise***. While crafted explicitly to defend citizens’ estates against arbitrary royal taxation (`Filmer`), critical political economists and historians reveal how Locke simultaneously transformed natural rights into the ideological charter of **agrarian capitalism and colonial enclosure**.\n\n**1. From Laboring Commoner to Capitalist Accumulator:** Locke begins in **§§25–31** inside a modest moral universe: every person owns their own person, mixing labor directly with apples and soil under tight **spoilage** and **sufficiency** fences. Yet **three sharp pivots** dissolve those egalitarian fences completely:\n- **Pivot 1 — Wage-Labor Alienation (`§28`):** Without pausing to justify how an ostensibly *inalienable* person’s labor transfers to another, Locke bundles *"the grass my horse has bit; **the turfs my servant has cut**; and the ore I have digged"* smoothly under the master’s title! **C. B. Macpherson (*Possessive Individualism*)** identifies this slip as decisive: Locke already presupposes a capitalist wage-market inside the State of Nature.\n- **Pivot 2 — Monetary Accumulation (`§§46–50`):** Assigning durable exchange-value to gold coins eliminates natural spoilage limits. By silently accepting money, humans *"by a tacit and voluntary consent"* legitimate **disproportionate, unequal land concentration** (`§50`) *before* governments even hold elections—turning civil legislatures mainly into trustees shielding already-unequal estates (**Engels’s** core critique of liberal state neutrality!).\n- **Pivot 3 — Colonial "Improvement" vs. "Waste" (`§§37–43`):** Confronting the shrinking commons crisis, Locke contends fenced English commercial farming yields up to a hundred times more food than *"uncultivated waste of America,"* where Indigenous rulers live poorer than English day-laborers. Postcolonial scholars (**James Tully, Bhikhu Parekh**) demonstrate how branding nomadic/seasonal stewardship as *"waste"* legitimized settler dispossession without Indigenous consent.\n\n**2. Critical Debates and Defenses:** **Jeremy Waldron** and **A. John Simmons** push back sympathetically against painting Locke merely as a ruthless capitalist apologist—pointing to *First Treatise* §42 (establishing an unconditional **right of charity** for desperate starving subjects against surplus luxury!) and arguing Locke sincerely held market efficiency uplifted propertyless workers. Yet even granting charitable curbs and acknowledging **Nozick’s** analytic doubt over literal *"tomato-juice mixing,"* Chapter 5 remains the decisive bridge uniting **pre-political natural rights** with **capitalist market inequality**.',
        simpleAnswerHi:
          '1. **पूंजीवादी बदलाव के तीन मोड़:** Locke अध्याय 5 की शुरुआत तो छोटे बराबरी वाले गुज़ारे से करते हैं, पर `§50` में टिकाऊ पैसे की मौन सहमति से असीमित पूंजी संचय को वैध बना देते हैं।\n2. **Macpherson का Possessive Individualism (`§28`):** C. B. Macpherson दिखाते हैं कि `§28` में *‘मेरे नौकर के काटे हुए घास के ढेर’* को मालिक की संपत्ति बताकर Locke ने राज्य बनने से पहले ही खरीदे हुए वेतन-श्रम को प्राकृतिक मान लिया—जिससे बिना ज़मीन वाले मज़दूर का वर्ग पैदा होता है।\n3. **उपनिवेशी ‘Waste’ का तर्क (`§§37–43`) और प्रति-तर्क:** यूरोपीय बाड़बंदी वाली खेती को ही ‘सुधार’ और अमेरिका के मूल निवासियों की साझा शिकार भूमि को ‘waste’ बताकर Locke ने उपनिवेशी कब्ज़े को वैधता दी। संतुलन के लिए Waldron/Simmons (`First Treatise §42` के ज़रूरतमंदों के दान-अधिकार) और Nozick की ‘टमाटर के रस’ वाली आलोचना भी जोड़ें।',
        examinerNote:
          'Reward showing **exact textual hinges (`§28`, `§37–43`, `§50`)** connecting Locke’s early moral labor argument smoothly to **Macpherson’s wage-labor critique** and **colonial enclosure debates**.',
        sourceAnchor: 'Locke Ch. 5 (Sherman Ed.); Macpherson; Engels (Unit 2 Suggested Readings)',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain why **Karl Marx** classifies **"equal right"** in the first phase of communism as **"still bourgeois right"** (*Critique of the Gotha Programme*), and state the conditions required for the **higher phase**.',
        questionHi:
          'समझाएं कि **Karl Marx** कम्युनिज्म के पहले चरण में ‘समान अधिकार’ (*equal right*) को **‘अभी भी बुर्जुआ अधिकार’** क्यों कहते हैं (*Critique of the Gotha Programme*), और **ऊंचे चरण** के लिए कौन-सी शर्तें ज़रूरी बताते हैं।',
        keyTermsToInclude: [
          'First vs. Higher phase of communism',
          'Labor-equivalent vouchers',
          'Bourgeois equal right',
          'Right of inequality',
          'Ability to Needs',
        ],
        answerOutline: [
          'Define **Phase 1 distribution**: after collective deductions, producers receive proportional to labor hours worked (`equal standard`).',
          'Explain why **equal standard = bourgeois right**: individuals differ in bodily strength, health, and family dependents, causing formal equality to produce real inequality.',
          'List **Phase 2 prerequisites**: abolishing enslaving division of labor, labor becoming **life’s prime want**, and abundant cooperative wealth yielding **"From each according to his ability, to each according to his needs!"**',
        ],
        modelAnswer:
          'In Section I of *Critique of the Gotha Programme* (1875), **Karl Marx** distinguishes two historical phases emerging after capitalism. In the **first (lower) phase**, private ownership of production disappears, yet society remains stamped with capitalist *"birthmarks."* After mandatory communal deductions (`reproduction, schools, clinics, care`), each worker receives labor-vouchers strictly proportional to hours contributed (**exchange of equivalents**).\n\nWhy does Marx shock fellow socialists by labeling even this fair payment **"still in principle—bourgeois right"**? Because **"right by its very nature can consist only in the application of an equal standard."** Workers are not uniform factory-robots: one worker is single and vigorous, while another has chronic illness and four dependent children! Paying *both* identically per hour under one blind yardstick means Worker A lives comfortably while Worker B struggles—proving **equal formal right is structurally "a right of inequality, in its content!"**\n\nCrossing *"the narrow horizon of bourgeois right"* into **Communism’s Higher Phase** demands deep social transformation: **(1)** abolishing the **enslaving subordination to the division of labor** (mental vs. physical rift); **(2)** transforming labor from dreary survival into **life’s prime want**; and **(3)** overflowing cooperative wealth—enabling **"From each according to his ability, to each according to his needs!"**',
        simpleAnswerHi:
          '1. **पहला चरण और ‘बुर्जुआ अधिकार’:** पूंजीवाद खत्म होने के तुरंत बाद, सामाजिक कटौतियों (मरम्मत, स्कूल, स्वास्थ्य, देखभाल) के बाद हर मज़दूर को उसके काम के घंटों के हिसाब से बराबर हिस्सा मिलता है। Marx इसे ‘बुर्जुआ समान अधिकार’ कहते हैं क्योंकि लोग अपनी सेहत, ताकत और परिवार के आश्रितों की संख्या में अलग-अलग होते हैं—ऐसे में **असमान लोगों पर एक ही समान पैमाना** लगाने से असल जीवन में फिर गैर-बराबरी पैदा होती है।\n2. **ऊंचे चरण की शर्तें:** इससे आगे बढ़ने के लिए मानसिक व शारीरिक श्रम के बीच का गुलाम बनाने वाला श्रम-विभाजन खत्म होना होगा, श्रम केवल ज़िंदा रहने का बोझ न रहकर **जीवन की पहली ज़रूरत (*life’s prime want*)** बनना होगा, और उत्पादक ताकतों की प्रचुरता के साथ नया नियम लागू होगा: *‘हर किसी से उसकी क्षमता के अनुसार, हर किसी को उसकी ज़रूरत के अनुसार!’*',
        examinerNote:
          'Emphasize the exact *structural* reason Phase 1 remains flawed: **equal uniform metrics applied across biologically/familially *unequal* people always produce unequal real welfare**.',
        sourceAnchor: 'Karl Marx, Critique of the Gotha Programme (1996, pp. 214–216)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine **Michael Sandel’s** critique of Rawlsian **Deontological Liberalism** in Chapter 1 of *Liberalism and the Limits of Justice* (`"Justice and the Moral Subject"`), detailing why he rejects **the Priority of Right** and the **"unencumbered self."**',
        questionHi:
          '*Liberalism and the Limits of Justice* के अध्याय 1 (‘Justice and the Moral Subject’) में Rawls के **Deontological Liberalism** पर **Michael Sandel** की आलोचना की जांच करें—यह स्पष्ट करते हुए कि वे **Right की प्राथमिकता** और **‘unencumbered self’** को क्यों खारिज करते हैं।',
        keyTermsToInclude: [
          'Deontological liberalism',
          'Priority of Right over Good',
          'Unencumbered self',
          'Constitutive community',
          'Hume’s circumstances of justice (remedial virtue)',
        ],
        answerOutline: [
          'Frame **John Rawls’s *A Theory of Justice*** thesis: *"Justice is the first virtue"* and **Right precedes Good**.',
          'Trace **Sandel’s metaphysical unmasking**: showing why prioritizing Right requires an **"unencumbered self"** (`standing wholly prior to its ends/attachments behind the Veil of Ignorance`).',
          'Present Sandel’s **Dilemma**: stripped of constitutive bonds, an unencumbered chooser lacks *substantive agency*—making choices either arbitrary or covertly reliant on shared identity.',
          'Contrast **Remedial Justice** (*Hume’s scarcity/limited benevolence family analogy*) with Rawlsian/feminist counter-replies (`Okin`, *Political Liberalism*).',
        ],
        modelAnswer:
          'In Chapter 1 (*"Justice and the Moral Subject"*) of *Liberalism and the Limits of Justice* (1998), **Michael Sandel** initiates the landmark communitarian critique of **John Rawls’s *A Theory of Justice***. Crucially, Sandel shares Rawls’s rejection of **Utilitarianism** (*which recklessly treats human society as one giant pleasure-bucket*); instead, he targets **Deontological Liberalism’s** crowning claim that **"Justice is the first virtue of social institutions"** because **the Right is strictly prior to the Good**.\n\n**1. The Unencumbered Self Behind the Veil:** Why did Rawls insist principles of Justice must be picked *before* people know anything about their religious values, loves, heritage, or conception of the good life? Because Rawls’s Kantian moral subject sits strictly **prior to its ends** (*"The self is prior to the ends which are affirmed by it"*). Sandel dubs this disembodied agent the **"unencumbered self"**: viewing every loyalty, patriotism, friendship, and belief not as defining *who I am*, but as detachable consumer possessions I freely strap on or discard!\n\nSandel springs a deep conceptual trap: **either** some moral ties are **constitutive** of human identity (so removing them behind the Veil of Ignorance destroys real selfhood rather than revealing *"pure agency"*), **or** a completely empty chooser devoid of constitutive ideals possesses zero principled ground for choosing *anything* non-arbitrarily!\n\n**2. Justice as a *Remedial* Virtue, Not Supreme Crown:** Adapting **David Hume’s circumstances of justice** (*justice is required only under moderate scarcity and limited human generosity*), Sandel asks us to imagine an **affectionate, generous family**. If siblings suddenly stop sharing spontaneously out of love and start citing strict courtroom entitlements (`"Article 2 entitles me to fair compensation for chores"`), has that household climbed *up* morally—or **suffered a painful decline in solidarity**? **Justice is fundamentally remedial**: indispensable when benevolence cracks, yet lower than shared **fraternity and constitutive common goods**.\n\n**3. Counter-Replies:** Rawlsians (`Political Liberalism`, **Kymlicka**) insist the Original Position is a **political representation tool**, not weird metaphysics denying family bonds, while feminists (**Susan Moller Okin**) warn passionately that traditional "shared family/community love" routinely shields patriarchal oppression unless protected fiercely by **prior individual Rights**!',
        simpleAnswerHi:
          '1. **Right की प्राथमिकता और Unencumbered Self:** Sandel उपयोगितावाद के खिलाफ Rawls के विरोध से तो सहमत हैं, पर यह उजागर करते हैं कि ‘Right को Good से पहले’ रखने के लिए Rawls को एक ऐसा Kantian कर्ता मानना पड़ता है जो अपने हर रिश्ते, इतिहास और सामुदायिक लगाव से पहले और अलग खड़ा हो (**unencumbered self**)।\n2. **Sandel की दुविधा और सुधारात्मक न्याय (*Remedial Justice*):** यदि कर्ता के पास अपनी कोई ठोस पहचान या गहरे बंधन न हों, तो उसके चुनाव मनमाने हो जाते हैं—और Hume की ‘circumstances of justice’ (सीमित संसाधन और सीमित उदारता) के आधार पर किसी स्नेही परिवार में कानूनी अधिकारों पर ज़ोर देना ऊंचाई नहीं बल्कि रिश्तों की दरार (*remedial virtue*) दिखाता है।\n3. **जवाब और प्रति-जवाब:** Rawls और नारीवादी आलोचक कहते हैं कि रिश्तों की समीक्षा करने की आज़ादी ज़रूरी है, पर Sandel उत्तर देते हैं कि सार्थक आलोचना भी खुद हमारे साझा सामुदायिक मूल्यों के अंदर से ही निकलती है।',
        examinerNote:
          'High marks connect Sandel’s **Kantian unencumbered-self critique** directly with his **Humean "remedial virtue / family" insight** and include **Rawlsian/feminist counter-arguments** cleanly.',
        sourceAnchor: 'Michael Sandel, Liberalism and the Limits of Justice (1998, Ch. 1)',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Michel Foucault’s** key claims in *"The Birth of Biopolitics"* (pp. 73–79): why does he analyze **Liberalism** as an **art of government ("frugality")** and **market *veridiction*** in relation to **Biopolitics**?',
        questionHi:
          '*“The Birth of Biopolitics”* (pp. 73–79) में **Michel Foucault** के मुख्य दावे समझाएं: वे **Biopolitics** के संदर्भ में **उदारवाद** को **‘किफायती शासन-कला’ (*art of government / frugality*)** और **बाज़ार *veridiction*** के रूप में क्यों पढ़ते हैं?',
        keyTermsToInclude: [
          'Art of government (governmentality)',
          'Frugal government ("govern too much")',
          'Market as site of veridiction (vs. jurisdiction)',
          'Civil society & population',
          'Biopolitics',
        ],
        answerOutline: [
          'State Foucault’s nominalist method: bypass abstract "State/Sovereignty" universals to inspect **governmental practices**.',
          'Contrast early modern **Raison d’État** (*total regulation*) with **Liberal Governmentality** (**frugal government** restrained by *"always governing too much"*).',
          'Explain the historical shift of the **Market from *Jurisdiction* to *Veridiction*** (*price truth-test limiting state rule*), framing **civil society** as the concrete terrain where **Biopolitics** manages populations (`health, birth, race`).',
        ],
        modelAnswer:
          'In his 1979 lecture summary *"The Birth of Biopolitics"* (Rabinow Ed. 1997, pp. 73–79), **Michel Foucault** studies **Biopolitics**—how modern states manage biological traits of living **populations** (`health, hygiene, birthrates, longevity, race`)—by unexpectedly focusing intensely on **Liberalism and Neoliberalism**.\n\nRefusing static abstractions like *"The State,"* Foucault examines **Liberalism not as mere rights ideology or pure economics**, but as a historical **"art of government" (*governmentality*)**. Whereas early modern *raison d’État* (`Police State`) strove to maximize regulatory control everywhere, **Liberalism** operates via **rational suspicion**: *"One always governs too much"* (**principle of frugal government**).\n\nWhat enforces that internal state restraint? Political economy converted the **Market** from a medieval **site of *jurisdiction*** (policed by royal fair-price courts against fraud) into an autonomous **site of *veridiction*** (*"truth-telling"*): natural market prices act as an objective truth-test exposing misguided state interference! Crucially, Foucault demonstrates that this **liberal space of *civil society*** and economic maximization is the exact framework inside which population **Biopolitics** operates.',
        simpleAnswerHi:
          '1. **नामवादी पद्धति और शासन-कला:** Foucault ‘राज्य’ या ‘संप्रभुता’ जैसे अमूर्त शब्दों के बजाय यह देखते हैं कि शासन करने के असली तरीके (*governmental practices*) कैसे चलते हैं। प्रारंभिक *Raison d’État* के हर चीज़ पर नियंत्रण लगाने वाले पुलिस-राज्य के उलट, **उदारवाद** इस संदेह से पैदा होता है कि राज्य हमेशा ‘ज़रूरत से ज़्यादा शासन’ करता है—इसलिए वह **किफायती शासन (*frugal government*)** की कला है।\n2. ***Jurisdiction* से *Veridiction* बनाम Biopolitics:** मध्यकाल में बाज़ार सरकारी न्याय-नियंत्रण (*jurisdiction*) की जगह था, पर उदारवाद बाज़ार को मांग-आपूर्ति के प्राकृतिक नियमों वाली **सत्य-परीक्षा (*veridiction*)** बना देता है जो बताती है कि कौन-सी नीति सही है या गलत।\n3. **Biopolitics से संबंध:** आबादी (सेहत, जन्मदर, नस्ल) का जैव-राजनीतिक प्रबंधन इसी उदारवादी ‘नागरिक समाज’ और बाज़ार-सत्य के ढांचे के भीतर ही समझा जा सकता है।',
        examinerNote:
          'Clearly spotlight *why* Liberalism occupies most of *Birth of Biopolitics* (`pp. 73–79`): **Market veridiction** + **frugal governmentality** + **civil society** frame population **biopolitics**.',
        sourceAnchor: 'Michel Foucault, "The Birth of Biopolitics" (Rabinow Ed. 1997, pp. 73–79)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Charles W. Mills’s *"Ideal Theory as Ideology"* (2005)** and **Iris Marion Young’s *"Structural Injustice and the Politics of Difference"* (2009)** as a decisive challenge to mainstream **"difference-blind" liberal political philosophy**.',
        questionHi:
          'मुख्यधारा के **‘भेद-रहित’ (*difference-blind*) उदारवादी राजनीतिक दर्शन** के लिए एक निर्णायक चुनौती के रूप में **Charles W. Mills के *“Ideal Theory as Ideology”* (2005)** और **Iris Marion Young के *“Structural Injustice and the Politics of Difference”* (2009)** का आलोचनात्मक संश्लेषण करें।',
        keyTermsToInclude: [
          'Ideal-as-norm vs. Idealized-model',
          'Mills’s six ideological distortions',
          'Non-ideal theory',
          'Structural injustice',
          'Positional vs. cultural difference',
          'Recognition & Redistribution (Fraser/Taylor)',
        ],
        answerOutline: [
          'Introduction: The post-Rawlsian shift in political philosophy from neutral ideal abstraction toward real-world non-ideal structural accountability.',
          '**Charles Mills (2005)**: Separating legitimate *ideal-as-norm* from ideological *idealized descriptive models* (`six distortions: social ontology, capacities, silence on oppression, institutions, cognitive sphere, strict compliance`) → urgent need for **Non-Ideal Theory**.',
          '**Iris Marion Young (2009)**: Anatomy of **structural injustice** (*cumulative systemic positioning without overt malice*) and **politics of positional difference** (`race, gender care-labor, disability`) challenging **difference-blind assimilation** (`Brian Barry`).',
          'Engagement with Rival Debates: **Rawlsian ideal-compass defenders** (*Swift/Robeyns*), **Nancy Fraser’s *Recognition vs. Redistribution*** tension, and **Charles Taylor’s cultural multiculturalism**.',
          'Conclusion: How Mills + Young transform justice theory into an emancipatory tool grounded in embodied lived inequality.',
        ],
        modelAnswer:
          '**1. The Illusion of Neutral Abstraction in Contemporary Political Theory:** Following John Rawls’s *A Theory of Justice* (1971), mainstream Anglo-American political philosophy centered on constructing impartial "difference-blind" principles inside perfectly compliant imaginary societies. In **DU DSE 1 Unit 4**, **Charles W. Mills’s *"Ideal Theory as Ideology"* (2005)** and **Iris Marion Young’s *"Structural Injustice and the Politics of Difference"* (2009)** mount a devastating twin critique proving that **abstracting away from historical race, gender, class, and disability does NOT achieve neutrality—it actively naturalizes structural domination**.\n\n**2. Charles W. Mills: How Ideal Theory Functions as Ideology (pp. 165–184):** Notice Mills’s surgical precision right away: he does **NOT** reject moral values or justice ideals (**ideal-as-norm**); every anti-racist or feminist movement fights for fierce moral norms! What Mills attacks is **ideal-as-idealized-model**—building political philosophy exclusively around fictional well-ordered societies purged of oppression.\n\nMills exposes **six interlocking ideological distortions** embedded inside ideal modeling:\n1. **Idealized Social Ontology:** Picturing society as an agreement among isolated equal atoms rather than hierarchies forged by empire, patriarchy, and race.\n2. **Idealized Capacities:** Treating human agents uniformly as physically strong, self-sufficient adults—erasing bodily fragility, childhood, and unpaid care (**feminist care critique**).\n3. **Silence on Oppression:** In five decades of Rawlsian treatises, systemic white supremacy and gender subordination virtually vanish as central theoretical themes!\n4. **Idealized Social Institutions:** Treating markets and families as smoothly benevolent.\n5. **Idealized Cognitive Sphere:** Ignoring how privileged academics’ own racial/class insulation skews philosophical "intuitions."\n6. **Strict Compliance:** Focusing solely on rules everyone already obeys effortlessly rather than resisting entrenched **non-compliance**.\n\nCombined with the overwhelming demographic privilege of academic philosophy, ideal abstraction operates sociopolitically as **ideology**: shifting focus away from **rectificatory justice** (*reparations, desegregation*) toward Cloud-Castle puzzles! Mills therefore demands centering **Non-Ideal Theory** rooted directly in concrete historical subordination.\n\n**3. Iris Marion Young: Structural Injustice & Positional Difference (pp. 362–383):** Complementing Mills’s epistemological critique, **Iris Marion Young** attacks mainstream liberal **assimilationism** (exemplified by Brian Barry), which insists justice simply means applying identical *"difference-blind"* statutes to all citizens equally. Why does formal blindness fail? Because real societies exhibit **structural injustice**: macro-institutional configurations (*racially segregated housing zoning, uncompensated gendered care-work, stairs-only workplace design*) systematically place marginalized groups under heightened threat of **domination and deprivation** while silently awarding privileged groups unearned advantages—**even when no living individual commits intentional bigotry!**\n\nImportantly, Young separates **politics of *positional* difference** sharply from softer **multicultural *"cultural* difference"** (**Charles Taylor**, *Suggested Reading*). Reducing racial, gendered, or disabled injustice merely to *"respecting ethnic dances or dialects"* leaves material-spatial inequality wholly untouched! Analyzing **three urgent structural axes**—*(i) Racial segregation*, *(ii) Gendered care-labor division*, and *(iii) the Social Model of Disability* (`stairs disable, not impairment alone`)—Young proves **group-specific institutional accommodations** (`wheelchair ramps, multilingual civic access, affirmative repair, family care restructuring`) are necessary instruments for equal capability!\n\n**4. Engaging Ideal Defenders & Nancy Fraser’s Redistribution Critique:** Two major philosophical replies challenge Mills and Young. First, **ideal-theory defenders** (**Adam Swift, Ingrid Robeyns**) contend that *"without an ideal-compass blueprint, non-ideal reformers cannot distinguish genuine justice from cynical compromise."* Mills answers cleanly that **comparative non-ideal ethics** easily recognizes undeniable historical horrors (*Jim Crow, patriarchal violence, unbuilt ramps*) *without* first drafting pure utopias. Second, **Nancy Fraser (*1995*, Suggested Reading)** asks whether blending **class redistribution** (*aimed at abolishing disadvantaged classes*) with **cultural recognition** (*aimed at celebrating group identity*) muddles incompatible remedies. Young responds cleanly right inside her 2009 essay: **positional groups** like race, gender, and disability sit **inextricably across BOTH status-norms AND material economies**—requiring simultaneous structural redistribution and positional accommodation.\n\n**5. Conclusion:** United together, **Mills** and **Young** complete Unit 4’s transformation of Social & Political Philosophy: stripping away false comfort from *"blind"* liberal neutrality and anchoring political philosophy inside **embodied historical realities of structural power, difference, and repair**.',
        simpleAnswerHi:
          '1. **तटस्थ अमूर्तता का भ्रम:** Rawls के बाद के उदारवादी दर्शन ने न्याय को ऐसे काल्पनिक, नियम-पालक समाज में खोजा जहां नस्लवाद या लिंगभेद का कोई इतिहास न हो—जिसके खिलाफ Mills (2005) और Young (2009) मजबूत चुनौती पेश करते हैं।\n2. **Mills (2005) और Non-Ideal Theory:** Mills नैतिक आदर्शों (*ideal-as-norm*) को तो मानते हैं, पर असली उत्पीड़न, विकलांगता और वैचारिक पक्षपात को गायब करने वाले आदर्शीकृत मॉडल (*idealized-model*) को विशेषाधिकार की विचारधारा बताकर नकारते हैं और वास्तविक अन्याय को ठीक करने वाली **Non-Ideal Theory** की मांग करते हैं (Swift/Robeyns के आदर्श-दिशासूचक बचाव को तुलनात्मक गैर-आदर्श मानदंडों से काटते हुए)।\n3. **Young (2009) और Positional Difference:** Young दिखाती हैं कि नस्लीय आवास बंटवारे, लैंगिक देखभाल-काम और केवल सीढ़ियों वाले दफ्तरों में बिना किसी व्यक्तिगत नफरत के भी **ढांचागत अन्याय** पैदा होता है। Taylor की संकीर्ण सांस्कृतिक पहचान से आगे बढ़ते हुए वे Fraser की पहचान व आर्थिक पुनर्वितरण दोनों को **Politics of Positional Difference** में जोड़ती हैं।',
        examinerNote:
          'Top DU essays clearly maintain Mills’s distinction (`ideal-as-norm` vs `idealized-model`), distinguish Young’s **positional difference** from Taylor’s **cultural difference**, and directly address the **Swift/Robeyns** and **Nancy Fraser** counter-arguments.',
        sourceAnchor: 'Charles W. Mills (Hypatia 2005); Iris M. Young (2009); Suggested Readings Taylor & Fraser',
      },
    ],
  },
};

export default suite;
