import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_52',
  code: 'DSE 52',
  semester: 4,
  title: 'Philosophy of Technology',
  guideWords: 'GESTELL — TECHNOSCIENCE — DEVICE PARADIGM — LIFEWORLD',
  orientation: {
    simpleOverview:
      'Pick up your smartphone for a moment: is it just a neutral plastic hammer you control whenever you want, or does it quietly redesign how you sleep, vote, remember, and treat friends? Philosophy of Technology refuses the lazy slogan that ’tools are neutral and only users matter.’ Across four units, you begin with Martin Heidegger’s famous warning that modern technology treats forests, rivers, and even human attention as ’standing-reserve’ fuel—alongside Andrew Feenberg’s hopeful plan to democratize tech design. Next, you ask whether modern science and engineering have fused into ’technoscience’ and whether experts should rule society. Finally, you examine Albert Borgmann’s push for meaningful rituals over instant convenience, Shannon Vallor’s digital virtues, Don Ihde’s bodily mediation, and Bernard Stiegler’s claim that humans have been shaped by tools from day one.',
    simpleOverviewHi:
      'ज़रा एक पल के लिए अपना स्मार्टफोन हाथ में लेकर सोचिए: क्या यह सिर्फ एक प्लास्टिक के हथौड़े जैसा तटस्थ औज़ार है जिसे आप जब चाहें चलाते हैं, या यह चुपचाप तय कर रहा है कि आप कब सोते हैं, किसे वोट देते हैं, क्या याद रखते हैं और दोस्तों से कैसे बात करते हैं? **Philosophy of Technology** इस आसान जुमले को नहीं मानती कि ’औज़ार तो तटस्थ होते हैं, बस इस्तेमाल करने वाले अच्छे-बुरे होते हैं’। इन चार units में आप सबसे पहले **Martin Heidegger** की चेतावनी पढ़ेंगे कि आधुनिक तकनीक जंगल, नदी और इंसानी ध्यान को भी बस खर्च करने वाले ईंधन (`standing-reserve`) में बदल देती है — और इसके जवाब में **Andrew Feenberg** का योजना-पत्र देखेंगे कि आम लोग तकनीकी डिज़ाइन को लोकतांत्रिक बना सकते हैं। फिर आप **technoscience** और विशेषज्ञों के राज (**technocracy**) पर सवाल उठाएंगे, और आखिर में Albert Borgmann, Shannon Vallor, Don Ihde और Bernard Stiegler के साथ समझेंगे कि सुविधा, डिजिटल गुण, शारीरिक अनुभव और हमारी याददाश्त तकनीक से किस तरह बुनी हुई हैं।',
    whatIsIt:
      '**Philosophy of Technology (`DU DSE 52 / CBCS PHIL 434`, 4 Credits)** investigates what technology *is*, how it reshapes scientific inquiry and democratic politics, and how artifacts mediate human perception, moral character, and historical memory. Far from treating technology as a mere collection of neutral tools, the course traces the shift from classical existential critiques (**Martin Heidegger’s** *Gestell*, **Albert Borgmann’s** *device paradigm*) and critical theory (**Andrew Feenberg’s** *technical code*) to contemporary studies of **technoscience** (**Bernadette Bensaude-Vincent & Sacha Loeve**), **technocracy** (**Val Dusek**), **technomoral virtues** (**Shannon Vallor**), **postphenomenology** (**Don Ihde / Peter-Paul Verbeek**), and **originary technicity** (**Bernard Stiegler**).',
    whyItMatters:
      'Every major debate of the twenty-first century—algorithmic governance, social media polarization, climate engineering, biomedical enhancement, and AI—turns on four foundational questions posed in this paper: *(1)* Is technology a value-neutral instrument we control, an autonomous destiny that “enframes” nature and humanity as standing-reserve (`Heidegger`), or a politically contested design space (`Feenberg`)? *(2)* When science no longer merely *observes* nature from afar but constructs the phenomena it investigates (`Bensaude-Vincent & Loeve`), how do we prevent expert **technocracy** (`Dusek`) from replacing democratic deliberation? *(3)* Why do effortless digital and consumer **devices** (`Borgmann`) quietly erode civic life, and what **technomoral virtues** (`Vallor`) are needed to flourish amid algorithmic opacity? *(4)* Do tools merely sit *outside* a pre-existing human subject, or do technologies co-constitute our lifeworld (`Ihde / Verbeek`) and serve as the very origin of human time and memory (`Stiegler`)?',
    unitArc:
      '**Unit 1 (*Introduction*)** establishes the ontological and political foundations of technology by contrasting instrumental, substantive (**Heidegger 1977**), and critical-constructivist (**Dusek 2006; Feenberg 2002**) theories. **Unit 2 (*Science and Technology*)** dismantles the naive “pure science → applied technology” hierarchy via **Bensaude-Vincent & Loeve’s (2018)** philosophy of **technosciences** and exposes the democratic pitfalls of **technocracy** (**Dusek 2006**). **Unit 3 (*Technology and Society*)** brings technology directly into ethics and political philosophy through **Borgmann’s (1984)** critique of liberal neutrality under the **device paradigm** and **Vallor’s (2016)** virtue-ethical framework for **new social media**. **Unit 4 (*Technology and Lifeworld*)** shifts to lived human experience, contrasting **Verbeek’s (2001)** empirical-turn account of **Don Ihde’s** technological mediation with **Stiegler’s (1998)** deconstructive genealogy of **originary technicity** (*The Fault of Epimetheus*).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Theories, Technoscience & Device Intuition',
        competency:
          'Distinguish instrumentalism, substantivism, and critical theory (`Dusek 2006; Feenberg 2002`), state Heidegger’s contrast between *poiēsis* and *Gestell*, explain why “technoscience” rejects the linear applied-science model (`Bensaude-Vincent & Loeve 2018`), and identify Borgmann’s distinction between a *device* and a *focal thing*.',
        diagnosticCheck:
          'Why is the common-sense claim “a hammer or smartphone is just a neutral tool whose morality depends solely on its user” both *correct* yet philosophically inadequate according to Heidegger and Feenberg?',
      },
      {
        tier: 'Intermediate',
        focus: 'Textual Mechanisms: *Gestell*, Technocracy, Liberal Neutrality & Mediation',
        competency:
          'Trace Heidegger’s derivation of *Bestand* (standing-reserve) from *Herausfordern* (challenging-forth), analyze Dusek’s critique of technocratic governance, reconstruct Borgmann’s irony of liberal democracy under the device paradigm, and map Ihde’s four human–technology–world relations (`Verbeek 2001`).',
        diagnosticCheck:
          'How do Ihde’s *embodiment* relations `(Human–Tech) → World` differ structurally from *hermeneutic* relations `Human → (Tech–World)`, and what happens to perception in each?',
      },
      {
        tier: 'Advanced',
        focus: 'Critical Dialectics: Technical Codes, Technomoral Virtues & Empirical Turn',
        competency:
          'Evaluate Feenberg’s two-level *instrumentalization theory* (`primary` vs. `secondary`) and *subversive rationalization*, defend Vallor’s turn to Aristotelian/Confucian/Buddhist **technomoral virtues** under *acute technosocial opacity*, and stage the debate between Heidegger’s monolithic *Technology* and Ihde’s concrete *multistability*.',
        diagnosticCheck:
          'Why does Feenberg argue that “efficiency” is never a purely technical criterion, and how does his concept of a *technical code* avoid both naive neutrality and Heideggerian fatalism?',
      },
      {
        tier: 'Expert',
        focus: 'Ontological Nuances: Phenomenotechnique, Epiphylogenesis & Exam Traps',
        competency:
          'Synthesize Bensaude-Vincent & Loeve’s non-reductionist ontology of technoscientific objects with Bachelard’s *phenomenotechnique*, and analyze Stiegler’s *epiphylogenesis* (`The Fault of Epimetheus`)—explaining why technics is neither a post-hoc tool nor an empirical accident, but the constitutive exteriorization of human temporality itself.',
        diagnosticCheck:
          'Why does Stiegler claim that Heidegger’s dismissal of the merely “instrumental” overlooks how *tekhnē* already constitutes *Dasein’s* temporal horizon as *tertiary retention*?',
      },
    ],
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Unit 1 examines the definition, conceptualization, and competing theoretical frameworks of technology. Starting from **Val Dusek’s (2006, pp. 26–36)** analytical taxonomy (technology as hardware, rules, and system) and the triadic debate across instrumentalism, determinism/substantivism, and social constructivism, it moves into **Martin Heidegger’s (1977, pp. 3–35)** ontological inquiry into *The Question Concerning Technology* (*alētheia*, *poiēsis*, *Herausfordern*, *Bestand*, and *Gestell*) and **Andrew Feenberg’s (2002, pp. 67–82, 146–153)** *Critical Theory of Technology* (technical codes, formal bias, primary/secondary instrumentalization, and democratic rationalization).',
      simpleIntro:
        'We usually assume technology is just a bag of neutral gadgets: a knife can slice bread or hurt someone, and that’s all there is to it. Yet look how differently you spend evenings now compared to twenty years ago! This opening unit contrasts three big ways of understanding technology—instrumental (neutral tools), substantive (technology has its own runaway logic), and critical (design reflects power, yet can be reshaped). You read Martin Heidegger’s profound essay asking what the ’essence’ of technology truly is, Val Dusek’s clear map of rival theories, and Andrew Feenberg showing how ordinary citizens can push back against unfair ’technical codes.’',
      simpleIntroHi:
        'हम आम तौर पर तकनीक को तटस्थ गैजेट्स का एक झोला समझते हैं: चाकू से सब्जी भी काट सकते हैं और किसी को चोट भी पहुंचा सकते हैं, बस इतना ही। लेकिन ज़रा सोचिए कि बीस साल पहले की तुलना में आज आपकी शामें कितनी अलग तरीके से बीतती हैं! यह शुरुआती unit तकनीक को समझने के तीन बड़े नजरियों में फर्क करता है — **instrumental** (तटस्थ औज़ार), **substantive** (तकनीक की अपनी बेकाबू चाल), और **critical** (डिज़ाइन में सत्ता छिपी होती है, पर उसे बदला जा सकता है)। आप Heidegger का गहरा निबंध, Val Dusek का साफ नक्शा, और Feenberg का तरीका पढ़ेंगे कि आम नागरिक गलत **’technical codes’** के खिलाफ कैसे आवाज़ उठा सकते हैं।',
      readingGuides: [
        {
          citation: 'Heidegger, M. (1977) — The Question Concerning Technology',
          simpleTakeaway:
            'A wooden windmill lets the wind blow naturally, whereas a hydroelectric dam forces a river to stay on standby as stored kilowatts. Heidegger says modern technology’s true essence is not wires and steel, but a mindset (’Enframing’ / Gestell) that sees the whole world—and even people—only as raw stock waiting to be optimized.',
          deepInsight:
            'Heidegger argues the essence of technology is nothing technological, contrasting ancient poiēsis (bringing-forth) with modern ’challenging-forth,’ which reduces nature to Bestand (’standing-reserve’) under the destiny of Gestell (Enframing). Yet recognizing this framing opens a ’saving power’ through poetic openness rather than Luddite rejection.',
          simpleTakeawayHi:
            'लकड़ी की पवनचक्की हवा को अपने हिसाब से बहने देती है, जबकि एक बड़ा हाइड्रोइलेक्ट्रिक बांध नदी को रोककर उससे बिजली का भंडार निचोड़ने पर मजबूर करता है। Heidegger कहते हैं कि आधुनिक तकनीक का असली सार तार और लोहा नहीं, बल्कि एक नजरिया (**Enframing / `Gestell`**) है जो पूरी प्रकृति — और खुद इंसान — को सिर्फ इस्तेमाल होने वाले कच्चे माल के रूप में देखता है।',
          deepInsightHi:
            'Heidegger तर्क देते हैं कि तकनीक का सार कोई तकनीकी चीज़ नहीं है; वे प्राचीन **poiēsis** (प्राकृतिक ढंग से प्रकट होना) की तुलना आधुनिक **challenging-forth** से करते हैं जो **Gestell** के तहत दुनिया को **Bestand (`standing-reserve`)** बना देता है। हालांकि इस खतरे को पहचान लेना ही यांत्रिक विरोध से अलग एक **saving power** का रास्ता भी खोलता है।',
        },
        {
          citation: 'Dusek, V. (2006) — Philosophy of Technology: An Introduction (pp. 26–36)',
          simpleTakeaway:
            'Do we steer our gadgets, or do our gadgets steer us? Val Dusek maps out the main camps in clear terms: ’instrumentalists’ say tools are neutral helpers; ’determinists’ say machines reshape society on their own; and ’social constructivists’ point out that human politics, profits, and debates influence which designs win out.',
          deepInsight:
            'Dusek introduces foundational taxonomies—instrumental, substantive/determinist, and social-constructivist/critical theories—clarifying how debates over technological autonomy versus human agency frame contemporary ethics, policy, and engineering studies.',
          simpleTakeawayHi:
            'क्या हम अपने गैजेट्स को चलाते हैं, या गैजेट्स हमें चलाते हैं? Val Dusek इस बहस के मुख्य खेमों का साफ नक्शा खींचते हैं: **instrumentalists** कहते हैं कि औज़ार तटस्थ मददगार हैं; **determinists** कहते हैं कि मशीनें अपने आप समाज को बदलती हैं; और **social constructivists** दिखाते हैं कि राजनीति, मुनाफा और बहसें तय करती हैं कि कौन-सा डिज़ाइन जीतेगा।',
          deepInsightHi:
            'Dusek **instrumental**, **substantive/determinist**, और **social-constructivist/critical** सिद्धांतों का बुनियादी वर्गीकरण समझाते हैं — यह स्पष्ट करते हुए कि तकनीक की अपनी स्वायत्तता बनाम इंसान के चुनाव की बहस आज की नीतियों, नैतिकता और इंजीनियरिंग अध्ययन को कैसे दिशा देती है।',
        },
        {
          citation: 'Feenberg, A. (2002) — Critical Theory of Technology',
          simpleTakeaway:
            'If an apartment door is built too narrow for wheelchairs, it silently discriminates without ever passing an explicit rule. Andrew Feenberg calls these hidden social choices ’technical codes’—and argues that technology is neither neutral nor hopeless fate, because workers, patients, and users can push to redesign fairer systems.',
          deepInsight:
            'Bridging Marcuse and science-and-technology studies, Feenberg critiques both neutralist instrumentalism and Heideggerian fatalism. By introducing ’formal bias’ and ’technical code,’ he demonstrates how capitalist power embeds values into efficiency standards—and how ’democratic rationalization’ enables subaltern agency to reshape technical design.',
          simpleTakeawayHi:
            'अगर किसी इमारत का दरवाज़ा व्हीलचेयर के लिए बहुत संकरा बनाया जाए, तो वह बिना कोई कानून बनाए ही भेदभाव करता है। Andrew Feenberg इन छिपे हुए सामाजिक फैसलों को **’technical codes’** कहते हैं — और दिखाते हैं कि तकनीक न तो तटस्थ है और न ही अटल किस्मत, क्योंकि मज़दूर, मरीज़ और आम उपयोगकर्ता मिलकर इसे ज़्यादा न्यायपूर्ण तरीके से फिर से डिज़ाइन करवा सकते हैं।',
          deepInsightHi:
            'Marcuse और STS को जोड़ते हुए Feenberg तटस्थ **instrumentalism** और Heideggerian निराशावाद दोनों की आलोचना करते हैं। **Formal bias** और **technical code** की अवधारणाओं से वे दिखाते हैं कि पूंजीवादी सत्ता ’efficiency’ के नाम पर अपने मूल्य डिज़ाइन में भरती है — जिसे **democratic rationalization** से बदला जा सकता है।',
        },
      ],
      concepts: [
        {
          id: 'sem4_dse52_u1_c1',
          name: 'Instrumental, Substantive, and Critical Theories of Technology (Dusek 2006 & Feenberg 2002)',
          tier: 'Basic',
          simpleBasicsHi:
            'दार्शनिक तकनीक के सिद्धांतों को दो सवालों पर बांटते हैं: क्या इंसान तकनीक को काबू में रखता है या तकनीक इंसान को (**autonomy**), और क्या तकनीक नैतिक रूप से तटस्थ है या उसमें मूल्य भरे होते हैं (**value-neutrality**)? ’बंदूकें नहीं मारतीं, लोग मारते हैं’ वाला विचार **Instrumentalism** है, जबकि यह सोचना कि स्मार्टफोन या कोयला संयंत्र खुद हमारे जीवन की दिशा तय कर देते हैं, **Substantivism** के करीब जाता है।',
          simpleDeepHi:
            '**Dusek (2006, pp. 26–36)** दिखाते हैं कि तकनीक को सिर्फ ’हार्डवेयर’ कहना अधूरा है — एयर ट्रैफिक कंट्रोल और नियमों के बिना हवाई जहाज नहीं उड़ सकता, इसलिए तकनीक में **software/rules** और सामाजिक सिस्टम भी शामिल हैं। इस आधार पर 2×2 मैट्रिक्स में **Instrumentalism** (तटस्थ+नियंत्रित), **Determinism** (तटस्थ+स्वायत्त), **Substantivism** (मूल्य-युक्त+स्वायत्त), और **Critical Theory** (मूल्य-युक्त+परिवर्तनशील) को अलग समझा जा सकता है।',
          layer1_whatIsIt:
            'Philosophers classify views of technology along two axes—**autonomy** (do humans control technology or does it control us?) and **value-neutrality** (is technology morally neutral or inherently value-laden?). **Instrumentalism** treats technology as neutral tools under human control; **Substantivism** sees technology as an autonomous, value-shaping force that overrides human ends; **Critical Theory** (`Feenberg 2002`) argues technology is value-laden yet *not* autonomous, because social struggles shape its very design.',
          layer2_whyItMattersAndAnalogy:
            'Think of the debate over the slogan “Guns don’t kill people; people kill people.” An *instrumentalist* agrees completely: a firearm, a smartphone, or a coal plant is just passive hardware whose value depends on user intent. A *substantivist* replies that a society organized around automobiles, surveillance platforms, or nuclear weapons reshapes human habits and politics regardless of individual goodwill. *Critical theory* adds the crucial third step: cities were not fated to be car-centric or platforms surveillance-driven—those designs encoded specific corporate and political interests, and citizens can struggle to redesign them.',
          layer3_deepMechanism:
            '1. **Dusek (2006, pp. 26–36)** begins by showing why defining technology narrowly as **“hardware”** (tools and machines) fails: an airplane without air-traffic control, pilot training, and legal rules cannot fly. Hence technology must also be analyzed as **rules/software** and, more comprehensively, as a **technological system** (`hardware + human skills + organizational rules`).\n2. **Feenberg (2002)** builds a four-quadrant matrix along `Neutral vs. Value-Laden` and `Humanly Controlled vs. Autonomous`: **Instrumentalism** (`Neutral + Controlled`), **Determinism** (`Neutral + Autonomous`—history driven by an inevitable linear path of technical progress), **Substantivism** (`Value-Laden + Autonomous`—e.g., Ellul and late Heidegger), and **Critical Theory** (`Value-Laden + Humanly Controlled/Contestable`).\n3. Because technology is a socio-technical system rather than brute hardware, **values enter at the level of technical design**, yet **underdetermination** (multiple technically workable designs exist for any artifact) keeps democratic choice alive.',
          layer4_dialecticalObjections:
            '**Instrumentalist objection:** A hammer can build a shelter or commit murder, proving tools are strictly neutral means.\n**Critical/Substantive reply (`Dusek & Feenberg`):** While an isolated hammer seems multi-purpose, large-scale technological systems (`factory assembly lines, algorithmic credit scoring, surveillance networks`) structurally constrain possible actions, distribute power asymmetrically, and enforce specific forms of life—neutrality is an illusion of looking at isolated artifacts outside their system.\n**Substantivist objection:** Democratic reform merely swaps managers inside the same technological apparatus of domination.\n**Feenberg’s reply:** Treating “Technology” as a monolithic essence commits the **essentialist fallacy** and breeds fatalism, ignoring historical victories where worker, patient, or environmental movements forced genuine technical redesigns.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap:** Students routinely confuse **Technological Determinism** with **Substantivism**. Both regard technology as *autonomous* (beyond easy political control), but **Determinism** (classic orthodox Marxism’s productive-forces reading or modernization theory) views technology as *value-neutral* progress driving social change, whereas **Substantivism** (Heidegger, Ellul) views technology as *substantively value-laden*—an overarching cultural/ontological commitment to efficiency and domination that corrupts human meaning.',
          primarySource: 'Dusek (2006), pp. 26–36; Feenberg (2002), pp. 67–82',
          recallAnchor:
            '2×2 Matrix: Instrumental (Neutral+Controlled) | Determinism (Neutral+Autonomous) | Substantivism (Value-Laden+Autonomous) | Critical Theory (Value-Laden+Contestable).',
        },
        {
          id: 'sem4_dse52_u1_c2',
          name: 'Heidegger’s Essence of Technology: Poiēsis, Challenging-Forth, Bestand, and Gestell',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Martin Heidegger (1977)** का प्रसिद्ध वाक्य है कि ’तकनीक का सार कोई तकनीकी चीज़ नहीं है’। एक पुरानी पवनचक्की या पत्थर का पुल नदी और हवा के साथ तालमेल रखता है, जबकि एक आधुनिक हाइड्रोइलेक्ट्रिक बांध पूरी राइन नदी को बस बिजली बनाने की टंकी में बदल देता है — यही आधुनिक नज़रिया दुनिया को खुलेपन के बजाय सिर्फ उपयोग के लिए तैयार स्टॉक समझता है।',
          simpleDeepHi:
            '**Heidegger (1977, pp. 3–35)** के अनुसार ’तकनीक एक साधन है’ यह कहना सतही तौर पर सही (*richtig*) है, लेकिन गहराई से सच (*wahr*) नहीं। तकनीक **alētheia (revealing)** का एक तरीका है: प्राचीन **poiēsis** चीज़ों को खिलने देता था, जबकि आधुनिक **Herausfordern (`challenging-forth`)** **Gestell (Enframing)** के अधीन सब कुछ को **Bestand (`standing-reserve`)** यानी हर समय ऑर्डर पर हाज़िर संसाधन बना देता है।',
          layer1_whatIsIt:
            'In *The Question Concerning Technology* (`1977, pp. 3–35`), **Martin Heidegger** argues that “the essence of technology is by no means anything technological.” Technology is not merely an instrument (`means to an end`) nor a human activity; at a deeper ontological level, it is a **mode of revealing (*alētheia* / unconcealment)**. Modern technology reveals reality not gently like ancient craft (*poiēsis*), but through an aggressive **challenging-forth (*Herausfordern*)** that reduces both nature and humanity to **standing-reserve (*Bestand*)** under the sway of **Enframing (*Gestell*)**.',
          layer2_whyItMattersAndAnalogy:
            'Compare an old wooden windmill or a stone bridge over the Rhine with a modern hydroelectric dam. The windmill entrusts itself to the blowing wind without stockpiling energy; the bridge lets the river remain a river while gathering its banks. By contrast, the hydroelectric plant *sets upon* the Rhine, forcing it to supply water pressure, transforming the river into an energy reserve—and even into a tourist-industry attraction (“standing-reserve” for vacationers). When everything—forests, soil, rivers, and eventually “human resources”—shows up solely as an optimizable resource on call for further ordering, we lose the capacity to encounter anything as having intrinsic presence.',
          layer3_deepMechanism:
            '1. **Correct vs. True:** Heidegger concedes the instrumental/anthropological definition (“technology is a means to an end and a human activity”) is **correct (*richtig*)**—it accurately describes superficial features—yet it is not yet **true (*wahr*)** because it fails to uncover *what makes instrumentality possible*.\n2. **Four Causes & *Poiēsis*:** Reinterpreting Aristotle’s four causes (*material, formal, final, efficient*) through the silver chalice, Heidegger reads causality as *indebtedness* (*Verschulden*) that brings something concealed into appearance—a **bringing-forth (*poiēsis*)**, which is a mode of **truth as unconcealment (*alētheia*)**.\n3. **Modern *Herausfordern* & *Bestand*:** Modern technology still reveals, yet via **challenging-forth (*Herausfordern*)**—extracting, storing, and unlocking energy for maximal yield at minimum expense. Anything revealed this way ceases even to be an independent *object* (*Gegenstand* standing over against a subject) and becomes **standing-reserve (*Bestand*)**, mere inventory waiting on call.\n4. ***Gestell* (Enframing) & the Saving Power:** The gathering of that challenging claim upon humanity is **Enframing (*Gestell*)**, our historical **destining (*Geschick*)**. Its supreme danger is twofold: humans risk reducing themselves to *Bestand*, while paradoxically mistaking the whole world for mere human construct. Yet quoting Hölderlin (*“Where danger is, grows the saving power also”*), Heidegger notes that recognizing *Gestell* as one historical *sending of revealing*—rather than eternal reality—opens space for a freer relation via reflection and *poiēsis*/art.',
          layer4_dialecticalObjections:
            '**Critical Theory / Empirical-Turn objection (`Feenberg 2002; Verbeek 2001`):** Heidegger treats all modern technologies—from nuclear reactors to medical syringes or bicycles—as manifestations of a single, undifferentiated ontological destiny (*Gestell*), leaving no principled room to distinguish liberating democratic technologies from oppressive ones.\n**Heideggerian counter-reply:** *Gestell* does not assert that every machine is equally harmful on an ontic level; rather, it diagnoses the **background ontological horizon** within which modern society automatically interprets problems (including social and ecological crises) as technical optimization tasks calling for ever more control.',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Nuances (`1977, pp. 17–28`):** *(1)* *Bestand* is **not** identical to Cartesian “object” (*Gegenstand*): in an airliner parked on the runway, the plane disappears as an autonomous object and is wholly defined by its availability for transport scheduling. *(2)* Heidegger explicitly warns that modern physics is **not** merely applied later by technology; rather, **mathematical physics already prepares the ground for *Gestell*** because its experimental setup challenges nature to report itself as a calculable coherence of forces. *(3)* Technology is **not** inherently “demonic”—the danger lies in the *forgetfulness* that Enframing is only one mode of revealing, blocking access to more originary *poiēsis*.',
          primarySource: 'Heidegger (1977), pp. 3–35',
          recallAnchor:
            'Correct (means) ≠ True (revealing/alētheia). Ancient Poiēsis (bringing-forth) vs. Modern Herausfordern (challenging-forth) → Bestand (standing-reserve) under Gestell (Enframing).',
        },
        {
          id: 'sem4_dse52_u1_c3',
          name: 'Feenberg’s Technical Code, Formal Bias, and Democratic Rationalization',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Andrew Feenberg (2002)** बताते हैं कि कैसे सामाजिक ताकत और राजनीति तकनीक के डिज़ाइन के अंदर ही जम जाती है, जिसे वे **technical code** कहते हैं। 19वीं सदी की फैक्ट्री मशीनों में छोटे लीवर बच्चों की ऊँचाई के हिसाब से लगाए जाते थे, और आज कई वेबसाइट्स डिफॉल्ट रूप से डेटा निकालने के लिए डिज़ाइन होती हैं — भौतिकी के किसी नियम ने ऐसा करने को नहीं कहा, बल्कि मुनाफे और सत्ता के चुनाव ने किया।',
          simpleDeepHi:
            '**Feenberg (2002, pp. 67–82, 146–153)** **Instrumentalization Theory** में दो स्तर बताते हैं: **Primary Instrumentalization** प्रकृति के किसी हिस्से को उसके संदर्भ से काटकर उपयोगी गुण निकालता है, और **Secondary Instrumentalization** उसमें सामाजिक-नैतिक मूल्य भरता है। यही प्रक्रिया **formal bias** पैदा करती है जिसे आम नागरिक विरोध और संवाद यानी **Democratic Rationalization** से बदल सकते हैं।',
          layer1_whatIsIt:
            'In *Critical Theory of Technology* (`2002, pp. 67–82, 146–153`), **Andrew Feenberg** develops a non-essentialist alternative to both naive instrumentalism and Heideggerian fatalism. He argues that social values and power relations become congealed inside technical designs as a **technical code**, producing **formal bias** inside seemingly objective standards of “efficiency.” Yet because technologies are **underdetermined**, citizens and workers can contest and redesign them through **democratic (or subversive) rationalization**.',
          layer2_whyItMattersAndAnalogy:
            'Consider nineteenth-century factory machinery built with low levers sized for children’s height, or modern web architectures engineered by default for behavioral data extraction. Nothing in the laws of physics required child-height controls or third-party tracking cookies; both designs satisfied “technical efficiency,” yet each **encoded a social hierarchy** into neutral-looking hardware/software. When labor laws banned child labor or privacy activists built encrypted open-source tools, society rewrote the *technical code*—proving technical rationality can be democratized rather than rejected.',
          layer3_deepMechanism:
            '1. **Two Levels of Instrumentalization (`Instrumentalization Theory`):** Feenberg distinguishes **Primary Instrumentalization** (functional abstraction from nature/context: *decontextualization*, *reductionism* to useful qualities, *autonomization* of the user from feedback, and *positioning* relative to natural laws) from **Secondary Instrumentalization** (re-embedding technology into social/ethical life: *systematization*, *mediation* by ethical/aesthetic norms, *vocation* shaping worker identity, and *initiative* enabling collegial autonomy).\n2. **Formal Bias vs. Substantive Bias:** Unlike overt prejudice (**substantive bias**), **formal bias** operates through neutral-sounding procedural rules and machine designs (`e.g., standardized work speeds, automated credit metrics`) that systematically favor a dominant group’s **operational autonomy**.\n3. **Technical Code:** A rule or design standard that translates a social demand (`profitability, surveillance, or accessibility`) into technical specifications (`ergonomics, bandwidth, safety thresholds`) so seamlessly that users forget a political choice was ever made.\n4. **Subversive / Democratic Rationalization:** Marginalized actors (`AIDS activists demanding clinical trial redesign, workers contesting assembly-line deskilling, open-source communities`) intervene in secondary instrumentalization to alter technical codes and expand human agency.',
          layer4_dialecticalObjections:
            '**Efficiency-Realist objection:** In engineering, “efficiency” is an objective ratio of output to input (`work out / energy in`); importing politics into design compromises performance.\n**Feenberg’s reply:** An efficiency ratio cannot even be defined until society specifies **which inputs count as costs** (is pollution externalized? is worker boredom ignored?) and **which outputs count as valuable**—thus social criteria are always internal to technical rationality.\n**Orthodox Marxist / Heideggerian worry:** Small participatory tweaks leave global capitalism or *Gestell* intact.\n**Feenberg’s reply:** Cumulative struggles over technical codes transform the **ambivalence of technology**, shifting power away from narrow *operational autonomy* toward democratic self-governance.',
          layer5_expertFrontierAndTrap:
            '**Expert Nuance:** Do **not** collapse Feenberg’s **primary/secondary instrumentalization** into “good vs. bad.” Primary instrumentalization (`decontextualizing a tree into lumber, reducing a substance to chemical properties`) is **essential to all technical action** across every culture; oppression arises when modern capitalism elevates primary instrumentalization alone and suppresses secondary instrumentalization (ethical, ecological, and vocational recontextualization) in order to protect managerial **operational autonomy**.',
          primarySource: 'Feenberg (2002), pp. 67–82, 146–153',
          recallAnchor:
            'Primary Instrumentalization (abstracting function) + Secondary Instrumentalization (re-embedding norms) → Technical Code encodes social power as “efficiency”; contestable via Democratic Rationalization.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'sem4_dse52_u1_arg1',
          title: 'Heidegger’s Argument from Correctness to Truth (Revealing and Gestell)',
          proponent: 'Martin Heidegger',
          sourceWork: 'The Question Concerning Technology (1977), pp. 3–27',
          premises: [
            'P1: The standard instrumental-anthropological definition of technology (“a means to an end and a human activity”) is empirically correct (richtig), yet mere correctness does not disclose the essence of what it defines.',
            'P2: Following Aristotle’s four causes, every instrumental bringing-about (cause/effect) presupposes an underlying bringing-forth (poiēsis) from concealment into unconcealment (alētheia / revealing).',
            'P3: Therefore, technology is essentially a mode of revealing, and modern technology’s distinctive mode of revealing is challenging-forth (Herausfordern), which orders nature and humans as calculable standing-reserve (Bestand).',
          ],
          bridgeRule:
            'Transcendental–Ontological Grounding: Whatever makes a mode of human instrumentality possible (revealing/unconcealment) constitutes its essence more fundamentally than the instrumental relation itself.',
          conclusion:
            '⊢ The essence of modern technology is nothing technological; it is Enframing (Gestell), a destining of revealing that threatens to eclipse poiēsis unless recognized as a historical mode of unconcealment.',
          classicObjection:
            'Pragmatists and empirical-turn philosophers (Verbeek 2001; Feenberg 2002) object that attributing a single essence (Gestell) to all modern technologies reifies “Technology” into a monolithic metaphysical destiny and blinds philosophy to concrete differences between democratizing and oppressive artifacts.',
          counterReply:
            'Heideggerians respond that Gestell is not a thing or an empirical generalization over tools, but the historical horizon of intelligibility within which modern subjects encounter beings as optimizable resources—a horizon that makes even well-intentioned “technological fixes” reinforce the urge to control.',
          simpleSummaryHi:
            'Heidegger कहते हैं कि technology को सिर्फ ’इंसानी काम का औज़ार’ (means to an end) कहना ऊपर-ऊपर से सही (richtig) है, लेकिन यह उसका असली सच (wahr) नहीं बताता। असल बात यह है कि technology चीज़ों को सामने लाने (revealing / alētheia) का एक तरीका है—और modern technology प्रकृति को जबरदस्ती संसाधन की तरह निचोड़ती है (challenging-forth / Herausfordern), जिसका सार Enframing (Gestell) है। अगर pragmatists कहें कि सभी technologies को एक ही essence (Gestell) में बाँधना गलत है, तो Heideggerians जवाब देते हैं कि Gestell कोई एक मशीन नहीं, बल्कि वह ऐतिहासिक नज़रिया है जिसके भीतर आज सारी चीज़ें हमें दिखाई देती हैं।',
        },
        {
          id: 'sem4_dse52_u1_arg2',
          title: 'Feenberg’s Constructivist-Critical Argument Against Neutrality and Determinism',
          proponent: 'Andrew Feenberg',
          sourceWork: 'Critical Theory of Technology (2002), pp. 67–82, 146–153',
          premises: [
            'P1: Technical efficiency is strictly underdetermined by natural laws: multiple technically viable designs can satisfy the same functional specification.',
            'P2: Selecting among viable designs requires specifying which variables count as costs, risks, or legitimate uses—decisions governed by a society’s hegemonic technical code and concentrated operational autonomy.',
            'P3: Therefore, technical artifacts embody formal bias (value-ladenness) rather than pure neutrality, yet because alternative technical codes remain physically and rationally possible, technology is not an autonomous destiny.',
          ],
          bridgeRule:
            'Underdetermination + Socio-Technical Encoding: If design choices are both value-indexed and historically contingent, then technology is neither value-neutral (contra Instrumentalism) nor unalterably autonomous (contra Substantivism/Determinism).',
          conclusion:
            '⊢ Democratic rationalization (“subversive rationalization”) can transform technical codes from below by integrating secondary instrumentalization (ethical, ecological, and civic mediation) into technical design.',
          classicObjection:
            'Substantivists argue that once a global industrial infrastructure is built around speed, standardization, and centralized energy, piecemeal democratic interventions merely adjust surface parameters without altering technological domination.',
          counterReply:
            'Feenberg replies that historical shifts—from workplace safety standards and environmental regulations to decentralized internet protocols—demonstrate that secondary instrumentalization genuinely alters the concrete architecture of technology and redistributes agency.',
          simpleSummaryHi:
            'Feenberg का argument है कि प्राकृतिक नियम किसी एक ही design को तय नहीं करते (underdetermination)—एक ही काम के लिए कई तकनीकी design संभव होते हैं। इनमें से कौन-सा design चुना जाए, यह समाज के ताकतवर वर्गों के हित तय करते हैं, जिससे technical code में formal bias (छुपा हुआ पक्षपात) आ जाता है। Substantivists कहते हैं कि बड़ी industrial व्यवस्था को टुकड़ों में बदलना नामुमकिन है, लेकिन Feenberg जवाब देते हैं कि workplace safety, पर्यावरण कानून और decentralized internet दिखाते हैं कि नीचे से democratic rationalization (subversive rationalization) के ज़रिए technical codes बदले जा सकते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Bestand (Standing-Reserve)',
          tradition: 'Phenomenology / Continental Philosophy of Technology',
          literalMeaning: 'Stock, inventory, or standing supply ready on call',
          technicalMeaning:
            'The ontological status of entities (rivers, forests, energy, even human workers) when challenged-forth by modern technology solely as ordered, replaceable resources lacking independent objecthood.',
          simpleMeaningHi:
            'Bestand (Standing-Reserve) का मतलब है हर चीज़—नदी, जंगल, ऊर्जा और यहाँ तक कि इंसान—को सिर्फ एक तैयार संसाधन या स्टॉक की तरह देखना, जिसे कभी भी ऑर्डर देकर इस्तेमाल या बदला जा सके। इसका सीधा फर्क Gegenstand (स्वतंत्र वस्तु) से है, जिसकी अपनी अलग पहचान होती है।',
          contrastTerm: 'Gegenstand (autonomous object) / Thing',
          sourceAnchor: 'Heidegger (1977), pp. 17–20',
        },
        {
          term: 'Gestell (Enframing)',
          tradition: 'Heideggerian Ontology',
          literalMeaning: 'Frame, rack, skeleton, or gathering-together of setting-in-place',
          technicalMeaning:
            'The essence of modern technology: the non-technological, historical destining that challenges humanity to reveal all beings exclusively as calculable standing-reserve.',
          simpleMeaningHi:
            'Gestell (Enframing) modern technology का असली सार है—यह कोई मशीन नहीं, बल्कि वह ऐतिहासिक ढाँचा है जो इंसान को हर चीज़ को सिर्फ गिने-चुने संसाधन (standing-reserve) के रूप में देखने के लिए मजबूर करता है। यह Poiēsis (सहज रूप से सामने लाने) के बिल्कुल उलट है।',
          contrastTerm: 'Poiēsis (bringing-forth)',
          sourceAnchor: 'Heidegger (1977), pp. 19–28',
        },
        {
          term: 'Poiēsis & Téchnē',
          transliteration: 'ποίησις / τέχνη',
          tradition: 'Ancient Greek / Heideggerian Reading',
          literalMeaning: 'Making, bringing-forth / craft knowledge or art',
          technicalMeaning:
            'For Heidegger, téchnē originally belongs to poiēsis—a knowing, gentle bringing-forth of something into unconcealment (alētheia) alongside art and nature (physis), before modern challenging-forth.',
          simpleMeaningHi:
            'Heidegger के अनुसार प्राचीन यूनानी téchnē असल में poiēsis से जुड़ी थी—यानी कला और प्रकृति (physis) की तरह किसी चीज़ को प्यार और समझ के साथ सामने लाना (alētheia)। यह आज की ज़बरदस्ती निचोड़ने वाली सोच (Herausfordern) से बिल्कुल अलग थी।',
          contrastTerm: 'Herausfordern (challenging-forth)',
          sourceAnchor: 'Heidegger (1977), pp. 10–14',
        },
        {
          term: 'Technical Code',
          tradition: 'Critical Theory of Technology',
          literalMeaning: 'Standardized engineering rule translating social interests into design',
          technicalMeaning:
            'A socially stabilized specification that translates dominant interests and values into seemingly neutral technical criteria, hiding historical contingency behind apparent efficiency.',
          simpleMeaningHi:
            'Technical Code वह तयशुदा engineering नियम या design मानक है जो ताकतवर सामाजिक हितों और मूल्यों को ऊपर से neutral और efficient दिखने वाले रूप में ढाल देता है। इसे नीचे से बदलने की प्रक्रिया को Subversive या Democratic Rationalization कहते हैं।',
          contrastTerm: 'Subversive / Democratic Rationalization',
          sourceAnchor: 'Feenberg (2002), pp. 76–82',
        },
      ],
    },
    {
      unitNumber: 2,
      unitTitle: 'Science and Technology',
      whatThisUnitCovers:
        'Unit 2 investigates the epistemological, ontological, and political intersections of science and technology. **Bernadette Bensaude-Vincent and Sacha Loeve (2018, pp. 169–186)** challenge the classical hierarchy between pure science and applied technology, developing a rigorous philosophy of **technosciences** grounded in *phenomenotechnique*, object ontologies, and modes of existence. **Val Dusek (2006, pp. 38–52)** analyzes **technocracy**—the historical and philosophical thesis that scientific-technical experts should replace political contestation with neutral administrative optimization.',
      simpleIntro:
        'In old textbooks, ’pure science’ wore a white lab coat discovering nature’s secrets first, while ’technology’ came later as simple engineering applying those formulas. Today—look at gene editing, particle accelerators, or AI labs—you cannot do the science without huge machines, and the machines depend directly on cutting-edge theory! This unit explores that fusion, called ’technoscience.’ Bensaude-Vincent and Loeve explain why modern labs invent new hybrid objects (like synthetic plastics or engineered microbes) rather than merely observing untouched nature, while Val Dusek investigates ’technocracy’—asking what happens to democracy when experts claim only technical specialists should make public decisions.',
      simpleIntroHi:
        'पुरानी किताबों में ’शुद्ध विज्ञान’ सफेद कोट पहनकर प्रकृति के राज़ खोजता था, और ’तकनीक’ बाद में इंजीनियरिंग बनकर बस उन फॉर्मूलों को लागू करती थी। आज के दौर में — CRISPR जीन एडिटिंग, पार्टिकल एक्सेलेरेटर या AI लैब्स को देखिए — आप बड़ी मशीनों के बिना विज्ञान नहीं कर सकते, और वे मशीनें सीधे नई थ्योरी पर टिकी हैं! यह unit इसी मेल, यानी **’technoscience’**, की पड़ताल करता है: Bensaude-Vincent और Loeve समझाते हैं कि आधुनिक लैब प्रकृति को सिर्फ देखती नहीं बल्कि नई संकर चीज़ें गढ़ती है, जबकि Val Dusek **’technocracy’** पर सवाल उठाते हैं कि अगर समाज के फैसले सिर्फ विशेषज्ञों के हाथ में दे दिए जाएं तो लोकतंत्र का क्या होगा।',
      readingGuides: [
        {
          citation: 'Bensaude-Vincent, B., & Loeve, S. (2018) — Toward a Philosophy of Technosciences',
          simpleTakeaway:
            'Classical physics tried to uncover universal laws in nature, while modern ’technoscience’—think CRISPR or nanomaterials—actively builds new things in order to know them. Knowing and making have fused so tightly that lab objects live double lives as scientific puzzles, commercial patents, and public debates all at once.',
          deepInsight:
            'Rejecting the linear ’applied science’ model, Bensaude-Vincent and Loeve theorize technoscience as an irreducible entanglement of knowing and making. Drawing on Simondon and Latour, they examine the distinctive ontology of technoscientific objects—hybrid entities characterized by iterative design, socio-ecological embeddedness, and multiple modes of existence.',
          simpleTakeawayHi:
            'पुरानी भौतिकी प्रकृति में छिपे सार्वभौमिक नियम खोजती थी, जबकि आज का **technoscience** — जैसे नैनोमटेरियल्स या सिंथेटिक बायोलॉजी — किसी चीज़ को जानने के लिए पहले उसे खुद बनाता है। जानना और बनाना आपस में इतने गुंथ गए हैं कि लैब में बनी चीज़ें एक साथ वैज्ञानिक पहेली, कमर्शियल पेटेंट और सार्वजनिक बहस का मुद्दा होती हैं।',
          deepInsightHi:
            'सीधे-सादे ’applied science’ मॉडल को नकारते हुए Bensaude-Vincent और Loeve **technoscience** को जानने और बनाने के अटूट मिलन के रूप में समझते हैं। Simondon और Latour के विचारों से वे **technoscientific objects** की खास सत्ता जांचते हैं — जो लगातार डिज़ाइन होने वाली, समाज-पर्यावरण से जुड़ी और कई अस्तित्व-रूपों वाली संकर इकाइयाँ हैं।',
        },
        {
          citation: 'Dusek, V. (2006) — Technocracy (pp. 38–52)',
          simpleTakeaway:
            'Should economists, engineers, and algorithms run society instead of messy voters and politicians? Dusek explores ’technocracy’—the dream of rule by technical experts—showing why smart specialists are great at measuring efficiency, yet terrible at deciding deep moral questions about fairness, risk, and what kind of life a community actually wants.',
          deepInsight:
            'Dusek traces the intellectual history of technocracy from Saint-Simon and Veblen to modern managerial governance, analyzing the tension between expert authority and democratic accountability. Exposing how ’value-free’ optimization disguises normative choices, he defends participatory oversight over risk and public infrastructure.',
          simpleTakeawayHi:
            'क्या उलझे हुए मतदाताओं और नेताओं की जगह अर्थशास्त्रियों, इंजीनियरों और एल्गोरिद्म को देश चलाना चाहिए? Dusek **technocracy** — यानी तकनीकी विशेषज्ञों के शासन — का विश्लेषण करते हुए दिखाते हैं कि विशेषज्ञ काम की रफ्तार और लागत तो बखूबी नाप सकते हैं, लेकिन न्याय, जोखिम और समाज कैसा होना चाहिए जैसे नैतिक सवालों का फैसला उनके गणित से नहीं हो सकता।',
          deepInsightHi:
            'Dusek Saint-Simon और Veblen से लेकर आधुनिक मैनेजरियल शासन तक **technocracy** का इतिहास टटोलते हैं और विशेषज्ञ अधिकार बनाम लोकतांत्रिक जवाबदेही के टकराव को उजागर करते हैं। यह दिखाकर कि ’तटस्थ optimization’ के भीतर मूल्य-आधारित फैसले छिपे होते हैं, वे जोखिम और जन-सुविधाओं पर लोकतांत्रिक निगरानी का बचाव करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'sem4_dse52_u2_c1',
          name: 'From Applied Science to Technoscience (Bensaude-Vincent & Loeve 2018)',
          tier: 'Basic',
          simpleBasicsHi:
            'पारंपरिक **linear model** मानता था कि शुद्ध विज्ञान पहले सच खोजता है (`theoria`) और तकनीक बाद में उसका इस्तेमाल करती है (`techne`)। लेकिन नैनोटेक्नोलॉजी में स्कैनिंग टनलिंग माइक्रोस्कोप (STM) को देखिए: वही मशीन एक साथ परमाणु को *देखती* भी है और उसे *खिसकाकर* नए अणु *बनाती* भी है — यहाँ देखना (विज्ञान) और बनाना (तकनीक) एक ही काम में मिल चुके हैं।',
          simpleDeepHi:
            '**Bensaude-Vincent और Loeve (2018)** के अनुसार आधुनिक **technosciences** (जिसे वे बहुवचन में पढ़ते हैं) में **theoria** और **techne** की पुरानी ऊँच-नीच टूट चुकी है। Bachelard के **phenomenotechnique** से प्रेरित होकर वे दिखाते हैं कि प्रयोगशाला के उपकरण पहले से मौजूद प्रकृति की नकल नहीं करते, बल्कि सक्रिय रूप से नई घटनाएं गढ़कर ही उन्हें जानते हैं।',
          layer1_whatIsIt:
            'The classical **linear model** holds that pure science discovers timeless truths (`theoria`), and technology merely applies them afterward (`techne`). **Bensaude-Vincent and Loeve (2018)** argue that in contemporary fields like nanotechnology, synthetic biology, and materials science, **knowing and making are inseparably fused**—not simply because corporations fund science, but epistemologically: scientists *know* reality by intervening in, fabricating, and designing new entities (**technoscience**).',
          layer2_whyItMattersAndAnalogy:
            'Consider scanning tunneling microscopy (STM) in nanotechnology, where the same instrument both *images* single atoms and *physically drags* them to spell out letters or build molecular switches. Here, observation (`science`) and manipulation (`technology`) are the exact same act. Asking whether STM is “pure science” or “applied engineering” misses the reality of **technoscience**: understanding *how things are* happens through *making things work*.',
          layer3_deepMechanism:
            '1. **Collapse of the Pure/Applied Hierarchy:** Historically, *theoria* (disinterested contemplation) ranked above *techne* (manual fabrication). Technoscience dissolves this divide because laboratory instruments do not passively mirror pre-existing nature; they actively **construct phenomena**.\n2. **Bachelard’s *Phenomenotechnique*:** Drawing on French historical epistemology (**Gaston Bachelard**), Bensaude-Vincent & Loeve emphasize that modern scientific facts (`e.g., subatomic particles, synthetic polymers, engineered microbes`) are not found lying in nature—they are *materialized theories* produced by technical apparatus.\n3. **Beyond “Science + Capitalism”:** Many critics (including early uses of the term *technoscience* in political critique) treat technoscience merely as “pure science corrupted by industry and patents.” Bensaude-Vincent & Loeve insist technoscience also represents a **distinct epistemic and ontological regime**—research driven by *design, performance, and function* rather than universal covering laws alone.',
          layer4_dialecticalObjections:
            '**Traditional Philosophy of Science objection:** Fundamental physics (`e.g., general relativity or string theory`) seeks pure mathematical truth about the cosmos independent of industrial utility; collapsing science into technoscience conflates truth with engineering.\n**Bensaude-Vincent & Loeve’s reply:** Acknowledging *technosciences* (in the plural!) does **not** erase every theoretical endeavor; rather, it recognizes that major domains of modern inquiry (`chemistry, materials science, biotechnology, AI`) operate through a constitutive feedback loop between instrumentation, fabrication, and knowledge—even astrophysics depends on giant computational and detector infrastructures.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap:** Notice the deliberate **plural** in **Bensaude-Vincent & Loeve’s** title: *“Toward a Philosophy of **Technosciences**.”* They avoid treating “Technoscience” as one monolithic bogeyman (the mirror image of Heidegger’s *Gestell*). Instead, they call for comparative empirical study of diverse *technoscientific regimes* (nano, bio, info) and their specific modes of existence, avoiding both naive scientism and blanket anti-technology moralizing.',
          primarySource: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
          recallAnchor:
            'Linear Model (Pure Science → Applied Tech) fails; Technoscience fuses knowing & making via Phenomenotechnique—studied in the plural (“technosciences”).',
        },
        {
          id: 'sem4_dse52_u2_c2',
          name: 'Technocracy and the Politics of Technical Expertise (Dusek 2006)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Technocracy** का सीधा मतलब है इंजीनियरों, वैज्ञानिकों और अर्थशास्त्रियों जैसे विशेषज्ञों का शासन, जो मानते हैं कि राजनीति के झगड़ों को हटाकर समाज को एक कुशल मशीन की तरह चलाया जा सकता है। मान लीजिए एक शहर में बहस है कि गरीब बस्ती तोड़कर हाईवे बने या पब्लिक रेल आए — एक **technocrat** इसे सिर्फ ट्रैफिक और पैसों के गणित से हल करना चाहेगा, मानवीय दुख-सुख और न्याय के सवालों को किनारे रखकर।',
          simpleDeepHi:
            '**Val Dusek (2006, pp. 38–52)** Saint-Simon, Thorstein Veblen और आधुनिक सिस्टम-प्रबंधन से **technocracy** की जड़ें जोड़ते हैं। उनकी मुख्य आलोचना यह है कि ’मूल्य-मुक्त’ दिखने वाला तकनीकी हिसाब असल में **fact/value entanglement** छिपाता है, विशेषज्ञों में अपने विषय की **tunnel vision** होती है, और यह लोकतंत्र को कमज़ोर करता है — इसलिए विशेषज्ञों को ऊपर नहीं बल्कि सलाहकार की भूमिका में (*’on tap, not on top’*) रहना चाहिए।',
          layer1_whatIsIt:
            '**Technocracy** literally means “rule by technical experts” (engineers, scientists, economists, and systems analysts). As analyzed by **Val Dusek (2006, pp. 38–52)**, technocratic ideology claims that messy ideological and democratic conflicts should be replaced by objective, scientific-technical management—treating society itself as an engineering system to be optimized for maximum efficiency.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a city debating whether to build a highway through a low-income neighborhood or invest in public rail. A **technocrat** claims the debate is merely an optimization problem: plug traffic flow, land prices, and commute minutes into a cost-benefit algorithm and obey the number that pops out. Yet that model quietly embeds massive value judgments: *whose* commute counts, how displacement is priced, and whether ecological health is treated as a minor “externality.” Technocracy does not eliminate politics; it **disguises political choices as neutral math**.',
          layer3_deepMechanism:
            '1. **Intellectual Roots (`Dusek 2006, pp. 38–52`):** Dusek traces technocratic thought from **Henri de Saint-Simon** (replacing governance of men with administration of things by industrialists and scientists), **Thorstein Veblen** (contrasting productive engineers against wasteful pecuniary business owners), and the 1930s **Technocracy Movement** (Howard Scott proposing energy-accounting over price politics) to Cold War systems analysis and contemporary regulatory expertise.\n2. **The Core Technocratic Premise:** Social problems are complex technical malfunctions; lay citizens lack specialized competence; therefore, vesting authority in value-neutral experts produces superior, conflict-free governance.\n3. **Dusek’s Threefold Critique:** *(a) Fact–Value Entanglement:* Defining “efficiency” or “acceptable risk” always presupposes normative priorities. *(b) Narrow Disciplinary Tunnel Vision:* Experts optimize metrics within their silo (`e.g., crop yield`) while missing systemic social or ecological harms (`soil depletion, peasant displacement`). *(c) Democratic Deficit:* Replacing public deliberation with expert rule strips citizens of self-determination and accountability when experts err.',
          layer4_dialecticalObjections:
            '**Pro-Technocracy objection:** Modern challenges (`pandemics, climate modeling, nuclear safety, financial regulation`) require deep scientific literacy; letting uninformed populism override virologists or climate scientists is catastrophic.\n**Democratic-Critique reply (`Dusek 2006`):** Rejecting *technocracy* does **not** mean rejecting *technical expertise*! In a healthy democracy, scientists and engineers are **advisors on tap, not rulers on top**—they clarify empirical constraints and probabilities, while affected citizens and elected bodies decide which values, risks, and trade-offs society is willing to accept.',
          layer5_expertFrontierAndTrap:
            '**Subtle Distinction (`Dusek 2006`):** Contrast **Scientism / Epistemic Expertise** with **Technocracy**. Relying on climatologists to measure atmospheric CO₂ is epistemic respect for science; letting an unelected panel decide how much poverty or displacement to impose in carbon policy without public consent is *technocracy*. Also note Dusek’s discussion of **Technocratic vs. Capitalist Power**: Veblen hoped engineers would overthrow profit-driven capitalists, whereas historical corporate capitalism largely *co-opted* technical experts as salaried managers.',
          primarySource: 'Dusek (2006), pp. 38–52',
          recallAnchor:
            'Technocracy = rule by experts via “neutral” optimization; Dusek critique: Fact/value entanglement + tunnel vision + democratic deficit → Experts “on tap, not on top.”',
        },
        {
          id: 'sem4_dse52_u2_c3',
          name: 'Ontology of Technoscientific Objects & Modes of Existence (Bensaude-Vincent & Loeve 2018)',
          tier: 'Expert',
          simpleBasicsHi:
            'अगर कोई कार्बन नैनोट्यूब या प्रयोगशाला में बना सिंथेटिक बैक्टीरिया देखें, तो पुराना दर्शन पूछता है: क्या यह एक प्राकृतिक चीज़ है या इंसान का बनाया बेजान औज़ार? **Bensaude-Vincent और Loeve (2018)** कहते हैं कि दोनों खांचे गलत हैं — ये **technoscientific objects** **hybrid** और लगातार बदलती हुई इकाइयाँ हैं जो एक साथ प्रकृति, तकनीक, बाजार और नैतिकता में जीती हैं।',
          simpleDeepHi:
            'दोनों लेखिकाएं **Epistemic Reductionism** (तकनीक को सिर्फ थ्योरी का सेवक मानना) और **Social Reductionism** (सब कुछ को सिर्फ बाज़ारी मुनाफा मान लेना) दोनों से बचती हैं। **Simondon** के औज़ारों के विकास और **Latour** के **modes of existence** की मदद से वे दिखाती हैं कि **technoscientific objects** के साथ हमारी ontology खुद नैतिकता और राजनीति से जुड़ जाती है।',
          layer1_whatIsIt:
            'Rather than reducing technoscience to sociological power-plays or lamenting the loss of “pure truth,” **Bensaude-Vincent and Loeve (2018)** propose studying the **distinct ontology of technoscientific objects**—entities like carbon nanotubes, genetically modified organisms, or synthetic polymers—as **relational, open-ended, and value-laden “objects-in-the-making”** that cross nature/culture and epistemology/ethics boundaries.',
          layer2_whyItMattersAndAnalogy:
            'Ask: what *is* a synthetic bacterium or a “smart” nanomaterial? Classical ontology forces a binary choice: either it is a **natural substance** discovered by science, or an **artificial tool** built by an engineer for a fixed human purpose. A technoscientific object refuses both boxes: it behaves like an evolving natural organism with unpredictable ecological interactions *and* like a designed artifact embodying patents, industrial standards, and ethical stakes. Understanding it requires tracking its **network of relations** (`laboratory, market, ecosystem, law`), not seeking a timeless essence.',
          layer3_deepMechanism:
            '1. **Critique of Two Reductions:** Bensaude-Vincent & Loeve reject both **Epistemic Reductionism** (treating technology as mere handmaiden to pure theory) and **Social/Critical Reductionism** (treating technoscience solely as neoliberal commodification of knowledge).\n2. **Drawing on French Philosophy of Technology:** Building on **Gilbert Simondon’s** *individuation* of technical objects (evolving toward internal *concretization* within an *associated milieu*), **Bruno Latour’s** *hybrid networks* (`actants` bridging human and nonhuman agency), and **Ian Hacking’s** *representing and intervening*, they analyze technoscientific objects through their **affordances, dispositions, and relational biographies**.\n3. **Multiple Modes of Existence & Normativity:** A technoscientific object is never “finished” at invention; it acquires new capacities and risks as it circulates through labs, clinics, regulations, and ecosystems. Therefore, **ethics and epistemology cannot be separated**: judging what a technoscientific object *is* already demands assessing what worlds it brings into being.',
          layer4_dialecticalObjections:
            '**Analytic Metaphysics objection:** Objects either belong to natural kinds (fixed by mind-independent micro-essences) or artifact kinds (fixed by maker intentions); “hybrid” or “relational” ontology blurs clear classification.\n**Bensaude-Vincent & Loeve’s reply:** In contemporary bio- and nanotechnologies, maker intentions fail to fix behavior (`synthetic cells mutate and interact unpredictably`), while “natural” micro-structures are deliberately engineered (`isotopically tailored materials`). Keeping rigid natural/artifact dualisms misdescribes actual scientific practice.',
          layer5_expertFrontierAndTrap:
            '**Expert Connection (`Unit 2 → Unit 1 & Unit 4`):** Notice how **Bensaude-Vincent & Loeve (2018)** bridge French historical epistemology (**Bachelard, Canguilhem, Simondon**) with contemporary STS (**Latour**): unlike Heidegger’s single ontological frame (*Gestell*), Simondon and Bensaude-Vincent focus on **concrete genesis and individuation** of technical objects—arguing that alienation stems not from technology itself, but from society’s failure to understand the *technicality* and relational life of its own creations.',
          primarySource: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
          recallAnchor:
            'Technoscientific objects (nanotubes, synthetic organisms) are relational hybrids—neither pure natural substances nor passive tools; ontology merges with ethics and politics.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'sem4_dse52_u2_arg1',
          title: 'Bensaude-Vincent & Loeve’s Case for a Non-Reductionist Philosophy of Technosciences',
          proponent: 'Bernadette Bensaude-Vincent & Sacha Loeve',
          sourceWork: 'Toward a Philosophy of Technosciences (2018), pp. 169–186',
          premises: [
            'P1: Classical philosophy of science presupposes a linear hierarchy in which pure science represents nature (theoria) and technology passively applies those truths (techne).',
            'P2: Actual practices in contemporary domains (nanotechnology, synthetic biology, materials science) construct phenomena through instruments and material manipulation (phenomenotechnique), fusing knowing and making.',
            'P3: Meanwhile, purely sociological critiques that reduce “technoscience” to capitalist corruption overlook the genuine ontological novelty of technoscientific objects as relational, open-ended entities.',
          ],
          bridgeRule:
            'Practice-Grounded Ontology: When epistemic inquiry constitutively operates through material design and fabrication, philosophical analysis must evaluate technoscientific objects in their coupled epistemic, material, and normative relations.',
          conclusion:
            '⊢ Philosophy must move beyond both the pure/applied dichotomy and blanket ideological dismissal to build a pluralistic ontology of technosciences and their modes of existence.',
          classicObjection:
            'Defenders of the pure/applied distinction argue that basic research is motivated by curiosity and truth-seeking rather than utility, even if it uses complex instruments like particle colliders.',
          counterReply:
            'Bensaude-Vincent & Loeve reply that the issue is not researchers’ subjective motives (`curiosity vs. profit`), but the **structural interdependence** of knowing and making: contemporary researchers cannot even formulate or test questions without designing new technical artifacts and intervening in matter.',
          simpleSummaryHi:
            'Bensaude-Vincent और Loeve कहते हैं कि पुराना ’pure science बनाम applied technology’ का सीधा मॉडल आज के दौर में टूट चुका है, क्योंकि nanotechnology और synthetic biology में वैज्ञानिक चीज़ों को बनाकर और औज़ारों से दखल देकर ही उन्हें समझते हैं। साथ ही, ’technoscience’ को सिर्फ पूंजीवाद की साजिश कहकर खारिज करना भी इसकी असली नई हकीकत को अनदेखा करना है। अगर कोई कहे कि basic research जिज्ञासा से चलती है और मुनाफ़े से नहीं, तो वे जवाब देते हैं कि मुद्दा वैज्ञानिक की नीयत नहीं, बल्कि जानने और बनाने के बीच का गहरा ढाँचागत जुड़ाव (structural interdependence) है।',
        },
        {
          id: 'sem4_dse52_u2_arg2',
          title: 'Dusek’s Argument Against Technocratic Governance',
          proponent: 'Val Dusek',
          sourceWork: 'Technocracy, in Philosophy of Technology (2006), pp. 38–52',
          premises: [
            'P1: Technocracy justifies replacing democratic political debate with rule by technical experts on the assumption that social policy admits unique, value-neutral optimal solutions.',
            'P2: Every quantitative optimization or risk-benefit calculation requires prior normative choices regarding which variables count as costs, whose harms matter, and which goals define “efficiency.”',
            'P3: Treating those normative premises as settled technical facts insulates power from public scrutiny and silences non-expert citizens who bear the consequences.',
          ],
          bridgeRule:
            'Fact–Value Non-Neutrality in Policy: Whenever technical optimization covertly presupposes contested social values, transferring decision-making authority to experts alone is illegitimate political rule disguised as neutrality.',
          conclusion:
            '⊢ Technocracy undermines democratic accountability without achieving genuine neutrality; legitimate governance requires keeping technical experts advisory and subordinate to democratic value deliberation.',
          classicObjection:
            'Technocrats respond that lay voters are vulnerable to misinformation, cognitive biases, and short-termism, making expert rule necessary to secure complex public goods like grid stability or pandemic containment.',
          counterReply:
            'Dusek’s critique distinguishes **epistemic deference on empirical means/probabilities** from **normative authority over social ends**: democratic institutions should rely on expert evidence while retaining public control over value trade-offs and oversight.',
          simpleSummaryHi:
            'Dusek का तर्क है कि Technocracy (विशेषज्ञों का शासन) यह मानकर लोकतांत्रिक बहस की जगह लेना चाहता है कि नीतिगत फैसले पूरी तरह value-neutral गणित से हो सकते हैं। असल में हर cost-benefit या risk calculation में पहले से यह मूल्य-निर्णय छुपा होता है कि किसका नुकसान गिना जाए और कितना खतरा मंजूर है, जिसे तकनीकी तथ्य बताकर आम लोगों की आवाज़ दबा दी जाती है। जब technocrats कहते हैं कि आम वोटर बहकावे या कम जानकारी में गलत फैसला कर सकते हैं, तो Dusek साफ फर्क करते हैं—वैज्ञानिक तथ्यों पर विशेषज्ञों की सलाह ज़रूरी है, लेकिन समाज के लक्ष्य तय करने का हक सिर्फ लोकतंत्र को होना चाहिए।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technoscience(s)',
          tradition: 'French & Contemporary Philosophy of Technology / STS',
          literalMeaning: 'Amalgam of technology and science',
          technicalMeaning:
            'A research regime in which scientific knowing and technological making are mutually constitutive—designing, intervening, and fabricating phenomena rather than passively contemplating a pre-given nature.',
          simpleMeaningHi:
            'Technoscience(s) वह शोध व्यवस्था है जहाँ वैज्ञानिक जानना और तकनीकी बनाना एक-दूसरे से अलग नहीं होते—बल्कि चीज़ों को design करके और बनाकर ही उन्हें समझा जाता है। यह पुराने Linear Model (pure science बनाम applied technology) को खारिज करता है।',
          contrastTerm: 'Linear Model (Pure vs. Applied Science)',
          sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
        },
        {
          term: 'Phenomenotechnique',
          transliteration: 'Phénoménotechnique',
          tradition: 'French Historical Epistemology (Bachelard)',
          literalMeaning: 'Technique of producing phenomena',
          technicalMeaning:
            'The insight that modern science does not merely observe given natural facts; its instruments and experimental setups physically materialize and construct the very phenomena it investigates.',
          simpleMeaningHi:
            'Phenomenotechnique का मतलब है कि आधुनिक विज्ञान सिर्फ पहले से मौजूद प्रकृति को चुपचाप देखता नहीं, बल्कि अपने औज़ारों और प्रयोगों के ज़रिए उन घटनाओं (phenomena) को खुद गढ़ता और साकार करता है। यह सीधी-सादी passive observation (Naive Empiricism) के उलट है।',
          contrastTerm: 'Naive Empiricism / Passive Observation',
          sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 173–178',
        },
        {
          term: 'Technocracy',
          tradition: 'Political Philosophy of Technology',
          literalMeaning: 'Rule (kratos) by technical skill/experts (techne)',
          technicalMeaning:
            'A political ideology and governance model advocating that scientists, engineers, and systems analysts replace ideological politics with supposedly neutral, scientific-efficient administration.',
          simpleMeaningHi:
            'Technocracy का मतलब है राजनीतिक बहस की जगह वैज्ञानिकों, इंजीनियरों और विशेषज्ञों का शासन, यह मानकर कि वे बिना किसी पक्षपात के सबसे efficient प्रशासन चला सकते हैं। इसका सीधा विकल्प Participatory या Deliberative Democracy है।',
          contrastTerm: 'Participatory / Deliberative Democracy',
          sourceAnchor: 'Dusek (2006), pp. 38–52',
        },
        {
          term: 'Linear Model of Innovation',
          tradition: 'Classical Philosophy of Science (Critiqued)',
          literalMeaning: 'One-way arrow from basic research to application',
          technicalMeaning:
            'The traditional (and empirically flawed) assumption that autonomous pure science discovers laws first, which engineering then passively applies to create neutral technology.',
          simpleMeaningHi:
            'Linear Model of Innovation वह पुराना और गलत विचार है कि पहले शुद्ध विज्ञान (pure science) नियम खोजता है और फिर engineering उन्हें बस लागू करके neutral technology बनाती है। असल में विज्ञान और तकनीक साथ मिलकर एक-दूसरे को गढ़ते हैं (Technoscientific Co-Production)।',
          contrastTerm: 'Technoscientific Co-Production',
          sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 170–175',
        },
      ],
    },
    {
      unitNumber: 3,
      unitTitle: 'Technology and Society',
      whatThisUnitCovers:
        'Unit 3 examines the ethical and political intersections of technology, democracy, and moral character. **Albert Borgmann (1984, pp. 85–101)** analyzes why liberal democracy’s commitment to procedural neutrality inadvertently surrenders substantive questions of the good life to the **device paradigm**, crowding out **focal things and practices**. **Shannon Vallor (2016, pp. 159–187)** turns to virtue ethics—synthesizing Aristotelian, Confucian, and Buddhist traditions—to diagnose how **new social media** shape moral habits and why human flourishing requires cultivating **technomoral virtues**.',
      simpleIntro:
        'Compare heating a wood-burning stove on a winter morning—chopping logs, smelling cedar, gathering the family around the warmth—with tapping an app to bump your hidden thermostat up two degrees. Albert Borgmann notices a quiet trade: modern ’devices’ deliver effortless instant results while stripping away shared skills, focus, and community (’focal practices’). Worse, liberal politics often treats shiny gadgets as harmless private choices, missing how convenience hollowly reorganizes democratic life. Next, Shannon Vallor brings this question right onto your phone screen, asking which everyday digital virtues—like attention, honesty, patience, and empathy—we must rebuild for social media to help us flourish.',
      simpleIntroHi:
        'सर्दियों की सुबह लकड़ी काटकर चूल्हे में आग जलाने, देवदार की खुशबू लेने और परिवार के साथ आग के पास बैठने की तुलना, घर में छिपे थर्मोस्टैट को फोन ऐप से दो डिग्री बढ़ाने से कीजिए। **Albert Borgmann** यहाँ एक चुपचाप होने वाले सौदे की ओर इशारा करते हैं: आधुनिक **’devices’** बिना मेहनत के तुरंत नतीजा देते हैं, लेकिन हमारे साझा कौशल, ध्यान और सामुदायिक जुड़ाव (**’focal practices’**) छीन लेते हैं। इससे भी बुरा यह कि उदारवादी राजनीति गैजेट्स को सिर्फ निजी पसंद मानकर अनदेखा कर देती है कि सुविधा ने लोकतंत्र को कैसे खोखला किया है। आगे **Shannon Vallor** इसी सवाल को आपके फोन की स्क्रीन पर लाती हैं, पूछते हुए कि सोशल मीडिया के दौर में हमें ध्यान, ईमानदारी, धैर्य और सहानुभूति जैसे कौन-से डिजिटल गुण फिर से गढ़ने होंगे।',
      readingGuides: [
        {
          citation: 'Borgmann, A. (1984) — Technology and Democracy',
          simpleTakeaway:
            'Modern gadgets follow what Borgmann calls the ’device paradigm’: they hide all the messy work behind a smooth plastic button so you consume heat, music, or food effortlessly. Yet losing hands-on ’focal things’—like cooking together or hiking trails—leaves citizens lonely and passive, undermining real democracy.',
          deepInsight:
            'Borgmann contrasts focal things/practices—which engage bodily skill, patience, and communal bonds—with the ’device paradigm’ that splits hidden machinery from effortless commodity. Exposing the irony of liberal neutrality, he argues that treating consumer gadgets as purely private choices quietly forecloses shared democratic deliberation over the good life.',
          simpleTakeawayHi:
            'आधुनिक उपकरण Borgmann के **’device paradigm’** पर चलते हैं: वे सारी मेहनत और मशीन को एक चिकने बटन के पीछे छिपा देते हैं ताकि आप बिना किसी प्रयास के गर्मी, संगीत या खाना पा सकें। लेकिन खाना साथ पकाने या पहाड़ चढ़ने जैसी **’focal things’** के खो जाने से नागरिक अकेले और निष्क्रिय उपभोक्ता बन जाते हैं, जिससे असली लोकतंत्र कमज़ोर पड़ता है।',
          deepInsightHi:
            'Borgmann **focal things/practices** — जो शारीरिक कौशल, धैर्य और सामुदायिक बंधन मांगते हैं — की तुलना **device paradigm** से करते हैं जो छिपी हुई **machinery** को आसान **commodity** से अलग कर देती है। **Liberal neutrality** की विडंबना दिखाते हुए वे कहते हैं कि उपभोक्ता वस्तुओं को निजी मामला मानने से अच्छे जीवन पर साझा लोकतांत्रिक बहस खत्म हो जाती है।',
        },
        {
          citation: 'Vallor, S. (2016) — New Social Media and Technomoral Virtues',
          simpleTakeaway:
            'Scrolling through feeds designed to trigger outrage can quietly train us to become impatient, shallow, and cruel without noticing. Drawing on Aristotle, Confucius, and Buddhism, Shannon Vallor asks not just ’which apps should we ban?’—but ’what kind of human character do our tools cultivate?’—highlighting virtues like genuine empathy and moral attention.',
          deepInsight:
            'Expanding virtue ethics into the digital age, Vallor articulates ’technomoral virtues’ (honesty, self-control, humility, empathy, and moral attention) suited to opaque algorithmic environments. She analyzes how attention-economy architectures erode moral habituation and proposes cultivating deliberate digital character alongside ethical platform design.',
          simpleTakeawayHi:
            'गुस्सा भड़काने वाले सोशल मीडिया फीड को लगातार स्क्रॉल करना हमें बिना एहसास हुए ही बेसब्र, उथला और कठोर बना सकता है। Aristotle, Confucius और Buddhism से प्रेरणा लेकर **Shannon Vallor** सिर्फ यह नहीं पूछतीं कि ’कौन-सा ऐप बैन करें?’, बल्कि यह पूछती हैं कि ’हमारे औज़ार हमें किस तरह का इंसान बना रहे हैं?’ — और डिजिटल दौर के लिए **technomoral virtues** सुझाती हैं।',
          deepInsightHi:
            'डिजिटल युग में **virtue ethics** को आगे बढ़ाते हुए Vallor ईमानदारी, आत्म-संयम, विनम्रता, सहानुभूति और नैतिक ध्यान जैसे **technomoral virtues** परिभाषित करती हैं। वे बताती हैं कि **attention-economy** के एल्गोरिद्म हमारे नैतिक अभ्यास को कैसे कमज़ोर करते हैं और बेहतर डिज़ाइन के साथ सचेत डिजिटल चरित्र गढ़ने का प्रस्ताव रखती हैं।',
        },
      ],
      concepts: [
        {
          id: 'sem4_dse52_u3_c1',
          name: 'Borgmann’s Device Paradigm and Focal Things/Practices (Borgmann 1984)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Albert Borgmann (1984)** कहते हैं कि आधुनिक तकनीक **device paradigm** पर काम करती है: यह हमें मिलने वाली सुविधा (**commodity**, जैसे कमरे की गर्मी) को उसकी जटिल और छिपी हुई **machinery** (जैसे सेंट्रल हीटिंग या पावर ग्रिड) से अलग कर देती है। लकड़ी का चूल्हा या घर का बना खाना (**focal thing**) परिवार को जोड़ता और हुनर सिखाता है, जबकि बटन दबाते ही काम करने वाला उपकरण हमें केवल एक निष्क्रिय उपभोक्ता बना देता है।',
          simpleDeepHi:
            '**Borgmann (1984)** के अनुसार एक **thing** (जैसे वायलिन या पगडंडी) को उसके संदर्भ, कौशल और शारीरिक जुड़ाव से अलग नहीं किया जा सकता, जबकि एक **device** की मशीनरी बदलती और छिपी रहती है ताकि बस अंतिम आराम बेचा जा सके। इसका सुधार तकनीक छोड़ने में नहीं, बल्कि जीवन में **Focal Practices** को सचेत जगह देने में है।',
          layer1_whatIsIt:
            'In *Technology and the Character of Contemporary Life* (`1984`), **Albert Borgmann** argues that modern technology operates through a distinctive pattern he calls the **device paradigm**: it splits a **commodity** (the effortless end we consume, like warmth or instant music) from a concealed, complex **machinery** (the furnace, power grid, or streaming server). By making goods instantly, ubiquitously, and effortlessly available, devices displace **focal things and focal practices**—activities like cooking a shared meal, tending a hearth, or playing an acoustic instrument that demand bodily skill, attention, and community.',
          layer2_whyItMattersAndAnalogy:
            'Compare a **wood-burning hearth** (`a focal thing`) with a **central heating furnace** (`a technological device`). Chopping, stacking, and lighting wood anchors a family’s daily rhythm, fosters patience and shared presence around the fire, and connects people to weather and forest. Central heating delivers *the same commodity* (`70°F air`) silently from a hidden basement box at the flick of a thermostat—freeing our time, yet leaving us strangely disengaged, bored, and isolated in front of screens (`consuming yet more effortless commodities`).',
          layer3_deepMechanism:
            '1. **Means–End Bifurcation in Devices:** A **thing** (`e.g., a violin, a home-cooked meal, a mountain trail`) cannot be separated from its context, physical engagement, and disciplined skill. A **device**, by contrast, renders its *machinery* opaque, standardized, and disposable while isolating its *commodity* for effortless consumption (`instant, safe, ubiquitous, easy`).\n2. **The Irony of Disburdenment:** Technology promises to free us from toil (`disburdenment`) for higher pursuits, yet in practice we tend to fill that freed time with *further passive consumption* (`television, infinite scrolling, fast food`), leading to shallow distraction rather than deep engagement.\n3. **Focal Realism (`Not Luddism`):** Borgmann does **not** urge abandoning modern medicine, electricity, or infrastructure; rather, he calls for **reforming technology’s role**—relegating devices to the background of necessity while foregrounding **focal things and practices** that orient a meaningful life.',
          layer4_dialecticalObjections:
            '**Liberal-Pragmatist objection:** Central heating and microwaves liberated millions—especially women historically trapped in unpaid domestic drudgery—to pursue education, art, and public life; romanticizing wood-splitting ignores oppressive labor.\n**Borgmann’s reply:** Liberation from crushing drudgery is a genuine achievement of devices, which is why Borgmann explicitly rejects pre-modern nostalgia. His critique targets what happens **beyond basic necessity**: when the device paradigm colonizes *all* leisure, meals, music, and conversation, effortless consumption strips life of depth and shared commitment.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap:** Do not confuse **Heidegger’s *Gestell*** with **Borgmann’s *Device Paradigm***. Although Borgmann draws deeply on Heidegger’s critique of technology and “the thing,” Borgmann **empirically grounds and democratizes** the diagnosis: unlike Heidegger’s mysterious ontological destining (`where only a god or poetic shift seems to save us`), Borgmann locates clear, everyday structural differences between *devices* and *focal practices* that citizens and democratic policies can intentionally foster.',
          primarySource: 'Borgmann (1984), pp. 85–101',
          recallAnchor:
            'Thing = inseparable engagement & skill (hearth, meal) | Device = hidden machinery + effortless commodity (thermostat, fast food) → Reform via Focal Practices.',
        },
        {
          id: 'sem4_dse52_u3_c2',
          name: 'Technology and Democracy: The Irony of Liberal Neutrality (Borgmann 1984)',
          tier: 'Advanced',
          simpleBasicsHi:
            '*’Technology and Democracy’* में **Borgmann (1984)** उदारवादी लोकतंत्र की एक मज़ेदार विडंबना पकड़ते हैं। मान लीजिए कोई नगर परिषद कहे कि वह ’अच्छे जीवन’ के बारे में पूरी तरह तटस्थ रहेगी और सिर्फ आर्थिक रफ्तार बढ़ाएगी, लेकिन इसके लिए पार्क और लाइब्रेरी हटाकर सिर्फ बड़े हाईवे और मॉल बना दे — तो वह ’तटस्थ’ रहते हुए भी असल में **device paradigm** वाली उपभोक्तावादी संस्कृति को थोप देती है।',
          simpleDeepHi:
            '**Borgmann (1984, pp. 85–101)** दिखाते हैं कि Rawls या Mill जैसी **liberal neutrality** जब अच्छा जीवन क्या है इस पर बोलने से बचती है, तो सार्वजनिक जीवन अपने आप तकनीकी उपभोग और बाजार के हवाले हो जाता है। इसके जवाब में वे ऐसे लोकतांत्रिक फैसलों की वकालत करते हैं जो सार्वजनिक पार्कों, कला और साझा **focal spaces** की रक्षा करें।',
          layer1_whatIsIt:
            'In the chapter *“Technology and Democracy”* (`1984, pp. 85–101`), **Borgmann** exposes a profound political paradox: modern liberal democracy claims to remain **neutral about the good life** so citizens can freely choose their own values. Yet by refusing to debate the substantive worth of technological consumption, liberal politics treats the **device paradigm** as a neutral background—allowing technological infrastructure and consumer capitalism to *quietly dictate* what counts as a good life.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a town council declares it will remain strictly “neutral” about whether citizens value local parks, walkable plazas, and libraries—choosing instead only to “maximize economic efficiency and individual mobility” by building multi-lane highways and strip malls. That policy looks neutral on paper, yet it systematically makes walking, civic gathering, and local community nearly impossible while favoring private driving and atomized shopping. Neutrality toward *things* and *devices* is therefore a myth: **every public infrastructure promotes one vision of human flourishing over another**.',
          layer3_deepMechanism:
            '1. **The Promise of Liberal Democracy:** Liberal theory (`Locke, Mill, Rawlsian neutrality`) separates *public justice/rights* from *private conceptions of the good*, restricting government to guaranteeing liberty, security, and material prosperity.\n2. **The Covert Assumption (`The Paradigm as Default Good`):** Because prosperity and individual liberty are measured through **technological availability** (`higher GDP, faster transit, endless consumer options`), liberal democracy tacitly adopts the **device paradigm as its unacknowledged public philosophy**.\n3. **Erosion of Civic Virtue:** As citizens relate to the state mainly as taxpayers demanding efficient delivery of commodities and security (`treating politics itself as a service device`), active democratic participation withers into apathy, lobbying, and private consumption.\n4. **Borgmann’s Prescription:** A revitalized democracy must break the taboo against discussing the **good life** in public—protecting public focal realities (`wilderness, civic spaces, arts, community institutions`) and democratically limiting the totalizing reach of commodity consumption.',
          layer4_dialecticalObjections:
            '**Rawlsian / Political-Liberal objection:** Once the state endorses particular “focal practices” or visions of the good life, it risks paternalism and coercion against minorities with different lifestyles in a pluralistic society.\n**Borgmann’s reply:** Refusing to discuss the good life publicly does **not** preserve pluralism; it simply hands the monopoly over public culture and built environments to corporate market-driven devices (`which aggressively standardize tastes and atomize communities`). Democratic debate over shared civic spaces (`parks, public transit, libraries`) enables plural focal practices rather than imposing a single dogma.',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Connection:** Notice Borgmann’s contrast between **conservative and liberal politics** in *Technology and Democracy* (`pp. 85–101`): conservatives celebrate traditional moral order yet enthusiastically embrace deregulated industrial capitalism (`which destroys the very traditional communities they claim to defend`), while liberals celebrate individual autonomy and social justice yet equate progress with expanding commodity distribution (`which undermines active citizenship`). Both remain trapped inside the device paradigm.',
          primarySource: 'Borgmann (1984), pp. 85–101',
          recallAnchor:
            'Liberal neutrality on the good life → surrenders public culture to the Device Paradigm → citizens become passive consumers; solution = democratic defense of focal public spaces.',
        },
        {
          id: 'sem4_dse52_u3_c3',
          name: 'New Social Media and Technomoral Virtues (Vallor 2016)',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Shannon Vallor (2016)** Aristotle, Confucianism और Buddhism की **virtue ethics** को सोशल मीडिया पर लागू करती हैं। अपने फोन के नोटिफिकेशन फीड को एक अनदेखे ’moral gym’ या ध्यान के ’junk-food cafeteria’ की तरह देखिए: आप दस प्राइवेसी नियम पढ़ लें, पर अगर एल्गोरिद्म रोज़ गुस्से, तंज और उथली प्रतिक्रियाओं को इनाम दे, तो हमारी सहानुभूति और धैर्य की आदत धीरे-धीरे कमज़ोर पड़ने लगती है।',
          simpleDeepHi:
            '**Vallor (2016, pp. 159–187)** तर्क देती हैं कि तेज बदलती तकनीक से पैदा होने वाली **acute technosocial opacity** के कारण पुराने नियम (`deontology`) और भविष्य के नतीजों का गणित (`consequentialism`) हमेशा पिछड़ जाते हैं। इसलिए हमें ईमानदारी, आत्म-नियंत्रण, विनम्रता और **moral attention** जैसे **technomoral virtues** विकसित करने होंगे ताकि तकनीक मानवीय विकास में मददगार बने।',
          layer1_whatIsIt:
            'In *Technology and the Virtues* (`2016, pp. 159–187`), **Shannon Vallor** applies **virtue ethics**—integrating Aristotle, Confucianism, and Buddhism—to **new social media**. Rather than merely asking whether platforms obey abstract rules (`deontology`) or maximize net utility (`consequentialism`), Vallor asks **what kinds of moral character and habits social media cultivate**. To flourish amid rapid, unpredictable technological change (**acute technosocial opacity**), users and designers must nurture **technomoral virtues** such as honesty, empathy, humility, self-control, civic courage, and moral attention.',
          layer2_whyItMattersAndAnalogy:
            'Think of your smartphone’s notification feed as an invisible **moral gym**—or a junk-food cafeteria for attention. You can read ten privacy policies (`rule-following`), yet if algorithmic feeds constantly reward outrage, performative snark, effortless “slacktivism,” and curated vanity, they quietly train bad moral habits: impatience, tribal hostility, and shallow empathy. Virtue ethics asks not “did I break a rule today?” but “who is this daily digital habit turning me into?”',
          layer3_deepMechanism:
            '1. **Why Virtue Ethics (`Acute Technosocial Opacity`):** Because emerging technologies evolve faster than legal codes and generate unforeseen systemic ripple effects, neither fixed rule-lists nor long-term consequentialist predictions suffice; we need resilient **moral character** (`phronēsis` / practical wisdom) capable of navigating novel situations.\n2. **Relational Selfhood Across Three Traditions:** Drawing on **Aristotelian *habitus* (`ethos`)**, **Confucian relational cultivation (`ren` / *li*)**, and **Buddhist mindful awareness (`karuṇā` / right attention)**, Vallor shows that human character is not formed in solitary isolation—it is **habituated through daily social tools and practices**.\n3. **Pathologies of New Social Media (`pp. 159–187`):** Vallor audits how social media both *promises* connection and *distorts* key virtues: *(a)* **Empathy & Compassion** (`replaced by low-cost “likes” or desensitized voyeurism at distant suffering`); *(b)* **Honesty & Sincerity** (`curated personas, echo chambers, viral misinformation`); *(c)* **Self-Control & Attention** (`dopamine-driven infinite scroll fracturing deep reflection`); *(d)* **Civic Courage & Solidarity** (`algorithmic tribalism punishing nuance and promoting performative shaming`).\n4. **Design + Personal Cultivation:** Technomoral virtues are not purely private burdens; platforms must also be redesigned (`“value-sensitive” / virtue-scaffolding architectures`) to reward patient deliberation rather than outrage.',
          layer4_dialecticalObjections:
            '**Structuralist / Political-Economy objection (`Surveillance Capitalism critique`):** Focusing on individual “virtues” like digital self-control blames users for addictive platform architectures engineered by billionaire monopolies—what is needed is antitrust regulation, not Aristotelian self-help.\n**Vallor’s reply:** Virtue ethics is **not** individualistic self-help! Following Aristotle and Confucius, Vallor insists moral habits depend constitutively on **shared institutions and material environments** (`polis` / `li`). Cultivating technomoral citizens is precisely what enables collective political demand for ethical platform regulation and humane engineering.',
          layer5_expertFrontierAndTrap:
            '**Expert Nuance (`Vallor 2016, Ch. 7`):** Avoid caricaturing Vallor as anti-social-media. She explicitly documents **genuine technomoral affordances** of new social media—such as exposing marginalized voices during democratic uprisings, sustaining long-distance care networks, and rapid mutual-aid coordination—showing that platforms are **morally ambivalent** environments whose outcomes depend on both architectural incentives and cultivated user virtues.',
          primarySource: 'Vallor (2016), pp. 159–187',
          recallAnchor:
            'Acute Technosocial Opacity → rules & utility calculations lag behind → need Technomoral Virtues (Aristotle + Confucius + Buddhism) to counter algorithmic outrage & nurture humane design.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'sem4_dse52_u3_arg1',
          title: 'Borgmann’s Critique of Liberal Democracy’s Covert Technological Neutrality',
          proponent: 'Albert Borgmann',
          sourceWork: 'Technology and Democracy, in Technology and the Character of Contemporary Life (1984), pp. 85–101',
          premises: [
            'P1: Liberal democratic theory holds that the state should remain neutral regarding competing conceptions of the good life, restricting politics to rights, justice, and prosperity.',
            'P2: In advanced industrial societies, prosperity and liberty are operationalized as expanding availability of effortless commodities via the device paradigm.',
            'P3: Expanding the device paradigm systematically displaces focal things and practices, transforming active citizens into passive consumers and shaping everyday life around a specific consumerist vision of the good.',
          ],
          bridgeRule:
            'Performative Contradiction of Neutrality: A political order that presupposes and subsidizes an infrastructure biased toward atomized commodity consumption is not substantively neutral about the good life.',
          conclusion:
            '⊢ Genuine democracy must bring questions of the good life and focal practices into public deliberation, curbing the dominance of the device paradigm rather than treating it as neutral background.',
          classicObjection:
            'Political liberals object that state promotion of “focal practices” violates pluralism and opens the door to illiberal moral paternalism.',
          counterReply:
            'Borgmann replies that leaving cultural space to commercial device proliferation already imposes a de facto orthodoxy of consumerism; democratic public protection of parks, arts, and civic spaces secures genuine pluralism of focal engagement.',
          simpleSummaryHi:
            'Borgmann दिखाते हैं कि liberal democracy यह दावा करती है कि राज्य ’अच्छे जीवन’ (good life) के सवाल पर तटस्थ (neutral) रहेगा और सिर्फ अधिकार व समृद्धि देगा। लेकिन असल में समृद्धि का मतलब आज device paradigm के ज़रिए बिना मेहनत मिलने वाली चीज़ों (effortless commodities) को बढ़ाना बन गया है, जो focal things और focal practices को मिटाकर नागरिकों को सुस्त उपभोक्ता (passive consumers) बना देता है। जब liberals कहते हैं कि राज्य का focal practices को बढ़ावा देना paternalism होगा, तो Borgmann जवाब देते हैं कि बाजार के devices को खुली छूट देना भी तो consumerism को ही थोपना है।',
        },
        {
          id: 'sem4_dse52_u3_arg2',
          title: 'Vallor’s Technomoral Virtue Argument for New Social Media',
          proponent: 'Shannon Vallor',
          sourceWork: 'New Social Media and Technomoral Virtues, in Technology and the Virtues (2016), pp. 159–187',
          premises: [
            'P1: Under conditions of acute technosocial opacity, rapid digital innovation outpaces fixed deontological rules and renders long-term consequentialist predictions unreliable.',
            'P2: New social media platforms do not merely transmit messages; through algorithmic curation and feedback loops, they actively habituate users’ attention, empathy, honesty, and civic dispositions.',
            'P3: Human flourishing in a mediated world requires moral agents and technical architectures capable of exercising practical wisdom (phronēsis) and moral resilience.',
          ],
          bridgeRule:
            'Habituation + Epistemic Opacity Principle: When tools actively mold moral character under conditions where outcomes cannot be fully foreseen, ethical evaluation must center on virtue cultivation and virtue-supporting design.',
          conclusion:
            '⊢ Evaluating and reforming social media requires a technomoral virtue framework—cultivating habits like empathy, honesty, self-control, and civic courage while redesigning platforms to scaffold rather than exploit moral character.',
          classicObjection:
            'Deontologists and structural regulators argue that binding legal duties (data privacy laws, algorithmic bans) are far more reliable than hoping corporations or users become “virtuous.”',
          counterReply:
            'Vallor replies that laws and regulations require virtuous citizens and lawmakers to enact and enforce them in good faith—without technomoral civic courage, empathy, and honesty, legal rules are easily gamed or ignored.',
          simpleSummaryHi:
            'Vallor कहती हैं कि तेज़ी से बदलती digital दुनिया में acute technosocial opacity की वजह से न तो पुराने पक्के नियम (deontology) काम आते हैं और न ही लंबे समय के नतीजों का सटीक हिसाब (consequentialism) लग पाता है। ऊपर से social media के algorithms रोज़ाना हमारे ध्यान, सहानुभूति (empathy) और आदतों को ढालते हैं, इसलिए हमें technomoral virtues और practical wisdom (phronēsis) की ज़रूरत है। अगर आलोचक कहें कि नैतिक गुणों से ज़्यादा सख्त कानूनी नियम (privacy laws) ज़रूरी हैं, तो Vallor जवाब देती हैं कि अच्छे कानून बनाने और उन्हें ईमानदारी से लागू करने के लिए भी तो गुणी नागरिकों और नेताओं की ज़रूरत होती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Device Paradigm',
          tradition: 'Phenomenological Philosophy of Technology',
          literalMeaning: 'Pattern of separating hidden mechanism from available product',
          technicalMeaning:
            'Borgmann’s term for the defining pattern of modern technology, which conceals complex, standardized machinery while delivering effortless, ubiquitous, disposable commodities.',
          simpleMeaningHi:
            'Device Paradigm, Borgmann का दिया हुआ शब्द है जो आधुनिक तकनीक के उस पैटर्न को बताता है जहाँ जटिल मशीनरी को छुपा दिया जाता है और सामने बस बिना मेहनत की तैयार सुविधा (commodity) परोस दी जाती है। यह Focal Thing और Focal Practice के उलट है।',
          contrastTerm: 'Focal Thing / Focal Practice',
          sourceAnchor: 'Borgmann (1984), pp. 85–101',
        },
        {
          term: 'Focal Thing / Focal Practice',
          tradition: 'Phenomenological Philosophy of Technology',
          literalMeaning: 'From Latin focus (“hearth”)—what gathers attention and meaning',
          technicalMeaning:
            'An engaging, contextual entity (`hearth, trail, musical instrument`) and its disciplined human practice that demand skill, patience, and presence, grounding meaning against passive consumption.',
          simpleMeaningHi:
            'Focal Thing (जैसे चूल्हा, वाद्ययंत्र या पगडंडी) और उससे जुड़ी Focal Practice वे चीज़ें और आदतें हैं जो हमसे हुनर, धैर्य और पूरा ध्यान माँगती हैं और जीवन को गहरा अर्थ देती हैं। यह सुस्त उपभोक्ता वाले Device और commodity से बिल्कुल अलग हैं।',
          contrastTerm: 'Technological Commodity / Device',
          sourceAnchor: 'Borgmann (1984), pp. 85–101',
        },
        {
          term: 'Technomoral Virtue',
          tradition: 'Cross-Cultural Virtue Ethics of Technology',
          literalMeaning: 'Moral excellence adapted to technological life',
          technicalMeaning:
            'A cultivated disposition of character (`honesty, empathy, humility, self-control, civic courage, technomoral wisdom`) equipping humans to flourish and govern emerging technologies responsibly.',
          simpleMeaningHi:
            'Technomoral Virtue वे सीखे हुए अच्छे चरित्र गुण हैं—जैसे ईमानदारी, सहानुभूति (empathy), आत्म-संयम (self-control) और civic courage—जो तकनीकी दुनिया में सही फैसले लेने में मदद करते हैं। ये algorithms से होने वाले ध्यान-भटकाव और moral deskilling का जवाब हैं।',
          contrastTerm: 'Algorithmic Moral Deskilling / Habitual Distraction',
          sourceAnchor: 'Vallor (2016), pp. 159–187',
        },
        {
          term: 'Acute Technosocial Opacity',
          tradition: 'Virtue Ethics of Emerging Technologies',
          literalMeaning: 'Severe inability to foresee coupled technical and social futures',
          technicalMeaning:
            'The condition in which accelerating technological convergence makes long-term social consequences radically unpredictable, defeating purely rule-based or utilitarian forecasting.',
          simpleMeaningHi:
            'Acute Technosocial Opacity का मतलब है तेज़ी से आपस में जुड़ती तकनीकों के कारण भविष्य के सामाजिक असर का अंदाज़ा न लगा पाना। इस अनिश्चितता के कारण पुराने सीधे risk calculation या सिर्फ नियम-आधारित तरीके नाकाम हो जाते हैं।',
          contrastTerm: 'Predictable Linear Risk Calculation',
          sourceAnchor: 'Vallor (2016), pp. 159–187',
        },
      ],
    },
    {
      unitNumber: 4,
      unitTitle: 'Technology and Lifeworld',
      whatThisUnitCovers:
        'Unit 4 turns to phenomenology, empirical mediation, and temporal anthropology to ask how technology shapes lived human experience (*Lebenswelt*). **Peter-Paul Verbeek (2001, pp. 119–146)** presents **Don Ihde’s** **postphenomenological** framework (*the empirical turn*), mapping how concrete artifacts co-constitute human subjectivity and world through four relational schemas, **amplification/reduction**, and **multistability**. **Bernard Stiegler (1998, pp. 1–27)** radically rethinks the human–technics relation in the General Introduction to *Technics and Time, 1: The Fault of Epimetheus*, arguing that humanity has no natural essence prior to tools: through **epiphylogenesis**, technics is the constitutive origin of human memory and temporality.',
      simpleIntro:
        'Have you ever worn glasses for so long that you forget they are on your nose—until they smudge? That is technology quietly reshaping how you see the world! In this final unit, you enter the ’empirical turn’ and continental media philosophy to ask how tools weave directly into human perception and memory. Through Peter-Paul Verbeek’s guide to Don Ihde, you map four everyday ways we relate to gadgets—feeling them as body extensions, reading dials, chatting with bots, or ignoring humming air-conditioners in the background. Then Bernard Stiegler goes even further: using the Greek myth of Epimetheus, he argues humans were never ’pure natural creatures’ first—tools invented us just as much as we invented tools.',
      simpleIntroHi:
        'क्या आपने कभी गौर किया है कि जब आप लगातार चश्मा पहनते हैं तो आप भूल ही जाते हैं कि वह नाक पर रखा है — जब तक उस पर धूल न जम जाए? यही तकनीक का आपके देखने के तरीके को चुपचाप बदल देना है! इस आखिरी unit में आप **’empirical turn’** और महाद्वीपीय मीडिया दर्शन से पूछते हैं कि औज़ार सीधे हमारे अनुभव और याददाश्त में कैसे बुने होते हैं। Peter-Paul Verbeek के ज़रिए आप **Don Ihde** के चार मानव-औज़ार संबंध सीखते हैं — शरीर का हिस्सा बनना, मीटर पढ़ना, बॉट से बात करना, या पीछे गुनगुनाते एसी की तरह पृष्ठभूमि में रहना। फिर **Bernard Stiegler** Epimetheus के यूनानी मिथक से साबित करते हैं कि इंसान पहले कोई ’शुद्ध प्राकृतिक जीव’ नहीं था; पहले दिन से ही औज़ारों ने हमें गढ़ा है।',
      readingGuides: [
        {
          citation: 'Verbeek, P.-P. (2001) — Don Ihde: The Technological Lifeworld',
          simpleTakeaway:
            'Instead of writing sweeping doom-speeches about ’Technology’ in capital letters, Don Ihde looks closely at real things like telescopes, stethoscopes, and thermometers. Verbeek shows Ihde’s four human–tool bonds: embodiment (eyeglasses), hermeneutic reading (a fuel gauge), alterity (talking to a voice assistant), and background hum (a fridge).',
          deepInsight:
            'Exemplifying the ’empirical turn,’ Verbeek reconstructs Ihde’s postphenomenology: technologies are neither neutral intermediaries nor totalizing Gestell, but active mediators co-constituting both subject and world through embodiment, hermeneutic, alterity, and background relations—amplifying some aspects of perception while reducing others.',
          simpleTakeawayHi:
            'बड़े अक्षरों में ’Technology’ पर निराशाजनक भाषण देने के बजाय **Don Ihde** असली चीज़ों — जैसे दूरबीन, स्टेथोस्कोप और थर्मामीटर — को करीब से देखते हैं। Verbeek उनके चार रिश्ते समझाते हैं: **embodiment** (चश्मा जो शरीर का हिस्सा लगे), **hermeneutic** (फ्यूल गेज पढ़ना), **alterity** (वॉइस असिस्टेंट से बात करना), और **background** (फ्रिज की हल्की आवाज़)।',
          deepInsightHi:
            '**Empirical turn** का उदाहरण पेश करते हुए Verbeek Ihde की **postphenomenology** को सामने रखते हैं: तकनीक न तो तटस्थ माध्यम है और न ही एक अकेला *Gestell*, बल्कि एक सक्रिय **mediator** है जो इन चार संबंधों के जरिए विषय और दुनिया दोनों को सह-निर्मित करती है — अनुभव के कुछ पहलुओं को बढ़ाती (**amplification**) और कुछ को घटाती (**reduction**) है।',
        },
        {
          citation: 'Stiegler, B., Beardsworth, R., & Collins, G. (1998) — The Fault of Epimetheus',
          simpleTakeaway:
            'In Greek myth, Epimetheus gave every animal fur, claws, or wings, leaving humans naked and helpless until Prometheus stole fire and tool-craft. Bernard Stiegler reads this myth deeply: unlike animals born with fixed instincts, humans depend on outside tools, writing, and smartphones to carry our memory and make us human.',
          deepInsight:
            'Stiegler challenges metaphysics’ dismissal of technics as secondary supplement, advancing ’originary technicity’: human evolution and temporality co-emerge with externalized memory (’epiphylogenesis’)—from flint tools to digital archives—making technical artifacts the very condition of human consciousness, anticipation, and historical transmission.',
          simpleTakeawayHi:
            'यूनानी मिथक में Epimetheus ने सभी जानवरों को फर, पंजे या पंख बांट दिए और इंसान खाली हाथ रह गया, तब Prometheus ने आग और औज़ारों का हुनर चुराकर दिया। **Bernard Stiegler** इस कथा को गहराई से पढ़ते हैं: निश्चित जन्मजात प्रवृत्ति वाले जानवरों के उलट, इंसान अपनी याददाश्त और पहचान संभालने के लिए बाहरी औज़ारों, लिखावट और स्मार्टफोन पर निर्भर रहता है।',
          deepInsightHi:
            'Stiegler पश्चिमी दर्शन द्वारा तकनीक को महज़ बाहरी पूरक मानने की प्रवृत्ति को चुनौती देते हुए **originary technicity** का सिद्धांत रखते हैं: मानवीय विकास और समय-बोध पत्थर के औज़ारों से लेकर डिजिटल आर्काइव तक बाहरी याददाश्त (**epiphylogenesis**) के साथ ही पैदा हुए हैं, जिससे तकनीकी वस्तुएं हमारी चेतना और इतिहास की बुनियादी शर्त बन जाती हैं।',
        },
      ],
      concepts: [
        {
          id: 'sem4_dse52_u4_c1',
          name: 'Don Ihde’s Technological Lifeworld: Four Relations & Mediation (Verbeek 2001)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Peter-Paul Verbeek (2001)** Don Ihde की **postphenomenology** के चार रोज़मर्रा के मानव-तकनीक संबंध समझाते हैं: चश्मा या अंधे की छड़ी शरीर की तरह पारदर्शी होकर दुनिया दिखाते हैं (**embodiment**); थर्मामीटर या MRI रिपोर्ट हमें संकेतों की तरह पढ़नी पड़ती है (**hermeneutic**); एटीएम या चैटबॉट सामने एक ’दूसरे’ की तरह संवाद करते हैं (**alterity**); और एसी या लाइट का सिस्टम कमरे के माहौल का हिस्सा बनकर पीछे चलता रहता है (**background**)।',
          simpleDeepHi:
            '**Verbeek (2001, pp. 119–146)** इनके सूत्र देते हैं: Embodiment `(Human–Technology) → World`, Hermeneutic `Human → (Technology–World)`, Alterity `Human → Technology (–World)`, और Background। हर तकनीकी मध्यस्थता (**mediation**) अनुभव के एक हिस्से को तेज़ (**amplification**) और दूसरे को धुंधला (**reduction**) करती है, और कोई भी औज़ार कई तरीकों से इस्तेमाल होने की क्षमता (**multistability**) रखता है।',
          layer1_whatIsIt:
            'In *“Don Ihde: The Technological Lifeworld”* (`2001, pp. 119–146`), **Peter-Paul Verbeek** explains Ihde’s **postphenomenology**—part of the **“empirical turn”** in philosophy of technology. Rather than treating “Technology” as a single alienating force (`like classical Heidegger or Jaspers`), Ihde studies **concrete artifacts** in the lifeworld, classifying four distinct ways humans relate to the world through technology: **embodiment**, **hermeneutic**, **alterity**, and **background** relations.',
          layer2_whyItMattersAndAnalogy:
            'Consider four everyday artifacts on your body and desk: *(1)* **Eyeglasses** disappear into your body as you look *through* them at the page (**embodiment**). *(2)* A **mercury thermometer** or MRI readout requires you to *read and interpret* a dial or image to grasp fever or tissue (**hermeneutic**). *(3)* An **ATM or voice assistant** confronts you like a quasi-other you converse or interact *with* (**alterity**). *(4)* A **refrigerator hum or thermostat** runs silently in the environment, shaping your comfort without active attention (**background**). None of these merely “stands neutrally” in front of an unchanged self—each **co-shapes both perceiver and world**.',
          layer3_deepMechanism:
            '1. **Four Formal Schemas (`Verbeek 2001, pp. 124–136`):**\n   - **Embodiment:** `(Human–Technology) → World` (glasses, blind person’s cane, telescope—the artifact becomes quasi-transparent extension of bodily perception).\n   - **Hermeneutic:** `Human → (Technology–World)` (thermometer, spectrograph, ultrasound—human reads the artifact’s representation of the world).\n   - **Alterity:** `Human → Technology (–World)` (robotics, video games, ATMs—the technology appears as a quasi-other or focal interlocutor while the wider world recedes).\n   - **Background:** `Human (Technology/World)` (climate control, lighting, infrastructure—shaping the sensory horizon unobtrusively).\n2. **Amplification and Reduction:** Every mediation is non-neutral: a telescope *amplifies* distant craters while *reducing* peripheral vision and bodily warmth; an ultrasound *amplifies* fetal heartbeat/shape while *reducing* intimate tactile pregnancy to a medical diagnostic screen.\n3. **Multistability:** Artifacts possess **no single fixed essence**; the same technology can stabilize into completely different uses and meanings across cultures (`e.g., the Necker cube shifts visually; the typewriter shifted from a prosthetic for the blind to a corporate office machine`).',
          layer4_dialecticalObjections:
            '**Heideggerian / Critical-Theory objection:** Studying individual eyeglasses and thermometers risks missing macro-level **political power**, capitalist exploitation, and the overarching cultural horizon of *Gestell*.\n**Verbeek / Ihde reply:** Classical transcendentalism jumps backward from concrete artifacts to an abstract, nostalgic “Condition of Modernity” that leaves philosophers powerless to critique or improve actual design. Postphenomenology’s **empirical turn** reveals *exactly how* specific artifacts script user perception and moral action—making ethical design intervention possible.',
          layer5_expertFrontierAndTrap:
            '**Expert Nuance (`Verbeek 2001, pp. 136–146`):** Do not treat **“technological intentionality”** as meaning artifacts possess conscious minds! For Ihde and Verbeek, technological intentionality means that artifacts carry **material trajectories or directionalities** (`e.g., a fountain pen inclines toward slow cursive reflection, while a word processor inclines toward rapid cut-and-paste revision`), co-constituting both the *subject* who acts and the *object* experienced—breaking cleanly with Cartesian subject–object dualism.',
          primarySource: 'Verbeek (2001), pp. 119–146',
          recallAnchor:
            '4 Relations: Embodiment (H–T)→W | Hermeneutic H→(T–W) | Alterity H→T(–W) | Background | Mediation = Amplification + Reduction + Multistability.',
        },
        {
          id: 'sem4_dse52_u4_c2',
          name: 'Stiegler’s Originary Technicity and the Fault of Epimetheus (Stiegler 1998)',
          tier: 'Expert',
          simpleBasicsHi:
            '**Bernard Stiegler (1998)** कहते हैं कि अगर आप हर ’कृत्रिम’ औज़ार, शब्द, किताब, घड़ी और स्मार्टफोन को छीलकर उसके नीचे ’शुद्ध प्राकृतिक इंसान’ खोजना चाहें, तो नीचे कोई इंसान बचेगा ही नहीं! Epimetheus की भूल की वजह से इंसान बिना किसी पक्के प्राकृतिक हथियार या तय गुण के पैदा हुआ, इसलिए **tekhnē** (औज़ार और हुनर) ही पहले दिन से हमें इंसान बनाते हैं।',
          simpleDeepHi:
            '**Stiegler (1998, pp. 1–27)** बताते हैं कि Plato से ही दर्शन ने जीवित स्मृति के मुकाबले बाहरी तकनीक (*hypomnēsis*) को दबाया। वे दो आम स्मृतियों (जेनेटिक और व्यक्तिगत न्यूरल याददाश्त) के साथ एक तीसरी याददाश्त जोड़ते हैं — **epiphylogenesis**, यानी औज़ारों, किताबों और डिजिटल माध्यमों में बाहर सुरक्षित रखी गई सांस्कृतिक स्मृति, जो इंसान के अतीत और भविष्य की समझ (**temporality**) को संभव बनाती है।',
          layer1_whatIsIt:
            'In the General Introduction to *Technics and Time, 1: The Fault of Epimetheus* (`1998, pp. 1–27`), **Bernard Stiegler** argues that Western philosophy since Plato has repressed **technics (*tekhnē*)**, treating tools as mere external instruments invented *after* a pure human essence already existed. Reading the myth of **Prometheus and Epimetheus** alongside paleoanthropologist **André Leroi-Gourhan**, Stiegler contends that humans are constituted by an **originary default of essence**—and therefore **technics is the condition of human memory, time, and consciousness itself**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine trying to peel away every “artificial” tool, word, number, book, smartphone, and clock to discover the “pure, natural human” underneath. Stiegler argues you would find **nothing human left**! Just as fish belong to water, humans become temporal, thinking beings only *by exteriorizing memory into stone tools, language, writing, and digital archives*. Tools are not crutches added later to a complete body; human evolution and technical evolution co-emerge as **one single prosthetic history**.',
          layer3_deepMechanism:
            '1. **Philosophy’s Repression of *Tekhnē* (`pp. 1–12`):** From Plato’s opposition between living philosophical memory (*epistēmē*/*mnēmē*) and dead written signs (*hypomnēsis*/*tekhnē*), philosophy has treated technics as secondary, exterior, and corrupting.\n2. **The Myth of Epimetheus (`pp. 16–27`):** Charged with distributing natural traits (`claws, fur, speed`) to all creatures, **Epimetheus** (“afterthought / forgetting”) exhausts every quality before reaching humans, leaving humanity naked and without fixed essence (**the fault of Epimetheus**). To save them, **Prometheus** (“forethought”) steals **fire and technical skill (*tekhnē*)**, making *prostheticity* (`lacking a nature, needing tools`) the paradoxical “origin” of humanity.\n3. **Epiphylogenesis:** Biological life transmits genetic memory (`phylogenesis`) and individual neural memory (`epigenesis`), both of which vanish at death. Humans alone add a **third memory layer—*epiphylogenesis***: the conservation and transmission of individual experience *outside* the body in technical artifacts (`flint tools, cave paintings, books, algorithms`).\n4. **Time & Anticipation:** Because we lack fixed biological instincts and survive via **exteriorized prosthetic traces**, human consciousness experiences **temporality** (`anticipation of a future through an inherited technical past`).',
          layer4_dialecticalObjections:
            '**Biological-Naturalist objection:** Brain expansion (`genetics`) came first and enabled tool-making afterward; tools are evolutionary byproducts of human intelligence, not its cause.\n**Stiegler’s reply (`via Leroi-Gourhan`):** Paleoanthropological fossils show that upright posture, freed hands, chipped flint tools, and cortical brain expansion evolved in **coupled structural reciprocity**—the flint stone shaped the cortex just as the hand shaped the flint.',
          layer5_expertFrontierAndTrap:
            '**Expert Nuance (`Stiegler 1998, pp. 4–17`):** Stiegler’s critique is **double-edged** against both *Metaphysics* and *Heidegger*. While praising Heidegger for questioning technology ontologically, Stiegler objects that Heidegger still treats concrete technical history (`paleolithic tools, writing, industrial media`) as mere “ontic” fallback inside *Gestell*—missing how **“the who” (Dasein) and “the what” (technical artifact) co-invent each other** across every epoch.',
          primarySource: 'Stiegler (1998), pp. 1–27',
          recallAnchor:
            'Epimetheus’s forgetting → human default of essence → Prometheus’s tekhnē → Epiphylogenesis (3rd memory exteriorized in tools) → technics constitutes human time.',
        },
        {
          id: 'sem4_dse52_u4_c3',
          name: 'Empirical Turn vs. Originary Technicity: Comparing Verbeek/Ihde and Stiegler',
          tier: 'Advanced',
          simpleBasicsHi:
            'Unit 4 में दो मजबूत तरीकों की तुलना दिखती है: **Ihde और Verbeek (2001)** उन सूक्ष्म वनस्पतिशास्त्रियों की तरह हैं जो अलग-अलग गैजेट्स (जैसे अल्ट्रासाउंड या स्मार्टफोन) को करीब से देखते हैं कि वे हमारे अनुभव को कैसे बदलते हैं; वहीं **Stiegler (1998)** एक लंबे ऐतिहासिक चिंतक की तरह पूछते हैं कि औज़ारों में बाहर संचित हमारी याददाश्त कैसे पूरे मानव समय और संस्कृति को आकार देती है।',
          simpleDeepHi:
            'दोनों ही दृष्टिकोण **Heidegger** के एकतरफा निराशावाद (*Gestell*) और पुराने Subject–Object द्वैत को नकारकर **co-constitution** को मानते हैं। फर्क पद्धति का है: Ihde/Verbeek **empirical turn** के तहत स्थानीय स्तर पर **multistable artifacts** की **micro-mediation** का अध्ययन करते हैं, जबकि Stiegler **diachronic epiphylogenesis** के ज़रिए तकनीक और मानवीय समय के ऐतिहासिक संबंध की पड़ताल करते हैं।',
          layer1_whatIsIt:
            'Unit 4 stages a crucial methodological contrast inside contemporary continental/American philosophy of technology. **Ihde and Verbeek (`2001`)** champion the **empirical turn (postphenomenology)**—analyzing how particular artifacts mediate human perception and action in specific lifeworld contexts. **Stiegler (`1998`)** retains a **quasi-transcendental, historical-genealogical** lens—asking how technical exteriorization constitutes human temporality, memory, and cultural disorientation *epoch by epoch*.',
          layer2_whyItMattersAndAnalogy:
            'If **Ihde/Verbeek** act like microscopic **botanists** examining how each specific species of tool (`ultrasound, telescope, smartphone`) alters lived experience without grand fatalism, **Stiegler** acts like an **evolutionary historian of memory**, warning what happens when industrial media (`automated algorithms, streaming feeds`) hijack *epiphylogenetic* memory faster than societies can adopt them into shared culture.',
          layer3_deepMechanism:
            '1. **Shared Rejection of Heideggerian Monolithism:** Both Ihde/Verbeek and Stiegler reject reducing all technologies to an undifferentiated doom (*Gestell*) and insist that **humans and technologies co-constitute one another** (rejecting both naive Subject-controls-Object instrumentalism and pure Object-overwhelms-Subject determinism).\n2. **Divergence in Unit of Analysis:** Ihde/Verbeek focus on **synchronic, micro-level bodily/perceptual mediation** (`e.g., how a dentist’s probe or astronomical CCD camera transforms perception via amplification/reduction`). Stiegler focuses on **diachronic, macro-level technical epochs and memory** (`how writing, printing, photography, and digital networks reorganize collective retention and anticipation`).\n3. **Normative Payoff:** Postphenomenology guides **artifact-level ethical design** (`Verbeek`: designing technologies that mediate responsibly), whereas Stiegler guides **cultural and political critique of attention, memory, and industrial disorientation** (`when technical speed outpaces social adoption`).',
          layer4_dialecticalObjections:
            '**Postphenomenologist critique of Stiegler:** Stiegler’s grand narrative of “Technics” and *epiphylogenesis* risks slipping back into sweeping generalizations that overlook *multistability* and users’ creative re-appropriations of tools.\n**Stieglerian critique of Postphenomenology:** Focusing narrowly on individual human–artifact relations (`me + my glasses`) overlooks how industrial **mnemotechnologies** (`global digital platforms`) standardize collective memory and short-circuit intergenerational transmission.',
          layer5_expertFrontierAndTrap:
            '**Synthesis Bridge for DU Exams:** Together, **Verbeek/Ihde** and **Stiegler** complete the arc of **DSE 52**: Unit 1 asked whether technology is neutral or an ontological frame (*Gestell*); Unit 2 saw science and technics fuse in *technosciences*; Unit 3 asked how devices and social media reshape *democracy and virtue*; Unit 4 proves *why* these stakes are existential—because technology is neither outside knowledge (Unit 2) nor outside politics (Unit 3), nor outside **human experience and time itself** (Unit 4).',
          primarySource: 'Verbeek (2001), pp. 119–146; Stiegler (1998), pp. 1–27',
          recallAnchor:
            'Both reject Subject–Object dualism & Heideggerian fatalism: Ihde/Verbeek = empirical micro-mediation (multistable artifacts) | Stiegler = diachronic epiphylogenesis (technics & time).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'sem4_dse52_u4_arg1',
          title: 'Ihde & Verbeek’s Postphenomenological Mediation Argument',
          proponent: 'Don Ihde (via Peter-Paul Verbeek)',
          sourceWork: 'Don Ihde: The Technological Lifeworld (2001), pp. 119–146',
          premises: [
            'P1: Classical philosophy of technology (e.g., Heidegger, Jaspers) treats “Technology” as a single transcendental condition that alienates a pre-existing human subject from nature.',
            'P2: Empirical inspection of concrete artifacts shows they mediate human–world relations in four distinct ways (embodiment, hermeneutic, alterity, background), always amplifying some aspects of experience while reducing others.',
            'P3: Moreover, artifacts are multistable—their operational meaning stabilizes only through situated human use and cultural context, co-shaping both subjectivity and objectivity.',
          ],
          bridgeRule:
            'Empirical Relationality Principle: If technological mediation co-constitutes both perceiver and perceived in plural, context-dependent ways, then technology possesses neither a monolithic alienating essence nor neutral transparency.',
          conclusion:
            '⊢ Philosophy of technology must take an “empirical turn” (postphenomenology), analyzing concrete human–technology–world mediations rather than issuing blanket condemnations of “Technology.”',
          classicObjection:
            'Critical theorists object that micro-level postphenomenology neglects structural economic power, labor exploitation, and systemic ecological crisis.',
          counterReply:
            'Verbeek replies that postphenomenological analysis complements political critique by uncovering the precise material mechanisms through which artifacts script human habits, moral perceptions, and democratic possibilities.',
          simpleSummaryHi:
            'Ihde और Verbeek कहते हैं कि Heidegger जैसे classical दार्शनिक पूरी ’Technology’ को एक ही बड़ी अलगाव वाली ताकत मान लेते हैं, जबकि असल औज़ारों को पास से देखने पर पता चलता है कि वे इंसान और दुनिया के रिश्ते को चार अलग तरीकों (embodiment, hermeneutic, alterity, background) से जोड़ते हैं। इसके अलावा औज़ार multistable होते हैं—यानी उनका इस्तेमाल और मतलब समाज व संदर्भ के हिसाब से बदलता है। जब critical theorists कहते हैं कि यह नज़रिया बड़ी आर्थिक ताकत और पर्यावरण संकट को छोड़ देता है, तो Verbeek जवाब देते हैं कि यह political critique का विरोधी नहीं, बल्कि उसका पूरक है क्योंकि यह दिखाता है कि औज़ार ज़मीन पर कैसे असर डालते हैं।',
        },
        {
          id: 'sem4_dse52_u4_arg2',
          title: 'Stiegler’s Originary Prostheticity Argument (The Fault of Epimetheus)',
          proponent: 'Bernard Stiegler',
          sourceWork: 'General Introduction, Technics and Time, 1 (1998), pp. 1–27',
          premises: [
            'P1: Classical metaphysics opposes living human interiority (epistēmē, natural memory, soul) to technics (tekhnē), treating tools as secondary exterior prostheses invented after human essence is complete.',
            'P2: Yet both paleoanthropology (coupled evolution of flint tools and cortex) and the Epimetheus–Prometheus myth show that humans emerge through an originary lack of fixed instinctual qualities, surviving only via technical exteriorization.',
            'P3: Unlike animals, human beings conserve and inherit non-genetic experience across generations through technical artifacts (epiphylogenesis), which makes historical anticipation and temporality possible.',
          ],
          bridgeRule:
            'Constitutive Prostheticity: Whatever serves as the necessary exterior condition for human memory, temporal anticipation, and survival cannot be merely secondary or accidental to human existence.',
          conclusion:
            '⊢ Technics is originarily constitutive of humanity and human temporality (“the who” and “the what” co-evolve), invalidating philosophy’s traditional subordination of tekhnē to epistēmē.',
          classicObjection:
            'Biocentric naturalists argue that biological evolution (DNA and brain mutation) remains causally primary, whereas tools are merely cultural extensions.',
          counterReply:
            'Stiegler replies that once hominization begins, cortical evolution and symbolic thought cannot develop without exteriorized technical supports (`speech, tools, material traces`); biological epigenesis and technical epiphylogenesis are mutually coupled.',
          simpleSummaryHi:
            'Stiegler दिखाते हैं कि पारंपरिक दर्शन ने हमेशा इंसान के भीतर के ज्ञान (epistēmē) और आत्मा को ऊपर रखा और औज़ारों (tekhnē) को बाहरी व कमतर माना। लेकिन मानव विकास (पत्थर के औज़ार और दिमाग का साथ-साथ बढ़ना) और Epimetheus–Prometheus की कथा बताती है कि इंसान शुरुआत से ही अधूरा (originary lack) था और औज़ारों व लेखन में जमा बाहरी याददाश्त (epiphylogenesis) के ज़रिए ही इंसान बना है। जब biocentric naturalists कहते हैं कि असली भूमिका DNA और दिमाग के विकास की है, तो Stiegler जवाब देते हैं कि भाषा और बाहरी तकनीकी सहारों के बिना इंसानी दिमाग और सोच का विकास मुमकिन ही नहीं था।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technological Intentionality & Amplification–Reduction',
          tradition: 'Postphenomenology (Empirical Turn)',
          literalMeaning: 'Non-neutral directional trajectory of artifacts in perception',
          technicalMeaning:
            'Ihde’s dual insight that artifacts actively direct human experience toward certain aspects of the world (`amplification`) while simultaneously screening out others (`reduction`).',
          simpleMeaningHi:
            'Don Ihde के अनुसार हर औज़ार हमारे अनुभव को एक खास दिशा देता है (Technological Intentionality): वह दुनिया के कुछ पहलुओं को बड़ा करके दिखाता है (amplification) और कुछ को पीछे दबा देता है (reduction)। इसका मतलब है कि कोई भी औज़ार पूरी तरह value-neutral नहीं होता।',
          contrastTerm: 'Value-Neutral Transparency',
          sourceAnchor: 'Verbeek (2001), pp. 124–136',
        },
        {
          term: 'Multistability',
          tradition: 'Postphenomenology (Don Ihde)',
          literalMeaning: 'Possessing multiple stable configurations or uses',
          technicalMeaning:
            'The property whereby a technological artifact lacks a single fixed essence and can stabilize into diverse functions and cultural meanings depending on the human–technology relation.',
          simpleMeaningHi:
            'Multistability का मतलब है कि किसी भी तकनीकी औज़ार का कोई एक पक्का या स्थायी सार (fixed essence) नहीं होता, बल्कि अलग-अलग सांस्कृतिक संदर्भ और इस्तेमाल के हिसाब से वह कई अलग काम और अर्थ अपना सकता है। यह Technological Essentialism का खंडन करता है।',
          contrastTerm: 'Technological Essentialism / Fixed Function',
          sourceAnchor: 'Verbeek (2001), pp. 136–142',
        },
        {
          term: 'Epiphylogenesis',
          transliteration: 'Épiphylogenèse',
          tradition: 'Deconstructive Philosophy of Technics (Stiegler)',
          literalMeaning: 'Transmission of life-experience beyond both genetics and individual epigenesis',
          technicalMeaning:
            'Stiegler’s concept of a third layer of human memory stored and transmitted externally in technical artifacts (`tools, writing, media`), grounding human culture and temporality.',
          simpleMeaningHi:
            'Epiphylogenesis, Stiegler की वह अवधारणा है जो इंसानी याददाश्त की तीसरी परत बताती है—जो न तो DNA (phylogenesis) में है और न अकेले दिमाग (epigenesis) में, बल्कि औज़ारों, लेखन और मीडिया में बाहर जमा रहकर पीढ़ी-दर-पीढ़ी आगे बढ़ती है।',
          contrastTerm: 'Phylogenesis (genetic) / Epigenesis (individual neural)',
          sourceAnchor: 'Stiegler (1998), pp. 1–27',
        },
        {
          term: 'The Fault of Epimetheus',
          transliteration: 'La faute d’Épiméthée',
          tradition: 'Stiegler’s Reading of Hesiod / Plato’s Protagoras',
          literalMeaning: 'Epimetheus’s forgetful oversight leaving humans unequipped',
          technicalMeaning:
            'Stiegler’s philosophical emblem for humanity’s originary lack of fixed natural essence—making prosthetic technics (`Prometheus’s gift`) constitutive rather than accidental to being human.',
          simpleMeaningHi:
            'The Fault of Epimetheus (Epimetheus की भूल) उस मिथक की ओर इशारा है जहाँ इंसान को कोई पक्का प्राकृतिक गुण नहीं मिला था, इसलिए Prometheus की दी हुई तकनीक (tekhnē) कोई बाहरी चीज़ नहीं बल्कि इंसान होने की बुनियादी शर्त बन गई। यह तयशुदा मानवीय स्वभाव (fixed human nature) की सोच को तोड़ता है।',
          contrastTerm: 'Fixed Human Nature / Pure Interiority',
          sourceAnchor: 'Stiegler (1998), pp. 16–27',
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
        topic: 'Fourfold Matrix of Philosophy of Technology (Feenberg 2002 & Dusek 2006)',
        sourceAnchor: 'Feenberg (2002), pp. 67–82; Dusek (2006), pp. 26–36',
        stem: 'In **Andrew Feenberg’s (2002)** two-axis classification of theories of technology (`Value-Neutral vs. Value-Laden` and `Humanly Controlled vs. Autonomous`), how do **Technological Determinism** and **Substantivism** differ?',
        stemHi: '**Andrew Feenberg (2002)** के दो-अक्ष वाले वर्गीकरण (`Value-Neutral बनाम Value-Laden` और `Humanly Controlled बनाम Autonomous`) में **Technological Determinism** और **Substantivism** में क्या फर्क है?',
        options: [
          'Both view technology as **autonomous** (`beyond easy human control`), but **Determinism** treats technological progress as *value-neutral*, whereas **Substantivism** treats technology as *value-laden* (`constituting an overarching way of life`).',
          'Determinism treats technology as **humanly controlled** (`neutral tools`), whereas Substantivism treats technology as **purely random hardware** without social effects.',
          'Determinism treats technology as **value-laden** and democratic, whereas Substantivism treats technology as **value-neutral** and economically efficient.',
          'Both view technology as **humanly controlled** via democratic parliaments, differing only on whether tools should be defined as hardware or software.',
        ],
        optionsHi: [
          'दोनों technology को **autonomous** (इंसानी काबू से बाहर) मानते हैं, लेकिन **Determinism** तकनीकी तरक्की को *value-neutral* मानता है, जबकि **Substantivism** उसे *value-laden* (जीवन जीने का एक पूरा तरीका) मानता है।',
          'Determinism मानता है कि technology **इंसानी काबू में** है (neutral औज़ार), जबकि Substantivism उसे बिना किसी सामाजिक असर वाला **बेतरतीब hardware** मानता है।',
          'Determinism technology को **value-laden** और लोकतांत्रिक मानता है, जबकि Substantivism उसे **value-neutral** और आर्थिक रूप से efficient मानता है।',
          'दोनों technology को लोकतांत्रिक संसदों के **काबू में** मानते हैं और सिर्फ इस बात पर अलग हैं कि औज़ार hardware हैं या software।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Feenberg’s (`2002`) matrix separates **autonomy** from **value-neutrality**: both **Determinism** (`e.g., orthodox productive-forces determinism`) and **Substantivism** (`e.g., Ellul, late Heidegger`) view technology as largely **autonomous** rather than democratically controlled, yet Determinism treats technical advance as a *neutral* engine of history while Substantivism diagnoses technology as *substantively value-laden* (`imposing efficiency and control as a cultural/ontological way of life`).',
        teachingTakeaway:
          '**Feenberg’s 2×2 Axis:** Autonomous + Neutral = **Determinism** | Autonomous + Value-Laden = **Substantivism** | Controlled + Neutral = **Instrumentalism** | Controlled + Value-Laden = **Critical Theory**.',
        explanationHi:
          'Feenberg (2002) का 2×2 चार्ट autonomy और value-neutrality को अलग करके दिखाता है। Determinism और Substantivism (जैसे Ellul और Heidegger) दोनों मानते हैं कि technology काफी हद तक autonomous है, लेकिन Determinism इसे value-neutral तरक्की मानता है जबकि Substantivism मानता है कि इसके भीतर अपने मूल्य और जीवन-शैली छुपी होती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Instrumentalist Conflation',
            whyTempting:
              'Confuses Determinism with common-sense Instrumentalism.',
            refutation:
              'Humanly controlled + neutral defines **Instrumentalism**, not Determinism (`which treats technical development as an autonomous historical driver`).',
          },
          2: {
            trapName: 'Axis Inversion',
            whyTempting:
              'Swaps the value-neutrality labels of the two autonomous theories.',
            refutation:
              'It is **Substantivism** (`not Determinism`) that views technology as value-laden, and **Critical Theory** (`not Determinism`) that stresses democratic contestability.',
          },
          3: {
            trapName: 'Hardware-vs-System Reduction',
            whyTempting:
              'Mixes Dusek’s (`2006`) hardware/rules/system definitions into Feenberg’s autonomy axis.',
            refutation:
              'Neither Determinism nor Substantivism regards technology as easily controlled by parliaments.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Heidegger (1977): Correct vs. True, Poiēsis, and Bestand',
        sourceAnchor: 'Heidegger (1977), pp. 3–35',
        stem: 'In *The Question Concerning Technology* (**Heidegger 1977**), why does Heidegger say the standard definition of technology as **“a means to an end and a human activity”** is *correct (richtig)* yet not yet *true (wahr)*?',
        stemHi: '*The Question Concerning Technology* (**Heidegger 1977**) में Heidegger यह क्यों कहते हैं कि technology की आम परिभाषा—**“एक लक्ष्य का साधन और एक मानवीय गतिविधि”**—*सही (richtig)* तो है, लेकिन अभी *सच (wahr)* नहीं है?',
        options: [
          'Because machines actually lack physical utility and fail to serve practical human purposes.',
          'Because mere correctness accurately notes superficial instrumental features without uncovering the underlying **ontological mode of revealing (*alētheia*)** that makes instrumentality possible.',
          'Because ancient Greek *téchnē* meant purely theoretical mathematics rather than any craft or art.',
          'Because only modern digital computers count as “human activities,” whereas hydroelectric dams are purely natural objects.',
        ],
        optionsHi: [
          'क्योंकि मशीनों की असल में कोई भौतिक उपयोगिता नहीं होती और वे इंसानी काम पूरे नहीं कर पातीं।',
          'क्योंकि सिर्फ ’सही’ होना ऊपरी उपयोगिता को तो पहचान लेता है, लेकिन उस गहरे **ontological revealing (*alētheia*)** को नहीं पकड़ पाता जो इस उपयोगिता को संभव बनाता है।',
          'क्योंकि प्राचीन यूनानी *téchnē* का मतलब सिर्फ सैद्धांतिक गणित था, न कि कोई कला या हुनर।',
          'क्योंकि सिर्फ आधुनिक डिजिटल कंप्यूटर ही ’मानवीय गतिविधि’ हैं, जबकि पनबिजली बाँध पूरी तरह प्राकृतिक चीज़ हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Heidegger (`1977, pp. 5–12`) affirms that the instrumental/anthropological definition is **uncannily correct** (`zutreffend/richtig`), yet insists that the **true** (*das Wahre*) seeks the *essence* of technology—namely, **revealing (*alētheia*)**, whether as poetic *poiēsis* or modern challenging-forth (*Herausfordern*) into *Bestand*.',
        teachingTakeaway:
          '**Heidegger’s Method:** Instrumentality is *correct* on the surface, but *truth* asks what ontological mode of **revealing (*alētheia*)** lets beings appear as means or *Bestand* in the first place.',
        explanationHi:
          'Heidegger मानते हैं कि technology को साधन (means) और इंसानी गतिविधि कहना ऊपर से बिल्कुल सही (richtig) है, लेकिन असली सच (das Wahre) उसके सार (essence) की खोज करता है। वह सार है चीज़ों को सामने लाने का तरीका—यानी revealing (alētheia)—जो तय करता है कि दुनिया हमें साधन या Bestand के रूप में कैसे दिखेगी।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Utility Caricature',
            whyTempting:
              'Assumes Heidegger denies that tools work as means.',
            refutation:
              'Heidegger explicitly concedes the instrumental definition is *correct* even for modern technology.',
          },
          2: {
            trapName: 'Greek Etymology Error',
            whyTempting:
              'Forgets how Heidegger links *téchnē* to *epistēmē* as modes of knowing/revealing.',
            refutation:
              'For Heidegger, Greek *téchnē* belonged to **poiēsis** (`bringing-forth`), covering both artisan craft and fine art—not pure disembodied math.',
          },
          3: {
            trapName: 'Nature–Artifact Misreading',
            whyTempting:
              'Separates industrial infrastructure from human technological activity.',
            refutation:
              'Heidegger’s core example of modern *Herausfordern* and *Bestand* is literally the **hydroelectric plant on the Rhine**!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Heidegger (1977): Relation Between Modern Physics and Gestell',
        sourceAnchor: 'Heidegger (1977), pp. 21–24',
        stem: 'Consider the following **Assertion `[A]`** and **Reason `[R]`** regarding **Martin Heidegger’s (1977)** account of modern science and *Gestell*:\n**`[A]`:** According to Heidegger, modern technology is **not** merely an application of modern mathematical physics; rather, modern physics is already the herald of Enframing (*Gestell*).\n**`[R]`:** Modern experimental physics sets nature up in advance to report itself as a **calculable coherence of forces**, belonging already to the essence of challenging-forth (*Herausfordern*).\nChoose the accurate option:',
        stemHi: '**Martin Heidegger (1977)** के आधुनिक विज्ञान और *Gestell* संबंधी विचार पर नीचे दिए **Assertion `[A]`** और **Reason `[R]`** को ध्यान से पढ़ें:\n**`[A]`:** Heidegger के अनुसार आधुनिक technology सिर्फ आधुनिक गणितीय physics का उपयोग नहीं है, बल्कि आधुनिक physics पहले से ही Enframing (*Gestell*) का अग्रदूत है।\n**`[R]`:** आधुनिक प्रयोगात्मक physics प्रकृति को पहले से ही इस तरह पेश करती है कि वह **ताकतों के एक गिने-चुने ढाँचे (calculable coherence of forces)** की तरह जवाब दे, जो पहले से ही challenging-forth (*Herausfordern*) का हिस्सा है।\nसही विकल्प चुनें:',
        options: [
          'Both `[A]` and `[R]` are true, and `[R]` is **NOT** the correct explanation of `[A]`.',
          '`[A]` is true, but `[R]` is false.',
          'Both `[A]` and `[R]` are true, and `[R]` is the **correct explanation** of `[A]`.',
          '`[A]` is false, because Heidegger adopts the standard view that pure physics chronologically precedes and causes technology.',
        ],
        optionsHi: [
          '`[A]` और `[R]` दोनों सच हैं, लेकिन `[R]`, `[A]` की सही वजह **नहीं** है।',
          '`[A]` सच है, लेकिन `[R]` गलत है।',
          '`[A]` और `[R]` दोनों सच हैं, और `[R]`, `[A]` की **सही व्याख्या** है।',
          '`[A]` गलत है, क्योंकि Heidegger यह आम विचार मानते हैं कि शुद्ध physics पहले आकर technology को जन्म देती है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Heidegger (`1977, pp. 21–24`) explicitly reverses the standard historical chronology: although machine technology arose chronologically *after* 17th-century mathematical physics, **ontologically** the essence of modern technology (*Gestell*) already governs modern physics, because physics entraps nature to exhibit itself as a calculable coherence of forces.',
        teachingTakeaway:
          '**Heidegger’s Chronology Reversal:** Chronologically, physics precedes power plants; **ontologically**, *Gestell* precedes and shapes mathematical physics!',
        explanationHi:
          'Heidegger यहाँ आम ऐतिहासिक क्रम को उलट देते हैं: समय के हिसाब से भले ही 17वीं सदी की mathematical physics मशीनों से पहले आई हो, लेकिन गहरे अर्थ (ontologically) में आधुनिक technology का सार—Gestell—पहले से physics के भीतर काम कर रहा था। क्योंकि physics प्रकृति को गणना योग्य ताकतों के रूप में देखती है, इसलिए `[R]`, `[A]` की बिल्कुल सही वजह है।',
        distractorAnalysis: {
          0: {
            trapName: 'Disconnected Explanation Trap',
            whyTempting:
              'Recognizes both claims are Heideggerian yet hesitates to link them.',
            refutation:
              '`[R]` states the exact reason Heidegger gives on pp. 21–22 for why physics is already caught within *Gestell*.',
          },
          1: {
            trapName: 'Empirical-Physics Confusion',
            whyTempting:
              'Thinks physics merely observes nature passively without setting it up.',
            refutation:
              'Heidegger explicitly argues that experimental physics challenges nature to report as a calculable coherence of forces.',
          },
          3: {
            trapName: 'Linear-Model Re-imposition',
            whyTempting:
              'Assumes Heidegger accepts the classical pure-science → applied-technology story.',
            refutation:
              'Heidegger explicitly rejects explaining modern technology as “merely applied physical science.”',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Feenberg (2002): Primary vs. Secondary Instrumentalization & Formal Bias',
        sourceAnchor: 'Feenberg (2002), pp. 67–82, 146–153',
        stem: 'In **Andrew Feenberg’s (2002)** *Critical Theory of Technology*, how does **formal bias** operate inside a capitalist **technical code**, and why does **primary instrumentalization** alone fail to explain oppression?',
        stemHi: '**Andrew Feenberg (2002)** की *Critical Theory of Technology* में पूंजीवादी **technical code** के भीतर **formal bias** कैसे काम करता है, और सिर्फ **primary instrumentalization** शोषण को क्यों नहीं समझा पाती?',
        options: [
          'Formal bias means engineers openly declare racist or sexist slogans in user manuals; primary instrumentalization is purely capitalist evil.',
          'Formal bias means laws of physics directly command factory managers to deskill workers; primary instrumentalization is optional and should be abolished.',
          'Formal bias refers solely to consumer taste preferences; primary instrumentalization represents ethical and aesthetic mediation.',
          'Formal bias embeds social hierarchy inside **seemingly neutral standards of efficiency and design** (`technical code`); **primary instrumentalization** (`functional abstraction`) occurs in *all* technical action, whereas oppression arises when capitalism suppresses **secondary instrumentalization** (`ethical, ecological, and vocational recontextualization`).',
        ],
        optionsHi: [
          'Formal bias का मतलब है कि इंजीनियर मैनुअल में खुलेआम नस्लवादी या लैंगिक नारे लिखते हैं; primary instrumentalization पूरी तरह पूंजीवादी बुराई है।',
          'Formal bias का मतलब है कि physics के नियम सीधे मैनेजरों को मजदूरों का हुनर छीनने का आदेश देते हैं; primary instrumentalization वैकल्पिक है और खत्म होनी चाहिए।',
          'Formal bias का संबंध सिर्फ ग्राहक की पसंद से है; primary instrumentalization नैतिक और सौंदर्य संबंधी जुड़ाव को बताती है।',
          'Formal bias सामाजिक ऊँच-नीच को **ऊपर से neutral दिखने वाले efficiency और design मानकों (`technical code`)** के भीतर छुपा देता है; **primary instrumentalization** (तकनीकी abstraction) हर तकनीकी काम में होती है, जबकि शोषण तब होता है जब पूंजीवाद **secondary instrumentalization** (नैतिक, पर्यावरणीय और सामाजिक जुड़ाव) को दबा देता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Feenberg (`2002`) distinguishes **substantive bias** (`overt prejudice`) from **formal bias** (`neutral-looking technical rules that systematically protect dominant operational autonomy`). Crucially, **primary instrumentalization** (`decontextualization, reductionism`) is necessary for *any* technology (`even democratic ones`); pathology arises when **secondary instrumentalization** (`mediation, vocation, collegial initiative`) is blocked.',
        teachingTakeaway:
          '**Feenberg’s Nuance:** Primary instrumentalization ≠ “bad”; it is universal technical abstraction. Oppression = isolating primary abstraction while suppressing **secondary** ethical/democratic mediation!',
        explanationHi:
          'Feenberg खुले पक्षपात (substantive bias) और छुपे हुए पक्षपात (formal bias) में फर्क करते हैं—formal bias neutral दिखने वाले नियमों के ज़रिए ताकतवर वर्ग का फायदा बचाए रखता है। साथ ही, primary instrumentalization खुद में बुरी नहीं है बल्कि हर तकनीक का जरूरी हिस्सा है; असली शोषण तब होता है जब नैतिक और सामाजिक संदर्भ (secondary instrumentalization) को दबा दिया जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Substantive Bias Confusion',
            whyTempting:
              'Mistakes *formal* bias for *overt/substantive* prejudice.',
            refutation:
              'Overt discriminatory slogans are **substantive bias**; **formal bias** hides behind universal, value-neutral-sounding procedural metrics.',
          },
          1: {
            trapName: 'Physical Determinism Error',
            whyTempting:
              'Assumes natural laws mandate one factory design.',
            refutation:
              'Feenberg insists on **underdetermination**: physics permits multiple designs, so social codes select the hierarchical one.',
          },
          2: {
            trapName: 'Primary–Secondary Swap',
            whyTempting:
              'Reverses Feenberg’s two instrumentalization levels.',
            refutation:
              'Ethical and aesthetic mediation belong to **secondary instrumentalization**, not primary.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Synthesis: Dusek, Heidegger & Feenberg',
        sourceAnchor: 'Heidegger (1977); Dusek (2006), pp. 26–36; Feenberg (2002)',
        stem: 'Evaluate the following three statements across **Unit 1 (*Introduction*)**:\n(I) **Val Dusek (2006)** shows that defining technology exclusively as **hardware** overlooks how artifacts depend on **rules, skills, and socio-technical systems**.\n(II) For **Heidegger (1977)**, a parked airliner on the runway reveals itself primarily as an autonomous **object (*Gegenstand*)** standing independently over against a contemplative subject.\n(III) For **Feenberg (2002)**, the **ambivalence of technology** means technical infrastructures can be redesigned through **subversive / democratic rationalization** rather than either accepted uncritically or abandoned wholesale.\nWhich statements are accurate?',
        stemHi: '**Unit 1 (*Introduction*)** से जुड़े इन तीन कथनों को जाँचें:\n(I) **Val Dusek (2006)** दिखाते हैं कि technology को सिर्फ **hardware** मानने से यह बात छूट जाती है कि औज़ार **नियमों, कौशल और सामाजिक-तकनीकी व्यवस्थाओं (socio-technical systems)** पर निर्भर करते हैं।\n(II) **Heidegger (1977)** के अनुसार रनवे पर खड़ा हवाई जहाज़ मुख्य रूप से एक स्वतंत्र **वस्तु (*Gegenstand*)** के रूप में दिखाई देता है।\n(III) **Feenberg (2002)** के लिए **ambivalence of technology** का मतलब है कि तकनीकी ढाँचों को आँख बंद करके अपनाने या पूरी तरह छोड़ने के बजाय **subversive / democratic rationalization** से फिर से ढाला जा सकता है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (III) only',
          '(I) and (II) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'सिर्फ (I) और (III)',
          'सिर्फ (I) और (II)',
          'सिर्फ (II) और (III)',
          '(I), (II), और (III) तीनों',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements **(I)** (`Dusek’s hardware → rules → system progression`) and **(III)** (`Feenberg’s ambivalence and democratic rationalization`) are exact. Statement **(II)** is **false**: Heidegger (`1977, p. 17`) explicitly uses the airliner on the runway to show that under *Gestell*, the plane **loses even its status as an autonomous *Gegenstand* (object)** and dissolves completely into **Bestand (standing-reserve)** ordered for transport!',
        teachingTakeaway:
          '**Heidegger’s Airliner Trap:** Under *Gestell*, the airliner is **NOT** a *Gegenstand* (autonomous object)—it disappears wholly into **Bestand** (standing-reserve)!',
        explanationHi:
          'कथन (I) (Dusek का hardware → rules → system विचार) और कथन (III) (Feenberg का democratic rationalization) बिल्कुल सही हैं। कथन (II) गलत है क्योंकि Heidegger साफ कहते हैं कि Gestell के दौर में रनवे पर खड़ा हवाई जहाज़ कोई स्वतंत्र वस्तु (Gegenstand) नहीं रहता, बल्कि पूरी तरह तैयार संसाधन (Bestand / standing-reserve) बन जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Bestand–Gegenstand Collapse',
            whyTempting:
              'Assumes every large physical machine counts as a Cartesian *Gegenstand* for Heidegger.',
            refutation:
              'Heidegger (`p. 17`) explicitly contrasts *Bestand* with *Gegenstand* using the airliner example: standing-reserve no longer stands over against us as an object.',
          },
          2: {
            trapName: 'Missed Dusek Taxonomy',
            whyTempting:
              'Focused only on Heidegger and Feenberg.',
            refutation:
              'Dusek (`2006, pp. 26–36`) explicitly moves from hardware and rules to technological systems; and (II) is false.',
          },
          3: {
            trapName: 'Unchecked Statement (II)',
            whyTempting:
              'Treats all three textbook names as yielding true statements.',
            refutation:
              '(II) directly reverses Heidegger’s distinction between *Gegenstand* and *Bestand*.',
          },
        },
      },

      // --- UNIT 2 (Targets: 1, 2, 3, 0, 1) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Collapse of the Linear Model: Pure Science vs. Technoscience',
        sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
        stem: 'Why do **Bernadette Bensaude-Vincent and Sacha Loeve (2018)** reject the classical **“linear model of innovation”** (`pure science → applied technology`) in contemporary domains such as nanotechnology and synthetic biology?',
        stemHi: '**Bernadette Bensaude-Vincent और Sacha Loeve (2018)** nanotechnology और synthetic biology जैसे आज के क्षेत्रों में पुराने **“linear model of innovation”** (`शुद्ध विज्ञान → लागू तकनीक`) को क्यों खारिज करते हैं?',
        options: [
          'Because contemporary scientists no longer publish papers or use mathematics in laboratories.',
          'Because in contemporary **technosciences**, knowing and making are **mutually constitutive**—researchers understand phenomena precisely by intervening, instrumenting, and fabricating new entities.',
          'Because technology existed only in the twentieth century, whereas ancient societies had pure science without tools.',
          'Because corporate patents legally forbid scientists from formulating causal hypotheses.',
        ],
        optionsHi: [
          'क्योंकि आज के वैज्ञानिक अब प्रयोगशालाओं में शोध पत्र नहीं छापते या गणित का इस्तेमाल नहीं करते।',
          'क्योंकि आधुनिक **technosciences** में जानना और बनाना **एक-दूसरे से जुड़े (mutually constitutive)** हैं—शोधकर्ता नई चीज़ों में दखल देकर, औज़ार बनाकर और उन्हें गढ़कर ही उन्हें समझते हैं।',
          'क्योंकि तकनीक सिर्फ बीसवीं सदी में आई, जबकि प्राचीन समाजों में बिना औज़ारों के शुद्ध विज्ञान था।',
          'क्योंकि कॉर्पोरेट पेटेंट वैज्ञानिकों को कारण-परिणाम की परिकल्पना बनाने से कानूनी रूप से रोकते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Bensaude-Vincent & Loeve (`2018, pp. 169–186`) dismantle the ancient hierarchy elevating *theoria* over *techne*: in fields like scanning tunneling microscopy or synthetic biology, observing nature and manipulating/fabricating artifacts are **one inseparable cognitive-material practice**.',
        teachingTakeaway:
          '**Linear Model Refuted:** Pure *theoria* does not simply precede passive *techne*; in **technosciences**, **knowing happens through making**!',
        explanationHi:
          'Bensaude-Vincent और Loeve उस पुरानी सोच को तोड़ते हैं जो theoria (देखने/सोचने) को techne (बनाने) से ऊपर रखती थी। आज के क्षेत्रों में प्रकृति को समझना और नए पदार्थों या जीवों को बनाना साथ-साथ चलता है, यानी जानने की प्रक्रिया बनाने के ज़रिए ही पूरी होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Theoretical Exaggeration',
            whyTempting:
              'Thinks rejecting pure contemplation means rejecting mathematics and papers.',
            refutation:
              'Technosciences rely heavily on theory and mathematics (`materialized in instruments`), not the abandonment of scientific rigor.',
          },
          2: {
            trapName: 'Historical Inversion',
            whyTempting:
              'Misremembers the timeline of craft and science.',
            refutation:
              'Craft and *techne* predate modern science; the linear model is a modern hierarchical ideology.',
          },
          3: {
            trapName: 'Sociological Reductionism',
            whyTempting:
              'Reduces technoscience purely to corporate patents and funding.',
            refutation:
              'Bensaude-Vincent & Loeve explicitly argue that technoscience is an **epistemic and ontological** shift, not merely “science corrupted by capitalism.”',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Phenomenotechnique & Plural Technosciences (Bensaude-Vincent & Loeve 2018)',
        sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
        stem: 'What philosophical significance lies in **Bensaude-Vincent and Loeve’s (2018)** appeal to **Gaston Bachelard’s *phenomenotechnique*** and their deliberate use of the **plural term *“technosciences”***?',
        stemHi: '**Bensaude-Vincent और Loeve (2018)** द्वारा **Gaston Bachelard के *phenomenotechnique*** का हवाला देने और जानबूझकर बहुवचन शब्द ***“technosciences”*** इस्तेमाल करने का क्या दार्शनिक महत्व है?',
        options: [
          'They use *phenomenotechnique* to prove that scientific facts are purely subjective hallucinations.',
          'They use the plural *technosciences* to argue that physics and biology have nothing in common with engineering.',
          '*Phenomenotechnique* shows that modern laboratory instruments **materialize theories and actively construct phenomena**, while the plural **“technosciences”** avoids treating Technoscience as one monolithic, homogeneous bogeyman.',
          'They argue that *phenomenotechnique* applies solely to 19th-century steam engines and never to 21st-century laboratories.',
        ],
        optionsHi: [
          'वे *phenomenotechnique* का इस्तेमाल यह साबित करने के लिए करते हैं कि वैज्ञानिक तथ्य सिर्फ मन का वहम हैं।',
          'वे बहुवचन *technosciences* इसलिए इस्तेमाल करते हैं ताकि दिखा सकें कि physics और biology का engineering से कोई रिश्ता नहीं है।',
          '*Phenomenotechnique* दिखाता है कि आधुनिक प्रयोगशाला के औज़ार **सिद्धांतों को साकार करते हैं और घटनाओं को सक्रिय रूप से गढ़ते हैं**, जबकि बहुवचन **“technosciences”** पूरी तकनीक को एक ही जैसा खलनायक मानने से बचाता है।',
          'उनका तर्क है कि *phenomenotechnique* सिर्फ 19वीं सदी के भाप के इंजनों पर लागू होता है, 21वीं सदी की लैब पर नहीं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Drawing on **Bachelard’s *phenomenotechnique*** (`2018, pp. 173–178`), Bensaude-Vincent & Loeve show that experimental setups produce real yet constructed phenomena (`materialized theory`). By insisting on **technosciences in the plural**, they call for comparative study of distinct regimes (`nano, bio, info`) rather than repeating a monolithic Heideggerian indictment.',
        teachingTakeaway:
          '**Double Insight:** *Phenomenotechnique* = instruments materialize phenomena; **plural *technosciences*** = comparative empirical regimes, not one monolithic villain!',
        explanationHi:
          'Bachelard के phenomenotechnique से यह साफ होता है कि प्रयोगशाला के औज़ार असली लेकिन गढ़ी हुई घटनाएँ पैदा करते हैं (materialized theory)। वहीं ’technosciences’ को बहुवचन में कहने से हम अलग-अलग क्षेत्रों की खासियतों को समझ पाते हैं, बजाय इसके कि सबको एक ही मोटे लेबल में डालकर खारिज कर दें।',
        distractorAnalysis: {
          0: {
            trapName: 'Relativist Misreading',
            whyTempting:
              'Assumes “constructed phenomena” means “unreal fiction.”',
            refutation:
              'For Bachelard and Bensaude-Vincent & Loeve, phenomenotechnical entities (`polymers, isolated particles`) are robustly **real and material**, though technically stabilized.',
          },
          1: {
            trapName: 'Plurality Misinterpretation',
            whyTempting:
              'Reads the plural as restoring a clean wall between science and engineering.',
            refutation:
              'Every *technoscience* fuses science and engineering; the plural marks diversity *among* technoscientific regimes (`nano vs. bio vs. info`).',
          },
          3: {
            trapName: 'Anachronistic Scope',
            whyTempting:
              'Confuses Bachelard’s 20th-century physics context with 19th-century thermodynamics.',
            refutation:
              'Bachelard coined *phenomenotechnique* specifically for modern microphysics and chemistry, which Bensaude-Vincent & Loeve extend to contemporary nano- and biotechnologies.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Dusek (2006): Technocracy and Democratic Governance',
        sourceAnchor: 'Dusek (2006), pp. 38–52',
        stem: 'Assess the following **Assertion `[A]`** and **Reason `[R]`** based on **Val Dusek’s (2006)** chapter *“Technocracy”*:\n**`[A]`:** Rejecting **technocratic governance** requires rejecting scientific expertise in public policy altogether.\n**`[R]`:** Technocratic cost–benefit optimization quietly presupposes contested **normative value judgments** (`whose harms count, how risks are weighed`) rather than resting on purely value-neutral facts.\nSelect the correct option:',
        stemHi: '**Val Dusek (2006)** के अध्याय *“Technocracy”* के आधार पर नीचे दिए **Assertion `[A]`** और **Reason `[R]`** को परखें:\n**`[A]`:** **Technocratic governance** को नकारने का मतलब है कि सार्वजनिक नीतियों में वैज्ञानिक विशेषज्ञता को पूरी तरह खारिज कर दिया जाए।\n**`[R]`:** Technocratic cost-benefit हिसाब-किताब पूरी तरह neutral तथ्यों पर नहीं टिकता, बल्कि उसमें पहले से विवादास्पद **नैतिक और सामाजिक मूल्य-निर्णय** (`किसका नुकसान गिना जाए, खतरा कैसे तौला जाए`) छुपे रहते हैं।\nसही विकल्प चुनें:',
        options: [
          'Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.',
          'Both `[A]` and `[R]` are true, but `[R]` does not explain `[A]`.',
          '`[A]` is true, while `[R]` is false.',
          '`[A]` is **false**, while `[R]` is **true**.',
        ],
        optionsHi: [
          '`[A]` और `[R]` दोनों सच हैं, और `[R]`, `[A]` की सही व्याख्या है।',
          '`[A]` और `[R]` दोनों सच हैं, लेकिन `[R]`, `[A]` की व्याख्या नहीं है।',
          '`[A]` सच है, जबकि `[R]` गलत है।',
          '`[A]` **गलत** है, जबकि `[R]` **सच** है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Assertion **`[A]` is false**: **Dusek (`2006, pp. 38–52`)** sharply distinguishes **respecting scientific/technical expertise** (`experts advising on empirical facts and probabilities—on tap`) from **technocracy** (`experts usurping political authority over social ends—on top`). Reason **`[R]` is true**: optimization algorithms never eliminate values; they conceal value choices inside technical metrics.',
        teachingTakeaway:
          '**Dusek’s Democratic Rule:** Rejecting **technocracy** ≠ rejecting **science**; keep technical experts **“on tap, not on top”**!',
        explanationHi:
          'Assertion `[A]` गलत है क्योंकि Dusek विज्ञान या विशेषज्ञों की सलाह के खिलाफ नहीं हैं—वे सिर्फ इस बात के खिलाफ हैं कि विशेषज्ञ राजनीतिक और लोकतांत्रिक फैसले खुद लेने लगें। Reason `[R]` बिल्कुल सही है क्योंकि नीतिगत फैसलों में मूल्य-निर्णय हमेशा शामिल रहते हैं; इसलिए विशेषज्ञ सलाह देने के लिए (’on tap’) होने चाहिए, हुक्म चलाने के लिए (’on top’) नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Expertise Populist Leap',
            whyTempting:
              'Assumes any critique of technocracy demands ignoring scientists.',
            refutation:
              'Dusek carefully separates **epistemic deference** on empirical constraints from **political rule** over social priorities.',
          },
          1: {
            trapName: 'Missed Falsity of [A]',
            whyTempting:
              'Reads “rejecting technocracy” casually without noticing “altogether.”',
            refutation:
              'Democracy needs reliable climate, medical, and engineering advice—just not unaccountable expert rule.',
          },
          2: {
            trapName: 'Positivist Neutrality Trap',
            whyTempting:
              'Believes cost–benefit calculations are strictly value-free.',
            refutation:
              'Dusek shows defining “efficiency” or “acceptable risk” already requires normative choices.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Logical Structure of Dusek’s Anti-Technocracy Critique (2006)',
        sourceAnchor: 'Dusek (2006), pp. 38–52',
        stem: 'Formalize the core logical refutation of **Technocracy** reconstructed from **Dusek (2006)**:\n1. `Technocracy` claims legitimacy **only if** (`→`) policy optimization is **value-neutral** (`N`).\n2. Any policy optimization requires selecting cost/risk thresholds (`S`), and selecting `S` entails making contested **normative value judgments** (`¬N`).\n3. Every real-world policy decision requires optimization selections (`S`).\nWhich conclusion follows **validly** by deductive entailment (`⊢`)?',
        stemHi: '**Dusek (2006)** से निकाले गए **Technocracy** के मुख्य तार्किक खंडन को देखें:\n1. `Technocracy` की वैधता तभी मानी जाएगी (`→`) जब नीतिगत optimization पूरी तरह **value-neutral** (`N`) हो।\n2. हर नीतिगत optimization में लागत/खतरे की सीमाएँ चुननी पड़ती हैं (`S`), और `S` चुनने में विवादास्पद **मूल्य-निर्णय** (`¬N`) शामिल होते हैं।\n3. असल दुनिया के हर नीतिगत फैसले में ऐसी सीमाएँ चुननी पड़ती हैं (`S`)।\nतार्किक निष्कर्ष (`⊢`) के रूप में इनमें से क्या सही निकलता है?',
        options: [
          'Technocracy **fails its own legitimacy condition** (`¬N` holds, so `¬Technocracy-Legitimacy` follows via *Modus Tollens*)—exposing expert rule as covert political authority.',
          'Therefore, normative value judgments (`¬N`) are mathematically reducible to pure engineering ratios (`N`).',
          'Therefore, `S` entails `N`, proving Saint-Simon and Veblen’s engineer-state is strictly value-free.',
          'No deductive conclusion follows unless citizens hold PhDs in systems engineering.',
        ],
        optionsHi: [
          'Technocracy **अपनी ही वैधता की शर्त पर फेल हो जाती है** (`¬N` साबित होता है, इसलिए *Modus Tollens* से `¬Technocracy-Legitimacy` निकलता है)—जो दिखाता है कि विशेषज्ञों का शासन असल में छुपी हुई राजनीतिक सत्ता है।',
          'इसलिए नैतिक मूल्य-निर्णय (`¬N`) को गणित के ज़रिए शुद्ध engineering अनुपात (`N`) में बदला जा सकता है।',
          'इसलिए `S` से `N` साबित होता है, जिसका मतलब है कि Saint-Simon और Veblen का इंजीनियर-राज्य पूरी तरह मूल्य-मुक्त है।',
          'जब तक नागरिकों के पास systems engineering में PhD न हो, कोई तार्किक निष्कर्ष नहीं निकल सकता।',
        ],
        correctIndex: 0,
        correctExplanation:
          'From `(1) Legit(T) → N`, `(2) S → ¬N`, and `(3) S`, *Modus Ponens* yields `¬N`, and *Modus Tollens* with `(1)` yields **`¬Legit(T)`**. Because technical optimization presupposes normative choices (`S → ¬N`), technocracy cannot stand on its advertised foundation of value-neutrality.',
        teachingTakeaway:
          '**Formal Anti-Technocracy:** `Legit(T) → N`, `S → ¬N`, `S ⊢ ¬Legit(T)` (*Modus Ponens + Modus Tollens* dismantle “neutral” expert rule!).',
        explanationHi:
          'तर्क के नियम से देखें: `S → ¬N` और `S` से *Modus Ponens* द्वारा `¬N` मिलता है। फिर `Legit(T) → N` और `¬N` पर *Modus Tollens* लगाने से `¬Legit(T)` साबित होता है—यानी तकनीकी फैसले कभी value-neutral नहीं होते, इसलिए technocracy अपनी ही बुनियाद पर टिक नहीं पाती।',
        distractorAnalysis: {
          1: {
            trapName: 'Contradiction Acceptance',
            whyTempting:
              'Confuses technocracy’s *claim* with the valid conclusion.',
            refutation:
              'Premise 2 explicitly states `S → ¬N`, contradicting reduction to `N`.',
          },
          2: {
            trapName: 'Reversed Conditional',
            whyTempting:
              'Misreads `S → ¬N` as `S → N`.',
            refutation:
              'Selecting risk and cost weights introduces value-ladenness (`¬N`), not neutrality (`N`).',
          },
          3: {
            trapName: 'Credentialist Fallacy',
            whyTempting:
              'Imports an unstated technocratic premise into the logic puzzle.',
            refutation:
              'Deductive validity depends strictly on the stated propositional structure, which yields `¬Legit(T)` cleanly.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Ontology of Technoscientific Objects (Bensaude-Vincent & Loeve 2018)',
        sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
        stem: 'Analyze three claims about the **ontology of technoscientific objects** in **Bensaude-Vincent & Loeve (2018)**:\n(I) Technoscientific objects (`such as carbon nanotubes or synthetic bacteria`) behave as **relational “objects-in-the-making”** that cross rigid boundaries between natural substances and human artifacts.\n(II) Drawing on **Gilbert Simondon** and **Bruno Latour**, Bensaude-Vincent & Loeve argue that a technoscientific object’s identity is completely fixed once and for all by its inventor’s initial patent intention.\n(III) Because technoscientific objects acquire new capacities and risks as they circulate through laboratories, markets, and ecosystems, **epistemology and ethics cannot be separated**.\nWhich statements are accurate?',
        stemHi: '**Bensaude-Vincent और Loeve (2018)** में **technoscientific objects की ontology** पर दिए गए इन तीन दावों को जाँचें:\n(I) Technoscientific objects (`जैसे carbon nanotubes या synthetic bacteria`) **रिश्तों में ढलती “objects-in-the-making”** होती हैं जो प्राकृतिक पदार्थ और इंसानी औज़ार की सख्त सीमा तोड़ देती हैं।\n(II) **Gilbert Simondon** और **Bruno Latour** के आधार पर लेखक कहते हैं कि किसी technoscientific object की पहचान उसके आविष्कारक के पहले पेटेंट इरादे से हमेशा के लिए तय हो जाती है।\n(III) चूँकि ये वस्तुएँ लैब, बाजार और पर्यावरण में घूमते हुए नए गुण और खतरे पैदा करती हैं, इसलिए **epistemology और ethics को अलग नहीं किया जा सकता**।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(I) and (III) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'सिर्फ (I)',
          'सिर्फ (I) और (III)',
          'सिर्फ (II) और (III)',
          '(I), (II), और (III) तीनों',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements **(I)** and **(III)** capture Bensaude-Vincent & Loeve’s (`2018`) core ontological proposal: technoscientific entities are open-ended relational hybrids whose modes of existence entangle epistemology with ethics and politics. Statement **(II)** is **false**: precisely because they draw on **Simondon’s individuation** and **Latour’s networks**, they reject static maker-intention determinism—objects evolve beyond initial design intents in unpredictable milieus.',
        teachingTakeaway:
          '**Technoscientific Ontology:** Open-ended relational hybrids (`not frozen by maker intent`) where **what an object is** cannot be divorced from **what world/risks it brings into being**!',
        explanationHi:
          'कथन (I) और (III) बिल्कुल सही हैं क्योंकि technoscientific वस्तुएँ खुली हुई, रिश्तेदार hybrid चीज़ें होती हैं जहाँ ज्ञान (epistemology) और नैतिक-सामाजिक असर (ethics) आपस में गुँथे होते हैं। कथन (II) गलत है क्योंकि Simondon और Latour के अनुसार ऐसी वस्तुओं की पहचान बनाने वाले की शुरुआती नीयत पर जमी नहीं रहती, बल्कि नए संदर्भों में बदलती रहती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Fact–Value Split Carryover',
            whyTempting:
              'Accepts hybrid objects in (I) while hesitating to connect ontology to ethics in (III).',
            refutation:
              'Bensaude-Vincent & Loeve explicitly argue that judging the dispositions and affordances of technoscientific objects fuses epistemic and normative assessment.',
          },
          2: {
            trapName: 'Intentionalist Artifact Trap',
            whyTempting:
              'Mistakes classical analytic artifact ontology (`maker intention fixes kind`) for Simondon/Latour.',
            refutation:
              'Simondon and Latour specifically challenge reducing technical objects to static maker intentions.',
          },
          3: {
            trapName: 'Over-Inclusion Error',
            whyTempting:
              'Fails to spot the contradiction between “objects-in-the-making” in (I) and “completely fixed” in (II).',
            refutation:
              '(I) and (II) directly contradict one another: relational open-endedness precludes fixed patent-intent essence.',
          },
        },
      },

      // --- UNIT 3 (Targets: 2, 3, 0, 1, 2) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Borgmann (1984): Device Paradigm vs. Focal Things & Practices',
        sourceAnchor: 'Borgmann (1984), pp. 85–101',
        stem: 'In **Albert Borgmann’s (1984)** philosophy of technology, what defines the **device paradigm** in contrast to a **focal thing**?',
        stemHi: '**Albert Borgmann (1984)** के तकनीक-दर्शन में **focal thing** के मुकाबले **device paradigm** की पहचान क्या है?',
        options: [
          'A device demands lifelong bodily mastery and community ritual, whereas a focal thing delivers instant, disposable pleasure.',
          'A device is any pre-industrial wooden tool, whereas a focal thing is an electronic gadget powered by a concealed electrical grid.',
          'A device bifurcates a **concealed, complex machinery** from an **effortless, ubiquitous commodity** (`like a thermostat delivering warmth`), displacing **focal things and practices** (`like tending a hearth or cooking a shared meal`) that cultivate skill, attention, and presence.',
          'A device is morally evil in all circumstances and must be destroyed through pre-modern agrarian revolution.',
        ],
        optionsHi: [
          'एक device जीवन भर की शारीरिक साधना और सामूहिक रीति-रिवाज माँगता है, जबकि focal thing तुरंत और इस्तेमाल कर फेंकने वाला सुख देता है।',
          'एक device कोई भी पुराना लकड़ी का औज़ार है, जबकि focal thing बिजली से चलने वाला इलेक्ट्रॉनिक गैजेट है।',
          'एक device **छुपी हुई जटिल मशीनरी** को **आसान और हर जगह मिलने वाली सुविधा (`commodity`, जैसे thermostat से मिलने वाली गर्मी)** से अलग कर देता है, और उन **focal things व practices** (`जैसे चूल्हा जलाना या साथ मिलकर खाना पकाना`) की जगह ले लेता है जो हुनर, ध्यान और जुड़ाव बढ़ाते हैं।',
          'एक device हर हाल में नैतिक रूप से बुरा है और उसे खेती-बाड़ी के पुराने युग में लौटकर नष्ट कर देना चाहिए।',
        ],
        correctIndex: 2,
        correctExplanation:
          'For **Borgmann (`1984`)**, a **device** splits hidden, disposable **machinery** from an effortless **commodity** (`warmth, instant music, fast food`), whereas a **focal thing** (`hearth, violin, trail`) integrates physical reality, bodily skill, and social engagement through a **focal practice**.',
        teachingTakeaway:
          '**Borgmann’s Split:** **Device** = hidden machinery + effortless commodity | **Focal Thing** = inseparable context + disciplined practice.',
        explanationHi:
          'Borgmann के अनुसार device में पीछे काम करने वाली मशीनरी छुपी रहती है और हमें बस बिना मेहनत की तैयार commodity मिल जाती है। इसके उलट, focal thing (जैसे चूल्हा, वायलिन या पैदल रास्ता) में चीज़, शरीर का हुनर और इंसानी जुड़ाव एक-दूसरे से अलग नहीं किए जा सकते।',
        distractorAnalysis: {
          0: {
            trapName: 'Direct Inversion',
            whyTempting:
              'Swaps the exact definitions of device and focal thing.',
            refutation:
              'Skill and community ritual characterize **focal practices**; effortless disposability characterizes **devices**.',
          },
          1: {
            trapName: 'Chronological Caricature',
            whyTempting:
              'Equates “focal” with old wood and “device” with modern electronics.',
            refutation:
              'Even a modern acoustic piano or running shoe supporting marathon practice can participate in a focal practice—what defines the **device paradigm** is the machinery/commodity split.',
          },
          3: {
            trapName: 'Luddite Misreading',
            whyTempting:
              'Reads Borgmann’s critique of consumerism as total rejection of modern infrastructure.',
            refutation:
              'Borgmann’s **focal realism** preserves basic technical disburdenment (`medicine, sanitation`) while reforming technology’s colonization of meaning.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Borgmann (1984): Irony of Liberal Neutrality in “Technology and Democracy”',
        sourceAnchor: 'Borgmann (1984), pp. 85–101',
        stem: 'In *“Technology and Democracy”* (**Borgmann 1984, pp. 85–101**), why does **liberal democracy’s** commitment to **neutrality about the good life** backfire under modern technology?',
        stemHi: '*“Technology and Democracy”* (**Borgmann 1984, pp. 85–101**) में **अच्छे जीवन (good life)** पर **तटस्थ (neutral)** रहने का liberal democracy का सिद्धांत आधुनिक तकनीक के दौर में उल्टा क्यों पड़ जाता है?',
        options: [
          'Because liberal constitutions legally outlaw all private hobbies and religious practices.',
          'Because conservative voters refuse to use any industrial consumer goods or automobiles.',
          'Because direct democracy forces citizens to spend forty hours a week debating engineering schematics.',
          'Because by refusing to deliberate publicly on what makes life meaningful, liberal politics **implicitly endorses the device paradigm as its default public philosophy**—reducing citizens to passive consumers of commodities.',
        ],
        optionsHi: [
          'क्योंकि उदारवादी संविधान सभी निजी शौक और धार्मिक रीति-रिवाजों को गैर-कानूनी घोषित कर देते हैं।',
          'क्योंकि रूढ़िवादी वोटर किसी भी औद्योगिक सामान या कार का इस्तेमाल करने से मना कर देते हैं।',
          'क्योंकि प्रत्यक्ष लोकतंत्र नागरिकों को हफ्ते में चालीस घंटे engineering नक्शों पर बहस करने के लिए मजबूर करता है।',
          'क्योंकि जीवन को सार्थक बनाने वाली चीज़ों पर सार्वजनिक बहस से बचकर उदारवादी राजनीति **अनजाने में device paradigm को ही अपना default दर्शन बना लेती है**—जिससे नागरिक सिर्फ सामान के सुस्त उपभोक्ता बन जाते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Borgmann (`1984, pp. 85–101`) demonstrates that when liberal democracy restricts public debate to procedural rights and economic prosperity, prosperity is automatically defined via **commodity availability (`the device paradigm`)**. Thus, supposed neutrality surrenders public culture and built environments to consumer technology—while both conservatives (`backing deregulated markets`) and liberals (`backing commodity redistribution`) leave the device paradigm unchallenged.',
        teachingTakeaway:
          '**Borgmann’s Political Paradox:** Refusing to debate the good life does **not** stay neutral—it defaults to **the Device Paradigm** as society’s silent orthodoxy!',
        explanationHi:
          'Borgmann दिखाते हैं कि जब उदारवादी लोकतंत्र सार्वजनिक बहस को सिर्फ अधिकारों और आर्थिक समृद्धि तक सीमित रखता है, तो समृद्धि का मतलब अपने आप ज़्यादा से ज़्यादा commodities (device paradigm) बन जाता है। यानी ’good life’ पर चुप रहना तटस्थता नहीं है, बल्कि चुपचाप उपभोक्तावाद (consumerism) को बढ़ावा देना है।',
        distractorAnalysis: {
          0: {
            trapName: 'Totalitarian Confusion',
            whyTempting:
              'Confuses liberal neutrality with state bans on private life.',
            refutation:
              'Liberalism protects private freedom legally—Borgmann’s point is that *infra-structurally* the market-driven device paradigm still dominates.',
          },
          1: {
            trapName: 'Conservative Blind Spot Reversal',
            whyTempting:
              'Forgets Borgmann’s specific diagnosis of conservatism.',
            refutation:
              'Borgmann explicitly notes that conservatives champion traditional values *while embracing capitalist technology*, which erodes those very traditions.',
          },
          2: {
            trapName: 'Hyper-Deliberation Fiction',
            whyTempting:
              'Invents an exaggerated participatory burden.',
            refutation:
              'Borgmann’s concern is citizen **apathy and consumer passivity**, not excessive technical meetings.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Vallor (2016): Why Technomoral Virtue Ethics Under Acute Technosocial Opacity',
        sourceAnchor: 'Vallor (2016), pp. 159–187',
        stem: 'Consider **Assertion `[A]`** and **Reason `[R]`** regarding **Shannon Vallor’s (2016)** turn to **technomoral virtues**:\n**`[A]`:** Under **acute technosocial opacity**, fixed deontological rule-lists and purely consequentialist outcome calculations are insufficient by themselves to guide emerging social media ethics.\n**`[R]`:** Rapidly converging digital platforms generate unforeseen systemic effects faster than laws can codify and actively **habituate users’ moral character** (`attention, empathy, honesty, civic courage`) through daily algorithmic feedback.\nChoose the right evaluation:',
        stemHi: '**Shannon Vallor (2016)** के **technomoral virtues** की ओर रुख करने पर दिए **Assertion `[A]`** और **Reason `[R]`** पर विचार करें:\n**`[A]`:** **Acute technosocial opacity** की स्थिति में नए social media की नैतिक चुनौतियों के लिए सिर्फ पक्के नियम (deontology) या नतीजों का हिसाब (consequentialism) काफी नहीं है।\n**`[R]`:** तेज़ी से जुड़ते डिजिटल प्लेटफॉर्म कानून बनने से पहले ही अनदेखे असर पैदा कर देते हैं और रोज़ाना के algorithmic feedback के ज़रिए **इंसान के नैतिक चरित्र** (`ध्यान, empathy, ईमानदारी, civic courage`) की आदतें ढालते हैं।\nसही मूल्यांकन चुनें:',
        options: [
          'Both `[A]` and `[R]` are true, and `[R]` is the **correct explanation** of `[A]`.',
          'Both `[A]` and `[R]` are true, but `[R]` is **NOT** the correct explanation of `[A]`.',
          '`[A]` is true, but `[R]` is false.',
          '`[A]` is false, because Vallor argues strict utilitarian risk-prediction solves social media dilemmas completely.',
        ],
        optionsHi: [
          '`[A]` और `[R]` दोनों सच हैं, और `[R]`, `[A]` की **सही व्याख्या** है।',
          '`[A]` और `[R]` दोनों सच हैं, लेकिन `[R]`, `[A]` की सही व्याख्या **नहीं** है।',
          '`[A]` सच है, लेकिन `[R]` गलत है।',
          '`[A]` गलत है, क्योंकि Vallor कहती हैं कि सख्त utilitarian हिसाब-किताब social media की सारी समस्याएँ हल कर देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Vallor (`2016, pp. 159–187`) defines **acute technosocial opacity** precisely as our inability to foresee long-term coupled technical-social trajectories, defeating purely predictive utilitarianism and static rule-lists. Because platforms continually **habituate moral character**, practical wisdom (*phronēsis*) and **technomoral virtues** (`supported by virtue-scaffolding design`) are indispensable.',
        teachingTakeaway:
          '**Vallor’s Core Engine:** Unpredictable algorithmic speed (`opacity`) + character habituation (`moral gym`) → **Technomoral Virtues**!',
        explanationHi:
          'Vallor के लिए acute technosocial opacity का मतलब ही यह है कि हम तेज़ तकनीकी बदलावों के दूरगामी नतीजे पहले से नहीं जान सकते, जिससे पुराने नियम और भविष्यवाणी वाले मॉडल अधूरे पड़ जाते हैं। चूँकि प्लेटफॉर्म हमारी रोज़ की आदतें और चरित्र गढ़ते हैं, इसलिए technomoral virtues की ज़रूरत पड़ती है—इस तरह `[R]`, `[A]` को पूरी तरह समझाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Split Justification Error',
            whyTempting:
              'Accepts both claims without recognizing their causal-explanatory link.',
            refutation:
              'Opacity (`unforeseen systemic effects`) and habituation in `[R]` are the exact reasons Vallor gives for turning from rules/consequences to virtue ethics in `[A]`.',
          },
          2: {
            trapName: 'Passive-Conduit Illusion',
            whyTempting:
              'Treats social media feeds as neutral pipes that do not alter user habits.',
            refutation:
              'Vallor (`pp. 159–187`) documents in detail how algorithmic incentives reshape attention, empathy, and honesty.',
          },
          3: {
            trapName: 'Utilitarian Misattribution',
            whyTempting:
              'Confuses Vallor’s virtue ethics with classical consequentialism.',
            refutation:
              'Vallor explicitly critiques reliance on long-term consequentialist forecasting under acute technosocial opacity.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Vallor (2016): Cross-Cultural Virtue Traditions & Structural Platform Design',
        sourceAnchor: 'Vallor (2016), pp. 159–187',
        stem: 'How does **Shannon Vallor (2016)** answer critics who object that **“technomoral virtue ethics”** blames individual social media users for addictive corporate algorithms instead of demanding structural platform reform?',
        stemHi: '**Shannon Vallor (2016)** उन आलोचकों को क्या जवाब देती हैं जो कहते हैं कि **“technomoral virtue ethics”** कंपनियों के लत लगाने वाले algorithms को सुधारने के बजाय सिर्फ अकेले यूज़र को दोष देती है?',
        options: [
          'She concedes that Aristotelian virtue ethics deals strictly with private inner meditation and forbids political regulation.',
          'She argues—drawing on **Aristotelian, Confucian, and Buddhist** relational traditions—that moral character is **constitutively shaped by shared institutions and material environments**, so cultivating technomoral virtues *both* demands **virtue-scaffolding platform redesign** *and* empowers civic solidarity to enact regulation.',
          'She urges deleting all social media worldwide because platforms possess zero democratic or care-sustaining affordances.',
          'She substitutes Confucian ritual directly for modern data-privacy laws so no legal enforcement is needed.',
        ],
        optionsHi: [
          'वे मान लेती हैं कि अरस्तू की virtue ethics सिर्फ निजी ध्यान लगाने से जुड़ी है और राजनीतिक नियमों के खिलाफ है।',
          'वे **Aristotelian, Confucian और Buddhist** परंपराओं के सहारे तर्क देती हैं कि नैतिक चरित्र **साझा संस्थाओं और तकनीकी माहौल में ही बनता है**, इसलिए technomoral virtues को बढ़ाने के लिए **अच्छे प्लेटफॉर्म design** और **सामूहिक लोकतांत्रिक नियम (regulation)** दोनों ज़रूरी हैं।',
          'वे दुनिया भर में सभी social media को मिटाने की माँग करती हैं क्योंकि उनमें लोकतंत्र या देखभाल की कोई संभावना नहीं है।',
          'वे आधुनिक data-privacy कानूनों की जगह सीधे Confucian रीति-रिवाज लागू करने को कहती हैं ताकि कानून की ज़रूरत न रहे।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Vallor (`2016, pp. 159–187`) rejects individualist “self-help” caricatures of virtue ethics: across Aristotle (*polis*), Confucius (*li*/relationality), and Buddhism (*karuṇā*/mindful interdependence), character forms within shared social architectures. Furthermore, she recognizes **genuine moral affordances** of new social media (`democratic mobilization, mutual aid`) alongside its pathologies, calling for **both** ethical design and civic virtue.',
        teachingTakeaway:
          '**Vallor’s Relational Virtue:** Never “just try harder offline”—virtue ethics unites **personal moral cultivation**, **value-sensitive platform architecture**, and **democratic regulation**!',
        explanationHi:
          'Vallor virtue ethics को किसी अकेले ’self-help’ नुस्खे की तरह नहीं देखतीं। अरस्तू (polis), कन्फ्यूशियस (संबंधात्मकता) और बौद्ध दर्शन (करुणा और परस्पर निर्भरता) के आधार पर वे बताती हैं कि चरित्र हमेशा समाज और माहौल के भीतर बनता है—इसलिए निजी आदतों के साथ-साथ बेहतर प्लेटफॉर्म design और कानूनी नियंत्रण भी ज़रूरी हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Atomized Virtue Fallacy',
            whyTempting:
              'Reduces ancient virtue ethics to private modern self-improvement.',
            refutation:
              'For Aristotle and Confucius, virtue is inherently **political and relational**, requiring supportive laws and communal norms.',
          },
          2: {
            trapName: 'Technophobic Misreading',
            whyTempting:
              'Forgets Vallor’s balanced analysis of positive social-media affordances.',
            refutation:
              'Vallor explicitly highlights positive technomoral uses (`amplifying marginalized voices, long-distance care`) rather than advocating total abolition.',
          },
          3: {
            trapName: 'Rule-Abolition Error',
            whyTempting:
              'Assumes virtue ethics opposes legal rules entirely.',
            refutation:
              'Vallor argues virtues **underwrite** laws and institutions—without honest, courageous citizens, privacy laws are bypassed or left unenforced.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 3 Synthesis: Borgmann (1984) & Vallor (2016)',
        sourceAnchor: 'Borgmann (1984), pp. 85–101; Vallor (2016), pp. 159–187',
        stem: 'Assess the following three statements spanning **Unit 3 (*Technology and Society*)**:\n(I) Unlike **Heidegger’s** broad ontological concept of *Gestell*, **Borgmann’s (1984)** *device paradigm* provides an empirically specific structural contrast (`hidden machinery / effortless commodity` vs. `focal practices`) that democratic public policy can act upon.\n(II) **Borgmann** argues that modern liberation from crushing domestic and agricultural drudgery is worthless and demands abandoning modern medicine and heating.\n(III) **Vallor (2016)** diagnoses how low-friction digital metrics (`likes, viral outrage`) can erode **empathy, honesty, and moral attention**, calling for **technomoral virtues** anchored across Aristotelian, Confucian, and Buddhist insights.\nWhich statements are correct?',
        stemHi: '**Unit 3 (*Technology and Society*)** के इन तीन कथनों को परखें:\n(I) **Heidegger** की व्यापक अवधारणा *Gestell* के मुकाबले **Borgmann (1984)** का *device paradigm* एक साफ और ठोस फर्क (`छुपी मशीनरी / आसान commodity` बनाम `focal practices`) देता है जिस पर लोकतांत्रिक नीतियाँ काम कर सकती हैं।\n(II) **Borgmann** मानते हैं कि घरेलू और खेती के भारी श्रम से मिलने वाली आधुनिक राहत बेकार है और आधुनिक दवाइयों व हीटिंग को छोड़ देना चाहिए।\n(III) **Vallor (2016)** बताती हैं कि डिजिटल प्लेटफॉर्म के आसान आंकड़े (`likes, viral outrage`) **empathy, ईमानदारी और नैतिक ध्यान** को कमजोर कर सकते हैं, और इसके लिए वे Aristotelian, Confucian व Buddhist विचारों से जुड़े **technomoral virtues** की बात करती हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(I) and (II) only',
          '(I) and (III) only',
          '(II) and (III) only',
        ],
        optionsHi: [
          'सिर्फ (I)',
          'सिर्फ (I) और (II)',
          'सिर्फ (I) और (III)',
          'सिर्फ (II) और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **(I)** and **(III)** accurately bridge Unit 1 → Unit 3 (`Heidegger’s Gestell vs. Borgmann’s concrete Device Paradigm`) and summarize Vallor’s cross-cultural virtue critique (`2016, pp. 159–187`). Statement **(II)** is **false**: Borgmann explicitly distinguishes basic **disburdenment from crushing toil** (`which he affirms`) from the **colonization of all leisure and culture** by passive commodity consumption.',
        teachingTakeaway:
          '**Borgmann’s Boundary:** Affirm basic disburdenment (`medicine, relief from drudgery`); resist the totalizing **Device Paradigm** by defending **Focal Practices**!',
        explanationHi:
          'कथन (I) और (III) बिल्कुल सही हैं। कथन (II) गलत है क्योंकि Borgmann कोई तकनीक-विरोधी Luddite नहीं हैं—वे दवाइयों और भारी मेहनत से राहत देने वाले devices की कद्र करते हैं, बस यह चाहते हैं कि device paradigm हमारे जीवन के सारे अर्थ और focal practices को न निगल जाए।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Vallor Core',
            whyTempting:
              'Caught Borgmann vs. Heidegger cleanly, missed (III).',
            refutation:
              '(III) accurately summarizes Vallor’s (`2016, pp. 159–187`) cross-tradition diagnosis of social media.',
          },
          1: {
            trapName: 'Anti-Modern Strawman in (II)',
            whyTempting:
              'Mistakes critique of consumerism for total Luddism.',
            refutation:
              'Borgmann explicitly affirms basic liberation from drudgery and modern medicine; he rejects only making the device paradigm the *whole* of life.',
          },
          3: {
            trapName: 'Missed (I) & Accepted (II)',
            whyTempting:
              'Confused Borgmann’s focal realism with anti-medicine asceticism.',
            refutation:
              '(II) misrepresents Borgmann’s focal realism, while (I) captures his key advance over Heideggerian abstraction.',
          },
        },
      },

      // --- UNIT 4 (Targets: 3, 0, 1, 2, 3) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Don Ihde’s Four Human–Technology–World Relations (Verbeek 2001)',
        sourceAnchor: 'Verbeek (2001), pp. 119–146',
        stem: 'According to **Peter-Paul Verbeek’s (2001)** exposition of **Don Ihde**, which pairing correctly matches everyday artifacts to Ihde’s **four human–technology–world relations**?',
        stemHi: '**Peter-Paul Verbeek (2001)** द्वारा समझाए गए **Don Ihde** के चार **human–technology–world relations** के साथ रोज़मर्रा की चीज़ों का कौन-सा मेल बिल्कुल सही है?',
        options: [
          'Eyeglasses = *Alterity*; Thermometer = *Background*; ATM = *Embodiment*; Thermostat = *Hermeneutic*.',
          'Eyeglasses = *Hermeneutic*; Thermometer = *Embodiment*; ATM = *Background*; Thermostat = *Alterity*.',
          'Eyeglasses = *Background*; Thermometer = *Alterity*; ATM = *Hermeneutic*; Thermostat = *Embodiment*.',
          'Eyeglasses = **Embodiment**; Thermometer = **Hermeneutic**; ATM / Voice Assistant = **Alterity**; Refrigerator Hum / Climate Control = **Background**.',
        ],
        optionsHi: [
          'चश्मा = *Alterity*; थर्मामीटर = *Background*; ATM = *Embodiment*; Thermostat = *Hermeneutic*।',
          'चश्मा = *Hermeneutic*; थर्मामीटर = *Embodiment*; ATM = *Background*; Thermostat = *Alterity*।',
          'चश्मा = *Background*; थर्मामीटर = *Alterity*; ATM = *Hermeneutic*; Thermostat = *Embodiment*।',
          'चश्मा = **Embodiment**; थर्मामीटर = **Hermeneutic**; ATM / Voice Assistant = **Alterity**; फ्रिज की आवाज़ / Climate Control = **Background**।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In Ihde’s phenomenology (`Verbeek 2001, pp. 124–136`): **eyeglasses** withdraw into bodily perception (**embodiment**); a **thermometer** displays symbolic/numerical signs requiring reading (**hermeneutic**); an **ATM or robot** stands forward as a quasi-other interlocutor (**alterity**); and **climate control/lighting** shapes the ambient horizon unobtrusively (**background**).',
        teachingTakeaway:
          '**Ihde’s 4 Relations:** **Embodiment** (*through*, glasses) | **Hermeneutic** (*read*, thermometer) | **Alterity** (*with*, ATM/AI) | **Background** (*around*, thermostat).',
        explanationHi:
          'Ihde के चार रिश्तों को ऐसे याद रखें: चश्मा शरीर का हिस्सा बनकर दुनिया दिखाता है (**Embodiment**); थर्मामीटर के निशान हम पढ़कर समझते हैं (**Hermeneutic**); ATM या AI assistant से हम किसी अलग साथी की तरह बातचीत करते हैं (**Alterity**); और फ्रिज या AC चुपचाप पीछे चलकर माहौल बनाते हैं (**Background**)।',
        distractorAnalysis: {
          0: {
            trapName: 'Quadrant Scramble',
            whyTempting:
              'Recognizes the four terms without anchoring each in its experiential structure.',
            refutation:
              'Glasses become part of the seeing body (*embodiment*), never a quasi-other interlocutor (*alterity*).',
          },
          1: {
            trapName: 'Embodiment–Hermeneutic Swap',
            whyTempting:
              'Confuses seeing *through* a lens with *reading* a dial.',
            refutation:
              'You look *through* glasses (`embodiment`) rather than decoding numbers on them; you *read* a thermometer (`hermeneutic`).',
          },
          2: {
            trapName: 'Background–Embodiment Confusion',
            whyTempting:
              'Thinks because glasses are “unnoticed,” they are a background relation.',
            refutation:
              'Glasses directly mediate focal visual perception `(H–T) → W` (**embodiment**), whereas background technologies shape ambient environment without focal use.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Ihde’s Relational Schemas, Amplification–Reduction & Multistability (Verbeek 2001)',
        sourceAnchor: 'Verbeek (2001), pp. 124–142',
        stem: 'Consider Ihde’s formal schematic notation in **Verbeek (2001)**:\n- Schema X: `(Human–Technology) → World`\n- Schema Y: `Human → (Technology–World)`\n- Schema Z: `Human → Technology (–World)`\nWhich statement accurately captures their **structural contrast**, together with **amplification–reduction** and **multistability**?',
        stemHi: '**Verbeek (2001)** में Ihde के इन संकेतों (schemas) को देखें:\n- Schema X: `(Human–Technology) → World`\n- Schema Y: `Human → (Technology–World)`\n- Schema Z: `Human → Technology (–World)`\nकौन-सा कथन इनके **ढाँचागत फर्क**, **amplification–reduction** और **multistability** को सही बताता है?',
        options: [
          'Schema X represents **Embodiment** (`artifact merges with the perceiving body`), Schema Y represents **Hermeneutic** (`human interprets the artifact’s representation of the world`), and Schema Z represents **Alterity** (`technology stands as quasi-other`); every mediation exhibits **amplification–reduction** and **multistability** (`no single fixed essence`).',
          'Schema X represents **Alterity**, Schema Y represents **Embodiment**, and Schema Z represents **Background**; multistability proves artifacts have one timeless essence.',
          'Schema X proves technology is completely value-neutral (`zero reduction`), whereas Schema Y proves artifacts possess conscious human minds (`technological intentionality`).',
          'Schema Z eliminates the human subject completely, showing technology controls history autonomously without human participation.',
        ],
        optionsHi: [
          'Schema X **Embodiment** (`औज़ार शरीर से जुड़ जाता है`), Schema Y **Hermeneutic** (`इंसान औज़ार से मिली दुनिया की जानकारी पढ़ता है`), और Schema Z **Alterity** (`तकनीक एक quasi-other की तरह सामने आती है`) को दिखाता है; हर mediation में **amplification–reduction** और **multistability** (कोई एक तय essence नहीं) होता है।',
          'Schema X **Alterity**, Schema Y **Embodiment**, और Schema Z **Background** को दिखाता है; multistability साबित करती है कि हर औज़ार का एक स्थायी सार होता है।',
          'Schema X साबित करता है कि तकनीक पूरी तरह value-neutral है (कोई reduction नहीं), जबकि Schema Y दिखाता है कि औज़ारों के पास इंसानी चेतना होती है।',
          'Schema Z इंसान को पूरी तरह हटा देता है और दिखाता है कि तकनीक बिना इंसान के अपने आप इतिहास चलाती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Verbeek (`2001, pp. 124–142`) formalizes **Embodiment** as `(H–T) → W`, **Hermeneutic** as `H → (T–W)`, and **Alterity** as `H → T (–W)`. Across all schemas, artifacts are non-neutral (**amplification–reduction**: highlighting some features while screening out others) and **multistable** (`stabilizing into different valid uses across contexts`).',
        teachingTakeaway:
          '**Parentheses Tell the Story:** `(H–T) → W` = body-extension (**Embodiment**) | `H → (T–W)` = world-reading (**Hermeneutic**) | `H → T (–W)` = quasi-other (**Alterity**).',
        explanationHi:
          'कोष्ठक (parentheses) ही पूरा फर्क बता देते हैं: `(H–T) → W` में औज़ार इंसान के साथ जुड़ता है (Embodiment), `H → (T–W)` में औज़ार और दुनिया मिलकर एक संकेत बनाते हैं जिसे इंसान पढ़ता है (Hermeneutic), और `H → T (–W)` में तकनीक खुद सामने खड़ी होती है (Alterity)। साथ ही हर औज़ार कुछ पहलुओं को उभारता व कुछ को दबाता है (amplification–reduction) और संदर्भ के हिसाब से कई रूप ले सकता है (multistability)।',
        distractorAnalysis: {
          1: {
            trapName: 'Schema & Multistability Reversal',
            whyTempting:
              'Misreads the parentheses and reverses multistability.',
            refutation:
              '**Multistability** explicitly denies a single fixed essence (`think of the Necker cube or typewriter’s shifting uses`).',
          },
          2: {
            trapName: 'Conscious-Artifact & Neutrality Trap',
            whyTempting:
              'Reads “technological intentionality” literally as conscious mental states in machines.',
            refutation:
              'Verbeek (`2001`) clarifies technological intentionality means **material directionality**, never conscious minds—and mediation is *never* neutral (`always amplifies and reduces`).',
          },
          3: {
            trapName: 'Substantivist Overread',
            whyTempting:
              'Confuses Ihde’s postphenomenology with autonomous determinism.',
            refutation:
              'Even in Alterity `H → T (–W)`, the human–technology relation remains central, while the wider world temporarily recedes into the parentheses.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Stiegler (1998): The Fault of Epimetheus & Epiphylogenesis',
        sourceAnchor: 'Stiegler (1998), pp. 1–27',
        stem: 'In the General Introduction to *Technics and Time, 1* (**Stiegler 1998, pp. 1–27**), what do **“the fault of Epimetheus”** and **epiphylogenesis** jointly signify about human nature?',
        stemHi: '*Technics and Time, 1* (**Stiegler 1998, pp. 1–27**) के General Introduction में **“the fault of Epimetheus”** और **epiphylogenesis** मिलकर मानवीय स्वभाव के बारे में क्या बताते हैं?',
        options: [
          'Human beings possess a complete, fixed biological essence prior to tools, and technics is merely a destructive modern corruption of inner soul.',
          'Humanity originates through an **originary lack of fixed natural qualities** (`Epimetheus’s forgetting`), making **exteriorized technical memory (*epiphylogenesis*)**—stored in tools, writing, and artifacts beyond genetics (`phylogenesis`) and individual neural memory (`epigenesis`)—**constitutive of human survival and temporality**.',
          '*Epiphylogenesis* refers strictly to genetic DNA mutations inside mitochondria and has nothing to do with stone tools or language.',
          'Prometheus’s theft of *tekhnē* was an evolutionary mistake that humans should undo by returning to pure instinctual animality.',
        ],
        optionsHi: [
          'इंसानों के पास औज़ारों से पहले ही एक पूरा और पक्का जैविक स्वभाव होता है, और तकनीक सिर्फ आत्मा को बिगाड़ने वाली आधुनिक चीज़ है।',
          'इंसान की शुरुआत ही **तयशुदा प्राकृतिक गुणों की कमी (`Epimetheus की भूल`)** से हुई है, इसलिए औज़ारों, लेखन और मीडिया में जमा **बाहरी तकनीकी याददाश्त (*epiphylogenesis*)**—जो DNA (`phylogenesis`) और निजी दिमाग (`epigenesis`) से परे है—इंसानी अस्तित्व और समय-बोध (temporality) की बुनियादी शर्त है।',
          '*Epiphylogenesis* का मतलब सिर्फ कोशिकाओं के भीतर होने वाला DNA बदलाव है और इसका पत्थर के औज़ारों या भाषा से कोई लेना-देना नहीं है।',
          'Prometheus द्वारा *tekhnē* की चोरी विकास की एक गलती थी जिसे सुधारकर इंसानों को शुद्ध पशुवत प्रवृत्तियों में लौट जाना चाहिए।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Stiegler (`1998, pp. 1–27`) reads Plato’s *Protagoras* myth alongside **Leroi-Gourhan**: because **Epimetheus** forgot to reserve natural attributes for humans, **Prometheus’s *tekhnē*** is not a secondary add-on—humans exist only prosthetically. **Epiphylogenesis** names the uniquely human third memory layer preserved externally in technical supports, constituting history and time-consciousness.',
        teachingTakeaway:
          '**Three Memories (`Stiegler 1998`):** `Phylogenesis` (DNA) + `Epigenesis` (individual brain, dies with body) + **`Epiphylogenesis`** (exteriorized technical traces surviving across generations).',
        explanationHi:
          'Stiegler, Plato के Protagoras मिथक और Leroi-Gourhan के शोध को जोड़कर दिखाते हैं कि चूँकि Epimetheus इंसान को कोई प्राकृतिक हथियार देना भूल गया था, इसलिए Prometheus की दी हुई तकनीक (tekhnē) कोई ऊपरी चीज़ नहीं है। इंसान की तीसरी याददाश्त—epiphylogenesis—औज़ारों और लेखन में पीढ़ियों तक सुरक्षित रहती है और हमें इंसान बनाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Metaphysical Essentialism',
            whyTempting:
              'Restates the classical Platonic view that Stiegler explicitly deconstructs.',
            refutation:
              'Stiegler (`pp. 1–12`) argues philosophy repressed *tekhnē* precisely by assuming a pure pre-technical human essence.',
          },
          2: {
            trapName: 'Genetic Conflation',
            whyTempting:
              'Confuses *epi-phylo-genesis* with *phylogenesis* (DNA).',
            refutation:
              'The prefix *epi-* marks memory conserved **outside** biological genetics (`phylogenesis`) in technical artifacts.',
          },
          3: {
            trapName: 'Primitivist Misreading',
            whyTempting:
              'Assumes “fault” means humanity ought to reject tools.',
            refutation:
              'Without *tekhnē*, humans have zero biological instincts to fall back on—prostheticity is our very condition of possibility.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Stiegler (1998) vs. Classical Metaphysics & Heidegger on Tekhnē',
        sourceAnchor: 'Stiegler (1998), pp. 1–27',
        stem: 'Evaluate **Assertion `[A]`** and **Reason `[R]`** regarding **Bernard Stiegler’s (1998)** critique of both **Plato** and **Martin Heidegger**:\n**`[A]`:** Stiegler argues that not only classical metaphysics (`Plato’s opposition between epistēmē and tekhnē`), but even **Heidegger’s** existential analytic still overlooks the constitutive role of concrete technical artifacts.\n**`[R]`:** Whereas Plato demotes writing/technics (*hypomnēsis*) to dead exteriority, Heidegger treats concrete historical tools (`flint, writing, media`) as mere ontic accessories, missing how **“the who” (`Dasein`) and “the what” (`technical artifact`) co-invent each other** through *epiphylogenesis*.\nChoose the right assessment:',
        stemHi: '**Bernard Stiegler (1998)** द्वारा **Plato** और **Martin Heidegger** दोनों की आलोचना पर दिए **Assertion `[A]`** और **Reason `[R]`** को परखें:\n**`[A]`:** Stiegler कहते हैं कि सिर्फ पारंपरिक दर्शन (`Plato का epistēmē और tekhnē का विरोध`) ही नहीं, बल्कि **Heidegger** का अस्तित्व-विश्लेषण भी ठोस तकनीकी औज़ारों की बुनियादी भूमिका को अनदेखा कर देता है।\n**`[R]`:** जहाँ Plato लेखन/तकनीक (*hypomnēsis*) को बेजान बाहरी चीज़ मानकर नीचा दिखाते हैं, वहीं Heidegger ठोस ऐतिहासिक औज़ारों (`पत्थर, लेखन, मीडिया`) को महज़ ऊपरी चीज़ (ontic accessories) मान लेते हैं और यह चूक जाते हैं कि **“the who” (`Dasein`) और “the what” (`तकनीकी औज़ार`)** *epiphylogenesis* के ज़रिए एक-दूसरे को गढ़ते हैं।\nसही विकल्प चुनें:',
        options: [
          '`[A]` is true, but `[R]` is false.',
          'Both `[A]` and `[R]` are true, and `[R]` is **NOT** the correct explanation of `[A]`.',
          'Both `[A]` and `[R]` are true, and `[R]` is the **correct explanation** of `[A]`.',
          '`[A]` is false, because Stiegler adopts Plato’s condemnation of writing (*hypomnēsis*) unchanged.',
        ],
        optionsHi: [
          '`[A]` सच है, लेकिन `[R]` गलत है।',
          '`[A]` और `[R]` दोनों सच हैं, लेकिन `[R]`, `[A]` की सही व्याख्या **नहीं** है।',
          '`[A]` और `[R]` दोनों सच हैं, और `[R]`, `[A]` की **सही व्याख्या** है।',
          '`[A]` गलत है, क्योंकि Stiegler लेखन (*hypomnēsis*) के प्रति Plato की निंदा को ज्यों का त्यों मान लेते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Stiegler (`1998, pp. 1–17`) performs a **double critique**: first exposing Western metaphysics’ founding repression of *tekhnē* (`Plato’s mnēmē vs. hypomnēsis`), and second showing that while Heidegger advances to an ontological questioning of technology, Heidegger still divorces authentic temporality from concrete material supports—overlooking how **“the who” and “the what”** co-constitute one another.',
        teachingTakeaway:
          '**Stiegler’s Double Move:** Critiques Plato (`devaluing tekhnē as dead supplement`) **AND** Heidegger (`splitting authentic Dasein temporality from concrete technical history`).',
        explanationHi:
          'Stiegler दोहरी आलोचना करते हैं: पहले वे Plato की उस सोच पर सवाल उठाते हैं जो असली याददाश्त (mnēmē) के सामने बाहरी लेखन/तकनीक (hypomnēsis) को कमतर मानती है। फिर वे दिखाते हैं कि Heidegger भी Dasein के समय-बोध को ठोस तकनीकी इतिहास से अलग कर देते हैं, जबकि इंसान (’the who’) और औज़ार (’the what’) साथ-साथ एक-दूसरे को बनाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Heideggerian Immunity Assumption',
            whyTempting:
              'Thinks because Heidegger wrote *The Question Concerning Technology*, he cannot be faulted for neglecting technics.',
            refutation:
              'Stiegler explicitly faults Heidegger for separating originary temporality from concrete prosthetic supports (`tertiary retention`).',
          },
          1: {
            trapName: 'Missing the Co-Invention Link',
            whyTempting:
              'Recognizes both statements are true yet fails to connect them.',
            refutation:
              '`[R]` states the exact structural omission (`splitting “the who” from “the what”`) that substantiates `[A]`.',
          },
          3: {
            trapName: 'Platonic Reversal',
            whyTempting:
              'Misreads Stiegler’s citation of *Phaedrus*/*Protagoras* as endorsement of Plato’s hierarchy.',
            refutation:
              'Following Derrida, Stiegler *deconstructs* Plato’s hierarchy rather than endorsing it.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 4 Synthesis: Verbeek/Ihde (2001) vs. Stiegler (1998)',
        sourceAnchor: 'Verbeek (2001), pp. 119–146; Stiegler (1998), pp. 1–27',
        stem: 'Evaluate three comparative statements across **Unit 4 (*Technology and Lifeworld*)**:\n(I) Both **Ihde/Verbeek (2001)** and **Stiegler (1998)** reject **Cartesian subject–object dualism** (`an isolated pre-existing human facing neutral tools`) and reject reducing all technology to a single monolithic doom (*Gestell*).\n(II) **Verbeek’s** account of Ihde’s **“empirical turn”** concentrates on synchronic, artifact-level perceptual mediation (`embodiment, hermeneutic, alterity, background`), whereas **Stiegler** focuses on diachronic epochs of exteriorized memory (**epiphylogenesis**).\n(III) In **Verbeek (2001)**, **“technological intentionality”** means modern microscopes and smartphones literally possess conscious desires and self-awareness.\nWhich statements hold accurately?',
        stemHi: '**Unit 4 (*Technology and Lifeworld*)** से जुड़े इन तीन तुलनात्मक कथनों को जाँचें:\n(I) **Ihde/Verbeek (2001)** और **Stiegler (1998)** दोनों **Cartesian subject–object dualism** (`पहले से बना अलग इंसान और सामने neutral औज़ार`) को और सारी तकनीक को एक ही तबाही (*Gestell*) मानने की सोच को खारिज करते हैं।\n(II) **Verbeek** का Ihde वाला **“empirical turn”** रोज़मर्रा के ठोस औज़ारों के अनुभव-स्तर (`embodiment, hermeneutic, alterity, background`) पर ध्यान देता है, जबकि **Stiegler** बाहरी याददाश्त (**epiphylogenesis**) के लंबे ऐतिहासिक दौरों पर जोर देते हैं।\n(III) **Verbeek (2001)** में **“technological intentionality”** का मतलब है कि आधुनिक माइक्रोस्कोप और स्मार्टफोन के पास सचमुच इंसानी इच्छाएँ और चेतना होती है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'सिर्फ (I)',
          'सिर्फ (II) और (III)',
          '(I), (II), और (III) तीनों',
          'सिर्फ (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements **(I)** and **(II)** synthesize Unit 4 cleanly: both frameworks show humans and technologies **co-constitute** one another, differing in scale (`synchronic postphenomenological mediation` in Ihde/Verbeek vs. `diachronic epiphylogenesis` in Stiegler). Statement **(III)** is **false**: Verbeek (`2001, pp. 136–146`) explicitly notes that technological intentionality refers to **material trajectory/directionality** (`amplifying/reducing experience`), **not** conscious mental life inside artifacts.',
        teachingTakeaway:
          '**Unit 4 Exam Shield:** `Technological Intentionality` ≠ conscious robot minds; it means artifacts carry **non-neutral directionalities** shaping human–world relations!',
        explanationHi:
          'कथन (I) और (II) बिल्कुल सही हैं: दोनों विचारक इंसान और तकनीक को एक-दूसरे को गढ़ने वाला मानते हैं—Ihde/Verbeek रोज़मर्रा के अनुभव पर और Stiegler लंबी ऐतिहासिक याददाश्त पर। कथन (III) गलत है क्योंकि ’technological intentionality’ का मतलब मशीनों में चेतना होना नहीं, बल्कि यह है कि औज़ार हमारे अनुभव को एक खास दिशा में मोड़ते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Methodological Contrast',
            whyTempting:
              'Caught shared anti-dualism in (I) while missing the scale difference in (II).',
            refutation:
              '(II) accurately distinguishes postphenomenology’s synchronic empirical turn from Stiegler’s diachronic genealogy of memory.',
          },
          1: {
            trapName: 'Animistic Intentionality Trap in (III)',
            whyTempting:
              'Reads “intentionality” solely in Brentano/Husserl’s sense of conscious mental states.',
            refutation:
              'Ihde and Verbeek adapt “intentionality” relationally to denote artifactual directionality, never conscious minds.',
          },
          2: {
            trapName: 'Unchecked Statement (III)',
            whyTempting:
              'Accepts all three summaries uncritically.',
            refutation:
              '(III) directly violates Verbeek’s explicit clarification of technological intentionality.',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Theories of Technology, Heidegger’s Gestell & Feenberg’s Technical Code',
        instruction: 'Match each Unit 1 concept accurately with its exact philosophical characterization.',
        instructionHi:
          'Unit 1 के हर सिद्धांत या शब्द को उसके सटीक दार्शनिक अर्थ से मिलाएँ।',
        columnAHeader: 'Concept / Position',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Instrumentalism (Feenberg 2002)',
            right: 'Views technologies as value-neutral tools wholly subordinated to user intentions and human control',
            rationale: 'Occupies the Neutral + Humanly Controlled quadrant, masking systemic power encoded in design.',
            rationaleHi:
              'Instrumentalism मानता है कि तकनीक value-neutral है और पूरी तरह इंसान के काबू में रहती है, जिससे design के भीतर छुपी ताकत दिखाई नहीं देती।',
          },
          {
            id: 'p2',
            left: 'Technological Determinism',
            right: 'Treats technical development as a value-neutral yet autonomous engine driving social and historical change',
            rationale: 'Shares autonomy with Substantivism, yet differs by viewing technology as value-neutral progress.',
            rationaleHi:
              'Technological Determinism मानता है कि तकनीक इंसानी काबू से बाहर (autonomous) है लेकिन value-neutral तरक्की के रूप में समाज और इतिहास को चलाती है।',
          },
          {
            id: 'p3',
            left: 'Gestell / Enframing (Heidegger 1977)',
            right: 'Modern historical mode of revealing that challenges-forth nature and humanity as calculable standing-reserve',
            rationale: 'Explains why the essence of modern technology is an ontological horizon rather than merely hardware.',
            rationaleHi:
              'Heidegger के अनुसार Gestell (Enframing) कोई मशीन नहीं बल्कि आधुनिक revealing का वह तरीका है जो प्रकृति और इंसान सबको संसाधन (standing-reserve) बना देता है।',
          },
          {
            id: 'p4',
            left: 'Bestand (Standing-Reserve)',
            right: 'Status of entities ordered purely as available, replaceable inventory on call, losing autonomous objecthood',
            rationale: 'Contrasts sharply with Gegenstand (autonomous object) in Heidegger’s airliner and Rhine dam analyses.',
            rationaleHi:
              'Bestand (Standing-Reserve) उस स्थिति को कहते हैं जब चीज़ें अपनी स्वतंत्र पहचान (Gegenstand) खोकर सिर्फ ऑर्डर पर तैयार स्टॉक बन जाती हैं—जैसे रनवे पर खड़ा जहाज़।',
          },
          {
            id: 'p5',
            left: 'Technical Code & Formal Bias (Feenberg 2002)',
            right: 'Design standards translating social power into seemingly neutral efficiency norms, contestable democratically',
            rationale: 'Shows how secondary instrumentalization and subversive rationalization democratize technology.',
            rationaleHi:
              'Feenberg के Technical Code और Formal Bias बताते हैं कि सामाजिक ताकत neutral दिखने वाले efficiency नियमों में छुपी होती है, जिसे लोकतांत्रिक तरीके से बदला जा सकता है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Technosciences, Phenomenotechnique & Technocracy',
        instruction: 'Match each Unit 2 concept or critique cleanly with its precise epistemological or political role.',
        instructionHi:
          'Unit 2 के हर विचार या आलोचना को उसकी सही ज्ञानमीमांसीय (epistemological) या राजनीतिक भूमिका से मिलाएँ।',
        columnAHeader: 'Term / Theory',
        columnBHeader: 'Epistemological / Political Role',
        pairs: [
          {
            id: 'p1',
            left: 'Linear Model of Innovation (Critiqued)',
            right: 'Traditional hierarchy claiming autonomous pure science discovers laws first and engineering applies them afterward',
            rationale: 'Dismantled by Bensaude-Vincent & Loeve (2018) in favor of constitutive knowing-through-making.',
            rationaleHi:
              'Linear Model of Innovation की पुरानी सोच कि पहले शुद्ध विज्ञान नियम खोजता है और फिर तकनीक उन्हें लागू करती है, जिसे Bensaude-Vincent और Loeve ने खारिज किया।',
          },
          {
            id: 'p2',
            left: 'Phenomenotechnique (Bachelard)',
            right: 'Experimental apparatus physically materializes theories and constructs the very scientific phenomena studied',
            rationale: 'Explains why observation and fabrication fuse inside contemporary technosciences.',
            rationaleHi:
              'Bachelard का Phenomenotechnique बताता है कि प्रयोगशाला के औज़ार खुद सिद्धांतों को साकार करके वैज्ञानिक घटनाएँ बनाते हैं, इसलिए जानना और बनाना जुड़ जाते हैं।',
          },
          {
            id: 'p3',
            left: 'Technoscientific Objects (Bensaude-Vincent & Loeve)',
            right: 'Relational hybrids like nanotubes or synthetic bacteria crossing nature/artifact and epistemic/ethical divides',
            rationale: 'Rejects both epistemic reductionism and purely sociological reductionism.',
            rationaleHi:
              'Technoscientific Objects (जैसे nanotubes या synthetic bacteria) ऐसे रिश्तेदार hybrid हैं जो प्रकृति/औज़ार और ज्ञान/नैतिकता की पुरानी दीवार तोड़ते हैं।',
          },
          {
            id: 'p4',
            left: 'Technocracy (Dusek 2006)',
            right: 'Ideology advocating rule by technical experts to replace messy political conflict with supposedly neutral optimization',
            rationale: 'Traced by Dusek from Saint-Simon and Veblen to Cold War systems analysis.',
            rationaleHi:
              'Dusek की व्याख्या में Technocracy वह विचारधारा है जो लोकतांत्रिक बहस की जगह विशेषज्ञों के कथित neutral शासन को लाना चाहती है (Saint-Simon और Veblen से लेकर Cold War तक)।',
          },
          {
            id: 'p5',
            left: 'Fact–Value Entanglement in Policy',
            right: 'Exposes that defining acceptable risk or efficiency requires prior normative choices—keeping experts advisory only',
            rationale: 'Dusek’s central democratic answer to technocracy: experts on tap, not on top.',
            rationaleHi:
              'Fact–Value Entanglement दिखाता है कि खतरे या efficiency की परिभाषा में पहले से मूल्य-निर्णय शामिल होते हैं, इसलिए विशेषज्ञ सिर्फ सलाहकार (’on tap, not on top’) होने चाहिए।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Device Paradigm, Liberal Neutrality & Technomoral Virtues',
        instruction: 'Match each Unit 3 concept accurately to Albert Borgmann (1984) or Shannon Vallor (2016).',
        instructionHi:
          'Unit 3 के हर शब्द को Albert Borgmann (1984) या Shannon Vallor (2016) के सटीक विचार से मिलाएँ।',
        columnAHeader: 'Concept / Phenomenon',
        columnBHeader: 'Ethical / Political Significance',
        pairs: [
          {
            id: 'p1',
            left: 'Device Paradigm (Borgmann 1984)',
            right: 'Splits concealed, disposable machinery from an effortless, ubiquitous commodity (`central heating vs. hearth`)',
            rationale: 'Explains why technological disburdenment often leads to passive consumption rather than deep fulfillment.',
            rationaleHi:
              'Borgmann का Device Paradigm बताता है कि आधुनिक तकनीक छुपी हुई मशीनरी को बिना मेहनत मिलने वाली सुविधा (commodity) से अलग कर देती है, जैसे चूल्हे की जगह central heating।',
          },
          {
            id: 'p2',
            left: 'Focal Thing / Focal Practice',
            right: 'Engaging center (`hearth, shared meal, acoustic instrument`) demanding bodily skill, patience, and community',
            rationale: 'Anchors Borgmann’s focal realism without lapsing into anti-medicine nostalgia.',
            rationaleHi:
              'Focal Thing और Focal Practice (जैसे चूल्हा, साथ खाना या संगीत) वे चीज़ें हैं जो हुनर, धैर्य और मेलजोल माँगती हैं और सुस्त उपभोक्तावाद का विकल्प देती हैं।',
          },
          {
            id: 'p3',
            left: 'Irony of Liberal Neutrality',
            right: 'By refusing public debate on the good life, liberal politics surrenders civic culture to consumer devices',
            rationale: 'Borgmann’s core political paradox in “Technology and Democracy.”',
            rationaleHi:
              'Irony of Liberal Neutrality Borgmann का वह राजनीतिक विरोधाभास है कि अच्छे जीवन पर बहस न करने से लोकतंत्र चुपचाप बाजार के devices के हवाले हो जाता है।',
          },
          {
            id: 'p4',
            left: 'Acute Technosocial Opacity (Vallor 2016)',
            right: 'Rapid, unpredictable digital convergence outpacing fixed rules and long-term consequentialist prediction',
            rationale: 'Explains why resilient character and practical wisdom (phronēsis) become indispensable.',
            rationaleHi:
              'Vallor की Acute Technosocial Opacity बताती है कि तेज़ और अनदेखे डिजिटल बदलाव पुराने नियमों और भविष्यवाणियों से आगे निकल जाते हैं, इसलिए practical wisdom (phronēsis) ज़रूरी है।',
          },
          {
            id: 'p5',
            left: 'Technomoral Virtues',
            right: 'Cultivated habits (`honesty, empathy, self-control, civic courage`) drawn from Aristotle, Confucius, and Buddhism',
            rationale: 'Guides both personal digital habits and virtue-scaffolding social media architecture.',
            rationaleHi:
              'Technomoral Virtues (ईमानदारी, empathy, आत्म-संयम, civic courage) अरस्तू, कन्फ्यूशियस और बौद्ध परंपरा से लिए वे गुण हैं जो निजी आदतों और प्लेटफॉर्म design दोनों को दिशा देते हैं।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Postphenomenology (`Verbeek/Ihde 2001`) & Originary Technicity (`Stiegler 1998`)',
        instruction: 'Match each Unit 4 concept cleanly with its exact structural definition.',
        instructionHi:
          'Unit 4 की हर अवधारणा को उसकी सटीक ढाँचागत परिभाषा से मिलाएँ।',
        columnAHeader: 'Concept / Relation',
        columnBHeader: 'Phenomenological / Genealogical Meaning',
        pairs: [
          {
            id: 'p1',
            left: 'Embodiment Relation: (H–T) → W',
            right: 'Artifact withdraws into bodily perception (`eyeglasses, cane`) as the user experiences the world through it',
            rationale: 'Demonstrates non-neutral bodily co-constitution rather than passive tool-use.',
            rationaleHi:
              'Embodiment Relation `(H–T) → W` में चश्मा या छड़ी जैसे औज़ार शरीर का हिस्सा बनकर हमें उनके पार से दुनिया का अनुभव कराते हैं।',
          },
          {
            id: 'p2',
            left: 'Hermeneutic Relation: H → (T–W)',
            right: 'User reads and interprets a representational display (`thermometer, MRI`) formed by artifact and world',
            rationale: 'Amplifies hidden properties (`radiation, temperature`) while reducing direct sensory immediacy.',
            rationaleHi:
              'Hermeneutic Relation `H → (T–W)` में इंसान थर्मामीटर या MRI जैसे औज़ार पर छपे संकेतों को पढ़कर दुनिया की छुपी जानकारी समझता है।',
          },
          {
            id: 'p3',
            left: 'Multistability (Don Ihde)',
            right: 'Artifacts lack a single fixed essence and stabilize into diverse cultural functions across varied contexts',
            rationale: 'Refutes Heideggerian monolithism by grounding philosophy of technology in the empirical turn.',
            rationaleHi:
              'Don Ihde की Multistability दिखाती है कि किसी औज़ार का कोई एक पक्का सार नहीं होता, बल्कि अलग संदर्भों में उसके अलग रूप और इस्तेमाल उभरते हैं।',
          },
          {
            id: 'p4',
            left: 'Epiphylogenesis (Bernard Stiegler 1998)',
            right: 'Third layer of human memory conserved externally in tools, writing, and media beyond genes and individual brains',
            rationale: 'Explains how technical traces transmit non-genetic experience and constitute human temporality.',
            rationaleHi:
              'Stiegler की Epiphylogenesis इंसानी याददाश्त की तीसरी बाहरी परत है जो औज़ारों, लेखन और मीडिया में पीढ़ी-दर-पीढ़ी जमा रहती है।',
          },
          {
            id: 'p5',
            left: 'The Fault of Epimetheus',
            right: 'Mythic emblem of humanity’s originary lack of fixed natural essence, making prosthetic tekhnē constitutive',
            rationale: 'Deconstructs philosophy’s traditional subordination of tekhnē to pure natural interiority.',
            rationaleHi:
              'The Fault of Epimetheus इस बात का प्रतीक है कि इंसान शुरू से ही बिना तय प्राकृतिक गुणों के था, इसलिए तकनीक (tekhnē) इंसान होने की बुनियादी शर्त है।',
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
          'Distinguish **Instrumentalism**, **Technological Determinism**, **Substantivism**, and **Critical Theory of Technology** (`Dusek 2006; Feenberg 2002`) using the twin axes of **value-neutrality** and **human control**.',
        questionHi:
          '**Value-neutrality** और **human control** के दो अक्षों के आधार पर **Instrumentalism**, **Technological Determinism**, **Substantivism** और **Critical Theory of Technology** (`Dusek 2006; Feenberg 2002`) के बीच फर्क समझाएँ।',
        keyTermsToInclude: [
          'Value-Neutral vs. Value-Laden',
          'Humanly Controlled vs. Autonomous',
          'Hardware, Rules & Technological System (Dusek)',
          'Substantivism (Heidegger/Ellul) vs. Determinism',
          'Technical Code & Democratic Rationalization (Feenberg)',
        ],
        answerOutline: [
          'Frame the issue with **Dusek’s (`2006, pp. 26–36`)** move from isolated *hardware* to *rules* and socio-technical *systems*.',
          'Map **Feenberg’s (`2002, pp. 67–82`)** four-quadrant matrix cleanly across `Neutral vs. Value-Laden` and `Humanly Controlled vs. Autonomous`.',
          'Highlight why **Critical Theory** rejects both naive neutrality (`Instrumentalism`) and fatalistic autonomy (`Determinism/Substantivism`) via democratic redesign of the **technical code**.',
        ],
        modelAnswer:
          'Before asking who controls technology, **Val Dusek (`2006, pp. 26–36`)** shows that technology cannot be defined narrowly as passive **hardware** (`hammers or machines`); artifacts function only through **rules** and human-organizational **technological systems**. Within that systemic view, **Andrew Feenberg (`2002, pp. 67–82`)** sorts competing philosophies of technology along two axes—**value-neutrality** and **autonomy/human control**:\n\n1. **Instrumentalism (`Value-Neutral + Humanly Controlled`):** Common sense treats tools as pure means indifferent to user ends (`“guns don’t kill, people do”`), ignoring how systems structure power.\n2. **Technological Determinism (`Value-Neutral + Autonomous`):** Views technological progress as following a single, inevitable, neutral scientific track that drives social history.\n3. **Substantivism (`Value-Laden + Autonomous`):** Thinkers like **Heidegger** (`Gestell`) and Ellul hold that modern technology embodies an overarching commitment to efficiency and domination that overrides human ends.\n4. **Critical Theory (`Value-Laden + Humanly Controlled/Contestable`):** Feenberg’s own position agrees that technologies embed values as **technical codes** (`formal bias`), yet insists design is **underdetermined**—allowing citizens to reshape systems through **democratic rationalization**.',
        simpleAnswerHi:
          'जवाब की शुरुआत **Val Dusek (2006)** से करें: तकनीक सिर्फ मशीन या **hardware** नहीं है, बल्कि यह नियमों, कौशल और सामाजिक-तकनीकी व्यवस्था (**systems**) से मिलकर चलती है। इसके बाद **Andrew Feenberg (2002)** का 2×2 चार्ट साफ बनाएँ—(1) **Instrumentalism**: तकनीक value-neutral है और इंसान के काबू में है; (2) **Technological Determinism**: तकनीक value-neutral है लेकिन अपने आप इतिहास चलाती है (autonomous); (3) **Substantivism** (जैसे Heidegger/Ellul): तकनीक value-laden भी है और इंसानी काबू से बाहर (autonomous) भी। आखिर में **Critical Theory of Technology** दिखाएँ, जो मानती है कि तकनीक **value-laden** तो है (यानी neutral नहीं), लेकिन पूरी तरह autonomous नहीं—हम लोकतांत्रिक तरीके से इसके design बदल सकते हैं। Examiner खास तौर पर Determinism (`neutral + autonomous`) और Substantivism (`value-laden + autonomous`) का साफ फर्क देखते हैं।',
        examinerNote:
          'Award full marks when **Determinism** (`neutral + autonomous`) is sharply separated from **Substantivism** (`value-laden + autonomous`) and linked to Feenberg’s critical alternative.',
        sourceAnchor: 'Dusek (2006), pp. 26–36; Feenberg (2002), pp. 67–82',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically compare **Martin Heidegger’s (1977)** ontological account of technology (*poiēsis*, *Herausfordern*, *Bestand*, *Gestell*) with **Andrew Feenberg’s (2002)** *Critical Theory of Technology* (*primary/secondary instrumentalization*, *formal bias*, *technical code*, and *democratic rationalization*). Can **Feenberg** escape Heideggerian fatalism without collapsing back into **instrumentalism**?',
        questionHi:
          '**Martin Heidegger (1977)** के तकनीक के ontological विश्लेषण (*poiēsis*, *Herausfordern*, *Bestand*, *Gestell*) और **Andrew Feenberg (2002)** की *Critical Theory of Technology* (*primary/secondary instrumentalization*, *formal bias*, *technical code*, और *democratic rationalization*) की आलोचनात्मक तुलना करें। क्या **Feenberg** बिना **instrumentalism** में गिरे Heidegger के नियतिवाद (fatalism) से बच सकते हैं?',
        keyTermsToInclude: [
          'Correct (richtig) vs. True (wahr) & Alētheia',
          'Poiēsis vs. Challenging-Forth (Herausfordern)',
          'Bestand (Standing-Reserve) vs. Gegenstand',
          'Gestell (Enframing) & Saving Power',
          'Primary vs. Secondary Instrumentalization',
          'Technical Code, Formal Bias & Subversive Rationalization',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 1’s central conflict between **ontological substantivism (`Heidegger 1977`)** and **constructivist critical theory (`Feenberg 2002`)**.',
          '**Part 1 — Heidegger’s Ontological Critique (`1977, pp. 3–35`)**: Trace *correct vs. true*, Aristotle’s four causes as *poiēsis/alētheia*, modern *Herausfordern* reducing rivers and humans to *Bestand* (no longer *Gegenstand*), *Gestell*, mathematical physics, and the Hölderlinian *saving power*.',
          '**Part 2 — Feenberg’s Critical Theory (`2002, pp. 67–82, 146–153`)**: Unpack technological *underdetermination*, *formal bias*, *technical code*, *primary vs. secondary instrumentalization*, and *democratic/subversive rationalization*.',
          '**Part 3 — Critical Comparison & Mutual Objections**: Evaluate Feenberg’s charge of **essentialist fatalism** against Heidegger alongside the Heideggerian reply that democratic redesigns still presuppose optimization within *Gestell*.',
          '**Conclusion**: Argue how Feenberg preserves **value-laden critique** without fatalism—while Heidegger’s ontological warning keeps democratic politics attentive to ecological humility.',
        ],
        modelAnswer:
          '**1. The Central Problem of Unit 1:** How should philosophy conceptualize modern technology without treating machines either as innocent passive tools (**instrumentalism**) or as an unalterable demonic destiny? **Martin Heidegger (`1977`)** and **Andrew Feenberg (`2002`)** both reject instrumental neutrality, yet divide sharply over whether technology’s essence leaves space for democratic transformation.\n\n**2. Heidegger’s Ontological Analysis (`1977, pp. 3–35`):** In *The Question Concerning Technology*, Heidegger grants that calling technology “a means to an end and a human activity” is **correct (*richtig*)**, yet insists it falls short of the **true (*wahr*)**—the essence of technology, which “is by no means anything technological.” Reinterpreting Aristotle’s four causes around a silver chalice, Heidegger shows causality belongs to **bringing-forth (*poiēsis*)**, a gentle **revealing (*alētheia*)** from concealment into presence.\n\nModern technology remains a mode of revealing, yet reverses *poiēsis* into **challenging-forth (*Herausfordern*)**: it sets upon nature to unlock, transform, and stockpile energy for maximum yield at minimum cost. Unlike an old wooden bridge letting the Rhine remain a river, the hydroelectric dam converts the Rhine into power-supply—and even into an object on call for the tourist industry. Entities stripped of independent standing cease even to be **objects (*Gegenstand*)** facing a subject; like an airliner parked on a runway, they dissolve into **standing-reserve (*Bestand*)**. Crucially, Heidegger notes that modern mathematical physics already belongs to this horizon (`setting nature up as a calculable coherence of forces`). The gathering claim that orders humanity to reveal the real as *Bestand* is **Enframing (*Gestell*)**—a historical *destining* (*Geschick*) carrying the supreme danger that human beings themselves become mere “human resources” while mistaking everything for their own construct. Still, quoting Hölderlin (*“Where danger is, grows the saving power also”*), Heidegger urges meditative recognition of *Gestell* as merely *one* sending of revealing, reopening openness toward *poiēsis* and art.\n\n**3. Feenberg’s Constructivist-Critical Alternative (`2002, pp. 67–82, 146–153`):** While admiring Heidegger’s critique of neutrality, **Andrew Feenberg** charges substantivism with **essentialism and political fatalism**: treating “Technology” as one monolithic ontology obscures concrete power struggles inside design. Grounded in **technological underdetermination**, Feenberg argues that natural laws never dictate a single optimal artifact. Instead, dominant groups consolidate **operational autonomy** by writing social priorities (`profitability, surveillance, deskilling`) into neutral-looking engineering standards—a **technical code** that produces **formal bias** inside “efficiency” itself.\n\nTo avoid reducing technology to pure politics, Feenberg introduces **two levels of instrumentalization**: **Primary instrumentalization** (`decontextualization, reductionism, autonomization, positioning`) captures functional abstraction universal to *every* technology; **Secondary instrumentalization** (`systematization, ethical/aesthetic mediation, vocation, collegial initiative`) re-embeds artifacts into social and ecological life. Modern capitalism does not fail because it uses primary abstraction, but because it suppresses secondary ethical mediation. Because technology remains **ambivalent**, social movements (`workers, patients, environmentalists, open-source communities`) can practice **subversive / democratic rationalization**—rewriting technical codes from below.\n\n**4. Critical Verdict:** Does Feenberg successfully steer between Heideggerian fatalism and naive instrumentalism? Against instrumentalism, Feenberg proves **values are internal to technical design** (`formal bias`), not added solely by external “use.” Against Heidegger, he demonstrates historically that participatory redesign genuinely redistributes agency rather than leaving all technologies trapped identically. A Heideggerian may still reply that even democratically redesigned factories or renewable grids risk staying inside *Gestell’s* horizon of total planetary optimization unless paired with ontological restraint. Synthesized together, **Feenberg** equips democracy with concrete tools for technical justice, while **Heidegger** guards democracy against turning the entire Earth into mere *Bestand*.',
        simpleAnswerHi:
          'यह 20 अंकों का मुख्य तुलनात्मक सवाल है। पहले भाग में **Heidegger (1977)** को समझाएँ: तकनीक को सिर्फ साधन कहना ऊपर से सही (*richtig*) है, लेकिन इसका असली सच (*wahr*) चीज़ों को सामने लाने (*revealing / alētheia*) में है; प्राचीन *poiēsis* की जगह आधुनिक तकनीक प्रकृति को निचोड़ती है (*Herausfordern*) और हर चीज़ को *Bestand* (standing-reserve, न कि स्वतंत्र वस्तु *Gegenstand*) बना देती है—यही *Gestell* है। दूसरे भाग में **Feenberg (2002)** रखें: तकनीकी design पहले से तय नहीं होते (*underdetermination*), बल्कि समाज की ताकत *formal bias* के ज़रिए *technical code* में घुसती है; शोषण इसलिए नहीं कि *primary instrumentalization* बुरी है, बल्कि इसलिए कि पूंजीवाद नैतिक-सामाजिक *secondary instrumentalization* को दबा देता है। तीसरे भाग में दोनों की तुलना करें: Feenberg, Heidegger पर essentialism और निराशावाद (fatalism) का आरोप लगाते हैं, जबकि Heideggerians कहते हैं कि छोटे सुधार *Gestell* के गहरे ढाँचे को नहीं तोड़ते। निष्कर्ष में दिखाएँ कि Feenberg *formal bias* मानकर instrumentalism से बचते हैं और *democratic rationalization* के ज़रिए fatalism से बाहर निकलते हैं।',
        examinerNote:
          'Top-band essays clearly distinguish **Heidegger’s ontological revealing (`Bestand ≠ Gegenstand`)** from **Feenberg’s two-level instrumentalization** (`confirming primary abstraction is universal, not evil`) and stage both sides of the fatalism vs. Gestell debate.',
        sourceAnchor: 'Heidegger (1977), pp. 3–35; Feenberg (2002), pp. 67–82, 146–153',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Why do **Bernadette Bensaude-Vincent and Sacha Loeve (2018)** reject the **linear model** of “pure science → applied technology,” and why do they insist on speaking of **technosciences** in the **plural**?',
        questionHi:
          '**Bernadette Bensaude-Vincent और Sacha Loeve (2018)** “pure science → applied technology” वाले **linear model** को क्यों खारिज करते हैं, और वे **technosciences** को **बहुवचन (plural)** में बोलने पर क्यों ज़ोर देते हैं?',
        keyTermsToInclude: [
          'Linear Model (theoria vs. techne)',
          'Knowing through Making',
          'Bachelard’s Phenomenotechnique',
          'Plural Technosciences (nano, bio, info)',
          'Non-Reductionism (Epistemic & Sociological)',
        ],
        answerOutline: [
          'Define the classical **linear model** (`pure science discovers laws first; technology applies them afterward`) and show how contemporary practices like nanotechnology or synthetic biology collapse that hierarchy.',
          'Explain **Bachelard’s *phenomenotechnique***: laboratory instruments physically construct and materialize the phenomena studied.',
          'Clarify why the **plural** *technosciences* resists both monolithic anti-technology pessimism and reducing technoscience solely to corporate corruption.',
        ],
        modelAnswer:
          'In *“Toward a Philosophy of Technosciences”* (`2018, pp. 169–186`), **Bernadette Bensaude-Vincent and Sacha Loeve** dismantle the classical **linear model**, which elevates disinterested contemplation (*theoria*) above manual fabrication (*techne*) and portrays technology as merely applied science. In contemporary fields such as nanotechnology, synthetic biology, and materials science, **knowing and making are structurally fused**: an instrument like a scanning tunneling microscope simultaneously images atoms and manipulates them to build nanostructures.\n\nDrawing on **Gaston Bachelard’s** concept of **phenomenotechnique**, they show that modern scientific entities (`engineered microbes, carbon nanotubes`) are not passively observed out in raw nature—they are **materialized theories** actively constructed through technical apparatus. Crucially, Bensaude-Vincent and Loeve insist on the **plural** term **“technosciences”** for two reasons: first, it rejects treating “Technoscience” as a single monolithic bogeyman (`like Heidegger’s Gestell`); second, it rejects purely sociological reductions that dismiss technoscience as “pure science corrupted by capitalism,” calling instead for comparative ontological attention to diverse technoscientific regimes (`nano, bio, info`).',
        simpleAnswerHi:
          'सबसे पहले **linear model** समझाएँ: यह पुरानी सोच मानती थी कि पहले शुद्ध विज्ञान (*theoria*) प्रकृति के नियम खोजता है और फिर engineering (*techne*) उन्हें बस लागू करके neutral तकनीक बनाती है। **Bensaude-Vincent और Loeve (2018)** nanotechnology और synthetic biology के उदाहरण से दिखाते हैं कि आज जानना और बनाना अलग नहीं हैं—वैज्ञानिक चीज़ों को बनाकर ही उन्हें समझते हैं। यहाँ **Gaston Bachelard** के **phenomenotechnique** का ज़िक्र ज़रूर करें, जिसका मतलब है कि प्रयोगशाला के औज़ार सिद्धांतों को साकार करके खुद वैज्ञानिक घटनाएँ गढ़ते हैं। आखिर में बताएँ कि लेखक **technosciences** (बहुवचन) इसलिए लिखते हैं ताकि हर तकनीक को एक ही जैसा खलनायक (monolithic bogeyman) न मान लिया जाए और न ही उसे सिर्फ पूंजीवादी लालच कहकर खारिज किया जाए, बल्कि अलग-अलग क्षेत्रों की खासियतों को समझा जा सके।',
        examinerNote:
          'Credit clear exposition of **knowing-via-making**, **phenomenotechnique**, and the **anti-monolithic rationale for the plural “technosciences.”**',
        sourceAnchor: 'Bensaude-Vincent & Loeve (2018), pp. 169–186',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Critically examine **Val Dusek’s (2006)** analysis of **Technocracy** alongside **Bensaude-Vincent & Loeve’s (2018)** relational ontology of **technoscientific objects**. Why can neither technical optimization nor “neutral” science substitute for democratic value judgment?',
        questionHi:
          '**Val Dusek (2006)** के **Technocracy** विश्लेषण और **Bensaude-Vincent & Loeve (2018)** की **technoscientific objects** की relational ontology को साथ मिलाकर परखें। तकनीकी optimization या “neutral” विज्ञान लोकतांत्रिक मूल्य-निर्णय की जगह क्यों नहीं ले सकते?',
        keyTermsToInclude: [
          'Technocracy (Saint-Simon, Veblen, Systems Analysis)',
          'Fact–Value Entanglement & Tunnel Vision',
          'Experts “On Tap, Not On Top”',
          'Technoscientific Objects (Relational Hybrids)',
          'Epistemology–Ethics Inseparability',
        ],
        answerOutline: [
          'Trace **Dusek’s (`2006, pp. 38–52`)** historical and conceptual account of **technocracy** (`rule by engineers/experts replacing messy politics with optimization`).',
          'Present Dusek’s threefold critique (`fact–value entanglement in defining efficiency/risk`, `disciplinary tunnel vision`, `democratic deficit`), distinguishing respect for expertise from technocratic rule.',
          'Bridge to **Bensaude-Vincent & Loeve (`2018, pp. 169–186`)**: because technoscientific objects (`nanomaterials, GMOs`) are evolving relational hybrids co-producing new ecological and social worlds, **epistemology and ethics are inseparable**—demanding public deliberation.',
        ],
        modelAnswer:
          'Unit 2 connects the political question of who governs technical societies (**Val Dusek 2006**) directly to the ontological question of what modern technoscience produces (**Bensaude-Vincent & Loeve 2018**).\n\n**1. Dusek’s Critique of Technocracy (`2006, pp. 38–52`):** **Technocracy** (“rule by technical experts”) promises to replace ideological conflict with objective scientific administration. Tracing the ideal from **Saint-Simon**, **Thorstein Veblen** (contrasting productive engineers against profit-driven financiers), and the 1930s Technocracy Movement to Cold War systems analysis, Dusek exposes three fatal flaws in technocratic rule:\n- **Fact–Value Entanglement:** Cost–benefit optimization never operates on pure facts alone; deciding which harms count as “externalities,” whose convenience is weighted, or what counts as “acceptable risk” embeds normative value choices inside mathematical formulas.\n- **Disciplinary Tunnel Vision:** Specialists optimize narrow parameters (`e.g., crop yield or traffic speed`) while overlooking systemic social and ecological fallout.\n- **Democratic Deficit:** Insulating policy behind credentialed authority deprives affected citizens of self-determination.\nImportantly, Dusek warns against anti-scientific populism: rejecting *technocracy* keeps scientific experts **“on tap, not on top”**—indispensable for clarifying empirical constraints, yet democratically accountable over social ends.\n\n**2. Technoscientific Objects & Normativity (`2018, pp. 169–186`):** **Bensaude-Vincent & Loeve** deepen Dusek’s democratic conclusion from the side of ontology. Technoscientific objects (`carbon nanotubes, synthetic bacteria`) are neither inert natural substances nor finished passive tools; drawing on **Simondon** and **Latour**, they are **open-ended relational hybrids** whose behaviors unfold unpredictably across labs, markets, and ecosystems. Because knowing what a technoscientific object *is* requires tracking the worlds and risks it generates, **epistemology and ethics cannot be separated**—making democratic participation essential rather than external to science.',
        simpleAnswerHi:
          'पहले भाग में **Dusek (2006)** का **Technocracy** (विशेषज्ञों का शासन) विश्लेषण रखें: Saint-Simon और Veblen से लेकर आधुनिक systems analysis तक यह दावा रहा है कि इंजीनियर बिना पक्षपात के सबसे efficient फैसले कर सकते हैं। Dusek इसे तीन कारणों से तोड़ते हैं—(1) लागत और खतरे के हिसाब में पहले से मूल्य-निर्णय (**fact–value entanglement**) छुपे होते हैं, (2) विशेषज्ञों की सोच अपने क्षेत्र तक सिमटी रहती है, और (3) इससे लोकतांत्रिक जवाबदेही खत्म होती है; इसलिए विशेषज्ञ सलाह के लिए (**on tap**) हों, शासन के लिए (**on top**) नहीं। दूसरे भाग में **Bensaude-Vincent & Loeve (2018)** को जोड़ें: nanomaterials या GMOs जैसी **technoscientific objects** खुली हुई hybrid चीज़ें हैं जो लैब से निकलकर समाज और पर्यावरण में नए खतरे पैदा करती हैं, इसलिए विज्ञान (epistemology) और नैतिकता (ethics) को अलग नहीं किया जा सकता। निष्कर्ष में दोनों को मिलाकर दिखाएँ कि चूँकि हर तकनीकी फैसला सामाजिक जोखिम और मूल्यों से जुड़ा है, इसलिए लोकतांत्रिक बहस की जगह कोई neutral गणित नहीं ले सकता।',
        examinerNote:
          'Strong 10-mark scripts unite **Dusek’s “on tap, not on top”** distinction with **Bensaude-Vincent & Loeve’s relational epistemology–ethics bridge**.',
        sourceAnchor: 'Dusek (2006), pp. 38–52; Bensaude-Vincent & Loeve (2018), pp. 169–186',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Albert Borgmann’s (1984)** contrast between the **Device Paradigm** and **Focal Things / Focal Practices**, clarifying why Borgmann’s position is **focal realism** rather than anti-technology Luddism.',
        questionHi:
          '**Albert Borgmann (1984)** का **Device Paradigm** और **Focal Things / Focal Practices** के बीच का फर्क समझाएँ, और साफ करें कि Borgmann का नज़रिया तकनीक-विरोधी Luddism नहीं बल्कि **focal realism** क्यों है।',
        keyTermsToInclude: [
          'Device Paradigm (Machinery vs. Commodity)',
          'Disburdenment & Passive Consumption',
          'Focal Thing & Focal Practice',
          'Wood-Burning Hearth vs. Central Heating',
          'Focal Realism (Not Nostalgia/Luddism)',
        ],
        answerOutline: [
          'Define the **device paradigm**: bifurcation of concealed, standardized **machinery** from an effortless, ubiquitous **commodity** (`e.g., central heating thermostat vs. wood-burning hearth`).',
          'Explain **focal things and practices** (`hearth, shared meal, acoustic instrument, trail`) as uniting material context, bodily skill, and community presence.',
          'Clarify **focal realism**: Borgmann values devices that relieve crushing drudgery (`medicine, basic utilities`) while warning against letting effortless consumption colonize all human meaning.',
        ],
        modelAnswer:
          'In *Technology and the Character of Contemporary Life* (`1984`), **Albert Borgmann** diagnoses modern technological culture through the **device paradigm**: a structural pattern that splits a **device** into concealed, complex, disposable **machinery** (`furnace, grid, streaming servers`) and an effortless, instantly available **commodity** (`warmth, background music, fast food`). By contrast, a **focal thing** (`a wood-burning hearth, a violin, a home-cooked meal`) cannot be severed from its context and demands a **focal practice**—disciplined bodily skill, patience, and shared attention.\n\nCrucially, Borgmann’s critique is **focal realism, not Luddism or pre-modern nostalgia**. Devices genuinely liberated humanity from crushing physical toil and disease (**disburdenment**), and Borgmann never advocates abolishing modern medicine or basic infrastructure. His concern targets the **irony of disburdenment** beyond necessity: instead of using freed time for deep engagement, consumer society fills it with *further effortless device consumption*, hollowing out character and community. The remedy is **reform, not rejection**—relegating devices to the background of necessity while protecting focal practices at the center of life.',
        simpleAnswerHi:
          '**Borgmann (1984)** के अनुसार आधुनिक जीवन को समझने की कुंजी **device paradigm** है: इसमें एक जटिल, छुपी हुई मशीनरी (जैसे central heating का furnace या streaming server) को उससे मिलने वाली आसान, बिना मेहनत की सुविधा (**commodity**, जैसे कमरे की गर्मी या तुरंत संगीत) से अलग कर दिया जाता है। इसके उलट **focal thing** (जैसे पारंपरिक चूल्हा, वाद्ययंत्र या साथ पकाया गया खाना) और उसकी **focal practice** में चीज़ और इंसानी मेहनत जुड़े रहते हैं—यह हमसे हुनर, धैर्य और पूरा ध्यान माँगती है और जीवन को गहरा अर्थ देती है। ज़रूर साफ करें कि Borgmann आधुनिक दवाइयों, बिजली या भारी श्रम से राहत देने वाले devices के खिलाफ नहीं हैं (वे Luddite नहीं हैं)। उनका **focal realism** यही कहता है कि ज़रूरी सहूलियतों के लिए devices इस्तेमाल करें, लेकिन उन्हें सीमा में रखें ताकि focal practices और मानवीय जुड़ाव ज़िंदा रहें।',
        examinerNote:
          'Highlight the exact **machinery vs. commodity** split and the **hearth vs. central heating** example while explicitly refuting the Luddite caricature.',
        sourceAnchor: 'Borgmann (1984), pp. 85–101',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Albert Borgmann’s (1984)** critique of liberal neutrality in *“Technology and Democracy”* together with **Shannon Vallor’s (2016)** account of **New Social Media and Technomoral Virtues**. How do both thinkers show that technological environments shape **democratic citizenship and moral character**?',
        questionHi:
          '*“Technology and Democracy”* में **Albert Borgmann (1984)** की liberal neutrality की आलोचना और **Shannon Vallor (2016)** के **New Social Media व Technomoral Virtues** के विचार का विश्लेषण करें। दोनों विचारक कैसे दिखाते हैं कि तकनीकी माहौल **लोकतांत्रिक नागरिकता और नैतिक चरित्र** को गढ़ता है?',
        keyTermsToInclude: [
          'Liberal Neutrality & Device Paradigm',
          'Conservative & Liberal Traps (Borgmann)',
          'Public Focal Realities',
          'Acute Technosocial Opacity (Vallor)',
          'Technomoral Virtues (Aristotle, Confucius, Buddhism)',
          'Virtue-Scaffolding Design',
        ],
        answerOutline: [
          'Reconstruct **Borgmann’s (`1984, pp. 85–101`)** paradox of liberal neutrality: claiming neutrality toward the good life tacitly installs the **device paradigm** as public orthodoxy, turning active citizens into passive commodity consumers (`trapping both conservatives and liberals`).',
          'Reconstruct **Vallor’s (`2016, pp. 159–187`)** virtue-ethical diagnosis of new social media under **acute technosocial opacity**: algorithmic feeds habituate attention, empathy, honesty, and civic courage.',
          'Synthesize their shared lesson: neither politics (`Borgmann`) nor digital ethics (`Vallor`) can treat technical artifacts as neutral backdrops; flourishing requires public defense of focal spaces alongside **technomoral virtues and humane platform architecture**.',
        ],
        modelAnswer:
          'Unit 3 demonstrates that technological systems are never politically or morally neutral: **Albert Borgmann (`1984`)** exposes how they reshape **democratic citizenship**, while **Shannon Vallor (`2016`)** shows how digital media reshape **moral character**.\n\n**1. Borgmann on Liberal Neutrality (`1984, pp. 85–101`):** Liberal democratic theory promises state neutrality regarding competing visions of the good life, limiting public politics to rights, security, and prosperity. Yet Borgmann exposes a covert contradiction: modern society operationalizes prosperity almost exclusively through the **device paradigm** (`expanding effortless commodity consumption`). By treating infrastructure as neutral background, liberal neutrality silently endorses a consumerist way of life that erodes **focal practices** and reduces citizens to passive taxpayers demanding efficient service delivery. Both **conservatives** (`defending traditional morals while championing deregulated markets that dissolve communities`) and **liberals** (`seeking social justice mainly via commodity redistribution`) remain trapped inside the paradigm. Democracy must therefore debate the good life openly, protecting public focal spaces (`parks, arts, civic commons`).\n\n**2. Vallor on New Social Media & Technomoral Virtues (`2016, pp. 159–187`):** Turning to twenty-first-century platforms under **acute technosocial opacity**—where algorithmic complexity outstrips fixed rules and utilitarian forecasts—**Shannon Vallor** synthesizes **Aristotelian, Confucian, and Buddhist** ethics to ask what *kind of people* social media habituates us to become. While recognizing positive moral affordances (`amplifying marginalized voices, rapid mutual aid`), she warns that outrage-driven feeds erode **empathy** (`slacktivism`), **honesty** (`curated personas, echo chambers`), **self-control** (`infinite scroll`), and **civic courage**. Far from blaming isolated individuals, Vallor insists moral character and technical architecture co-develop—requiring both **technomoral virtues** and **virtue-scaffolding platform redesign**.',
        simpleAnswerHi:
          'पहले भाग में **Borgmann (1984)** का राजनीतिक विरोधाभास समझाएँ: उदारवादी लोकतंत्र (liberal democracy) कहता है कि राज्य ’अच्छे जीवन’ (good life) के सवाल पर तटस्थ (neutral) रहेगा और सिर्फ अधिकार व समृद्धि देगा। लेकिन समृद्धि का मतलब आज ज़्यादा commodities (**device paradigm**) बन गया है—यानी अच्छे जीवन पर बहस न करने से राजनीति चुपचाप उपभोक्तावाद थोपती है और नागरिकों को सुस्त उपभोक्ता बना देती है। दूसरे भाग में **Shannon Vallor (2016)** को रखें: तेज़ डिजिटल बदलावों (**acute technosocial opacity**) के बीच पुराने नियम और भविष्यवाणियाँ काफी नहीं हैं, क्योंकि social media के algorithms रोज़ाना हमारे ध्यान, empathy और आदतों को ढालते हैं। अरस्तू, कन्फ्यूशियस और बौद्ध दर्शन के सहारे Vallor **technomoral virtues** (ईमानदारी, सहानुभूति, आत्म-संयम, civic courage) की वकालत करती हैं—जो सिर्फ निजी सुधार नहीं, बल्कि बेहतर प्लेटफॉर्म design और लोकतांत्रिक नियम दोनों की माँग करते हैं। दोनों का साझा सबक यह है कि तकनीक न राजनीति में neutral है न चरित्र-निर्माण में।',
        examinerNote:
          'Ensure balanced synthesis of **Borgmann’s liberal-neutrality paradox** (`including the conservative/liberal trap`) and **Vallor’s cross-cultural relational virtue framework**.',
        sourceAnchor: 'Borgmann (1984), pp. 85–101; Vallor (2016), pp. 159–187',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **Don Ihde’s** four human–technology–world relations as presented by **Peter-Paul Verbeek (2001)**, and explain how **amplification–reduction** and **multistability** refute technological neutrality.',
        questionHi:
          '**Peter-Paul Verbeek (2001)** द्वारा प्रस्तुत **Don Ihde** के चार human–technology–world relations को समझाएँ, और बताएँ कि **amplification–reduction** और **multistability** तकनीक की तटस्थता (neutrality) को कैसे खारिज करते हैं।',
        keyTermsToInclude: [
          'Postphenomenology / Empirical Turn',
          'Embodiment, Hermeneutic, Alterity & Background Relations',
          'Amplification and Reduction',
          'Multistability',
          'Technological Intentionality (Non-Conscious Directionality)',
        ],
        answerOutline: [
          'State Ihde’s **four relational schemas** with concrete examples (`Embodiment (H–T)→W`; `Hermeneutic H→(T–W)`; `Alterity H→T(–W)`; `Background`).',
          'Explain **amplification and reduction** (`artifacts highlight certain features of reality while screening out others`) and **technological intentionality** (`material directionality, not conscious minds`).',
          'Define **multistability** (`no single fixed essence`) to show why mediation is neither purely neutral nor monolithically deterministic.',
        ],
        modelAnswer:
          'In *“Don Ihde: The Technological Lifeworld”* (`2001, pp. 119–146`), **Peter-Paul Verbeek** presents Ihde’s **postphenomenology** (“the empirical turn”), demonstrating that technologies actively **co-constitute** both human subjectivity and the experienced world across **four structural relations**:\n1. **Embodiment `(Human–Technology) → World`:** Artifacts like eyeglasses or a blind person’s cane merge quasi-transparently with bodily perception.\n2. **Hermeneutic `Human → (Technology–World)`:** Instruments like thermometers or MRI readouts require interpretive reading of a representation.\n3. **Alterity `Human → Technology (–World)`:** Systems like ATMs or voice assistants appear as quasi-others with which humans interact while the wider world recedes.\n4. **Background `Human (Technology/World)`:** Infrastructures like thermostats or lighting unobtrusively shape the ambient lifeworld.\n\nEvery mediation exhibits **amplification and reduction**—for example, an ultrasound amplifies fetal anatomy and heartbeat while reducing tactile immediacy into a diagnostic screen—proving tools carry **technological intentionality** (`non-conscious directionalities`) rather than neutral transparency. Yet because artifacts display **multistability** (`lacking a single fixed essence and stabilizing differently across cultures`), concrete design and use co-shape experience without Heideggerian fatalism.',
        simpleAnswerHi:
          '**Verbeek (2001)** के अनुसार **Don Ihde** की **postphenomenology** (“empirical turn”) दिखाती है कि औज़ार इंसान और दुनिया को चार तरीकों से जोड़ते हैं: (1) **Embodiment** `(H–T) → W`—औज़ार शरीर का हिस्सा बन जाता है (जैसे चश्मा या छड़ी); (2) **Hermeneutic** `H → (T–W)`—हम औज़ार के संकेतों को पढ़कर दुनिया समझते हैं (जैसे थर्मामीटर या MRI); (3) **Alterity** `H → T (–W)`—तकनीक हमारे सामने एक अलग साथी (quasi-other) की तरह आती है (जैसे ATM या AI assistant); और (4) **Background**—औज़ार पीछे चुपचाप माहौल तय करते हैं (जैसे AC या फ्रिज)। हर औज़ार **amplification–reduction** करता है (दुनिया के कुछ पहलुओं को उभारता है और कुछ को दबाता है) और उसमें **technological intentionality** होती है (यानी वह अनुभव को एक खास दिशा देता है, हालाँकि मशीन में चेतना नहीं होती)। वहीं **multistability** बताती है कि औज़ार का कोई एक तय सार नहीं होता, बल्कि संदर्भ के अनुसार उसका मतलब बदलता है—इस तरह तकनीक न तो neutral है और न ही एक जैसी बुराई।',
        examinerNote:
          'Verify accurate relational schemas `(H–T)→W` vs. `H→(T–W)` and clear explanation that **technological intentionality** ≠ conscious machine minds.',
        sourceAnchor: 'Verbeek (2001), pp. 119–146',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically compare **Peter-Paul Verbeek’s (2001)** postphenomenological account of **Don Ihde’s Technological Lifeworld** with **Bernard Stiegler’s (1998)** philosophy of **originary technicity** in *Technics and Time, 1: The Fault of Epimetheus*, and show how Unit 4 completes the overarching philosophical arc of **DSE 52**.',
        questionHi:
          '**Peter-Paul Verbeek (2001)** द्वारा समझाए गए **Don Ihde के Technological Lifeworld** और **Bernard Stiegler (1998)** की *Technics and Time, 1: The Fault of Epimetheus* में दी गई **originary technicity** की आलोचनात्मक तुलना करें, और दिखाएँ कि Unit 4 पूरे **DSE 52** के दार्शनिक सफर को कैसे पूरा करता है।',
        keyTermsToInclude: [
          'Empirical Turn / Postphenomenology (Verbeek/Ihde)',
          'Four Relations, Amplification–Reduction & Multistability',
          'Originary Technicity & The Fault of Epimetheus (Stiegler)',
          'Epiphylogenesis (vs. Phylogenesis & Epigenesis)',
          'Co-Evolution of “The Who” and “The What”',
          'Unit 1–4 Synthesis (Gestell, Technoscience, Device Paradigm, Lifeworld)',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 4’s existential question—once technology is recognized as neither neutral nor outside science/politics, how does it constitute **human experience and temporality itself**?',
          '**Part 1 — Ihde & Verbeek’s Empirical Turn (`2001, pp. 119–146`)**: Detail the four mediation schemas, *amplification–reduction*, *technological intentionality*, and *multistability*, showing how postphenomenology replaces Heidegger’s monolithic *Gestell* with concrete artifact analysis.',
          '**Part 2 — Stiegler’s Originary Prostheticity (`1998, pp. 1–27`)**: Reconstruct Plato’s repression of *tekhnē*, the *Epimetheus–Prometheus* myth (*originary default of essence*), *Leroi-Gourhan’s* coupled evolution of tool and cortex, and **epiphylogenesis** (`3rd memory layer grounding human temporality`).',
          '**Part 3 — Critical Comparison (`Verbeek/Ihde vs. Stiegler`)**: Contrast **synchronic micro-mediation** (`guiding ethical artifact design`) with **diachronic historical-temporal genealogy** (`critiquing industrial mnemotechnologies and cultural disorientation`), noting each side’s blind spots (`political macro-power` vs. `over-generalization`).',
          '**Conclusion — Capstone Arc of DSE 52**: Synthesize Units 1–4 (`Heidegger/Feenberg` → `Bensaude-Vincent & Loeve/Dusek` → `Borgmann/Vallor` → `Verbeek/Stiegler`).',
        ],
        modelAnswer:
          '**1. From Tools in Society to Technics Inside the Human:** Units 1–3 of **DSE 52** dismantled instrumentalism step by step: **Heidegger** and **Feenberg** (`Unit 1`) showed technology is an ontological revealing and politically coded design space; **Bensaude-Vincent & Loeve** and **Dusek** (`Unit 2`) proved science and technics fuse in *technosciences* with democratic stakes; **Borgmann** and **Vallor** (`Unit 3`) showed devices and social media reshape civic life and moral virtue. **Unit 4** reaches the deepest anthropological level: do tools act upon an already-complete human subject, or does technology co-constitute human **perception, memory, and time**?\n\n**2. Ihde & Verbeek’s Postphenomenological Lifeworld (`2001, pp. 119–146`):** **Peter-Paul Verbeek** presents **Don Ihde’s** **empirical turn** as a decisive corrective to classical transcendentalism (`Heidegger, Jaspers`), which reified “Technology” into a monolithic alienating fate. Examining concrete artifacts in the lifeworld, Ihde identifies four human–technology–world relations: **embodiment** `(H–T) → W` (`glasses, cane`), **hermeneutic** `H → (T–W)` (`thermometer, ultrasound`), **alterity** `H → T (–W)` (`robotics, ATMs`), and **background** (`thermostats`). Rather than passively conveying reality, every artifact exerts **technological intentionality** (`material directionality, never conscious minds`) through **amplification and reduction** (`e.g., medical imaging amplifies internal diagnostics while reducing bodily intimacy`). Moreover, **multistability** proves artifacts have no fixed essence: meanings stabilize contextually as human subjectivity and material objectivity **co-constitute** one another.\n\n**3. Stiegler’s Originary Technicity (`1998, pp. 1–27`):** Where Ihde and Verbeek study concrete perceptual mediation, **Bernard Stiegler** mounts a radical historical-deconstructive genealogy in the General Introduction to *Technics and Time, 1*. Western metaphysics since Plato’s contrast between living knowledge (*epistēmē*/*mnēmē*) and dead written signs (*hypomnēsis*/*tekhnē*) has treated tools as external crutches added after human essence exists. Reading the myth of **Epimetheus and Prometheus** alongside paleoanthropologist **André Leroi-Gourhan**, Stiegler argues the opposite: because **Epimetheus** (“afterthought”) forgot to equip humanity with instincts (`the fault of Epimetheus`), humans have **no pre-technical essence**. Surviving only via **Prometheus’s gift of *tekhnē***, human anatomy and cortex co-evolved with chipped flint tools.\n\nCrucially, Stiegler introduces **epiphylogenesis**: alongside genetic memory (`phylogenesis`) and individual neural memory (`epigenesis`, lost at death), humans alone preserve and inherit experience *outside* the body in technical supports (`tools, writing, archives, digital media`). Because temporal anticipation depends on this inherited prosthetic past, **“the who” (`Dasein`/human) and “the what” (`technics`) co-invent one another**. Stiegler therefore critiques not only Plato, but **Heidegger** as well—charging that Heidegger divorced authentic temporality from concrete technical history.\n\n**4. Comparative Evaluation & Course Synthesis:** Both **Verbeek/Ihde** and **Stiegler** overcome Cartesian subject–object dualism and Heideggerian fatalism, yet operate at complementary scales. **Postphenomenology** excels at **synchronic micro-analysis**—showing engineers and ethicists how specific interfaces script perception and choice—though critics worry it underplays macro-economic power. **Stiegler** excels at **diachronic macro-genealogy**—explaining why rapid industrial *mnemotechnologies* (`algorithmic feeds, automated memory`) threaten intergenerational culture when technical speed outpaces social adoption—though postphenomenologists warn against slipping back into sweeping generalizations about “Technics.”\n\nTaken together, Unit 4 completes the dialectical arc of **Philosophy of Technology (`DSE 52`)**: technology is neither neutral hardware (`Unit 1`) nor subordinate applied science (`Unit 2`), nor a mere private consumer backdrop (`Unit 3`)—it is the **constitutive medium of human knowledge, politics, virtue, and historical time**, demanding vigilant democratic design and philosophical reflection.',
        simpleAnswerHi:
          'इस 20 अंकों के बड़े उत्तर में शुरुआत **DSE 52** के पूरे सफर से करें—Units 1–3 ने क्रमशः instrumentalism, linear science और political neutrality को तोड़ा, और अब Unit 4 दिखाता है कि तकनीक इंसान के भीतर ही बसी है। पहले भाग में **Ihde/Verbeek (2001)** के चार mediation संबंध (`Embodiment, Hermeneutic, Alterity, Background`), *amplification–reduction* और *multistability* समझाएँ, जो Heidegger के एकरूपी *Gestell* के बजाय ठोस औज़ारों के अनुभव पर ध्यान देते हैं। दूसरे भाग में **Stiegler (1998)** को रखें: *Epimetheus की भूल* दिखाती है कि इंसान शुरू से ही बिना तय प्राकृतिक गुणों के था, इसलिए औज़ारों और लेखन में जमा बाहरी याददाश्त (**epiphylogenesis**) इंसान और उसके समय-बोध को गढ़ती है; इसी आधार पर Stiegler Plato (जिन्होंने *tekhnē/hypomnēsis* को नीचा माना) और Heidegger दोनों की आलोचना करते हैं। तुलना में साफ करें कि Ihde/Verbeek वर्तमान रोज़मर्रा के सूक्ष्म अनुभव (**synchronic micro-mediation**) पर काम करते हैं जबकि Stiegler लंबी ऐतिहासिक याददाश्त (**diachronic epiphylogenesis**) पर। निष्कर्ष में चारों Units को एक सूत्र में पिरोकर दिखाएँ कि तकनीक को समझना असल में इंसान, विज्ञान और लोकतंत्र को समझना है।',
        examinerNote:
          'Flagship 20-mark synthesis: reward explicit engagement with **Verbeek’s four relations + multistability**, **Stiegler’s epiphylogenesis + double critique of Plato and Heidegger**, and a cohesive **Units 1–4** conclusion.',
        sourceAnchor: 'Verbeek (2001), pp. 119–146; Stiegler (1998), pp. 1–27',
      },
    ],
  },
};

export default suite;
