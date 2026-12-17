import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dse_7',
  code: 'DSE 7',
  semester: 1,
  title: 'Environment and Animal Ethics',
  guideWords: 'ANTHROPOCENTRISM — BIOCENTRISM — SENTIENCE & DHARMA',
  orientation: {
    simpleOverview:
      'When you walk past a stray dog, chop down an old tree, or watch a river turn foamy with factory waste, a quiet question arises: do non-human creatures and ecosystems matter for their own sake, or only because humans find them useful? This course traces how philosophy widens the circle of moral concern step by step. We start with human-centered views that weigh nature by human happiness and economic trade-offs, then step outward to ethics that honor every living plant and animal as pursuing its own good, and to land ethics that treat whole forests and watersheds as living communities. Next, we zoom in on animal suffering and animal rights, asking whether animals deserve legal protection just as people do. Finally, we turn to Indian traditions—sacred rivers, cosmic order, and dilemmas in the epics—to see how classical Indian thought speaks to modern ecology.',
    simpleOverviewHi:
      'जब आप किसी आवारा कुत्ते के पास से गुजरते हैं, कोई पुराना पेड़ कटते देखते हैं, या फैक्ट्री के झाग से भरी नदी पर नज़र डालते हैं, तो एक शांत सवाल उठता है: क्या गैर-इंसानी जीवों और प्रकृति की कीमत सिर्फ इसलिए है कि वे इंसान के काम आते हैं, या उनका अपना भी कोई महत्व है? यह course दिखाता है कि दर्शनशास्त्र किस तरह नैतिक चिंता के दायरे को कदम-दर-कदम बड़ा करता है। शुरुआत हम इंसान-केंद्रित सोच से करते हैं जो प्रकृति को मानव सुख और आर्थिक नफे-नुकसान से तौलती है, फिर हर जीवित पेड़-पौधे और जीव के सम्मान तक बढ़ते हैं, और आगे बढ़कर पूरे जंगल व नदियों को एक जीवित समुदाय मानने वाली land ethics को देखते हैं। इसके बाद हम जानवरों की पीड़ा और उनके अधिकारों पर रुकते हैं, और आखिर में भारतीय परंपराओं — पवित्र नदियों, ब्रह्मांडीय व्यवस्था और महाकाव्यों की नैतिक दुविधाओं — से पूछते हैं कि प्राचीन चिंतन आज की पारिस्थितिकी से कैसे बात करता है।',
    whatIsIt:
      '**Environment and Animal Ethics (`DU DSE 7 / CBCS PHIL 215`)** maps the widening circle of moral consideration from exclusive human self-interest (*anthropocentrism*) outward to individual living organisms (*biocentrism*), whole ecological communities (*ecocentric holism*), sentient non-human animals (*utilitarian equality & deontological rights*), and classical-to-contemporary **Indian environmental and animal traditions**. Moving sharply between hard-nosed policy economics (*William Baxter*), normative nature philosophy (*Paul Taylor, Aldo Leopold*), contemporary animal liberation debates (*Peter Singer, Tom Regan*), and South Asian ecological & epic ethics (*George A. James, Veena R. Howard*), DSE 7 trains students to arbitrate high-stakes clashes uniting ecology, interspecies justice, and civilizational philosophy.',
    whyItMatters:
      'Every major planetary crisis forces brutal philosophical trade-offs: *(1)* Should a clean river or endangered species be saved solely when doing so yields measurable human welfare (`Baxter’s "optimal pollution"`), or does living nature carry non-negotiable **intrinsic value** (`Nelson 2004`)? *(2)* When preserving an ecosystem requires shooting overpopulated deer (`Leopold’s holistic "Land Ethic"`), how does ecological **holism** clash with **biocentric individualism (`Taylor`)** and **animal rights (`Regan`)**? *(3)* Why does **Singer’s utilitarian anti-speciesism** still accept humane slaughter or utilitarian replacement in theory, whereas **Regan’s "subjects-of-a-life"** demands total **abolition**? *(4)* Why do polluted sacred rivers in India co-exist with ancient cosmic reverence (*Ṛta*, *Ahiṃsā*), and how does King Śibi’s ordeal (*"The Hawk and the Dove"*) illuminate interspecies *dharma-saṅkaṭa*?',
    unitArc:
      '**Unit 1 (*Introduction*)** frames the moral expansion debate via **Michael P. Nelson’s (2004)** taxonomy (*anthropocentrism vs. intrinsic value*) paired against **William F. Baxter’s (1994)** brazenly unapologetic human-welfare defense (*"People or Penguins: The Case for Optimal Pollution"*). **Unit 2 (*Ethical*)** compares two rival non-anthropocentric foundations: **Paul W. Taylor’s (1981)** *Biocentric Individualism* (*"teleological centers of life" & Respect for Nature*) versus **Aldo Leopold’s (1966)** *Ecocentric Land Ethic* (*holistic biotic community integrity*). **Unit 3 (*Animal Ethics*)** pits **Peter Singer’s (2002)** utilitarian *Equal Consideration of Sentient Interests* (*against speciesism*) directly against **Tom Regan’s (1985)** abolitionist deontological *Case for Animal Rights* (*subjects-of-a-life possessing inherent value*). **Unit 4 (*Environment and Animal Ethics in India*)** grounds these global theories in **George A. James’s (2014)** survey of *Indian Environmental Philosophy* (*Vedic Bhūmi, Jain/Buddhist ahiṃsā, Gandhian ecology & the sacred-vs.-polluted paradox*) and **Veena R. Howard’s (2018)** reading of the *Mahābhārata’s* **"Hawk and Dove"** animal parable.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Moral Frameworks & Key Distinctions',
        competency:
          'Define anthropocentrism vs. non-anthropocentrism (`Nelson 2004`), Baxter’s optimal pollution, Taylor’s teleological center of life, Leopold’s Land Ethic maxim, Singer’s speciesism/sentience test, Regan’s subject-of-a-life, and India’s ecological pluralism (`James 2014`).',
        diagnosticCheck:
          'Can you state **Aldo Leopold’s** famous Land Ethic criterion (`"A thing is right when..."`) and distinguish **sentientism (`Singer`)** from **biocentrism (`Taylor`)**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Internal Logic & Argumentative Frameworks',
        competency:
          'Reconstruct Baxter’s marginal cost–benefit defense of `"zero-is-irrational"` pollution, Taylor’s four tenets of the **Biocentric Outlook** + four rules of duty, Singer’s anti-speciesism analogy to racism/sexism, and King Śibi’s *dharma-saṅkaṭa* between *śaraṇāgata-rakṣā* and the hawk’s *svadharma* (`Howard 2018`).',
        diagnosticCheck:
          'Why does **William Baxter** insist achieving `"zero pollution"` would actually be unethical (`even for ordinary people`), not merely expensive?',
      },
      {
        tier: 'Advanced',
        focus: 'Normative Clashes (*Holism vs. Individualism*, *Utilitarian vs. Rights*)',
        competency:
          'Arbitrate sharp internal conflicts: **Leopold’s holism** (`culling invasive/overabundant animals to protect ecosystems`) vs. **Regan’s "environmental fascism" accusation**; **Singer’s aggregative utility** (`vulnerable to painless replacement`) vs. **Regan’s inviolable inherent value**; and why **ritual Hindu purity ≠ ecological cleanliness** (`James / Lance Nelson critique`).',
        diagnosticCheck:
          'Can you explain **specifically** why **Tom Regan** famously criticizes holistic land ethics as risking `"environmental fascism"`?',
      },
      {
        tier: 'Expert',
        focus: 'Fine-Grained Nuances & Primary-Text Exam Traps',
        competency:
          'Avoid exact conceptual traps: **Equal consideration of interests (`Singer`) ≠ identical treatment** (`pigs cannot vote; humans don’t root in mud!`); **Taylor’s biocentrism rejects intrinsic hierarchy (`even plants/microbes are teleological centers`), NOT denying conflict-resolution priority rules**; **Śibi’s self-sacrifice (`Howard 2018`) reveals non-calculative *karuṇā/ahiṃsā* transcending species superiority**.',
        diagnosticCheck:
          'Can you spot why claiming **"Peter Singer demands giving dogs the right to vote"** is an instant textbook misunderstanding of *equal consideration of interests*?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Frames the central moral dilemma between **human-centered instrumentalism** and **non-anthropocentric intrinsic value** via **Michael P. Nelson (2004)** (*"Environmental Ethics"*, *Encyclopedia of World Environmental History*, pp. 445–449) and **William F. Baxter (1994)** (*"People or Penguins: The Case for Optimal Pollution"*).',
      simpleIntro:
        'Imagine a company offers to clear a forest to build an affordable hospital. Should we decide purely by comparing what helps humans most, or does the forest itself have worth even if nobody visits it? This opening unit introduces the core toolkit of environmental ethics. We distinguish instrumental value—being useful as a tool for human goals—from intrinsic value—having worth in your own right. Using everyday debates over pollution and a famous thought experiment about the last human alive destroying the planet before dying, we examine whether moral duties can rest solely on human interests or must reach beyond us.',
      simpleIntroHi:
        'मान लीजिए कोई कंपनी एक किफायती अस्पताल बनाने के लिए पूरा जंगल काटने का प्रस्ताव रखती है। क्या हमें फैसला सिर्फ इस बात से करना चाहिए कि इंसानों को किसमें ज़्यादा फायदा है, या जंगल की अपनी भी कोई कीमत है भले ही कोई इंसान उसे देखने न जाए? यह शुरुआती unit environmental ethics के बुनियादी औज़ार देती है। हम instrumental value (किसी उद्देश्य के लिए काम आने का मूल्य) और intrinsic value (अपने आप में मूल्यवान होना) के बीच फर्क समझते हैं, और प्रदूषण तथा धरती पर बचे आखिरी इंसान वाले विचार-प्रयोग से पूछते हैं कि क्या नैतिक कर्तव्य सिर्फ इंसानी फायदे पर टिक सकते हैं।',
      readingGuides: [
        {
          citation: 'Nelson, M. P. (2004). Environmental Ethics.',
          simpleTakeaway:
            'Nelson maps the big question at the heart of environmental ethics: what kinds of things count morally? Compare valuing a hammer because it drives nails with valuing a friend because they are your friend. Nelson shows how thinkers extend that non-tool kind of worth from humans to animals, plants, and whole ecosystems.',
          deepInsight:
            'Nelson frames the discipline around two rival axes: moral extensionism (widening anthropocentric criteria like sentience or life to individual organisms) versus ecological holism (shifting moral standing to systemic wholes). This sets up the foundational meta-ethical tension between intrinsic value as an objective property of nature and value as a human relational projection.',
          simpleTakeawayHi:
            'Nelson पर्यावरणीय नीतिशास्त्र का सबसे बड़ा सवाल सामने रखते हैं: नैतिक दुनिया में किन चीज़ों की गिनती होनी चाहिए? जैसे हम हथौड़े को कील ठोकने के काम आने से पसंद करते हैं, पर एक दोस्त को सिर्फ दोस्त होने के नाते अहमियत देते हैं। Nelson दिखाते हैं कि विचारक इसी ’गैर-औज़ार वाले सम्मान’ को इंसानों से बढ़ाकर जानवरों, पौधों और पूरे पारिस्थितिकी तंत्र तक कैसे ले जाते हैं।',
          deepInsightHi:
            'Nelson इस विषय को दो विरोधी धुरियों में सजाते हैं: moral extensionism (जो चेतना या जीवन जैसे मानव-केंद्रित मानदंडों को बढ़ाकर अलग-अलग जीवों तक ले जाता है) बनाम ecological holism (जो नैतिक दर्जे को व्यक्तिगत जीवों से हटाकर समग्र पारिस्थितिकी तंत्र को देता है)। इससे यह बुनियादी meta-ethical तनाव उभरता है कि क्या intrinsic value प्रकृति का एक वस्तुनिष्ठ गुण है या इंसान के देखने का एक संबंधपरक तरीका।',
        },
        {
          citation: 'Baxter, W. F. (1994). People or Penguins: The Case for Optimal Pollution.',
          simpleTakeaway:
            'Baxter argues bluntly that zero pollution is foolish because eliminating every drop of smoke would cost jobs, medicine, and comfort for real people. Just as you stop cleaning your kitchen once it is clean enough to cook safely, society should choose the level of pollution where benefits to humans outweigh harms to humans—penguins count only if people care about them.',
          deepInsight:
            'Baxter represents unapologetic welfare-economic anthropocentrism: nature possesses purely instrumental value, and environmental harms reduce to negative externalities priced via human willingness to pay. Critics target his reduction of non-human suffering and irreversible ecological collapse to preference satisfaction, exposing how standard cost–benefit analysis erases non-tradable moral duties.',
          simpleTakeawayHi:
            'Baxter साफ और तीखे लहजे में कहते हैं कि शून्य प्रदूषण (zero pollution) की बात करना मूर्खता है क्योंकि धुएं की हर बूंद रोकने में असली लोगों की नौकरियां, दवाइयां और सुविधाएं छिन जाएंगी। जैसे आप रसोई को उतना ही साफ करते हैं जितना सुरक्षित खाना पकाने के लिए ज़रूरी हो, वैसे ही समाज को प्रदूषण का वह स्तर चुनना चाहिए जहाँ इंसान के फायदे नुकसान से ज़्यादा हों — पेंगुइन तभी मायने रखते हैं जब इंसान उनकी परवाह करें।',
          deepInsightHi:
            'Baxter बेबाक कल्याण-आर्थिक anthropocentrism का प्रतिनिधित्व करते हैं: प्रकृति के पास केवल instrumental value है, और पर्यावरणीय नुकसान को ’willingness to pay’ से नापे गए आर्थिक दुष्प्रभावों (negative externalities) में घटा दिया जाता है। आलोचक दिखाते हैं कि गैर-इंसानी पीड़ा और न सुधर सकने वाले पारिस्थितिक पतन को महज़ मानवीय पसंद और cost–benefit गणित में तौलना उन नैतिक कर्तव्यों को मिटा देता है जिन्हें पैसे से खरीदा-बेचा नहीं जा सकता।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Scope of Environmental Ethics & Intrinsic vs. Instrumental Value (Nelson 2004)',
          tier: 'Basic',
          simpleBasicsHi:
            'अपने 2004 के सर्वे लेख में Michael P. Nelson बताते हैं कि environmental ethics इंसान और गैर-इंसानी प्रकृति के बीच के नैतिक रिश्ते की पड़ताल है, जिसका केंद्र यह विवाद है कि प्रकृति सिर्फ हमारे इस्तेमाल की चीज़ (Instrumental Value) है या उसका अपना खुद का वजूद और हक (Intrinsic Value) भी है। एक मशहूर सवाल सोचिए: अगर धरती पर आखिरी इंसान के मरते ही एक बटन दबाकर सारे जंगल और व्हेल मछलियां खत्म करना मुमकिन हो, तो क्या ऐसा करना गलत होगा?',
          simpleDeepHi:
            'Nelson (2004, pp. 445–449) इस विषय को तीन बुनियादी विभाजनों में बांटते हैं: पहला, Strong Anthropocentrism (प्रकृति को सिर्फ कच्चा माल मानने वाला Baxter का दृष्टिकोण) बनाम Weak/Enlightened Anthropocentrism (भविष्य की पीढ़ियों के लिए समझदारी से देखभाल); दूसरा, व्यक्तिवादी extensionism बनाम holism; और तीसरा, मूल्य प्रकृति में खुद मौजूद है या इंसान उसे देता है।',
          layer1_whatIsIt:
            'In his authoritative survey *"Environmental Ethics"* (*Encyclopedia of World Environmental History*, 2004), philosopher **Michael P. Nelson** defines environmental ethics as the systematic study of **moral relationships between humans and the non-human natural world**, revolving around one foundational dispute: does nature hold **merely instrumental value** (`useful tools for human comfort, profit, or beauty`) or genuine **intrinsic / non-anthropocentric value** (`moral worth in its own right, regardless of human utility`)?',
          layer2_whyItMattersAndAnalogy:
            'Ask yourself: if humanity discovered a painless asteroid-shield button where **every living whale, redwood forest, and songbird vanished harmlessly the exact second the last human died peacefully**, would wiping out that biosphere still feel *morally wrong*? If yes (`like Richard Sylvan’s famous "Last Man" thought experiment`), then nature possesses **intrinsic value** beyond human eyeballs! Standard Western ethics historically drew its moral circle around rational humans alone (**anthropocentrism**), leaving rivers and forests legally defenseless whenever destruction profited people.',
          layer3_deepMechanism:
            'Trace the **three foundational splits (`Nelson 2004, pp. 445–449`)** organizing the discipline:\n**(1) Anthropocentrism (`Strong vs. Weak/Enlightened`):** *Strong Anthropocentrism* reduces rocks, forests, and penguins strictly to consumable raw material (`Baxter`). *Enlightened / Prudential Anthropocentrism* (`Bryan Norton`) urges fierce conservation—yet strictly to safeguard future human health, aesthetics, and survival!\n**(2) Non-Anthropocentrism (`Moral Extensionism`):** Argues at least some non-human entities (`sentient animals, living organisms, species, whole ecosystems`) command **direct moral standing**.\n**(3) Historical Catalysts Noted by Nelson:** Environmental ethics ignited as an academic field in the 1960s–70s following **Rachel Carson’s *Silent Spring* (1962)** (`exposing synthetic pesticide catastrophe`), **Lynn White Jr.’s (1967)** controversial thesis blaming Judeo-Christian dominionism, **Garrett Hardin’s (1968)** *"Tragedy of the Commons,"* and **Aldo Leopold’s** posthumous impact.',
          layer4_dialecticalObjections:
            'Pragmatists like **Bryan Norton (Convergence Hypothesis)** argue the fierce battle between *anthropocentrists* and *non-anthropocentrists* is practically overblown: in almost all real environmental policies (`banning toxic dumping, saving biodiversity`), **long-term enlightened human self-interest converges on the exact same policies** as deep non-anthropocentrism! Non-anthropocentrists (`Callicott, Rolston, Nelson`) strike back: **what happens when profit-maximizing technology replaces pollination with robot drones (`making wild bees obsolete for humans`)?** Only genuine **intrinsic value** protects species when synthetic substitutes become cheaper!',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Instrumental vs. Anthropocentric`):** Don’t treat **"intrinsic value"** as implying humans can never eat fruit or cut a single tree! Intrinsic moral standing simply means nature **deserves direct ethical weight (`cannot be crushed whimsically as zero-value dust`)**, analogous to how human coworkers hold intrinsic dignity even while performing instrumental jobs.',
          primarySource: 'Michael P. Nelson (2004), "Environmental Ethics," Encyclopedia of World Environmental History 1: 445–449',
          recallAnchor: '**Nelson (2004):** Environmental ethics hinges on **Anthropocentrism (`nature = human tool`)** vs. **Intrinsic Value (`nature holds non-instrumental moral standing`)**.',
        },
        {
          id: 'u1_c2',
          name: 'William Baxter’s Human-Centered Utilitarianism: "People or Penguins" (1994)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '’People or Penguins: The Case for Optimal Pollution’ (1974/1994) में कानूनी अर्थशास्त्री William F. Baxter बिना किसी हिचक के Strong Anthropocentrism का पक्ष लेते हैं और लिखते हैं कि उनके मानदंड ’इंसानों के लिए हैं, पेंगुइन के लिए नहीं’। उनका कहना है कि अगर 200 पेंगुइन बचाने के लिए करोड़ों डॉलर खर्च करके औद्योगिक काम रोकना पड़े, तो वह पैसा अस्पतालों और इंसानी भलाई से छिनता है — इसलिए ’zero pollution’ नहीं बल्कि ’Optimal Pollution’ ही सही लक्ष्य है।',
          simpleDeepHi:
            'Baxter के चार स्पष्ट आधार हैं: पेंगुइन या देवदार के पेड़ों के अपने नैतिक हक का कोई तार्किक सबूत नहीं है; सिर्फ इंसान ही सचेत और तार्किक चुनाव कर सकते हैं; प्रकृति केवल मानव उपयोगिता (utility) का साधन है; और प्रदूषण तब तक सही है जब तक उससे मिलने वाला आर्थिक लाभ (Marginal Benefit) उसके नुकसान (Marginal Cost) के बराबर या उससे अधिक हो।',
          layer1_whatIsIt:
            'In *"People or Penguins: The Case for Optimal Pollution"* (1974/1994), Stanford legal economist **William F. Baxter** champions one of environmental philosophy’s sharpest **unapologetic strong anthropocentrist manifestos**: he declares bluntly, *"My criteria are oriented to people, not penguins,"* insisting non-human creatures and ecosystems carry **zero independent moral rights** except insofar as their survival satisfies concrete **human preferences** (`ecological stability, food, or scenic enjoyment`).',
          layer2_whyItMattersAndAnalogy:
            'Why read Baxter carefully? Because he speaks the quiet assumptions behind modern cost–benefit regulatory agencies (`GDP, cost-per-life, market efficiency`)! Suppose banishing trace industrial runoff to save a colony of 200 Antarctic penguins costs $500 million—money that could build hospitals or heat homes for struggling families. Baxter rejects romantic talk of `"sacred penguin rights"`: unless **human beings** value watching or preserving those penguins enough to outbid alternative human needs, sacrificing human welfare for non-human creatures is **morally incoherent**!',
          layer3_deepMechanism:
            'Unpack Baxter’s **four explicit normative premises (`People or Penguins 1994`)**:\n**(1) Rejection of Absolutist Nature Norms:** Assertions that *"pine trees or DDT-threatened penguins have inherent moral standing"* lack rational justification for Baxter—only rational conscious human beings formulate ends and preferences.\n**(2) Instrumental Preservation Only:** Why shouldn’t Baxter endorse clear-cutting every forest? Because ecosystems provide **vital instrumental goods to humans** (`oxygen, food webs, flood control, recreation, future scientific cures`). Saving penguins makes sense **if and only if** doing so advances net human satisfaction (`"human benefit broadly construed"`).\n**(3) Scarcity & Opportunity Cost (`No Free Lunch`):** Every rupee or labor hour spent purging the last 1% of industrial pollution steals resources from healthcare, education, housing, or consumer production.\n**(4) Optimal Pollution (`Marginal Balance Principle`):** Pure **"zero pollution"** isn’t utopia—it’s **economic suicide**! Just as society accepts modest traffic risk rather than banning all ambulances and trucks, clean environmental policy targets the **optimal level of pollution**, precisely where **marginal social benefit of another unit of abatement equals marginal cost** (`MC = MB`).',
          layer4_dialecticalObjections:
            'Look at three devastating philosophical flaws in Baxter (`targeted sharply across Units 2–3`): **(i) *Arbitrary Species-Boundary* (`Singer`):** If capacity to suffer pain matters ethically, **human infants and penguins both suffer pain**, while Baxter’s "human-only" circle looks like raw tribal bias (**speciesism**)! **(ii) *Non-Priced Irreversible Collapse*:** Cost–benefit pricing presupposes ecosystems degrade smoothly at predictable rates—yet ecological tipping points collapse abruptly, invalidating narrow economic trade-offs! **(iii) *Moral Poverty of Preferences*:** Should torture of sentient creatures really turn solely on whether humans happen to *prefer* watching them suffer?!',
          layer5_expertFrontierAndTrap:
            '**Critical Reading Precision (`Baxter 1994`):** NEVER caricature Baxter as *"pro-pollution capitalist wanting dirty air"*! Baxter actively favors **strict pollution taxes and regulation** *wherever pollution hurts net human well-being* (`asthma, destroyed fisheries, lost recreation`). His distinct thesis is strictly **meta-ethical anthropocentrism + marginal efficiency**: **zero non-human intrinsic value**, yielding **nonzero *optimal* pollution** (`MB = MC`).',
          primarySource: 'William F. Baxter (1994), "People or Penguins: The Case for Optimal Pollution"',
          recallAnchor: '**Baxter (`People or Penguins`):** Only humans hold direct moral standing; nature = human utility; **"zero pollution" is irrational** → target **Optimal Pollution (`MB = MC`)**.',
        },
        {
          id: 'u1_c3',
          name: 'Strong vs. Weak Anthropocentrism & The Last-Man Thought Experiment (Unit 1 Synthesis)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Baxter के कट्टर मुनाफा-आधारित दृष्टिकोण और गैर-मानव केंद्रित सोच के बीच में Bryan Norton और John Passmore का Weak/Prudential Anthropocentrism आता है। मान लीजिए दो लोग Grand Canyon को बचाना चाहते हैं: एक व्यक्ति सिर्फ टिकटों से 100 मिलियन डॉलर की कमाई के लिए, और दूसरा इसलिए कि अरबों साल पुरानी चट्टानें देखकर इंसान का घमंड टूटता है और उसे गहरी आध्यात्मिक प्रेरणा मिलती है — दोनों मानव-केंद्रित हैं, पर दोनों में बड़ा फर्क है।',
          simpleDeepHi:
            'इस पूरे unit का सार तीन स्तरों पर साफ दिखता है: Strong Anthropocentrism (बाज़ार और तुरंत उपयोगिता), Weak/Intergenerational Anthropocentrism (आने वाली पीढ़ियों के प्रति जिम्मेदारी और प्रकृति के प्रति ऊँचे मानवीय मूल्य), और Non-Anthropocentrism (जिसका सबूत ’Last-Man’ प्रयोग देता है कि शून्य इंसान बचने पर भी प्रकृति को नष्ट करना नैतिक रूप से गलत महसूस होता है)।',
          layer1_whatIsIt:
            'Between Baxter’s blunt consumption calculus (*Strong Anthropocentrism*) and deep non-anthropocentrism lies **Weak / Prudential Anthropocentrism** (`Bryan Norton, John Passmore`): acknowledging humans *care deeply about nature* not purely as cash timber (`strong preference`), yet grounding ecological duty in **elevated human cultural ideals, aesthetic wonder, and stewardship for unborn human generations**—still inside a human-anchored value frame.',
          layer2_whyItMattersAndAnalogy:
            'Compare two people protecting the **Grand Canyon**: Developer A preserves it purely because tourism tickets generate $100M (`Strong Economic Anthropocentrism`). Poet B preserves it because contemplating billion-year rock strata humbles human arrogance and ennobles human character (`Weak/Enlightened Anthropocentrism`). Now pause: Philosopher C preserves it **even if every last human vanished peacefully tomorrow** (`Non-Anthropocentric Intrinsic Value`). Unit 1 teaches you never to blur those three distinct tiers!',
          layer3_deepMechanism:
            'Contrast **unit-foundational logic** cleanly:\n- **Strong Anthropocentrism (`Baxter`):** Non-human world has **zero moral standing**; only *felt human market/welfare preferences* register.\n- **Weak/Intergenerational Anthropocentrism (`Passmore / Norton`):** Rejects shallow consumerism, defending wilderness via *human spiritual flourishing + duties to future generations (`Parfit’s Non-Identity Puzzle aside`)*.\n- **Non-Anthropocentrism (`Nelson, Sylvan’s Last Man Argument`):** If the **Last Human Survivor** maliciously pushes a nuclear button obliterating every ancient redwood, whale, and coral reef *moments before his own peaceful natural death* (`harming zero humans, present or future!`), intuitive moral outrage proves **destroying the biosphere wrongs nature itself**, dismantling human-exclusive ethics!',
          layer4_dialecticalObjections:
            'Anthropocentrists counter the **Last-Man Argument** cleverly: perhaps we recoil against the Last Man merely because his act displays a **vicious destructive human character trait** (`virtue ethics anthropocentrism`), not because trees hold independent rights! Non-anthropocentrists (`Rolston, Taylor`) reply: calling wanton destruction of living nature **"vicious"** already presupposes nature possesses genuine worth worth respecting (`why isn’t smashing an empty cardboard box equally vicious?!`).',
          layer5_expertFrontierAndTrap:
            '**Exam Trap (`Prudential Stewardship`):** Don’t misclassify **"saving nature for future human grandchildren"** as **non-anthropocentric**! Intergenerational sustainability remains fundamentally **anthropocentric** (`centering future humans`) unless non-human beings also count for their *own* sake.',
          primarySource: 'Michael P. Nelson (2004), Encyclopedia of World Environmental History; Baxter (1994); Richard Sylvan (1973 context)',
          recallAnchor: '**Three Tiers:** `Strong Anthropocentrism` (`market preferences`) vs. `Weak/Future-Human` (`stewardship`) vs. `Non-Anthropocentrism` (`Last-Man intuition: nature counts even with 0 humans left`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'William Baxter’s Cost–Benefit Argument for "Optimal Pollution"',
          proponent: 'William F. Baxter (1994)',
          sourceWork: '"People or Penguins: The Case for Optimal Pollution" (1994)',
          premises: [
            'P1 (Anthropocentric Value Monism): Moral value and rights apply exclusively to conscious human beings; non-human animals (penguins) and landscapes hold zero independent moral standing outside human preferences.',
            'P2 (Scarcity & Opportunity Cost): Environmental cleanup is resource-intensive; eliminating pollution entirely drains massive capital and labor away from human healthcare, housing, food, and technology.',
            'P3 (Diminishing Marginal Abatement Benefit): Removing the earliest, ugliest pollutants yields huge gains in human welfare, whereas purging the final 0.1% costs astronomically more than the tiny human benefit gained.',
          ],
          bridgeRule:
            'Rational public policy maximizes net human welfare by matching marginal cost of cleanup precisely to marginal human benefit (`MC = MB`).',
          conclusion:
            'Therefore, targeting "zero pollution" is socially irrational; morality requires an "optimal level of pollution" calibrated solely to human welfare.',
          classicObjection:
            'Both animal ethicists (`Singer/Regan`) and deep/biocentric ecologists (`Taylor/Leopold`) charge P1 with unjustified arbitrary bias (**speciesism / human chauvinism**), while ecological economists note ecological tipping points defy smooth marginal pricing.',
          counterReply:
            'Baxter bites the anthropocentric bullet explicitly (`"my criteria are oriented to people, not penguins"`), arguing only human beings participate in moral/legal reciprocity and bear practical economic responsibility.',
          simpleSummaryHi:
            'William Baxter का कहना है कि नैतिक मूल्य सिर्फ इंसानों (penguins नहीं) के पास हैं और प्रदूषण को पूरी तरह शून्य करने में इतना पैसा खर्च होगा कि शिक्षा व स्वास्थ्य जैसे इंसानी कल्याण घट जाएंगे; इसलिए सही नीति वही है जहाँ सफाई की लागत और इंसानी फायदा बराबर हों (**MC = MB**, यानी **optimal pollution**)। Singer/Regan और Taylor/Leopold इस पर **speciesism / human chauvinism** का आरोप लगाते हैं, पर Baxter साफ कहते हैं कि उनकी कसौटी ’people, not penguins’ है क्योंकि नैतिक समुदाय में केवल इंसान भाग लेते हैं।',
        },
        {
          id: 'u1_a2',
          title: 'The "Last Man" Argument Against Exclusive Anthropocentrism (via Nelson 2004)',
          proponent: 'Non-Anthropocentric Environmental Ethicists (Nelson 2004 context)',
          sourceWork: 'Michael P. Nelson (2004), "Environmental Ethics" (discussing intrinsic value challenges)',
          premises: [
            'P1 (Thought Experiment): Imagine the sole surviving human on Earth peacefully approaches death, with zero future humans ever to exist.',
            'P2 (Anthropocentric Prediction): If nature held purely instrumental value for humans (`as Baxter holds`), this Last Man could ethically incinerate all redwoods, oceans, and whales on his deathbed because zero human utility is lost.',
            'P3 (Moral Intuition): Virtually all reflective moral agents judge this gratuitous biosphere destruction to be profoundly wrong.',
          ],
          bridgeRule:
            'Whenever an action is clearly morally wrong even though zero human interests (present or future) are harmed, non-human entities must hold non-instrumental moral considerability.',
          conclusion:
            'Therefore, anthropocentrism is false; nature (or living organisms/ecosystems) possesses intrinsic value independent of human consumption.',
          classicObjection:
            'Virtue-anthropocentrists reply that the Last Man’s act proves only an ugly character defect in *him*, not rights held by trees.',
          counterReply:
            'Non-anthropocentrists answer that wanton destruction reveals character vice *precisely because* complex living ecosystems possess intrinsic worth meriting restraint rather than empty indifference.',
          simpleSummaryHi:
            'Nelson (2004) का **’Last Man’** प्रयोग दिखाता है कि अगर पृथ्वी पर आखिरी जीवित इंसान मरने से ठीक पहले बेवजह सारे जंगल और जीव जला दे (जबकि कोई भविष्य का इंसान नुकसान झेलने वाला नहीं बचेगा), तो भी हम इसे घोर अनैतिक मानते हैं—जिससे साबित होता है कि प्रकृति का अपना **intrinsic value** है। Virtue-anthropocentrists कहते हैं कि यह काम केवल उस इंसान के बुरे चरित्र को दिखाता है, न कि पेड़ों के अधिकारों को; पर non-anthropocentrists जवाब देते हैं कि बेवजह नष्ट करना बुरा चरित्र *इसीलिए* है क्योंकि प्रकृति की अपनी कीमत है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Anthropocentrism (Strong vs. Weak)',
          tradition: 'Environmental Philosophy (Nelson 2004; Baxter 1994)',
          literalMeaning: 'Human-centeredness in moral valuation.',
          technicalMeaning: 'The ethical view granting intrinsic moral standing *solely* to human beings (`Strong`: consumer utility — Baxter; `Weak`: intergenerational/aesthetic stewardship — Norton), leaving nature instrumentally valuable.',
          simpleMeaningHi:
            'वह नैतिक दृष्टिकोण जो मानता है कि असली और सीधा नैतिक मूल्य केवल इंसानों के पास है—**Strong** में प्रकृति सिर्फ उपभोग का साधन है (Baxter) और **Weak** में भविष्य की पीढ़ियों व सौंदर्य के लिए देखभाल पर जोर है (Norton)। यह प्रकृति को अपने आप में कीमती मानने वाले **Non-Anthropocentrism / Ecocentrism** के विपरीत है।',
          contrastTerm: 'Non-Anthropocentrism / Ecocentrism',
          sourceAnchor: 'Nelson (2004), Encyclopedia of World Environmental History 1: 445–449',
        },
        {
          term: 'Intrinsic Value vs. Instrumental Value',
          tradition: 'Environmental Axiology (Nelson 2004)',
          literalMeaning: 'Worth as an end in itself vs. worth as a useful tool.',
          technicalMeaning: 'Intrinsic value attaches to a being or system for its own sake regardless of usefulness; instrumental value measures usefulness strictly toward another agent’s goals (`e.g. timber revenue`).',
          simpleMeaningHi:
            '**Intrinsic Value** का मतलब है किसी चीज का अपने आप में कीमती होना (चाहे वह किसी के काम आए या न आए), जबकि **Instrumental Value** का मतलब है किसी दूसरे के मकसद को पूरा करने का उपयोगी साधन होना (जैसे लकड़ी बेचकर पैसा कमाना)। यह सिर्फ **Commodity / Resource Value** से बिल्कुल अलग है।',
          contrastTerm: 'Pure Commodity / Resource Value',
          sourceAnchor: 'Nelson (2004), pp. 446–448',
        },
        {
          term: 'Optimal Pollution',
          tradition: 'Welfare Economics & Environmental Law (Baxter 1994)',
          literalMeaning: 'Economically efficient positive level of pollutant emissions.',
          technicalMeaning: 'The threshold of environmental contamination where the marginal human welfare gain from eliminating one more unit equals the marginal economic opportunity cost (`never zero!`).',
          simpleMeaningHi:
            'प्रदूषण का वह स्तर जहाँ प्रदूषण को एक इकाई और कम करने से मिलने वाला इंसानी कल्याण का फायदा और उस पर आने वाली आर्थिक लागत बराबर हो जाएं (**MC = MB**)—इसलिए आर्थिक तर्क से यह कभी शून्य नहीं होता। यह **Absolute Zero-Discharge Mandate** के खिलाफ है।',
          contrastTerm: 'Absolute Zero-Discharge Mandate',
          sourceAnchor: 'William F. Baxter (1994), People or Penguins',
        },
        {
          term: 'Prudential / Enlightened Anthropocentrism',
          tradition: 'Pragmatic Environmentalism (Nelson 2004 context)',
          literalMeaning: 'Farsighted human self-interest favoring conservation.',
          technicalMeaning: 'Argues aggressive environmental preservation for biodiversity, climate stability, and unborn human posterity strictly on long-term human-welfare grounds without non-human intrinsic rights.',
          simpleMeaningHi:
            'यह दूरदर्शी इंसानी स्वार्थ पर आधारित नजरिया है जो बिना जानवरों या पेड़ों को स्वतंत्र अधिकार दिए, लंबे समय में इंसानी कल्याण, जलवायु स्थिरता और आने वाली पीढ़ियों के लिए पर्यावरण बचाने का समर्थन करता है। यह **Biocentric Individualism / Deep Ecology** से अलग है।',
          contrastTerm: 'Biocentric Individualism / Deep Ecology',
          sourceAnchor: 'Nelson (2004), Environmental Ethics overview',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: ETHICAL (ETHICAL APPROACHES TO THE ENVIRONMENT)
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Ethical',
      whatThisUnitCovers:
        'Examines the two towering rivals inside non-anthropocentric environmental ethics: **Biocentric Individualism** via **Paul W. Taylor (1981)** (*"The ethics of respect for nature"*, *Environmental Ethics* 3: 197–218) versus **Ecocentric Holism** via **Aldo Leopold (1966)** (*"The Land Ethic"*, *A Sand County Almanac*, pp. 217–241).',
      simpleIntro:
        'Look closely at a wildflower pushing through a crack in the pavement, or watch wolves, deer, and streams balance one another in a valley. In this unit, we cross the line away from human-centered thinking into two bold alternatives. First, Paul Taylor asks us to respect every individual living thing—even a single tree or beetle—because each organism strives in its own way to survive and flourish. Second, Aldo Leopold zooms out to the whole biotic community, arguing that an action is right when it preserves the health and beauty of the entire ecosystem.',
      simpleIntroHi:
        'फुटपाथ की दरार से निकलते किसी जंगली फूल को ध्यान से देखिए, या किसी घाटी में भेड़ियों, हिरणों और झरनों के संतुलन पर गौर कीजिए। इस unit में हम इंसान-केंद्रित सोच की सीमा पार करके दो साहसी विकल्पों के पास जाते हैं। पहले, Paul Taylor हमें हर एक जीवित प्राणी — यहाँ तक कि एक अकेले पेड़ या कीड़े — का सम्मान करने को कहते हैं, क्योंकि हर जीव अपने तरीके से बढ़ने और जीने की कोशिश करता है। दूसरे, Aldo Leopold पूरी जीवित बिरादरी को एक साथ देखते हैं, यह तर्क देते हुए कि कोई काम तभी सही है जब वह पूरे पारिस्थितिकी तंत्र के स्वास्थ्य और सुंदरता को बचाए रखे।',
      readingGuides: [
        {
          citation: 'Taylor, P. (1981). The Ethics of Respect for Nature.',
          simpleTakeaway:
            'Taylor says every living thing—from a stray cat to a dandelion—is a teleological center of life, meaning it has its own biological goals of growing, healing, and surviving. Even though a tree cannot feel pain like you do, pouring poison on its roots clearly harms its own good. Recognizing this calls for an attitude of genuine respect toward all life.',
          deepInsight:
            'Taylor constructs a deontological biocentric individualism grounded in four beliefs—most crucially, rejecting human superiority—which rationally commits moral agents to an attitude of respect for nature. However, because every organism has equal inherent worth, Taylor must devise priority rules (self-defense, proportionality, minimum wrong, distributive and restitutive justice) to adjudicate inevitable interspecies conflicts.',
          simpleTakeawayHi:
            'Taylor कहते हैं कि आवारा बिल्ली से लेकर एक छोटे पौधे तक हर जीवित चीज़ एक teleological center of life है — यानी जीने, बढ़ने और खुद को ठीक करने का उसका अपना जैविक लक्ष्य होता है। भले ही एक पेड़ को आपकी तरह दर्द महसूस न हो, पर उसकी जड़ों में ज़हर डालना साफ तौर पर उसके अपने भले को नुकसान पहुँचाना है; इसे समझना हर जीवन के प्रति सच्चे सम्मान की मांग करता है।',
          deepInsightHi:
            'Taylor चार विश्वासों — जिनमें सबसे अहम मानव श्रेष्ठता का खंडन है — पर टिका एक deontological biocentric individualism खड़ा करते हैं, जो नैतिक कर्ताओं को प्रकृति के प्रति सम्मान के रवैये से बांधता है। चूंकि हर जीव का अंतर्निहित मूल्य बराबर है, इसलिए जब अलग-अलग प्रजातियों के हित आपस में टकराते हैं तो Taylor को फैसला करने के लिए self-defense, proportionality, minimum wrong, distributive और restitutive justice जैसे प्राथमिकता नियम बनाने पड़ते हैं।',
        },
        {
          citation: 'Leopold, A. (1966). The Land Ethic (A Sand County Almanac).',
          simpleTakeaway:
            'Leopold tells us to stop treating land like a mere piece of furniture we own and start seeing ourselves as plain citizens of a vast neighborhood that includes soil, water, plants, and animals. Just as healthy teamwork keeps a neighborhood thriving, a land ethic judges actions by whether they keep nature’s interconnected web stable and alive.',
          deepInsight:
            'Leopold’s famous maxim—that a thing is right when it tends to preserve the integrity, stability, and beauty of the biotic community—inaugurates ecocentric holism. While powerfully overcoming atomistic individualism, it invites Tom Regan’s charge of environmental fascism: if collective stability overrides individual organisms, culling sentient animals—or even humans—could look obligatory.',
          simpleTakeawayHi:
            'Leopold हमसे कहते हैं कि ज़मीन को अपनी खरीदी हुई कुर्सी-मेज़ समझना बंद करें और खुद को मिट्टी, पानी, पौधों और जानवरों की एक विशाल बस्ती का साधारण नागरिक मानें। जैसे अच्छी टीम भावना से पूरा मोहल्ला फलता-फूलता है, वैसे ही एक land ethic किसी काम को इस बात से परखती है कि वह प्रकृति के इस जुड़े हुए ताने-बाने को स्थिर और जीवंत रखता है या नहीं।',
          deepInsightHi:
            'Leopold का मशहूर सूत्र — कि कोई काम तब सही है जब वह biotic community की integrity, stability और beauty को बचाता है — ecocentric holism की शुरुआत करता है। यह सोच एकाकी व्यक्तिवाद से ऊपर उठने में बड़ी ताकतवर है, लेकिन Tom Regan इस पर ’environmental fascism’ का आरोप लगाते हैं: अगर पूरे तंत्र की स्थिरता अकेले जीवों से ऊपर रखी जाए, तो जानवरों — या इंसानों — की छंटनी भी सही लग सकती है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Paul Taylor’s Biocentric Individualism & "Teleological Centers of Life" (1981)',
          tier: 'Basic',
          simpleBasicsHi:
            '1981 के अपने लेख में Paul W. Taylor नैतिक दायरे को सिर्फ दर्द महसूस करने वाले जानवरों से आगे बढ़ाकर हर एक जीवित प्राणी — पेड़, फूल, कीड़े और सूक्ष्मजीव — तक ले जाते हैं। एक सूरजमुखी या बंद कोठरी में रखे पौधे को देखिए: उसका कोई नर्वस सिस्टम नहीं है, फिर भी वह रोशनी के छेद की ओर मुड़ता है और जड़ों से पानी खींचता है — यही साबित करता है कि वह अपना भला खुद चाहने वाला एक ’teleological center of life’ है।',
          simpleDeepHi:
            'Taylor के Biocentric Individualism के चार आधार (Biocentric Outlook) हैं: इंसान भी पृथ्वी के जीवन-समुदाय के वैसे ही सदस्य हैं जैसे अन्य जीव; सभी जीव आपस में जुड़े एक तंत्र का हिस्सा हैं; हर जीव एक teleological center of life है जो अपने हित की ओर बढ़ता है; और इंसान किसी भी तरह अन्य प्रजातियों से श्रेष्ठ नहीं हैं — इसलिए हर जीवित प्राणी बराबर सम्मान (Respect for Nature) का हकदार है।',
          layer1_whatIsIt:
            'In *"The ethics of respect for nature"* (*Environmental Ethics*, 1981), **Paul W. Taylor** widens the moral circle cleanly beyond sentient animals (`cats, whales`) to **every single living biological organism—including trees, wildflowers, insects, and microbes**—arguing each living thing is a **"teleological center of life"** pursuing its own good in its own way, meriting **biocentric respect for nature** (`egalitarian non-superiority`).',
          layer2_whyItMattersAndAnalogy:
            'Wait—a sunflower doesn’t feel pain like a puppy (`no central nervous system`), so why does it have a "good of its own"? Notice what happens if you put a potted bean sprout in a dark closet with a pinhole of sunlight: **it bends actively toward the light, pulls water upward through roots, repairs torn stems, and reproduces!** Unlike a lifeless marble or toaster (`whose "good" exists only for human cooks`), a tree has **biological functions aimed at preserving its own survival and flourishing**. For Taylor, human arrogance mistakenly treats speech or reason as supreme—whereas biologically we share one equal Earth-community!',
          layer3_deepMechanism:
            'Master **Taylor’s exact philosophical architecture (`Environmental Ethics 3: 197–218`)**:\n**(1) Teleological Center of Life:** Every individual organism is a coherent goal-directed biological system whose activities strive toward preserving existence and species reproduction (`independent of whether it consciously feels pleasure/pain!`).\n**(2) Four Core Tenets of the *Biocentric Outlook*:**\n  - *(a)* Humans are **members of Earth’s community of life** in exact same fundamental terms as other living things;\n  - *(b)* All ecosystems form an **interdependent network** where organism survival intertwines mutually;\n  - *(c)* Every individual organism is a **unique teleological center of life** pursuing its own good;\n  - *(d)* **Rejection of Human Superiority:** Claims that reason or speech make humans "inherently superior" commit species-bias (*species-arrogance*)—traits like running speed (`cheetahs`) or photosynthesis (`oaks`) are equally superior within *their* ecological niches!\n**(3) Attitude of *Respect for Nature* (`Four Primary Duties`):** Holding every organism as possessing **inherent worth** commits moral agents to four duties: **Non-maleficence** (`do no harm`), **Non-interference** (`leave wild ecosystems alone`), **Fidelity** (`never deceive/betray wild animals via traps`), and **Restitutive Justice** (`compensate ecosystems harmed by human acts`).',
          layer4_dialecticalObjections:
            '**Wait:** If humans, oak trees, and mosquitoes hold *equal inherent worth*, wouldn’t swallowing antibiotics for deadly strep throat—or pulling weeds in a vegetable garden—become impossible moral murder?! **Taylor (later 1986 *Respect for Nature*)** anticipates this brilliantly by distinguishing **equal inherent worth (`fundamental parity`)** from **priority rules for inescapable conflict** (`Self-Defense` permits stopping lethal pathogens/attacks; `Basic Needs vs. Non-Basic Luxury` lets humans farm food to survive while forbidding killing animals/forests for trivial vanity/fashion)!',
          layer5_expertFrontierAndTrap:
            '**Critical Classification Trap (`Taylor ≠ Holism`):** NEVER confuse **Paul Taylor** with **Aldo Leopold**! **Taylor is a strict Biocentric *Individualist***: moral worth lives inside **individual living organisms** (`this specific pine tree, this rabbit`), **NOT** abstract non-living rocks/rivers (`which have no biological teleology!`) and **NOT** subordinating individuals blindly to whole collective species/ecosystems!',
          primarySource: 'Paul W. Taylor (1981), "The ethics of respect for nature," Environmental Ethics 3: 197–218',
          recallAnchor: '**Taylor (1981):** **Biocentric Individualism** (`every living organism = teleological center of life`) → **4 Biocentric Outlook tenets** (humans NOT superior) + **Respect for Nature**.',
        },
        {
          id: 'u2_c2',
          name: 'Aldo Leopold’s "The Land Ethic" & Ecocentric Holism (1966)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'अपनी मशहूर किताब ’A Sand County Almanac’ के अंतिम हिस्से ’The Land Ethic’ (1949/1966) में Aldo Leopold कहते हैं कि जैसे नैतिकता पहले परिवार और कबीले से बढ़कर पूरे समाज तक पहुंची, वैसे ही अब इसमें मिट्टी, पानी, पौधे और जानवर — यानी पूरी ’Land’ — को शामिल करने का वक्त है। एक उदाहरण सोचिए: अगर हिरणों को बचाने के लिए पहाड़ से भेड़ियों को खत्म कर दिया जाए, तो हिरण इतने बढ़ जाएंगे कि सारे नए पेड़ चरकर पहाड़ को नंगा कर देंगे और कटाव से नदियां बर्बाद हो जाएंगी।',
          simpleDeepHi:
            'Leopold प्रकृति को जीतने की पुरानी सोच और सिर्फ आर्थिक मुनाफे वाले ’ecological conscience’ के अभाव की आलोचना करते हैं। उनके Ecocentric Holism में इंसान प्रकृति का मालिक नहीं बल्कि उसका एक साधारण सदस्य (plain member and citizen) है — और नैतिक कसौटी साफ है: जो काम जैविक समुदाय की एकता (integrity), स्थिरता (stability) और सौंदर्य (beauty) को बचाए रखे, वही सही है।',
          layer1_whatIsIt:
            'In his landmark closing essay *"The Land Ethic"* (*A Sand County Almanac*, 1949/1966), forester-philosopher **Aldo Leopold** proposes an evolutionary leap in ethical evolution: just as human morality expanded from individual tribes to all humanity, the **Land Ethic** enlarges the moral community cleanly to include **"soils, waters, plants, and animals, or collectively: the land,"** changing *Homo sapiens* from **"conqueror of the land-community to plain member and citizen of it."**',
          layer2_whyItMattersAndAnalogy:
            'Imagine you remove a top predator like **wolves** from a mountain valley because hunters think killing wolves is "good for deer." Suddenly the deer population explodes, strips every young aspen sapling clean down to mud, triggers hillside erosion destroying trout rivers, and then thousands of starving deer collapse! Thinking purely about **isolated individual animals (`Singer/Regan/Taylor`)** misses how healthy ecosystems run as **interlocking energy circuits ("the Land Pyramid")**: soil → plants → insects → birds → carnivores → decay back to soil!',
          layer3_deepMechanism:
            'Master **Leopold’s famous threefold argument (`pp. 217–241`)**:\n**(1) Ethical Sequence:** An ethic ecologically is a *limitation on freedom of action in the struggle for existence* rooted in communal interdependence.\n**(2) Overcoming the "Abrahamic" Conquest View & "Ecological Conscience":** Treating land strictly as economic property (`"Abrahamic commodity"` yielding dead cash crops) destroys ecosystems. Mere economic incentives fail when 95% of wild species (`bog wildflowers, predators, songbirds`) hold zero market value—requiring an **internal ecological conscience** and respect for the **"biotic pyramid."**\n**(3) The Famous Holistic Criterion (`p. 240 / 262`):** *"A thing is right when it tends to preserve the **integrity, stability, and beauty of the biotic community**. It is wrong when it tends otherwise."* Notice who holds primary moral weight here: **the holistic *biotic community* itself** (including non-living abiotic soils & waters, unlike Taylor!)—elevating whole species and systemic resilience above isolated individual lives!',
          layer4_dialecticalObjections:
            'Look at **Tom Regan’s explosive charge (`1983/1985`)**: *"If the individual deer or tree only holds value insofar as it contributes to ecosystem stability/beauty, doesn’t **Leopold’s holistic criterion sanction "environmental fascism"**—sacrificing individual sentient creatures (or even overpopulated humans!) ruthlessly for the collective ‘biotic community’?"* Later Leopoldians (**J. Baird Callicott**) clarify carefully that the Land Ethic acts as an **accretion** (`adding ecological community duties atop human and animal duties rather than erasing individual human/animal rights ruthlessly`)!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Contrast (`Leopold vs. Taylor`):** Notice **two sharp contrasts**: *(1)* **Abiotic Nature (`soils & waters`)**: **Leopold** includes soils and rivers directly inside `"The Land"`; **Taylor** excludes non-living rocks/water because they lack biological *teleology*! *(2)* **Unit of Moral Priority**: **Leopold** prioritizes the **whole ecosystem (`biotic community`)** (`even justifying culling invasive/excess deer`), whereas **Taylor** prioritizes **individual living organisms**!',
          primarySource: 'Aldo Leopold (1966), "The Land Ethic," A Sand County Almanac, pp. 217–241',
          recallAnchor: '**Leopold (`Land Ethic`):** **Ecocentric Holism** (`includes soils & waters!`). Humans = *plain members/citizens*; Right = preserves **integrity, stability, & beauty of the biotic community**.',
        },
        {
          id: 'u2_c3',
          name: 'Biocentric Individualism vs. Ecocentric Holism: Arbitrating Wildlife Culling & Conservation (Unit 2 Frontier)',
          tier: 'Expert',
          simpleBasicsHi:
            'हालांकि Paul Taylor और Aldo Leopold दोनों इंसान-केंद्रित अहंकार को नकारते हैं, पर संरक्षण की असली उलझनों में दोनों आपस में टकरा जाते हैं — जैसे जब किसी द्वीप पर बाहर से आई जंगली बकरियां किसी दुर्लभ पौधे की आखिरी प्रजाति को खाकर मिटाने लगें। Leopold की Land Ethic पूरे तंत्र को बचाने के लिए उन बकरियों को हटाने या मारने की इजाज़त देगी, जबकि Taylor हर एक बकरी और पौधे दोनों को बराबर जीवित केंद्र मानकर बड़ी दुविधा में पड़ जाते हैं।',
          simpleDeepHi:
            'दोनों में चार मुख्य अंतर हैं: नैतिक मानदंड में Taylor सिर्फ सजीव जीवों (जहां मिट्टी-पानी बाहर रहते हैं) को गिनते हैं, जबकि Leopold के तंत्र में मिट्टी और नदियां भी शामिल हैं; नैतिक इकाई Taylor के लिए हर व्यक्ति-जीव है जबकि Leopold के लिए पूरा तंत्र; और इसीलिए Leopold के ecocentric holism पर कभी-कभी व्यक्तिगत जीवों की बलि चढ़ाने (Tom Regan का ’environmental fascism’ आरोप) का खतरा मंडराता है।',
          layer1_whatIsIt:
            'Where **Paul Taylor (1981)** and **Aldo Leopold (1966)** agree fiercely in rejecting human-centered dominance (*anthropocentrism*), they collide dramatically over practical conservation dilemmas—above all **culling invasive species or overabundant native herbivores (`like deer/wild boars`) to rescue fragile ecosystems and rare wildflowers**!',
          layer2_whyItMattersAndAnalogy:
            'Suppose introduced **feral goats** on an island are grazing a one-of-a-kind native orchid into permanent extinction while turning lush hills into desert landslides. Under **Leopold’s Land Ethic**, shooting the invasive goats immediately preserves the **integrity, stability, and beauty of the island biotic community** (`Right!`). Under **Taylor’s Biocentric Individualism** (`and Regan’s rights view`), each individual feral goat possesses the **exact same inherent worth** as any native orchid (`making deliberate lethal culling agonizingly conflicted or forbidden under Non-Maleficence`!).',
          layer3_deepMechanism:
            'Compare both frameworks systematically across **four philosophical axes**:\n- **Moral Criterion:** **Taylor** = *Being alive / Teleological center of life* (excludes rocks/rivers). **Leopold** = *Membership/contribution within integrated Biotic Community* (includes soils, waters, whole ecosystems).\n- **Primary Locus of Worth:** **Taylor** = *Individual organism*. **Leopold** = *Holistic system & species (`land-pyramid flow`)*. \n- **Why Rare Endangered Species Count Extra:** **Taylor** struggles conceptually because **one common dandelion holds the same individual teleological worth as one rare orchid** (`only statistical aggregate loss tips scales`). **Leopold** grounds endangered-species priority effortlessly: **losing a rare keystone link impoverishes systemic community stability and diversity**!\n- **Danger / Vulnerability:** **Taylor** risks **paralysis in predation/invasive-management conflicts**; **Leopold** risks **ecofascism (`Regan’s objection`)** whenever whole collectives override innocent individual sentient lives.',
          layer4_dialecticalObjections:
            'Can an environmental ethicist fuse both safely? **Pluralist/Contextual Ethicists (`Mary Anne Warren, Baird Callicott`)** propose **nested moral circles**: grant baseline respect to *individual sentient/living beings* (`avoiding gratuitous cruelty`) **plus** macro-duties toward *ecosystem integrity* (`restricting invasive overpopulation strictly via non-lethal fertility control first, lethal culling only when ecological collapse threatens widespread extinction!`).',
          layer5_expertFrontierAndTrap:
            '**Exam Precision Rule (`Biocentrism ≠ Ecocentrism`):** In university grading rubrics, writing *"Leopold’s biocentrism"* or *"Taylor’s holistic land ethic"* triggers instant marks deduction! Lock in verbatim: **Taylor = *Biocentric Individualism*** (*individual living organisms*); **Leopold = *Ecocentric Holism*** (*biotic community including abiotic soils & waters*).',
          primarySource: 'Paul W. Taylor (1981), Environmental Ethics 3; Aldo Leopold (1966), A Sand County Almanac',
          recallAnchor: '**Taylor** = *Biocentric Individualist* (excludes abiotic water/soil; every organism equal). **Leopold** = *Ecocentric Holist* (includes abiotic land; systemic stability beats single organisms).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Paul Taylor’s Biocentric Egalitarianism Argument Against Human Superiority',
          proponent: 'Paul W. Taylor (1981)',
          sourceWork: '"The ethics of respect for nature," Environmental Ethics 3: 197–218',
          premises: [
            'P1 (Teleological Life): Every living organism—plant, animal, or microbe—is a teleological center of life possessing its own biological good independently of human desires.',
            'P2 (Biocentric Outlook): Human beings share evolutionary interdependence inside Earth’s community on the exact same ecological footing as non-human organisms.',
            'P3 (Rejection of Circular Species Bias): Claiming humans are "inherently superior" because of rationality or language judges all species strictly by *human-selected* standards (`circularity`), whereas other organisms surpass humans in flight, vision, or photosynthesis.',
          ],
          bridgeRule:
            'In the absence of any non-circular ground for ranking one species inherently above another, equal inherent worth attaches to all teleological centers of life.',
          conclusion:
            'Therefore, rational agents owe an ethical attitude of **Respect for Nature**, bound by prima facie duties of non-maleficence, non-interference, fidelity, and restitutive justice.',
          classicObjection:
            'Critics argue equal inherent worth between humans, mosquitos, and bacteria paralyzes everyday medicine, sanitation, and survival.',
          counterReply:
            'Taylor replies that *equal inherent worth* (`fundamental attitude`) allows **justified conflict-resolution principles (`self-defense, basic human survival vs. luxury trivialities`)** without inflating humans into cosmic superiors.',
          simpleSummaryHi:
            'Paul Taylor कहते हैं कि हर जीवित प्राणी (पौधा, कीड़ा, जीवाणु) एक **teleological center of life** है जिसकी अपनी जैविक भलाई है, और मनुष्य किसी तार्किक आधार पर उनसे श्रेष्ठ नहीं है—इसलिए **Respect for Nature** के तहत सबका **equal inherent worth** है और हमारे ऊपर चार *prima facie* कर्तव्य हैं। आलोचक कहते हैं कि मच्छर और इंसान को बराबर मानने से दवा और खेती रुक जाएगी, पर Taylor जवाब देते हैं कि बुनियादी दृष्टिकोण बराबरी का रहते हुए भी **self-defense और basic human survival** जैसे टकराव सुलझाने के नियम मौजूद हैं।',
        },
        {
          id: 'u2_a2',
          title: 'Aldo Leopold’s Holistic Land Ethic Argument',
          proponent: 'Aldo Leopold (1966)',
          sourceWork: '"The Land Ethic," A Sand County Almanac, pp. 217–241',
          premises: [
            'P1 (Evolution of Ethics): Morality historically develops by expanding communal interdependence (`first family/tribe, later humanity`).',
            'P2 (Ecological Community Fact): Ecology proves human survival and health depend intimately on an interconnected energy circuit ("the biotic pyramid") linking soils, waters, plants, and animals.',
            'P3 (Failure of Pure Economics): Most wild species and biotic processes hold zero commercial market price, proving purely economic self-interest cannot preserve whole ecosystems.',
          ],
          bridgeRule:
            'Ethics must expand outward to protect the collective community (`soil, water, flora, fauna`) whose health sustains every member.',
          conclusion:
            'Therefore, humans must transition from land-conquerors to plain citizens, judging actions right when preserving **integrity, stability, and beauty of the biotic community**, and wrong otherwise.',
          classicObjection:
            'Animal rights theorists (`Tom Regan`) charge Leopold’s holistic maxim with "environmental fascism" for subordinating individual sentient lives whenever aggregate ecosystem stability demands culling.',
          counterReply:
            'Contemporary Leopoldians (`Callicott`) defend the Land Ethic as *additive* (`supplementing rather than canceling individual human/animal protections`) while guiding urgent collective conservation.',
          simpleSummaryHi:
            'Aldo Leopold दिखाते हैं कि नैतिकता धीरे-धीरे परिवार से समुदाय तक बढ़ी है, और पारिस्थितिकी विज्ञान (ecology) साबित करता है कि इंसान मिट्टी, पानी, पौधों और जानवरों की **biotic pyramid** का ही हिस्सा है; इसलिए सही काम वही है जो **biotic community की integrity, stability और beauty** को बचाए। Tom Regan इस holism को **’environmental fascism’** कहते हैं क्योंकि यह समुदाय के नाम पर अकेले जानवर की बलि दे सकता है, जिस पर Callicott जैसे विचारक जवाब देते हैं कि Land Ethic पुराने व्यक्तिगत अधिकारों को मिटाती नहीं बल्कि उन्हें पूरा करती (additive) है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Teleological Center of Life',
          tradition: 'Biocentric Individualism (Paul Taylor 1981)',
          literalMeaning: 'A living entity directed naturally toward its own survival and flourishing.',
          technicalMeaning: 'Any unified biological organism whose physiological growth and behavior aim consistently at maintaining its existence and species reproduction (`even without consciousness/sentience`), grounding inherent worth.',
          simpleMeaningHi:
            'कोई भी जीवित प्राणी जिसका शरीर और व्यवहार अपने आप अपने जीवन को बचाने, बढ़ने और प्रजनन करने की दिशा में काम करता है—भले ही उसमें चेतना या दर्द का एहसास न हो—और इसी से उसका **inherent worth** तय होता है। यह निर्जीव चीजों या पूरे **Ecosystem Whole** से अलग है।',
          contrastTerm: 'Inanimate Artifact / Ecosystem Whole',
          sourceAnchor: 'Taylor (1981), Environmental Ethics 3: 206–210',
        },
        {
          term: 'Biocentric Outlook vs. Respect for Nature',
          tradition: 'Biocentric Ethics (Paul Taylor 1981)',
          literalMeaning: 'Factual ecological worldview grounding a fundamental moral attitude.',
          technicalMeaning: 'The Biocentric Outlook (`4 descriptive beliefs rejecting human superiority`) rationally justifies the normative attitude of Respect for Nature (`generating duties of non-maleficence, non-interference, fidelity, restitution`).',
          simpleMeaningHi:
            '**Biocentric Outlook** चार तथ्यात्मक विश्वासों का नजरिया है जो इंसान की श्रेष्ठता को खारिज करता है, और इसी तार्किक आधार पर **Respect for Nature** का नैतिक रवैया पैदा होता है (जिससे चार कर्तव्य निकलते हैं)। यह प्रकृति पर कब्जा करने वाले **Anthropocentric Dominionism** के उलट है।',
          contrastTerm: 'Anthropocentric Dominionism',
          sourceAnchor: 'Taylor (1981), Environmental Ethics 3: 197–218',
        },
        {
          term: 'The Land Pyramid / Biotic Community',
          tradition: 'Ecocentric Holism (Aldo Leopold 1966)',
          literalMeaning: 'Interlocking ecological circuit of energy across soils, waters, flora, and fauna.',
          technicalMeaning: 'Leopold’s structural model of nature as an interconnected fountain of energy rising from soil through plants, herbivores, and predators back to soil—expanded into the primary moral community.',
          simpleMeaningHi:
            'Leopold का मॉडल जो प्रकृति को मिट्टी से पौधों, शाकाहारियों और मांसाहारियों से होकर फिर मिट्टी में लौटने वाले ऊर्जा के एक जुड़े हुए चक्र (**Biotic Community**) के रूप में देखता है। यह जमीन को टुकड़ों में बंटी निजी संपत्ति (**Atomistic Property**) मानने के खिलाफ है।',
          contrastTerm: 'Atomistic Property / Isolated Individual',
          sourceAnchor: 'Aldo Leopold (1966), A Sand County Almanac, pp. 217–241',
        },
        {
          term: 'Environmental Fascism (Regan’s Critique)',
          tradition: 'Critique of Ecocentric Holism (Regan vs. Leopold)',
          literalMeaning: 'Sacrificing individual rights exclusively for collective ecosystem stability.',
          technicalMeaning: 'Tom Regan’s sharp charge against strict holistic Land Ethics whose maxim threatens to override innocent individual animals’ (or humans’) inherent right to life purely for aggregate biotic beauty/balance.',
          simpleMeaningHi:
            'Tom Regan का वह कड़ा आरोप है जो वे Leopold की holistic Land Ethic पर लगाते हैं—कि अगर केवल पूरे ecosystem की सुंदरता या स्थिरता को सर्वोपरि मान लिया जाए, तो मासूम व्यक्तिगत जानवरों (या इंसानों) के जीने का अधिकार खतरे में पड़ सकता है। यह **Deontological Individual Rights** से टकराता है।',
          contrastTerm: 'Deontological Individual Rights',
          sourceAnchor: 'Regan (1985) / Leopold (1966) debate',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: ANIMAL ETHICS
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Animal Ethics',
      whatThisUnitCovers:
        'Unpacks the decisive philosophical showdown inside animal ethics between **Utilitarian Anti-Speciesism** via **Peter Singer (2002)** (*"All animals are equal"*) and **Deontological Animal Rights Abolitionism** via **Tom Regan (1985)** (*"The case for animal rights"*).',
      simpleIntro:
        'Most people feel a pang of guilt seeing an injured puppy, yet think nothing of eating factory-farmed chicken or testing shampoo on rabbits. Why do we draw such sharp lines between pets, farm animals, and humans? This unit examines two landmark arguments that challenge that habit. Peter Singer argues that if a pig can feel pain just as a toddler can, ignoring the pig’s pain simply because it belongs to another species is as unfair as racism or sexism. Tom Regan goes even further, insisting that animals are not mere resources to be used kindly—they are subjects-of-a-life with basic moral rights.',
      simpleIntroHi:
        'ज्यादातर लोग सड़क पर किसी घायल पिल्ले को देखकर दुख महसूस करते हैं, पर फैक्ट्री में पाले गए मुर्गे को खाने या खरगोशों पर शैम्पू की जांच होने पर कुछ नहीं सोचते। हम पालतू जानवरों, खेत के जानवरों और इंसानों के बीच इतनी तीखी लकीर क्यों खींचते हैं? यह unit दो प्रसिद्ध तर्कों की जांच करता है जो इस आदत को तोड़ते हैं। Peter Singer कहते हैं कि अगर एक सूअर भी छोटे बच्चे की तरह दर्द महसूस कर सकता है, तो सिर्फ प्रजाति अलग होने की वजह से उसके दर्द को अनदेखा करना नस्लवाद या लिंगभेद जितना ही गलत है। Tom Regan इससे भी आगे बढ़कर कहते हैं कि जानवर अच्छे से इस्तेमाल करने के लिए संसाधन नहीं हैं — वे खुद अपने जीवन के भोक्ता (subjects-of-a-life) हैं जिनके पास बुनियादी नैतिक अधिकार हैं।',
      readingGuides: [
        {
          citation: 'Singer, P. (2002). All Animals Are Equal.',
          simpleTakeaway:
            'Singer’s point is simple: equality does not mean treating everyone identically—dogs do not need the right to vote—it means giving equal weight to equal suffering. If kicking a dog and kicking a human child cause the same sharp pain, both hurts count equally. Giving less weight to the animal’s pain just because it is not human is speciesism.',
          deepInsight:
            'Drawing on Bentham’s utilitarianism, Singer grounds moral standing in sentience—the capacity for suffering and enjoyment—rather than rationality or language. Because his framework aggregates welfare rather than positing inviolable rights, painless killing of non-self-conscious animals who are replaced by equally happy animals remains theoretically permissible, creating the classic replaceability puzzle.',
          simpleTakeawayHi:
            'Singer की बात बहुत सीधी है: बराबरी का मतलब सबको एक जैसा बर्ताव देना नहीं है — कुत्तों को वोट डालने का हक नहीं चाहिए — बल्कि बराबर दुख को बराबर वजन देना है। अगर किसी कुत्ते को लात मारने और किसी बच्चे को लात मारने से एक जैसा तेज़ दर्द होता है, तो दोनों दर्द नैतिक रूप से बराबर हैं। सिर्फ इसलिए जानवर के दर्द को कम गिनना क्योंकि वह इंसान नहीं है, speciesism है।',
          deepInsightHi:
            'Jeremy Bentham के उपयोगितावाद पर आधारित Singer नैतिक दर्जे का आधार बुद्धि या भाषा के बजाय sentience — यानी सुख और दुख महसूस करने की क्षमता — को बनाते हैं। चूंकि उनका ढांचा अखंड अधिकारों के बजाय कुल कल्याण का जोड़-घटाव करता है, इसलिए बिना दर्द दिए किसी ऐसे गैर-आत्मचेतन जानवर को मारना जिसकी जगह उतना ही खुश दूसरा जानवर आ जाए, सिद्धांत में जायज़ दिख सकता है — और यही प्रसिद्ध ’replaceability puzzle’ पैदा करता है।',
        },
        {
          citation: 'Regan, T. (1985). The Case for Animal Rights.',
          simpleTakeaway:
            'Imagine someone tells you they will treat you comfortably before painlessly taking your life to benefit others. You would protest that your life is not up for trade. Regan says mammals and many other animals are subjects-of-a-life—they have memories, desires, and a sense of their own future—so they deserve basic rights, not merely bigger cages.',
          deepInsight:
            'Regan mounts a Kantian-inspired deontological critique of utilitarian animal welfare: because individuals possessing experiential welfare have inherent value, treating them merely as receptacles of pleasure or pain violates the Respect Principle. Consequently, Regan demands total abolition of animal agriculture, hunting, and invasive research rather than humane reform.',
          simpleTakeawayHi:
            'मान लीजिए कोई आपसे कहे कि वह दूसरों के भले के लिए आपको आराम से रखकर बिना दर्द दिए आपकी जान ले लेगा। आप तुरंत विरोध करेंगे कि आपकी ज़िंदगी किसी सौदे की चीज़ नहीं है। Regan कहते हैं कि स्तनधारी और कई अन्य जानवर subjects-of-a-life हैं — उनकी यादें, इच्छाएं और अपने भविष्य का एहसास होता है — इसलिए उन्हें सिर्फ बड़े पिंजरे नहीं बल्कि बुनियादी अधिकार चाहिए।',
          deepInsightHi:
            'Regan उपयोगितावादी पशु-कल्याण पर Kant से प्रेरित कर्तव्यवादी (deontological) हमला करते हैं: चूंकि अनुभव करने वाले हर जीव का अपना अंतर्निहित मूल्य (inherent value) है, इसलिए उन्हें केवल सुख-दुख का बर्तन समझना Respect Principle को तोड़ता है। नतीजतन, Regan सुधारवादी बड़े पिंजरों के बजाय पशुपालन उद्योग, शिकार और जानवरों पर आक्रामक प्रयोगों के पूर्ण उन्मूलन (abolition) की मांग करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Peter Singer’s Anti-Speciesism & Equal Consideration of Interests (2002)',
          tier: 'Basic',
          simpleBasicsHi:
            '’All animals are equal’ (1974/2002) में Peter Singer साफ करते हैं कि बराबरी कोई जैविक समानता नहीं बल्कि एक नैतिक नियम — Equal Consideration of Interests — है। जब कोई मज़ाक में पूछता है कि ’क्या सूअर को भी वोट का अधिकार मिलेगा?’, तो Singer कहते हैं कि पुरुषों को प्रेग्नेंसी केयर नहीं चाहिए, फिर भी उनका और महिलाओं का दर्द बराबर गिना जाता है; उसी तरह Bentham का असली सवाल यह नहीं कि जानवर तर्क कर सकते हैं या नहीं, बल्कि यह है कि ’क्या वे पीड़ा महसूस कर सकते हैं?’',
          simpleDeepHi:
            'Singer नस्लवाद और लिंगभेद की तरह Speciesism को भी अन्यायपूर्ण पक्षपात साबित करते हैं। वे ’Argument from Marginal Cases’ रखते हैं: अगर हम किसी शिशु या गंभीर मानसिक रूप से अक्षम इंसान पर प्रयोग करने से इसलिए मना करते हैं कि वह दर्द महसूस करता है (भले ही वह उच्च गणित न जानता हो), तो ठीक उसी क्षमता वाले चिंपैंजी या सूअर पर वही क्रूरता करना केवल प्रजाति का पक्षपात है।',
          layer1_whatIsIt:
            'In his revolutionary essay *"All animals are equal"* (1974/2002), Australian utilitarian philosopher **Peter Singer** argues that **equality** is a moral principle of **Equal Consideration of Interests**, not factual biological uniformity: adopting **Jeremy Bentham’s sentience test** (*"Can they suffer?"*), Singer proves that giving lesser moral weight to identical pain purely because the sufferer belongs to another species commits **Speciesism**—a moral prejudice formally identical to **racism** or **sexism**!',
          layer2_whyItMattersAndAnalogy:
            'Pause on a classic confusion: **"If all animals are equal, do pigs get the right to vote?!"** Singer brushes that joke aside in two seconds! Men and women have different medical needs (`men don’t need pregnancy care`), yet equal consideration means equal pain/suffering gets **identical moral weight** regardless of gender! A pig has no interest in casting a ballot (`so no vote is owed`), **yet a pig has an intense interest in NOT being tortured or crammed into a dark factory crate (`and a pig’s pain matters just as much as comparable human pain!`)**.',
          layer3_deepMechanism:
            'Trace the **four logical steps** driving Singer’s utilitarian liberation argument:\n**(1) Moral Basis of Equality (`Prescriptive Principle`):** Equality never rests on shared IQ, moral agency, or DNA (`factual traits vary across humans—infants or severely cognitively impaired humans lack rational speech too!`).\n**(2) Sentience as the Only Non-Arbitrary Boundary (`Bentham 1789`):** Capacity for **suffering and enjoyment** is the indispensable precondition for having *any interests at all*! A stone cannot feel kicks (`zero interests`); a mouse or calf suffers acutely (`clear interest against pain`).\n**(3) Argument from Marginal Cases (`Species Overlap`):** Any cognitive standard (`"must speak English, do algebra, grasp contracts"`) high enough to exclude apes, pigs, and cows automatically excludes **human infants and severely brain-injured humans**! Refusing equal care to animals while protecting those humans solely via genetic membership (`Homo sapiens`) exposes naked **speciesism** (`coined by Richard Ryder`).\n**(4) Practical Utilitarian Consequence:** Factory farming, cosmetics toxicity testing, and needless slaughter inflict astronomical suffering for trivial culinary habit (`failing cost–benefit aggregation miserably`), obligating vegetarian/vegan reform.',
          layer4_dialecticalObjections:
            'Wait: because Singer is a **consequentialist / preference utilitarian**, what happens if a farmer raises a pig in a sunny meadow, keeps it blissfully happy, **kills it painlessly in its sleep**, and promptly breeds another happy pig to replace the lost pleasure (`The "Replaceability Argument"`)?! **Critic Tom Regan** exposes this shocking vulnerability: **strict utilitarianism holds nothing inherently wrong against painless killing if total pleasure stays constant or rises—or even against painless experimentation on stray animals if huge human medical gains accrue!**',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction Trap (`Equal Consideration ≠ Equal Rights / Treatment`):** Never write that **Peter Singer** argues animals possess *"inviolable natural rights"*! Singer explicitly rejects natural-rights metaphysics (`preferring Bentham’s utilitarian anti-rights framework!`), arguing strictly for **equal consideration of sentient interests**, which *can* theoretically permit painless trade-offs!',
          primarySource: 'Peter Singer (2002), "All animals are equal," Animal Liberation / Animal Rights debate',
          recallAnchor: '**Singer (Utilitarian):** `Can they suffer?` → **Equal Consideration of Interests** (`NOT identical treatment!`); **Speciesism** parallels racism/sexism; exposes **Marginal Cases**.',
        },
        {
          id: 'u3_c2',
          name: 'Tom Regan’s Case for Animal Rights & "Subjects-of-a-Life" (1985)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Tom Regan (1985) Singer की उपयोगितावादी सोच से अलग होकर कहते हैं कि जानवरों को बस ’बड़े पिंजरे’ या नरम दर्द की गणना नहीं चाहिए। वे ’Utilitarian Receptacle Metaphor’ की आलोचना करते हैं: उपयोगितावाद में व्यक्ति सिर्फ सुख-दुख भरने वाले प्याले जैसा है (कि एक प्याला खाली करके दूसरा बड़ा प्याला भर दो तो कुल सुख बढ़ गया), लेकिन Regan कहते हैं कि जानवर खुद अपने जीवन के असली हकदार हैं।',
          simpleDeepHi:
            'Regan (1985, pp. 13–26) Kant और Rawls के contractarianism (जो जानवरों के प्रति सिर्फ अप्रत्यक्ष कर्तव्य मानता है) और उपयोगितावादी जोड़-घटाव दोनों को खारिज करते हैं। उनके अनुसार एक साल से बड़े स्तनधारी और कई जीव ’Subjects-of-a-Life’ हैं (जिनके पास विश्वास, इच्छाएं, स्मृति और समय की समझ होती है) — इसलिए उनका बराबर inherent value है, और इसका नतीजा खेती, शिकार और लैब में पशु-उपयोग का पूर्ण खात्मा (Total Abolition) है।',
          layer1_whatIsIt:
            'In *"The case for animal rights"* (*In Defense of Animals*, 1985; *Case for Animal Rights* 1983), American deontologist **Tom Regan** breaks sharply with Singer’s utilitarianism—arguing that animals don’t merely want "bigger cages" or softer pain calculations; mentally complex animals (`certainly mammals over one year old`) are **"subjects-of-a-life"** holding **equal *inherent value*** (`not mere disposable "receptacles" of pleasure/pain!`), entitling them to **inviolable moral rights** demanding **total abolition** of animal agriculture, hunting, and experimentation!',
          layer2_whyItMattersAndAnalogy:
            'Think of the **Utilitarian Receptacle Metaphor**: for a pure utilitarian, individuals are merely **cups** holding drops of pleasure or pain (`spill out one cup gently and fill a bigger replacement cup, and the total liquid even increases!`). Regan protests fiercely: **conscious animals—just like humans—are NOT empty cups!** You can’t murder a peaceful lonely human painlessly just to redistribute his organs to five joyful patients (`or raise happy pigs strictly for painless slaughter`). Why? Because each conscious individual possesses **inherent dignity** that **cannot be sacrificed simply to boost someone else’s aggregate pleasure!**',
          layer3_deepMechanism:
            'Master **Regan’s three core pillars (`1985, pp. 13–26`)**:\n**(1) Critique of Contractarianism (`Indirect Duties`) & Utilitarianism (`Aggregation`):**\n  - *Contractarianism (`Rawls/Kant`):* Leaves non-rational beings protected *only indirectly* (`"don’t kick dogs because it makes humans cruel"`—missing the dog’s direct wound!).\n  - *Utilitarianism (`Singer`):* Fails to respect individuals because **no egalitarian moral principle bars harmful exploitation whenever aggregate group utility outweighs individual loss**!\n**(2) The "Subject-of-a-Life" Criterion:** An entity counts as a **subject-of-a-life** (holding direct **inherent value**—the same inherent value whether **moral agent** like an adult human or **moral patient** like a cow, dog, or human infant!) when it possesses **beliefs, desires, perception, memory, a sense of the future (`including its own future`), emotional life of pleasure/pain, preference/welfare interests, psychophysical identity over time, and an individual welfare independent of usefulness to others**!\n**(3) Abolitionist Reform Rejection:** Consequently, Regan demands **empty cages, NOT larger cages**—total **abolition** of commercial animal farming, commercial trapping, and the use of animals in science (`since violating inherent rights for aggregate human benefit treats moral patients as mere resources!`).',
          layer4_dialecticalObjections:
            'Wait: **which beings count as "subjects-of-a-life"** (`mammals age > 1` cleanly pass—but what about frogs, fish, insects, or human embryos?), and what happens in an extreme **Lifeboat Case (`4 humans + 1 dog in a sinking boat where someone must be thrown overboard to save the rest`)**?! Regan concedes carefully that **death harms a human far more severely than a dog (`humans possess vastly richer future opportunities`)**, so **in forced rare lifeboats** saving humans over the dog is permitted (**NOT** because humans hold greater inherent worth, **but because comparable harm of death differs**—whereas routine lab testing or meat-eating fails because humans suffer no comparable life-or-death crisis!).',
          layer5_expertFrontierAndTrap:
            '**Critical Nuance Trap (`Equal Inherent Value + Lifeboat Case`):** Never say *"Tom Regan lets humans sacrifice dogs in labs because human life is richer!"* Regan restricts overriding the dog **strictly to rare extreme life-vs.-life emergencies (`all-or-nothing survival`)**—where non-comparable trivialities (`flavor, cosmetics, non-mandatory medical curiosity`) **NEVER** justify violating a subject-of-a-life’s rights!',
          primarySource: 'Tom Regan (1985), "The case for animal rights," In Defense of Animals, pp. 13–26',
          recallAnchor: '**Regan (Deontologist):** Rejects *"bigger cages"* + utilitarian aggregation → **Subjects-of-a-Life** (`beliefs, desires, memory, identity`) hold **equal inherent value** → **Total Abolition**!',
        },
        {
          id: 'u3_c3',
          name: 'Utilitarian Welfare Reform vs. Deontological Rights Abolition: Singer vs. Regan Head-to-Head (Unit 3 Synthesis)',
          tier: 'Expert',
          simpleBasicsHi:
            'हालांकि Peter Singer और Tom Regan दोनों फैक्ट्री फार्मिंग के सख्त खिलाफ हैं, फिर भी वे आधुनिक नीतिशास्त्र के दो सबसे विपरीत तरीकों — परिणामवादी उपयोगितावाद बनाम अखंड कर्तव्य-अधिकार — का चेहरा हैं। मान लीजिए एक वैज्ञानिक कहे कि 10 चिंपैंजियों पर बिना दर्द वाला एक प्रयोग 5 लाख बच्चों की जान बचा सकता है: Singer गणित और परिणाम देखकर संभावित रूप से सोचेंगे, जबकि Regan किसी भी हालत में एक निर्दोष का उपयोग साधन की तरह करने से साफ मना कर देंगे।',
          simpleDeepHi:
            'Singer (2002) और Regan (1985) के बीच पांच बड़े फर्क हैं: नैतिक आधार (Sentience बनाम Subject-of-a-life), दायरा (मछली/चूहे आसानी से शामिल बनाम जटिल संज्ञान वाले जीव), दर्द-रहित वध और replaceability की गुंजाइश (Singer में दुविधा बनाम Regan में स्पष्ट मनाही), और लक्ष्य — सुधारवादी कल्याण के मुकाबले पिंजरों को बड़ा करने के बजाय उन्हें हमेशा के लिए खाली कर देना।',
          layer1_whatIsIt:
            'Though united publicly against cruel factory farming, **Peter Singer** and **Tom Regan** embody the deepest methodological clash in modern normative ethics: **Preference Utilitarianism (`consequentialist welfare balancing`)** versus **Kantian-Inspired Animal Rights (`deontological inviolability`)**—producing wildly divergent answers on painless killing, humane welfare reforms, and animal research!',
          layer2_whyItMattersAndAnalogy:
            'Imagine a lab scientist says: *"Testing this single painless drug on 10 chimpanzees will save 500,000 human children from agonizing death—and we can’t model it otherwise!"* **Peter Singer (`Utilitarian`)** must honestly examine the math: if 500,000 lives hugely outweigh 10 chimps (`assuming no speciesism: he must say the same about 10 orphaned infants with matching neurology!`), consequentialism permits the experiment! **Tom Regan (`Rights Theorist`)** says **NO categorically**: sacrificing innocent individual subjects-of-a-life as involuntary medical instruments violates their **inherent moral right against harm**, even for giant collective benefits!',
          layer3_deepMechanism:
            'Audit **five razor-sharp points of divergence (`Singer 2002` vs. `Regan 1985`)**:\n- **Moral Criterion:** **Singer** = *Sentience (`capacity to feel pleasure/pain`)* (includes fish, mice, arguably chickens cleanly). **Regan** = *Subject-of-a-life (`richer cognitive temporal awareness: beliefs, memory, future-sense`)* (cleanly defends mammals >1 yr & birds, harder boundary for lower vertebrates).\n- **Ethical Status of Individuals:** **Singer** views individuals functionally as *sites where preferences/pain accrue*; **Regan** views individuals as *sacred ends-in-themselves holding equal inherent value*.\n- **Humane Meat / Replaceability:** **Singer** struggles to condemn *genuinely happy free-range pasture animals killed totally painlessly and replaced*; **Regan** condemns *all* meat-slaughter outright (`even totally painless killing destroys a subject-of-a-life’s inherent right to life!`).\n- **Animal Liberation Politics:** **Singer** supports *"welfarist" stepping-stones* (`larger cages, banning battery crates`) alongside reducing harm; **Regan** calls solely **abolition** ethically consistent (`"empty cages, not larger cages"`).\n- **Philosophical Threat:** **Singer** risks **utility sacrifice**; **Regan** faces **threshold/lifeboat edge-cases** (`where does subject-of-a-life stop?`).',
          layer4_dialecticalObjections:
            'A synthesis theorist (`Martha Nussbaum’s Capabilities Approach` or `Christine Korsgaard’s Kantianism`, *Suggested Readings*) might argue that both miss **species-specific flourishing**: Singer flattens life solely to raw pleasure/pain, while Regan forces a high cognitive *"subject-of-a-life"* hurdle leaving non-mammals vulnerable!',
          layer5_expertFrontierAndTrap:
            '**M.A. Exam Essay Essential:** Whenever comparing **Singer (2002)** and **Regan (1985)**, explicitly highlight **three exact splits**: *(1)* **Sentience vs. Subject-of-a-life**, *(2)* **Equal Consideration vs. Inherent Value Rights**, and *(3)* **Painless-Slaughter / Welfarism vs. Categoric Abolitionism (`"Empty cages, not bigger cages"`)**.',
          primarySource: 'Peter Singer (2002); Tom Regan (1985), In Defense of Animals',
          recallAnchor: '**Singer vs. Regan:** Sentience/Consequences (`permits extreme trade-offs + struggles vs. painless replacement`) vs. Subjects-of-a-Life/Rights (`categoric abolition: empty cages, not larger ones`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Peter Singer’s Anti-Speciesism & Equal Consideration Argument',
          proponent: 'Peter Singer (2002)',
          sourceWork: '"All animals are equal" (2002 / Animal Liberation)',
          premises: [
            'P1 (Principle of Equality): True moral equality does not require identical biological abilities or identical treatment, but **Equal Consideration of Interests** (equal weight for comparable suffering).',
            'P2 (Sentience Boundary — Bentham): The capacity for suffering and enjoyment is the sole coherent prerequisite for possessing any moral interests at all.',
            'P3 (Marginal-Cases Parity): No cognitive criterion (reason, language, moral agency) excludes pigs or apes without equally excluding human infants and severely cognitively disabled humans.',
          ],
          bridgeRule:
            'Discounting identical pain solely because a sufferer lacks Homo sapiens DNA violates equal consideration without morally relevant justification (**speciesism**).',
          conclusion:
            'Therefore, speciesism is as morally indefensible as racism or sexism, demanding radical elimination of animal exploitation (`factory farming, invasive testing`).',
          classicObjection:
            'Rights theorists (`Tom Regan`) argue utilitarian equal consideration still treats animals (and humans) as replaceable vessels whenever aggregate pleasure or medical payoffs outweigh individual harm.',
          counterReply:
            'Singer responds by retaining preference-utilitarian flexibility—accepting rare extreme life-saving trade-offs while noting that in practice 99.9% of human–animal exploitation causes colossal suffering for trivial culinary preference.',
          simpleSummaryHi:
            'Peter Singer (Bentham के आधार पर) कहते हैं कि बराबरी का मतलब एक जैसा व्यवहार नहीं बल्कि **Equal Consideration of Interests** है, और हितों की असली सीमा **sentience** (सुख-दुख महसूस करने की क्षमता) है; *Marginal Cases* दिखाते हैं कि बुद्धि के नाम पर जानवरों को बाहर करने से शिशु और गंभीर रूप से अक्षम इंसान भी बाहर हो जाएंगे—इसलिए **speciesism** नस्लवाद जितना ही गलत है। Tom Regan एतराज करते हैं कि utilitarianism कुल सुख बढ़ाने के लिए व्यक्तियों को बदलने लायक मान लेता है, पर Singer कहते हैं कि व्यवहार में यह 99.9% शोषण को खत्म करता है।',
        },
        {
          id: 'u3_a2',
          title: 'Tom Regan’s Subject-of-a-Life Argument for Total Abolition',
          proponent: 'Tom Regan (1985)',
          sourceWork: '"The case for animal rights," In Defense of Animals, pp. 13–26',
          premises: [
            'P1 (Equal Inherent Value): Both moral agents (rational adults) and moral patients (human infants, cognitively disabled humans, mentally complex animals) possess **inherent value** completely distinct from their usefulness to others.',
            'P2 (Subject-of-a-Life Criterion): Mammals (and similar conscious creatures) possessing beliefs, desires, memory, perception, emotional life, and future sense are **subjects-of-a-life** carrying equal inherent value.',
            'P3 (Respect Principle): Treating any holder of inherent value merely as a replaceable container or resource (`even for painless slaughter or aggregate utilitarian gain`) violates their basic moral right to respectful treatment.',
          ],
          bridgeRule:
            'An institution that routinely violates fundamental inherent rights of innocent subjects-of-a-life cannot be purified merely through "kinder" welfare reforms.',
          conclusion:
            'Therefore, morality demands the complete abolition—not gentler reform—of commercial animal agriculture, trapping, and animal experimentation.',
          classicObjection:
            'Utilitarians object that granting absolute inviolable rights paralyzes urgent life-saving tradeoffs (`and struggles to specify where "subject-of-a-life" cuts off along evolutionary spectra`).',
          counterReply:
            'Regan clarifies via his **Worst-Off / Miniride and Lifeboat principles** that extreme rare life-vs.-life emergencies differ cleanly from routine commercial exploitation (`where trivial taste never justifies lethal harm`).',
          simpleSummaryHi:
            'Tom Regan के अनुसार, जो प्राणी विश्वास, इच्छा, याददाश्त और भविष्य के अनुभव रखते हैं वे **subjects-of-a-life** हैं और उन सबका **equal inherent value** है; इसलिए किसी को भी सिर्फ संसाधन के रूप में इस्तेमाल करना गलत है—चाहे कत्ल बिना दर्द का ही क्यों न हो—और हमें सुधार नहीं बल्कि **total abolition** चाहिए। Utilitarians कहते हैं कि पक्के अधिकारों से संकट के समय फैसला लेना असंभव हो जाता है, पर Regan अपने **Miniride और Lifeboat principles** से स्पष्ट करते हैं कि दुर्लभ जान-बचाने वाले संकट रोजमर्रा के व्यवसाय से बिल्कुल अलग हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Speciesism',
          tradition: 'Utilitarian Animal Ethics (Richard Ryder / Peter Singer 2002)',
          literalMeaning: 'Arbitrary moral discrimination based strictly on species membership.',
          technicalMeaning: 'A prejudice or bias of attitude in favor of the interests of members of one’s own species and against those of members of other species (`formally parallel to racism and sexism`).',
          simpleMeaningHi:
            'केवल प्रजाति (species) के आधार पर अपने वर्ग के हितों का पक्ष लेना और दूसरी प्रजाति के समान दुख को कम आंकना—जो तर्क के स्तर पर बिल्कुल नस्लवाद (racism) और लिंगवाद (sexism) जैसा पक्षपात है। इसके ठीक उलट **Equal Consideration of Sentient Interests** है।',
          contrastTerm: 'Equal Consideration of Sentient Interests',
          sourceAnchor: 'Peter Singer (2002), "All animals are equal"',
        },
        {
          term: 'Equal Consideration of Interests',
          tradition: 'Consequentialist Egalitarianism (Singer 2002)',
          literalMeaning: 'Weighing comparable pain/welfare equally regardless of who feels it.',
          technicalMeaning: 'Moral requirement that an X amount of suffering counts equally inside deliberation regardless of gender, race, or species—permitting *different* practical treatments (`pigs need comfort, not ballots`).',
          simpleMeaningHi:
            'यह नैतिक मांग कि समान मात्रा के दर्द या दुख को बराबर महत्व दिया जाए, चाहे वह किसी भी लिंग, नस्ल या प्रजाति को हो—भले ही अलग-अलग जरूरतों के हिसाब से व्यावहारिक व्यवहार अलग हो (जैसे सूअरों को आराम चाहिए, वोट का अधिकार नहीं)। यह **Identical Factual/Legal Treatment** से अलग है।',
          contrastTerm: 'Identical Factual/Legal Treatment',
          sourceAnchor: 'Peter Singer (2002), "All animals are equal"',
        },
        {
          term: 'Subject-of-a-Life',
          tradition: 'Deontological Animal Rights (Tom Regan 1985)',
          literalMeaning: 'Conscious individual whose life goes well or badly for itself.',
          technicalMeaning: 'Regan’s criterion identifying beings possessing beliefs, desires, memory, perception, emotion, intentionality, and temporal identity—grounding **equal inherent value** (`for both moral agents and moral patients`).',
          simpleMeaningHi:
            'Regan की वह कसौटी जो ऐसे चेतन जीवों की पहचान करती है जिनमें विश्वास, इच्छाएं, याददाश्त, भावना और भविष्य का एहसास होता है—और इसी से उन्हें **equal inherent value** मिलता है। यह उन्हें उपयोगितावाद के खाली बर्तन (**Utilitarian Receptacle**) या संसाधन मानने के खिलाफ है।',
          contrastTerm: 'Utilitarian Receptacle / Instrumental Resource',
          sourceAnchor: 'Tom Regan (1985), In Defense of Animals, pp. 22–26',
        },
        {
          term: 'Moral Agent vs. Moral Patient',
          tradition: 'Deontological Ethics (Tom Regan 1985)',
          literalMeaning: 'Accountable actor vs. vulnerable recipient of moral duty.',
          technicalMeaning: 'Moral agents possess rational reflection making them accountable for duty (`normal adults`); Moral patients (`human infants, adult mammals`) lack moral accountability yet possess equal **inherent value** and direct moral rights.',
          simpleMeaningHi:
            '**Moral agents** वे समझदार वयस्क हैं जो अपने नैतिक कर्तव्यों के लिए जिम्मेदार होते हैं, जबकि **Moral patients** (जैसे छोटे बच्चे या कई स्तनधारी जानवर) जिम्मेदारी नहीं उठा सकते पर उनमें बराबर **inherent value** होता है और हमारी नैतिक सुरक्षा के हकदार हैं। यह Kant के **Indirect Duty** से आगे जाता है।',
          contrastTerm: 'Kantian Indirect Duty Recipient',
          sourceAnchor: 'Tom Regan (1985), In Defense of Animals, pp. 18–25',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: ENVIRONMENT AND ANIMAL ETHICS IN INDIA
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Environment and Animal Ethics in India',
      whatThisUnitCovers:
        'Explores South Asian philosophical resources, sacred–ecological tensions, and non-human ethical predicaments through **George A. James (2014)** (*"Environment and Environmental Philosophy in India"*, in *Environmental Philosophy in Asian Traditions of Thought*, pp. 3–24) and **Veena R. Howard (2018)** (*"Lessons from ‘The Hawk and the Dove’: Reflections on the Mahābhārata’s Animal Parables and Ethical Predicaments"*, *Sophia* 57(1): 119–131).',
      simpleIntro:
        'Across India, millions worship rivers like the Ganga as living mothers and revere groves as sacred—yet those very rivers often carry heavy industrial waste and sewage. How can deep reverence and severe pollution exist side by side? In this final unit, we explore Indian environmental and animal ethics in their own philosophical terms. We examine how traditional ideas of dharma (moral and cosmic duty), karma, and ahimsa (non-violence) shape attitudes toward nature, and we read a gripping Mahābhārata parable about a king caught between saving a frightened dove and starving a hungry hawk.',
      simpleIntroHi:
        'पूरे भारत में करोड़ों लोग गंगा जैसी नदियों को जीवित मां मानकर पूजते हैं और पेड़ों को पवित्र समझते हैं — फिर भी उन्हीं नदियों में अक्सर कारखानों का जहर और गंदा पानी बहता रहता है। इतनी गहरी श्रद्धा और इतना गंभीर प्रदूषण एक साथ कैसे मौजूद हो सकते हैं? इस आखिरी unit में हम भारतीय पर्यावरण और पशु नीतिशास्त्र को उसकी अपनी दार्शनिक शर्तों पर समझते हैं। हम देखते हैं कि dharma, karma और ahimsa जैसे विचार प्रकृति के प्रति हमारे रवैये को कैसे गढ़ते हैं, और Mahābhārata की एक मर्मस्पर्शी कथा पढ़ते हैं जहाँ एक राजा एक डरे हुए कबूतर को बचाने और भूखे बाज़ को भूखा न रखने के बीच फंस जाता है।',
      readingGuides: [
        {
          citation: 'James, G. A. (2014). Environment and Environmental Philosophy in India.',
          simpleTakeaway:
            'James asks why a culture rich in sacred trees, river goddesses, and non-violence still faces choked cities and polluted waterways. Using everyday examples like how devotees care for temple purity while dumping waste outside, he shows that ritual reverence does not automatically turn into modern ecological action unless traditional values connect with civic policy.',
          deepInsight:
            'James diagnoses the sacred-versus-polluted paradox by distinguishing ritual purity (śuddhi) and mokṣa-oriented world-renunciation from secular environmental stewardship. Rather than romanticizing classical texts as ready-made green blueprints or dismissing them as irrelevant, he traces how Gandhian trusteeship and grassroots movements like Chipko creatively reinterpret dharma for ecological justice.',
          simpleTakeawayHi:
            'James पूछते हैं कि पवित्र पेड़ों, नदी देवियों और अहिंसा से समृद्ध संस्कृति में भी आज शहर धुएं से और नदियां कचरे से क्यों घुट रही हैं। मंदिर के भीतर की सफाई और बाहर कचरा फेंकने जैसी रोज़मर्रा की मिसालों से वे दिखाते हैं कि धार्मिक श्रद्धा अपने आप आधुनिक पर्यावरण रक्षा में नहीं बदलती, जब तक कि पारंपरिक मूल्य नागरिक नीतियों से न जुड़ें।',
          deepInsightHi:
            'James इस sacred-versus-polluted विरोधाभास को समझने के लिए कर्मकांडी शुद्धता (śuddhi) और मोक्ष-केंद्रित संसार-त्याग को आधुनिक नागरिक पर्यावरणीय जिम्मेदारी से अलग करते हैं। प्राचीन ग्रंथों को सीधे तैयार ’green blueprints’ मान लेने या उन्हें बेकार कहकर खारिज करने के बजाय, वे दिखाते हैं कि कैसे गांधीवादी trusteeship और Chipko जैसे जमीनी आंदोलनों ने पारिस्थितिक न्याय के लिए dharma को रचनात्मक रूप से फिर गढ़ा।',
        },
        {
          citation: 'Howard, V. R. (2018). Lessons from ‘The Hawk and the Dove’.',
          simpleTakeaway:
            'In the Mahābhārata, a dove begs King Śibi for protection while a hawk argues that taking away its prey starves the hawk’s chicks. Every choice hurts someone! Howard shows how this story mirrors real wildlife dilemmas today: protecting one animal often harms another, forcing us to face moral conflict honestly rather than pretending easy rules exist.',
          deepInsight:
            'Howard reads King Śibi’s dilemma as an instance of dharma-saṅkaṭa (moral predicament where competing duties collide without a clean utilitarian calculus). By sacrificing his own flesh, Śibi refuses to treat non-human life as expendable, illuminating how classical Indian ethics navigates interspecies conflict through self-restraint, compassion (karuṇā), and tragic responsibility rather than species hierarchy.',
          simpleTakeawayHi:
            'Mahābhārata में एक कबूतर राजा Śibi से जान बचाने की भीख मांगता है, जबकि बाज़ तर्क देता है कि उसका शिकार छीनने से उसके बच्चे भूखे मर जाएंगे। हर फैसले से किसी न किसी को चोट पहुँचती है! Howard दिखाती हैं कि यह कहानी आज के वास्तविक वन्यजीव संकटों का आईना है: एक जानवर को बचाना अक्सर दूसरे के लिए नुकसान बन जाता है, जो हमें आसान नियमों का दिखावा छोड़ ईमानदारी से नैतिक टकराव का सामना करना सिखाता है।',
          deepInsightHi:
            'Howard राजा Śibi की दुविधा को dharma-saṅkaṭa (एक ऐसा नैतिक संकट जहाँ टकराते हुए कर्तव्यों को किसी साफ उपयोगितावादी गणित से हल नहीं किया जा सकता) के रूप में पढ़ती हैं। खुद अपना मांस काटकर देने का फैसला करके Śibi गैर-इंसानी जीवन को सस्ता या इस्तेमाल करने लायक मानने से इनकार करते हैं — यह दिखाते हुए कि भारतीय नीतिशास्त्र प्रजातीय श्रेष्ठता के बजाय आत्म-संयम, करुणा (karuṇā) और त्रासद जिम्मेदारी से अंतर-प्रजातीय टकराव को संभालता है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Indian Environmental Philosophy & The Sacred-vs.-Polluted Paradox (George A. James 2014)',
          tier: 'Basic',
          simpleBasicsHi:
            'अपने 2014 के लेख में George A. James भारतीय परंपरा की गहरी पारिस्थितिक जड़ें — जैसे Atharvaveda का Bhūmi-Sūkta (धरती को मां मानना और Ṛta), जैन Ahiṃsā और बौद्ध प्रतीत्यसमुत्पाद — दिखाने के साथ-साथ ’Sacred-vs.-Polluted Paradox’ पर ध्यान खींचते हैं। दिल्ली में यमुना के पुल पर लोग फूल और दीये जलाकर देवी की पूजा करते हैं, और ठीक पाँच फीट नीचे काला झागदार पानी बहता है — इसे सिर्फ पाखंड कहने से बात पूरी नहीं होती।',
          simpleDeepHi:
            'James (2014, pp. 3–24) चार स्तंभ दिखाते हैं: पहला, वैदिक Ṛta और धरती से कम से कम नुकसान लेने की प्रार्थना; दूसरा, कर्मकांडी शुद्धता (śuddhi) और जगत् को māyā मानने की प्रवृत्ति कभी-कभी भौतिक गंदगी के प्रति उदासीनता पैदा करती है, पर Viśiṣṭādvaita और Bhakti परंपरा धरती को ईश्वर का शरीर मानती है; और तीसरा, गांधीजी का विचार और Chipko आंदोलन दिखाते हैं कि परंपरा जब सामाजिक संघर्ष से जुड़ती है तो जीवंत पर्यावरण-नीति बनती है।',
          layer1_whatIsIt:
            'In *"Environment and Environmental Philosophy in India"* (Ch. 1 of *Environmental Philosophy in Asian Traditions of Thought*, 2014), scholar **George A. James** surveys India’s rich conceptual resources for ecological ethics—from the **Vedic *Bhūmi-Sūkta* (`Atharvaveda XII.1`: Earth as living mother, cosmic order *Ṛta*)**, **Upaniṣadic/Advaita non-duality**, and **Jain/Buddhist *Ahiṃsā* & *Pratītyasamutpāda*** up to **Mahatma Gandhi** and **Chipko grassroots forestry**—while wrestling honestly with an acute contemporary puzzle: **why do cities housing sacred rivers (`Yamunā, Gaṅgā`) suffer catastrophic physical pollution despite centuries of religious nature reverence?!**',
          layer2_whyItMattersAndAnalogy:
            'Stand on a bridge overlooking the **Yamunā River** in Delhi: garlands of flowers and sacred lamps honor **Yamunā Devī** as a purifying goddess—five feet below sewage foam boils across black anoxic water! Calling that solely "religious hypocrisy" misses deeper philosophical nuance **James** uncovers (`engaging scholar Lance Nelson, David Haberman, and Vasudha Narayanan`): **when "sacredness" splits cleanly into spiritual *ritual purity* (`capable of washing sins invisibly`) while world-renouncing *Advaita* dismisses empirical mud as passing *māyā*, worshipping the Mother Goddess doesn’t automatically trigger ecological activism unless spiritual care reconnects to material earth!**',
          layer3_deepMechanism:
            'Map the **four intellectual pillars (`George A. James 2014, pp. 3–24`)**:\n**(1) Vedic Cosmic Ecology (`Ṛta` & *Bhūmi-Sūkta*):** *Atharvaveda* XII.1 addresses Mother Earth (*Pṛthivī*) lovingly (`"Whatever I dig out of thee, O Earth, may that quickly grow back; let me never pierce thy vital spots!"`)—grounding sustainable harvest within cosmic rhythm (*Ṛta*).\n**(2) Heterodox *Ahiṃsā* & Interdependence (`Jainism & Buddhism`):** **Jainism** (`anantakāya` microscopic life across earth, water, air, fire, plants!) enforces radical **ahiṃsā** even toward single-sense organisms; **Buddhism** grounds ecological solidarity inside **dependent co-arising (*Pratītyasamutpāda*)** (`dissolving isolated ego-mastery`).\n**(3) The *Lance Nelson* Critique vs. Embodied Devotion (`Bhakti` / `Śāktism`):** **Lance Nelson** warned starkly that classical *Advaita Vedānta* devalues empirical nature as illusory *māyā* (`or mere temporary cosmic stage`), weakening hands-on ecology; **James, Narayanan, and Haberman** counter-highlight **Viśiṣṭādvaita (`cosmos as Śarīra/Body of the Divine`)**, sacred groves (*Devavana*), and *Yamunā Bhakti* showing non-dualism *need not* hate matter!\n**(4) Gandhian Restraint & Grassroots Resistance:** **Mahatma Gandhi** (*"Earth provides enough to satisfy every man’s needs, but not every man’s greed"*), **Chipko** (`hug-the-tree peasant resistance led by Sundarlal Bahuguna & Gaura Devi`), and **J. C. Kumarappa’s Economy of Permanence** prove India’s strongest environmental ethics blends spiritual simplicity with anti-colonial ecological struggle!',
          layer4_dialecticalObjections:
            'Skeptics (`like Emma Tomalin’s bio-divinity critique`) warn against **romanticizing ancient Indian texts as ready-made "green environmentalism"** (`ancient poets celebrated sacred trees when global CO2 and plastic oceans didn’t exist—projecting 21st-century climate science straight into Sanskrit hymns risks anachronism!`). **James (2014)** accepts this historical caution while affirming that **living traditions legitimately re-interpret classical ethical idioms (*ahiṃsā, aparigraha, Bhūmi-reverence*) to confront modern industrial devastation**.',
          layer5_expertFrontierAndTrap:
            '**Exam Precision Trap (`Spiritual Purity ≠ Material Ecology`):** Always capture **George A. James’s** balanced nuance (`pp. 10–19`): do NOT claim *"ancient India was automatically perfectly green"* NOR claim *"Hinduism causes river pollution because Advaita calls matter māyā"*! Show **how spiritual ritual-purity beliefs (`"Ganga Maa cleanses all filth"`) paradoxically dulled material sewage awareness—AND how *Bhakti*, Jain *ahiṃsā*, Vedic *Ṛta*, and *Gandhian aparigraha* offer authentic indigenous cures!**',
          primarySource: 'George A. James (2014), "Environment and Environmental Philosophy in India," Environmental Philosophy in Asian Traditions of Thought, pp. 3–24',
          recallAnchor: '**George A. James (2014):** Indian resources (**Ṛta/Bhūmi, Jain Ahiṃsā, Pratītyasamutpāda, Gandhi/Chipko**) vs. **Sacred–Polluted Paradox** (`ritual purity / māyā vs. Viśiṣṭādvaita & Bhakti earth-embodiment`).',
        },
        {
          id: 'u4_c2',
          name: 'Veena R. Howard (2018): "The Hawk and the Dove" & Interspecies Dharma-Saṅkaṭa',
          tier: 'Intermediate',
          simpleBasicsHi:
            '2018 के अपने लेख में Veena R. Howard Mahābhārata की मशहूर कथा सुनाती हैं: एक काँपता हुआ कबूतर (Kapota) शिकारी बाज़ (Śyena) से बचकर राजा Śibi की गोद में शरण लेता है। चौंकाने वाली बात यह है कि दोनों पक्षी दार्शनिक की तरह बहस करते हैं — कबूतर शरणार्थी की रक्षा का राजा का धर्म याद दिलाता है, और बाज़ अपने भूखे परिवार के लिए शिकार करने के अपने स्वधर्म (svadharma) की दलील देता है।',
          simpleDeepHi:
            'Howard (2018, Sophia 57(1)) चार अहम सबक निकालती हैं: पहला, यहाँ जानवर गूंगे नहीं बल्कि अपने हक के लिए बोलने वाले नैतिक पात्र हैं; दूसरा, यह एक सच्चा Dharma-saṅkaṭa है जहाँ दो सही कर्तव्य आपस में भिड़ते हैं; तीसरा, राजा Śibi कबूतर के वजन के बराबर खुद अपना मांस काटकर तराजू पर रखते हैं, यह दिखाते हुए कि एक छोटे से जीव की जान भी किसी बाहरी गणित से तौली नहीं जा सकती और बड़ी शक्ति का मतलब बड़ी जिम्मेदारी है।',
          layer1_whatIsIt:
            'In *"Lessons from ‘The Hawk and the Dove’: Reflections on the Mahābhārata’s Animal Parables and Ethical Predicaments"* (*Sophia*, 2018), **Veena R. Howard** illuminates the famous epic story of **King Śibi (Uśīnara), the Hawk (*Śyena*), and the Dove (*Kapota*)** (`Mahābhārata Āraṇyaka/Vanaparva & Anuśāsana Parva`), revealing how the Indian epic treats animals **not as mindless scenery (`nor mere moral patients`), but as articulate ethical interlocutors voicing deep interspecies *dharma-saṅkaṭa* (`moral dilemma`)**!',
          layer2_whyItMattersAndAnalogy:
            'Look at the breathtaking courtroom drama staged in the *Mahābhārata*: a trembling **dove** flies straight into **King Śibi’s** lap begging asylum from a fierce pursuing **hawk**. Instantly **both animals turn into sharp philosophers**! The dove cites a king’s sacred duty to shield terrified refugees (**śaraṇāgata-rakṣā**). The hawk snaps back with equal moral force: **"O King, every creature stays alive by obeying its cosmic nature (*svadharma*)—this dove is my divinely allotted food! By rescuing one dove while starving me and my baby chicks inside our nest, aren’t you violating *ahiṃsā* toward ME?!"** Neither side holds simple villainy—producing an impossible **moral stalemate** resolved only when Śibi steps onto the weighing scale and **cuts off his own flesh** to match the dove’s exact weight!',
          layer3_deepMechanism:
            'Analyze the **four profound ethical lessons (`Veena Howard 2018, Sophia 57(1): 119–131`)** inside the parable:\n**(1) Animals as Articulated Ethical Subjects:** Unlike Kantian indirect duty (`where animals sit mute`), the *Mahābhārata* portrays the Hawk and Dove conversing fluently over **rights, subsistence justice, and cosmic duty (`dharma`)**.\n**(2) Multi-Sided *Dharma-Saṅkaṭa* (`Collision of Genuine Duties`):** Notice how **Baxter (`Unit 1`) or cold calculus** would weigh bird calories or legal human supremacy—whereas **King Śibi refuses both easy hierarchies**! Protecting the terrified refugee (`dove`) collides head-on with honoring ecological predation/starvation (`hawk + fledglings`).\n**(3) Radical Self-Sacrifice Beyond Specieist Trade-Offs:** King Śibi declines to kill *either* bird or calculate *"which bird has higher intelligence"*! By **offering his own royal flesh** (`matching the dove’s weight—though miraculously the tiny dove keeps outweighing chunks until Śibi offers his entire body!`), the epic dramatizes **non-reductive radical compassion (*karuṇā* / *ahiṃsā*)**: refusing to resolve interspecies conflict by spilling innocent third-party blood!\n**(4) Transcending Dualistic Self-Interest (`Beyond Utilitarian Math`):** The dove’s mysterious growing weight reveals that **moral worth of a tiny threatened life cannot be measured cheaply on commercial scales** (`challenging cold quantitative sacrifice!`).',
          layer4_dialecticalObjections:
            'An analytic animal ethicist (`Peter Singer` or `William Baxter`) might pause pragmatically: *"King Śibi’s extreme self-sacrifice works beautifully as mythic moral aspiration—yet no ordinary human king or farmer can survive cutting off their own thigh every time a hawk hunts a pigeon (`isn’t predation simply natural ecological fact, outside human moral guilt`?)"* **Veena Howard (2018)** explains clearly: **the epic parable is NOT asking citizens to interfere against wild hawks in forests** (`"policing predation"` is impossible); rather, by **putting articulate philosophical speech in both birds’ mouths**, the *Mahābhārata* dramatizes **non-human moral dignity, the tragic non-calculability of taking any life, and human responsibility when non-human beings cross directly into human refuge (`hospitality/stewardship`)**!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Detail (`Veena Howard 2018`):** Remember why the **scale keeps tipping** in King Śibi’s trial! The tiny dove repeatedly outweighs massive strips of King Śibi’s flesh until Śibi steps completely onto the pan himself—teaching **not mere bodily arithmetic, but total unconditional compassion (*śaraṇāgata-rakṣā + ahiṃsā*) where no "lesser creature’s" life becomes cheap bargaining fodder!**',
          primarySource: 'Veena R. Howard (2018), "Lessons from ‘The Hawk and the Dove’: Reflections on the Mahābhārata’s Animal Parables and Ethical Predicaments," Sophia 57(1): 119–131',
          recallAnchor: '**Howard (2018) — King Śibi:** **Refugee duty (`dove`) vs. Predator’s survival *svadharma* (`hawk`)** → resolved not by cold cost-benefit culling, but by **Śibi offering his own body (`incomparable worth of a small life`)**.',
        },
        {
          id: 'u4_c3',
          name: 'Cross-Tradition Synthesis: Putting Indian Philosophy (`James / Howard`) into Dialogue with Western Environmental & Animal Ethics (`Units 1–3`)',
          tier: 'Expert',
          simpleBasicsHi:
            'Unit 4 (James और Howard) को पिछली तीन units (Baxter, Taylor, Leopold, Singer, Regan) से जोड़ने पर कमाल की समानताएं और फर्क उभरते हैं। मान लीजिए एक भूखा भेड़िया किसी मेमने का शिकार कर रहा है: Baxter सिर्फ मुनाफा देखेंगे, Singer कुल सुख-दुख का जोड़ लगाएंगे, जबकि राजा Śibi की कथा पूछती है कि शक्तिशाली इंसान खुद कितना त्याग करने को तैयार है।',
          simpleDeepHi:
            'इस पूरे कोर्स के चार बड़े सेतु बनते हैं: जैन Ahiṃsā (जहां ekendriya यानी पौधों-पानी में भी जीवन है) और वैदिक भूमि-भाव Paul Taylor के Biocentrism के करीब हैं; बौद्ध Pratītyasamutpāda और Leopold का Biotic Community आपस में जुड़े तंत्र की बात करते हैं; और Śibi का dharma-saṅkaṭa ’मानव श्रेष्ठता’ को प्रकृति के शोषण के लाइसेंस से पलटकर करुणा और आत्म-नियंत्रण के सबसे कठिन कर्तव्य में बदल देता है।',
          layer1_whatIsIt:
            'Synthesizing **Unit 4 (`James 2014; Howard 2018`)** across **Units 1–3 (`Baxter, Taylor, Leopold, Singer, Regan`)** reveals both startling structural parallels (*Buddhist interdependence ↔ Leopold’s biotic community; Jain life-reverence ↔ Taylor’s teleological center*) and sharp civilizational contrasts (*cold utilitarian weight vs. Śibi’s non-calculable self-gift; rights-individualism vs. relational dharma*).',
          layer2_whyItMattersAndAnalogy:
            'Compare how three thinkers answer one crisp crisis—**a starving wolf/hawk threatening a helpless lamb/dove**: **William Baxter** asks purely *"do humans pay more for wool/lamb chops than watching wild hawks?"* **Peter Singer** calculates total pain–pleasure balances. **Tom Regan** stops short (`protecting inherent rights against human cruelty while leaving non-moral-agent wild predators exempt`). Meanwhile **King Śibi (`Mahābhārata / Howard`)** accepts **moral entanglement (`dharma-saṅkaṭa`)** without pretending clean easy hands—inviting humility, non-violence (*ahiṃsā*), and voluntary self-limitation (*Gandhian aparigraha*) rather than human mastery!',
          layer3_deepMechanism:
            'Construct **four rigorous cross-tradition bridges (`DSE 7 M.A. capstone framework`)**:\n**(1) *Taylor’s Biocentrism* ↔ *Jain Ahiṃsā & Vedic Bhūmi*:** Both ground respect across **non-sentient flora/soil-microbes too** (`Jain ekendriya single-sense beings inside water/plants`; `Taylor’s teleological centers of life`)—though **Taylor** insists on secular evolutionary egalitarianism whereas **Jainism** links non-violence deeply to *karma* and spiritual liberation (*mokṣa*).\n**(2) *Leopold’s Land Ethic* ↔ *Pratītyasamutpāda & Vedic Ṛta*:** Both dismantle isolated atomistic individualism, seeing humans embedded inside an interdependent web (`biotic pyramid` ↔ *dependent co-arising / organic cosmos*), demanding humility (`plain citizen`, not conqueror).\n**(3) *Singer/Regan* ↔ *Mahābhārata Animal Dialogues (`Howard 2018`)*:** Whereas **Singer/Regan** struggle to win basic personhood/sentience recognition inside Cartesian Western law, **Indian narrative *itihāsa* already takes non-human communicative wisdom and legitimate survival claims (`svadharma`) as self-evident**, framing conflict strictly inside **shared *dharma* obligations** rather than rights contracts!\n**(4) *Critique Gap (`James 2014`)*:** Western rights-litigation can miss spiritual simplicity (`Gandhian aparigraha`), whereas **Hindu sacred reverence without civic waste-management (`Lance Nelson’s dualism / Yamunā pollution paradox`)** proves **textual cosmic reverence alone fails ecosystems unless paired with institutional environmental justice**!',
          layer4_dialecticalObjections:
            'Wait—does **Indian *ahiṃsā* + *karma* hierarchy** (`ranking human birth above animals/plants as karmic ladders`) covertly smuggle **anthropocentrism** right back in (`like Western Dominionism`)?! **George A. James** and **Veena Howard** face this candidly: yes, doctrinal *karma* often places humans as uniquely capable of *mokṣa*—**yet paradoxically uses human moral capability (`to understand dharma and show self-restraint!`) NOT as Baxter’s license to exploit "inferior" creatures, but as an *extra duty* of cosmic protection (*karuṇā*, *dayā*, *Śibi’s self-sacrifice*)!**',
          layer5_expertFrontierAndTrap:
            '**Capstone Essay Precision (`Higher Responsibility vs. Dominion`):** Never confuse *"human birth is privileged for mokṣa/dharma in Indian texts"* with **Baxter’s Western "license to dominate penguins"**! In the *Mahābhārata*, **higher rational capacity imposes *stricter duty of self-sacrifice and mercy* (`King Śibi`)**, completely flipping anthropocentric exploitation upside-down!',
          primarySource: 'Full DSE 7 Cross-Dialogue: Nelson, Baxter, Taylor, Leopold, Singer, Regan, James (2014), Howard (2018)',
          recallAnchor: '**DSE 7 Synthesis:** Jain/Vedic ecology ↔ Taylor/Leopold; Śibi’s *dharma-saṅkaṭa* flips `"human superiority"` from *license to exploit* into *stricter duty of compassion & restraint*.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'George A. James’s Analysis of the Sacred-vs.-Polluted Paradox in India',
          proponent: 'George A. James (2014)',
          sourceWork: '"Environment and Environmental Philosophy in India," pp. 3–24',
          premises: [
            'P1 (Indigenous Ecological Depth): Indian traditions abound with ecological wisdom—Vedic *Bhūmi-Sūkta* (*Ṛta*), Jain universal *ahiṃsā*, Buddhist *pratītyasamutpāda*, and Gandhian anti-greed restraint (*aparigraha* / Chipko).',
            'P2 (Empirical Pollution Crisis): Simultaneously, venerated sacred landscapes like the Gaṅgā and Yamunā suffer severe modern industrial and sewage degradation despite intense devotional worship.',
            'P3 (Dualistic Misreading & Material Disconnect): When popular religion treats river goddesses purely through transcendent **ritual purity** ("divine grace remains untouched by physical sewage") or extreme world-negating *māyā* (*Lance Nelson’s critique*), reverence detaches from material conservation.',
          ],
          bridgeRule:
            'Spiritual reverence translates into ecological rescue only when coupled with world-affirming stewardship (`Viśiṣṭādvaita`, embodied *Bhakti*, Gandhian activism) rather than escapist ritualism.',
          conclusion:
            'Therefore, Indian environmental philosophy must neither reject indigenous traditions nor romanticize texts uncritically, but activate embodied immanent concepts (`Bhūmi`, *ahiṃsā*, *aparigraha*) alongside material ecological justice.',
          classicObjection:
            'Skeptics argue ancient pre-industrial sacred groves and Vedic verses cannot answer modern industrial toxic pollution and global carbon crises.',
          counterReply:
            'James answers via Chipko and contemporary Yamunā movements that living indigenous moral metaphors (*"tree as living kin," "Earth’s limit against greed"*) mobilize communities far more powerfully than imported technocratic abstractions alone.',
          simpleSummaryHi:
            'George A. James दिखाते हैं कि भारत में *Bhūmi-Sūkta*, जैन *ahiṃsā* और बौद्ध *pratītyasamutpāda* जैसी गहरी पारिस्थितिक परंपराओं के बावजूद गंगा और यमुना जैसी पवित्र नदियां भारी प्रदूषित हैं, क्योंकि कई बार **ritual purity** और संसार को *māyā* मानने की सोच ने भौतिक सफाई से दूरी बना ली है। कुछ संदेहवादी कहते हैं कि प्राचीन मंत्र आधुनिक औद्योगिक जहर का इलाज नहीं कर सकते, पर James *Chipko* और यमुना आंदोलनों के जरिए दिखाते हैं कि स्वदेशी नैतिक प्रतीक आज भी सक्रिय पर्यावरण सुधार को ताकत देते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Veena Howard’s Moral Analysis of the Hawk and Dove Predicament',
          proponent: 'Veena R. Howard (2018)',
          sourceWork: '"Lessons from ‘The Hawk and the Dove’," Sophia 57(1): 119–131',
          premises: [
            'P1 (Competing Valid Dharmas): The refugee Dove invokes King Śibi’s non-negotiable ethical duty to protect terrified dependents (*śaraṇāgata-rakṣā*), while the Hawk invokes equally valid ecological survival necessity (*svadharma* feeding hungry chicks).',
            'P2 (Moral Impasse / Dharma-Saṅkaṭa): Either choosing to surrender the Dove or letting the Hawk’s chicks starve violates innocent life; quantitative utilitarian ranking ("which bird counts slightly more?") fails to respect each creature’s sacred claim.',
            'P3 (Self-Sacrifice Alternative): Śibi resolves the deadlock without violating either bird by placing his own flesh—and finally his whole body—onto the scale.',
          ],
          bridgeRule:
            'Where genuine interspecies moral claims collide irreducibly, authentic *dharma* demands voluntary human self-limitation and radical compassion rather than sacrificing the vulnerable.',
          conclusion:
            'Therefore, the *Mahābhārata* establishes non-human animals as worthy ethical subjects (`never mere background objects`) and locates highest human nobility in compassionate self-restraint.',
          classicObjection:
            'Pragmatic ethicists object that self-dismemberment is impossible as a general rule (`predators must hunt prey continuously in wild ecosystems`).',
          counterReply:
            'Howard clarifies that epic hyperbole functions **not as literal ecological policing of wild birds**, but as a moral mirror shaming human arrogance by proving small non-human lives outweigh casual human privilege.',
          simpleSummaryHi:
            'Veena Howard *महाभारत* के **Hawk and Dove** (राजा शिबि) प्रसंग का विश्लेषण करके दिखाती हैं कि यहाँ एक तरफ शरण में आए कबूतर की रक्षा (*śaraṇāgata-rakṣā*) का धर्म है और दूसरी तरफ भूखे बाज के बच्चों का जीवन-धर्म (*svadharma*)—यह **dharma-saṅkaṭa** तब सुलझता है जब शिबि किसी पक्षी की बलि देने के बजाय खुद अपना मांस तराजू पर रखते हैं। व्यावहारिक आलोचक कहते हैं कि हर शिकारी को रोकने के लिए आत्म-बलिदान संभव नहीं है, पर Howard स्पष्ट करती हैं कि यह कथा जंगली पक्षियों के नियम बनाने के लिए नहीं बल्कि इंसानी अहंकार को चुनौती देने और करुणा का आदर्श दिखाने के लिए है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Ṛta & Bhūmi-Sūkta',
          transliteration: 'Ṛta / Pṛthivī-Sūkta',
          tradition: 'Vedic Indian Philosophy (James 2014)',
          literalMeaning: 'Cosmic moral-natural order and Earth-hymn (*Atharvaveda XII.1*).',
          technicalMeaning: '*Ṛta* binds natural seasons, sacrifice, and human ethics into one harmonic cosmos; *Bhūmi-Sūkta* reveres Earth as sacred nurturing Mother requiring sustainable non-injurious digging/harvest.',
          simpleMeaningHi:
            '**Ṛta** ऋतुओं, यज्ञ और मानव नैतिकता को एक ब्रह्मांडीय व्यवस्था में जोड़ता है, जबकि **Bhūmi-Sūkta** पृथ्वी को पोषण देने वाली पवित्र माँ मानकर बिना नुकसान पहुँचाए सीमित उपयोग की सीख देता है। यह प्रकृति को जड़ और शोषण के लायक मानने वाली **Cartesian Inert Matter** की सोच के उलट है।',
          contrastTerm: 'Cartesian Inert Exploitable Matter',
          sourceAnchor: 'George A. James (2014), pp. 4–8',
        },
        {
          term: 'Pratītyasamutpāda (Dependent Co-Arising)',
          transliteration: 'Pratītyasamutpāda',
          tradition: 'Buddhist Philosophy (James 2014)',
          literalMeaning: 'Interdependent arising of all phenomena.',
          technicalMeaning: 'Doctrine denying isolated self-existent essences (*svabhāva*); every human, tree, river, and insect exists solely within mutually sustaining ecological and causal relationships.',
          simpleMeaningHi:
            'यह बौद्ध सिद्धांत मानता है कि किसी भी चीज का अलग और स्वतंत्र अस्तित्व (*svabhāva*) नहीं है; हर इंसान, पेड़, नदी और कीड़ा आपसी कारण-संबंधों और पर्यावरण के सहारे ही अस्तित्व में है। यह अलग-थलग **Atomistic Anthropocentric Individualism** के खिलाफ है।',
          contrastTerm: 'Atomistic Anthropocentric Individualism',
          sourceAnchor: 'George A. James (2014), pp. 8–12',
        },
        {
          term: 'Dharma-Saṅkaṭa & Śaraṇāgata-Rakṣā',
          transliteration: 'Dharma-Saṅkaṭa / Śaraṇāgata-Rakṣā',
          tradition: 'Mahābhārata Narrative Ethics (Howard 2018)',
          literalMeaning: 'Crisis of conflicting moral duties; duty to protect refugees.',
          technicalMeaning: 'The tragic ethical impasse (`King Śibi`) where protecting a fleeing dove (*śaraṇāgata-rakṣā*) directly conflicts with the pursuing hawk’s survival *svadharma*, resolved through self-sacrifice.',
          simpleMeaningHi:
            'राजा शिबि की वह कठिन नैतिक स्थिति जहाँ शरण में आए कबूतर को बचाने का कर्तव्य (*śaraṇāgata-rakṣā*) और पीछा करते बाज के जीवन-निर्वाह (*svadharma*) का कर्तव्य आपस में टकराते हैं, जिसका हल वे आत्म-बलिदान से निकालते हैं। यह किसी आसान **Single-Rule Utilitarian Trade-Off** से अलग है।',
          contrastTerm: 'Single-Rule Utilitarian Trade-Off',
          sourceAnchor: 'Veena R. Howard (2018), Sophia 57(1): 119–131',
        },
        {
          term: 'Aparigraha (Gandhian Ecological Restraint)',
          transliteration: 'Aparigraha',
          tradition: 'Jain & Gandhian Environmentalism (James 2014)',
          literalMeaning: 'Non-possessiveness / non-hoarding.',
          technicalMeaning: 'Voluntary self-limitation of material consumption (`"need, not greed"`) serving as an ethical antidote to modern consumer-driven planetary exhaustion.',
          simpleMeaningHi:
            'गांधीवादी सोच के अनुसार जरूरत से ज्यादा जमा न करना और अपनी भौतिक खपत पर स्वेच्छा से रोक लगाना (’need, not greed’), जो आज के उपभोक्तावादी पर्यावरणीय संकट का नैतिक जवाब है। यह असीमित इच्छाएं पूरी करने (**Unlimited Consumer Preference Satisfaction**) के उलट है।',
          contrastTerm: 'Unlimited Consumer Preference Satisfaction',
          sourceAnchor: 'George A. James (2014), pp. 18–22',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // --- UNIT 1 (Targets: 0, 1, 2, 3, 0) ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Nelson (2004): Intrinsic Value vs. Instrumental Value',
        sourceAnchor: 'Michael P. Nelson (2004), Encyclopedia of World Environmental History 1: 445–449',
        stem: 'According to **Michael P. Nelson (2004)**, what separates **non-anthropocentric environmental ethics** from even an enlightened **anthropocentrist** conservationist?',
        stemHi: '**Michael P. Nelson (2004)** के अनुसार, **non-anthropocentric environmental ethics** को एक समझदार **anthropocentrist** संरक्षणवादी से कौन-सी बात अलग करती है?',
        options: [
          'Non-anthropocentrists ascribe direct **intrinsic value** to non-human entities (`value independent of human utility`), whereas anthropocentrists value nature exclusively for direct or indirect human welfare.',
          'Non-anthropocentrists forbid humans from drinking clean river water under any circumstances.',
          'Anthropocentrists insist industrial factories must deliberately wipe out all national parks immediately.',
          'There is zero theoretical difference—every environmentalist believes plants and stones feel human emotions identically.',
        ],
        optionsHi: [
          'Non-anthropocentrists मानवेतर जीवों और प्रकृति को सीधा **intrinsic value** (इंसानी उपयोग से स्वतंत्र मूल्य) देते हैं, जबकि anthropocentrists प्रकृति को केवल सीधे या परोक्ष इंसानी कल्याण के लिए कीमती मानते हैं।',
          'Non-anthropocentrists किसी भी परिस्थिति में इंसानों के साफ नदी का पानी पीने पर रोक लगाते हैं।',
          'Anthropocentrists जोर देते हैं कि कारखानों को तुरंत सभी राष्ट्रीय उद्यानों को नष्ट कर देना चाहिए।',
          'दोनों में कोई सैद्धांतिक फर्क नहीं है—हर पर्यावरणविद् मानता है कि पौधे और पत्थर इंसानों की तरह ही भावनाएं महसूस करते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Nelson (`pp. 445–448`) centers environmental ethics squarely on **axiological standing**: **Anthropocentrism** (`even farsighted prudential conservation`) assigns value strictly via *human interests*; **Non-anthropocentrism** grants direct **intrinsic moral worth** to non-human organisms or ecosystems themselves.',
        teachingTakeaway:
          '**Anthropocentrism vs. Non-Anthropocentrism:** Dividing line = whether nature holds **intrinsic worth** beyond human benefit!',
        explanationHi:
          'Nelson (pp. 445–448) सारा विभाजन मूल्य के आधार पर करते हैं: **Anthropocentrism** (चाहे भविष्य के लिए ही क्यों न हो) केवल इंसानी हितों से मूल्य तय करता है, जबकि **Non-anthropocentrism** प्रकृति को अपने आप में **intrinsic worth** देता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Survival Caricature',
            whyTempting:
              'Mistakes intrinsic respect for anti-human asceticism.',
            refutation:
              'Non-anthropocentrists recognize vital human survival needs while demanding justified ethical restraint.',
          },
          2: {
            trapName: 'Cartoon Villain Trap',
            whyTempting:
              'Assumes anthropocentrists hate parks.',
            refutation:
              'Weak/prudential anthropocentrists actively conserve national parks for **human aesthetics, health, and future children**!',
          },
          3: {
            trapName: 'Conflation Error',
            whyTempting:
              'Ignores foundational value-theory split.',
            refutation:
              'Non-anthropocentrists rarely claim rocks feel human pain (`e.g., Leopold values systemic ecosystems; Taylor values biological teleology`).',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'William F. Baxter (1994): "Optimal Pollution"',
        sourceAnchor: 'William F. Baxter (1994), "People or Penguins: The Case for Optimal Pollution"',
        stem: 'Why does **William F. Baxter (1994)** reject the goal of **"zero pollution"** in *People or Penguins*?',
        stemHi: '**William F. Baxter (1994)** *People or Penguins* में **"zero pollution"** के लक्ष्य को क्यों खारिज करते हैं?',
        options: [
          'Because Baxter believes penguins actually enjoy swimming inside toxic oil spills.',
          'Because moral value belongs solely to humans (`"people, not penguins"`), and driving pollution literally to zero imposes extreme economic opportunity costs outstripping marginal human welfare gains.',
          'Because Baxter rejects economics altogether in favor of Jain non-violence (*ahiṃsā*).',
          'Because physical technology cannot filter any industrial waste whatsoever.',
        ],
        optionsHi: [
          'क्योंकि Baxter मानते हैं कि पेंगुइन को सचमुच जहरीले तेल के रिसाव में तैरने में मजा आता है।',
          'क्योंकि नैतिक मूल्य केवल इंसानों के पास है (’people, not penguins’), और प्रदूषण को बिल्कुल शून्य पर लाने में आने वाली भारी आर्थिक लागत इंसानी कल्याण के मामूली फायदे से बहुत ज्यादा हो जाती है।',
          'क्योंकि Baxter जैन अहिंसा के पक्ष में अर्थशास्त्र को पूरी तरह खारिज करते हैं।',
          'क्योंकि भौतिक तकनीक किसी भी औद्योगिक कचरे को छान ही नहीं सकती।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Baxter pairs **unapologetic strong anthropocentrism** (*"my criteria are oriented to people, not penguins"*) with **marginal cost–benefit economics**: once marginal abatement cost (`healthcare, housing, living standards sacrificed`) exceeds marginal human benefit from cleaner water/air, society reaches an **optimal nonzero level of pollution**.',
        teachingTakeaway:
          '**Baxter’s Formula:** `Human-Only Value + Scarcity / Marginal Cost–Benefit` ⇒ **Optimal Pollution (`MB = MC`)**, NOT zero!',
        explanationHi:
          'Baxter साफ तौर पर **strong anthropocentrism** और **marginal cost–benefit** तर्क को जोड़ते हैं: जब आखिरी थोड़ा-सा प्रदूषण हटाने की कीमत (अस्पताल, घर, जीवन स्तर का नुकसान) उससे मिलने वाले फायदे से बढ़ जाए, तो **optimal pollution (MB = MC)** ही सही है, शून्य नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurd Invention',
            whyTempting:
              'Mocking exaggeration.',
            refutation:
              'Baxter recognizes pollution harms penguins; he simply denies penguin welfare holds independent moral status!',
          },
          2: {
            trapName: 'Tradition Inversion',
            whyTempting:
              'Reverses Baxter into an Indian ascetic.',
            refutation:
              'Baxter is a rigorous welfare economist rejecting non-human intrinsic rights completely.',
          },
          3: {
            trapName: 'Technical Confusion',
            whyTempting:
              'Confuses cost trade-off with physical impossibility.',
            refutation:
              'Zero emission *often exists technologically* at extreme expense—Baxter calls it **economically irrational**, not physically impossible.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Strong vs. Weak Anthropocentrism & The Last-Man Test',
        sourceAnchor: 'Nelson (2004); Baxter (1994)',
        stem: 'How does the **"Last Man" thought experiment** (`where the sole dying human willfully incinerates all remaining redwoods, oceans, and whales moments before dying peacefully`) challenge **William Baxter’s** anthropocentrism?',
        stemHi: '**"Last Man" thought experiment** (जहाँ पृथ्वी का आखिरी मरता हुआ इंसान शांत मौत से ठीक पहले बचे हुए सारे जंगल, समुद्र और व्हेल जला दे) **William Baxter** के anthropocentrism को कैसे चुनौती देता है?',
        options: [
          'It proves trees will physically grow rockets and colonize Mars after humans vanish.',
          'It demonstrates that industrial corporations always overestimate economic profits.',
          'Since zero present or future humans can ever be harmed by this destruction, our strong intuitive condemnation suggests **nature holds non-instrumental intrinsic worth** independent of human observers.',
          'It shows only that Baxter opposes taxation on factory waste.',
        ],
        optionsHi: [
          'यह साबित करता है कि इंसानों के गायब होने के बाद पेड़ खुद रॉकेट बनाकर मंगल ग्रह पर बस जाएंगे।',
          'यह दिखाता है कि औद्योगिक कंपनियां हमेशा आर्थिक मुनाफे को बढ़ा-चढ़ाकर आंकती हैं।',
          'चूंकि इस विनाश से किसी भी वर्तमान या भविष्य के इंसान को नुकसान नहीं पहुँच सकता, फिर भी हमारी गहरी नैतिक समझ इसे गलत मानती है—जो दिखाता है कि **प्रकृति में इंसानी उपयोग से परे non-instrumental intrinsic worth है**।',
          'यह केवल इतना दिखाता है कि Baxter कारखाने के कचरे पर टैक्स के खिलाफ हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'By stipulating **zero human injury** (`last person dies immediately afterwards, leaving zero future people or lost revenue`), any genuine moral outrage against wanton destruction breaks clean outside **both strong and weak anthropocentric boundaries**—pointing directly toward **intrinsic natural worth**.',
        teachingTakeaway:
          '**Last-Man Test:** `Zero human harm yet morally atrocious` ⇒ **Anthropocentrism misses real non-human worth!**',
        explanationHi:
          'इस प्रयोग में किसी भी इंसान (मौजूदा या भविष्य के) को रत्ती भर नुकसान नहीं होता, फिर भी जानबूझकर प्रकृति को मिटाना हमें घोर अनैतिक लगता है। यही बात strong और weak दोनों तरह के anthropocentrism की कमी को सामने लाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Sci-Fi Distractor',
            whyTempting:
              'Random fantasy.',
            refutation:
              'Zero textual relation to axiological ethics.',
          },
          1: {
            trapName: 'Corporate Economics Drift',
            whyTempting:
              'Talks about profit errors instead of intrinsic value.',
            refutation:
              'Even *if* zero profits exist (`nobody remains to buy lumber!`), the Last Man’s act still strikes morality as wrong.',
          },
          3: {
            trapName: 'Factual Baxter Error',
            whyTempting:
              'Misstates Baxter’s policy stance.',
            refutation:
              'Baxter *actually favors* pollution charges/taxes when pollution hurts humans!',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Foundations: Nelson (2004) & Baxter (1994)',
        sourceAnchor: 'Nelson (2004); Baxter (1994)',
        stem: 'Consider three claims regarding **Unit 1 (*Introduction to Environmental Ethics*)**:\n(I) **Rachel Carson’s *Silent Spring* (1962)** and **Lynn White Jr.’s (1967)** essay critiquing anthropocentric dominionism helped ignite modern academic environmental ethics (`Nelson 2004`).\n(II) **William Baxter (1994)** endorses polluting rivers freely even when pollution causes severe human asthma and collapses drinking-water supplies.\n(III) **Weak / Prudential Anthropocentrism** defends ecological preservation primarily on long-term human aesthetic, scientific, and intergenerational welfare grounds.\nWhich statements are accurate?',
        stemHi: '**Unit 1 (*Introduction to Environmental Ethics*)** के बारे में इन तीन कथनों पर विचार करें:\n(I) **Rachel Carson की *Silent Spring* (1962)** और **Lynn White Jr. (1967)** के निबंध ने आधुनिक शैक्षणिक environmental ethics को शुरू करने में मदद की (`Nelson 2004`)।\n(II) **William Baxter (1994)** नदियों को बेरोकटोक प्रदूषित करने का समर्थन करते हैं, भले ही उससे इंसानों को गंभीर अस्थमा हो जाए और पीने का पानी खत्म हो जाए।\n(III) **Weak / Prudential Anthropocentrism** मुख्य रूप से दीर्घकालिक मानवीय सौंदर्य, विज्ञान और भविष्य की पीढ़ियों के कल्याण के आधार पर पर्यावरण संरक्षण का समर्थन करता है।\nइनमें से कौन-से कथन सटीक हैं?',
        options: [
          '(I) only',
          '(II) only',
          '(I), (II), and (III)',
          '(I) and (III) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II)',
          '(I), (II), और (III)',
          'केवल (I) और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (III) are cleanly verified in **Nelson (2004)** and basic Unit 1 distinctions. (II) is false: **Baxter** vigorously demands stopping pollution **whenever human health/welfare costs exceed cleanup costs**—he objects strictly to safeguarding non-human organisms *beyond* human welfare (`people > penguins`).',
        teachingTakeaway:
          '**Baxter Guard:** Baxter *opposes* pollution harming humans (`asthma, dirty water`), yet grounds *all* restraint strictly in human costs/benefits.',
        explanationHi:
          '(I) और (III) Nelson (2004) के आधार पर बिल्कुल सही हैं। कथन (II) गलत है क्योंकि **Baxter** साफ कहते हैं कि जब प्रदूषण इंसानों की सेहत या पानी को नुकसान पहुँचाए (और नुकसान सफाई से बड़ा हो), तो उसे रोकना ही चाहिए—बस उनकी कसौटी केवल इंसानी लागत-फायदा है।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Selection',
            whyTempting:
              'Recognized Carson/White, missed (III).',
            refutation:
              '(III) accurately defines Weak/Prudential Anthropocentrism (`Bryan Norton / John Passmore`).',
          },
          1: {
            trapName: 'Baxter Strawman Trap',
            whyTempting:
              'Assumes every critic of animal rights endorses toxic water.',
            refutation:
              'Baxter insists on halting pollution *up to optimal point `MC=MB`* precisely to maximize human health and welfare!',
          },
          2: {
            trapName: 'Missed Caricature in (II)',
            whyTempting:
              'Overgeneralizes Baxter’s "Optimal Pollution."',
            refutation:
              '(II) gets Baxter’s economic criterion backwards regarding severe human asthma/drinking-water harms.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Baxter vs. Pragmatic Convergence Critique',
        sourceAnchor: 'Nelson (2004); Baxter (1994)',
        stem: '**Assertion (A):** Non-anthropocentrists (`such as Nelson 2004`) warn that relying purely on **anthropocentric cost–benefit reasoning (`Baxter`)** leaves biodiversity permanently vulnerable whenever artificial human substitutes replace natural ecosystem functions.\n**Reason (R):** Under strict anthropocentric instrumentalism, if laboratory pollinators or synthetic recreation completely replicate the human utility once provided by wild bees or rainforests at lower cost, saving the remaining living habitats loses its economic justification.',
        stemHi: '**Assertion (A):** Non-anthropocentrists (जैसे Nelson 2004) चेतावनी देते हैं कि सिर्फ **anthropocentric cost–benefit तर्क (Baxter)** पर निर्भर रहने से जैव-विविधता हमेशा खतरे में रहती है जब भी कृत्रिम मानवीय विकल्प प्रकृति की जगह ले लें।\n**Reason (R):** सख्त anthropocentric उपयोगितावाद के तहत, अगर प्रयोगशाला के परागणक (pollinators) या कृत्रिम मनोरंजन कम खर्च में जंगली मधुमक्खियों या वर्षावनों जैसा ही इंसानी फायदा देने लगें, तो असली प्राकृतिक आवासों को बचाने का आर्थिक तर्क खत्म हो जाता है।',
        options: [
          'Both (A) and (R) are true, and (R) exposes the exact normative vulnerability of purely instrumental valuation.',
          'Both (A) and (R) are true, but (R) is unrelated to (A).',
          '(A) is true, but (R) is false because Baxter attributes eternal sacred intrinsic value to bees.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) केवल उपयोगिता-आधारित मूल्यांकन की सटीक नैतिक कमजोरी को उजागर करता है।',
          '(A) और (R) दोनों सही हैं, लेकिन (R) का (A) से कोई संबंध नहीं है।',
          '(A) सही है, लेकिन (R) गलत है क्योंकि Baxter मधुमक्खियों को अनंत पवित्र intrinsic value देते हैं।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both claims hold cleanly and illustrate the deepest philosophical flaw inside **instrumental convergence**: instrumental reasons (`"we need trees for oxygen/bees for almonds"`) vanish automatically if synthetic engineering ever supplies cheaper substitutes—leaving **intrinsic value** as nature’s only durable principled shield!',
        teachingTakeaway:
          '**Substitute Vulnerability:** Pure **instrumental conservation** collapses the moment artificial tech mimics wild utility more cheaply!',
        explanationHi:
          'दोनों कथन सही हैं और यह **instrumental valuation** की सबसे बड़ी कमजोरी दिखाते हैं: अगर हम प्रकृति को सिर्फ इसलिए बचाते हैं कि वह हमें ऑक्सीजन या परागण देती है, तो जिस दिन तकनीक सस्ता विकल्प दे देगी, उस दिन प्रकृति को बचाने की वजह खत्म हो जाएगी।',
        distractorAnalysis: {
          1: {
            trapName: 'Causal Disconnect Error',
            whyTempting:
              'Failed to read entailment.',
            refutation:
              '(R) directly explains *why* artificial substitutes threaten purely instrumental preservation in (A)!',
          },
          2: {
            trapName: 'Total Factual Inversion',
            whyTempting:
              'Inverts Baxter completely.',
            refutation:
              'Baxter explicitly *denies* inherent rights to non-human species.',
          },
          3: {
            trapName: 'Blanket Rejection',
            whyTempting:
              'Disregards core Unit 1 dialectic.',
            refutation:
              'Standard analytical critique of strong/prudential anthropocentrism.',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Paul Taylor (1981): "Teleological Center of Life"',
        sourceAnchor: 'Paul W. Taylor (1981), Environmental Ethics 3: 197–218',
        stem: 'What does **Paul W. Taylor (1981)** mean by calling a non-sentient plant or insect a **"teleological center of life"**?',
        stemHi: '**Paul W. Taylor (1981)** एक बिना चेतना वाले पौधे या कीड़े को **"teleological center of life"** कहकर क्या मतलब निकालते हैं?',
        options: [
          'That trees consciously debate moral philosophy and sign legal petitions.',
          'That every individual living organism is a unified biological system directed naturally toward preserving its own survival, flourishing, and reproduction—possessing a "good of its own" even without conscious feelings.',
          'That rivers, glaciers, and empty quartz rocks reproduce biologically just like mammals.',
          'That human beings sit strictly above plants and animals at the apex of biological creation.',
        ],
        optionsHi: [
          'कि पेड़ सचेत रूप से नैतिक दर्शन पर बहस करते हैं और कानूनी याचिकाओं पर हस्ताक्षर करते हैं।',
          'कि हर एक जीवित प्राणी एक एकीकृत जैविक प्रणाली है जो प्राकृतिक रूप से अपने जीवन, विकास और प्रजनन को बनाए रखने की दिशा में काम करती है—यानी बिना सचेत भावनाओं के भी उसकी ’अपनी एक भलाई’ (good of its own) होती है।',
          'कि नदियाँ, ग्लेशियर और खाली क्वार्ट्ज चट्टानें भी स्तनधारियों की तरह जैविक प्रजनन करती हैं।',
          'कि इंसान जैविक सृष्टि के शिखर पर पौधों और जानवरों से बिल्कुल ऊपर बैठते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Taylor (`1981, pp. 206–210`) decouples moral worth cleanly from conscious pain/language (`unlike Singer/Regan`): biological goal-directed activity (`roots seeking water, healing tissue, resisting drought`) shows every living organism possesses **its own objective good (`teleological center of life`)**, grounding **biocentric respect for nature**!',
        teachingTakeaway:
          '**Taylor’s Criterion:** Not `"can it feel pain?"` or `"can it think?"`, but **`is it a living biological teleological center of life?`** (`includes trees, omits rocks!`).',
        explanationHi:
          'Taylor (pp. 206–210) नैतिक मूल्य को दर्द या भाषा से अलग करते हैं: जड़ों का पानी ढूंढना या सूखे से लड़ना दिखाता है कि हर जीवित प्राणी का अपना जैविक लक्ष्य और भलाई है—इसलिए पेड़ इसमें शामिल हैं, पर चट्टानें नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Anthropomorphic Strawman',
            whyTempting:
              'Reads "teleological" as human deliberate rational debate.',
            refutation:
              'Taylor explicitly distinguishes **biological goal-directedness** from conscious human intention!',
          },
          2: {
            trapName: 'Abiotic Conflation (Leopold Leak)',
            whyTempting:
              'Sneaks Leopold’s rocks/rivers into Taylor.',
            refutation:
              'Taylor restricts *teleological centers* strictly to **living biological organisms**, excluding inert rocks or water!',
          },
          3: {
            trapName: 'Human Superiority Inversion',
            whyTempting:
              'Reasserts human dominance.',
            refutation:
              'Taylor’s 4th tenet of the Biocentric Outlook explicitly **rejects human superiority**!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Aldo Leopold (1966): Criterion of the Land Ethic',
        sourceAnchor: 'Aldo Leopold (1966), A Sand County Almanac, p. 240',
        stem: 'Which famous holistic maxim serves as **Aldo Leopold’s** central normative rule in *"The Land Ethic"* (*A Sand County Almanac*)?',
        stemHi: '*"The Land Ethic"* (*A Sand County Almanac*) में **Aldo Leopold** का मुख्य मानक नियम (holistic maxim) कौन-सा है?',
        options: [
          '"Act only to maximize net pain-free consumer enjoyment across human economies."',
          '"Every isolated individual mosquito holds an inviolable moral right over whole watersheds."',
          '"A thing is right when it tends to preserve the **integrity, stability, and beauty of the biotic community**. It is wrong when it tends otherwise."',
          '"Leave every living animal strictly unculled regardless of habitat collapse."',
        ],
        optionsHi: [
          '"केवल मानव अर्थव्यवस्थाओं में दर्द-रहित उपभोक्ता आनंद को अधिकतम करने के लिए कार्य करें।"',
          '"हर एक मच्छर के पास पूरे जलग्रहण क्षेत्र (watersheds) से ऊपर एक अटूट नैतिक अधिकार है।"',
          '"कोई चीज तब सही है जब वह **biotic community की integrity, stability, और beauty** को बचाए रखने की प्रवृत्ति रखती है। जब वह इसके उलट जाती है तो गलत है।"',
          '"आवास के ढहने की परवाह किए बिना हर जीवित जानवर को बिल्कुल अछूता छोड़ दें।"',
        ],
        correctIndex: 2,
        correctExplanation:
          'Leopold’s canonical sentence (`A Sand County Almanac`, pp. 224–225 / 1966 p. 240) defines **Ecocentric Holism**: moral rightness shifts away from isolated individuals or monetary property toward systemic preservation of the **integrity, stability, and beauty of the entire biotic community** (`soils, waters, plants, animals`).',
        teachingTakeaway:
          '**Leopold’s Golden Rule:** Right = preserves **integrity, stability, & beauty of the biotic community** (`whole system > individual parts`).',
        explanationHi:
          'यही Leopold का प्रसिद्ध सूत्र है (1966, p. 240) जो **Ecocentric Holism** की नींव रखता है: सही-गलत की कसौटी किसी अकेले जीव या पैसे के बजाय पूरे **biotic community** की अखंडता, स्थिरता और सुंदरता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Baxter Confusion',
            whyTempting:
              'Echoes economic utility.',
            refutation:
              'That describes **William Baxter’s** economic anthropocentrism—the exact *"Abrahamic commodity"* view Leopold destroys!',
          },
          1: {
            trapName: 'Extreme Individualist Flip',
            whyTempting:
              'Inverts holism into absolute individualism.',
            refutation:
              'Leopold prioritizes the **biotic community/pyramid**, NOT absolute individual sovereignty.',
          },
          3: {
            trapName: 'Anti-Conservation Misreading',
            whyTempting:
              'Confuses forester Leopold with strict abolitionists.',
            refutation:
              'Leopold actively supported **regulated deer/predator ecological management** whenever overpopulation destroys soils and flora!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Taylor vs. Leopold: Abiotic Nature & Moral Unit',
        sourceAnchor: 'Paul Taylor (1981); Aldo Leopold (1966)',
        stem: 'Which comparison draws the **exact philosophical boundary** dividing **Paul Taylor (1981)** from **Aldo Leopold (1966)**?',
        stemHi: 'कौन-सी तुलना **Paul Taylor (1981)** और **Aldo Leopold (1966)** के बीच की **सटीक दार्शनिक सीमा** खींचती है?',
        options: [
          'Taylor endorses human superiority (`"people over penguins"`), whereas Leopold endorses market economics.',
          'Taylor focuses purely on whole geological landscapes (`soils/rivers`), whereas Leopold considers only mammals.',
          'Both thinkers embrace identical holistic criteria prioritizing whole ecosystems over every individual organism.',
          'Taylor defends **Biocentric Individualism** (`each living organism as teleological center, excluding abiotic rocks/rivers`), whereas Leopold defends **Ecocentric Holism** (`moral priority on integrated biotic communities including soils and waters`).',
        ],
        optionsHi: [
          'Taylor मानवीय श्रेष्ठता (’people over penguins’) का समर्थन करते हैं, जबकि Leopold बाजार अर्थशास्त्र का।',
          'Taylor केवल पूरे भूवैज्ञानिक परिदृश्यों (मिट्टी/नदियों) पर ध्यान देते हैं, जबकि Leopold केवल स्तनधारियों पर विचार करते हैं।',
          'दोनों विचारक एक ही समग्र (holistic) कसौटी अपनाते हैं जो हर व्यक्तिगत जीव से ऊपर पूरे ecosystems को रखती है।',
          'Taylor **Biocentric Individualism** (हर जीवित प्राणी को teleological center मानते हुए, निर्जीव चट्टानों/नदियों को बाहर रखकर) का समर्थन करते हैं, जबकि Leopold **Ecocentric Holism** (जिसमें मिट्टी और पानी सहित पूरी biotic community को नैतिक प्राथमिकता मिलती है) का बचाव करते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'This crisp split sits at the heart of Unit 2: **Taylor** = **Biocentric Individualist** (`morality centers on *individual living organisms*, excluding inanimate soils/water and resisting sacrificing individuals merely for abstract wholes`); **Leopold** = **Ecocentric Holist** (`morality centers on the *integrated land community*, explicitly including abiotic soils/waters alongside flora and fauna`).',
        teachingTakeaway:
          '**Clean Split:** **Taylor** = *Individual Living Organisms* (no abiotic soils); **Leopold** = *Holistic Land Community* (includes soils & waters!).',
        explanationHi:
          'Unit 2 का यही साफ विभाजन है: **Taylor** व्यक्तिवादी (individualist) हैं जो सिर्फ जीवित प्राणियों पर ध्यान देते हैं (निर्जीव मिट्टी-पानी को छोड़कर), जबकि **Leopold** समग्रतावादी (holist) हैं जो मिट्टी और पानी सहित पूरे समुदाय को केंद्र में रखते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Total Misattribution',
            whyTempting:
              'Puts Baxter inside Taylor/Leopold.',
            refutation:
              'Both Taylor and Leopold fiercely reject human dominance and narrow economics!',
          },
          1: {
            trapName: 'Exact Reversal',
            whyTempting:
              'Swapped names cleanly.',
            refutation:
              '**Leopold** explicitly adds **soils and waters** (*The Land*), whereas **Taylor** centers **individual living organisms**!',
          },
          2: {
            trapName: 'Blurring Biocentrism & Holism',
            whyTempting:
              'Treats all green thinkers identically.',
            refutation:
              'Misses the sharp normative clash over *wildlife culling* and *abiotic nature*!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Regan’s "Environmental Fascism" Objection to Leopold',
        sourceAnchor: 'Leopold (1966) vs. Regan (1985)',
        stem: 'Why does animal-rights philosopher **Tom Regan** charge **Aldo Leopold’s holistic Land Ethic** with risking **"environmental fascism"**?',
        stemHi: 'पशु-अधिकार दार्शनिक **Tom Regan** आखिर **Aldo Leopold की holistic Land Ethic** पर **"environmental fascism"** के खतरे का आरोप क्यों लगाते हैं?',
        options: [
          'Because placing ultimate moral priority on **collective ecosystem integrity/stability** threatens to strip innocent individual sentient animals (or even human populations) of inviolable rights whenever culling individuals benefits the "biotic whole."',
          'Because Aldo Leopold opposed banning national parks in North America.',
          'Because Leopold favored industrial coal mining over wilderness preservation.',
          'Because Regan argues all fascist regimes loved protecting wolf populations.',
        ],
        optionsHi: [
          'क्योंकि **सामूहिक ecosystem की अखंडता/स्थिरता** को सबसे ऊपर रखने से खतरा रहता है कि जब भी ’biotic whole’ को फायदा हो, तो मासूम व्यक्तिगत संवेदनशील जानवरों (या इंसानों) के जीने के अधिकार छीन लिए जाएं।',
          'क्योंकि Aldo Leopold ने उत्तरी अमेरिका में राष्ट्रीय उद्यानों पर प्रतिबंध लगाने का विरोध किया था।',
          'क्योंकि Leopold ने जंगल संरक्षण के ऊपर औद्योगिक कोयला खनन को प्राथमिकता दी थी।',
          'क्योंकि Regan का तर्क है कि सभी फासीवादी शासनों को भेड़ियों की आबादी बचाना पसंद था।',
        ],
        correctIndex: 0,
        correctExplanation:
          'In *The Case for Animal Rights* (`echoed across Unit 2–3 debates`), Regan calls radical holistic subordination of individuals to the **"biotic community"** *environmental fascism*: if an individual holds moral status strictly *because* they sustain community balance (`just like individual citizens subordinated to a totalitarian state`), shooting healthy deer—or culling excess human communities—could look holistically "right"!',
        teachingTakeaway:
          '**Holism vs. Individual Rights:** If `System Integrity > Individual Life`, **innocent individuals become disposable** (`Regan’s "environmental fascism" charge`).',
        explanationHi:
          'Regan की चेतावनी साफ है: अगर अकेले जीव का महत्व केवल इस बात से तय हो कि वह पूरे समुदाय के लिए कितना उपयोगी है, तो संतुलन के नाम पर किसी भी बेगुनाह जानवर या इंसान की बलि देना सही ठहराया जा सकता है—जिसे वे *environmental fascism* कहते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Factual Inversion',
            whyTempting:
              'Invented historical claim.',
            refutation:
              'Leopold championed federal wilderness preservation across America.',
          },
          2: {
            trapName: 'Economic Distortion',
            whyTempting:
              'Unrelated to Leopold.',
            refutation:
              'Leopold opposed industrial mining/plunder of wild biotic communities.',
          },
          3: {
            trapName: 'Literal Historical Nonsense',
            whyTempting:
              'Takes "fascism" purely as historical party trivia.',
            refutation:
              'Regan uses **"environmental fascism"** strictly as an analytical structural critique: **subordinating individual rights totally to a collective whole**.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Paul Taylor (1981): Four Tenets & Priority Rules Nuance',
        sourceAnchor: 'Paul W. Taylor (1981), Environmental Ethics 3: 197–218',
        stem: 'Inspect three precise claims about **Paul Taylor’s *Ethics of Respect for Nature***:\n(I) Taylor’s **Biocentric Outlook** asserts that humans are members of Earth’s life-community on equal terms with non-human organisms and rejects claims of **inherent human superiority**.\n(II) Respect for nature generates four moral duties: **Non-maleficence, Non-interference, Fidelity (`no deception/trapping`), and Restitutive Justice**.\n(III) Because every mosquito and human holds equal inherent worth, Taylor strictly forbids swatting a malaria-carrying mosquito or harvesting wheat for basic survival (`zero conflict resolution allowed`).\nWhich claims hold accurately?',
        stemHi: '**Paul Taylor के *Ethics of Respect for Nature*** के बारे में इन तीन सटीक कथनों को जांचें:\n(I) Taylor का **Biocentric Outlook** मानता है कि इंसान गैर-मानव जीवों के साथ बराबरी की शर्तों पर पृथ्वी के जीवन-समुदाय के सदस्य हैं और **inherent human superiority** के दावों को खारिज करता है।\n(II) Respect for nature से चार नैतिक कर्तव्य निकलते हैं: **Non-maleficence, Non-interference, Fidelity (धोखा न देना/जाल में न फंसाना), और Restitutive Justice**।\n(III) चूंकि हर मच्छर और इंसान का मूल्य बराबर है, इसलिए Taylor बुनियादी जीवित रहने के लिए मलेरिया फैलाने वाले मच्छर को मारने या गेहूं काटने पर भी सख्त रोक लगाते हैं (टकराव सुलझाने की कोई छूट नहीं)।\nइनमें से कौन-से कथन सही हैं?',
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
          '(I), (II), और (III)',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) and (II) state Taylor’s core **Biocentric Outlook** and **four duties of Respect for Nature** (`1981`) accurately! (III) is the most common exam trap: Taylor explicitly balances **equal inherent worth** with **priority principles** (`Self-Defense` against lethal harms; `Basic Survival Interests` over non-basic luxury!)—humans don’t have to starve passively!',
        teachingTakeaway:
          '**Taylor Trap Guard:** `Equal inherent worth ≠ Suicide!` Taylor’s **Self-Defense & Basic Needs rules** allow eating/defense while outlawing vanity/luxury destruction!',
        explanationHi:
          '(I) और (II) Taylor के **Biocentric Outlook** और चारों कर्तव्यों को ठीक से बताते हैं। (III) परीक्षा में अक्सर आने वाला जाल है: Taylor साफ तौर पर **Self-Defense और Basic Needs** जैसे priority rules देते हैं ताकि बराबरी का मतलब आत्महत्या न बन जाए।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Selection',
            whyTempting:
              'Captured equality claim, missed the four duties.',
            refutation:
              '(II) lists Taylor’s exact **four normative rules** verbatim (`non-maleficence, non-interference, fidelity, restitutive justice`).',
          },
          2: {
            trapName: 'Suicidal Pacifism Trap',
            whyTempting:
              'Assumes biocentric egalitarianism forbids self-defense or eating crops.',
            refutation:
              'Taylor’s conflict-resolution ethics (`Self-Defense`, `Minimum Wrong`, `Proportionality`) specifically refutes this caricature!',
          },
          3: {
            trapName: 'Missed (III) Exaggeration',
            whyTempting:
              'Overstates absolute biocentric duties.',
            refutation:
              'Duties in Taylor are *prima facie* (`weighed via priority principles`), never absurd suicide mandates!',
          },
        },
      },

      // --- UNIT 3 (Targets: 2, 3, 0, 1, 2) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Peter Singer (2002): "Equal Consideration" vs. Identical Treatment',
        sourceAnchor: 'Peter Singer (2002), "All animals are equal"',
        stem: 'When **Peter Singer** titles his famous essay *"All animals are equal,"* what exact moral thesis is he defending?',
        stemHi: 'जब **Peter Singer** अपने प्रसिद्ध निबंध का शीर्षक *"All animals are equal"* रखते हैं, तो वे ठीक किस नैतिक सिद्धांत का बचाव कर रहे होते हैं?',
        options: [
          'Every animal species possesses identical intelligence, language skills, and political desires.',
          'Dogs and pigs deserve equal legal right to drive cars and vote in parliamentary elections.',
          'All **sentient beings** deserve **equal consideration of their comparable interests** (`e.g., an equal intensity of pain receives equal moral weight`), even though differing biological capacities dictate differing practical treatment.',
          'Only domesticated house pets hold moral importance while wild animals hold zero standing.',
        ],
        optionsHi: [
          'हर पशु प्रजाति में एक जैसी बुद्धि, भाषा कौशल और राजनीतिक इच्छाएं होती हैं।',
          'कुत्तों और सूअरों को कार चलाने और संसदीय चुनावों में वोट देने का बराबर कानूनी अधिकार मिलना चाहिए।',
          'सभी **sentient beings** अपने समान हितों पर **equal consideration** (बराबर विचार, जैसे समान स्तर के दर्द को बराबर नैतिक वजन मिलना) के हकदार हैं, भले ही अलग जैविक क्षमताओं के कारण व्यवहार अलग हो।',
          'केवल पालतू घरेलू जानवरों का ही नैतिक महत्व है जबकि जंगली जानवरों की कोई हैसियत नहीं है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Singer distinguishes **Equal Consideration of Interests** (`prescriptive equality: like pain weighs identically regardless of DNA`) sharply from **Identical Treatment** (`pigs don’t vote; humans aren’t given nests!`). Treating sentience (`"Can they suffer?"`) as the boundary renders **speciesism** indefensible just like racism/sexism.',
        teachingTakeaway:
          '**Singer’s Clarity:** `Equal Consideration of Interests ≠ Identical Treatment` (`pigs suffer pain like us, so don’t torture them—no voting required!`).',
        explanationHi:
          'Singer **Equal Consideration of Interests** और **Identical Treatment** में साफ फर्क करते हैं। सूअरों को वोट की जरूरत नहीं, लेकिन अगर उन्हें इंसान जितना ही दर्द होता है, तो उस दर्द को अनदेखा करना पक्षपात (**speciesism**) है।',
        distractorAnalysis: {
          0: {
            trapName: 'Factual Uniformity Myth',
            whyTempting:
              'Confuses moral equality with empirical sameness.',
            refutation:
              'Even *humans* differ sharply in height, strength, and IQ—moral equality never depended on factual equality!',
          },
          1: {
            trapName: 'Classic Ridicule Strawman',
            whyTempting:
              'Quotes critics’ favorite joke literally.',
            refutation:
              'Singer himself introduces the *"can pigs vote?"* joke only to dismantle it in paragraph two!',
          },
          3: {
            trapName: 'Companion-Animal Chauvinism',
            whyTempting:
              'Arbitrarily limits care to pets.',
            refutation:
              'Singer prioritizes *farmed and lab animals* suffering massive unseen cruelty far beyond pets!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Tom Regan (1985): Rejection of Utilitarianism & Reformism',
        sourceAnchor: 'Tom Regan (1985), In Defense of Animals, pp. 13–26',
        stem: 'Why does **Tom Regan (1985)** reject **Peter Singer’s utilitarianism** as an adequate defense of animals, demanding **"empty cages, not larger cages"**?',
        stemHi: '**Tom Regan (1985)** जानवरों की रक्षा के लिए **Peter Singer के utilitarianism** को अपर्याप्त मानकर क्यों खारिज करते हैं और **"empty cages, not larger cages"** की मांग करते हैं?',
        options: [
          'Because Regan defends factory farming whenever bacon tastes especially pleasant.',
          'Because Regan denies non-human animals feel physical pain at all (`Cartesianism`).',
          'Because Regan argues only adult human **moral agents** hold rights.',
          'Because utilitarianism treats individuals merely as **"receptacles" of pleasure/pain** (`allowing painful exploitation or painless slaughter whenever aggregate utility tips positive`), whereas **subjects-of-a-life** hold inviolable **equal inherent value** barring resource exploitation outright.',
        ],
        optionsHi: [
          'क्योंकि Regan जब भी बेकन खास स्वादिष्ट लगे तब factory farming का बचाव करते हैं।',
          'क्योंकि Regan इस बात से इंकार करते हैं कि मानवेतर जानवर किसी भी तरह का शारीरिक दर्द महसूस करते हैं।',
          'क्योंकि Regan का तर्क है कि केवल वयस्क मानव **moral agents** के पास ही अधिकार होते हैं।',
          'क्योंकि utilitarianism व्यक्तियों को केवल सुख-दुख का बर्तन (**receptacles**) मानता है (जिससे कुल फायदा बढ़ने पर दर्द रहित कत्ल या शोषण संभव रहता है), जबकि **subjects-of-a-life** के पास अटूट **equal inherent value** है जो संसाधन के रूप में इस्तेमाल पर ही रोक लगाता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Regan’s deontological critique hits utilitarianism’s soft underbelly (`pp. 18–25`): **aggregating consequences** cannot secure *individual justice* (`allowing happy animals to be killed painlessly and replaced, or harmed if net collective gains look huge`)! Only **inherent rights** for **subjects-of-a-life** require **total abolition**.',
        teachingTakeaway:
          '**Regan vs. Singer:** Utilitarian **"cups of pleasure"** leave individuals open to trade-off/replacement → **Inherent Value Rights** demand **abolition**!',
        explanationHi:
          'Regan (pp. 18–25) utilitarianism की इस कमजोरी पर चोट करते हैं कि वह कुल सुख का हिसाब लगाते हुए किसी खुश जानवर को भी बिना दर्द के मारकर बदलने की इजाजत दे सकता है; इसके उलट **inherent value** पूरे शोषण को जड़ से खत्म (**abolition**) करने की मांग करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurd Reversal',
            whyTempting:
              'Misreads Regan’s anti-utilitarianism.',
            refutation:
              'Regan is *stricter* than Singer (`forbidding all commercial slaughter even if painless/happy!`).',
          },
          1: {
            trapName: 'Cartesian Drift',
            whyTempting:
              'Confuses Regan with Descartes.',
            refutation:
              'Regan affirms rich emotional, perceptual, and painful inner life in mammals/birds!',
          },
          2: {
            trapName: 'Contractarian Confusion',
            whyTempting:
              'Restates Kant/Rawls.',
            refutation:
              'Regan specifically attacks limiting rights to *moral agents*, proving **moral patients (`animals, infants`)** hold equal inherent value!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Argument from Marginal Cases (`Singer & Regan`)',
        sourceAnchor: 'Singer (2002); Regan (1985)',
        stem: 'How does the **"Argument from Marginal Cases"** (`comparing non-human mammals with human infants or severely cognitively impaired adults`) function in **Singer** and **Regan**?',
        stemHi: '**Singer** और **Regan** दोनों के तर्कों में **"Argument from Marginal Cases"** (जहाँ मानवेतर स्तनधारियों की तुलना मानव शिशुओं या गंभीर रूप से अक्षम वयस्कों से की जाती है) कैसे काम करता है?',
        options: [
          'It proves that any rationalist criterion (`language, algebra, social-contract reasoning`) advanced to justify denying moral equality to pigs/chimps equally strips standing from human infants and profoundly disabled humans—exposing biological **speciesism**.',
          'It argues society ought to exploit severely cognitively disabled humans in medical labs alongside dogs.',
          'It claims animals know how to draft legal constitutions cleanly.',
          'It denies human babies possess any moral protections before age eighteen.',
        ],
        optionsHi: [
          'यह साबित करता है कि सूअरों या चिंपैंजी को नैतिक बराबरी से बाहर करने के लिए जो भी तार्किक कसौटी (भाषा, गणित, सामाजिक अनुबंध) रखी जाती है, वह मानव शिशुओं और गंभीर अक्षम मनुष्यों को भी बाहर कर देती है—जिससे जैविक **speciesism** उजागर होता है।',
          'यह तर्क देता है कि समाज को कुत्तों के साथ-साथ गंभीर अक्षम मनुष्यों पर भी मेडिकल लैब में प्रयोग करने चाहिए।',
          'यह दावा करता है कि जानवर बिना किसी गलती के कानूनी संविधान लिखना जानते हैं।',
          'यह अठारह साल की उम्र से पहले मानव शिशुओं को किसी भी नैतिक सुरक्षा से वंचित करता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both Singer and Regan deploy **species-overlap consistency**: **no cognitive standard** sits cleanly above *all* animals without accidentally casting out vulnerable humans (*moral patients*)! Since we rightly refuse to experiment on orphaned human babies despite lower IQ than an adult chimpanzee, excluding the chimp purely for DNA proves blatant **speciesism**.',
        teachingTakeaway:
          '**Marginal Cases Logic:** Lift **animals up** to consistent dignity alongside **human moral patients (`infants/disabled`)**, dismantling arbitrary IQ barriers!',
        explanationHi:
          'Singer और Regan दिखाते हैं कि ऐसी कोई बुद्धि-आधारित रेखा नहीं है जो सभी इंसानों को अंदर और सभी जानवरों को बाहर रखे। चूंकि हम मानव शिशुओं और अक्षम व्यक्तियों (**moral patients**) को सुरक्षा देते हैं, तो वैसे ही गुणों वाले जानवरों को बाहर रखना सिर्फ **speciesism** है।',
        distractorAnalysis: {
          1: {
            trapName: 'Leveling-Down Distortion',
            whyTempting:
              'Misreads conditional logic backwards.',
            refutation:
              'Neither Singer nor Regan proposes harming disabled humans—they prove *because* we honor moral patients, **we must honor cognitively comparable animals too**!',
          },
          2: {
            trapName: 'Hyperbolic Attribution',
            whyTempting:
              'Overstates animal legal skills.',
            refutation:
              'Neither credits animals with writing laws (`Regan calls them *moral patients*, not moral agents`).',
          },
          3: {
            trapName: 'Inversion of Moral Patients',
            whyTempting:
              'Drops protective intent.',
            refutation:
              'The argument relies squarely on our firm consensus protecting babies and disabled adults!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Regan’s "Subject-of-a-Life" vs. Painless Humane Farming',
        sourceAnchor: 'Tom Regan (1985), In Defense of Animals',
        stem: '**Assertion (A):** Even a small pastoral farm raising happy free-range cows outdoors and slaughtering them instantaneously without a flicker of physical pain remains **categorically immoral** under **Tom Regan’s (1985)** animal rights framework.\n**Reason (R):** For Regan, painless slaughter still commits a fundamental violation by cutting short a **subject-of-a-life’s** future welfare and treating an inherently valuable being solely as a replaceable commercial resource.',
        stemHi: '**Assertion (A):** **Tom Regan (1985)** के पशु-अधिकार ढांचे के तहत, एक छोटा फार्म जो गायों को खुले में खुश रखकर बिना एक पल के भी शारीरिक दर्द के मारता है, वह भी **पूरी तरह अनैतिक** है।\n**Reason (R):** Regan के लिए, दर्द-रहित हत्या भी एक बुनियादी उल्लंघन है क्योंकि यह एक **subject-of-a-life** के भविष्य के कल्याण को काटती है और एक अनमोल जीव को महज बदलने लायक व्यावसायिक संसाधन बनाती है।',
        options: [
          'Both (A) and (R) are true, yet (R) rejects animal rights.',
          'Both (A) and (R) are true, and (R) explains why **abolition** (`not merely humane slaughter`) follows from inherent value.',
          '(A) is false because Regan enthusiastically encourages humane "happy meat."',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, फिर भी (R) पशु अधिकारों को खारिज करता है।',
          '(A) और (R) दोनों सही हैं, और (R) समझाता है कि inherent value से **abolition** (केवल मानवीय कत्ल नहीं) क्यों निकलता है।',
          '(A) गलत है क्योंकि Regan खुशी से मानवीय ’happy meat’ को बढ़ावा देते हैं।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Assertion (A) and Reason (R) pinpoint the precise radical edge of **Tom Regan (1985)**: reducing pain (`humane slaughter / welfarism`) **never makes using an inherently valuable subject-of-a-life as human food morally acceptable**—death itself constitutes a profound deprivation (`harm of death`) destroying a conscious individual’s future!',
        teachingTakeaway:
          '**Why Regan Rejects "Happy Meat":** **Painless killing ≠ Harmless!** Prematurely killing a **subject-of-a-life** violates their inherent right even with zero pain!',
        explanationHi:
          'यही Regan की सबसे तीखी और क्रांतिकारी बात है: दर्द कम कर देना (’humane slaughter’) किसी **subject-of-a-life** को खाने की चीज बनाने को सही नहीं ठहरा सकता, क्योंकि बिना दर्द के भी उसकी जिंदगी और भविष्य छीनना अन्याय है।',
        distractorAnalysis: {
          0: {
            trapName: 'Logical Non-Sequitur',
            whyTempting:
              'Misreads conclusion of (R).',
            refutation:
              '(R) directly grounds the abolitionist conclusion in (A)!',
          },
          2: {
            trapName: 'Welfarist Conflation',
            whyTempting:
              'Mistakes soft utilitarianism for Regan.',
            refutation:
              'Regan rejects *"happy meat"* (`empty cages, NOT happier cages!`) outright.',
          },
          3: {
            trapName: 'Wholesale Rejection',
            whyTempting:
              'Ignores Regan’s abolitionist core.',
            refutation:
              'Verified directly in *"The case for animal rights"* (`1985`).',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Regan’s Lifeboat Exception vs. Equal Inherent Value',
        sourceAnchor: 'Tom Regan (1983/1985), Animal Rights edge cases',
        stem: 'If four humans and one dog occupy a sinking lifeboat that can hold only four survivors (`and one must go overboard`), how does **Tom Regan** justify saving the four humans **without contradicting his doctrine of equal inherent value**?',
        stemHi: 'यदि डूबती हुई लाइफबोट में चार इंसान और एक कुत्ता सवार हैं जो केवल चार ही लोगों को संभाल सकती है (और एक को बाहर फेंकना होगा), तो **Tom Regan** अपने **equal inherent value** के सिद्धांत का खंडन किए बिना चार इंसानों को बचाना कैसे सही ठहराते हैं?',
        options: [
          'By admitting humans actually possess double the inherent worth of dogs whenever storms happen.',
          'By abandoning rights theory altogether and becoming a strict Benthamite utilitarian.',
          'By distinguishing **equal inherent value** (`both humans and dogs hold equal dignity`) from **degree of harm from death**: since human lives generally encompass vastly richer cognitive possibilities and lifelong projects (`greater loss from death`), throwing the dog overboard inflicts the **comparatively lesser harm** in that tragic forced emergency—never justifying routine labs or steaks!',
          'By asserting dogs cannot swim and have zero survival instincts.',
        ],
        optionsHi: [
          'यह मानकर कि जब भी तूफान आता है तो इंसानों का inherent worth कुत्तों से दोगुना हो जाता है।',
          'अधिकार सिद्धांत को पूरी तरह छोड़कर एक सख्त Benthamite utilitarian बनकर।',
          '**equal inherent value** (दोनों की गरिमा बराबर है) और **मृत्यु से होने वाले नुकसान की मात्रा (degree of harm from death)** के बीच फर्क करके: चूंकि मानव जीवन में अधिक जटिल संभावनाएं और योजनाएं होती हैं, इसलिए कुत्ते को बाहर करना उस मजबूर आपातकाल में **तुलनात्मक रूप से कम नुकसान** पहुँचाता है—यह प्रयोगशालाओं या मांस के लिए बिल्कुल छूट नहीं देता!',
          'यह कहकर कि कुत्ते तैर नहीं सकते और उनमें जीने की कोई प्रवृत्ति नहीं होती।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Classic advanced M.A. nuance (`Regan’s famous Lifeboat Reply`)! Notice how carefully Regan preserves **equal inherent value**: saving 4 humans over 1 dog stems **NOT** from claiming humans sit above dogs in intrinsic superiority (`which would reopen lab testing!`), **but** from comparing the **magnitude of harm death inflicts (`loss of rich human opportunities > loss of canine life`)**—and notice even throwing one human over to save five humans follows identical logic cleanly!',
        teachingTakeaway:
          '**Lifeboat Guard (`Regan`):** **Equal Inherent Value** stays intact! Saving humans in extreme *life-for-life* boats tracks **comparative *harm of death***—offering ZERO cover for steaks or lab toxicity!',
        explanationHi:
          'Regan का प्रसिद्ध **Lifeboat Reply** बहुत बारीक है: वे कुत्ते के **inherent value** को कम नहीं आंकते, बल्कि आपातकाल में मृत्यु से होने वाले **harm** (खोई हुई संभावनाओं) की तुलना करते हैं—और साफ चेतावनी देते हैं कि यह तर्क सामान्य शोषण पर लागू नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Superiority Collapse',
            whyTempting:
              'Easier intuition, disastrous flaw.',
            refutation:
              'Granting higher human inherent worth immediately unravels Regan’s entire equality thesis!',
          },
          1: {
            trapName: 'Theory Abandonment Error',
            whyTempting:
              'Mistakes death-harm comparison for pure Benthamite aggregation.',
            refutation:
              'Regan maintains strict **deontological side-constraints** (`non-comparable trivialities NEVER justify harming animals`).',
          },
          3: {
            trapName: 'Absurd Distractor',
            whyTempting:
              'Irrelevant remark.',
            refutation:
              'Lifeboat cases stipulate **guaranteed fatal drowning** for whoever leaves the boat.',
          },
        },
      },

      // --- UNIT 4 (Targets: 3, 0, 1, 2, 3) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'George A. James (2014): Sacred Texts vs. Ecological Crisis in India',
        sourceAnchor: 'George A. James (2014), Environmental Philosophy in Asian Traditions, pp. 3–24',
        stem: 'What central tension in contemporary India does **George A. James (2014)** examine in *"Environment and Environmental Philosophy in India"*?',
        stemHi: '**George A. James (2014)** *"Environment and Environmental Philosophy in India"* में समकालीन भारत के किस मुख्य तनाव का विश्लेषण करते हैं?',
        options: [
          'That classical Sanskrit poetry contains zero verses mentioning earth, water, trees, or non-violence.',
          'That modern environmental pollution vanishes automatically wherever rivers carry religious names.',
          'That Jain and Buddhist thinkers strictly rejected non-violence (`ahiṃsā`) toward plants and animals.',
          'The stark paradox between India’s deep **sacred/philosophical ecological heritage (`Vedic Bhūmi, Jain ahiṃsā, Buddhist interdependence, Gandhian aparigraha`)** and severe real-world contamination (`e.g. polluted sacred rivers like Yamunā/Gaṅgā`), shaped by divorcing **ritual purity (`or world-denying māyā`)** from material ecology.',
        ],
        optionsHi: [
          'कि शास्त्रीय संस्कृत कविता में पृथ्वी, पानी, पेड़ों या अहिंसा का जिक्र करने वाला एक भी श्लोक नहीं है।',
          'कि नदियों को धार्मिक नाम मिलने पर आधुनिक पर्यावरण प्रदूषण अपने आप गायब हो जाता है।',
          'कि जैन और बौद्ध विचारकों ने पौधों और जानवरों के प्रति अहिंसा (*ahiṃsā*) को सख्ती से खारिज कर दिया था।',
          'भारत की गहरी **पवित्र/दार्शनिक पारिस्थितिक विरासत (*Vedic Bhūmi, Jain ahiṃsā, Buddhist interdependence, Gandhian aparigraha*)** और गंभीर वास्तविक प्रदूषण (जैसे यमुना/गंगा का मैला होना) के बीच का तीखा विरोधाभास, जो **ritual purity (या संसार को *māyā* मानने)** को भौतिक पर्यावरण से अलग कर देने से पैदा हुआ है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'James (`pp. 3–24`) refuses both flat romanticism (`"India was always eco-utopia"`) and crude dismissal (`"religion ruined the rivers"`): engaging **Lance Nelson, Vasudha Narayanan, and David Haberman**, he shows how **transcendent ritual purity (`"Ganga Maa cannot truly be defiled"`)** masked industrial/sewage devastation—calling for activating **embodied ecological traditions (`Viśiṣṭādvaita`, *Bhūmi*, *Chipko*, *Gandhian restraint*)**.',
        teachingTakeaway:
          '**James (2014) Paradox:** Rich **Vedic/Jain/Buddhist/Gandhian** wisdom exists alongside polluted sacred rivers because **ritual purity** often disconnects from **material hygiene**!',
        explanationHi:
          'James (pp. 3–24) न तो अंधी तारीफ करते हैं और न ही परंपरा को पूरी तरह खारिज करते हैं; वे दिखाते हैं कि जब **ritual purity** को नदी की भौतिक सफाई से अलग कर दिया जाता है, तो पवित्र मानी जाने वाली नदियां भी गंदगी से भर जाती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Historical Erasure',
            whyTempting:
              'Assumes silence in Sanskrit.',
            refutation:
              '*Atharvaveda XII.1 (Bhūmi-Sūkta)* celebrates Earth passionately (`pp. 4–6`)!',
          },
          1: {
            trapName: 'Naive Romanticism',
            whyTempting:
              'Confuses reverence with actual physical cleanliness.',
            refutation:
              'Yamunā and Gaṅgā crisis directly proves sacred devotion alone hasn’t stopped sewage/industrial toxicity!',
          },
          2: {
            trapName: 'Factual Inversion',
            whyTempting:
              'Flips Jain/Buddhist foundations upside-down.',
            refutation:
              'Jainism (`ekendriya` care) and Buddhism (`pratītyasamutpāda`) stand among the most thorough **ahiṃsā** philosophies globally!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Veena R. Howard (2018): The Hawk and the Dove (`King Śibi`)',
        sourceAnchor: 'Veena R. Howard (2018), Sophia 57(1): 119–131',
        stem: 'In **Veena R. Howard’s (2018)** reading of the *Mahābhārata’s* **"Hawk and Dove"** parable (`King Śibi`), what makes the conflict a profound ***dharma-saṅkaṭa*** (`ethical predicament`) rather than a simple battle between "good" and "evil"?',
        stemHi: '**Veena R. Howard (2018)** के *महाभारत* की **"Hawk and Dove"** कथा (राजा शिबि) के विश्लेषण में, क्या बात इस टकराव को अच्छाई और बुराई की सीधी लड़ाई के बजाय एक गहरा ***dharma-saṅkaṭa*** बनाती है?',
        options: [
          'Because **both the Dove and the Hawk defend compelling *dharma* obligations**: the King must shelter terrified refugees (**śaraṇāgata-rakṣā**), yet the Hawk legitimately appeals to cosmic **svadharma** (`feeding itself and hungry fledglings with natural prey`)—forcing Śibi to transcend easy bird trade-offs via **self-sacrifice**.',
          'Because King Śibi believes neither bird holds any soul and executes them both immediately.',
          'Because the Dove secretly admits hunting and eating smaller hawks.',
          'Because the Hawk volunteers happily to become a pure herbivore overnight.',
        ],
        optionsHi: [
          'क्योंकि **कबूतर और बाज दोनों ही मजबूत *dharma* कर्तव्यों का बचाव करते हैं**: राजा को डरे हुए शरणार्थी की रक्षा करनी है (**śaraṇāgata-rakṣā**), वहीं बाज भी अपने और अपने भूखे बच्चों के जीवन के प्राकृतिक **svadharma** की सही दलील देता है—जिससे शिबि को पक्षियों की अदला-बदली छोड़ **self-sacrifice** करना पड़ता है।',
          'क्योंकि राजा शिबि मानते हैं कि किसी भी पक्षी में आत्मा नहीं है और दोनों को तुरंत मार देते हैं।',
          'क्योंकि कबूतर चुपके से स्वीकार करता है कि वह छोटे बाजों का शिकार करके उन्हें खाता है।',
          'क्योंकि बाज खुशी-खुशी रातों-रात पूरी तरह शाकाहारी बनने के लिए तैयार हो जाता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Howard (`pp. 122–129`) spotlights how the epic avoids cartoonish villains! The **Hawk speaks impeccable *dharma*** (`starving an innocent predator’s chicks violates ahiṃsā too!`); the **Dove invokes non-negotiable refugee protection**. King Śibi refuses to measure bird weights coldly or play God over innocent lives—cutting **his own flesh** (`until his whole body rests on the scale`) to satisfy *both* claims non-violently!',
        teachingTakeaway:
          '**King Śibi’s Dilemma:** **Refugee-protection (*śaraṇāgata*) vs. Predator *svadharma*** → **Radical Self-Sacrifice** (`not trading one small life against another`).',
        explanationHi:
          'Howard (pp. 122–129) दिखाती हैं कि महाकाव्य में बाज कोई खलनायक नहीं है—उसके अपने बच्चे भूखे हैं और उसका **svadharma** भी वैध है। चूंकि दोनों तरफ धर्म है, इसलिए यह असली **dharma-saṅkaṭa** है जिसका हल शिबि खुद अपना शरीर देकर निकालते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Heartless Cynicism',
            whyTempting:
              'Totally misreads *Mahābhārata* story.',
            refutation:
              'Śibi risks his own life deeply precisely because **both** creatures hold profound moral dignity!',
          },
          2: {
            trapName: 'Comedic Reversal',
            whyTempting:
              'Invented detail.',
            refutation:
              'The Dove represents vulnerable peaceful asylum-seeking (*śaraṇāgata*).',
          },
          3: {
            trapName: 'Ecological Fantasy',
            whyTempting:
              'Wishes away natural predation.',
            refutation:
              'The Hawk powerfully defends **carnivorous survival *svadharma***—refusing false vegetarian guilt!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'George A. James (2014): Lance Nelson’s Critique vs. Immanent Ecological Traditions',
        sourceAnchor: 'George A. James (2014), pp. 10–17',
        stem: 'Why does scholar **Lance Nelson** (`discussed critically by George A. James 2014`) worry about relying on **classical Śaṅkara *Advaita Vedānta*** as an environmental philosophy?',
        stemHi: 'विद्वान **Lance Nelson** (जिन पर George A. James 2014 में आलोचनात्मक चर्चा करते हैं) **शास्त्रीय शंकराचार्य के *Advaita Vedānta*** को पर्यावरण दर्शन के रूप में इस्तेमाल करने पर चिंता क्यों जताते हैं?',
        options: [
          'Because *Advaita Vedānta* commands followers to dump factory mercury directly into sacred ponds.',
          'Because strict **world-negating illusionism (`calling empirical rivers/forests secondary *māyā* to be transcended toward disembodied liberation`)** can inadvertently devalue everyday material conservation unless balanced by immanent **Viśiṣṭādvaita, Śākta, or Bhakti** sensibilities.',
          'Because Advaita affirms rigid Western Cartesian dualism separating immortal humans from automated meat-machines.',
          'Because Mahatma Gandhi completely rejected the Upaniṣads during the independence struggle.',
        ],
        optionsHi: [
          'क्योंकि *Advaita Vedānta* अपने अनुयायियों को कारखानों का पारा सीधे पवित्र तालाबों में डालने का आदेश देता है।',
          'क्योंकि सख्त **संसार-निषेधक मायावाद (भौतिक नदियों/जंगलों को *māyā* मानकर उससे परे निकल जाने की सोच)** अनजाने में रोजमर्रा के भौतिक संरक्षण की कीमत कम कर सकता है, जब तक कि इसे **Viśiṣṭādvaita, Śākta, या Bhakti** जैसी संसार-स्वीकार करने वाली संवेदनाओं से संतुलित न किया जाए।',
          'क्योंकि Advaita कड़े पश्चिमी Cartesian dualism को मानता है जो अमर इंसानों को स्वचालित मांस-मशीनों से अलग करता है।',
          'क्योंकि महात्मा गांधी ने स्वतंत्रता संग्राम के दौरान उपनिषदों को पूरी तरह अस्वीकार कर दिया था।',
        ],
        correctIndex: 1,
        correctExplanation:
          'James engages **Lance Nelson’s** razor-sharp caution (`pp. 12–15`): *non-duality (`all is Brahman`)* sounds green—**unless "all is Brahman" reduces empirical muddy nature into disposable *māyā* (`like a snake mistaken for a rope`)!** Yet James counters cleanly via **Viśiṣṭādvaita (`cosmos as divine body`)**, **Bhakti river reverence (`Yamunā Devī`)**, and **Gandhi’s embodied karma-yoga**!',
        teachingTakeaway:
          '**Advaita Ambiguity (`Nelson via James`):** *World-affirming non-duality* helps ecology, whereas *world-denying *māyā* escapism* breeds neglect!',
        explanationHi:
          'James, Lance Nelson की इस बारीक चेतावनी को रखते हैं (pp. 12–15): ’सब कुछ ब्रह्म है’ सुनने में हरा-भरा लगता है, लेकिन अगर इससे कीचड़-भरी असली नदियां और जंगल महज **māyā** लगें, तो देखभाल कमजोर पड़ सकती है—इसलिए *Viśiṣṭādvaita* या *Bhakti* का संतुलन जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Hostile Fabrication',
            whyTempting:
              'Exaggerates neglect into positive command.',
            refutation:
              'Nelson critiques *soteriological detachment/indifference*, never commands polluting!',
          },
          2: {
            trapName: 'Cartesian Misattribution',
            whyTempting:
              'Confuses European dualism with Indian monism.',
            refutation:
              'Advaita is non-dualist (`not Cartesian mind–matter dualism`), though its *vyāvahārika* devaluation creates a distinct hazard.',
          },
          3: {
            trapName: 'Gandhi Factual Error',
            whyTempting:
              'Gets Gandhi utterly wrong.',
            refutation:
              'Gandhi drew ecological simplicity famously straight from **Īśopaniṣad verse 1** (`"enjoy through renunciation"`)!',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Veena R. Howard (2018): Why the Dove Outweighs Śibi’s Flesh',
        sourceAnchor: 'Veena R. Howard (2018), Sophia 57(1): 123–130',
        stem: 'What philosophical significance does **Veena R. Howard (2018)** draw from the dramatic detail where the tiny **Dove mysteriously outweighs strip after strip of King Śibi’s own flesh** on the balance scale?',
        stemHi: '**Veena R. Howard (2018)** उस नाटकीय प्रसंग से क्या दार्शनिक अर्थ निकालती हैं जहाँ छोटा-सा **कबूतर तराजू के पलड़े पर राजा शिबि के अपने मांस के टुकड़ों से भी भारी** पड़ता जाता है?',
        options: [
          'It proves medieval Indian scales had defective metal weights.',
          'It teaches that human rulers should permanently eliminate all birds of prey across forests.',
          'It symbolizes the **non-calculable, incomparable moral worth of even the tiniest threatened life**, subverting arrogant anthropocentric arithmetic (`"a bird isn’t worth a king’s thumb"`) until Śibi offers his entire moral self in radical solidarity.',
          'It demonstrates that Baxter’s market cost–benefit equation effortlessly solves every tragic epic conflict.',
        ],
        optionsHi: [
          'यह साबित करता है कि मध्यकालीन भारतीय तराजू में खराब धातु के बाट होते थे।',
          'यह सिखाता है कि मानव शासकों को जंगलों से सभी शिकारी पक्षियों को हमेशा के लिए खत्म कर देना चाहिए।',
          'यह सबसे छोटे संकटग्रस्त जीवन के भी **गैर-मापनीय, अतुलनीय नैतिक मूल्य** का प्रतीक है, जो अहंकारी मानवीय हिसाब-किताब (’एक राजा के अंगूठे बराबर एक चिड़िया’) को तोड़ देता है जब तक शिबि पूरी करुणा में अपना समूचा अस्तित्व नहीं सौंप देते।',
          'यह दिखाता है कि Baxter का बाजार लागत-फायदा समीकरण हर दुखद महाकाव्य के टकराव को आसानी से सुलझा देता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'What a memorable narrative insight (`Howard 2018`)! If flesh equaled flesh by mere ounces, a 200-gram cut of royal thigh would settle the Hawk cleanly (`reducing moral duty into cheap butcher-weight!`). Because **the tiny Dove keeps tipping the pan downward against endless flesh**, the parable shatters **quantitative biological ranking**—revealing **total sacrificial compassion (*ahiṃsā / karuṇā*)**!',
        teachingTakeaway:
          '**Tipping Scale Symbol (`Howard`):** Tiny **Dove outweighs King’s flesh** ⇒ living worth resists **cold quantitative butcher-math**!',
        explanationHi:
          'Howard (2018) दिखाती हैं कि अगर नैतिकता सिर्फ किलो-ग्राम के हिसाब से चलती, तो जरा-से मांस से काम हो जाता। छोटे कबूतर का पलड़ा भारी होना बताता है कि किसी जीव की कीमत ठंडे गणित या सौदेबाजी से नहीं नापी जा सकती।',
        distractorAnalysis: {
          0: {
            trapName: 'Literal Mechanical Distractor',
            whyTempting:
              'Misses symbolic epic narrative.',
            refutation:
              'Obviously a deliberate philosophical-mythic motif testing unconditional moral commitment.',
          },
          1: {
            trapName: 'Predator Eradication Misreading',
            whyTempting:
              'Thinks Śibi hates hawks.',
            refutation:
              'Śibi *honors* the hawk’s valid survival plea rather than condemning hawks!',
          },
          3: {
            trapName: 'Baxter Inversion',
            whyTempting:
              'Confuses incompatible frameworks.',
            refutation:
              'The scale scene **literally destroys** quantitative cost–benefit substitution!',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full DSE 7 Synthesis: Indian Ethics vs. Western Frameworks',
        sourceAnchor: 'James (2014); Howard (2018); Taylor; Leopold; Singer; Regan',
        stem: 'Verify three nuanced claims comparing **Unit 4 (`Indian Traditions`)** against **Units 1–3 (`Western Environmental & Animal Ethics`)**:\n(I) **Jain philosophy** aligns closely with **Paul Taylor’s biocentrism** by extending ethical non-injury (*ahiṃsā*) across non-sentient plant, water, and earth-bodies (`ekendriya`), whereas **Buddhist *Pratītyasamutpāda*** parallels **Aldo Leopold’s** relational interconnectedness.\n(II) While Western animal ethicists (`Singer, Regan`) begin inside battles proving animals even *enter* the moral circle against Cartesian mechanism, the *Mahābhārata’s* **"Hawk and Dove"** parable presents animals directly as **articulate *dharma*-speakers** contesting ethical duties.\n(III) Indian tradition solves all contemporary ecological pollution automatically simply through reciting *Bhūmi-Sūkta* without needing policy changes or material stewardship.\nWhich statements hold accurately?',
        stemHi: '**Unit 4 (Indian Traditions)** की तुलना **Units 1–3 (Western Environmental & Animal Ethics)** से करने वाले इन तीन बारीक कथनों को सत्यापित करें:\n(I) **जैन दर्शन** गैर-संवेदनशील पौधों, जल और पृथ्वी-काय जीवों (*ekendriya*) तक नैतिक अहिंसा (*ahiṃsā*) बढ़ाकर **Paul Taylor के biocentrism** के करीब आता है, जबकि **बौद्ध *Pratītyasamutpāda*** **Aldo Leopold** की संबंधात्मक परस्पर निर्भरता से मेल खाता है।\n(II) जहाँ पश्चिमी पशु-नीतिशास्त्री (`Singer, Regan`) जानवरों को नैतिक दायरे में लाने की लड़ाई से शुरुआत करते हैं, वहीं *महाभारत* की **"Hawk and Dove"** कथा जानवरों को सीधे नैतिक कर्तव्यों पर बहस करने वाले **सचेत *dharma*-वक्ताओं** के रूप में पेश करती है।\n(III) भारतीय परंपरा बिना किसी नीतिगत बदलाव या भौतिक देखभाल के केवल *Bhūmi-Sūkta* का पाठ करने से ही आज के सारे पर्यावरण प्रदूषण को अपने आप हल कर देती है।\nइनमें से कौन-से कथन सटीक हैं?',
        options: [
          '(I) only',
          '(II) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II)',
          '(I), (II), और (III)',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) present razor-sharp verified comparisons anchoring **Unit 4** in **DSE 7’s cross-cultural arc**! (III) fails flatly against **George A. James’s (2014)** core diagnosis of India’s **sacred–polluted paradox** (`reciting hymns while rivers fill with industrial sewage changes nothing without material stewardship and Gandhian restraint`)!',
        teachingTakeaway:
          '**DSE 7 Synthesis:** **Jain ↔ Taylor** (`non-sentient life matters`); **Buddhism ↔ Leopold** (`interdependence`); **Śibi** (`animals speak *dharma*`) — yet **texts alone fail without concrete action (`James 2014`)**!',
        explanationHi:
          '(I) और (II) पूर्वी और पश्चिमी दर्शन के बीच बिल्कुल सटीक पुल बनाते हैं (जैन ↔ Taylor; बौद्ध ↔ Leopold; शिबि कथा में जानवरों की आवाज)। कथन (III) George A. James (2014) के मुख्य निष्कर्ष के उलट है क्योंकि सिर्फ मंत्र पढ़ने से नदियां साफ नहीं होतीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Epic Contrast',
            whyTempting:
              'Focused solely on Jain/Buddhist conceptual echoes.',
            refutation:
              '(II) captures Veena Howard’s distinctive 2018 thesis distinguishing Indian epic animal voice from Cartesian silence!',
          },
          1: {
            trapName: 'Missed Systematic Parallels',
            whyTempting:
              'Caught Howard, forgot James’s Jain/Buddhist ecology.',
            refutation:
              '(I) maps two classic DSE 7 comparative bridges accurately.',
          },
          2: {
            trapName: 'Romantic Naive Claim in (III)',
            whyTempting:
              'Idealizes ancient hymns.',
            refutation:
              '(III) directly contradicts George A. James’s analysis of contemporary river contamination!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Axiology of Nature — Nelson (2004) & Baxter (1994)',
        instruction: 'Match each environmental ethics term with its precise philosophical characterization.',
        instructionHi:
          'पर्यावरण नीतिशास्त्र के प्रत्येक शब्द को उसकी सटीक दार्शनिक व्याख्या से मिलाएं।',
        columnAHeader: 'Concept / Thinker',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Strong Anthropocentrism (Baxter 1994)',
            right: 'Only human beings count directly; non-human animals and habitats hold purely instrumental preference value',
            rationale: 'Anchors Baxter’s manifesto: people, not penguins, determine environmental policy.',
            rationaleHi:
              'Baxter का **Strong Anthropocentrism** केवल इंसानों को सीधा नैतिक महत्व देता है और बाकी जीवों व प्रकृति को सिर्फ इंसानी पसंद का साधन मानता है।',
          },
          {
            id: 'p2',
            left: 'Optimal Pollution (MC = MB)',
            right: 'Positive nonzero pollution threshold balancing marginal human cleanup costs against marginal human welfare gains',
            rationale: 'Explains why Baxter calls literally zero pollution economically and socially irrational.',
            rationaleHi:
              '**Optimal Pollution (MC = MB)** बताता है कि सफाई की लागत और इंसानी फायदे के संतुलन के चलते प्रदूषण का सही स्तर सकारात्मक होता है, शून्य नहीं।',
          },
          {
            id: 'p3',
            left: 'Intrinsic Value (Nelson 2004)',
            right: 'Non-instrumental moral standing held by natural entities for their own sake apart from human utility',
            rationale: 'Central dividing line separating non-anthropocentric ecology from resource economics.',
            rationaleHi:
              'Nelson के अनुसार **Intrinsic Value** वह गैर-उपयोगितावादी नैतिक हैसियत है जो प्रकृति में इंसानी फायदे से अलग अपने आप मौजूद रहती है।',
          },
          {
            id: 'p4',
            left: 'Weak / Prudential Anthropocentrism',
            right: 'Defends wilderness conservation via elevated human aesthetics, science, and duties to future human generations',
            rationale: 'Rejects greedy market destruction while still locating ultimate moral standing within humans.',
            rationaleHi:
              '**Weak / Prudential Anthropocentrism** अंतिम मूल्य इंसानों में रखते हुए भी सौंदर्य, विज्ञान और भविष्य की पीढ़ियों के लिए संरक्षण का बचाव करता है।',
          },
          {
            id: 'p5',
            left: 'Last-Man Thought Experiment',
            right: 'Tests moral wrongness of destroying the biosphere when zero present or future humans remain to be harmed',
            rationale: 'Exposes intuitive moral standing inside living nature beyond human utility.',
            rationaleHi:
              '**Last-Man Thought Experiment** दिखाता है कि जब कोई इंसान नुकसान उठाने वाला न बचे तब भी प्रकृति को मिटाना गलत लगता है—यानी प्रकृति में स्वतंत्र मूल्य है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Biocentrism (`Taylor 1981`) vs. Ecocentric Holism (`Leopold 1966`)',
        instruction: 'Match each normative principle or critique cleanly to its exact theorist.',
        instructionHi:
          'प्रत्येक मानक सिद्धांत या आलोचना को उसके सटीक विचारक से मिलाएं।',
        columnAHeader: 'Principle / Concept',
        columnBHeader: 'Exact Philosophical Role',
        pairs: [
          {
            id: 'p1',
            left: 'Teleological Center of Life (Taylor)',
            right: 'Individual living organism pursuing survival and biological flourishing even without conscious pain',
            rationale: 'Extends inherent moral worth cleanly across plants, insects, and microbes while excluding rocks.',
            rationaleHi:
              'Taylor का **Teleological Center of Life** बिना दर्द की चेतना वाले पौधों और सूक्ष्मजीवों को भी उनके जैविक विकास के कारण नैतिक मूल्य देता है (चट्टानों को नहीं)।',
          },
          {
            id: 'p2',
            left: 'Biocentric Egalitarianism',
            right: 'Rejects circular species-bias claiming rational human language confers inherent cosmic superiority',
            rationale: 'Fourth core tenet of Taylor’s Biocentric Outlook uniting Earth’s living community.',
            rationaleHi:
              '**Biocentric Egalitarianism** इस पक्षपाती दावे को खारिज करता है कि इंसानी भाषा या तर्क हमें ब्रह्मांड में जन्मजात श्रेष्ठता देते हैं।',
          },
          {
            id: 'p3',
            left: 'The Land Ethic Maxim (Leopold)',
            right: 'Judges actions right when preserving integrity, stability, and beauty of the biotic community',
            rationale: 'Shifts primary moral priority onto whole ecological systems including abiotic soils and water.',
            rationaleHi:
              'Leopold का **Land Ethic Maxim** पूरे biotic community (जिसमें मिट्टी और पानी भी शामिल हैं) की अखंडता, स्थिरता और सुंदरता को सही-गलत की कसौटी बनाता है।',
          },
          {
            id: 'p4',
            left: 'The Land Pyramid',
            right: 'Collective energy circuit flowing through soil, flora, herbivores, carnivores, and decomposition',
            rationale: 'Ecological model demanding Homo sapiens act as plain citizen rather than conqueror.',
            rationaleHi:
              '**The Land Pyramid** मिट्टी, पौधों, जीवों और अपघटन के बीच ऊर्जा का वह चक्र है जो इंसान से विजेता नहीं बल्कि एक साधारण नागरिक बनने की मांग करता है।',
          },
          {
            id: 'p5',
            left: 'Environmental Fascism Charge (Regan)',
            right: 'Warns holism risks sacrificing innocent individual animals solely for collective community balance',
            rationale: 'Exposes deepest normative friction between individual rights/biocentrism and Leopoldian holism.',
            rationaleHi:
              'Regan का **Environmental Fascism Charge** चेतावनी देता है कि समग्रतावाद समुदाय के संतुलन के नाम पर बेगुनाह व्यक्तिगत जानवरों की बलि दे सकता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Sentientism (`Singer 2002`) vs. Animal Rights (`Regan 1985`)',
        instruction: 'Match each animal ethics distinction cleanly with its accurate conceptual position.',
        instructionHi:
          'पशु नीतिशास्त्र के प्रत्येक भेद को उसकी सटीक वैचारिक स्थिति से मिलाएं।',
        columnAHeader: 'Concept / Debate Point',
        columnBHeader: 'Exact Theoretical Meaning',
        pairs: [
          {
            id: 'p1',
            left: 'Speciesism (Singer)',
            right: 'Discriminating against comparable suffering strictly due to species DNA, paralleling racism and sexism',
            rationale: 'Violates the Principle of Equal Consideration of Sentient Interests.',
            rationaleHi:
              'Singer के अनुसार **Speciesism** सिर्फ प्रजाति के DNA के आधार पर समान दुख के प्रति भेदभाव करना है, जो नस्लवाद और लिंगवाद के बराबर है।',
          },
          {
            id: 'p2',
            left: 'Benthamite Sentience Test',
            right: 'Anchors moral interests in capacity to experience suffering and enjoyment rather than speech or reason',
            rationale: 'Rejects rationalist exclusion without implying animals require voting ballots.',
            rationaleHi:
              '**Benthamite Sentience Test** भाषण या तर्क के बजाय सुख-दुख महसूस करने की क्षमता को नैतिक हितों का आधार बनाता है।',
          },
          {
            id: 'p3',
            left: 'Subject-of-a-Life (Regan)',
            right: 'Conscious animal possessing beliefs, desires, memory, and future-sense holding equal inherent value',
            rationale: 'Protects moral patients against being treated as disposable utilitarian pleasure receptacles.',
            rationaleHi:
              'Regan का **Subject-of-a-Life** उन चेतन जानवरों को **equal inherent value** देता है जिनमें विश्वास, याददाश्त और भविष्य की भावना होती है।',
          },
          {
            id: 'p4',
            left: 'Empty Cages Mandate (Regan)',
            right: 'Demands total abolition of commercial animal agriculture and lab use rather than humane welfare tweaks',
            rationale: 'Even totally painless killing strips an inherently valuable subject-of-a-life of its future.',
            rationaleHi:
              '**Empty Cages Mandate** मानवीय सुधारों के बजाय व्यावसायिक पशुपालन और लैब प्रयोगों के पूर्ण उन्मूलन की मांग करता है क्योंकि दर्द-रहित कत्ल भी भविष्य छीनता है।',
          },
          {
            id: 'p5',
            left: 'Lifeboat Harm Distinction',
            right: 'Permits saving humans over a dog strictly in forced emergencies via greater death-harm, never labs/food',
            rationale: 'Demonstrates how Regan protects equal inherent value against routine exploitation.',
            rationaleHi:
              '**Lifeboat Harm Distinction** केवल मजबूर आपातकाल में मौत के बड़े नुकसान के आधार पर इंसान को बचाने की इजाजत देता है, रोजमर्रा के मांस या लैब के लिए नहीं।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Indian Environmental Philosophy (`James 2014`) & Parables (`Howard 2018`)',
        instruction: 'Match each Indian philosophical concept or episode to its exact environmental/ethical teaching.',
        instructionHi:
          'प्रत्येक भारतीय दार्शनिक अवधारणा या प्रसंग को उसकी सटीक पर्यावरणीय/नैतिक सीख से मिलाएं।',
        columnAHeader: 'Text / Concept',
        columnBHeader: 'Ethical & Ecological Meaning',
        pairs: [
          {
            id: 'p1',
            left: 'Bhūmi-Sūkta (Atharvaveda XII.1)',
            right: 'Vedic hymn revering Earth as living Mother whose vital spots must heal rapidly after sustainable digging',
            rationale: 'Grounds cosmic harmony (Ṛta) and ecological restraint inside early Indian philosophy.',
            rationaleHi:
              '**Bhūmi-Sūkta** पृथ्वी को जीवित माँ के रूप में पूजता है और *Ṛta* (ब्रह्मांडीय व्यवस्था) के तहत सीमित, गैर-विनाशकारी उपयोग की सीख देता है।',
          },
          {
            id: 'p2',
            left: 'Sacred-vs.-Polluted Paradox (James 2014)',
            right: 'Explains how disembodied ritual purity or māyā detachment leaves sacred rivers polluted with sewage',
            rationale: 'Calls for embodied Viśiṣṭādvaita, Bhakti stewardship, and Gandhian material reform.',
            rationaleHi:
              'James का **Sacred-vs.-Polluted Paradox** समझाता है कि शरीर-परे शुद्धता या *māyā* की सोच कैसे पवित्र नदियों को गंदगी में छोड़ देती है।',
          },
          {
            id: 'p3',
            left: 'King Śibi’s Dharma-Saṅkaṭa (Howard 2018)',
            right: 'Collision between king’s refugee duty to a dove and a pursuing hawk’s legitimate survival svadharma',
            rationale: 'Dramatizes non-human animals as articulate moral agents beyond human utility math.',
            rationaleHi:
              'राजा शिबि का **Dharma-Saṅkaṭa** (Howard) शरणार्थी कबूतर की रक्षा और बाज के जीवन-धर्म (*svadharma*) की टक्कर के जरिए जानवरों को नैतिक वक्ता दिखाता है।',
          },
          {
            id: 'p4',
            left: 'Tipping Scale / Self-Sacrifice Motif',
            right: 'Proves a tiny vulnerable creature’s life carries non-calculable worth defeating cheap physical bargaining',
            rationale: 'Transcends speciesist calculation via radical karuṇā and ahiṃsā.',
            rationaleHi:
              '**Tipping Scale / Self-Sacrifice Motif** साबित करता है कि एक नन्हे जीव की जान का मूल्य तराजू के भौतिक वजन या सौदेबाजी से परे होता है।',
          },
          {
            id: 'p5',
            left: 'Gandhian Aparigraha & Chipko',
            right: 'Unites voluntary consumption restraint against human greed with grassroots peasant tree-protection',
            rationale: 'Shows indigenous Indian philosophy powering active ecological justice.',
            rationaleHi:
              '**Gandhian Aparigraha & Chipko** लालच के खिलाफ उपभोग पर संयम और जमीनी स्तर पर पेड़ों की रक्षा की सक्रिय परंपरा को जोड़ते हैं।',
          },
        ],
      },
    ],

    writtenQAs: [
      // --- UNIT 1 ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **William F. Baxter’s (1994)** case for **"Optimal Pollution"** in *People or Penguins*, and summarize the strongest **non-anthropocentric objection** raised against him (`Nelson 2004`).',
        questionHi:
          '*People or Penguins* में **William F. Baxter (1994)** के **"Optimal Pollution"** के तर्क को समझाएं, और उनके खिलाफ उठाई गई सबसे मजबूत **non-anthropocentric आपत्ति** (`Nelson 2004`) का सारांश लिखें।',
        keyTermsToInclude: [
          'Human-centered anthropocentrism ("people, not penguins")',
          'Instrumental value of nature',
          'Opportunity cost & Marginal Balance (MC = MB)',
          'Zero pollution vs. Optimal pollution',
          'Intrinsic value / Last-Man / Substitute critique',
        ],
        answerOutline: [
          'State Baxter’s core premise: **exclusive human moral standing** (`nature matters solely via human health, food, or scenic enjoyment`).',
          'Explain why **"zero pollution" fails economically**: removing final trace wastes drains scarce capital needed for hospitals, housing, and livelihoods, fixing **Optimal Pollution** where `Marginal Cost = Marginal Human Benefit`.',
          'Present **non-anthropocentric critique (`Nelson 2004`)**: exposes arbitrary human chauvinism (*Last Man* intuition proving worth without human users) and vulnerability to artificial tech substitutes.',
        ],
        modelAnswer:
          'In *"People or Penguins: The Case for Optimal Pollution"* (1994), **William F. Baxter** offers an unapologetic **strong anthropocentrist** defense of market-oriented environmental policy. Declaring explicitly *"my criteria are oriented to people, not penguins,"* Baxter denies any independent moral rights to non-human creatures or landscapes. Wild animals and forests merit preservation **strictly as instrumental goods** whenever they sustain human health, economic production, or aesthetic enjoyment.\n\nCrucially, Baxter does **not** endorse unchecked toxic dumping—he supports pollution charges wherever emissions damage net human welfare (`e.g., respiratory disease or ruined fisheries`). Rather, rejecting **zero pollution** as utopian economic folly, Baxter applies **marginal opportunity-cost analysis**: scrubbing the final 1% of emissions costs astronomically more (`diverting funds from schools, food, and healthcare`) than the small extra human welfare gained. Society should therefore settle at an **optimal positive level of pollution**, where marginal cleanup cost equals marginal human benefit (`MC = MB`).\n\n**Non-Anthropocentric Critique (`Nelson 2004`):** Critics expose two severe ethical cracks in Baxter’s position. First, the **Last Man thought experiment** shows that needlessly torching redwoods and penguins when zero humans remain still feels deeply wrong—proving **nature holds intrinsic moral worth**. Second, tying nature purely to instrumental utility leaves wildlife helpless if synthetic engineering ever replicates ecosystems more cheaply.',
        simpleAnswerHi:
          'सबसे पहले Baxter का मुख्य आधार रखें: **केवल इंसानों का नैतिक मूल्य** (’people, not penguins’)—यानी प्रकृति तभी मायने रखती है जब वह इंसानी सेहत, भोजन या आनंद से जुड़ी हो। फिर समझाएं कि वे **’zero pollution’** को आर्थिक रूप से गलत क्यों मानते हैं: आखिरी थोड़ा कचरा हटाने में इतना पैसा लगेगा जो अस्पतालों, स्कूलों और जीवन स्तर से कट जाएगा, इसलिए सही बिंदु **MC = MB (Optimal Pollution)** है। अंत में **Nelson (2004)** की गैर-मानव-केंद्रित आलोचना जोड़ें कि यह मनमाना मानवीय पक्षपात है—जिसे *Last Man* प्रयोग दिखाता है कि बिना किसी इंसान को नुकसान पहुँचाए भी प्रकृति को नष्ट करना नैतिक रूप से गलत है।',
        examinerNote:
          'Make sure to avoid caricaturing Baxter as "pro-poison"—highlight his exact marginal cost–benefit **MC = MB** logic clearly before criticizing his exclusive anthropocentrism.',
        sourceAnchor: 'William F. Baxter (1994), People or Penguins; Michael P. Nelson (2004), Environmental Ethics',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Contrast **Strong Anthropocentrism (`Baxter`)**, **Weak/Prudential Anthropocentrism (`Nelson 2004 survey`)**, and **Non-Anthropocentric Intrinsic Value**—evaluating whether enlightened long-term human self-interest suffices for environmental protection (`Convergence Thesis`).',
        questionHi:
          '**Strong Anthropocentrism (`Baxter`)**, **Weak/Prudential Anthropocentrism (`Nelson 2004 survey`)**, और **Non-Anthropocentric Intrinsic Value** के बीच तुलना करें—और जांचें कि क्या दूरदर्शी दीर्घकालिक मानवीय स्वार्थ पर्यावरण सुरक्षा के लिए पर्याप्त है (**Convergence Thesis**)।',
        keyTermsToInclude: [
          'Strong vs. Weak Anthropocentrism',
          'Intrinsic vs. Instrumental Value',
          'Prudential Stewardship / Future Generations',
          'Convergence Hypothesis (Bryan Norton)',
          'Last-Man & Artificial Substitute counterexamples',
        ],
        answerOutline: [
          'Define **all three axiological stances** precisely (`Baxter’s preference economics`, `Weak/aesthetic/future-human stewardship`, and `Non-anthropocentrism`).',
          'Explain the **Convergence Hypothesis**: why pragmatic defenders argue farsighted anthropocentrism yields virtually identical clean-water/biodiversity laws.',
          'Refute sufficiency via **three deep philosophical tests**: *(1)* **Artificial substitute / pollinator drone test** (`instrumental protection collapses once technology replaces wild species`), *(2)* **Useless/unseen species** (`ugly cave beetles yielding zero human pleasure/profit`), and *(3)* **Last-Man intuition** (`non-human intrinsic dignity`).',
        ],
        modelAnswer:
          'Modern environmental ethics begins by mapping **who counts inside the moral circle (`Michael P. Nelson 2004`)**. Three distinct frameworks divide philosophers:\n\n**1. Strong Anthropocentrism (`William Baxter 1994`):** Views non-human nature purely as raw commodity or scenic utility calibrated by current market/preference welfare. When saving species yields no net measurable human surplus (`MC > MB`), exploitation prevails.\n\n**2. Weak / Prudential Anthropocentrism:** Rejects short-sighted greed (`recognizing wild ecosystems nurture spiritual awe, future scientific cures, and unborn human posterity`). **Bryan Norton’s Convergence Hypothesis** even argues that smart, farsighted anthropocentrists endorse nearly identical conservation treaties as deep ecologists—making metaphysical debates over "intrinsic value" practically redundant!\n\n**3. Non-Anthropocentric Intrinsic Value:** Insists sentient animals, living organisms (`Paul Taylor`), or whole biotic communities (`Aldo Leopold`) command direct moral consideration **for their own sake**, independent of human consumption.\n\n**Why Enlightened Anthropocentrism Falls Short:** Despite practical policy overlap today, philosophical prudence fails three decisive stress-tests:\n- **The Technological Substitute Trap:** If synthetic pollination drones and climate-controlled domes ever outperform bees and rainforests cheaply, **enlightened human self-interest gives wild biodiversity zero remaining moral shield**!\n- **Invisible / Uncharismatic Species:** Rare blind cave beetles or deep-ocean microbes offering zero medicine, beauty, or measurable tourist cash drop clean off weak anthropocentrism’s radar (`yet extinction feels morally impoverished`).\n- **The Last-Man Argument:** Destroying the entire living biosphere moments before the final human dies peacefully harms *zero* humans (`present or future`), yet remains self-evidently vicious—confirming **intrinsic non-human worth** anchors durable environmental ethics.',
        simpleAnswerHi:
          'तीनों दार्शनिक दृष्टिकोणों को साफ परिभाषित करके शुरुआत करें: **Strong Anthropocentrism** (Baxter की बाजार-लागत गणना), **Weak/Prudential Anthropocentrism** (सौंदर्य और भविष्य की मानवीय पीढ़ियों की देखभाल), और **Non-Anthropocentric Intrinsic Value** (प्रकृति का अपना स्वतंत्र मूल्य)। फिर **Convergence Hypothesis** समझाएं कि व्यावहारिक लोग क्यों कहते हैं कि दूरदर्शी मानवीय स्वार्थ भी अंततः वही पेड़-जंगल बचाएगा। लेकिन यह पर्याप्त नहीं है, जिसे तीन ठोस परीक्षणों से खारिज करें: *(1)* **Artificial substitute / pollinator drone test** (अगर तकनीक सस्ता विकल्प दे दे तो संरक्षण रुक जाएगा), *(2)* गैर-आकर्षक जीव या कीड़े जिनका कोई सीधा आर्थिक या सौंदर्य उपयोग नहीं, और *(3)* **Last-Man** परिदृश्य।',
        examinerNote:
          'Including **all three counter-tests** (`tech substitutes, non-charismatic beetles, Last-Man scenario`) shows strong M.A. philosophical command over the Convergence debate.',
        sourceAnchor: 'Nelson (2004), Encyclopedia of World Environmental History; Baxter (1994)',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Compare **Paul Taylor’s (1981) Biocentric Individualism** with **Aldo Leopold’s (1966) Ecocentric Land Ethic**, highlighting **two concrete areas** where their prescriptions clash.',
        questionHi:
          '**Paul Taylor (1981) के Biocentric Individualism** की तुलना **Aldo Leopold (1966) के Ecocentric Land Ethic** से करें, और **दो ठोस क्षेत्रों** को उजागर करें जहाँ उनके नियम आपस में टकराते हैं।',
        keyTermsToInclude: [
          'Teleological center of life (Taylor)',
          'Biocentric Outlook / 4 rules of respect',
          'Biotic community / Integrity, stability, beauty (Leopold)',
          'Abiotic nature (soils/waters)',
          'Wildlife culling vs. non-maleficence',
        ],
        answerOutline: [
          'Define **Taylor (`Biocentric Individualism`)**: centers **individual living organisms** (`teleological centers of life`), omitting abiotic rocks/water, banning harm via 4 duties (`non-maleficence, non-interference, fidelity, restitution`).',
          'Define **Leopold (`Ecocentric Holism`)**: centers the holistic **biotic community** (`including soils & waters`) via *"integrity, stability, and beauty."* ',
          'Contrast **two concrete clashes**: *(1)* **Moral standing of abiotic rivers/soils** (`included by Leopold, excluded by Taylor`); *(2)* **Killing overpopulated or invasive animals (`e.g. deer/feral goats`)** (`endorsed by Leopold to rescue ecosystems, resisted by Taylor’s equal individual non-maleficence`).',
        ],
        modelAnswer:
          'Although **Paul W. Taylor (1981)** and **Aldo Leopold (1966)** fiercely unite against human-centered anthropocentrism, they divide sharply over **the basic unit of moral concern**:\n\n- **Paul Taylor’s Biocentric Individualism:** Assigns equal **inherent worth** strictly to **individual living organisms** (`plants, animals, microbes`), since every organism acts as a **teleological center of life** pursuing its own biological survival. Rooted in his four-part **Biocentric Outlook** (`which rejects human superiority as circular`), respect demands *non-maleficence, non-interference, fidelity, and restitutive justice*.\n- **Aldo Leopold’s Ecocentric Holism:** Expands moral citizenship to **"soils, waters, plants, and animals, or collectively: the land,"** defining rightness strictly by preserving the **"integrity, stability, and beauty of the biotic community."**\n\n**Two Decisive Practical Clashes:**\n**(1) Abiotic Entities:** Because soils, glaciers, and rivers lack biological *teleology*, **Taylor excludes abiotic water/rocks** from direct inherent worth, whereas **Leopold** honors soils and waters directly as structural limbs of the **Land Pyramid**.\n**(2) Wildlife Culling vs. Rare Orchids:** When non-native goats or overpopulated deer threaten ecosystem erosion, **Leopoldian holism authorizes shooting excess individuals** to restore biotic balance—whereas **Taylor’s egalitarian individualism** protects each individual goat equally, resisting lethal culling (drawing Regan’s famous warning against holistic `"environmental fascism"`).',
        simpleAnswerHi:
          'दोनों विचारक anthropocentrism के खिलाफ एकजुट हैं, पर नैतिक चिंता की बुनियादी इकाई को लेकर बंटे हैं। **Paul Taylor** का **Biocentric Individualism** हर अकेले जीवित प्राणी (पौधे, जानवर, सूक्ष्मजीव) को **teleological center of life** होने के नाते बराबर **inherent worth** देता है। वहीं **Aldo Leopold** का **Ecocentric Holism** पूरे **biotic community** की अखंडता, स्थिरता और सुंदरता को सबसे ऊपर रखता है। दोनों के बीच दो स्पष्ट टकराव हैं: *(1)* **निर्जीव मिट्टी और नदियों की हैसियत** (Leopold इन्हें समुदाय में शामिल करते हैं, जबकि Taylor जीवित न होने से बाहर रखते हैं), और *(2)* **व्यक्ति बनाम समूह** (पारिस्थितिकी बचाने के लिए हिरणों की संख्या कम करना Leopold के लिए सही हो सकता है, पर Taylor व्यक्तिगत जीव के अधिकार के लिए इसे चुनौती देते हैं)।',
        examinerNote:
          'Keep strict precision: **Taylor = individual living beings (no abiotic soils)**; **Leopold = whole community (includes abiotic soils/waters)**.',
        sourceAnchor: 'Paul W. Taylor (1981), Environmental Ethics 3; Aldo Leopold (1966), A Sand County Almanac',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically assess **Paul Taylor’s (1981) *Respect for Nature*** and **Aldo Leopold’s (1966) *Land Ethic*** alongside **Tom Regan’s (1985)** charge of **"environmental fascism,"** proposing how an adequate environmental philosophy reconciles **individual living/sentient rights** with **holistic ecosystem integrity**.',
        questionHi:
          '**Paul Taylor (1981) के *Respect for Nature*** और **Aldo Leopold (1966) के *Land Ethic*** का आलोचनात्मक मूल्यांकन **Tom Regan (1985)** के **"environmental fascism"** वाले आरोप के साथ करें, और बताएं कि एक अच्छा पर्यावरण दर्शन **व्यक्तिगत जीवित/संवेदनशील अधिकारों** और **समग्र ecosystem की अखंडता** में तालमेल कैसे बिठा सकता है।',
        keyTermsToInclude: [
          'Teleological centers of life & 4 Biocentric Outlook tenets',
          'Conflict-resolution rules (Self-Defense vs. Basic Needs)',
          'Land Ethic criterion (integrity, stability, beauty)',
          'Abiotic community inclusion (soils & waters)',
          'Regan’s "environmental fascism" objection',
          'Multi-scale pluralist reconciliation (Callicott accretion)',
        ],
        answerOutline: [
          '**Introduction**: Moving beyond anthropocentrism poses a crucial internal dilemma—does non-human value belong to **individual organisms** (`Taylor/Regan`) or **collective ecological wholes** (`Leopold`)?',
          '**Section 1 — Paul Taylor’s Biocentric Individualism (`1981`)**: Present the *Biocentric Outlook* (`4 claims rejecting human superiority`), *teleological center of life*, the *4 rules of duty*, plus Taylor’s pragmatic *priority rules* solving the "mosquito/wheat harvest" objection.',
          '**Section 2 — Aldo Leopold’s Ecocentric Holism (`1966`)**: Unpack the evolutionary moral community expansion (`plain citizen`), critique of Abrahamic commodity farming, the *Land Pyramid*, and the famous *"integrity, stability, beauty"* criterion.',
          '**Section 3 — The Normative Collision (`Regan’s Environmental Fascism Objection`)**: Test real cases (`deer overgrazing`, `endangered orchids vs. feral pigs`, `human overpopulation fears`) where pure holism overrides innocent individuals.',
          '**Section 4 — Constructive Synthesis (`Accretion & Nested Ethics`)**: Evaluate **J. Baird Callicott’s "accretion"** defense + pluralist priority guidelines (*preferring non-lethal ecological restoration first while reserving holistic intervention strictly against irreversible systemic collapse*).',
        ],
        modelAnswer:
          '**1. From Human Exclusion to the Holism–Individualism Dilemma:** Once environmental ethics rejects **Baxter’s** narrow anthropocentrism, philosophy confronts an urgent structural fracture: **who exactly is the non-human bearer of intrinsic moral value?** Does ethical standing reside inside **individual biological organisms (`Paul Taylor 1981`)**, inside **sentient individual minds (`Tom Regan 1985`)**, or inside **holistic ecological systems (`Aldo Leopold 1966`)**? Examining both foundations alongside Regan’s explosive charge of **"environmental fascism"** illuminates how modern ecology must balance both.\n\n**2. Paul Taylor’s Biocentric Individualism (`Environmental Ethics 1981`):** Taylor grounds inherent worth universally inside **every living organism**, demonstrating that plants, fungi, and insects act as **teleological centers of life** striving to maintain biological homeostasis and reproduce—even lacking conscious awareness. This reality anchors his **Biocentric Outlook** across four claims: *(1)* humans belong equally within Earth’s life-community; *(2)* all species interdepend dynamically; *(3)* every organism holds a unique biological good; and *(4)* claiming human intellect makes us cosmically "superior" commits **circular anthropocentric bias** (`cheetahs run faster; oaks photosynthesize`). Consequently, holding **Respect for Nature** binds humans to *non-maleficence, non-interference, fidelity, and restitutive justice*. Crucially—defending Taylor against caricature—later priority principles (`Self-Defense`, `Basic Survival vs. Luxury Vanity`, `Minimum Wrong`) let humans clear parasites or farm basic food **without** reducing other species to worthless commodities.\n\n**3. Aldo Leopold’s Ecocentric Land Ethic (`A Sand County Almanac 1966`):** Trained as an ecological forester watching deer irruptions chew down mountainsides after wolf eradication, **Aldo Leopold** diagnoses a fatal gap inside *all* pure individualisms (`whether human, animal-rights, or biocentric`): an atomistic ethic protecting isolated beings fails to grasp **living systems**! Expanding ethics outward like a deepening social conscience, Leopold includes **"soils, waters, plants, and animals"**—picturing nature as an energy **Land Pyramid** rather than inert property. Humans become **"plain member and citizen,"** bound by Leopold’s celebrated maxim: *rightness preserves the **integrity, stability, and beauty of the biotic community**; wrongness damages it*.\n\n**4. The Collision & Tom Regan’s "Environmental Fascism" Indictment:** Yet look sharply at what happens when **Taylor/Regan’s individualism** collides head-on with **Leopold’s holism**:\n- **Species vs. Individual Parity:** For **Taylor**, one single common invasive weed holds identical individual inherent worth as one last surviving native orchid (`failing to explain intuitive urgency saving rare endangered species!`); for **Leopold**, losing an endangered keystone species harms **community stability**, justifying decisive removal of destructive invasives.\n- **Sentient Lives vs. Collective Wholes (`Regan 1985`):** Because Leopold’s bare formula honors wholes over parts, **Tom Regan** famously indicts pure holism as **"environmental fascism"**! If individual organisms matter strictly insofar as they maintain systemic ecological beauty/stability, wouldn’t shooting thousands of healthy sentient deer—or hypothetically forcing population-culling on over-consuming humans!—become morally permissible whenever ecosystems stabilize?\n\n**5. Toward a Non-Fascistic Pluralist Synthesis:** Neither extreme solves ecological reality cleanly alone: unyielding individual pacifism watches feral goats turn islands into barren rock, while unchecked holism erodes hard-won sentient protections. **J. Baird Callicott’s "accretion" synthesis** alongside multi-scale environmental ethics resolves the clash responsibly: **ethical layers accumulate (`rather than erasing inner circles`)**. Individual human dignity and **Regan/Taylor protections against gratuitous killing** remain strict baseline presumptions (`never casually trumped by scenery`), requiring conservationists to exhaust **non-lethal habitat protection, predator reintroduction, and fertility management first**—invoking holistic intervention **only** under verified existential ecosystem collapse where protecting biotic survival safeguards the living home all future individuals depend upon.',
        simpleAnswerHi:
          'भूमिका में रखें कि anthropocentrism छोड़ने के बाद असली सवाल उठता है: स्वतंत्र मूल्य किसमें है—अकेले जीव में या पूरे तंत्र में? पहले खंड में **Taylor (1981)** का *Biocentric Outlook*, चारों कर्तव्य और बुनियादी जरूरत/आत्मरक्षा वाले नियम समझाएं। दूसरे खंड में **Leopold (1966)** का समुदाय विस्तार, *Land Pyramid* (निर्जीव मिट्टी-पानी सहित) और Land Ethic का मुख्य नियम रखें। तीसरे खंड में **Tom Regan** की **’environmental fascism’** वाली आलोचना को आक्रामक प्रजातियों या हिरणों को मारने जैसे उदाहरणों से परखें। अंत में **Callicott के ’accretion’ मॉडल** और एक *nested ethics* का समाधान दें जो मानवीय और व्यक्तिगत अधिकारों को बनाए रखते हुए पूरे ecosystem की सेहत का ध्यान रखता है।',
        examinerNote:
          'Rewarded M.A. structure explicitly addresses: *(1)* Taylor’s *priority escape* from anti-food paralysis, *(2)* Leopold’s *abiotic soil/water* inclusion, *(3)* Regan’s exact *environmental fascism* critique, and *(4)* *pluralist accretion* (`Callicott`).',
        sourceAnchor: 'Taylor (1981); Leopold (1966); Regan (1985)',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Contrast **Peter Singer’s (2002)** utilitarian criterion of **Sentience / Equal Consideration** with **Tom Regan’s (1985)** deontological **"Subject-of-a-Life"** argument for **Animal Rights**.',
        questionHi:
          '**Peter Singer (2002)** के उपयोगितावादी मानदंड **Sentience / Equal Consideration** की तुलना **Tom Regan (1985)** के कर्तव्यवादी (deontological) **"Subject-of-a-Life"** वाले पशु-अधिकार तर्क से करें।',
        keyTermsToInclude: [
          'Jeremy Bentham ("Can they suffer?")',
          'Speciesism & Equal Consideration of Interests',
          'Utilitarian receptacle vs. Equal Inherent Value',
          'Subject-of-a-life (beliefs, memory, future)',
          'Welfare reform/replacement vs. Total Abolition ("empty cages")',
        ],
        answerOutline: [
          'State **Singer’s basis**: **Benthamite sentience** (`capacity for suffering/joy`) → **Equal Consideration of Interests** banning **speciesism** (`though permitting theoretical utilitarian trade-offs or painless replacement`).',
          'State **Regan’s basis**: **Subjects-of-a-life** (`conscious cognitive continuity: beliefs, desires, memory, emotional identity`) hold **equal inherent value** (`as moral patients just like human infants`).',
          'Pinpoint **decisive split**: Singer opposes pain yet faces replaceability/consequentialism; Regan demands **"empty cages, not larger cages"** (`categoric abolition of commercial animal agriculture & lab testing even if painless!`).',
        ],
        modelAnswer:
          'Though **Peter Singer (2002)** and **Tom Regan (1985)** both condemn factory farming and **speciesism** (`deploying the Argument from Marginal Cases to expose arbitrary rationalist exclusions`), their normative foundations clash sharply:\n\n**1. Peter Singer’s Utilitarian Sentientism:** Following Jeremy Bentham (*"Can they suffer?"*), Singer rests moral considerability cleanly on **sentience**—arguing identical suffering deserves **equal consideration of interests** across species (`NOT identical treatment like letting pigs vote!`). However, as a **consequentialist**, Singer treats individuals functionally as sites where pleasure and pain aggregate—rendering utilitarian theory historically vulnerable to permitting painless animal killing (`"replaceability"`) or rare extreme medical experiments if collective pleasure outweighs harm.\n\n**2. Tom Regan’s Deontological Rights Abolitionism:** Rejecting Singer’s `"receptacle"` model, Regan argues mentally complex animals (`mammals >1 year, birds`) with beliefs, desires, memory, emotional life, and future sense are **subjects-of-a-life** holding **equal inherent value** (`on par with human moral patients like infants`). Treating inherently valuable individuals as mere human food or research resources violates basic moral rights **even if performed painlessly**—leading Regan to reject soft welfarist `"happy meat"` tweaks and demand **total abolition: "empty cages, not larger cages."**',
        simpleAnswerHi:
          'दोनों विचारक factory farming और **speciesism** की निंदा करने में साथ हैं (और *Argument from Marginal Cases* का इस्तेमाल करते हैं), लेकिन उनकी नैतिक नींव बिल्कुल अलग है। **Peter Singer** Bentham के सूत्र (*"Can they suffer?"*) के आधार पर **sentience** को कसौटी मानते हैं और **Equal Consideration of Interests** की बात करते हैं—पर उपयोगितावाद के कारण सिद्धांततः अधिक कुल खुशी के लिए ’बदलाव’ या दर्द-रहित कत्ल की गुंजाइश रह जाती है। इसके उलट **Tom Regan** चेतन, याददाश्त और भविष्य की भावना रखने वाले जानवरों को **subjects-of-a-life** मानकर उन्हें अटूट **equal inherent value** देते हैं। यही कारण है कि दोनों का सबसे बड़ा विभाजन **दर्द-रहित कत्ल** पर दिखता है: Regan सुधार नहीं बल्कि **"empty cages" (total abolition)** मांगते हैं।',
        examinerNote:
          'Clearly isolate **Sentience (`Singer`) vs. Subject-of-a-life (`Regan`)** and explain why **painless slaughter** divides them cleanly.',
        sourceAnchor: 'Peter Singer (2002); Tom Regan (1985), In Defense of Animals',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze how the **Argument from Marginal Cases** supports both **Singer** and **Regan**, and evaluate **Regan’s Lifeboat Case** as an internal defense against the charge that equal inherent value leads to absurd paralysis.',
        questionHi:
          'विश्लेषण करें कि **Argument from Marginal Cases** किस प्रकार **Singer** और **Regan** दोनों का समर्थन करता है, और **Regan के Lifeboat Case** का इस आरोप के खिलाफ बचाव के रूप में मूल्यांकन करें कि बराबर inherent value से अव्यावहारिक गतिरोध पैदा होता है।',
        keyTermsToInclude: [
          'Moral agents vs. Moral patients',
          'Species overlap / Marginal cases consistency',
          'Non-arbitrary sentience/subjecthood vs. DNA speciesism',
          'Equal Inherent Value',
          'Lifeboat Exception (comparative harm of death vs. routine exploitation)',
        ],
        answerOutline: [
          'Present the **Argument from Marginal Cases**: why cognitive tests (`language, social contract, higher reason`) disqualify non-human animals *only* at the cost of disqualifying human infants and profoundly disabled adults.',
          'Show why clinging purely to `"Homo sapiens DNA"` after cognitive tests fail exposes naked **speciesism**—proving both human **moral patients** and comparable animals merit direct consideration.',
          'Explain the **Lifeboat Challenge**: critics ask whether equal inherent value bars throwing 1 dog overboard to rescue 4 humans in a sinking boat.',
          'Analyze **Regan’s Reply**: **equal inherent value stays untouched**, yet **death harms humans comparatively more (`fewer vs. vastly richer unrealized life-projects`)**—justifying emergency rescue **strictly in rare life-vs.-life forcing cases**, while keeping commercial exploitation **categorically barred**.',
        ],
        modelAnswer:
          'One of animal ethics’ most formidable dialectical weapons against traditional anthropocentrism is the **Argument from Marginal Cases**, deployed jointly by **Peter Singer (2002)** and **Tom Regan (1985)**.\n\n**1. Breaking Rationalist Species Barriers:** Classical contractarians (`Kant, Hobbes, Rawls`) restrict primary rights strictly to **moral agents** capable of abstract rationality, linguistic contracts, or moral accountability. Yet Singer and Regan demonstrate **species overlap**: adult chimpanzees, dolphins, and pigs unmistakably outstrip newborn human infants or severely cognitively impaired elders in problem-solving and autonomous communication! Either we strip moral standing from vulnerable human **moral patients** (`unthinkable!`), or we concede rationality is **not** a prerequisite for direct moral dignity. Once intellectual thresholds drop away, excluding a chimpanzee purely for lacking *Homo sapiens* chromosomes stands exposed as arbitrary **speciesism**.\n\n**2. Testing the Extreme Edge: Regan’s Lifeboat Case:** If humans and mammals share **equal inherent value**, critics confront Regan with an extreme forced triage: *four humans and one dog occupy a leaky lifeboat holding only four—must we draw random straws (`treating dog and human survival chances 50/50`)?!* Regan refuses that trap *without* abandoning animal equality! He distinguishes **inherent moral worth (`equal across agents and patients`)** from the **magnitude of harm caused by premature death**: because a typical human life holds far richer, complex future opportunities than a canine life, **death inflicts an objectively greater deprivation on any human than on the dog**.\n\n**3. Guarding the Moral Fence:** Crucially, Regan’s Lifeboat concession grants **zero license** for factory farming, fur coats, or routine toxicity experiments! In a sinking boat, all five face inescapable mortal crisis; in a grocery aisle or cosmetics lab, human convenience never remotely equates to mortal loss—leaving **abolition** rock-solid.',
        simpleAnswerHi:
          'सबसे पहले **Argument from Marginal Cases** समझाएं: अगर कोई कहता है कि भाषा, तर्क या सामाजिक अनुबंध की कमी की वजह से जानवरों को अधिकार नहीं मिलने चाहिए, तो यही कसौटी मानव शिशुओं और गंभीर रूप से अक्षम वयस्कों को भी बाहर कर देगी। इसलिए उन्हें सुरक्षा देना और समान स्तर के जानवरों को बाहर रखना शुद्ध **speciesism** साबित होता है। फिर **Lifeboat Challenge** रखें: अगर 4 इंसानों और 1 कुत्ते का बराबर inherent value है, तो क्या कुत्ते को बचाना गलत नहीं होगा? आखिर में **Regan का सटीक उत्तर** लिखें: वे कुत्ते के **inherent value** को कम किए बिना **मौत से होने वाले नुकसान (comparative harm of death)** में फर्क करते हैं—इंसान के लिए मौत ज्यादा संभावनाएं खत्म करती है—और यह केवल दुर्लभ आपातकाल के लिए है, मांस या प्रयोगशाला के लिए नहीं।',
        examinerNote:
          'Explain *precisely* how Regan saves humans in the lifeboat **via comparative death-harm**, NEVER by downgrading the dog’s inherent value.',
        sourceAnchor: 'Peter Singer (2002); Tom Regan (1985)',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Analyze **Veena R. Howard’s (2018)** ethical interpretation of **"The Hawk and the Dove"** (*Mahābhārata* story of **King Śibi**), explaining what it teaches regarding **interspecies *dharma-saṅkaṭa*** and **animal moral standing**.',
        questionHi:
          '*महाभारत* की **"The Hawk and the Dove"** (राजा शिबि) कथा पर **Veena R. Howard (2018)** की नैतिक व्याख्या का विश्लेषण करें, और समझाएं कि यह **interspecies *dharma-saṅkaṭa*** और **animal moral standing** के बारे में क्या सिखाती है।',
        keyTermsToInclude: [
          'Śaraṇāgata-rakṣā (refugee protection duty)',
          'Hawk’s Svadharma & survival right',
          'Dharma-saṅkaṭa (moral impasse)',
          'Animals as articulate ethical speakers',
          'Tipping scale & self-sacrifice (karuṇā / ahiṃsā)',
        ],
        answerOutline: [
          'Summarize the **epic ethical deadlock**: trembling **Dove** claims royal asylum (**śaraṇāgata-rakṣā**); pursuing **Hawk** defends cosmic survival **svadharma** (`starving its chicks violates ahiṃsā toward predators`).',
          'Identify **two distinctive philosophical themes (`Howard 2018`)**: *(1)* **animals appear as articulate philosophical voices** arguing *dharma*, not passive Cartesian objects; *(2)* King Śibi’s **cutting his own flesh (`where the tiny dove outweighs strips until Śibi gives his whole body`)** reveals **non-calculable worth of vulnerable life** over utilitarian substitution.',
          'Conclude why the parable teaches **self-restraint and compassion** rather than human ecological policing.',
        ],
        modelAnswer:
          'In *"Lessons from ‘The Hawk and the Dove’"* (*Sophia* 57(1), 2018), **Veena R. Howard** turns to **King Śibi’s** famed *Mahābhārata* trial (`Śyena–Kapota`) as an extraordinary classical meditation on interspecies **dharma-saṅkaṭa** (`agonizing collision of legitimate moral duties`).\n\nWhen a panicked dove lands in Śibi’s lap claiming royal sanctuary (**śaraṇāgata-rakṣā**), the pursuing hawk refuses to back down passively: both animals converse directly as **articulate philosophical interlocutors**, not mute Cartesian machines! The hawk argues compellingly from **svadharma**—by robbing predators of divinely ordained prey, Śibi starves the hawk and its innocent nestlings. Neither bird represents evil; protecting one harms the other.\n\n**Ethical Significance:** Rather than calculating coldly *"is a dove or a hawk worth more?"* (`Baxter/utilitarian trade-off`), Śibi accepts personal cost—slicing his own royal flesh onto the scale to equal the dove’s weight. When the tiny fragile dove mysteriously **outweighs massive strips of royal flesh** until Śibi offers his entire body, the epic subverts **anthropocentric biological hierarchy**: a tiny threatened non-human life carries **incomparable moral gravity**, calling human moral agents not to play tyrant over wild ecosystems, but to practice fearless compassion (**karuṇā**) and self-sacrifice (**ahiṃsā**).',
        simpleAnswerHi:
          'सबसे पहले इस महाकाव्य की नैतिक दुविधा को संक्षेप में रखें: एक डरा हुआ कबूतर राजा शिबि से शरण मांगता है (**śaraṇāgata-rakṣā**), वहीं पीछा करने वाला बाज भी अपने और अपने भूखे बच्चों के लिए प्राकृतिक शिकार (**svadharma**) की वैध दलील देता है। इसके बाद Howard (2018) द्वारा उजागर की गई **दो खास दार्शनिक बातें** लिखें: *(1)* यहाँ जानवर केवल मूक शिकार नहीं बल्कि धर्म पर बहस करने वाले **सचेत दार्शनिक वक्ता** हैं, और *(2)* तराजू पर छोटे कबूतर का राजा के मांस से भारी पड़ना दिखाता है कि किसी भी छोटे जीवन का मूल्य भौतिक तौल या लागत-फायदे से नहीं नापा जा सकता। अंत में बताएं कि यह कथा जंगली शिकार पर रोक लगाने के बजाय इंसान को **आत्म-संयम और करुणा** का पाठ पढ़ाती है।',
        examinerNote:
          'Check that both **Hawk’s valid *svadharma* argument** and the **symbolic weight-scale insight** are clearly stated.',
        sourceAnchor: 'Veena R. Howard (2018), Sophia 57(1): 119–131',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Evaluate the resources, internal paradoxes, and contemporary global relevance of **Indian Environmental & Animal Philosophy** (`George A. James 2014` & `Veena R. Howard 2018`), placing South Asian concepts (**Ṛta, Bhūmi-Sūkta, Ahiṃsā, Pratītyasamutpāda, King Śibi, Gandhian Aparigraha**) into systematic dialogue with **Western frameworks (`Baxter, Taylor, Leopold, Singer, Regan`)**.',
        questionHi:
          '**Indian Environmental & Animal Philosophy** (`George A. James 2014` और `Veena R. Howard 2018`) के संसाधनों, आंतरिक विरोधाभासों और समकालीन वैश्विक प्रासंगिकता का मूल्यांकन करें—दक्षिण एशियाई अवधारणाओं (**Ṛta, Bhūmi-Sūkta, Ahiṃsā, Pratītyasamutpāda, King Śibi, Gandhian Aparigraha**) को **पश्चिमी ढांचों (`Baxter, Taylor, Leopold, Singer, Regan`)** के साथ व्यवस्थित संवाद में रखते हुए।',
        keyTermsToInclude: [
          'Vedic Ṛta & Bhūmi-Sūkta (Atharvaveda XII.1)',
          'Jain ekendriya ahiṃsā & Buddhist pratītyasamutpāda',
          'Sacred-vs.-Polluted Paradox (Lance Nelson Advaita critique vs. Bhakti/Viśiṣṭādvaita)',
          'Mahābhārata Dharma-Saṅkaṭa (King Śibi / Howard 2018)',
          'Gandhian Aparigraha & Chipko resistance',
          'Cross-dialogue: Taylor/Leopold/Singer/Regan/Baxter',
        ],
        answerOutline: [
          '**Introduction**: Moving beyond Western parochialism—examining why Indian traditions offer *both* deep conceptual allies *and* candid warnings against mistaking sacred rhetoric for material conservation.',
          '**Part 1 — Classical Indian Ecological Resources (`James 2014`)**: Trace *(i)* Vedic cosmic order (`Ṛta` + *Bhūmi-Sūkta* sustainable care), *(ii)* Jain universal *ahiṃsā* (`ekendriya` living water/plants echoing **Taylor’s biocentrism**), *(iii)* Buddhist *pratītyasamutpāda* (`relational interdependence echoing **Leopold’s biotic web**`), and *(iv)* **Gandhi’s *aparigraha* (`"need vs. greed"`)** & **Chipko**.',
          '**Part 2 — The Sacred-vs.-Polluted Paradox**: Engage **Lance Nelson’s** critique (`world-denying māyā detachment`) + ritual-purity illusions leaving **Yamunā/Gaṅgā** contaminated (`requiring Viśiṣṭādvaita cosmos-as-divine-body & Bhakti material accountability`).',
          '**Part 3 — Animal Dharma Beyond Utilitarianism & Rights (`Howard 2018`)**: Contrast **Baxter** (`market utility`), **Singer** (`pleasure–pain calculation`), and **Regan** (`individual rights vs. lifeboat limits`) directly with **King Śibi’s *Hawk & Dove*** (`articulate animal interlocutors, svadharma conflict, self-sacrifice flipping human "superiority" into heightened duty of protection`).',
          '**Conclusion**: A resilient cross-cultural synthesis uniting **ecological interdependence (`Leopold + Pratītyasamutpāda`), individual non-cruelty (`Regan/Taylor + Jain Ahiṃsā`), civic accountability (`beyond passive ritual purity`), and Gandhian restraint**.',
        ],
        modelAnswer:
          '**1. Re-Framing Planetary Ethics Cross-Culturally:** Western environmental and animal ethics historically marched outward along an evolutionary staircase—struggling first to defeat **William Baxter’s** economic anthropocentrism, then debating whether individual life (**Paul Taylor, Tom Regan**), sentient suffering (**Peter Singer**), or holistic ecosystems (**Aldo Leopold**) hold supreme worth. Pairing **George A. James (2014)** and **Veena R. Howard (2018)** puts South Asia’s millennia-old treatises and epic narratives into rigorous, unsentimental conversation with those exact Western debates.\n\n**2. Classical Indian Foundations & Western Structural Kinship (`James 2014`):**\n- **Vedic Cosmic Harmony (`Ṛta` & *Bhūmi-Sūkta*):** *Atharvaveda* XII.1 addresses Mother Earth (*Pṛthivī*) directly as fragile living home rather than dead Newtonian matter, praying: *"Whatever I dig from thee, O Earth, may that quickly grow back; let me not strike thy vital spots"*—anticipating sustainable ecological limits centuries before Leopold.\n- **Jain *Ahiṃsā* & Taylor’s Biocentrism:** Long before **Paul Taylor’s (1981)** *teleological centers of life*, Jain ontology identified **single-sense (`ekendriya`) life forms** permeating earth, water, fire, air, and vegetation—commanding uncompromising **ahiṃsā** even toward silent non-sentient organisms!\n- **Buddhist *Pratītyasamutpāda* & Leopold’s Land Pyramid:** Dependent co-arising dissolves the mythical sovereign ego conquering nature from outside—echoing **Leopold’s (1966)** shift transforming *Homo sapiens* into **"plain member and citizen"** inside an interconnected web.\n- **Gandhi & *Chipko* Against Market Appetite (`Baxter` Counter):** Where **William Baxter (1994)** treats unlimited human consumption preference as an unchallengeable starting baseline (`optimizing pollution around market growth`), **Gandhian *aparigraha*** (*"Earth provides enough for everyone’s need, never everyone’s greed"*) and peasant women hugging trees during **Chipko** challenge consumption appetite itself at the root!\n\n**3. Resisting Romanticism: The Sacred-vs.-Polluted Paradox:** Crucially, **George A. James (2014)** refuses nostalgic myths pretending ancient hymns cured modern India. Confronting **deadly sewage choking venerated rivers (`Yamunā, Gaṅgā`)** alongside **Lance Nelson’s** sharp warning about **world-negating *Advaita māyā***, James pinpoints an acute hazard: **when sacredness means purely invisible *ritual purity* ("Ganga Maa transcends physical grime"), devotion insulates polluters against ecological urgency!** Activating Indian ethics today demands **world-affirming *Viśiṣṭādvaita* (`universe as sacred body of God`), *Bhakti* bodily care (`Haberman, Narayanan`), and concrete civic sanitation**, never passive chanting.\n\n**4. Animal Ethics Beyond Cold Utility & Contracts: King Śibi (`Veena Howard 2018`):** In **Unit 3**, **Singer** battles utilitarian replaceability while **Regan** defends individual rights inside extreme *Lifeboat* edge cases. **Veena R. Howard (2018)** shows how the *Mahābhārata’s* **"Hawk and Dove"** parable reframes non-human ethics altogether:\n- Unlike Cartesian mute objects needing humans to champion them through *Marginal Cases*, **both Dove and Hawk argue sophisticated *dharma* directly**.\n- Unlike **Baxter’s pricing** or **utilitarian calculation**, **King Śibi refuses to trade off one innocent bird against another**; when refugee protection (**śaraṇāgata-rakṣā**) collides against the Hawk’s natural predation (**svadharma**), Śibi steps onto the scale himself—watching the tiny Dove miraculously outweigh strips of royal thigh until he offers **his whole self**!\n- Notice the revolutionary inversion: where Western dominionism used human uniqueness as **license to dominate ("people > penguins")**, epic *dharma* turns higher human moral reflection into a **heavier duty of self-sacrifice, protection, and non-violent mercy (`karuṇā`)**.\n\n**5. Global Verdict:** Synthesizing DSE 7 yields a uniquely mature planetary ethic—combining **Leopold’s/Buddhist systemic holism**, **Taylor’s/Jain respect for individual life**, **Regan’s inviolable shield against commercial animal cruelty (`"empty cages"`)**, **King Śibi’s compassionate humility**, and **Gandhian *aparigraha* allied cleanly with grounded civic material activism**.',
        simpleAnswerHi:
          'शुरुआत पश्चिमी संकीर्णता से बाहर निकलकर एक अंतर-सांस्कृतिक संवाद की जरूरत से करें। पहले भाग में **James (2014)** के जरिए भारत के समृद्ध पारिस्थितिक संसाधनों—**Ṛta और Bhūmi-Sūkta**, जैन **ahiṃsā (ekendriya)** जो Taylor से जुड़ता है, बौद्ध **Pratītyasamutpāda** जो Leopold के करीब है, और गांधीजी का **aparigraha** (Baxter के उपभोग के खिलाफ)—को प्रस्तुत करें। दूसरे भाग में **Sacred-vs.-Polluted Paradox** और **Lance Nelson** की *māyā* वाली चेतावनी पर ईमानदार समीक्षा करें कि कैसे कर्मकांडी शुद्धता नदी की सफाई से कट गई। तीसरे भाग में **Howard (2018)** की राजा शिबि कथा को Singer और Regan से जोड़कर दिखाएं कि कैसे जानवरों को सीधे *dharma*-वक्ता माना गया। निष्कर्ष में एक ऐसा संतुलित वैश्विक मॉडल बनाएं जो भारतीय आध्यात्मिक-सामुदायिक जड़ों को व्यावहारिक नीति और भौतिक न्याय से जोड़े।',
        examinerNote:
          'A truly distinction-level 20-mark conclusion balances **deep appreciation (`Ṛta, Jain ekendriya, Pratītyasamutpāda, Śibi, Chipko`)** cleanly alongside **critical realism (`Lance Nelson’s māyā critique, Yamunā ritual-purity paradox`)** and tight comparisons to **all four Units**.',
        sourceAnchor: 'Full DSE 7 Synthesis: Nelson (2004), Baxter (1994), Taylor (1981), Leopold (1966), Singer (2002), Regan (1985), James (2014), Howard (2018)',
      },
    ],
  },
};

export default suite;
